/**
 * input() and Stop need SharedArrayBuffer, which needs COOP/COEP headers.
 * Vercel and the dev server send them. GitHub Pages can't, so there a small
 * service worker adds them, and the page reloads once to pick them up.
 *
 * Resolves to true when a reload is on its way.
 */
const TRIED = "pfz:isolation-reload";

export async function ensureIsolation(): Promise<boolean> {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return false;
  if (window.crossOriginIsolated) {
    sessionStorage.removeItem(TRIED);
    return false;
  }
  if (!window.isSecureContext || sessionStorage.getItem(TRIED)) return false;
  try {
    await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}isolation-sw.js`);
    await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 5000)),
    ]);
    sessionStorage.setItem(TRIED, "1");
    location.reload();
    return true;
  } catch {
    // Without the worker the course still runs; only input() and a soft Stop are missing.
    return false;
  }
}
