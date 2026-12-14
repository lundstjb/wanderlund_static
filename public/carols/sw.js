// Offline support for the /carols/ songbook only (registered with scope /carols/).
// The page fills the cache itself after it loads; this worker serves from it.
// Keep CACHE in step with the name in src/pages/carols.astro.
const CACHE = "carols-v2";
const NETWORK_WAIT_MS = 3000;
// ignoreVary: a module script request carries an Origin header the cached copy lacks.
const MATCH = { ignoreVary: true };

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.add("/carols/")).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("carols-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/**
 * Prefer a fresh copy from the network, but fall back to the cache when the
 * network fails or is slower than NETWORK_WAIT_MS (a weak signal outdoors).
 */
async function networkFirst(request, cacheKey) {
  const cache = await caches.open(CACHE);
  const network = fetch(request).then((res) => {
    if (res.ok) cache.put(cacheKey, res.clone());
    return res;
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_WAIT_MS));
  const fast = await Promise.race([network.catch(() => null), timeout]);
  if (fast) return fast;
  return (await cache.match(cacheKey, MATCH)) ?? network;
}

/** Built /_astro/ files have content hashes in their names, so a cached copy is always current. */
async function cacheFirst(request) {
  const hit = await caches.match(request, MATCH);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) (await caches.open(CACHE)).put(request, res.clone());
  return res;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") event.respondWith(networkFirst(request, "/carols/"));
  else if (url.pathname.startsWith("/_astro/")) event.respondWith(cacheFirst(request));
  else event.respondWith(networkFirst(request, request));
});
