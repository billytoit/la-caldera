// Deja el juego guardado en el teléfono: con internet usa siempre lo último, sin internet abre la copia.
const C = 'caldera-52b71493ba', F = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-180.png'], I = 'img/busto-YRHFIZRS.webp img/nato-estatua-VMDYAN4Q.webp img/nato-retrato-3HKCOHFI.webp img/banca-Q4X43CNK.webp img/capwell-cera-K6P4GN7H.webp img/fachada-HLKEMV6M.webp img/noche-QFL66S4F.webp img/fuegos-6Z2HLGOA.webp img/aerea-4C5YJMFQ.webp img/fiesta-XTHEU5XX.webp img/e1993-OZW675FB.webp img/e2025-QZDCHBD2.webp img/suplentes-COSIGLIQ.webp img/rayos-1942-SFIW7YO5.webp img/beisbol-1934-6GC62UOB.webp img/paternoster-6TFHQ2RG.webp img/otigol-6HY2O567.webp img/kaviedes-2006-UVNU4XR4.webp img/f1945-ARNFDZUB.jpg img/f1948-PFFRB7TD.jpg img/f1970-WBA5C2NG.jpg img/f1991-ZJTJGY2R.jpg img/f2006-6GGCFSTN.jpg img/f2017-TNVTU3AX.jpg img/fpozo-QTIVBFFM.jpg img/fnoche-2XYQ4X2A.jpg img/fpendones-6WHPED6W.jpg img/ftorre-6LHAQQ5T.jpg img/ftunel-PVK2SMTU.jpg img/fcampeon-E3NW2LH4.jpg img/fnyc-CAG76ABB.jpg img/fescudos-VUHIS6VS.jpg img/primera-alto-4OEKCXDK.webp img/primera-ancho-EY2IJTLD.webp'.split(' ');
// las fotos se guardan después, sin estorbar la primera carga; su nombre cambia si la foto cambia, así que una guardada siempre sirve
const fotos = async () => { const c = await caches.open(C); for (const u of I) { if (await c.match(u)) continue; const v = await caches.match(u); try { const r = v || await fetch(u); if (r.ok) await c.put(u, r); } catch { return; } } };
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim().then(() => new Promise(r => setTimeout(r, 6000))).then(fotos).then(() => caches.keys()).then(k => Promise.all(k.filter(x => x.startsWith('caldera-') && x !== C).map(x => caches.delete(x)))));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/img\//.test(u.pathname)) return void e.respondWith(caches.match(e.request).then(v => v || fetch(e.request).then(r => { if (r.ok) { const q = r.clone(); caches.open(C).then(c => c.put(e.request, q)); } return r; })));
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith((async () => {
    const c = await caches.open(C), old = await c.match(key);
    const net = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (!old) return net; net.catch(() => { });
    return Promise.race([net, new Promise(r => setTimeout(r, 3500, old))]).catch(() => old); // red lenta: no hacer esperar
  })());
});
