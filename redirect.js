// Redirige les anciennes ancres de la page unique (ex. index.html#quiz) vers la nouvelle page (fichier externe, compatible CSP).
(function () {
  var map = {"carte": "carte.html", "cuisine": "culture.html", "culture": "culture.html", "diaspora": "diaspora.html", "figures": "histoire.html", "frise": "histoire.html", "glossaire": "glossaire-sources.html", "langues": "langues-religions.html", "lexique": "langues-religions.html", "musique": "culture.html", "patrimoine": "culture.html", "period-title": "histoire.html", "place-name": "carte.html", "quiz": "quiz.html", "quiz-question": "quiz.html", "regions": "histoire.html", "religions": "langues-religions.html", "sources": "glossaire-sources.html", "temoignages": "histoire.html"};
  var h = window.location.hash.slice(1);
  if (h && Object.prototype.hasOwnProperty.call(map, h)) window.location.replace(map[h] + "#" + h);
})();
