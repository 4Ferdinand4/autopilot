/* Celá aplikácia vrátane 3D modelu sa uloží pri prvom otvorení. Ďalej funguje bez internetu. */
const VERSION = 'b7d4b4a4eb89';
const FILES = {"apple-touch-icon.png":"0bf313977235","assets/barlow-condensed-latin-500-normal-BgYH2mbd.woff2":"460f141ec8f6","assets/barlow-condensed-latin-500-normal-HIEiP5Ov.woff":"a5c197a36d65","assets/barlow-condensed-latin-600-normal-BFJEwTuo.woff":"02e9d2ca2e9a","assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2":"215a93c696f4","assets/barlow-condensed-latin-ext-500-normal-B1RE8WP7.woff":"a77e06a3fc71","assets/barlow-condensed-latin-ext-500-normal-yA5ONLQ9.woff2":"a6ff9214bfa7","assets/barlow-condensed-latin-ext-600-normal-18ESti3H.woff2":"aef7edf54f79","assets/barlow-condensed-latin-ext-600-normal-Clv9cIcR.woff":"6f347f2da2fb","assets/barlow-latin-400-normal-fsAxiSwU.woff":"7376a9d87b48","assets/barlow-latin-400-normal-qiz4-Cze.woff2":"b0a8ad37ac45","assets/barlow-latin-500-normal-BPAOfeC8.woff2":"cd759df8ef9e","assets/barlow-latin-500-normal-C1h8hMer.woff":"1034267b215d","assets/barlow-latin-600-normal-CNwfPWQD.woff":"cb76adc8642e","assets/barlow-latin-600-normal-DILqtrty.woff2":"4b52ddd4836b","assets/barlow-latin-ext-400-normal-CvBsJvxq.woff":"ce81f40f48a2","assets/barlow-latin-ext-400-normal-HxX4XjxC.woff2":"122b24bc2a90","assets/barlow-latin-ext-500-normal-CJPcKP2Q.woff":"2206088db6ce","assets/barlow-latin-ext-500-normal-DOaysfXq.woff2":"3facdf66b607","assets/barlow-latin-ext-600-normal-B8NK_A3D.woff2":"b7f099c42196","assets/barlow-latin-ext-600-normal-DMVRjfRT.woff":"b46b58c780d5","assets/CarStage-DxmXEcxJ.js":"d1dae7d747cb","assets/gtr-B5jrg5G4.glb":"05b3baeac295","assets/index-72izZDvX.js":"8093c77884e9","assets/index-BCJ1Q9PI.css":"e8c04a15ffeb","assets/pdf-display-CefuhZFX.ttf":"aa4611be5fa1","assets/pdf-DjRKh3kg.js":"306802f5aaa9","assets/pdf-regular-SZcw8efZ.ttf":"3e2233ca6cc8","assets/pdf-semibold-BwO2OsqI.ttf":"9414c54967d5","icon-192.png":"6dc1919d9b07","icon-512.png":"5dc294f9320e","icon-maskable.png":"3a48ed6a0e92","icon.svg":"a6ceb7ce85cb","index.html":"11361f305d43","licencie.txt":"443b08750ed1","manifest.webmanifest":"d99d31330e27"};
const PREFIX = 'autopilot-';
const CACHE = PREFIX + VERSION;
const key = (path, rev) => new URL(path, self.registration.scope).href + '?rev=' + rev;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const older = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
    const queue = Object.entries(FILES);
    // Nezmenené súbory sa prevezmú zo staršej verzie, sťahuje sa iba to, čo je nové.
    const worker = async () => {
      for (let item = queue.shift(); item; item = queue.shift()) {
        const [path, rev] = item;
        const id = key(path, rev);
        if (await cache.match(id)) continue;
        let response;
        for (const name of older) { response = await (await caches.open(name)).match(id); if (response) break; }
        if (!response) {
          response = await fetch(new Request(new URL(path, self.registration.scope), { cache: 'reload' }));
          if (!response.ok) throw new Error(path + ' ' + response.status);
        }
        await cache.put(id, response);
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => { if (event.data === 'activate') self.skipWaiting(); });

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const scope = self.registration.scope;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const path = decodeURIComponent(new URL(request.url).pathname.slice(new URL(scope).pathname.length)) || 'index.html';
  const file = request.mode === 'navigate' ? 'index.html' : path;
  if (!(file in FILES)) return;
  event.respondWith((async () => (await (await caches.open(CACHE)).match(key(file, FILES[file]))) || fetch(request))());
});
