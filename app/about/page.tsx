import Link from "next/link";
import { connection } from "next/server";

export default async function AboutPage() {
  await connection();

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">About Page</h1>
      <Link
        href="/"
        className="inline-block rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
      >
        Back to Home
      </Link>
    </main>
  );
}
