# Next.js `useOffline` Inactive Tab Reproduction

Minimal reproduction for `experimental.useOffline` not re-checking connectivity immediately on `visibilitychange` when returning to a background/inactive tab.

## Steps to Reproduce

1. Build and start the production server:
   ```bash
   pnpm install
   pnpm build
   pnpm start
   ```
2. Open `http://localhost:3000`.
3. Trigger the offline state (e.g., set DevTools Network to **Offline**, or disconnect network). Wait ~10 seconds so the polling backoff reaches its 3s cap.
4. Switch to another browser tab (making this tab inactive/backgrounded so browser timer throttling applies).
5. Restore network connectivity (or set DevTools Network back to **Online**) while the tab is still in the background.
6. Switch back to the `localhost:3000` tab.

## Observed Behavior

- Because `offline.ts` only listens to `window`'s `offline` and `online` events (and not `document`'s `visibilitychange`), returning to an inactive/throttled tab does **not** immediately trigger `pingOfflineState()`.
- `useOffline()` remains `true` until the throttled `setTimeout` fires (which can be several seconds in background-throttled tabs), causing offline banners/toasts to appear on tab focus and then abruptly unmount when the delayed `HEAD` check completes.

## Expected Behavior

When `document.visibilityState === 'visible'`, `offline.ts` should immediately call `pingOfflineState()` so connectivity is re-checked right away upon returning to the tab.
