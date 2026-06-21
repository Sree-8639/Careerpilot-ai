import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { analyzeResume } from '../services/aiService';

// GET /api/resumes
export const getResumes = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const resumes = await prisma.resume.findMany({
      where: { userId },
      include: {
        analyses: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    res.json({ resumes, total: resumes.length });
  } catch (error) {
    console.error('Get resumes error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch resumes' });
  }
};

// GET /api/resumes/:id
export const getResume = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const resume = await prisma.resume.findFirst({
      where: { id, userId },
      include: {
        analyses: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!resume) {
      res.status(404).json({ error: 'Not Found', message: 'Resume not found.' });
      return;
    }

    res.json({ resume });
  } catch (error) {
    console.error('Get resume error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch resume' });
  }
};

// POST /api/resumes
export const createResume = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { title, template = 'modern', content, isDefault = false } = req.body;

    if (!title || !content) {
      res.status(400).json({ error: 'Bad Request', message: 'Title and content are required.' });
      return;
    }

    // If this is set as default, unset others
    if (isDefault) {
      await prisma.resume.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    const resume = await prisma.resume.create({
      data: {
        userId,
        title,
        template,
        content,
        isDefault,
      },
    });

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'RESUME_CREATED',
        data: { resumeId: resume.id, title },
      },
    });

    res.status(201).json({ message: 'Resume created successfully', resume });
  } catch (error) {
    console.error('Create resume error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to create resume' });
  }
};

// PUT /api/resumes/:id
export const updateResume = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    const { title, template, content, isDefault } = req.body;

    const existing = await prisma.resume.findFirst({ where: { id, userId } });
    if (!existing) {
      res.status(404).json({ error: 'Not Found', message: 'Resume not found.' });
      return;
    }

    if (isDefault) {
      await prisma.resume.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    const resume = await prisma.resume.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(template && { template }),
        ...(content && { content }),
        ...(isDefault !== undefined && { isDefault }),
      },
    });

    res.json({ message: 'Resume updated successfully', resume });
  } catch (error) {
    console.error('Update resume error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to update resume' });
  }
};

// DELETE /api/resumes/:id
export const deleteResume = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const existing = await prisma.resume.findFirst({ where: { id, userId } });
    if (!existing) {
      res.status(404).json({ error: 'Not Found', message: 'Resume not found.' });
      return;
    }

    await prisma.resume.delete({ where: { id } });

    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    console.error('Delete resume error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to delete resume' });
  }
};

// POST /api/resumes/:id/analyze
export const analyzeResumeController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    const { jobDescription } = req.body;

    const resume = await prisma.resume.findFirst({ where: { id, userId } });
    if (!resume) {
      res.status(404).json({ error: 'Not Found', message: 'Resume not found.' });
      return;
    }

    // Run AI analysis
    const aiResult = await analyzeResume(resume.content, jobDescription);

    // Save analysis to database
    const analysis = await prisma.analysis.create({
      data: {
        userId,
        resumeId: id,
        overallScore: aiResult.overallScore,
        formatScore: aiResult.formatScore,
        keywordsScore: aiResult.keywordsScore,
        impactScore: aiResult.impactScore,
        readabilityScore: aiResult.readabilityScore,
        foundKeywords: aiResult.foundKeywords,
        missingKeywords: aiResult.missingKeywords,
        suggestions: aiResult.suggestions,
        ...(jobDescription && { jobDescription }),
      },
    });

    // Update the ATS score on the resume
    await prisma.resume.update({
      where: { id },
      data: { atsScore: aiResult.overallScore },
    });

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'RESUME_ANALYZED',
        data: { resumeId: id, score: aiResult.overallScore },
      },
    });

    res.json({
      message: 'Resume analyzed successfully',
      analysis,
      insights: {
        atsCompatibility: aiResult.atsCompatibility,
        strengths: aiResult.strengths,
        weaknesses: aiResult.weaknesses,
        summary: aiResult.summary,
      },
    });
  } catch (error) {
    console.error('Analyze resume error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to analyze resume' });
  }
};

// GET /api/resumes/:id/export
export const exportResume = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const resume = await prisma.resume.findFirst({ where: { id, userId } });
    if (!resume) {
      res.status(404).json({ error: 'Not Found', message: 'Resume not found.' });
      return;
    }

    // In a real implementation, this would generate a PDF
    // For now, return the resume content with export metadata
    res.json({
      message: 'Resume export ready',
      resume: {
        ...resume,
        exportFormat: 'pdf',
        exportedAt: new Date().toISOString(),
      },
      note: 'In production, this endpoint returns a PDF file stream.',
    });
  } catch (error) {
    console.error('Export resume error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to export resume' });
  }
};
