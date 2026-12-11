const CACHE_NAME = "subham-portfolio-v1";
const PRECACHE_URLS = [
  "/",
  "/index.txt",
  "/resume/",
  "/resume/index.txt",
  "/favicon.ico",
  "/og-image.png",
  "/Subham_Sahoo_Resume.pdf",
  "/images/projects/hindu-calendar.webp",
  "/images/projects/astroavastha.webp",
  "/images/projects/daadi-game.webp",
  "/images/projects/scamcops.webp",
];

let simulatedOffline = false;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;

  if (data.type === "SET_OFFLINE") {
    simulatedOffline = Boolean(data.offline);
    event.ports?.[0]?.postMessage({ offline: simulatedOffline });
  }

  if (data.type === "WARM_URLS" && Array.isArray(data.urls)) {
    event.waitUntil(
      caches.open(CACHE_NAME).then(async (cache) => {
        for (const url of data.urls) {
          try {
            const match = await cache.match(url);
            if (!match) {
              const res = await fetch(url, { cache: "no-store" });
              if (res && res.ok) {
                await cache.put(url, res);
              }
            }
          } catch {
            // Ignore transient fetch errors during background warm-up
          }
        }
        const keys = await cache.keys();
        event.ports?.[0]?.postMessage({
          offline: simulatedOffline,
          cachedCount: keys.length,
        });
      })
    );
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (simulatedOffline) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;

        if (request.mode === "navigate") {
          const fallback = await cache.match("/");
          if (fallback) return fallback;
        }

        return new Response("Offline Mode Active — asset not cached", {
          status: 503,
          statusText: "Service Unavailable (Offline Mode)",
          headers: { "Content-Type": "text/plain" },
        });
      })
    );
    return;
  }

  // Online: Cache-first for static immutable assets, network-first for documents
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.endsWith(".pdf")
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const networkRes = await fetch(request);
        if (networkRes && networkRes.ok) {
          cache.put(request, networkRes.clone());
        }
        return networkRes;
      })
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        const networkRes = await fetch(request);
        if (networkRes && networkRes.ok) {
          cache.put(request, networkRes.clone());
        }
        return networkRes;
      } catch {
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        if (request.mode === "navigate") {
          const fallback = await cache.match("/");
          if (fallback) return fallback;
        }
        return new Response("Offline", { status: 503 });
      }
    })
  );
});
