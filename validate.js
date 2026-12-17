import { validationResult } from 'express-validator';
import { fail } from '../utils/response.js';
export function validate(req, res, next) { const result = validationResult(req); return result.isEmpty() ? next() : fail(res, 'Validation failed', 422, result.array()); }
