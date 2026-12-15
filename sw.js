/* خفايا app shell cache. YouTube playback and its player stay on the network. */
var CACHE = 'khafaya-v3';
var SHELL = ["./", "./index.html", "./styles.css", "./app.js", "./data.js", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener('install', function (event) {
    event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
    event.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
    }).then(function () { return self.clients.claim(); }));
});

/* Pages and data are network-first so a new episode shows up as soon as it is published;
   the cache is only the offline fallback. Thumbnails never change, so they stay cache-first. */
function networkFirst(request) {
    return fetch(request).then(function (response) {
        if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
    }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (hit) {
            return hit || caches.match('./index.html');
        });
    });
}

function cacheFirst(request) {
    return caches.match(request, { ignoreSearch: true }).then(function (hit) {
        if (hit) { return hit; }
        return fetch(request).then(function (response) {
            if (response && (response.ok || response.type === 'opaque')) {
                var copy = response.clone();
                caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
            }
            return response;
        });
    });
}

self.addEventListener('fetch', function (event) {
    var request = event.request;
    if (request.method !== 'GET') { return; }
    var url = new URL(request.url);
    if (url.hostname === 'i.ytimg.com') {
        event.respondWith(cacheFirst(request));
        return;
    }
    if (url.origin !== self.location.origin) { return; }
    event.respondWith(networkFirst(request));
});
