/* Villa Notilus — web app (PWA), 22 déc. 2026.
   Hors-ligne doux : les pages et les images déjà vues restent
   disponibles sans connexion. Les audios ne sont gardés qu'après
   écoute (55 Mo en tout : on n'impose rien au téléphone). */
const CACHE = 'villa-notilus-v3-lisible-27dec-21h18';
const COQUILLE = [
  './', './index.html', './portail.html', './accueil.html',
  './episodes.html', './almanach.html', './malvoyants.html',
  './renseignements.html', './ephemeride-27-decembre.html',
  './proto-jeu-image-episode1.html', './dessine-avec-ta-voix.html',
  './retrouve-le-bon-vesper.html', './almanach-7-jours.html', './jeux-alphabet-prenom.html', './vesper.js', './i18n.js', './pwa.js',
  './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './images/accueil.jpg', './images/vesper-soleil.jpg'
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

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // polices Google etc. : réseau direct

  // Pages : réseau d'abord (toujours la dernière version), cache en secours hors-ligne.
  if (req.mode === 'navigate' || /\.(?:html|js|css|webmanifest)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req)
        .then((rep) => {
          const copie = rep.clone();
          caches.open(CACHE).then((c) => c.put(req, copie));
          return rep;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Images, audios écoutés, scripts : cache d'abord, mise à jour en arrière-plan.
  e.respondWith(
    caches.match(req).then((enCache) => {
      const reseau = fetch(req).then((rep) => {
        if (rep && rep.status === 200) {
          const copie = rep.clone();
          caches.open(CACHE).then((c) => c.put(req, copie));
        }
        return rep;
      }).catch(() => enCache);
      return enCache || reseau;
    })
  );
});
