/* 오복댕미니미 service worker
   network-first: 항상 최신 briefing.json / index.html을 먼저 받아오고,
   네트워크가 없을 때만 캐시로 대신 보여 줍니다. */
const CACHE = "obokdaeng-minimi-v3";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./office.jpg",
  "./icon-192.png?v=wink2",
  "./icon-512.png?v=wink2",
  "./icon-maskable-512.png?v=wink2",
  "./apple-touch-icon.png?v=wink2",
  "./favicon.png?v=wink2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 외부 폰트·링크는 그대로 통과

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});
