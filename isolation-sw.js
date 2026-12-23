// Adds cross-origin isolation headers on hosts that can't send them (GitHub Pages).
// Registered from src/lib/isolation.ts only when the page isn't isolated already.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(respond(request));
});

async function respond(request) {
  let response = await fetch(request);
  let status = response.status;
  // Deep links such as /learn/... are client routes: Pages answers them with 404.html.
  if (request.mode === "navigate" && status === 404) status = 200;
  if (response.type === "opaqueredirect" || [101, 204, 205, 304].includes(status)) return response;
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  return new Response(response.body, { status, statusText: status === 200 ? "OK" : response.statusText, headers });
}
