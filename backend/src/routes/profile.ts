import { Router } from 'express';
import { body } from 'express-validator';
import {
  getProfile,
  updateProfile,
  uploadAvatar,
  deleteAccount,
} from '../controllers/profileController';
import { authenticate } from '../middleware/auth';
import { avatarUpload } from '../middleware/upload';
import { validate } from '../middleware/validate';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /api/profile
router.get('/', getProfile);

// PUT /api/profile
router.put(
  '/',
  [
    body('fullName')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Full name must be 2-100 characters'),
    body('bio').optional().isLength({ max: 500 }).withMessage('Bio cannot exceed 500 characters'),
    body('linkedinUrl').optional().isURL().withMessage('Invalid LinkedIn URL'),
    body('githubUrl').optional().isURL().withMessage('Invalid GitHub URL'),
    body('portfolioUrl').optional().isURL().withMessage('Invalid portfolio URL'),
    body('experienceLevel')
      .optional()
      .isIn(['entry', 'mid', 'senior'])
      .withMessage('Experience level must be entry, mid, or senior'),
  ],
  validate,
  updateProfile
);

// POST /api/profile/avatar
router.post('/avatar', avatarUpload.single('avatar'), uploadAvatar);

// DELETE /api/profile
router.delete(
  '/',
  [body('password').notEmpty().withMessage('Password is required to delete account')],
  validate,
  deleteAccount
);

export default router;
