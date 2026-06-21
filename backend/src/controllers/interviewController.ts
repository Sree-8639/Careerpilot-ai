import { Response } from 'express';
import { Prisma } from '@prisma/client';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { generateInterview, scoreAnswer } from '../services/aiService';

// POST /api/interviews/start
export const startInterview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { role, company, type = 'mixed', difficulty = 'medium' } = req.body;

    if (!role) {
      res.status(400).json({ error: 'Bad Request', message: 'Target role is required.' });
      return;
    }

    // Generate questions via AI
    const aiQuestions = await generateInterview(role, company, type, difficulty);

    // Create the interview session
    const interview = await prisma.interview.create({
      data: {
        userId,
        role,
        company: company || null,
        type,
        difficulty,
        status: 'in_progress',
        questions: {
          create: aiQuestions.map((q) => ({
            question: q.question,
            category: q.category,
            idealAnswer: null,
          })),
        },
      },
      include: {
        questions: true,
      },
    });

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'INTERVIEW_STARTED',
        data: { interviewId: interview.id, role, type, difficulty },
      },
    });

    res.status(201).json({
      message: 'Interview session started',
      interview,
      totalQuestions: interview.questions.length,
    });
  } catch (error) {
    console.error('Start interview error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to start interview' });
  }
};

// GET /api/interviews
export const getInterviews = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const total = await prisma.interview.count({ where: { userId } });
    const interviews = await prisma.interview.findMany({
      where: { userId },
      include: {
        _count: { select: { questions: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });

    res.json({
      interviews,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get interviews error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch interviews' });
  }
};

// GET /api/interviews/:id
export const getInterview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const interview = await prisma.interview.findFirst({
      where: { id, userId },
      include: { questions: { orderBy: { createdAt: 'asc' } } },
    });

    if (!interview) {
      res.status(404).json({ error: 'Not Found', message: 'Interview not found.' });
      return;
    }

    const answeredCount = interview.questions.filter((q) => q.answer !== null).length;
    const progress = Math.round((answeredCount / interview.questions.length) * 100);

    res.json({ interview, progress, answeredCount, totalQuestions: interview.questions.length });
  } catch (error) {
    console.error('Get interview error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch interview' });
  }
};

// POST /api/interviews/:id/answer
export const submitAnswer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    const { questionId, answer } = req.body;

    if (!questionId || !answer) {
      res.status(400).json({ error: 'Bad Request', message: 'Question ID and answer are required.' });
      return;
    }

    const interview = await prisma.interview.findFirst({ where: { id, userId } });
    if (!interview) {
      res.status(404).json({ error: 'Not Found', message: 'Interview not found.' });
      return;
    }

    const question = await prisma.interviewQuestion.findFirst({
      where: { id: questionId, interviewId: id },
    });

    if (!question) {
      res.status(404).json({ error: 'Not Found', message: 'Question not found.' });
      return;
    }

    // Get AI scoring
    const aiScore = await scoreAnswer(question.question, answer, question.category);

    // Update the question with the answer and score
    const updatedQuestion = await prisma.interviewQuestion.update({
      where: { id: questionId },
      data: {
        answer,
        score: aiScore.score,
        feedback: aiScore as unknown as Prisma.InputJsonValue,
        idealAnswer: aiScore.idealAnswer,
      },
    });

    // Check if all questions are answered to mark interview as complete
    const allQuestions = await prisma.interviewQuestion.findMany({
      where: { interviewId: id },
    });
    const allAnswered = allQuestions.every((q) => q.answer !== null);

    if (allAnswered) {
      const totalScore = Math.round(
        allQuestions.reduce((sum, q) => sum + (q.score || 0), 0) / allQuestions.length
      );
      await prisma.interview.update({
        where: { id },
        data: { status: 'completed', totalScore },
      });
    }

    res.json({
      message: 'Answer submitted and scored',
      question: updatedQuestion,
      scoring: {
        score: aiScore.score,
        feedback: aiScore.feedback,
        strengths: aiScore.strengths,
        improvements: aiScore.improvements,
        starBreakdown: aiScore.starBreakdown,
        idealAnswer: aiScore.idealAnswer,
        keywordsUsed: aiScore.keywordsUsed,
        missedKeywords: aiScore.missedKeywords,
      },
      isComplete: allAnswered,
    });
  } catch (error) {
    console.error('Submit answer error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to submit answer' });
  }
};

// GET /api/interviews/:id/feedback
export const getInterviewFeedback = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const interview = await prisma.interview.findFirst({
      where: { id, userId },
      include: { questions: { orderBy: { createdAt: 'asc' } } },
    });

    if (!interview) {
      res.status(404).json({ error: 'Not Found', message: 'Interview not found.' });
      return;
    }

    const answeredQuestions = interview.questions.filter((q) => q.score !== null);
    const averageScore =
      answeredQuestions.length > 0
        ? Math.round(
            answeredQuestions.reduce((sum, q) => sum + (q.score || 0), 0) /
              answeredQuestions.length
          )
        : 0;

    const categoryScores: Record<string, { total: number; count: number }> = {};
    answeredQuestions.forEach((q) => {
      if (!categoryScores[q.category]) {
        categoryScores[q.category] = { total: 0, count: 0 };
      }
      categoryScores[q.category].total += q.score || 0;
      categoryScores[q.category].count += 1;
    });

    const categoryAverages = Object.entries(categoryScores).map(([category, data]) => ({
      category,
      averageScore: Math.round(data.total / data.count),
      questionsAnswered: data.count,
    }));

    const overallFeedback =
      averageScore >= 80
        ? 'Excellent performance! You demonstrated strong communication and structured thinking.'
        : averageScore >= 60
        ? 'Good performance with room for improvement. Focus on quantifying your answers with specific metrics.'
        : 'Keep practicing! Work on structuring your answers using the STAR method and adding measurable outcomes.';

    res.json({
      interview: {
        id: interview.id,
        role: interview.role,
        company: interview.company,
        type: interview.type,
        difficulty: interview.difficulty,
        status: interview.status,
        totalScore: interview.totalScore,
        createdAt: interview.createdAt,
      },
      feedback: {
        averageScore,
        overallFeedback,
        categoryAverages,
        totalAnswered: answeredQuestions.length,
        totalQuestions: interview.questions.length,
        completionRate: Math.round(
          (answeredQuestions.length / interview.questions.length) * 100
        ),
      },
      questions: interview.questions,
    });
  } catch (error) {
    console.error('Get interview feedback error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch feedback' });
  }
};

// DELETE /api/interviews/:id
export const deleteInterview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const interview = await prisma.interview.findFirst({ where: { id, userId } });
    if (!interview) {
      res.status(404).json({ error: 'Not Found', message: 'Interview not found.' });
      return;
    }

    await prisma.interview.delete({ where: { id } });
    res.json({ message: 'Interview deleted successfully' });
  } catch (error) {
    console.error('Delete interview error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to delete interview' });
  }
};
