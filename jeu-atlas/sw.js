/* L'Atlas perdu — garde le jeu sur l'appareil : après une première visite, il s'ouvre même si le wifi coupe.
   Pages et scripts : le réseau d'abord (4 s au plus), sinon la copie. Modèles 3D : la copie d'abord, revérifiée une fois par jour. */
const CACHE = 'atlas-v3', JOUR = 864e5;
const RACINE = new URL('./', self.location).href, SUIVI = new URL('../suivi.js', self.location).href;
const aNous = (u) => u.href.startsWith(RACINE) || u.href.split('?')[0] === SUIVI;
const garde = (u) => !u.search || /^\?v=[\w.-]+$/.test(u.search) || u.pathname.endsWith('.html');
const cle = (u) => (u.pathname.endsWith('.html') || u.pathname.endsWith('/') ? u.origin + u.pathname : u.href);

async function ranger(u, rep) {
  if (!rep || !rep.ok || rep.status !== 200 || !garde(u)) return;
  const c = await caches.open(CACHE), k = cle(u);
  try {
    await c.put(k, rep);
    if (u.search) for (const r of await c.keys(k, { ignoreSearch: true })) if (r.url !== k) await c.delete(r); // ancienne version du même fichier
  } catch (e) { /* plus de place : le jeu marche quand même, avec le réseau */ }
}
const reseau = async (req, u, opt) => { const r = await fetch(req, opt); const copie = r.clone(); return [r, ranger(u, copie)]; };

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('atlas-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => { // tout ce que la page a chargé avant que cette copie existe
  if (!e.data || !Array.isArray(e.data.garder)) return;
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const a of e.data.garder) { const u = new URL(a); if (aNous(u) && garde(u) && !(await c.match(cle(u)))) try { await ranger(u, await fetch(u.href)); } catch (x) { /* la prochaine fois */ } }
  })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || !aNous(u)) return;
  const lourd = /\/jeu-atlas\/(assets|lib)\//.test(u.pathname), fige = lourd || /^\?v=/.test(u.search);
  e.respondWith((async () => {
    const c = await caches.open(CACHE), copie = await c.match(cle(u));
    if (copie && fige) {
      const age = Date.now() - Date.parse(copie.headers.get('date') || 0);
      if (lourd && !(age < JOUR)) e.waitUntil(reseau(u.href, u, { cache: 'no-cache' }).then((x) => x[1]).catch(() => {}));
      return copie;
    }
    const net = reseau(req, u).then(([r, fin]) => { try { e.waitUntil(fin); } catch (x) { /* déjà fini */ } return r; });
    if (!copie) return net;
    net.catch(() => {});
    return Promise.race([net.then((r) => (r.ok ? r : copie), () => copie), new Promise((ok) => setTimeout(ok, 4000, copie))]);
  })());
});
