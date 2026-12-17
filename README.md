# Histoire du Kurdistan

Site statique en français consacré à l'histoire et à la culture des Kurdes, organisé en plusieurs pages :

- `index.html` : l'accueil (présentation, chiffres clés, « Le saviez-vous ? », accès à toutes les pages)
- `histoire.html` : la frise chronologique de 60 étapes, les quatre parties du Kurdistan et 24 personnages
- `carte.html` : la carte interactive de 30 villes ([Leaflet](https://leafletjs.com/), fond de carte © OpenStreetMap, chargée uniquement sur cette page)
- `langues-religions.html` : les langues, les alphabets, un petit lexique et les religions
- `culture.html` : Newroz, la cuisine, la musique et les instruments, le patrimoine et les proverbes
- `diaspora.html` : la diaspora kurde
- `quiz.html` : 9 quiz thématiques et un quiz mélangé (90 questions, trois niveaux)
- `glossaire-sources.html` : le glossaire et les 64 sources

🌐 **En ligne :** https://histoirekurde.fr (adresse GitHub : https://aixbekfvekc.github.io/histoire-kurdistan/)

## Fichiers

- `styles.css` : la mise en forme commune (pensée d'abord pour l'iPhone, mode sombre)
- `app.js` : le script commun ; il n'initialise que ce que la page contient (frise, carte, quiz, carrousels à balayage, menu, recherche, thème, progression de lecture, partage)
- `data.js` (frise), `places.js` (villes), `facts.js` (« Le saviez-vous ? »), `quiz-data.js` (quiz) : les contenus, chargés seulement sur la page qui les utilise
- `search-index.js` : l'index de la recherche sur tout le site, chargé à la première recherche
- `redirect.js` : redirige les anciennes adresses de la page unique (par exemple `index.html#quiz`) vers la nouvelle page
- `theme.js` : applique le thème enregistré avant l'affichage
- `soleil.svg`, `favicon.svg`, `apple-touch-icon.png`, `og-image.png` : soleil kurde, icônes et image de partage
- `sitemap.xml`, `robots.txt` : référencement
- `CNAME` : le domaine personnalisé `histoirekurde.fr` (ne pas supprimer)

Aucune étape de compilation n'est nécessaire : il suffit de servir le dossier. Aucun script ni style n'est écrit dans les pages (politique de sécurité du contenu stricte).

Contenu rédigé et enrichi le 17 décembre 2026 à partir des sources citées sur le site.
