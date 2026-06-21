import { Router } from 'express';
import { body } from 'express-validator';
import {
  startInterview,
  getInterviews,
  getInterview,
  submitAnswer,
  getInterviewFeedback,
  deleteInterview,
} from '../controllers/interviewController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

// POST /api/interviews/start
router.post(
  '/start',
  [
    body('role').trim().notEmpty().withMessage('Target role is required'),
    body('company').optional().isString(),
    body('type')
      .optional()
      .isIn(['behavioral', 'technical', 'mixed'])
      .withMessage('Type must be behavioral, technical, or mixed'),
    body('difficulty')
      .optional()
      .isIn(['easy', 'medium', 'hard'])
      .withMessage('Difficulty must be easy, medium, or hard'),
  ],
  validate,
  startInterview
);

// GET /api/interviews
router.get('/', getInterviews);

// GET /api/interviews/:id
router.get('/:id', getInterview);

// POST /api/interviews/:id/answer
router.post(
  '/:id/answer',
  [
    body('questionId').notEmpty().withMessage('Question ID is required'),
    body('answer').trim().isLength({ min: 10 }).withMessage('Answer must be at least 10 characters'),
  ],
  validate,
  submitAnswer
);

// GET /api/interviews/:id/feedback
router.get('/:id/feedback', getInterviewFeedback);

// DELETE /api/interviews/:id
router.delete('/:id', deleteInterview);

export default router;
