---
name: add-db-query
description: Add a database query or change the Prisma schema. Use for any new read/write function or model change.
---

Follow CLAUDE.md and the karpathy-guidelines skill.

Query:
1. Put it in a query function that imports the client from `src/lib/prisma.ts` and starts with `import "server-only"`.
2. Take the scope (user/org id) as an argument and filter by it. Select only needed fields.
3. Lists: row columns plus `_count`, never nested relation lists. No query in a loop, use `Promise.all` for independent ones.
4. Escape `%` and `_` in user text used in `contains`.
5. Writes to several rows/tables use one `$transaction` and are safe to retry (natural key + upsert).

Schema change (ask first, it is the owner's decision):
1. Edit `prisma/schema.prisma`, enforce rules with constraints (FKs, unique, NOT NULL).
2. `pnpm db:migrate --name <short-name>` against the dev database only.
3. Commit schema and the new `prisma/migrations/` folder together.
4. `pnpm db:generate`, `pnpm typecheck`.

Test against a real Postgres, not mocked Prisma. Report numbers if you changed query count.
