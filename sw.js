const CACHE_NAME = 'blog-shell-v20';
const CORE_PAGES = [
  './',
  './index.html',
  './article.html',
  './category.html',
  './tags.html',
  './series.html',
  './archive.html',
  './about.html',
  './assistant.html',
  './404.html',
  './favicon.svg',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './og.svg',
  './og.png',
  './manifest.json',
  './feed.xml',
  './sitemap.xml',
  './giscus.json',
  './robots.txt',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_PAGES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw error;
  }
}

async function navigationFirst(request) {
  try {
    return await networkFirst(request);
  } catch (error) {
    const cache = await caches.open(CACHE_NAME);
    const fallback = await cache.match('./404.html') || await cache.match('./index.html');
    if (fallback) return fallback;
    throw error;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) {
    fetch(request).then((response) => { if (response.ok) cache.put(request, response.clone()); }).catch(() => {});
    return cached;
  }
  return networkFirst(request);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.hostname === 'api.github.com' && url.pathname.includes('posts.json')) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname === '/') {
    event.respondWith(navigationFirst(request));
    return;
  }
  event.respondWith(cacheFirst(request));
});
