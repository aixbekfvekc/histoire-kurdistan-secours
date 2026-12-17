// Applique le thème enregistré avant l'affichage, pour éviter un flash clair en mode sombre (compatible CSP : fichier externe).
(function () {
  try {
    var t = localStorage.getItem("hk-theme");
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
