import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';
const port = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') { connectDatabase().catch((error) => { console.error('Database connection failed:', error.message); process.exitCode = 1; }); app.listen(port, () => console.log(`KARWAAN API running on port ${port}`)); }
export default app;
