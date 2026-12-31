const CACHE = "ventix-gestion-v43";
const ASSETS = ["./", "./index.html", "./jefes.html", "./manifest.webmanifest", "./manifest-jefes.webmanifest", "./icon-192.png", "./icon-512.png", "./caras/mijail-jechiu.jpg", "./caras/gheorghe-ganciari.jpg", "./caras/ion-ceban.jpg", "./caras/ruslan-rubaniak.jpg", "./caras/victor-tofan.jpg", "./caras/eduard-golub.jpg", "./caras/iurie-ivahnenco.jpg", "./caras/vasile-platon.jpg", "./caras/ion-dranga.jpg", "./caras/ion-apostol.jpg", "./caras/nazar-schab.jpg", "./caras/alexandru-chiriac.jpg", "./caras/daniel-cozma.jpg", "./caras/dimitrie-rosca.jpg", "./caras/sergio-serbinov.jpg", "./caras/ion-melega.jpg", "./caras/vladic-mamaev.jpg", "./caras/pavel-gisca.jpg", "./caras/ivan-voitctiv.jpg", "./caras/marin-razovan.jpg", "./caras/franklin-iglesias-moran.jpg", "./caras/vitali.jpg", "./furgonetas/opel-vivaro-1698hzn.jpg", "./furgonetas/iveco-1510-bkm.jpg", "./furgonetas/nissan-primastar-8689nfb.jpg", "./furgonetas/nissan-primastar-8287fhs.jpg"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request,{cache:"reload"}).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match(new URL(e.request.url).pathname.endsWith("jefes.html") ? "./jefes.html" : "./index.html")))
  );
});
