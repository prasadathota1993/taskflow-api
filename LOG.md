# Day 01 — 2026-12-14
- Done: Hono project setup, GitHub branch, PR template, TypeScript practice with five functions
- Stuck on: Git author identity and missing origin remote; resolved by configuring Git and adding origin
- Hours: 7
- Tomorrow: Set up the Node.js project structure and configure the Hono application.

# Day 02 — 2026-12-15
- Done: Created project folders, configured Hono app, added health route, installed postgres and dotenv, configured .gitignore
- Stuck on: Initially tested the root URL instead of /health; resolved by using the correct endpoint
- Hours: 3
-Tomorrow: Design the database schema and implement PostgreSQL migrations.


# Day 03 — 2026-12-16
- Done: Created PostgreSQL database, designed ER diagram for users, projects, and tasks, created SQL migration, implemented TypeScript    migration runner, and verified database tables and relationships.

- Stuck on: No major blockers.

- Hours: 2 hours 30 minutes

- Tomorrow: Implement user registration using `POST /auth/register` and integrate password hashing for secure password storage.

# Day 04 — 2026-12-17

Done: Installed bcryptjs, implemented user registration using POST /auth/register, integrated authentication routes with Hono, tested successful registration and duplicate email handling, and verified password hashing in PostgreSQL.

Stuck on: Initially sent an empty JSON request body from Bruno; resolved by configuring the request body correctly.

Hours: 3

Learned: Password hashing using bcrypt, duplicate email validation, HTTP status codes (201 Created and 409 Conflict), and the bcrypt cost factor (10).

Tomorrow: Implement user login using POST /auth/login and verify passwords using bcrypt.
