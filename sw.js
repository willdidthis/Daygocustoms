/* Daygo Customs: keeps the game's files on this computer, so it starts faster, doesn't download things twice, and plays without
   internet. The game page itself always comes fresh from the site when there is internet, so updates show up right away.
   (Only the game's own files and its pinned libraries: accounts, music and the front page of the site are never touched.) */
const PAGES = 'dc-pages-1', FILES = 'dc-files-1', BASE = new URL('./', self.location).pathname;
const PAGE = /^(daygo(\.html)?|firebase-config\.js|gore-config\.js)$/, OURS = /^(car\.glb|(models|trees|sounds|icons)\/.+|app\.webmanifest)$/;
const CDN = /^https:\/\/(dl\.polyhaven\.org|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|cdn\.tailwindcss\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com\/firebasejs)\//;
const checked = new Set(); // files already compared with the site since this worker woke up

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('dc-') && k !== PAGES && k !== FILES) await caches.delete(k);
  await self.clients.claim();
})()));

const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms))]);
const tag = (s) => s.replace(/^W\//, '');
function same(a, b) { for (const h of ['etag', 'last-modified', 'content-length']) { const x = a.headers.get(h), y = b.headers.get(h); if (x && y) return tag(x) === tag(y); } return true; }

// the page: fresh from the site; the saved copy when there's no internet (or it's hopelessly slow)
async function page(e, key) {
  const c = await caches.open(PAGES);
  try {
    const r = await within(fetch(e.request), 8000);
    if (r.type === 'opaqueredirect') return r;
    if (r.ok) { e.waitUntil(c.put(key, r.clone())); return r; }
    return (await c.match(key)) || r;
  } catch (err) { const k = await c.match(key); if (k) return k; throw err; }
}
// models, trees, sounds: the saved copy, unless the site has a newer one
async function ours(e, key) {
  const c = await caches.open(FILES), hit = await c.match(key);
  if (hit) {
    if (checked.has(key) || !self.navigator.onLine) return hit;
    try { const h = await within(fetch(key, { method: 'HEAD', cache: 'no-cache' }), 2500); if (!h.ok || same(h, hit)) { checked.add(key); return hit; } } catch (err) { return hit; }
  }
  try { const r = await fetch(key, { cache: 'no-cache' }); if (r.status === 200) { checked.add(key); e.waitUntil(c.put(key, r.clone())); } return r; } catch (err) { if (hit) return hit; throw err; }
}
// libraries, ground photos, skies, fonts: these addresses never change what they hold, so a saved copy is good forever
async function cdn(e) {
  const c = await caches.open(FILES), url = e.request.url, hit = await c.match(url, { ignoreVary: true });
  if (hit && hit.type !== 'opaque') return hit;
  if (hit) { e.waitUntil(fetch(e.request).then((n) => n.type === 'opaque' && c.put(url, n)).catch(() => {})); return hit; } // (a library whose host won't say if it answered properly: use the saved one, and save it again for next time)
  let r; try { r = await fetch(url, { mode: 'cors', credentials: 'omit' }); } catch (err) { const o = await fetch(e.request); if (o.type === 'opaque') e.waitUntil(c.put(url, o.clone())); return o; }
  if (r.status === 200) e.waitUntil(c.put(url, r.clone()));
  return r;
}
self.addEventListener('fetch', (e) => {
  const q = e.request; if (q.method !== 'GET' || q.headers.has('range')) return;
  const u = new URL(q.url);
  if (u.origin === self.location.origin) {
    if (!u.pathname.startsWith(BASE)) return; const p = u.pathname.slice(BASE.length);
    if (PAGE.test(p)) e.respondWith(page(e, u.origin + BASE + (p === 'daygo' ? 'daygo.html' : p)));
    else if (OURS.test(p)) e.respondWith(ours(e, u.origin + u.pathname));
  } else if (CDN.test(q.url)) e.respondWith(cdn(e));
});
