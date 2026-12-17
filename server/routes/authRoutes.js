import { Router } from 'express';
import { body } from 'express-validator';
import { login, register } from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';
const router = Router();
const credentials = [body('email').isEmail(), body('password').isLength({ min: 8 })];
router.post('/register', [body('name').trim().notEmpty(), ...credentials, body('role').optional().isIn(['volunteer', 'organization'])], validate, register);
router.post('/login', credentials, validate, login);
export default router;
