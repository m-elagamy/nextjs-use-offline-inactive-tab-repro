"use client";

import { useOffline } from "next/offline";
import { useRouter } from "next/navigation";

export function OfflineStatus() {
  const isOffline = useOffline();
  const router = useRouter();

  return (
    <div className="space-y-4">
      {isOffline && (
        <div
          role="status"
          className="fixed top-4 left-1/2 z-50 -translate-x-1/2 animate-bounce rounded-xl border border-amber-500/40 bg-zinc-900 px-4 py-3 text-sm text-amber-300 shadow-lg"
        >
          You&apos;re offline — some changes may not be saved.
        </div>
      )}

      {isOffline ? (
        <div
          role="status"
          className="rounded-xl border border-amber-500/40 bg-amber-50 p-4 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <p className="font-semibold">You are offline (useOffline = true)</p>
        </div>
      ) : (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/30 bg-emerald-50 p-4 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
        >
          <p className="font-semibold">Online (useOffline = false)</p>
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={() => router.push("/about")}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          Navigate to /about (router.push)
        </button>
      </div>
    </div>
  );
}
