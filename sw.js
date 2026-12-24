/* Celá aplikácia vrátane 3D modelu sa uloží pri prvom otvorení. Ďalej funguje bez internetu. */
const VERSION = 'f2c4a9cba615';
const FILES = {"apple-touch-icon.png":"edfa3a0d1844","assets/barlow-condensed-latin-500-normal-BgYH2mbd.woff2":"460f141ec8f6","assets/barlow-condensed-latin-500-normal-HIEiP5Ov.woff":"a5c197a36d65","assets/barlow-condensed-latin-600-normal-BFJEwTuo.woff":"02e9d2ca2e9a","assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2":"215a93c696f4","assets/barlow-condensed-latin-ext-500-normal-B1RE8WP7.woff":"a77e06a3fc71","assets/barlow-condensed-latin-ext-500-normal-yA5ONLQ9.woff2":"a6ff9214bfa7","assets/barlow-condensed-latin-ext-600-normal-18ESti3H.woff2":"aef7edf54f79","assets/barlow-condensed-latin-ext-600-normal-Clv9cIcR.woff":"6f347f2da2fb","assets/barlow-latin-400-normal-fsAxiSwU.woff":"7376a9d87b48","assets/barlow-latin-400-normal-qiz4-Cze.woff2":"b0a8ad37ac45","assets/barlow-latin-500-normal-BPAOfeC8.woff2":"cd759df8ef9e","assets/barlow-latin-500-normal-C1h8hMer.woff":"1034267b215d","assets/barlow-latin-600-normal-CNwfPWQD.woff":"cb76adc8642e","assets/barlow-latin-600-normal-DILqtrty.woff2":"4b52ddd4836b","assets/barlow-latin-ext-400-normal-CvBsJvxq.woff":"ce81f40f48a2","assets/barlow-latin-ext-400-normal-HxX4XjxC.woff2":"122b24bc2a90","assets/barlow-latin-ext-500-normal-CJPcKP2Q.woff":"2206088db6ce","assets/barlow-latin-ext-500-normal-DOaysfXq.woff2":"3facdf66b607","assets/barlow-latin-ext-600-normal-B8NK_A3D.woff2":"b7f099c42196","assets/barlow-latin-ext-600-normal-DMVRjfRT.woff":"b46b58c780d5","assets/CarStage-CDj8mqc7.js":"c8b952d08d62","assets/casova-os-day-k-DMj_QiEB.webp":"8ad96c886869","assets/casova-os-day-w-r2R9oxx0.webp":"d28b94b0ffdd","assets/casova-os-night-k-B4nKd8ev.webp":"97b11556b38f","assets/casova-os-night-w-jNt8MC26.webp":"bde45ef79b44","assets/dokumenty-day-k-BdaTjmRy.webp":"4f7c7c7f0077","assets/dokumenty-day-w-u9OfHFgp.webp":"b4635370963a","assets/dokumenty-night-k-BjB0BDMy.webp":"7142925f7337","assets/dokumenty-night-w-Bb1x441C.webp":"064fb520198f","assets/drape-BJOFX6sr.bin":"d99632c43ba5","assets/garaz-day-k-CR0pOklp.webp":"3d987bfe8f31","assets/garaz-day-w-Cb0JTjCH.webp":"e9cdc9c0e0a3","assets/garaz-night-k-qc_ZGZRh.webp":"64d9d0e7a597","assets/garaz-night-w-BcomI4CS.webp":"08103a913ec7","assets/gtr-B5jrg5G4.glb":"05b3baeac295","assets/index-CEmY9seD.css":"e12e44a94829","assets/index-ldSiLXfS.js":"2e426f1ee431","assets/naklady-day-k-CF8Zb4IY.webp":"4791eafdb7ab","assets/naklady-day-w-CJVTr4Ny.webp":"3f2d7dbd91ea","assets/naklady-night-k-DKkh4YQI.webp":"c43a54a18612","assets/naklady-night-w-B7IF3pB5.webp":"e3f516b49a6d","assets/nastavenia-day-k-FoHKzECA.webp":"dcd3545d735a","assets/nastavenia-day-w-CUZ7FlJl.webp":"cb035da59844","assets/nastavenia-night-k-CiV-7_t4.webp":"ff9fd6d160b4","assets/nastavenia-night-w-DVFvCmsi.webp":"c940c7562dfb","assets/odkryte-night-t-CncqsO6c.webp":"b709b77390c3","assets/odkryte-night-w-OL6UPf2c.webp":"63ea3d8e4b04","assets/pdf-display-CefuhZFX.ttf":"aa4611be5fa1","assets/pdf-DzyJxNRi.js":"d7a2c667434e","assets/pdf-regular-SZcw8efZ.ttf":"3e2233ca6cc8","assets/pdf-semibold-BwO2OsqI.ttf":"9414c54967d5","assets/plachta-day-k-DUFQDHD8.webp":"c42e77c3d19c","assets/plachta-day-w-B_PIXRhA.webp":"f4995f45ba7c","assets/plachta-night-k-zsjIVCWh.webp":"5806e64ce7b5","assets/plachta-night-w-CYuqwmR4.webp":"047784647330","assets/prazdna-day-k-BDpuzgEn.webp":"01ac636b6d37","assets/prazdna-day-w-DB6PdRpc.webp":"ad9b9116f26f","assets/prazdna-night-k-0qgSTgqf.webp":"afac47d5dbda","assets/prazdna-night-w-BfFhxR1L.webp":"7a5bf29cb8eb","assets/servis-day-k-CNzwKSGQ.webp":"0b9b2394bc54","assets/servis-day-w-JgvNEnJT.webp":"848825dd5b83","assets/servis-night-k-6CKpgHjQ.webp":"6519d8880c9a","assets/servis-night-w-DVCwW02b.webp":"31223ebc7290","assets/shots-DsmwHRM6.js":"b33e916bb24f","assets/snap-pYjlRV_9.js":"fcd97a08c69d","assets/tankovanie-day-k-Cf2m5lNx.webp":"7f65d42da2bb","assets/tankovanie-day-w-CdAKHCwQ.webp":"981adc8dba35","assets/tankovanie-night-k-BvVFcWFR.webp":"7d2411509683","assets/tankovanie-night-w-B96_W8pm.webp":"ec885d8a3921","assets/terminy-day-k-B0J_hpgX.webp":"1735d1a4fdb8","assets/terminy-day-w-DKdhCuyB.webp":"636f05db0f97","assets/terminy-night-k-D5ILL0Sl.webp":"fc79148339cb","assets/terminy-night-w-DN0G9gy0.webp":"ff4aa365b53b","assets/three.core-DpVGW4cc.js":"15d6e9f42e72","assets/unveil-fY0POvO2.js":"304c9de21203","assets/unveil-pose-uUzbjhBv.js":"4970d37dc82c","assets/viewer-CdkN8tnR.js":"4caedb2a9fad","assets/zakryte-night-t-C3PeJSsp.webp":"4b6c0ad85e54","assets/zakryte-night-w-DHYiJOaY.webp":"187de71f7d17","icon-192.png":"af741760fb61","icon-512.png":"e722689f7aeb","icon-64.png":"eb6db930614a","icon-maskable.png":"79c3fa3d7c9a","index.html":"23f27ddcd51b","licencie.txt":"73bf3b3041a8","manifest.webmanifest":"2c86a46527c7","start/1125x2436.png":"261f26c2d30d","start/1170x2532.png":"a891aff75194","start/1179x2556.png":"3156cb0cd074","start/1206x2622.png":"33aa497198d8","start/1242x2688.png":"d74856c421eb","start/1260x2736.png":"cbdc2a7c9606","start/1284x2778.png":"4e32847adfc1","start/1290x2796.png":"9482966ee688","start/1320x2868.png":"a92bea654806","start/750x1334.png":"abbe0f983e72","start/828x1792.png":"e35182cede15"};
const PREFIX = 'autopilot-';
const CACHE = PREFIX + VERSION;
/** Značka verzií, ktoré vedia aktualizáciu samy ponúknuť. Zostavenia spred prerábky ju nemajú. */
const MARK = () => self.registration.scope + '?ponuka-aktualizacie';
const key = (path, rev) => new URL(path, self.registration.scope).href + '?rev=' + rev;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.put(MARK(), new Response('1'));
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
    // Staršie verzie bez značky by človeka nechali na starej stránke, preto ich nová vystrieda hneď. Ďalšie už čakajú na súhlas.
    const marked = await Promise.all(older.map(async (name) => !!(await (await caches.open(name)).match(MARK()))));
    if (marked.includes(false)) await self.skipWaiting();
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
