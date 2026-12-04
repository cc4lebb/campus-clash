import { z } from "zod";

const schema = z.object({
  // Server-only
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  BETTER_AUTH_SECRET: z.string().min(32),
  DATABASE_URL: z.string().url(),
  SUPABASE_SECRET_KEY: z.string().min(1),

  // Public (available on client + server)
  NEXT_PUBLIC_BETTER_AUTH_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
  NEXT_PUBLIC_API_URL: z.string().url().optional(),
  NEXT_PUBLIC_LEMONSQUEEZY_CHECKOUT_URL: z.string().url().optional(),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  const errors = parsed.error.flatten().fieldErrors;
  const lines = Object.entries(errors)
    .map(([key, msgs]) => `  ${key}: ${msgs?.join(", ")}`)
    .join("\n");
  throw new Error(`Invalid environment variables:\n${lines}`);
}

export const env = parsed.data;
