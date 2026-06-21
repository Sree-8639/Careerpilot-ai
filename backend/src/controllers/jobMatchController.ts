import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { matchJob } from '../services/aiService';

// POST /api/jobs/match
export const matchJobController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { jobTitle, company, jobDescription, resumeId } = req.body;

    if (!jobDescription || !jobTitle) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Job title and description are required.',
      });
      return;
    }

    // Get resume content for matching
    let resumeContent: unknown = {};
    if (resumeId) {
      const resume = await prisma.resume.findFirst({ where: { id: resumeId, userId } });
      if (resume) {
        resumeContent = resume.content;
      }
    } else {
      // Use the user's default resume
      const defaultResume = await prisma.resume.findFirst({
        where: { userId, isDefault: true },
      });
      if (defaultResume) {
        resumeContent = defaultResume.content;
      }
    }

    const aiResult = await matchJob(resumeContent, jobDescription);

    const jobMatch = await prisma.jobMatch.create({
      data: {
        userId,
        jobTitle,
        company: company || 'Unknown Company',
        jobDescription,
        matchPercentage: aiResult.matchPercentage,
        matchedSkills: aiResult.matchedSkills,
        missingSkills: aiResult.missingSkills,
      },
    });

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'JOB_MATCHED',
        data: { matchPercentage: aiResult.matchPercentage, jobTitle, company },
      },
    });

    res.status(201).json({
      message: 'Job matching completed',
      jobMatch,
      analysis: aiResult,
    });
  } catch (error) {
    console.error('Match job error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to match job' });
  }
};

// GET /api/jobs
export const getJobMatches = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const total = await prisma.jobMatch.count({ where: { userId } });
    const jobMatches = await prisma.jobMatch.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });

    res.json({
      jobMatches,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get job matches error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch job matches' });
  }
};

// DELETE /api/jobs/:id
export const deleteJobMatch = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const jobMatch = await prisma.jobMatch.findFirst({ where: { id, userId } });
    if (!jobMatch) {
      res.status(404).json({ error: 'Not Found', message: 'Job match not found.' });
      return;
    }

    await prisma.jobMatch.delete({ where: { id } });
    res.json({ message: 'Job match deleted successfully' });
  } catch (error) {
    console.error('Delete job match error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to delete job match' });
  }
};
