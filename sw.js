/* Villa Notilus — web app (PWA), réparation 27 déc. 2026 au soir.
   Incident « application en veille » : l'ancien service worker attendait
   le réseau sans limite pour chaque page, donc une connexion lente
   donnait l'impression que plus rien ne fonctionnait.
   Maintenant : réseau d'abord avec délai court, puis copie gardée ;
   l'application répond toujours. Les audios en lecture partielle
   (demandes Range) passent en direct, sans passer par le cache,
   pour que la lecture et l'avance fonctionnent sur le téléphone. */
const CACHE = 'villa-notilus-v9-vesper-accompagne-conseils-2janv-2027';
const COQUILLE = [
  './', './index.html', './portail.html', './accueil.html',
  './episodes.html', './almanach.html', './almanach-7-jours.html',
  './ephemeride-27-decembre.html', './malvoyants.html',
  './proto-jeu-image-episode1.html', './dessine-avec-ta-voix.html',
  './jeux-alphabet-prenom.html', './retrouve-le-bon-vesper.html',
  './renseignements.html', './vesper.js', './i18n.js', './pwa.js',
  './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './images/accueil.jpg', './images/vesper-soleil.jpg',
  './images/ephemeride-noel-montagnes.jpg', './images/vesper-veste-noire.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(COQUILLE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'villa-reveil') self.skipWaiting();
});

function garder(req, rep) {
  if (rep && rep.ok && rep.type === 'basic') {
    const copie = rep.clone();
    caches.open(CACHE).then((c) => c.put(req, copie)).catch(() => {});
  }
  return rep;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // polices Google etc. : réseau direct

  // Lecture audio/vidéo partielle : direct navigateur, jamais le cache.
  if (req.headers.has('range') || /\.(?:mp3|wav|ogg|m4a|mp4|webm)$/i.test(url.pathname)) return;

  // Pages et scripts : réseau d'abord, mais jamais plus de 3,5 s d'attente ;
  // ensuite la copie gardée répond, l'application ne reste pas en veille.
  if (req.mode === 'navigate' || /\.(?:html|js|css|webmanifest)$/.test(url.pathname)) {
    e.respondWith((async () => {
      const enCache = await caches.match(req, { ignoreSearch: true });
      try {
        const rep = await Promise.race([
          fetch(req),
          new Promise((_, rejeter) => setTimeout(() => rejeter(new Error('delai')), 3500))
        ]);
        return garder(req, rep);
      } catch (err) {
        if (enCache) return enCache;
        const accueil = await caches.match('./index.html');
        if (accueil && req.mode === 'navigate') return accueil;
        return fetch(req);
      }
    })());
    return;
  }

  // Images et le reste : copie gardée d'abord, mise à jour en arrière-plan.
  e.respondWith(
    caches.match(req).then((enCache) => {
      const reseau = fetch(req).then((rep) => garder(req, rep)).catch(() => enCache);
      return enCache || reseau;
    })
  );
});
