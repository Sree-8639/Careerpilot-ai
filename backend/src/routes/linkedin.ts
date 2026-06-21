import { Router } from 'express';
import { body } from 'express-validator';
import { generatePost, getPosts, deletePost } from '../controllers/linkedinController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

// POST /api/linkedin/generate
router.post(
  '/generate',
  [
    body('achievement')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Achievement must be at least 10 characters'),
    body('tone')
      .optional()
      .isIn(['professional', 'casual', 'inspirational', 'storytelling'])
      .withMessage('Tone must be professional, casual, inspirational, or storytelling'),
    body('topic').optional().isString().isLength({ max: 100 }),
  ],
  validate,
  generatePost
);

// GET /api/linkedin
router.get('/', getPosts);

// DELETE /api/linkedin/:id
router.delete('/:id', deletePost);

export default router;
