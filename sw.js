/* NexusShop service worker v30 — network-first + SWR 3s en redes lentas + offline shell futurista */
const CACHE = "nexusshop-v30";
const SHELL = ["/", "/index.html", "/nx-uxoverhaul.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/icon-maskable-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map((u) => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* Control manual desde la app o devtools: postMessage({type:"SKIP_WAITING"}) */
self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

const OFFLINE_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NexusShop — offline</title><style>body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:#070b14;color:#e6f1ff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;padding:24px;background-image:radial-gradient(600px 300px at 70% -10%,rgba(124,92,255,.18),transparent 60%),radial-gradient(500px 260px at -10% 40%,rgba(34,211,238,.14),transparent 60%)}div{border:1px solid rgba(34,211,238,.22);background:rgba(15,23,40,.78);backdrop-filter:blur(14px);border-radius:22px;padding:28px 22px;max-width:340px}h1{font-family:Georgia,serif;font-size:26px;margin:0 0 6px;background:linear-gradient(90deg,#e6f1ff 40%,#22d3ee 60%,#7c5cff);-webkit-background-clip:text;background-clip:text;color:transparent}p{font-size:13px;color:#8fa3b8;margin:0;line-height:1.6}b{color:#00e5a0}</style></head><body><div><h1>NexusShop 🛍</h1><p>Sin conexión / No connection.<br>Revisá tu WiFi o datos y reintentá.<br><b>Tus datos y carrito siguen guardados en el dispositivo.</b></p></div></body></html>`;

async function netFirst(req, offlineHtml) {
  const c = await caches.open(CACHE);
  const cached = await c.match(req);

  let resolveNet;
  const netDone = new Promise((res) => { resolveNet = res; });
  fetch(req, { cache: "no-store" })
    .then((r) => { if (r && r.ok) c.put(req, r.clone()); resolveNet(r || null); })
    .catch(() => resolveNet(null));

  /* Redes lentas: si en 3s no hay respuesta y existe cache, mostrar cache YA
     y dejar que el fetch termine y actualice en background (SWR). */
  const slowMark = new Promise((res) => setTimeout(() => res(null), 3000));
  const raced = await Promise.race([netDone, slowMark]);
  if (raced) return raced;
  if (cached) return cached;

  const late = await netDone;
  if (late) return late;

  const hit = (await c.match(req)) || (await c.match("/index.html")) || (await c.match("/"));
  if (hit) return hit;
  if (offlineHtml) return new Response(OFFLINE_HTML, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
  return new Response("", { status: 504 });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* Navegaciones: network-first, offline HTML al final */
  if (req.mode === "navigate") { e.respondWith(netFirst(req, true)); return; }

  /* Manifest, íconos, JS, CSS, imágenes, fuentes: SIEMPRE network-first (cero stale) */
  if (/manifest\.webmanifest$|icon-.*\.png$|\.(js|css|svg|png|jpe?g|webp|woff2?)$/i.test(url.pathname)) {
    e.respondWith(netFirst(req, false));
    return;
  }

  /* Cualquier otro GET del origen: network-first con cache fallback */
  e.respondWith(netFirst(req, false));
});
