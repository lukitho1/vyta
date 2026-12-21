/* Vyta: funciona sem internet e mostra os lembretes.
   - A página (index.html) vem sempre da rede quando há conexão, para as atualizações chegarem na hora;
     sem conexão, usa a última cópia guardada.
   - Ícones e fotos vêm da cópia guardada e são atualizados em segundo plano.
   Ao mudar a lista abaixo, troque o número da versão para o celular baixar de novo. */
const CACHE = 'vyta-v4';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png?v=3', './icon-512.png?v=3',
  './icon-maskable-512.png?v=3', './apple-touch-icon.png?v=3', './favicon-32.png?v=3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isPage) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});

/* Tocar no lembrete abre o Vyta em Hoje (ou traz para a frente a janela já aberta). */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => 'focus' in x);
    if (c) { c.navigate && c.url.indexOf('#inicio') < 0 && c.navigate('./#inicio'); return c.focus(); }
    return self.clients.openWindow('./#inicio');
  }));
});
