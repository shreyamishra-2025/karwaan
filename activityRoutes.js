import { Router } from 'express';
import { body } from 'express-validator';
import { createActivity, listActivities } from '../controllers/activityController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
const router = Router();
router.get('/', listActivities);
router.post('/', protect, authorize('organization'), [body('title').trim().notEmpty(), body('description').trim().notEmpty(), body('location').trim().notEmpty(), body('capacity').isInt({ min: 1 }), body('startsAt').isISO8601(), body('endsAt').isISO8601()], validate, createActivity);
export default router;
