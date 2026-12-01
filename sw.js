/* gerado automaticamente por npm run build:github */
const CACHE_PREFIX = "almas-";
const CACHE = CACHE_PREFIX + "cd0e59d72097";
const ASSETS = [
  "./",
  "./.nojekyll",
  "./404.html",
  "./assets/index-0eaa774c.js",
  "./assets/index-BwNe4oSB.css",
  "./assets/literata-latin-400-italic-BxdXY0No.woff2",
  "./assets/literata-latin-400-italic-xjtKbHx7.woff",
  "./assets/literata-latin-400-normal-CLtNJ872.woff2",
  "./assets/literata-latin-400-normal-CUhpYSl8.woff",
  "./assets/literata-latin-600-normal-A9sHopYh.woff2",
  "./assets/literata-latin-600-normal-BFEFPlMO.woff",
  "./assets/literata-latin-ext-400-italic-B1grLKeg.woff",
  "./assets/literata-latin-ext-400-italic-DDtG17VM.woff2",
  "./assets/literata-latin-ext-400-normal-Cs2-p-8d.woff",
  "./assets/literata-latin-ext-400-normal-D5BsCrMl.woff2",
  "./assets/literata-latin-ext-600-normal-DYcsrkT4.woff",
  "./assets/literata-latin-ext-600-normal-iLkdh2tW.woff2",
  "./assets/outfit-latin-400-normal-BGsTXAXT.woff2",
  "./assets/outfit-latin-400-normal-DMwTpYkH.woff",
  "./assets/outfit-latin-500-normal-ClnHRwRh.woff",
  "./assets/outfit-latin-500-normal-DKnIMDSk.woff2",
  "./assets/outfit-latin-600-normal-B7SfZ07L.woff2",
  "./assets/outfit-latin-600-normal-BEfTtDA7.woff",
  "./assets/outfit-latin-ext-400-normal-5tcqmc2S.woff2",
  "./assets/outfit-latin-ext-400-normal-DHm7mdGe.woff",
  "./assets/outfit-latin-ext-500-normal-DrCvqoFD.woff",
  "./assets/outfit-latin-ext-500-normal-zeox_O30.woff2",
  "./assets/outfit-latin-ext-600-normal-B85nYjL1.woff2",
  "./assets/outfit-latin-ext-600-normal-CWJcPgd7.woff",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./pwa.js"
];
const OFFLINE_FALLBACK = new URL("index.html", self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
          .map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type !== "opaque") await cache.put(request, response.clone());
      return response;
    } catch {
      if (request.mode === "navigate") return (await cache.match(OFFLINE_FALLBACK)) || Response.error();
      return Response.error();
    }
  })());
});
