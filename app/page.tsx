import Link from "next/link";
import { OfflineStatus } from "./_components/offline-status";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 font-sans dark:bg-black dark:text-zinc-50">
      <main className="mx-auto max-w-xl space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            useOffline Inactive Tab Reproduction
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Reproduces stale <code className="font-mono">useOffline()</code>{" "}
            state and delayed connectivity re-check when returning to a
            background/inactive tab.
          </p>
        </header>

        <OfflineStatus />

        <div className="pt-2">
          <Link
            href="/about"
            className="inline-block rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Navigate to /about
          </Link>
        </div>
      </main>
    </div>
  );
}
