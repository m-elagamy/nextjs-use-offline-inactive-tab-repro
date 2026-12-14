export default function Home() {
  return (
    <main className="space-y-2">
      <h1 className="text-2xl font-bold tracking-tight">Home Page</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Stop the server, click <strong>Navigate to /about</strong>, switch to
        another tab, restart the server, then return to this tab.
      </p>
    </main>
  );
}
