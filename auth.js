import jwt from 'jsonwebtoken';
import { fail } from '../utils/response.js';
export function protect(req, res, next) { const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null; if (!token) return fail(res, 'Authentication required', 401); try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); } catch { return fail(res, 'Invalid or expired token', 401); } }
export const authorize = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : fail(res, 'You do not have permission for this action', 403);
