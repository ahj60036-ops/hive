// يحفظ نسخة من التطبيق ليفتح بدون إنترنت. الشبكة أولًا دائمًا، فلا تتأخر النسخ الجديدة.
// بيانات الأعضاء في Supabase لا تمر من هنا ولا تُحفظ هنا.
const CACHE = "hive-v1";
const SHELL = ["./", "manifest.webmanifest", "icons/logo.svg", "icons/icon.svg", "fonts/alexandria-arabic.woff2", "fonts/alexandria-latin.woff2"];
const LIBRARY = "https://cdn.jsdelivr.net/npm/";
const ours = url => url.startsWith(self.registration.scope) || url.startsWith(LIBRARY);

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
});
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || !ours(request.url)) return;
  // كل روابط الصفحة، مثل ?v=17، تُحفظ كنسخة واحدة.
  const key = request.mode === "navigate" ? self.registration.scope : request.url;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then(cache => cache.put(key, copy)).catch(() => {}));
      }
      return response;
    } catch (error) {
      const saved = await caches.match(key, { ignoreVary: true });
      if (saved) return saved;
      throw error;
    }
  })());
});

// الصفحة ترسل ما حمّلته قبل تشغيل هذا الملف، ورسومات الملخص المفتوح.
self.addEventListener("message", event => {
  const urls = (event.data?.keep || []).filter(ours);
  event.waitUntil(caches.open(CACHE).then(cache => Promise.all(urls.map(async url => {
    if (!(await cache.match(url, { ignoreVary: true }))) await cache.add(url).catch(() => {});
  }))));
});
