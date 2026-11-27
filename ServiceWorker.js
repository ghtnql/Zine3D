// Static landing-page service worker (homepage is read-only ranking + store links + GIF).
var CACHE_NAME = "ghtnql-Zine 3D-landing-20261127-v1";
var APP_PREFIX = "ghtnql-Zine 3D-";
var PRECACHE = ["index.html", "TemplateData/icon.png"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME && key.indexOf(APP_PREFIX) === 0) {
          return caches.delete(key);
        }
        return Promise.resolve(false);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isInScope(requestUrl) {
  var scopeUrl = new URL(self.registration.scope);
  return requestUrl.origin === scopeUrl.origin &&
    requestUrl.pathname.indexOf(scopeUrl.pathname) === 0;
}

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  var requestUrl = new URL(event.request.url);

  // Never intercept cross-origin requests (e.g. store / ranking API hosts).
  if (requestUrl.origin !== self.location.origin) return;

  // Never intercept API calls.
  if (requestUrl.pathname.indexOf("/api/") !== -1) return;

  // Only handle requests inside this worker's own scope path.
  if (!isInScope(requestUrl)) return;

  var pathname = requestUrl.pathname;

  // Old Unity game assets must never be prefetched or cached; let them pass through.
  if (pathname.indexOf("/Build/") !== -1) return;

  // Ranking config is network-only and must never be cached.
  if (pathname.endsWith("/leaderboard-config.js")) return;

  // Navigations and HTML: network-first, fall back to cached index.html.
  if (event.request.mode === "navigate" ||
      (event.request.headers.get("accept") || "").indexOf("text/html") !== -1) {
    event.respondWith(
      fetch(event.request).then(function (response) {
        return response;
      }).catch(function () {
        return caches.match(event.request).then(function (cached) {
          return cached || caches.match("index.html");
        });
      })
    );
    return;
  }

  // Same-scope static landing media (icon + GIF): cache-first, store only successes.
  if (pathname.endsWith("/TemplateData/icon.png") ||
      pathname.endsWith("/TemplateData/zine-motion-20261127.gif")) {
    event.respondWith(
      caches.match(event.request).then(function (cached) {
        if (cached) return cached;
        return fetch(event.request).then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(event.request, copy);
            });
          }
          return response;
        });
      })
    );
    return;
  }

  // Everything else on the landing page (inline CSS/JS in index.html): no caching.
  return;
});
