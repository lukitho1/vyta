/* Vyta: funciona sem internet e mostra os lembretes.
   - A página (index.html) vem sempre da rede quando há conexão, para as atualizações chegarem na hora;
     sem conexão, usa a última cópia guardada.
   - Ícones e fotos (inclusive as do cadastro) vêm da cópia guardada e são atualizados em segundo plano; o vídeo da abertura vem da rede.
   - Conta e nuvem (Supabase): os pedidos vão sempre direto pela rede, nunca pelo cache.
   - A biblioteca do Supabase (versão fixa no jsDelivr) fica guardada, para o app abrir sem internet.
   Ao mudar a lista abaixo, troque o número da versão para o celular baixar de novo. */
const CACHE = 'vyta-v56';
const SB_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png?v=3', './icon-512.png?v=3',
  './icon-maskable-512.png?v=3', './apple-touch-icon.png?v=3', './favicon-32.png?v=3',
  './assets/share-bg.jpg', './assets/share-v.png',
  './assets/bg-topo-amanhecer.jpg', './assets/bg-topo-tarde.jpg', './assets/bg-topo-noite.jpg', SB_JS];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const localCore = CORE.filter(u => u !== SB_JS);
    await Promise.all(localCore.map(async u => {
      const res = await fetch(new Request(u, { cache: 'reload' }));
      if (!res || !res.ok) throw new Error('Falha ao baixar recurso essencial: ' + u);
      await c.put(u, res);
    }));
    try {
      const sbRes = await fetch(SB_JS);
      if (sbRes && sbRes.ok) {
        await c.put(SB_JS, sbRes);
      } else {
        const cachedSb = await caches.match(SB_JS);
        if (cachedSb) await c.put(SB_JS, cachedSb.clone());
        else throw new Error('Falha ao baixar biblioteca Supabase');
      }
    } catch (err) {
      const cachedSb = await caches.match(SB_JS);
      if (cachedSb) await c.put(SB_JS, cachedSb.clone());
      else throw err;
    }
    const indexOk = await c.match('./index.html');
    if (!indexOk) throw new Error('index.html ausente no cache novo');
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const hasNew = await caches.has(CACHE);
    if (hasNew) {
      const c = await caches.open(CACHE);
      const indexOk = await c.match('./index.html');
      if (indexOk) {
        const ks = await caches.keys();
        await Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)));
      }
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (url.hostname.endsWith('.supabase.co') || url.hostname.endsWith('.supabase.in')) return;
  if (req.method !== 'GET') return;
  if (url.href === SB_JS) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  /* Vídeo da abertura (22/12): sempre pela rede. O navegador pede o vídeo em partes, e o cache não guarda isso. */
  if (url.pathname.endsWith('.mp4')) return;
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
