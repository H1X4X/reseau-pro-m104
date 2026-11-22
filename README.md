# Réseau Pro — Cours & Exercices M103

Site statique francophone pour le cours **M103 — Concevoir un réseau informatique** (filière Infrastructure Digitale).

## Contenu

- **4 parties**, **13 chapitres**, **186 diapositives** de cours (sur 265 slides du support ; pages de garde et QCM exclus du contenu des leçons).
- **87 vidéos** de la [playlist YouTube](https://www.youtube.com/playlist?list=PLaGwJ6zqHsQdIDtgOi1xl53rLg3obsVcf), intégrées chapitre par chapitre.
- **11 QCM / 65 questions** corrigées, extraites automatiquement des diapositives « Réponses » du PowerPoint (les bonnes réponses y sont en gras orange).
- **102 schémas** extraits du support et affichables en grand.
- Suivi de progression local (diapositives lues, vidéos vues, scores) via `localStorage`.
- Recherche globale, thème clair/sombre, interface responsive.
- **Assistant M103** (bouton en bas à droite, ou `Alt + A`) : répond à partir du cours et renvoie vers la diapositive, le QCM ou la vidéo concerné. Optionnellement, une clé Gemini personnelle permet des réponses générées (la clé reste dans le navigateur).

## Site en ligne

Adresse publique actuelle (tunnel Cloudflare, **temporaire**) :

**https://procedures-enormous-judges-attempts.trycloudflare.com**

Le site reste en ligne tant que le serveur local (`node tools/serve.mjs 3000`) et le tunnel (`cloudflared tunnel --url http://localhost:3000`) tournent. L'adresse change à chaque redémarrage du tunnel. Pour une adresse permanente, déposez simplement le dossier du projet sur [Netlify Drop](https://app.netlify.com/drop) (glisser-déposer, aucune installation) ou connectez-le à GitHub Pages.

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
node tools/build-data.mjs "C:\doc\Resume-Theorique-M103.pptx"
```

Le script relit le PowerPoint, reconstruit les chapitres/sections, les QCM (détection du gras orange `FF7800`), copie les images et met à jour `js/data.js`. La playlist est mise à jour via :

```bash
yt-dlp --flat-playlist --dump-single-json "https://www.youtube.com/playlist?list=PLaGwJ6zqHsQdIDtgOi1xl53rLg3obsVcf" > tools/playlist.json
```

## Raccourcis

- `Ctrl/Cmd + K` : focus sur la recherche.
- `Alt + A` : ouvrir / fermer l'assistant du cours.
- `Échap` : fermer une vidéo, un schéma agrandi ou l'assistant.
