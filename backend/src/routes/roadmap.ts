import { Router } from 'express';
import { body } from 'express-validator';
import {
  generateRoadmapController,
  getRoadmaps,
  getRoadmap,
  updateMilestoneProgress,
  deleteRoadmap,
} from '../controllers/roadmapController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

// POST /api/roadmap/generate
router.post(
  '/generate',
  [
    body('targetRole').trim().notEmpty().withMessage('Target role is required'),
    body('currentLevel')
      .optional()
      .isIn(['entry', 'mid', 'senior'])
      .withMessage('Current level must be entry, mid, or senior'),
    body('timelineMonths')
      .optional()
      .isInt({ min: 1, max: 24 })
      .withMessage('Timeline must be 1-24 months'),
  ],
  validate,
  generateRoadmapController
);

// GET /api/roadmap
router.get('/', getRoadmaps);

// GET /api/roadmap/:id
router.get('/:id', getRoadmap);

// PUT /api/roadmap/:id/milestone
router.put(
  '/:id/milestone',
  [
    body('milestoneId').notEmpty().withMessage('Milestone ID is required'),
    body('progress').optional().isInt({ min: 0, max: 100 }).withMessage('Progress must be 0-100'),
    body('completed').optional().isBoolean().withMessage('Completed must be boolean'),
  ],
  validate,
  updateMilestoneProgress
);

// DELETE /api/roadmap/:id
router.delete('/:id', deleteRoadmap);

export default router;
