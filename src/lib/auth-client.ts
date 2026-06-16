import { createAuthClient } from "better-auth/react";
import { env } from "@/lib/secrets";

export const authClient = createAuthClient({
  baseURL: env.NEXT_PUBLIC_BETTER_AUTH_URL,
});

export const { signIn, signOut, signUp, useSession } = authClient;
