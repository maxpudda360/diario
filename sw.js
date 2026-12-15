// Diario allenamenti: tiene una copia dell'app sul telefono, così si apre anche senza rete.
// Quando pubblichi una versione nuova delle icone o del manifest, cambia VERSION.
const VERSION = "diario-v1";
const SHELL = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(SHELL.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function offline() {
  return new Response("Sei offline e il diario non è ancora salvato sul telefono. Riaprilo con la connessione.", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // La pagina arriva subito dalla copia sul telefono; se c'è rete, scarico intanto
  // la versione nuova, che vedrai dalla prossima apertura.
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const hit = await cache.match("./");
      const refresh = fetch(new Request("./", { cache: "no-cache" }))
        .then((res) => (res.ok && !res.redirected ? cache.put("./", res) : undefined))
        .catch(() => undefined);
      if (hit) {
        event.waitUntil(refresh);
        return hit;
      }
      try {
        return await fetch(req);
      } catch (e) {
        return offline();
      }
    })());
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req))
  );
});
