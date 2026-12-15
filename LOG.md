# Day 01 — 2026-12-14
- Done: Hono project setup, GitHub branch, PR template, TypeScript practice with five functions
- Stuck on: Git author identity and missing origin remote; resolved by configuring Git and adding origin
- Hours: 7

## Day 02 — 2026-12-15
- Done: Created project folders, configured Hono app, added health route, installed postgres and dotenv, configured .gitignore
- Stuck on: Initially tested the root URL instead of /health; resolved by using the correct endpoint
- Hours: 3
- Learned: app.ts builds and exports the Hono application without starting a server. index.ts starts the Node.js server separately. This separation allows app.ts to be imported independently in automated tests on Day 11 without starting a server for every test.
