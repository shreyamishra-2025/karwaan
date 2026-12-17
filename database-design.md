# Database design

MongoDB collections are represented by the Mongoose models in `server/models/`: User, Organization, Activity, Registration, Attendance, Badge, and PointsHistory.

Unique indexes prevent duplicate registrations, duplicate attendance verification, and duplicate points history entries. MongoDB is the source of truth for transactional data. Any future Firebase usage must be limited to explicitly scoped supporting features.
