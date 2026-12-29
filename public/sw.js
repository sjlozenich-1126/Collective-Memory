const CACHE_NAME = 'demopocrisy-archive-v3';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/assets/aistudio/7052d479be89ff28c0f1828c85ac50ec_4bac0372.gif',
  '/assets/aistudio/zeg-young-mbe_F4rTxOc-unsplash__1__e92fcb4f.jpg',
  '/assets/aistudio/Vintage_Merry_Christmas_Photo_Collage_Desktop_Wallpaper__1__b8275e93.png',
  '/assets/aistudio/Aesthetic_Vintage_Lifestyle_Photo_Collage_Instagram_Post__13__e1919696.png',
  '/assets/aistudio/Aesthetic_Vintage_Lifestyle_Photo_Collage_Instagram_Post__10__a2fd1f5b.png',
  '/src/assets/images/seattle_rainy_night_street_1798477730186.jpg',
  '/src/assets/images/harborview_corridor_night_1798477730314.jpg',
  '/src/assets/images/county_jail_exterior_dusk_1798477732017.jpg',
  '/src/assets/images/downtown_seattle_alley_wet_1798477730914.jpg',
  '/src/assets/images/archival_case_files_desk_1798477731609.jpg',
  '/src/assets/images/olympia_capitol_overcast_1798477731933.jpg',
  '/src/assets/images/covid_empty_seattle_2020_1798514480879.jpg',
  '/src/assets/images/east_precinct_night_vigil_1798514479190.jpg',
  '/src/assets/images/media_propaganda_screens_1798514482031.jpg',
  '/src/assets/images/king_county_courthouse_rain_1798514482021.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith(self.location.origin)) return;

  // Always network-first for navigation HTML so new Vercel deployments load immediately
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', clone)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
