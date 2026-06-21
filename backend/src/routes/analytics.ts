import { Router } from 'express';
import { body } from 'express-validator';
import {
  getDashboardStats,
  getChartData,
  trackEvent,
} from '../controllers/analyticsController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';

const router = Router();

router.use(authenticate);

// GET /api/analytics/dashboard
router.get('/dashboard', getDashboardStats);

// GET /api/analytics/charts
router.get('/charts', getChartData);

// POST /api/analytics/track
router.post(
  '/track',
  [
    body('eventType').trim().notEmpty().withMessage('Event type is required'),
    body('data').optional().isObject().withMessage('Data must be an object'),
  ],
  validate,
  trackEvent
);

export default router;
