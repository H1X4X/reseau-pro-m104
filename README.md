# Réseau Pro — Cours & Exercices M104

Site statique francophone pour le cours **M104 — Concevoir un réseau informatique** (filière Infrastructure Digitale).

## Contenu

- **4 parties**, **13 chapitres**, **186 diapositives** de cours (sur 265 slides du support ; pages de garde et QCM exclus du contenu des leçons).
- **87 vidéos** de la [playlist YouTube](https://www.youtube.com/playlist?list=PLaGwJ6zqHsQdIDtgOi1xl53rLg3obsVcf), intégrées chapitre par chapitre.
- **11 QCM / 65 questions** corrigées, extraites automatiquement des diapositives « Réponses » du PowerPoint (les bonnes réponses y sont en gras orange).
- **Corriger mes erreurs** : après un QCM, les réponses ratées sont gardées ; un mode dédié les refait une par une avec un lien vers la diapositive du cours qui les explique.
- **102 schémas** extraits du support et affichables en grand.
- Suivi de progression local (diapositives lues, vidéos vues, scores) via `localStorage`.
- Recherche globale, thème clair/sombre, interface responsive.
- **Assistant M104** (bouton en bas à droite, ou `Alt + A`) : répond à partir du cours et renvoie vers la diapositive, le QCM ou la vidéo concerné. Optionnellement, une clé Gemini personnelle permet des réponses générées (la clé reste dans le navigateur).

## Site en ligne

**Adresse permanente (GitHub Pages) : https://h1x4x.github.io/reseau-pro-m104/**

Le dépôt [H1X4X/reseau-pro-m104](https://github.com/H1X4X/reseau-pro-m104) est public et GitHub Pages publie automatiquement la branche `main`. Toute modification poussée sur `main` met le site en ligne en quelques secondes.

Une adresse temporaire (tunnel Cloudflare) reste disponible pendant la session de développement : https://procedures-enormous-judges-attempts.trycloudflare.com

## Lancer le site

Aucune installation nécessaire : ouvrez `index.html` dans un navigateur. Dans ce cas (`file://`), les vidéos s'ouvrent sur YouTube dans un nouvel onglet car YouTube refuse les lecteurs intégrés sur ce protocole.

Pour obtenir les vidéos **intégrées directement dans la page**, servez le dossier sur `http://localhost:3000` :

```bash
node tools/serve.mjs 3000
```

## Structure

```
index.html          Coquille de l'application (SPA à routage par hash)
css/styles.css      Styles (thèmes clair / sombre, responsive)
js/data.js          Données générées (cours, QCM, vidéos)
js/app.js           Routeur et interactions
js/assistant.js     Assistant du cours (recherche + option Gemini)
assets/img/         Images extraites du PowerPoint
tools/
  build-data.mjs    Générateur de js/data.js
  playlist.json     Métadonnées de la playlist YouTube
  serve.mjs         Serveur statique local
```

## Régénérer les données

```bash
node tools/build-data.mjs "C:\doc\Resume-Theorique-M104.pptx"
```

Le script relit le PowerPoint, reconstruit les chapitres/sections, les QCM (détection du gras orange `FF7800`), copie les images et met à jour `js/data.js`. La playlist est mise à jour via :

```bash
yt-dlp --flat-playlist --dump-single-json "https://www.youtube.com/playlist?list=PLaGwJ6zqHsQdIDtgOi1xl53rLg3obsVcf" > tools/playlist.json
```

## Pack Examen (monétisation)

Le site propose un **examen blanc chronométré gratuit** (15 questions) et un **Pack Examen** payant à 49 MAD :

- 3 examens blancs de 25 questions (30 min) + 1 révision éclair aléatoire de 20 questions ;
- 69 questions inédites avec explication (134 questions au total avec les 65 questions officielles) ;
- 37 flashcards recto-verso, historique des scores et score détaillé par partie ;
- corrigé avec lien direct vers la diapositive du cours.

### Fichiers ajoutés

```
js/config.js            Prix, lien de paiement, e-mail de commande (à modifier pour encaisser)
js/premium-data.js      Banque de questions inédites + flashcards
js/premium-keys.js      Empreintes SHA-256 des clés valides (public)
js/exam.js              Moteur d'examen, page Pack Examen, flashcards, activation
efm-reseau-informatique.html   Page vitrine SEO (EFM M103/M104)
sitemap.xml, robots.txt
tools/license.mjs       Générateur de clés d'activation
tools/licences.local.txt  Clés en clair (CONFIDENTIEL, ignoré par git)
GROWTH.md               Plan de lancement + textes prêts à publier
```

### Encaisser les paiements

1. Le paiement par défaut est le **virement bancaire** : le RIB configuré dans `js/config.js` (`rib`) est affiché sur `#/premium` avec un bouton « Copier ». L'acheteur envoie ensuite sa preuve de paiement par e-mail (`orderEmail`).
2. À chaque preuve reçue, vérifier le virement puis envoyer une clé de `tools/licences.local.txt`.
3. Le client saisit la clé sur `#/premium` : le pack se débloque immédiatement sur son appareil (la clé reste valable sur ses autres appareils).
4. Optionnel : renseigner `paymentUrl` (PayPal.me, Gumroad, Lemon Squeezy…) pour afficher un bouton de paiement en ligne ; il devient prioritaire sur le RIB.

Générer de nouvelles clés (sans invalider les anciennes) :

```bash
node tools/license.mjs 50
```

> Ne jamais publier `tools/licences.local.txt`. Le contrôle des clés est fait côté navigateur
> (empreintes SHA-256) : c'est une protection contre le partage occasionnel, pas un DRM inviolable.

### Pages

- `#/examen` : examens blancs (1 gratuit, 4 dans le Pack Examen).
- `#/premium` : présentation du pack, commande et activation d'une clé.
- `#/fiches` : flashcards (Pack Examen).
- `efm-reseau-informatique.html` : page SEO « EFM Réseau Informatique M103/M104 ».

## Raccourcis

- `Ctrl/Cmd + K` : focus sur la recherche.
- `Alt + A` : ouvrir / fermer l'assistant du cours.
- `Échap` : fermer une vidéo, un schéma agrandi ou l'assistant.
