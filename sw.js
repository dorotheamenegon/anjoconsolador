/* Service Worker do Anjo Consolador — arquivos publicados diretamente na raiz */
const CACHE_PREFIX = "almas-";
const CACHE = CACHE_PREFIX + "raiz-corrigida-20261201-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./404.html",
  "./.nojekyll",
  "./index-0eaa774c.js",
  "./index-BwNe4oSB.css",
  "./literata-latin-400-italic-BxdXY0No.woff2",
  "./literata-latin-400-italic-xjtKbHx7.woff",
  "./literata-latin-400-normal-CLtNJ872.woff2",
  "./literata-latin-400-normal-CUhpYSl8.woff",
  "./literata-latin-600-normal-A9sHopYh.woff2",
  "./literata-latin-600-normal-BFEFPlMO.woff",
  "./literata-latin-ext-400-italic-B1grLKeg.woff",
  "./literata-latin-ext-400-italic-DDtG17VM.woff2",
  "./literata-latin-ext-400-normal-Cs2-p-8d.woff",
  "./literata-latin-ext-400-normal-D5BsCrMl.woff2",
  "./literata-latin-ext-600-normal-DYcsrkT4.woff",
  "./literata-latin-ext-600-normal-iLkdh2tW.woff2",
  "./outfit-latin-400-normal-BGsTXAXT.woff2",
  "./outfit-latin-400-normal-DMwTpYkH.woff",
  "./outfit-latin-500-normal-ClnHRwRh.woff",
  "./outfit-latin-500-normal-DKnIMDSk.woff2",
  "./outfit-latin-600-normal-B7SfZ07L.woff2",
  "./outfit-latin-600-normal-BEfTtDA7.woff",
  "./outfit-latin-ext-400-normal-5tcqmc2S.woff2",
  "./outfit-latin-ext-400-normal-DHm7mdGe.woff",
  "./outfit-latin-ext-500-normal-DrCvqoFD.woff",
  "./outfit-latin-ext-500-normal-zeox_O30.woff2",
  "./outfit-latin-ext-600-normal-B85nYjL1.woff2",
  "./outfit-latin-ext-600-normal-CWJcPgd7.woff",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png",
  "./manifest.webmanifest",
  "./pwa.js",
  "./sw.js"
];
const OFFLINE_FALLBACK = new URL("index.html", self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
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
      if (response.ok && response.type !== "opaque") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      if (request.mode === "navigate") {
        return (await cache.match(OFFLINE_FALLBACK)) || Response.error();
      }
      return Response.error();
    }
  })());
});
