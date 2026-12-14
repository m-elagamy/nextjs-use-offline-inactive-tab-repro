import Link from "next/link";
import { OfflineStatus } from "../_components/offline-status";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 font-sans dark:bg-black dark:text-zinc-50">
      <main className="mx-auto max-w-xl space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">About Page</h1>
        <OfflineStatus />
        <Link
          href="/"
          className="inline-block rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          Back to Home
        </Link>
      </main>
    </div>
  );
}
