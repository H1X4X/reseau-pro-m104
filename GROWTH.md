# Pack Examen Réseau Pro — plan de lancement et kit de promotion

## 1. L'offre en une phrase

Le seul entraînement **examen blanc chronométré + corrigé détaillé** en français pour le module
**Réseau informatique (M104/M103 — OFPPT Infrastructure Digitale)**, à **49 MAD** (paiement unique).

- Gratuit : le cours complet, les 11 QCM (65 questions), le guide PDF et un **examen blanc découverte** de 15 questions.
- Payant (49 MAD) : 3 examens blancs de 25 questions (30 min), 1 révision éclair aléatoire de 20 questions, 69 questions inédites expliquées (134 au total), 37 flashcards et l'historique des scores.
- Lien à partager : `https://h1x4x.github.io/reseau-pro-m104/`
- Page SEO (à indexer / partager) : `https://h1x4x.github.io/reseau-pro-m104/efm-reseau-informatique.html`

## 2. Ce qui est déjà en ligne

- Page d'accueil du site avec bloc « Mode examen » et nouveau menu **Examen**.
- Pages `#/examen`, `#/premium`, `#/fiches`.
- Paiement : configuration dans `js/config.js`.
  - Par défaut : bouton **Commander par e-mail** (ouvre un e-mail prérempli vers `orderEmail`).
  - Dès que vous avez un lien de paiement (PayPal.me, Gumroad, Lemon Squeezy, lien bancaire…), collez-le dans `paymentUrl` puis poussez : le bouton devient **Commander et payer**.
- 100 clés d'activation générées : `tools/licences.local.txt` (**confidentiel**, ignoré par git).
  Les empreintes publiques sont dans `js/premium-keys.js`.
- Page SEO `efm-reseau-informatique.html`, `sitemap.xml`, `robots.txt`.

## 3. Les 3 seules choses à faire pour encaisser

1. **Choisir un moyen de paiement** et me le donner (ou l'ajouter vous-même dans `js/config.js`) :
   - le plus simple au Maroc : virement bancaire / CashPlus / Wafacash (envoyez le RIB ou le numéro dans la réponse à la commande) ;
   - ou un lien de paiement en ligne (PayPal.me, Gumroad, Lemon Squeezy…) si vous avez un compte.
2. **Répondre aux commandes** : à chaque e-mail reçu, envoyer les instructions de paiement, puis une clé de `tools/licences.local.txt` après réception.
3. **Partager le lien** dans les groupes WhatsApp / Telegram / Instagram d'étudiants OFPPT (voir textes ci-dessous).

> Facturation possible : le pack est un fichier numérique, pas de stock ni de livraison.
> 10 ventes = 490 MAD ; 50 ventes = 2 450 MAD. Aucun coût variable.

## 4. Textes prêts à publier

### WhatsApp / Telegram — version courte (statut ou groupe)

> 🎓 Étudiants OFPPT Infrastructure Digitale — module Réseau informatique (M103/M104) :
> j'ai mis en ligne un **examen blanc chronométré** avec corrigé détaillé et lien vers la diapositive du cours.
> L'examen découverte est **gratuit** 👉 https://h1x4x.github.io/reseau-pro-m104/efm-reseau-informatique.html
> Pack complet (3 examens blancs + 69 questions inédites + flashcards) : 49 MAD, accès à vie.

### WhatsApp / Telegram — version établissement (à adapter)

> Salam à tous 👋
> Pour préparer l'EFM de réseau, voici un site de révision gratuit : cours, 87 vidéos, 65 QCM corrigés et un examen blanc chronométré.
> 👉 https://h1x4x.github.io/reseau-pro-m104/
> Si ça vous aide, partagez au groupe de votre classe 🙏

### Instagram / TikTok (légende)

> L'EFM de réseau approche ? 📚
> Arrête de relire le cours en boucle : fais un **examen blanc chronométré**, puis corrige chaque erreur avec la diapositive du cours.
> ✅ Examen découverte gratuit
> ✅ 134 questions, 4 examens blancs, 37 flashcards
> 🔗 Lien en bio : https://h1x4x.github.io/reseau-pro-m104/
> #OFPPT #InfrastructureDigitale #M103 #M104 #RéseauInformatique #EFM #Maroc #Errachidia

### Script vidéo TikTok / Reel (15–25 s)

1. Écran du site, page Examen : « Tu passes l'EFM de réseau cette semaine ? »
2. « Fais cet examen blanc chronométré, gratuit, sans inscription. »
3. Montrer une question + le chrono : « Pas de correction pendant l'épreuve, comme le jour J. »
4. Montrer le résultat et le corrigé avec le lien vers la diapositive : « Et chaque erreur te renvoie direct à la diapositive du cours. »
5. « Lien en bio : examen découverte gratuit, pack complet 49 DH. »

### Message de relance / preuve sociale (après les premières ventes)

> Merci aux étudiants qui ont déjà pris le Pack Examen 🎉
> 134 questions, 3 examens blancs et les flashcards sont toujours disponibles ici : https://h1x4x.github.io/reseau-pro-m104/#/premium

### Argument pour les formateurs / centres (vente B2B possible)

> Votre support PowerPoint peut devenir un site de révision interactif comme celui-ci (cours, QCM, examen blanc, corrigés liés aux diapositives), à votre marque, pour vos stagiaires. Réponse en DM.

## 5. Où trouver les premiers acheteurs (sans budget)

1. **Groupes WhatsApp / Telegram** de votre classe et des autres classes Infrastructure Digitale / Réseaux (partagez d'abord le gratuit, mentionnez le pack en fin de message).
2. **Pages Facebook** « OFPPT … » et groupes « OFPPT Infrastructure Digitale », « EFM M103 », universités/centres d'Errachidia, Meknès, Fès, Casablanca…
3. **Instagram / TikTok** : publier la vidéo ci-dessus avec un compte dédié au site (ou le compte personnel), mots-clés dans la bio.
4. **Pages existantes** : ajouter le lien dans la bio GitHub du dépôt et dans la section « About » du dépôt GitHub (`Website`).
5. **Bouche-à-oreille** : un étudiant satisfait qui partage le lien dans son groupe = plusieurs ventes. Offrez par exemple une clé gratuite à 2–3 étudiants connus pour qu'ils en parlent.

## 6. SEO — mots-clés visés

La page `efm-reseau-informatique.html` cible :

- EFM réseau informatique M103 / M104 corrigé
- examen blanc réseau informatique OFPPT
- QCM réseau informatique OFPPT avec corrigé
- Infrastructure Digitale M103 / M104 révision
- QCM adressage IP, VLAN, routage, OSI, TCP/IP

Actions à faire une fois :
- Ajouter l'URL du site dans le champ « Website » du dépôt GitHub (Settings / About).
- Soumettre `sitemap.xml` dans Google Search Console si vous créez un compte (même avec l'adresse e-mail existante).
- Ajouter le lien de la page SEO dans les profils Instagram/TikTok/Facebook.

## 7. Suivi des ventes (à faire à la main pour l'instant)

| Date | Acheteur (nom / e-mail) | Paiement reçu | Clé envoyée | Montant |
|---|---|---|---|---|
| | | | | |

Gardez une ligne par vente ; ne renvoyez jamais deux fois la même clé.
