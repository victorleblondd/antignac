# Antignac — proposition de nouveau site pour la commune

Proposition de nouveau site pour la commune d'Antignac (Cantal, 15240), sur le modèle du site de
[Saint-Bonnet-de-Condat](https://saint-bonnet-de-condat.fr/), publiée avec GitHub Pages :
https://victorleblondd.github.io/antignac/

La commune a déjà un site officiel, [mairie-antignac.fr](https://www.mairie-antignac.fr/). Tant que la mairie
n'a pas adopté la proposition (`proposition: true` dans `_config.yml`), chaque page affiche un bandeau
« Proposition de nouveau site » qui renvoie vers le site officiel actuel (`site_officiel_actuel`), le site n'est
pas référencé par les moteurs de recherche et les mentions légales sont au nom de l'auteur de la proposition.

GitHub construit le site automatiquement (Jekyll) à chaque modification de la branche `main`.
Aucune installation n'est nécessaire.

## Sources des contenus

Informations relevées le 30 décembre 2026.

- La mairie d'Antignac : ses avis, le bulletin « Antignac-infos » n° 18 (septembre 2026), les procès-verbaux du conseil municipal de mars à septembre 2026 et le site actuel de la commune (mairie-antignac.fr) ; l'annuaire de l'administration Service-Public (fiche modifiée le 5 mai 2026) : coordonnées et horaires.
- Sumène Artense communauté : collecte et calendrier 2027, déchetterie, PLUi (approuvé le 10 décembre 2026, en vigueur depuis le 18), assainissement, transport scolaire et solidaire, enfance, santé, portage de repas, France services.
- L'office de tourisme de Sumène Artense : randonnées, escalade, visites, marché, artisans d'art, hébergements.
- La Région Auvergne-Rhône-Alpes : ligne C31 Bort-les-Orgues – Murat (horaires du 1er septembre 2026 au 31 août 2027) et tarifs 2027.
- Le Répertoire national des élus et la base nationale des intercommunalités (Banatic) ; le Journal officiel : les associations.
- L'Insee : population municipale 2025 (285 habitants), recensements depuis 1968, dates du recensement 2027 ; l'IGN, l'API Découpage administratif et la Base adresse nationale : superficie, altitudes, communes voisines, lieux-dits et adresses.
- Geneawiki et Wikipédia : la réunion des trois communes en 1826, la création de La Monselie en 1870, les personnalités ; la BnF : les livres de François-Paul Raynal.
- Le ministère de la Culture : Notre-Dame du Roc-Vignonnet (PA00093440), Saint-Pierre-ès-Liens (PA00093441), Saint-Ferréol de Salsignac (PA00093442), viaduc de Salsignac (IA15000011) et autres notices de l'Inventaire général.
- GéoDAE (défibrillateurs), l'association Accès Santé Nord Cantal et Santé.fr (soignants), l'annuaire de l'éducation (école et collège), VigiEau (sécheresse), la préfecture du Cantal (équipements d'hiver ; arrêté DREAL-AURA-EHN-2026-69).

Les textes sont réécrits pour ce site. Seuls les avis de la mairie et l'arrêté préfectoral sont repris tels quels.

## À confirmer avec la mairie

- **Défibrillateur de la salle polyvalente** : la base nationale GéoDAE le déclare « hors service » (fiche mise à jour le 7 mars 2024). Si l'appareil fonctionne, corriger la fiche GéoDAE, puis `vie-pratique.html` (`#defibrillateurs`).
- **Adresse et courriel de la mairie** : 19 rue Paul-Antoine-Mirande (la mairie et Service-Public) ; la Base adresse nationale écrit « de Mirande ». Le courriel retenu est celui de l'avis « Infos pratiques mairie » ; d'autres adresses circulent.
- **Horaires du mardi matin** : fermeture à 12 h 15 d'après la mairie, à 12 h d'après Service-Public.
- **Auberge de la Sumène** : date de réouverture après les travaux, horaires, et ouverture du gîte de groupe.
- **Marché** : date du premier marché de janvier 2027 (l'année 2026 a 53 semaines) et heure de début (8 h ou 9 h).
- **Recensement** : la mairie annonce une fin « fin février », l'Insee le 20 février ; l'agenda reprend la date de l'Insee.
- **La Ressourcerie** : le dimanche, de 9 h à 12 h d'après son site, de 10 h à 12 h d'après le site actuel de la commune.
- **Maison de la minéralogie** : ouverture le 1er juin d'après l'office de tourisme, le 1er mai d'après le site actuel de la commune.
- **Bibliothèque, salle polyvalente** : horaires et tarifs de location.
- **Agence postale** : aucune n'est citée, faute de source récente.
- **Conseil municipal** : Marie-Agnès Bremont et Robin Fialip remplacent deux conseillères démissionnaires, d'après les procès-verbaux ; le Répertoire national des élus n'est pas encore à jour.
- **Site actuel** : il indique encore l'ancienne ligne de car C24 (remplacée par la C31) et l'ancien document d'urbanisme.
- **Commerces, artisans, hébergements** : horaires et téléphones, à faire relire par chacun.
- **Photo du viaduc** : aucune photo n'est reprise. Celle de Wikimedia Commons (un autorail sur le viaduc, en 2009) a été transmise par courriel à la personne qui l'a mise en ligne, sans trace de l'accord de son auteur. Une photo prise par la commune, ou l'accord du photographe, permettrait d'en ajouter une.
- **Photo de la chapelle, sur l'accueil** : elle date de 2003, avant la restauration ; une vue récente prise par la commune la remplacerait avantageusement.
- **Logo de la commune** : il n'est pas repris ici ; le site montre le blason du Cantal.

## Ajouter un avis « Infos & Alertes »

1. Ouvrir `_data/infos_alertes.yml` et copier le modèle (en tête du fichier) **tout en haut de la liste** :
   date, type (`alerte` ou `info`), thème (`eau`, `travaux`, `dechets`, `mairie` ou `vie`), titre, résumé,
   et le texte de l'avis.
2. Si l'avis est une affiche : déposer le PDF dans le dossier `documents/infos-alertes/`, nommé
   `AAAA-MM-JJ-sujet-court.pdf` (sans accents ni espaces), indiquer son nom dans le champ `pdf`
   et recopier toutes ses informations dans le champ `texte`.
3. Si l'avis n'est plus utile après une date (réunion, fermeture), l'indiquer dans le champ `fin`.
4. Un avis qui vient d'un autre organisme (la communauté de communes, par exemple) porte son nom dans le champ
   `source`, et l'adresse de sa page dans `source_lien`.

L'avis apparaît alors sur la page Infos & Alertes. L'accueil montre les quatre plus récents, sans ceux dont
la date `fin` est passée. Une alerte récente s'affiche aussi en bandeau rouge sur l'accueil pendant 3 jours
(ou jusqu'à la date indiquée dans `bandeau_jusquau`). Les thèmes du filtre se règlent dans `_data/themes_avis.yml`.

**Affiche ou photo disponible en ligne :** au lieu de déposer le fichier, ajouter une ligne
`adresse  documents/infos-alertes/AAAA-MM-JJ-sujet.pdf` dans `outils/fichiers-a-recuperer.txt`.
GitHub télécharge le fichier, convertit une image en PDF A4 et l'ajoute au site
(`.github/workflows/recuperer-fichiers.yml`). Le mode d'emploi complet (plusieurs pages, zone masquée, photo
réduite, plaque d'immatriculation rendue illisible) est en tête du fichier.
Les affiches où figurent des personnes restent en texte, sans PDF.

## Mettre à jour la collecte des ordures ménagères

L'accueil annonce la prochaine collecte ; la page Vie pratique en donne toutes les dates. Quand le calendrier
de l'année suivante paraît, modifier `_data/collecte.yml` : `annee`, `pdf`, `periodes` et la liste `dates`
(format AAAA-MM-JJ). Après la dernière date de la liste, l'accueil le signale et renvoie vers la page Vie pratique.

## Ajouter une séance du conseil municipal

Ouvrir `_data/elus.yml` et ajouter la séance **en tête de la liste `seances`** (modèle dans le fichier) : date,
date affichée et points de l'ordre du jour. Les points qui concernent une situation individuelle (un agent,
un habitant) ne sont pas repris. Les séances apparaissent sur la page Conseil municipal
(`/conseil-municipal/#seances`).

## Ajouter un rendez-vous à l'agenda

Ouvrir `_data/agenda.yml` et ajouter le rendez-vous à sa place, dans l'ordre chronologique : date, date de fin
(facultative), date affichée, heure, titre, détail, lieu et lien (facultatifs). Quand il n'y en a plus aucun,
remplacer toute la liste par `[]`. Les prochains rendez-vous s'affichent sur l'accueil (la rubrique n'apparaît
que s'il y en a), tous sur la page Vie locale ; un rendez-vous passé disparaît tout seul le lendemain.

## Ajouter un document à l'affichage légal

1. Déposer le PDF dans le dossier `documents/affichage-legal/`, nommé `AAAA-MM-JJ-sujet-court.pdf`
   (ou ajouter son adresse dans `outils/fichiers-a-recuperer.txt`). Le PDF est facultatif si le texte est complet.
2. Ouvrir `_data/affichage_legal.yml` et copier le modèle **en tête de la liste `documents`** :
   date du document, type, numéro (facultatif), titre, résumé, nom du PDF, et le texte.
   `extrait: true` signale que le texte est un résumé du PDF.

Les années proposées dans le filtre se règlent dans le même fichier (`annees`). Le champ `ancre` donne au
document une adresse directe, par exemple `/affichage-legal/#plui`.
Un arrêté temporaire se retire de la liste quand il n'est plus en vigueur.

## Commerces

Les commerces et les artisans de la page Vie locale sont dans `_data/commerces.yml` : type, nom, adresse,
téléphone, horaires, précision et site internet. Les entreprises et les associations sont dans `vie-locale.html`.

## Photos de l'accueil

L'accueil fait défiler quatre photos (`index.html`, section `heros`) : le bourg dans la vallée, la chapelle du
Roc-Vignonnet en 2003, l'église Saint-Pierre au bout de la rue et l'église de Salsignac. La légende affichée
est dans le champ `data-legende` de chaque photo ; le cadrage se règle dans `assets/css/site.css`
(`.heros-diapo--…`). Les téléphones reçoivent une version plus légère (`…-900.jpg`).
Le défilement s'arrête avec le bouton pause, au survol, et d'office si le visiteur a demandé moins d'animations.

## Dessin du viaduc

Le viaduc de Salsignac de l'accueil, de la page Découvrir et du pied de page est un dessin original, à l'échelle, d'après les
mesures de l'Inventaire général (14 arches de 10 mètres, 189 mètres de long, 24 mètres de haut) :
`_includes/viaduc.html`. L'autorail le traverse une fois, sauf si le visiteur a demandé moins d'animations.

## Sécheresse

Les encadrés « Sécheresse » (pages Infos & Alertes et Vie pratique) se règlent dans `_data/secheresse.yml` :
`actif: true` avec le niveau et l'arrêté en vigueur (d'après vigieau.gouv.fr), `actif: false` quand il n'y a pas de
restriction (situation au 30 décembre 2026).

## Publier une version (Release)

Pour marquer une version importante, ajouter un fichier `outils/versions/vX.Y.Z.md`
(par exemple `v1.0.0.md`) : titre, commit marqué, puis les notes.
GitHub crée alors la Release correspondante (`.github/workflows/publier-version.yml`).

## Modifier les informations

| À modifier | Fichier |
|---|---|
| Adresse, téléphone, courriel, horaires de la mairie, fermeture exceptionnelle du secrétariat | `_data/mairie.yml` |
| Maire, adjoints, conseillers, commissions, représentants, séances du conseil | `_data/elus.yml` |
| Collecte des ordures ménagères | `_data/collecte.yml` |
| Rendez-vous | `_data/agenda.yml` |
| Commerces et artisans d'art | `_data/commerces.yml` |
| Menu principal | `_data/navigation.yml` |
| Bandeau d'annonce temporaire de l'accueil et de la page Mairie (texte, dernier jour d'affichage) | `_data/annonce.yml` |
| Encadrés « Sécheresse » (afficher ou masquer, niveau, arrêté) | `_data/secheresse.yml` |
| Pages | `mairie.html`, `vie-pratique.html`, `vie-locale.html`, `decouvrir.html`… |
| Apparence | `assets/css/site.css` (augmenter le numéro `?v=` dans `_includes/head.html` à chaque changement) |
| Proposition / site adopté par la commune | `_config.yml` (`proposition`) |

## Le jour où la mairie adopte le site

1. Dans `_config.yml`, passer `proposition` à `false` (le bandeau disparaît, le site devient référençable
   et les mentions légales passent au nom de la commune).
2. Avec le nom de domaine de la commune (mairie-antignac.fr) ou un autre : ajouter un fichier `CNAME` contenant
   le domaine, mettre `url` sur `https://le-domaine.fr` et `baseurl` sur `""`, puis configurer la zone DNS (comme
   pour Saint-Bonnet-de-Condat).
3. Les procès-verbaux du conseil et le bulletin municipal sont encore des liens vers le site actuel :
   reprendre ces documents avant de le fermer.

## Organisation

- `_layouts/` : gabarits communs des pages
- `_includes/` : éléments réutilisés (avis, agenda, collecte, horaires, viaduc, icônes, liens, dates en français)
- `assets/images/` : photos d'Antignac, blason du Cantal
- `documents/infos-alertes/` : avis en PDF
- `documents/affichage-legal/` : documents de l'affichage légal en PDF

## Crédits

- Photographies d'Antignac, via Wikimedia Commons, images réduites et parfois rognées :
  - Tournasol7, 26 mai 2024, licence CC BY 4.0 :
    [le bourg dans la vallée](https://commons.wikimedia.org/wiki/File:View_of_Antignac_(1).jpg),
    [la mairie](https://commons.wikimedia.org/wiki/File:Town_hall_of_Antignac_Cantal_(1).jpg),
    [la Sumène](https://commons.wikimedia.org/wiki/File:Sumene_river_in_Antignac_(1).jpg),
    [un chemin creux](https://commons.wikimedia.org/wiki/File:Hiking_path_in_Antignac_(1).jpg) ;
  - Père Igor, 26 juin 2014, licence CC BY-SA 4.0 :
    [l'église au bout de la rue](https://commons.wikimedia.org/wiki/File:Antignac_(15)_village.JPG),
    [la chapelle sur son rocher](https://commons.wikimedia.org/wiki/File:Antignac_(15)_ND_du_Roc-Vignonnet.JPG),
    [la maison Renaissance](https://commons.wikimedia.org/wiki/File:Antignac_(15)_maison_Renaissance.JPG) (rognée ; un ancien numéro de téléphone a été rendu illisible) ;
  - OliBac, 19 juillet 2010, licence CC BY 3.0 :
    [l'église Saint-Pierre](https://commons.wikimedia.org/wiki/File:Antignac_eglise_Saint-Victor.jpg) ;
  - EmDee, licence CC BY-SA 3.0 :
    [la chapelle du Roc-Vignonnet en 2003](https://commons.wikimedia.org/wiki/File:Chapelle_Notre-Dame_du_Roc-Vignonnet_2003_-_1.JPG),
    avant la restauration de sa toiture, et
    [l'église de Salsignac](https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Ferr%C3%A9ol_de_Salsignac_1.jpg) (2006).
- Photos du camion-benne (Infos & Alertes) : mairie d'Antignac ; la plaque d'immatriculation a été rendue illisible.
- Blason du Cantal : dessin de Gretaz et contributeurs (Wikimedia Commons), licence CC BY-SA 3.0, image adaptée.
