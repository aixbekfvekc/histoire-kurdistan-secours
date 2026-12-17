# Histoire du Kurdistan

Site statique en français consacré à l'histoire du Kurdistan : un sommaire, des chiffres clés, une carte interactive de 30 villes, les quatre parties du Kurdistan (Bakur, Başûr, Rojhilat, Rojava), une frise chronologique de 60 étapes en cinq périodes (avec vue « Toutes » et recherche), les langues et écritures, les religions, la culture, la diaspora, 24 figures marquantes, un glossaire, une carte « Le saviez-vous ? », un petit lexique kurmandji et sorani, 8 quiz thématiques et un quiz mélangé (80 questions, trois niveaux) et 45 sources.

🌐 **En ligne :** https://histoirekurde.fr (adresse GitHub : https://aixbekfvekc.github.io/histoire-kurdistan/)

## Contenu

- `index.html` : la page (métadonnées, Open Graph, sections)
- `styles.css` : la mise en forme (pensée d'abord pour le mobile)
- `data.js` : le contenu de la frise, des villes et des faits « Le saviez-vous ? »
- `quiz-data.js` : les questions des quiz
- `theme.js` : applique le thème enregistré avant l'affichage (évite le flash clair en mode sombre)
- `sitemap.xml`, `robots.txt` : référencement
- `app.js` : le mode sombre, la recherche sur la page, la barre de progression, le quiz, la frise interactive, la carte ([Leaflet](https://leafletjs.com/), fond de carte © OpenStreetMap), le menu actif et le bouton « retour en haut »
- `favicon.svg`, `apple-touch-icon.png`, `og-image.png` : icônes et image de partage
- `CNAME` : le domaine personnalisé `histoirekurde.fr` (ne pas supprimer)

Aucune étape de compilation n'est nécessaire : il suffit d'ouvrir `index.html` ou de servir le dossier.

Contenu rédigé et enrichi le 17 décembre 2026 à partir des sources citées sur la page.
