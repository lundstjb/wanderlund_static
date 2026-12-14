// Offline support for the /carols/ songbook only (registered with scope /carols/).
// The page fills the cache itself after it loads; this worker serves from it.
const CACHE = "carols-v1";
const NETWORK_WAIT_MS = 3000;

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

/** Try the network for a fresh page, but fall back to the cache on a weak signal. */
async function pageRequest(request) {
  const cache = await caches.open(CACHE);
  const network = fetch(request).then((res) => {
    if (res.ok) cache.put("/carols/", res.clone());
    return res;
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_WAIT_MS));
  const fast = await Promise.race([network.catch(() => null), timeout]);
  if (fast) return fast;
  return (await cache.match("/carols/", { ignoreVary: true })) ?? network;
}

/** Built assets have hashed names, so a cached copy is always current. */
async function assetRequest(request) {
  // ignoreVary: a module script request carries an Origin header the cached copy lacks.
  const hit = await caches.match(request, { ignoreSearch: true, ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) (await caches.open(CACHE)).put(request, res.clone());
  return res;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === "navigate" ? pageRequest(request) : assetRequest(request));
});
