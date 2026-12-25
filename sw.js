// Deja el juego guardado en el teléfono: con internet usa siempre lo último, sin internet abre la copia.
const C = 'caldera-8eb0202623', F = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('caldera-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith((async () => {
    const c = await caches.open(C), old = await c.match(key);
    const net = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (!old) return net; net.catch(() => { });
    return Promise.race([net, new Promise(r => setTimeout(r, 3500, old))]).catch(() => old); // red lenta: no hacer esperar
  })());
});
