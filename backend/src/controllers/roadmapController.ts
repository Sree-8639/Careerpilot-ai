import { Response } from 'express';
import { Prisma } from '@prisma/client';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { generateRoadmap } from '../services/aiService';


// POST /api/roadmap/generate
export const generateRoadmapController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { targetRole, currentLevel = 'entry', timelineMonths = 6, targetDate } = req.body;

    if (!targetRole) {
      res.status(400).json({ error: 'Bad Request', message: 'Target role is required.' });
      return;
    }

    const aiRoadmap = await generateRoadmap(targetRole, currentLevel, timelineMonths);

    const computedTargetDate = targetDate
      ? new Date(targetDate)
      : new Date(Date.now() + timelineMonths * 30 * 24 * 60 * 60 * 1000);

    const roadmap = await prisma.roadmap.create({
      data: {
        userId,
        targetRole,
        targetDate: computedTargetDate,
        currentLevel,
        milestones: aiRoadmap as unknown as Prisma.InputJsonValue,
        progress: 0,
      },
    });

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'ROADMAP_GENERATED',
        data: { roadmapId: roadmap.id, targetRole, timelineMonths },
      },
    });

    res.status(201).json({
      message: 'Roadmap generated successfully',
      roadmap,
      aiRoadmap,
    });
  } catch (error) {
    console.error('Generate roadmap error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to generate roadmap' });
  }
};

// GET /api/roadmap
export const getRoadmaps = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const roadmaps = await prisma.roadmap.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ roadmaps, total: roadmaps.length });
  } catch (error) {
    console.error('Get roadmaps error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch roadmaps' });
  }
};

// GET /api/roadmap/:id
export const getRoadmap = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const roadmap = await prisma.roadmap.findFirst({ where: { id, userId } });
    if (!roadmap) {
      res.status(404).json({ error: 'Not Found', message: 'Roadmap not found.' });
      return;
    }

    res.json({ roadmap });
  } catch (error) {
    console.error('Get roadmap error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch roadmap' });
  }
};

// PUT /api/roadmap/:id/milestone
export const updateMilestoneProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    const { milestoneId, progress, completed } = req.body;

    if (milestoneId === undefined) {
      res.status(400).json({ error: 'Bad Request', message: 'Milestone ID is required.' });
      return;
    }

    const roadmap = await prisma.roadmap.findFirst({ where: { id, userId } });
    if (!roadmap) {
      res.status(404).json({ error: 'Not Found', message: 'Roadmap not found.' });
      return;
    }

    // Update the milestone within the JSON milestones field
    const milestonesData = roadmap.milestones as unknown as Array<{
      id: string;
      progress: number;
      completed: boolean;
      [key: string]: unknown;
    }>;

    const updatedMilestones = milestonesData.map((m) => {
      if (m.id === milestoneId) {
        return {
          ...m,
          ...(progress !== undefined && { progress }),
          ...(completed !== undefined && { completed }),
        };
      }
      return m;
    });

    // Calculate overall roadmap progress
    const totalProgress = updatedMilestones.reduce((sum, m) => sum + (m.progress || 0), 0);
    const overallProgress = Math.round(totalProgress / updatedMilestones.length);

    const updatedRoadmap = await prisma.roadmap.update({
      where: { id },
      data: {
        milestones: updatedMilestones as unknown as Prisma.InputJsonValue,
        progress: overallProgress,
      },
    });

    res.json({
      message: 'Milestone progress updated',
      roadmap: updatedRoadmap,
      overallProgress,
    });
  } catch (error) {
    console.error('Update milestone error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to update milestone' });
  }
};

// DELETE /api/roadmap/:id
export const deleteRoadmap = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const roadmap = await prisma.roadmap.findFirst({ where: { id, userId } });
    if (!roadmap) {
      res.status(404).json({ error: 'Not Found', message: 'Roadmap not found.' });
      return;
    }

    await prisma.roadmap.delete({ where: { id } });
    res.json({ message: 'Roadmap deleted successfully' });
  } catch (error) {
    console.error('Delete roadmap error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to delete roadmap' });
  }
};
