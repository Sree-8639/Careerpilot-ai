import { Router } from 'express';
import { body } from 'express-validator';
import {
  getResumes,
  getResume,
  createResume,
  updateResume,
  deleteResume,
  analyzeResumeController,
  exportResume,
} from '../controllers/resumeController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

// GET /api/resumes
router.get('/', getResumes);

// POST /api/resumes
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').notEmpty().withMessage('Resume content is required'),
    body('template').optional().isIn(['modern', 'classic', 'minimal', 'creative']),
  ],
  validate,
  createResume
);

// GET /api/resumes/:id
router.get('/:id', getResume);

// PUT /api/resumes/:id
router.put(
  '/:id',
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('template').optional().isIn(['modern', 'classic', 'minimal', 'creative']),
  ],
  validate,
  updateResume
);

// DELETE /api/resumes/:id
router.delete('/:id', deleteResume);

// POST /api/resumes/:id/analyze
router.post(
  '/:id/analyze',
  [
    body('jobDescription')
      .optional()
      .isString()
      .withMessage('Job description must be a string'),
  ],
  validate,
  analyzeResumeController
);

// GET /api/resumes/:id/export
router.get('/:id/export', exportResume);

export default router;
