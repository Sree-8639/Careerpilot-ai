import { Router } from 'express';
import { body } from 'express-validator';
import {
  matchJobController,
  getJobMatches,
  deleteJobMatch,
} from '../controllers/jobMatchController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

// POST /api/jobs/match
router.post(
  '/match',
  [
    body('jobTitle').trim().notEmpty().withMessage('Job title is required'),
    body('jobDescription')
      .trim()
      .isLength({ min: 50 })
      .withMessage('Job description must be at least 50 characters'),
    body('company').optional().isString(),
    body('resumeId').optional().isUUID().withMessage('Resume ID must be a valid UUID'),
  ],
  validate,
  matchJobController
);

// GET /api/jobs
router.get('/', getJobMatches);

// DELETE /api/jobs/:id
router.delete('/:id', deleteJobMatch);

export default router;
