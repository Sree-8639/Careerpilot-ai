import { Response } from 'express';
import prisma from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { analyzeSkillGap } from '../services/aiService';

// GET /api/skills
export const getUserSkills = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const userSkills = await prisma.userSkill.findMany({
      where: { userId },
      include: { skill: true },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ skills: userSkills, total: userSkills.length });
  } catch (error) {
    console.error('Get skills error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch skills' });
  }
};

// PUT /api/skills
export const updateSkills = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { skills } = req.body;

    if (!Array.isArray(skills)) {
      res.status(400).json({ error: 'Bad Request', message: 'Skills must be an array.' });
      return;
    }

    const results = [];

    for (const skillData of skills) {
      const { name, category = 'Technical', proficiency = 3 } = skillData;

      if (!name) continue;

      // Upsert skill in master table
      const skill = await prisma.skill.upsert({
        where: { name },
        update: {},
        create: { name, category },
      });

      // Upsert user skill
      const userSkill = await prisma.userSkill.upsert({
        where: { userId_skillId: { userId, skillId: skill.id } },
        update: { proficiency },
        create: { userId, skillId: skill.id, proficiency },
        include: { skill: true },
      });

      results.push(userSkill);
    }

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'SKILLS_UPDATED',
        data: { skillCount: results.length },
      },
    });

    res.json({ message: 'Skills updated successfully', skills: results });
  } catch (error) {
    console.error('Update skills error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to update skills' });
  }
};

// POST /api/skills/gap-analysis
export const analyzeSkillGapController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { targetCompany, targetRole } = req.body;

    if (!targetCompany || !targetRole) {
      res.status(400).json({
        error: 'Bad Request',
        message: 'Target company and role are required.',
      });
      return;
    }

    const userSkills = await prisma.userSkill.findMany({
      where: { userId },
      include: { skill: true },
    });

    const skillsForAI = userSkills.map((us) => ({
      name: us.skill.name,
      proficiency: us.proficiency,
    }));

    const analysis = await analyzeSkillGap(skillsForAI, targetCompany, targetRole);

    await prisma.analyticsEvent.create({
      data: {
        userId,
        eventType: 'SKILL_GAP_ANALYZED',
        data: { targetCompany, targetRole, readiness: analysis.overallReadiness },
      },
    });

    res.json({
      message: 'Skill gap analysis completed',
      analysis,
      targetCompany,
      targetRole,
    });
  } catch (error) {
    console.error('Skill gap analysis error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to analyze skill gap' });
  }
};

// GET /api/skills/companies
export const getCompanies = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const companies = await prisma.company.findMany({
      include: {
        requirements: {
          include: { skill: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    res.json({ companies, total: companies.length });
  } catch (error) {
    console.error('Get companies error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch companies' });
  }
};

// GET /api/skills/suggested
export const getSuggestedSkills = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        userSkills: { include: { skill: true } },
      },
    });

    if (!user) {
      res.status(404).json({ error: 'Not Found', message: 'User not found.' });
      return;
    }

    const userSkillNames = user.userSkills.map((us) => us.skill.name);

    // Get trending skills not yet acquired by the user
    const trendingSkills = [
      { name: 'TypeScript', category: 'Language', demand: 'Very High', salaryImpact: '+$15K' },
      { name: 'React', category: 'Frontend', demand: 'Very High', salaryImpact: '+$12K' },
      { name: 'AWS', category: 'Cloud', demand: 'High', salaryImpact: '+$20K' },
      { name: 'Docker', category: 'DevOps', demand: 'High', salaryImpact: '+$10K' },
      { name: 'Kubernetes', category: 'DevOps', demand: 'High', salaryImpact: '+$18K' },
      { name: 'GraphQL', category: 'API', demand: 'Medium', salaryImpact: '+$8K' },
      { name: 'Python', category: 'Language', demand: 'Very High', salaryImpact: '+$14K' },
      { name: 'System Design', category: 'Architecture', demand: 'Very High', salaryImpact: '+$25K' },
      { name: 'Redis', category: 'Database', demand: 'Medium', salaryImpact: '+$7K' },
      { name: 'PostgreSQL', category: 'Database', demand: 'High', salaryImpact: '+$9K' },
    ];

    const suggested = trendingSkills.filter(
      (skill) => !userSkillNames.includes(skill.name)
    );

    res.json({
      suggestedSkills: suggested,
      basedOn: {
        targetRole: user.targetRole,
        experienceLevel: user.experienceLevel,
        currentSkillCount: userSkillNames.length,
      },
    });
  } catch (error) {
    console.error('Get suggested skills error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to fetch suggested skills' });
  }
};
