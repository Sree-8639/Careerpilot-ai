import { Router } from 'express';
import { body } from 'express-validator';
import {
  getUserSkills,
  updateSkills,
  analyzeSkillGapController,
  getCompanies,
  getSuggestedSkills,
} from '../controllers/skillsController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

// GET /api/skills
router.get('/', getUserSkills);

// PUT /api/skills
router.put(
  '/',
  [
    body('skills')
      .isArray({ min: 1 })
      .withMessage('Skills must be a non-empty array'),
    body('skills.*.name').notEmpty().withMessage('Skill name is required'),
    body('skills.*.proficiency')
      .optional()
      .isInt({ min: 1, max: 5 })
      .withMessage('Proficiency must be 1-5'),
  ],
  validate,
  updateSkills
);

// POST /api/skills/gap-analysis
router.post(
  '/gap-analysis',
  [
    body('targetCompany').trim().notEmpty().withMessage('Target company is required'),
    body('targetRole').trim().notEmpty().withMessage('Target role is required'),
  ],
  validate,
  analyzeSkillGapController
);

// GET /api/skills/companies
router.get('/companies', getCompanies);

// GET /api/skills/suggested
router.get('/suggested', getSuggestedSkills);

export default router;
