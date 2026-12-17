import { ok } from '../utils/response.js';
export const health = (req, res) => ok(res, { service: 'karwaan-api', status: 'healthy', timestamp: new Date().toISOString() });
