import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Campus Clash</h1>
      <p className="max-w-md text-muted-foreground">Replace this with your pitch.</p>
      <Button render={<Link href="/sign-in" />} nativeButton={false}>
        Get started
      </Button>
    </main>
  );
}
