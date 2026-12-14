"use client";

import { useOffline } from "next/offline";
import { useEffect, useState } from "react";

export function OfflineStatus() {
  const isOffline = useOffline();
  const [logs, setLogs] = useState<string[]>([]);

  function addLog(message: string) {
    const time = new Date().toISOString().slice(11, 23);
    setLogs((prev) => [`[${time}] ${message}`, ...prev].slice(0, 15));
  }

  useEffect(() => {
    addLog(`useOffline() -> ${isOffline}`);
  }, [isOffline]);

  useEffect(() => {
    function onVisibilityChange() {
      addLog(`visibilitychange -> ${document.visibilityState}`);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return (
    <div className="space-y-4">
      {isOffline ? (
        <div
          role="status"
          className="rounded-xl border border-amber-500/40 bg-amber-50 p-4 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <p className="font-semibold">You are offline (useOffline = true)</p>
          <p className="mt-1 text-sm opacity-90">
            Waiting for connectivity check (HEAD request) to succeed...
          </p>
        </div>
      ) : (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/30 bg-emerald-50 p-4 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
        >
          <p className="font-semibold">Online (useOffline = false)</p>
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Event Log (UTC timestamps)
          </h2>
          <button
            type="button"
            onClick={() => setLogs([])}
            className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
          >
            Clear
          </button>
        </div>
        <ul className="mt-2 space-y-1 font-mono text-xs text-zinc-700 dark:text-zinc-300">
          {logs.map((entry, idx) => (
            <li key={idx}>{entry}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
