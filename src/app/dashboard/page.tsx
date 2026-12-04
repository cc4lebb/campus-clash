import { requireUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await requireUser();
  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <h1 className="text-2xl font-semibold tracking-tight">Hi, {user.name}</h1>
      <p className="text-muted-foreground">Start building here.</p>
    </main>
  );
}
