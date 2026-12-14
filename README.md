# Next.js `useOffline` Inactive Tab UI Flash Reproduction

Minimal reproduction showing that when a tab is frozen/inactive while offline and connectivity returns before the tab wakes up, `useOffline()` remains `true` for the duration of the `HEAD` connectivity check (up to the 200ms check timeout, or longer if a `setTimeout` backoff delay up to 3s is still pending). Because `useOffline()` stays `true` until that check completes, **any UI driven directly by `useOffline()`** (such as an offline banner, toast, or status indicator) flashes briefly on tab focus before unmounting.

## Steps to Reproduce

1. Build and start the production server:
   ```bash
   pnpm install
   pnpm build
   pnpm start
   ```
2. Open `http://localhost:3000` in Chrome/Edge.
3. Stop the server (`Ctrl + C`) and click **Navigate to /about (router.push)** so `useOffline()` becomes `true` and the offline UI (toast and banner) renders.
4. Open `chrome://discards` in a second tab and click **Freeze** on the `localhost:3000` tab (simulating browser background tab sleep/inactivity).
5. Start the server again (`pnpm start`) while the tab is frozen.
6. Switch back to the `localhost:3000` tab.

## Observed Behavior

- Upon switching back to the tab, any UI rendered directly from `useOffline()` (banner, toast, etc.) is visible briefly (for the duration of the `HEAD` connectivity check—up to the 200ms check timeout, or longer if a `setTimeout` backoff delay up to 3s is still pending) before abruptly disappearing/unmounting.
- Even when triggering `pingOfflineState()` immediately on `visibilitychange`, this brief UI flash still occurs because `useOffline()` remains `true` until the `HEAD` request completes.

## Suggested Improvement

- Consider supporting an optional stabilization/delay option on `useOffline()` (e.g., `useOffline({ delayMs })`) for UI feedback (banners, toasts, status indicators), while keeping `useOffline()` immediate by default for Suspense fallbacks and request queueing.
- And/or document the visibility-aware debounce pattern in the `useOffline` docs so developers following the `OfflineBanner` example don't hit this UI flash when waking an inactive tab.
