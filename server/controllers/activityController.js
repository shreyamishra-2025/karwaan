import Activity from '../models/Activity.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
export const listActivities = asyncHandler(async (req, res) => { const query = { status: 'published' }; if (req.query.location) query.location = new RegExp(req.query.location, 'i'); ok(res, await Activity.find(query).sort({ startsAt: 1 })); });
export const createActivity = asyncHandler(async (req, res) => { const activity = await Activity.create({ ...req.body, organization: req.user.organizationId }); ok(res, activity, 201); });
