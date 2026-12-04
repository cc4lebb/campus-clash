import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // Empty fallback so `prisma generate` works in the Docker build (no DB there);
    // migrate deploy still needs the real DATABASE_URL at runtime.
    url: process.env.DATABASE_URL ?? "",
  },
});
