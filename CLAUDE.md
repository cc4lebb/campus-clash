# CLAUDE.md

Stack: Next.js 16, React 19, Tailwind 4, Prisma 7 (Postgres), better-auth, zod 4, oxlint, pnpm, Docker/Dokploy.

## Working rules

- Think before coding. State assumptions, and if a request has several readings, say so instead of picking silently.
- Simplest code that solves it. No unrequested features, no single-use abstractions, no handling of impossible cases.
- Surgical changes. Touch only what the request needs, match existing style, remove only orphans you created.
- Ask before adding a dependency, service, env var, route or schema change.
- Done means you ran it. Run `pnpm lint`, `pnpm typecheck`, `pnpm build`. Say "unverified" for anything not run.
- Next.js 16 has breaking changes. Read `node_modules/next/dist/docs/` before writing Next code, and fetch current docs (Context7) for any library question.

## Building

- pnpm only. Path alias `@/*` is `src/*`.
- Read env only through `src/lib/secrets.ts` (zod-validated), never `process.env`. New vars go in the schema and `.env.example`. `NEXT_PUBLIC_*` also needs a Dockerfile `ARG`/`ENV`.
- Prisma client comes from `src/lib/prisma.ts` only. Generated client is in `src/generated/prisma` (gitignored).
- Schema change: edit `schema.prisma`, run `pnpm db:migrate --name <name>`, commit schema and migration together.
- Queries take their scope (user/org id) as an argument and filter by it. Select only needed fields. No query in a loop, use `Promise.all` for independent ones. Lists use `_count`, not nested relation lists.
- Writes touching more than one row use one `$transaction`, safe to run twice. Email, SMS and other outside calls go after commit, never inside.
- Validate external input with zod once, at the edge (actions, route handlers, webhooks). Trust typed values inside.
- Server actions and their zod schemas sit beside the route (`actions.ts`, `schemas.ts`). Route handlers are for webhooks and integrations.
- Auth: check permissions on the server, never role names. Scope owned-resource queries by the session user id, never trust ids or roles from the client. Check the session once per request through one shared helper.
- Keep business rules in plain functions that import neither Next nor Prisma.
- Escape `%` and `_` in user text used in `contains` searches.
- UI: reuse an existing component before writing one, and put new shared pieces in `src/components/ui/`. Animate `transform`/`opacity` only, never `transition-all`. Changes of tab, view or filter update the control immediately and show a skeleton (`loading.tsx` for first visit). No `100vh`, touch targets at least 44px.
- Leave unfinished work as `// TODO(feature): what is left`.

## Testing

- Tests live in `tests/<area>/`, not in `src/`. They assert exact behaviour, a bug fix starts with a failing test, and tests are never deleted or weakened to pass.
- Database tests use a real Postgres, not mocked Prisma.
- Every server action and route gets tests for the happy path, signed out, missing permission, another user's id and invalid input.

## Git

- Conventional Commits, `type(scope): summary`, 72 characters max.
- Commit and push only when asked. Never force push. Never commit `.env*` or secrets.
- No em or en dashes in comments, docs or commit messages.
