import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';

// GET /api/analytics/dashboard
export const getDashboardStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const [
      resumeCount,
      interviewCount,
      completedInterviews,
      skillCount,
      roadmapCount,
      jobMatchCount,
      linkedInPostCount,
      recentAnalyses,
      latestInterview,
    ] = await Promise.all([
      prisma.resume.count({ where: { userId } }),
      prisma.interview.count({ where: { userId } }),
      prisma.interview.count({ where: { userId, status: 'completed' } }),
      prisma.userSkill.count({ where: { userId } }),
      prisma.roadmap.count({ where: { userId } }),
      prisma.jobMatch.count({ where: { userId } }),
      prisma.linkedInPost.count({ where: { userId } }),
      prisma.analysis.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
      prisma.interview.findFirst({
        where: { userId, status: 'completed' },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    const avgResumeScore =
      recentAnalyses.length > 0
        ? Math.round(
            recentAnalyses.reduce((sum, a) => sum + a.overallScore, 0) /
              recentAnalyses.length
          )
        : 0;

    const completionRate =
      interviewCount > 0
        ? Math.round((completedInterviews / interviewCount) * 100)
        : 0;

    res.json({
      stats: {
        resumeCount,
        interviewCount,
        completedInterviews,
        skillCount,
        roadmapCount,
        jobMatchCount,
        linkedInPostCount,
        avgResumeScore,
        interviewCompletionRate: completionRate,
        lastInterviewScore: latestInterview?.totalScore || null,
      },
      recentAnalyses: recentAnalyses.map((a) => ({
        id: a.id,
        overallScore: a.overallScore,
        createdAt: a.createdAt,
      })),
      activity: {
        thisWeek: await getWeeklyActivity(userId),
      },
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch dashboard stats' });
  }
};

const getWeeklyActivity = async (userId: string) => {
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [resumesThisWeek, interviewsThisWeek, postsThisWeek] = await Promise.all([
    prisma.resume.count({ where: { userId, createdAt: { gte: oneWeekAgo } } }),
    prisma.interview.count({ where: { userId, createdAt: { gte: oneWeekAgo } } }),
    prisma.linkedInPost.count({ where: { userId, createdAt: { gte: oneWeekAgo } } }),
  ]);

  return {
    resumesCreated: resumesThisWeek,
    interviewsPracticed: interviewsThisWeek,
    postsGenerated: postsThisWeek,
  };
};

// GET /api/analytics/charts
export const getChartData = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { period = '30d' } = req.query;

    const days = period === '7d' ? 7 : period === '90d' ? 90 : 30;
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    // Resume score trend
    const analyses = await prisma.analysis.findMany({
      where: { userId, createdAt: { gte: startDate } },
      orderBy: { createdAt: 'asc' },
      select: { overallScore: true, createdAt: true },
    });

    // Interview score trend
    const interviews = await prisma.interview.findMany({
      where: { userId, status: 'completed', createdAt: { gte: startDate } },
      orderBy: { createdAt: 'asc' },
      select: { totalScore: true, createdAt: true, role: true },
    });

    // Skills distribution
    const skills = await prisma.userSkill.findMany({
      where: { userId },
      include: { skill: true },
    });

    const skillsByCategory = skills.reduce(
      (acc: Record<string, number>, us) => {
        const category = us.skill.category;
        acc[category] = (acc[category] || 0) + 1;
        return acc;
      },
      {}
    );

    // Job match percentage distribution
    const jobMatches = await prisma.jobMatch.findMany({
      where: { userId, createdAt: { gte: startDate } },
      select: { matchPercentage: true, jobTitle: true, createdAt: true },
      orderBy: { createdAt: 'asc' },
    });

    res.json({
      charts: {
        resumeScoreTrend: analyses.map((a) => ({
          date: a.createdAt.toISOString().split('T')[0],
          score: a.overallScore,
        })),
        interviewScoreTrend: interviews.map((i) => ({
          date: i.createdAt.toISOString().split('T')[0],
          score: i.totalScore,
          role: i.role,
        })),
        skillsDistribution: Object.entries(skillsByCategory).map(([category, count]) => ({
          category,
          count,
        })),
        jobMatchTrend: jobMatches.map((j) => ({
          date: j.createdAt.toISOString().split('T')[0],
          matchPercentage: j.matchPercentage,
          jobTitle: j.jobTitle,
        })),
      },
      period,
    });
  } catch (error) {
    console.error('Chart data error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch chart data' });
  }
};

// POST /api/analytics/track
export const trackEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { eventType, data = {} } = req.body;

    if (!eventType) {
      res.status(400).json({ error: 'Bad Request', message: 'Event type is required.' });
      return;
    }

    const event = await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType,
        data,
      },
    });

    res.status(201).json({ message: 'Event tracked', event });
  } catch (error) {
    console.error('Track event error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to track event' });
  }
};
