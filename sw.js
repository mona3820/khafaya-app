/* خفايا app shell cache. YouTube playback and its player stay on the network. */
var CACHE = 'khafaya-v2';
var SHELL = ["./", "./index.html", "./styles.css", "./app.js", "./data.js", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener('install', function (event) {
    event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
    event.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
    }).then(function () { return self.clients.claim(); }));
});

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
    event.respondWith(cacheFirst(request).catch(function () { return caches.match('./index.html'); }));
});
