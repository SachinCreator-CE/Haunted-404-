/* Demon Cup service worker: keeps the haunted 404 working with no connection.
   Navigations go to the network first; when the network is gone, the home page or the 404 comes from the cache. */
const CACHE = 'demon-cup-v22';
const CORE = [
  "/",
  "/index.html",
  "/404.html",
  "/css/404.css",
  "/js/404.js",
  "/css/home.css",
  "/js/home.js",
  "/assets/intro.webp",
  "/assets/intro-960.webp",
  "/assets/match.webp",
  "/assets/match-960.webp",
  "/assets/og.jpg",
  "/assets/voice/captain.mp3",
  "/assets/voice/consume.mp3",
  "/assets/voice/evolve.mp3",
  "/assets/voice/goal1.mp3",
  "/assets/voice/goal2.mp3",
  "/assets/voice/leaving.mp3",
  "/assets/voice/page.mp3",
  "/assets/voice/rewind.mp3",
  "/assets/voice/save1.mp3",
  "/assets/voice/save2.mp3",
  "/assets/voice/save3.mp3",
  "/assets/voice/see.mp3",
  "/assets/voice/soul1.mp3",
  "/assets/voice/soul2.mp3",
  "/assets/voice/qmock.mp3",
  "/assets/voice/qmerge.mp3",
  "/assets/voice/tackle1.mp3",
  "/assets/voice/tackle2.mp3",
  "/assets/voice/tackle3.mp3",
  "/assets/voice/tackle4.mp3",
  "/assets/voice/tackle5.mp3",
  "/assets/voice/timeup.mp3",
  "/assets/voice/timeupwon.mp3",
  "/assets/voice/whisper.mp3",
  "/assets/voice/win1.mp3",
  "/assets/voice/win2.mp3",
  "/assets/voice/qfree.mp3",
  "/assets/voice/qsoul.mp3",
  "/assets/voice/qwatch.mp3",
  "/assets/voice/qback.mp3",
  "/assets/voice/qalways.mp3",
  "/assets/voice/rcintro.mp3",
  "/assets/voice/rchands.mp3",
  "/assets/voice/rckneel.mp3",
  "/assets/voice/rcenrage.mp3",
  "/assets/voice/rccard.mp3",
  "/assets/voice/rcdie.mp3",
  "/assets/voice/rcwin.mp3"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {
    const home = url.pathname === '/' || url.pathname === '/index.html';
    e.respondWith(fetch(req).catch(() => caches.match(home ? '/index.html' : '/404.html')));
    return;
  }
  const sameOrigin = url.origin === self.location.origin;
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !fonts) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
