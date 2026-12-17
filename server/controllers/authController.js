import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { fail, ok } from '../utils/response.js';
export const register = asyncHandler(async (req, res) => { if (req.body.role === 'admin') return fail(res, 'Admin registration is not public', 403); const passwordHash = await bcrypt.hash(req.body.password, 12); const user = await User.create({ name: req.body.name, email: req.body.email, passwordHash, role: req.body.role || 'volunteer' }); ok(res, { id: user.id, email: user.email, role: user.role }, 201); });
export const login = asyncHandler(async (req, res) => { const user = await User.findOne({ email: req.body.email }); if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) return fail(res, 'Invalid email or password', 401); const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' }); ok(res, { token, user: { id: user.id, name: user.name, role: user.role } }); });
