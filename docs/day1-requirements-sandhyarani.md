# KARWAAN - Requirements (Day 1)

Course 603-01 | Prepared by: Sandhyarani Dora (Roll No. 55)

KARWAAN is a volunteering and community-impact web platform focused on Surat and nearby urban areas. All sample data is clearly labelled as demo data.

## 1. Functional Requirements

- [ ] FR-01: Volunteers and organizations can register.
- [ ] FR-02: Users can log in, log out and view their current session.
- [ ] FR-03: Admin can approve or reject organizations.
- [ ] FR-04: Only approved organizations can publish activities.
- [ ] FR-05: Organizations can create, edit, publish and cancel their own activities.
- [ ] FR-06: Visitors and volunteers can search and filter published activities.
- [ ] FR-07: Volunteers can register for or cancel an activity.
- [ ] FR-08: The system blocks duplicate registrations and registrations beyond capacity.
- [ ] FR-09: Organizations can view participants and verify attendance.
- [ ] FR-10: Hours, points and badges are given only after verified attendance, once per activity per volunteer.
- [ ] FR-11: Volunteers can manage their profile and view their history and achievements.
- [ ] FR-12: Admin can activate or deactivate users, moderate activities and view reports.

## 2. Non-Functional Requirements

- [ ] NFR-01 (Security): Passwords are hashed with bcrypt.
- [ ] NFR-02 (Security): Login uses a JWT stored in an HTTP-only cookie.
- [ ] NFR-03 (Security): APIs enforce role-based access and CORS.
- [ ] NFR-04 (Validation): All inputs are validated and errors follow one format.
- [ ] NFR-05 (Usability): The UI works on mobile and desktop.
- [ ] NFR-06 (Reliability): Attendance and points are updated in one transaction.
- [ ] NFR-07 (Performance): Database indexes and paginated lists (proposed).

## 3. Roles and Permissions

| Role | Allowed | Not allowed |
|---|---|---|
| Volunteer | Profile, search, register/cancel, history, points, badges | Creating or editing activities, organization/admin APIs |
| Organization | Verification profile, own activities, participants, attendance | Publishing before admin approval |
| Administrator | Organization approval, user status, activity moderation, reports | Cannot be created by public sign-up |

## 4. Course 603-01 Syllabus Alignment

| Unit | How KARWAAN covers it |
|---|---|
| 1. SPA Concepts | React components, routing, route guards, forms, lazy loading, production build |
| 2. Node and Express | Versioned REST APIs, middleware, CORS, .env, controllers |
| 3. Backend Integration | JSON, Axios, Mongoose CRUD, JWT cookies, RBAC, bcrypt |
| 4. React and Firebase | Vite, JSX, hooks, Firestore community notices, optional Hosting |

## 5. Open Questions (for team sync)

1. What are the allowed values of `attendance.status`?
2. Who can post Firestore community notices: only Admin, or organizations too?
