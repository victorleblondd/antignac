/* Antignac — petits comportements du site (le site reste lisible sans JavaScript) */
(function () {
  'use strict';

  /* ----- Menu principal sur mobile ----- */
  var bouton = document.querySelector('.bouton-menu');
  var menu = document.getElementById('menu-principal');
  if (bouton && menu) {
    bouton.addEventListener('click', function () {
      var ouvert = bouton.getAttribute('aria-expanded') === 'true';
      bouton.setAttribute('aria-expanded', String(!ouvert));
      menu.classList.toggle('ouverte', !ouvert);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') {
        bouton.setAttribute('aria-expanded', 'false');
        menu.classList.remove('ouverte');
        bouton.focus();
      }
    });
  }

  /* ----- Date du jour à Antignac (fuseau Europe/Paris) ----- */
  function maintenantParis() {
    try {
      var parts = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short'
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var jours = { 'lun.': 1, 'mar.': 2, 'mer.': 3, 'jeu.': 4, 'ven.': 5, 'sam.': 6, 'dim.': 7 };
      return {
        iso: o.year + '-' + o.month + '-' + o.day,
        jour: jours[o.weekday] || ((new Date().getDay() + 6) % 7) + 1
      };
    } catch (err) {
      var d = new Date();
      var m = String(d.getMonth() + 1).padStart(2, '0');
      return { iso: d.getFullYear() + '-' + m + '-' + String(d.getDate()).padStart(2, '0'), jour: ((d.getDay() + 6) % 7) + 1 };
    }
  }
  var ici = maintenantParis();

  function ajouterJours(iso, n) {
    var p = iso.split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.toISOString().slice(0, 10);
  }

  /* ----- Bandeau d'alerte de l'accueil : affiché pendant 3 jours, ou jusqu'à la date indiquée ----- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-bandeau-date]'), function (el) {
    var debut = el.getAttribute('data-bandeau-date');
    var fin = el.getAttribute('data-bandeau-fin') || ajouterJours(debut, 3);
    if (ici.iso >= debut && ici.iso <= fin) { el.hidden = false; }
  });

  /* ----- Agenda : masque les rendez-vous passés (le site n'est reconstruit qu'à chaque publication) ----- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-agenda]'), function (liste) {
    var visibles = 0;
    Array.prototype.forEach.call(liste.querySelectorAll('[data-fin]'), function (item) {
      if (item.getAttribute('data-fin') < ici.iso) { item.hidden = true; } else { visibles++; }
    });
    var vide = liste.nextElementSibling;
    if (vide && vide.hasAttribute('data-agenda-vide')) { vide.hidden = visibles !== 0; }
    /* Accueil : plus aucun rendez-vous, la rubrique disparaît (et les fonds des suivantes s'inversent) */
    var rubrique = visibles === 0 && liste.closest('[data-section-agenda]');
    if (rubrique) {
      rubrique.hidden = true;
      for (var s = rubrique.nextElementSibling; s; s = s.nextElementSibling) {
        if (s.classList.contains('section')) { s.classList.toggle('section--teintee'); }
      }
    }
  });

  /* ----- Collecte des ordures ménagères : la prochaine date (accueil) et les dates passées (Vie pratique) ----- */
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  function enDate(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function enClair(iso) {
    var d = enDate(iso);
    var n = d.getUTCDate();
    return JOURS[d.getUTCDay()] + ' ' + (n === 1 ? '1er' : n) + '\u00a0' + MOIS[d.getUTCMonth()];
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-collecte]'), function (carte) {
    var aVenir = carte.getAttribute('data-collecte').split(',').filter(function (d) { return d >= ici.iso; });
    var date = carte.querySelector('[data-collecte-date]');
    var delai = carte.querySelector('[data-collecte-delai]');
    var suite = carte.querySelector('[data-collecte-suite]');
    if (!aVenir.length) {
      date.textContent = 'Calendrier à venir';
      delai.hidden = true;
      suite.textContent = "Les dates de l'année suivante seront publiées ici.";
      return;
    }
    var jours = Math.round((enDate(aVenir[0]) - enDate(ici.iso)) / 86400000);
    date.textContent = enClair(aVenir[0]);
    delai.textContent = jours === 0 ? "C'est aujourd'hui" : jours === 1 ? "C'est demain\u00a0: sortez la poubelle ce soir" : 'Dans ' + jours + '\u00a0jours';
    delai.hidden = false;
    suite.textContent = (aVenir.length > 1 ? 'Ensuite\u00a0: ' + enClair(aVenir[1]) + (aVenir.length > 2 ? ', puis ' + enClair(aVenir[2]) : '') + '. ' : '') +
      (jours > 1 ? 'Sortez la poubelle la veille.' : '');
  });
  var prochaineTrouvee = false;
  Array.prototype.forEach.call(document.querySelectorAll('[data-jour-collecte]'), function (jour) {
    var passee = jour.getAttribute('data-jour-collecte') < ici.iso;
    if (!passee && prochaineTrouvee) { return; }
    jour.classList.add(passee ? 'passee' : 'prochaine');
    var mention = document.createElement('span');
    mention.className = 'visuellement-cache';
    mention.textContent = passee ? ' (passée)' : ' (prochaine collecte)';
    jour.firstElementChild.appendChild(mention);
    if (!passee) { prochaineTrouvee = true; }
  });

  /* ----- Le viaduc : l'autorail le traverse une fois, quand le dessin arrive à l'écran ----- */
  if (window.IntersectionObserver && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var veilleur = new IntersectionObserver(function (vues) {
      vues.forEach(function (vue) {
        if (!vue.isIntersecting) { return; }
        vue.target.classList.add('viaduc--en-route');
        vue.target.classList.remove('viaduc--en-attente');
        veilleur.unobserve(vue.target);
      });
    }, { threshold: .6 });
    Array.prototype.forEach.call(document.querySelectorAll('[data-viaduc]'), function (dessin) {
      dessin.classList.add('viaduc--en-attente');
      veilleur.observe(dessin);
    });
  }

  /* ----- Fermeture exceptionnelle de la mairie : la phrase disparaît une fois la date passée ----- */
  var mairieFermee = false;
  Array.prototype.forEach.call(document.querySelectorAll('[data-fermeture-au]'), function (el) {
    if (ici.iso > el.getAttribute('data-fermeture-au')) { el.hidden = true; }
    else if (ici.iso >= el.getAttribute('data-fermeture-du')) { mairieFermee = true; }
  });

  /* ----- Horaires : met en évidence le jour en cours (couleur et mention « aujourd'hui »), sauf fermeture ----- */
  Array.prototype.forEach.call(document.querySelectorAll('dl.horaires [data-jour]'), function (ligne) {
    if (mairieFermee || +ligne.getAttribute('data-jour') !== ici.jour) { return; }
    ligne.classList.add('aujourdhui');
    var jour = ligne.querySelector('dt');
    if (jour) {
      var virgule = document.createElement('span');
      virgule.className = 'visuellement-cache';
      virgule.textContent = ', ';
      var mention = document.createElement('span');
      mention.className = 'mention-jour';
      mention.textContent = "aujourd'hui";
      jour.appendChild(virgule);
      jour.appendChild(mention);
    }
  });

  /* ----- Message de statut lu par les lecteurs d'écran (vidé puis rempli, pour être relu à chaque fois) ----- */
  function annoncer(zone, message) {
    if (!zone) { return; }
    zone.textContent = '';
    setTimeout(function () { zone.textContent = message; }, 100);
  }

  /* ----- Infos & Alertes : filtres ----- */
  var filtres = document.querySelector('[data-filtres]');
  if (filtres) {
    var boutons = Array.prototype.slice.call(filtres.querySelectorAll('button[data-filtre]'));
    var avis = Array.prototype.slice.call(document.querySelectorAll('.liste-avis .avis'));
    var mois = Array.prototype.slice.call(document.querySelectorAll('.liste-avis .mois'));
    var vide = document.querySelector('[data-aucun-resultat]');
    var statutAvis = document.querySelector('.liste-avis [data-statut-filtres]');
    filtres.hidden = false;
    var appliquer = function (valeur) {
      boutons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filtre') === valeur)); });
      var visibles = 0;
      avis.forEach(function (a) {
        var ok = valeur === 'tout' || a.getAttribute('data-type') === valeur || a.getAttribute('data-theme') === valeur;
        a.hidden = !ok;
        if (ok) { visibles++; }
      });
      mois.forEach(function (titre) {
        var el = titre.nextElementSibling, garde = false;
        while (el && !el.classList.contains('mois')) {
          if (el.classList.contains('avis') && !el.hidden) { garde = true; }
          el = el.nextElementSibling;
        }
        titre.hidden = !garde;
      });
      if (vide) { vide.hidden = visibles !== 0; }
      annoncer(statutAvis, visibles === 0 ? 'Aucun avis dans cette catégorie.' :
        visibles + (visibles > 1 ? ' avis affichés.' : ' avis affiché.'));
    };
    boutons.forEach(function (b) {
      b.addEventListener('click', function () { appliquer(b.getAttribute('data-filtre')); });
    });
  }

  /* ----- Affichage légal : filtres par type et par année ----- */
  var filtresActes = document.querySelector('[data-filtres-actes]');
  if (filtresActes) {
    var actes = Array.prototype.slice.call(document.querySelectorAll('.liste-actes .acte'));
    var titresAnnees = Array.prototype.slice.call(document.querySelectorAll('.liste-actes .annee'));
    var videActes = document.querySelector('[data-actes-vide]');
    var statutActes = document.querySelector('.liste-actes [data-statut-filtres]');
    var choix = { type: 'tout', annee: 'tout' };
    var boutonsActes = Array.prototype.slice.call(filtresActes.querySelectorAll('button[data-critere]'));
    filtresActes.hidden = false;
    var appliquerActes = function () {
      var visibles = 0;
      actes.forEach(function (a) {
        var ok = (choix.type === 'tout' || a.getAttribute('data-type') === choix.type) &&
                 (choix.annee === 'tout' || a.getAttribute('data-annee') === choix.annee);
        a.hidden = !ok;
        if (ok) { visibles++; }
      });
      titresAnnees.forEach(function (titre) {
        var el = titre.nextElementSibling, garde = false;
        while (el && !el.classList.contains('annee')) {
          if (el.classList.contains('acte') && !el.hidden) { garde = true; }
          el = el.nextElementSibling;
        }
        titre.hidden = !garde;
      });
      if (videActes) { videActes.hidden = visibles !== 0; }
      annoncer(statutActes, visibles === 0 ? 'Aucun document ne correspond à cette sélection.' :
        visibles + (visibles > 1 ? ' documents affichés.' : ' document affiché.'));
    };
    boutonsActes.forEach(function (b) {
      b.addEventListener('click', function () {
        var critere = b.getAttribute('data-critere');
        choix[critere] = b.getAttribute('data-valeur');
        boutonsActes.forEach(function (x) {
          if (x.getAttribute('data-critere') === critere) { x.setAttribute('aria-pressed', String(x === b)); }
        });
        appliquerActes();
      });
    });
  }

  /* ----- Tableaux larges : quand le tableau déborde (petit écran, texte agrandi), sa zone défilante
           devient atteignable au clavier pour pouvoir le faire défiler ----- */
  Array.prototype.forEach.call(document.querySelectorAll('.tableau-defilant'), function (zone) {
    var legende = zone.querySelector('caption');
    var verifier = function () {
      if (zone.scrollWidth > zone.clientWidth + 1) {
        zone.setAttribute('tabindex', '0');
        zone.setAttribute('role', 'region');
        if (legende) { zone.setAttribute('aria-label', legende.textContent.trim()); }
      } else {
        zone.removeAttribute('tabindex');
        zone.removeAttribute('role');
        zone.removeAttribute('aria-label');
      }
    };
    verifier();
    if (window.ResizeObserver) { new ResizeObserver(verifier).observe(zone.firstElementChild || zone); }
    else { window.addEventListener('resize', verifier); }
  });

  /* ----- Ouvrir l'avis ciblé par un lien (#ancre) ----- */
  function ouvrirCible() {
    if (!location.hash) { return; }
    var cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!cible) { return; }
    if (cible.hidden && filtres) {
      var tout = filtres.querySelector('[data-filtre="tout"]');
      if (tout) { tout.click(); }
    }
    var details = cible.querySelector('details');
    if (details) { details.open = true; }
  }
  ouvrirCible();
  window.addEventListener('hashchange', ouvrirCible);

  /* ----- Accueil : diaporama des photos du bandeau (une photo toutes les 6 secondes) ----- */
  var diaporama = document.querySelector('[data-diaporama]');
  var commandes = diaporama && diaporama.querySelector('.heros-commandes');
  if (commandes) {
    var diapos = Array.prototype.slice.call(diaporama.querySelectorAll('.heros-diapo'));
    var points = Array.prototype.slice.call(commandes.querySelectorAll('[data-diapo]'));
    var boutonPause = commandes.querySelector('[data-pause]');
    var legende = diaporama.querySelector('[data-legende-photo]');
    var DUREE = 6000;
    var actuelle = 0;
    var minuteur = null;
    /* Arrêté d'office si le visiteur a demandé moins d'animations ou d'économiser les données */
    var arret = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
      !!(navigator.connection && navigator.connection.saveData);
    var survol = false; /* souris sur le bandeau : pause le temps du survol */
    var focusClavier = false; /* commandes atteintes au clavier : pause aussi */

    /* Sur téléphone, la version légère des photos */
    var petit = !!(window.matchMedia && window.matchMedia('(max-width: 600px)').matches);

    /* Charge la photo d'une diapositive avant de l'afficher */
    var charger = function (diapo) {
      var url = (petit && diapo.getAttribute('data-photo-petite')) || diapo.getAttribute('data-photo');
      if (!url) { return Promise.resolve(); }
      return new Promise(function (fini) {
        var image = new Image();
        image.onload = image.onerror = function () {
          diapo.style.setProperty('--photo', 'url("' + url + '")');
          diapo.removeAttribute('data-photo');
          fini();
        };
        image.src = url;
      });
    };
    var montrer = function (n) {
      actuelle = n;
      diapos.forEach(function (d, i) { d.classList.toggle('heros-diapo--active', i === n); });
      if (legende) { legende.textContent = diapos[n].getAttribute('data-legende'); }
      points.forEach(function (p, i) {
        if (i === n) { p.setAttribute('aria-current', 'true'); } else { p.removeAttribute('aria-current'); }
      });
    };
    var enMarche = function () { return !arret && !survol && !focusClavier && !document.hidden; };
    var planifier = function () {
      clearTimeout(minuteur);
      if (!enMarche()) { return; }
      minuteur = setTimeout(function () {
        var suivante = (actuelle + 1) % diapos.length;
        charger(diapos[suivante]).then(function () {
          if (!enMarche()) { return; }
          montrer(suivante);
          planifier();
          charger(diapos[(suivante + 1) % diapos.length]);
        });
      }, DUREE);
    };
    var majPause = function () {
      commandes.classList.toggle('est-en-pause', arret);
      boutonPause.setAttribute('aria-label', arret ? 'Lancer le diaporama' : 'Mettre en pause le diaporama');
    };

    boutonPause.addEventListener('click', function () {
      arret = !arret;
      majPause();
      planifier();
    });
    /* Choisir une photo arrête le défilement (le bouton le relance) */
    points.forEach(function (p) {
      p.addEventListener('click', function () {
        var n = +p.getAttribute('data-diapo');
        arret = true;
        majPause();
        planifier();
        charger(diapos[n]).then(function () { montrer(n); });
      });
    });
    diaporama.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') { survol = true; planifier(); }
    });
    diaporama.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') { survol = false; planifier(); }
    });
    commandes.addEventListener('focusin', function (e) {
      var clavier = true;
      try { clavier = e.target.matches(':focus-visible'); } catch (err) { /* navigateur ancien */ }
      if (clavier) { focusClavier = true; planifier(); }
    });
    commandes.addEventListener('focusout', function (e) {
      if (!commandes.contains(e.relatedTarget)) { focusClavier = false; planifier(); }
    });
    document.addEventListener('visibilitychange', planifier);

    commandes.hidden = false;
    majPause();
    /* Les photos suivantes se chargent une fois la page affichée */
    var demarrer = function () {
      if (!arret) { charger(diapos[1]); }
      planifier();
    };
    if (document.readyState === 'complete') { demarrer(); } else { window.addEventListener('load', demarrer); }
  }
})();
