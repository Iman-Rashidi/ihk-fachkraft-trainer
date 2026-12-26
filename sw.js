/* Iman Rashidi IHK Fachkraft Trainer — offline app shell */
const CACHE = "ihk-trainer-v2-20261226-2";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=20261226-2",
  "./data.js?v=20261226-2",
  "./app.js?v=20261226-2",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  /* App shell (page + CSS/JS): network first so installed PWAs never mix
     a new index.html with stale styles/scripts; cache is offline fallback. */
  if (event.request.mode === "navigate" || /\.(?:css|js|webmanifest)$/.test(url.pathname)) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request.mode === "navigate" ? "./index.html" : event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request).then(hit => hit || caches.match("./index.html")))
    );
    return;
  }

  /* Other assets (icons): stale-while-revalidate. */
  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
