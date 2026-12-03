/* Cabinet Studio service worker: installable, offline-capable PWA.
 * - App shell is precached on install (list maintained by tools/build-sw.mjs).
 * - Same-origin files: network first, cache fallback (always fresh when online).
 * - CDN libraries (three.js, fonts, icons) and large CAD/hardware files: cache first.
 */
const VERSION = 'e418a6bb0a';
const SHELL_CACHE = `cabinet-shell-${VERSION}`;
const RUNTIME_CACHE = 'cabinet-runtime-v1';
const PRECACHE = [
  './assets/brand.css',
  './assets/favicon.png',
  './assets/hardware/cabineo.png',
  './assets/hardware/dado.svg',
  './assets/hardware/minifix-15.png',
  './assets/hardware/rafix-20.png',
  './assets/hardware/rastex-15.png',
  './assets/hardware/rastex-18-machining.png',
  './assets/hardware/twister-du232.png',
  './assets/icons/icon-180.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/logo-original.png',
  './assets/logo.svg',
  './assets/mobile.css',
  './assets/ui-theme.css',
  './assets/view-cube.css',
  './index.html',
  './js/blum-runner-layout.js',
  './js/cabineo-joinery.js',
  './js/cabinet-math.js',
  './js/cad-client.js',
  './js/cad-solids.js',
  './js/cad-worker.js',
  './js/calculator-modal.js',
  './js/cam-joinery.js',
  './js/cut-guide.js',
  './js/dado-joinery.js',
  './js/detail-cutters.js',
  './js/detail-machining.js',
  './js/door-detail.js',
  './js/drawer-heights.js',
  './js/dxf-writer.js',
  './js/exploded-view.js',
  './js/form-ui.js',
  './js/front-layout.js',
  './js/fullscreen.js',
  './js/guide-modal.js',
  './js/hardware-library.js',
  './js/hardware-models.js',
  './js/hardware-view.js',
  './js/hinge-layout.js',
  './js/i18n-my.js',
  './js/i18n.js',
  './js/joinery.js',
  './js/kitchen-layout.js',
  './js/main.js',
  './js/material-presets.js',
  './js/nesting.js',
  './js/panel-bores.js',
  './js/panel-mesh.js',
  './js/panel-solid.js',
  './js/project-io.js',
  './js/pwa.js',
  './js/quick-size.js',
  './js/routing-outline.js',
  './js/runner-layout.js',
  './js/runner-preview.js',
  './js/select-sheet.js',
  './js/step-writer.js',
  './js/tablet-ui.js',
  './js/tape-keys.js',
  './js/theme.js',
  './js/three-viewport.js',
  './js/units.js',
  './js/viewport-materials.js',
  './js/welcome.js',
  './kitchen-layout.html',
  './lib/cad/clipper.js',
  './lib/cad/opencascade.js',
  './lib/cad/replicad.js',
  './lib/jszip.min.js',
  './manifest.webmanifest',
];

const CDN_HOSTS = ['unpkg.com', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];
const CORE_CDN = [
  'https://unpkg.com/three@0.160.0/build/three.module.js',
  'https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    await shell.addAll(PRECACHE);
    const runtime = await caches.open(RUNTIME_CACHE);
    // CDN files are best-effort: the app still installs if one is unreachable.
    await Promise.all(CORE_CDN.map(url => runtime.add(new Request(url, { mode: 'cors' })).catch(() => {})));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith('cabinet-shell-') && n !== SHELL_CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') self.skipWaiting();
  if (data.type === 'CACHE_URLS' && Array.isArray(data.urls)) {
    // Page reports everything it loaded before the worker took control.
    event.waitUntil(caches.open(RUNTIME_CACHE).then(cache => Promise.all(
      data.urls.map(url => cache.match(url).then(hit => hit || cache.add(url).catch(() => {})))
    )));
  }
});

const isCacheFirst = url =>
  CDN_HOSTS.includes(url.hostname) ||
  url.pathname.includes('/assets/hardware/') ||
  url.pathname.endsWith('.wasm');

async function cacheFirst(request) {
  const hit = await caches.match(request, { ignoreSearch: request.url.startsWith(self.location.origin) });
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') {
    const cache = await caches.open(RUNTIME_CACHE);
    cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const hit = await caches.match(request) || await caches.match(request, { ignoreSearch: true });
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const page = new URL(request.url).pathname.endsWith('kitchen-layout.html') ? './kitchen-layout.html' : './index.html';
      const fallback = await caches.match(page, { ignoreSearch: true });
      if (fallback) return fallback;
    }
    throw error;
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (!url.protocol.startsWith('http')) return;
  if (url.origin !== self.location.origin && !CDN_HOSTS.includes(url.hostname)) return;
  event.respondWith(isCacheFirst(url) ? cacheFirst(request) : networkFirst(request));
});
