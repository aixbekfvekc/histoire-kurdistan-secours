(function () {
  "use strict";
  var CAT_CLASS = { "Turquie": "turquie", "Irak": "irak", "Iran": "iran", "Syrie": "syrie" };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ");
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // ---- Thème clair / sombre ----
  var themeBtn = document.getElementById("theme-toggle");
  var root = document.documentElement;
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function storedTheme() { try { return localStorage.getItem("hk-theme"); } catch (e) { return null; } }
  function effectiveDark() {
    var t = root.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return !!(darkQuery && darkQuery.matches);
  }
  function updateThemeBtn() {
    if (!themeBtn) return;
    var dark = effectiveDark();
    themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
    themeBtn.setAttribute("aria-label", dark ? "Activer le mode clair" : "Activer le mode sombre");
    themeBtn.classList.toggle("is-dark", dark);
  }
  (function initTheme() {
    var s = storedTheme();
    if (s === "dark" || s === "light") root.setAttribute("data-theme", s);
    updateThemeBtn();
  })();
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = effectiveDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("hk-theme", next); } catch (e) {}
    updateThemeBtn();
  });
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener("change", updateThemeBtn);

  // ---- Timeline ----
  var periodsEl = document.getElementById("periods");
  var titleEl = document.getElementById("period-title");
  var countEl = document.getElementById("period-count");
  var timelineEl = document.getElementById("timeline");
  var prevBtn = document.getElementById("prev-period");
  var nextBtn = document.getElementById("next-period");
  var tlFilter = document.getElementById("tl-filter");
  var tlStatus = document.getElementById("tl-status");
  var ALL = { value: "all", label: "Toutes les périodes", intro: "L'ensemble des étapes, de l'Antiquité à 2026." };
  var TABS = [ALL].concat(PERIODS);
  var currentIndex = 1;
  var tabs = [];
  var query = "";

  function eventsFor(value) {
    if (value !== "all") return (EVENTS[value] || []).map(function (e) { return { ev: e, period: null }; });
    var out = [];
    PERIODS.forEach(function (p) { (EVENTS[p.value] || []).forEach(function (e) { out.push({ ev: e, period: p.label }); }); });
    return out;
  }

  TABS.forEach(function (p, i) {
    var b = el("button", "", p.label);
    b.type = "button";
    b.setAttribute("role", "tab");
    b.id = "tab-" + p.value;
    b.setAttribute("aria-controls", "period-title");
    b.addEventListener("click", function () { showPeriod(i, false); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var n = (i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
        showPeriod(n, false);
        tabs[n].focus();
      }
    });
    periodsEl.appendChild(b);
    tabs.push(b);
  });

  function splitTitle(t) {
    var i = t.indexOf(" : ");
    return i > -1 ? { date: t.slice(0, i), text: t.slice(i + 3) } : { date: "", text: t };
  }

  function showPeriod(i, scroll) {
    currentIndex = Math.max(0, Math.min(TABS.length - 1, i));
    var p = TABS[currentIndex];
    tabs.forEach(function (t, j) {
      t.setAttribute("aria-selected", j === currentIndex ? "true" : "false");
      t.tabIndex = j === currentIndex ? 0 : -1;
    });
    var tb = tabs[currentIndex];
    periodsEl.scrollTo({ left: tb.offsetLeft - (periodsEl.clientWidth - tb.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    titleEl.textContent = p.label;
    titleEl.setAttribute("aria-labelledby", "tab-" + p.value);
    var introEl = document.getElementById("period-intro");
    if (introEl) introEl.textContent = p.intro || "";
    var all = eventsFor(p.value);
    var q = norm(query).trim();
    var events = q ? all.filter(function (x) { return norm(x.ev.title + " " + x.ev.detail).indexOf(q) > -1; }) : all;
    countEl.textContent = events.length + " étape" + (events.length > 1 ? "s" : "");
    if (tlStatus) {
      tlStatus.textContent = q ? (events.length ? events.length + " résultat" + (events.length > 1 ? "s" : "") + " pour « " + query.trim() + " » dans « " + p.label + " »" : "Aucun résultat pour « " + query.trim() + " » dans « " + p.label + " ». Essayez « Toutes les périodes ».") : "";
    }
    timelineEl.innerHTML = "";
    events.forEach(function (x, k) {
      var ev = x.ev;
      var li = document.createElement("li");
      li.classList.add("d" + (k % 8));
      var h = document.createElement("h4");
      var parts = splitTitle(ev.title);
      if (parts.date) {
        var dt = el("span", "tl-date", parts.date);
        var tt = el("span", "tl-title", parts.text);
        h.appendChild(dt);
        h.appendChild(tt);
      } else {
        h.textContent = ev.title;
      }
      if (x.period) h.appendChild(el("span", "tl-period", x.period));
      var d = el("p", "", ev.detail);
      li.appendChild(h);
      li.appendChild(d);
      timelineEl.appendChild(li);
    });
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === TABS.length - 1;
    if (scroll) {
      var tabsTop = periodsEl.getBoundingClientRect().top;
      if (tabsTop < 0 || tabsTop > window.innerHeight * 0.6) document.getElementById("frise").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  prevBtn.addEventListener("click", function () { showPeriod(currentIndex - 1, true); });
  nextBtn.addEventListener("click", function () { showPeriod(currentIndex + 1, true); });
  if (tlFilter) tlFilter.addEventListener("input", function () {
    var had = !!query.trim();
    query = tlFilter.value;
    if (query.trim() && !had) showPeriod(0, false);
    else if (!query.trim() && had) showPeriod(1, false);
    else showPeriod(currentIndex, false);
  });
  showPeriod(1, false);

  window.hkShowEvent = function (periodValue, title) {
    if (tlFilter) { tlFilter.value = ""; query = ""; }
    var idx = 1;
    TABS.forEach(function (p, i) { if (p.value === periodValue) idx = i; });
    showPeriod(idx, false);
    var items = timelineEl.querySelectorAll("li");
    for (var i = 0; i < items.length; i++) {
      if (items[i].textContent.indexOf(title) > -1) {
        items[i].classList.add("flash");
        items[i].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        (function (it) { setTimeout(function () { it.classList.remove("flash"); }, 2500); })(items[i]);
        break;
      }
    }
  };

  // ---- Map ----
  var listEl = document.getElementById("place-list");
  var nameEl = document.getElementById("place-name");
  var countryEl = document.getElementById("place-country");
  var detailEl = document.getElementById("place-detail");
  var filtersEl = document.getElementById("place-filters");
  var markers = {};
  var map = null;
  var selected = "erbil";
  var countryFilter = "";

  function selectPlace(id, pan) {
    var p = PLACES.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    selected = id;
    nameEl.textContent = p.label;
    countryEl.textContent = p.category;
    countryEl.className = "place-country pc-" + (CAT_CLASS[p.category] || "");
    detailEl.textContent = p.detail;
    Array.prototype.forEach.call(listEl.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false");
    });
    Object.keys(markers).forEach(function (k) {
      var e = markers[k].getElement && markers[k].getElement();
      var inner = e && e.firstChild;
      if (inner) inner.classList.toggle("selected", k === id);
    });
    if (map && pan) map.panTo([p.lat, p.lng]);
  }

  var ordered = PLACES.slice().sort(function (a, b) {
    var order = ["Turquie", "Irak", "Iran", "Syrie"];
    var d = order.indexOf(a.category) - order.indexOf(b.category);
    return d !== 0 ? d : a.label.localeCompare(b.label, "fr");
  });
  ordered.forEach(function (p) {
    var li = document.createElement("li");
    li.dataset.country = p.category;
    var b = document.createElement("button");
    b.type = "button";
    b.dataset.id = p.id;
    var dot = el("span", "dot dot-" + (CAT_CLASS[p.category] || ""));
    b.appendChild(dot);
    b.appendChild(document.createTextNode(p.label));
    b.addEventListener("click", function () { selectPlace(p.id, true); });
    li.appendChild(b);
    listEl.appendChild(li);
  });

  function applyCountryFilter(c) {
    countryFilter = c;
    if (filtersEl) Array.prototype.forEach.call(filtersEl.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.country === c ? "true" : "false");
    });
    Array.prototype.forEach.call(listEl.children, function (li) {
      li.hidden = !!c && li.dataset.country !== c;
    });
    var bounds = [];
    PLACES.forEach(function (p) {
      var m = markers[p.id];
      if (!m || !map) return;
      var show = !c || p.category === c;
      if (show) { if (!map.hasLayer(m)) m.addTo(map); bounds.push([p.lat, p.lng]); }
      else if (map.hasLayer(m)) map.removeLayer(m);
    });
    if (map && bounds.length) map.fitBounds(bounds, { padding: [30, 30] });
  }
  if (filtersEl) filtersEl.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) applyCountryFilter(b.dataset.country || "");
  });

  var mapEl = document.getElementById("map");
  if (window.L) {
    map = L.map(mapEl, { scrollWheelZoom: false }).setView([36.6, 42.8], 6);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 12,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    var bounds = [];
    PLACES.forEach(function (p) {
      var icon = L.divIcon({
        className: "",
        html: '<div class="city-marker mk-' + (CAT_CLASS[p.category] || "") + '"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      var m = L.marker([p.lat, p.lng], { icon: icon, title: p.label, alt: p.label, keyboard: true }).addTo(map);
      m.bindTooltip(p.label, { direction: "top", offset: [0, -8] });
      var pop = document.createElement("div");
      pop.appendChild(el("strong", "", p.label));
      pop.appendChild(el("p", "", p.detail));
      m.bindPopup(pop);
      m.on("click", function () { selectPlace(p.id, false); });
      markers[p.id] = m;
      bounds.push([p.lat, p.lng]);
    });
    map.fitBounds(bounds, { padding: [30, 30] });
  } else {
    mapEl.classList.add("map-fallback");
    mapEl.textContent = "La carte n'a pas pu être chargée. Choisissez une ville dans la liste pour voir ses informations.";
  }
  selectPlace(selected, false);

  // ---- Glossaire : filtre ----
  var glossFilter = document.getElementById("gloss-filter");
  var glossary = document.getElementById("glossary");
  var glossStatus = document.getElementById("gloss-status");
  if (glossFilter && glossary) glossFilter.addEventListener("input", function () {
    var q = norm(glossFilter.value).trim();
    var n = 0;
    Array.prototype.forEach.call(glossary.children, function (d) {
      var ok = !q || norm(d.textContent).indexOf(q) > -1;
      d.hidden = !ok;
      if (ok) n++;
    });
    glossStatus.textContent = q ? n + " terme" + (n > 1 ? "s" : "") + " trouvé" + (n > 1 ? "s" : "") : "";
  });

  // ---- Quiz ----
  (function initQuiz() {
    var box = document.getElementById("quiz-box");
    if (!box || typeof QUIZ === "undefined") return;
    var stepEl = document.getElementById("quiz-step");
    var qEl = document.getElementById("quiz-question");
    var optsEl = document.getElementById("quiz-options");
    var fbEl = document.getElementById("quiz-feedback");
    var nextB = document.getElementById("quiz-next");
    var restartB = document.getElementById("quiz-restart");
    var scoreEl = document.getElementById("quiz-score");
    var bar = document.getElementById("quiz-bar");
    var i = 0, score = 0, answered = false;
    var letters = ["A", "B", "C", "D"];

    function setBar(v) { bar.className = "qb-" + v; }
    function render() {
      answered = false;
      var q = QUIZ[i];
      stepEl.textContent = "Question " + (i + 1) + " sur " + QUIZ.length + " · Score : " + score;
      setBar(i);
      qEl.textContent = q.q;
      optsEl.innerHTML = "";
      q.options.forEach(function (o, k) {
        var b = el("button", "quiz-option");
        b.type = "button";
        b.appendChild(el("span", "quiz-letter", letters[k]));
        b.appendChild(el("span", "", o));
        b.addEventListener("click", function () { answer(k); });
        optsEl.appendChild(b);
      });
      fbEl.textContent = "";
      fbEl.className = "quiz-feedback";
      nextB.hidden = true;
      restartB.hidden = true;
      scoreEl.hidden = true;
    }
    function answer(k) {
      if (answered) return;
      answered = true;
      var q = QUIZ[i];
      var btns = optsEl.querySelectorAll("button");
      Array.prototype.forEach.call(btns, function (b, j) {
        b.disabled = true;
        if (j === q.answer) { b.classList.add("correct"); b.appendChild(el("span", "sr-only", " (bonne réponse)")); }
        if (j === k && k !== q.answer) { b.classList.add("wrong"); b.appendChild(el("span", "sr-only", " (votre réponse, incorrecte)")); }
      });
      if (k === q.answer) { score++; fbEl.textContent = "Bonne réponse ! " + q.explain; fbEl.classList.add("ok"); }
      else { fbEl.textContent = "Mauvaise réponse. " + q.explain; fbEl.classList.add("ko"); }
      stepEl.textContent = "Question " + (i + 1) + " sur " + QUIZ.length + " · Score : " + score;
      if (i < QUIZ.length - 1) { nextB.hidden = false; nextB.focus(); }
      else { finish(); }
    }
    function finish() {
      setBar(QUIZ.length);
      var msg = "Résultat : " + score + " / " + QUIZ.length + ". ";
      if (score === QUIZ.length) msg += "Parfait, bravo !";
      else if (score >= QUIZ.length * 0.7) msg += "Très bien !";
      else if (score >= QUIZ.length * 0.4) msg += "Pas mal, vous pouvez relire la frise pour progresser.";
      else msg += "Parcourez la frise et les sections du site, puis réessayez.";
      scoreEl.textContent = msg;
      scoreEl.hidden = false;
      restartB.hidden = false;
      restartB.focus();
    }
    nextB.addEventListener("click", function () { i++; render(); qEl.focus(); });
    restartB.addEventListener("click", function () { i = 0; score = 0; render(); qEl.focus(); });
    render();
  })();

  // ---- Recherche sur la page ----
  (function initSearch() {
    var toggle = document.getElementById("search-toggle");
    var panel = document.getElementById("search-panel");
    var closeB = document.getElementById("search-close");
    var input = document.getElementById("search-input");
    var results = document.getElementById("search-results");
    var status = document.getElementById("search-status");
    var form = document.getElementById("search-form");
    if (!toggle || !panel || !input) return;
    form.addEventListener("submit", function (e) { e.preventDefault(); });

    function open() { panel.hidden = false; toggle.setAttribute("aria-expanded", "true"); input.focus(); }
    function close() { panel.hidden = true; toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    toggle.addEventListener("click", function () { panel.hidden ? open() : close(); });
    closeB.addEventListener("click", close);
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    function sectionName(node) {
      var s = node.closest("section, header");
      if (!s) return "";
      var h = s.querySelector("h2, h1");
      return h ? h.textContent : "";
    }
    function snippet(text, q) {
      var t = text.replace(/\s+/g, " ").trim();
      var pos = norm(t).indexOf(q);
      var start = Math.max(0, pos - 50);
      return (start > 0 ? "…" : "") + t.slice(start, start + 150) + (t.length > start + 150 ? "…" : "");
    }
    function flash(node) {
      node.classList.add("flash");
      setTimeout(function () { node.classList.remove("flash"); }, 2500);
    }
    function go(node) {
      panel.hidden = true; toggle.setAttribute("aria-expanded", "false");
      node.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      flash(node);
    }
    function run() {
      var q = norm(input.value).trim();
      results.innerHTML = "";
      if (q.length < 2) { status.textContent = q ? "Tapez au moins 2 caractères." : ""; return; }
      var found = [];
      // sections statiques
      var sel = "main p, main li, main dd, main dt, main h3, main td, main article";
      var nodes = document.querySelectorAll(sel);
      var seen = [];
      Array.prototype.forEach.call(nodes, function (n) {
        if (n.closest("#timeline, #quiz-box, #place-list, .search-results")) return;
        if (n.tagName === "ARTICLE") return;
        var t = n.textContent;
        if (norm(t).indexOf(q) === -1) return;
        // éviter les doublons parent/enfant
        if (seen.some(function (s) { return s.contains(n) || n.contains(s); })) return;
        seen.push(n);
        found.push({ node: n, where: sectionName(n), text: snippet(t, q) });
      });
      // frise (données)
      PERIODS.forEach(function (p) {
        (EVENTS[p.value] || []).forEach(function (ev) {
          if (norm(ev.title + " " + ev.detail).indexOf(q) > -1) {
            found.push({ period: p.value, title: ev.title, where: "Frise · " + p.label, text: snippet(ev.title + ". " + ev.detail, q) });
          }
        });
      });
      // villes
      PLACES.forEach(function (p) {
        if (norm(p.label + " " + p.detail).indexOf(q) > -1) found.push({ place: p.id, where: "Carte", text: p.label + " — " + p.detail });
      });
      status.textContent = found.length ? found.length + " résultat" + (found.length > 1 ? "s" : "") : "Aucun résultat.";
      found.slice(0, 30).forEach(function (f) {
        var li = document.createElement("li");
        var b = el("button", "search-result");
        b.type = "button";
        b.appendChild(el("span", "search-where", f.where));
        b.appendChild(el("span", "search-text", f.text));
        b.addEventListener("click", function () {
          if (f.period) {
            panel.hidden = true; toggle.setAttribute("aria-expanded", "false");
            window.hkShowEvent(f.period, f.title);
          } else if (f.place) {
            panel.hidden = true; toggle.setAttribute("aria-expanded", "false");
            applyCountryFilter("");
            selectPlace(f.place, true);
            document.getElementById("carte").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
          } else go(f.node);
        });
        li.appendChild(b);
        results.appendChild(li);
      });
      if (found.length > 30) status.textContent += " (30 premiers affichés)";
    }
    input.addEventListener("input", run);
  })();

  // ---- Navigation : section active, ombre, retour en haut, progression ----
  var nav = document.getElementById("nav");
  var toTop = document.getElementById("to-top");
  var progressBar = document.getElementById("progress-bar");
  var links = Array.prototype.slice.call(document.querySelectorAll("#nav-links a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", y > 8);
    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progressBar.className = "pw-" + Math.round(pct);
    }
    if (toTop) {
      var show = y > 600;
      toTop.hidden = false;
      toTop.classList.toggle("visible", show);
      toTop.setAttribute("aria-hidden", show ? "false" : "true");
      toTop.tabIndex = show ? 0 : -1;
    }
    var navH = nav ? nav.offsetHeight : 0;
    var active = -1;
    sections.forEach(function (sec, i) {
      if (sec && sec.getBoundingClientRect().top - navH - 40 <= 0) active = i;
    });
    if ((window.innerHeight + y) >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
    links.forEach(function (a, i) {
      if (i === active) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    if (active > -1) {
      var li = links[active].parentNode;
      var ul = li.parentNode;
      if (ul.scrollWidth > ul.clientWidth) {
        var left = li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2;
        if (Math.abs(ul.scrollLeft - left) > 4) ul.scrollTo({ left: left, behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(function () { onScroll(); ticking = false; }); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  if (toTop) toTop.addEventListener("click", function () {
    var brand = document.querySelector(".brand");
    if (brand) setTimeout(function () { brand.focus({ preventScroll: true }); }, 400);
  });
  onScroll();
})();
