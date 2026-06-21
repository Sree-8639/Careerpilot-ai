import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { generateLinkedInPost } from '../services/aiService';

// POST /api/linkedin/generate
export const generatePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { achievement, tone = 'professional', topic } = req.body;

    if (!achievement) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Achievement description is required.',
      });
      return;
    }

    const aiPost = await generateLinkedInPost(achievement, tone);

    const post = await prisma.linkedInPost.create({
      data: {
        userId,
        content: aiPost.content,
        tone,
        topic: topic || achievement.slice(0, 50),
      },
    });

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'LINKEDIN_POST_GENERATED',
        data: { tone, topic: topic || achievement.slice(0, 50) },
      },
    });

    res.status(201).json({
      message: 'LinkedIn post generated successfully',
      post,
      metadata: {
        hashtags: aiPost.hashtags,
        characterCount: aiPost.characterCount,
        engagementTips: aiPost.engagementTips,
        alternativeVersions: aiPost.alternativeVersions,
      },
    });
  } catch (error) {
    console.error('Generate post error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to generate post' });
  }
};

// GET /api/linkedin
export const getPosts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const total = await prisma.linkedInPost.count({ where: { userId } });
    const posts = await prisma.linkedInPost.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });

    res.json({
      posts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch posts' });
  }
};

// DELETE /api/linkedin/:id
export const deletePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const post = await prisma.linkedInPost.findFirst({ where: { id, userId } });
    if (!post) {
      res.status(404).json({ error: 'Not Found', message: 'Post not found.' });
      return;
    }

    await prisma.linkedInPost.delete({ where: { id } });
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to delete post' });
  }
};
