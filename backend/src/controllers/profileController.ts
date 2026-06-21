import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { sanitizeUser } from '../utils/helpers';

// GET /api/profile
export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        userSkills: {
          include: { skill: true },
        },
        _count: {
          select: {
            resumes: true,
            interviews: true,
            roadmaps: true,
            jobMatches: true,
          },
        },
      },
    });

    if (!user) {
      res.status(404).json({ error: 'Not Found', message: 'User not found.' });
      return;
    }

    res.json({
      user: sanitizeUser(user as unknown as Record<string, unknown>),
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch profile' });
  }
};

// PUT /api/profile
export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const {
      fullName,
      bio,
      location,
      linkedinUrl,
      githubUrl,
      portfolioUrl,
      targetRole,
      targetCompany,
      experienceLevel,
    } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(fullName && { fullName }),
        ...(bio !== undefined && { bio }),
        ...(location !== undefined && { location }),
        ...(linkedinUrl !== undefined && { linkedinUrl }),
        ...(githubUrl !== undefined && { githubUrl }),
        ...(portfolioUrl !== undefined && { portfolioUrl }),
        ...(targetRole !== undefined && { targetRole }),
        ...(targetCompany !== undefined && { targetCompany }),
        ...(experienceLevel && { experienceLevel }),
      },
    });

    // Track event
    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'PROFILE_UPDATED',
        data: { updatedFields: Object.keys(req.body) },
      },
    });

    res.json({
      message: 'Profile updated successfully',
      user: sanitizeUser(updatedUser as unknown as Record<string, unknown>),
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to update profile' });
  }
};

// POST /api/profile/avatar
export const uploadAvatar = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    if (!req.file) {
      res.status(400).json({ error: 'Bad Request', message: 'No image file provided.' });
      return;
    }

    const avatarUrl = `/uploads/${req.file.filename}`;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { avatar: avatarUrl },
    });

    res.json({
      message: 'Avatar uploaded successfully',
      avatarUrl,
      user: sanitizeUser(updatedUser as unknown as Record<string, unknown>),
    });
  } catch (error) {
    console.error('Upload avatar error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to upload avatar' });
  }
};

// DELETE /api/profile
export const deleteAccount = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { password } = req.body;

    if (!password) {
      res.status(400).json({ error: 'Bad Request', message: 'Password required to delete account.' });
      return;
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      res.status(404).json({ error: 'Not Found', message: 'User not found.' });
      return;
    }

    // Cascade delete removes all related records
    await prisma.user.delete({ where: { id: userId } });

    res.json({ message: 'Account deleted successfully. We are sorry to see you go.' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to delete account' });
  }
};
