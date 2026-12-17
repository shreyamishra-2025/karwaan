# Software Requirements Specification

## Scope
KARWAAN is an academic MVP for volunteers, approved organizations, and administrators in Surat and nearby urban areas. Demo data must be clearly labelled.

## Functional requirements

- Volunteers can register, authenticate, manage profiles, discover activities, register/cancel, and view history, hours, points, and badges.
- Organizations can register, await admin approval, publish activities, manage participants, and verify attendance.
- Administrators have secure seeded/account-managed access to approve organizations, moderate content, manage statuses, and view reports.

## Rules

Registration uniqueness is `(activityId, volunteerId)`. Capacity is enforced. Hours and points are awarded only during verified attendance, once per activity and volunteer.
