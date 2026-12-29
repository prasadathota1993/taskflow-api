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

Tomorrow: Implement user login using POST /auth/login and verify passwords using bcrypt.

# Day 05 — 2026-12-18

Done: Configured JWT_SECRET in .env, implemented user login using POST /auth/login, verified passwords using bcrypt.compare(), generated JWT tokens using Hono JWT, created JWT authentication middleware, implemented protected GET /me endpoint, integrated routes with Hono, and successfully tested login and authenticated user details using Bruno.

Stuck on: Initially received 401 Unauthorized while accessing GET /me; resolved the Bearer Token configuration in Bruno and successfully accessed the protected endpoint.

Hours: 4

Tomorrow: Continue with the next assigned Taskflow API development task.

# Day 07 — 2026-12-21

Done: Project CRUD APIs, JWT authentication, user ownership validation

Stuck on: Registration error due to missing name field, fixed by adding the name field

Hours: 3

Tomorrow: Tasks CRUD + SQL JOINs (/projects/:id/tasks routes)

# Day 08 — 2026-12-23

Done: Tasks CRUD APIs (GET, POST, PUT, DELETE), project ownership validation, GET /tasks/mine using SQL JOINs to retrieve tasks with project names

Stuck on: Connection refused error while testing API, fixed by using 127.0.0.1 instead of localhost

Hours: 3

Tomorrow: Filters, sorting, pagination, indexes.


# Day 09 — 2026-12-24

Done: Implemented task filtering by status, sorting by title, pagination using page and limit parameters, and database indexes. Successfully tested individual filters and combined filters, sorting and pagination using Bruno.

Stuck on: None.

Hours: 4

Tomorrow: Validation + error format + logging.

# Day 10 — 2026-12-25

Done: Implemented request validation using Zod for request bodies, route parameters, and query parameters. Created a reusable validation helper, standardized API error responses, and added global error handling and error logging. Successfully tested valid requests, invalid inputs, authentication errors, conflicts, and not-found responses using Bruno.

Stuck on: None.

Hours: 6

Tomorrow: Automated tests (Vitest).
