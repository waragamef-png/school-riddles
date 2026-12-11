const CACHE = "school-riddles-v1";
const ASSETS = ["./", "./index.html", "./manifest.json", "./assets/a01.txt", "./assets/a02.txt", "./assets/a03.txt", "./assets/a04.txt", "./assets/a05.txt", "./assets/a06.txt", "./assets/a07.txt", "./assets/a08.txt", "./assets/a09.txt", "./assets/a10.txt", "./assets/a11.txt", "./assets/a12.txt", "./assets/a13.txt", "./assets/a14.txt", "./assets/a15.txt", "./assets/a16.txt", "./assets/a17.txt", "./assets/a18.txt", "./assets/a19.txt", "./assets/a20.txt", "./assets/q01.txt", "./assets/q02.txt", "./assets/q03.txt", "./assets/q04.txt", "./assets/q05.txt", "./assets/q06.txt", "./assets/q07.txt", "./assets/q08.txt", "./assets/q09.txt", "./assets/q10.txt", "./assets/q11.txt", "./assets/q12.txt", "./assets/q13.txt", "./assets/q14.txt", "./assets/q15.txt", "./assets/q16.txt", "./assets/q17.txt", "./assets/q18.txt", "./assets/q19.txt", "./assets/q20.txt"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  const isPage = e.request.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("index.html");
  if (isPage) {
    e.respondWith(
      fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
