# Next.js Dokploy Starter

Next.js 16 · React 19 · Tailwind 4 · Prisma 7 (Postgres) · better-auth · zod env validation.

## Setup

```bash
cp .env.example .env   # fill in values
pnpm install
pnpm db:generate       # generates the Prisma client into src/generated/prisma
pnpm db:migrate        # create/apply migrations locally
pnpm dev
```

Scripts: `pnpm lint`, `pnpm typecheck`, `pnpm build`.

## Deploy (Dokploy / Docker)

The Dockerfile builds a standalone image (Node 24). `docker-entrypoint.sh` runs
`prisma migrate deploy` on start, so `DATABASE_URL` must be set at runtime.
`NEXT_PUBLIC_*` values are passed as build args.
