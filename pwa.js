/* Villa Notilus — web app : enregistrement du service worker
   et bouton « Installer la Villa » (22 déc. 2026).
   Le bouton n'apparaît que si le téléphone peut vraiment installer,
   ou sur iPhone/iPad avec l'explication Partager → Écran d'accueil.
   Déjà installée (plein écran) : aucun bouton. */
(function () {
  'use strict';

  if ('serviceWorker' in navigator) {
    // Enregistrement tout de suite, sans attendre le chargement complet
    // des grosses illustrations et des audios (incident 27 déc. au soir :
    // l'application semblait en veille et ne se mettait plus à jour).
    var recharge = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (recharge) return; recharge = true;
      try {
        var dernier = Number(sessionStorage.getItem('villa-maj') || 0);
        if (Date.now() - dernier > 60000) {
          sessionStorage.setItem('villa-maj', String(Date.now()));
          window.location.reload(); // une fois, pour voir la nouvelle version
        }
      } catch (e) { /* le site marche quand même */ }
    });
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      function reveiller() {
        reg.update().catch(function () {});
        if (reg.waiting) reg.waiting.postMessage('villa-reveil');
      }
      reveiller(); // chercher la dernière version à chaque ouverture
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) reveiller(); // et à chaque retour dans l'application
      });
      window.addEventListener('focus', reveiller);
      reg.addEventListener('updatefound', function () {
        var nouveau = reg.installing;
        if (!nouveau) return;
        nouveau.addEventListener('statechange', function () {
          if (nouveau.state === 'installed' && navigator.serviceWorker.controller) {
            nouveau.postMessage('villa-reveil');
          }
        });
      });
    }).catch(function () { /* hors-ligne indisponible, le site marche quand même */ });
  }

  var dejaInstallee = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (dejaInstallee) return;

  var invite = null;
  var bouton = null;

  function creerBouton(texte, action) {
    if (bouton) return bouton;
    bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.id = 'btn-installer-villa';
    bouton.textContent = texte;
    bouton.setAttribute('aria-label', 'Installer la Villa Notilus comme une application sur cet appareil');
    bouton.style.cssText = [
      'position:fixed', 'right:14px',
      'bottom:calc(74px + env(safe-area-inset-bottom,0px))', 'z-index:70',
      'font-family:Fredoka,Nunito,system-ui,sans-serif', 'font-size:13px', 'font-weight:600',
      'padding:9px 16px', 'border-radius:999px', 'cursor:pointer',
      'border:1.5px solid #e9a83a', 'color:#2b3566',
      'background:linear-gradient(135deg,#fff8ec,#fdeef4)',
      'box-shadow:0 8px 22px rgba(43,53,102,.28)'
    ].join(';');
    bouton.addEventListener('click', action);
    document.body.appendChild(bouton);
    return bouton;
  }

  function retirerBouton() {
    if (bouton && bouton.parentNode) bouton.parentNode.removeChild(bouton);
    bouton = null;
  }

  // Android / Chrome / Edge : vraie invite d'installation.
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    invite = e;
    creerBouton('📲 Installer la Villa', function () {
      if (!invite) return;
      invite.prompt();
      invite.userChoice.then(function (choix) {
        if (choix && choix.outcome === 'accepted') retirerBouton();
        invite = null;
      });
    });
  });

  window.addEventListener('appinstalled', retirerBouton);

  // iPhone / iPad (Safari) : pas d'invite automatique, on explique doucement.
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (ios) {
    creerBouton('📲 Installer la Villa', function () {
      window.alert('Pour installer la Villa Notilus :\n\n1. Touche le bouton Partager (le carré avec une flèche).\n2. Choisis « Sur l’écran d’accueil ».\n3. Touche « Ajouter ».\n\nLa Villa aura alors sa propre icône, comme une application.');
    });
  }
})();
