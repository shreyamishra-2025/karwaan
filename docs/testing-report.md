# Testing report

## Initial verification checklist

- [ ] `npm run check` passes in `server/`.
- [ ] `npm run build` passes in `client/`.
- [ ] Registration rejects public admin creation.
- [ ] Protected routes reject missing/invalid tokens.
- [ ] Organization publishing requires approved organization status.
- [ ] Registration and attendance uniqueness indexes are exercised with integration tests.
- [ ] Attendance verification awards hours and points once only.

Integration and UI test cases should be added as the MVP workflows are implemented.
