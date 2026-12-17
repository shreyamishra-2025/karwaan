# KARWAAN – The Journey Towards a Better Tomorrow

**CONNECT • CONTRIBUTE • CHANGE**

KARWAAN is a full-stack volunteering and community-impact platform created as a TYBCA Semester VI major project (Course 603-01) for Vimal Tormal Poddar BCA College, affiliated with VNSGU, Gujarat, India. The initial academic prototype focuses on Surat and nearby urban areas.

## Academic team

- Mishra Shreya Vivekkumar — Roll No. 76 — Project Lead, Frontend/UI/UX, Integration
- Dora Sandhyarani Satyanarayan — Roll No. 55 — Backend, REST APIs, Business Logic
- Singh Pari Jitendra — Roll No. 158 — Database, Admin/Reporting, Testing & Deployment

## Technology

- `client/`: React, Vite, JavaScript, Tailwind CSS, React Router, Axios, Lucide React
- `server/`: Node.js, Express, REST APIs under `/api/v1`, Mongoose
- Database: MongoDB; Firebase is reserved for scoped supporting integrations and does not duplicate transactional data.

## Quick start

```powershell
cd .\client
npm install
Copy-Item .env.example .env
npm run dev
```

In another terminal:

```powershell
cd .\server
npm install
Copy-Item .env.example .env
npm run dev
```

Expected results: Vite prints a local client URL (normally `http://localhost:5173`) and the API prints `KARWAAN API running on port 5000`. A configured MongoDB instance is required for database-backed requests.

## Verification

```powershell
cd .\server
npm run check
cd ..\client
npm run build
```

The server check validates the JavaScript syntax. The client build creates `client/dist/` and should complete without errors.

## API conventions

Successful responses use `{ "success": true, "data": ... }`; failures use `{ "success": false, "message": "...", "errors": [] }`.

## Integrity boundaries

All seed/demo content must be labelled demo content. Do not present invented NGO partnerships or impact statistics as real. Attendance verification is the only point at which hours and points are awarded, and the same volunteer cannot receive points twice for one activity.

