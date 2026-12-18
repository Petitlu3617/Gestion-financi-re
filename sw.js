/* Dépenses : fonctionne hors connexion après la première ouverture */
const CACHE = 'depenses-cache-v13';
const APP = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-48.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('depenses-cache-') && x !== CACHE).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), mine = u.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(u.hostname);
  if (!mine && !font) return;
  if (mine && r.mode === 'navigate') {
    // Réseau d'abord pour avoir la dernière version, cache si hors connexion.
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); } return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
});

/* Rappels de prélèvements : la page dépose la liste des prochains prélèvements,
   le service worker prévient 2 jours avant, à l'ouverture de l'appli ou en arrière-plan quand Chrome le permet. */
function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function dayDiff(a, b) { const p = a.split('-').map(Number), q = b.split('-').map(Number); return Math.round((new Date(q[0], q[1] - 1, q[2]) - new Date(p[0], p[1] - 1, p[2])) / 86400000); }
async function rappels() {
  if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') return;
  const c = await caches.open('depenses-rappels');
  const r = await c.match('./rappels.json'); if (!r) return;
  const items = await r.json().catch(() => []);
  const vr = await c.match('./rappels-vus.json'); const vus = vr ? await vr.json().catch(() => ({})) : {};
  const today = ymd(new Date());
  for (const it of Array.isArray(items) ? items : []) {
    const k = it.id + '|' + it.date, n = dayDiff(today, it.date);
    if (vus[k] || n < 0 || n > 2) continue;
    const quand = n === 0 ? "aujourd'hui" : n === 1 ? 'demain' : 'dans 2 jours';
    try {
      await self.registration.showNotification('Prélèvement ' + quand, {
        body: it.libelle + ' · ' + it.montant, tag: k, icon: 'icons/icon-192.png', badge: 'icons/favicon-48.png', data: { url: './' }
      });
      vus[k] = today;
    } catch (e) {}
  }
  Object.keys(vus).forEach(k => { if (dayDiff(vus[k], today) > 60) delete vus[k]; });
  await c.put('./rappels-vus.json', new Response(JSON.stringify(vus), { headers: { 'Content-Type': 'application/json' } }));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'rappels') e.waitUntil(rappels()); });
self.addEventListener('message', e => { if (e.data && e.data.type === 'rappels') e.waitUntil(rappels()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
