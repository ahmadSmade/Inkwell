# Inkwell: a blogging platform

Next.js 14 (App Router) + React, Context API + useReducer, REST API in Next route handlers, Prisma + PostgreSQL (works with Supabase), JWT auth in an httpOnly cookie, zod validation.

## Run locally
```bash
cp .env.example .env
docker compose up -d db        # or point DATABASE_URL at Supabase
npm install
npx prisma db push
npm run dev                    # http://localhost:3000
```
Everything in Docker: `docker compose up --build`, then run `npx prisma db push` once against the db.
Tests: `npm test` (coverage threshold 70% lines). Lint: `npm run lint`.

## API
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | /api/auth/register, /login, /logout | no | sets/clears cookie |
| GET | /api/auth/me | yes | current user |
| GET | /api/posts, /api/posts/:id | no | list / detail |
| POST | /api/posts | yes | create |
| PUT, DELETE | /api/posts/:id | owner only | 403 for others |

Errors are JSON `{error, details?}` with 400 (validation), 401, 403, 404, 409, 500.

## Design pattern
**Singleton** (`lib/prisma.ts`): one PrismaClient is cached on `globalThis`, so dev hot-reload and serverless warm starts don't open a new connection pool per module reload, which would exhaust Postgres connections.
**Repository + service** (`lib/postService.ts`, `lib/prismaPostRepo.ts`): ownership rules depend on an interface, not Prisma, so they're unit-tested with a mock and the database could be swapped without touching business logic.

## System design
```
Browser (React, Context+reducer) --fetch /api/*--> Next route handlers (serverless on Vercel)
   handle() error wrapper -> zod validation -> auth (JWT cookie) -> postService -> PostRepo -> Prisma -> PostgreSQL
```
- **Data flow**: UI action -> context function -> `api()` -> route -> service -> DB; the response dispatches to a reducer so the list and detail stay consistent without refetching.
- **Why one Next.js app**: one deploy, shared types, API routes become serverless functions (bonus item) for free.
- **Why httpOnly JWT cookie**: unreachable by XSS, sent automatically, stateless so it scales horizontally. Passwords are bcrypt-hashed.
- **Why Context + reducer**: state is small (user, posts); Redux would add weight without benefit.
- **Authorization** is enforced on the server (owner check); UI hiding of Edit/Delete is convenience only.
- **Trade-offs / next steps**: no pagination, rate limiting or CSRF token (SameSite=Lax mitigates); add comments/likes tables via Prisma.

## CI/CD (`.github/workflows/ci.yml`)
PR and push: install -> lint -> typecheck -> tests with coverage (uploaded as artifact) -> Docker build. Push to `main` additionally deploys to Vercel. Set repo secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, and env vars `DATABASE_URL`, `JWT_SECRET` in Vercel. Demonstrate by opening a PR and showing the Actions tab.
