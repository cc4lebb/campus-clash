---
name: add-server-action
description: Add a server action or route handler to this app. Use for any form handler, mutation or webhook.
---

Follow CLAUDE.md and the karpathy-guidelines skill.

1. Server action for the app's own UI, route handler for webhooks/integrations. Put `actions.ts` and `schemas.ts` beside the route that uses them.
2. Parse input with a zod schema once, at the edge.
3. Get the session through the shared helper. Reject signed-out callers, then check the permission (never a role name), then validate input, on every call.
4. Scope every query by the session user/org id. Never fetch by a client-supplied id alone.
5. Call a query function. Do not use Prisma inline in the handler.
6. Multi-row writes go in one `$transaction`, safe to run twice. Email/SMS/outside calls happen after commit.
7. Add tests in `tests/<area>/`: happy path, signed out, missing permission, another user's id, invalid input, and what was written (or not) in the database.
8. Run `pnpm lint`, `pnpm typecheck`, tests. Report files touched and anything unverified.
