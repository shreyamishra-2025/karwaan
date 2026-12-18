# Architecture

The React/Vite client calls the Express REST API under `/api/v1`. Express routes delegate to controllers; middleware handles authentication, roles, validation, ownership, and centralized errors; services are reserved for reusable business workflows. Mongoose models define persistence and integrity indexes.

## Response shape

Success: `{ success: true, data }`  
Failure: `{ success: false, message, errors }`

## Planned API areas

`auth`, `users`, `organizations`, `activities`, `registrations`, `attendance`, `badges`, `admin/reports`.
