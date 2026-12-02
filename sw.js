/* Service Worker do Anjo Consolador — pré-cache integral para uso offline */
const CACHE_PREFIX = "almas-";
const CACHE = CACHE_PREFIX + "ac0d86a57288";
const ASSETS = [
  "./",
  "./desktop-layout.css",
  "./icone-180.png",
  "./icone-192.png",
  "./icone-512.png",
  "./index-BwNe4oSB.css",
  "./index-oracoes-20261202-oracoes-complementares.js",
  "./index.html",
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
  "./manifest.webmanifest",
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
  "./pwa.js"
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
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      client.postMessage({ type: "ANJO_OFFLINE_CACHE_READY", ready: true, cache: CACHE });
    }
  })());
});

// Confirma que todos os recursos necessários estão realmente no cache.
self.addEventListener("message", (event) => {
  if (!event.data || event.data.type !== "ANJO_CHECK_OFFLINE_CACHE") return;
  const port = event.ports && event.ports[0];
  if (!port) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const missing = [];
    for (const asset of ASSETS) {
      const url = new URL(asset, self.registration.scope).href;
      if (!(await cache.match(url))) missing.push(asset);
    }
    port.postMessage({ type: "ANJO_OFFLINE_CACHE_STATUS", ready: missing.length === 0, cache: CACHE, missing });
  })());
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
