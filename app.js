(function () {
  "use strict";
  var carouselRefreshers = [];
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
    var dark = effectiveDark();
    var zm = document.getElementById("zoomment");
    if (zm) zm.setAttribute("data-theme", dark ? "dark" : "light");
    if (!themeBtn) return;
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

  // ---- Timeline (page histoire.html) ----
  (function initTimeline() {
  if (!document.getElementById("periods") || typeof PERIODS === "undefined") return;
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
      if (ev.more) {
        var det = el("details", "tl-more");
        det.appendChild(el("summary", "", "En savoir plus"));
        det.appendChild(el("p", "", ev.more));
        li.appendChild(det);
      }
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
    function squash(t) { return norm(t).replace(/[^a-z0-9]/g, ""); }
    var want = squash(title);
    for (var i = 0; i < items.length; i++) {
      if (squash(items[i].textContent).indexOf(want) > -1) {
        items[i].classList.add("flash");
        items[i].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        (function (it) { setTimeout(function () { it.classList.remove("flash"); }, 2500); })(items[i]);
        break;
      }
    }
  };

  onSwipe(document.getElementById("timeline"), function (dir, target) {
    if (target && target.closest && target.closest(".swipe-track")) return;
    var n = currentIndex + dir;
    if (n >= 0 && n < TABS.length) { showPeriod(n, false); tabs[n].focus({ preventScroll: true }); }
  });
  })();

  // ---- Carte (page carte.html) ----
  (function initMap() {
  if (!document.getElementById("place-list") || typeof PLACES === "undefined") return;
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
      var vp = (typeof VILLES !== "undefined") ? VILLES.filter(function (v) { return v.place === p.id; })[0] : null;
      if (vp) {
        var pf = el("figure", "popup-photo");
        var pi = document.createElement("img");
        pi.src = "photos/villes/" + vp.slug + ".jpg"; pi.alt = vp.alt; pi.width = 960; pi.height = 600; pi.loading = "lazy"; pi.decoding = "async";
        pf.appendChild(pi);
        pop.appendChild(pf);
      }
      pop.appendChild(el("strong", "", p.label));
      pop.appendChild(el("p", "", p.detail));
      if (vp) {
        var pc = el("p", "popup-credit");
        pc.appendChild(document.createTextNode("Photo : "));
        var pa = el("a", "", vp.author); pa.href = vp.page; pa.target = "_blank"; pa.rel = "noopener";
        pc.appendChild(pa);
        pc.appendChild(document.createTextNode(", " + vp.lic));
        pop.appendChild(pc);
      }
      m.bindPopup(pop, vp ? { className: "city-popup", maxWidth: 270, minWidth: 240 } : undefined);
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
  window.hkSelectPlace = function (id, openPopup) {
    applyCountryFilter(""); selectPlace(id, true);
    if (openPopup && map) {
      var mk = markers[id];
      var mEl = document.getElementById("map");
      if (mEl) mEl.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      if (mk) setTimeout(function () { map.panTo(mk.getLatLng()); mk.openPopup(); }, reduceMotion ? 0 : 450);
    }
  };
  })();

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

  // ---- Quiz thématiques ----
  (function initQuiz() {
    var box = document.getElementById("quiz-box");
    if (!box || typeof QUIZZES === "undefined") return;
    var listEl = document.getElementById("quiz-list");
    var playEl = document.getElementById("quiz-play");
    var titleEl = document.getElementById("quiz-title");
    var stepEl = document.getElementById("quiz-step");
    var qEl = document.getElementById("quiz-question");
    var optsEl = document.getElementById("quiz-options");
    var fbEl = document.getElementById("quiz-feedback");
    var nextB = document.getElementById("quiz-next");
    var restartB = document.getElementById("quiz-restart");
    var shareB = document.getElementById("quiz-share");
    var shareStatus = document.getElementById("quiz-share-status");
    var backB = document.getElementById("quiz-back");
    var scoreEl = document.getElementById("quiz-score");
    var resultEl = document.getElementById("quiz-result");
    var bar = document.getElementById("quiz-bar");
    var levelInputs = Array.prototype.slice.call(document.querySelectorAll('input[name="quiz-level"]'));
    var LEVELS = { 1: "Facile", 2: "Moyen", 3: "Difficile" };
    var letters = ["A", "B", "C", "D"];
    var MIXED_LEN = 15;
    var current = null, questions = [], i = 0, score = 0, answered = false;

    function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function level() {
      var v = "0";
      levelInputs.forEach(function (r) { if (r.checked) v = r.value; });
      return v;
    }
    function shuffle(a) {
      a = a.slice();
      for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; }
      return a;
    }
    function pool(quiz) {
      var lv = level();
      var all = quiz.id === "mixte" ? QUIZZES.reduce(function (acc, z) { return acc.concat(z.questions.map(function (x) { return { x: x, from: z.title }; })); }, []) : quiz.questions.map(function (x) { return { x: x, from: null }; });
      var f = lv === "0" ? all : all.filter(function (o) { return String(o.x.n) === lv; });
      return f.length ? f : all;
    }
    function bestKey(quiz) { return "hk-quiz-best-" + quiz.id + "-" + level(); }
    function bestText(quiz) {
      var b = store(bestKey(quiz));
      return b ? "Meilleur score : " + b : "Pas encore joué";
    }
    var MODES = QUIZZES.concat([{ id: "mixte", icon: "🎲", title: "Quiz mélangé", desc: MIXED_LEN + " questions tirées au hasard parmi tous les thèmes" }]);

    function renderList() {
      listEl.innerHTML = "";
      MODES.forEach(function (z) {
        var li = document.createElement("li");
        var b = el("button", "quiz-card" + (z.id === "mixte" ? " quiz-card-mix" : ""));
        b.type = "button";
        b.dataset.quiz = z.id;
        var ic = el("span", "quiz-icon", z.icon); ic.setAttribute("aria-hidden", "true");
        b.appendChild(ic);
        var body = el("span", "quiz-card-body");
        body.appendChild(el("span", "quiz-card-title", z.title));
        body.appendChild(el("span", "quiz-card-desc", z.desc));
        var n = pool(z).length;
        if (z.id !== "mixte") body.appendChild(el("span", "quiz-card-count", n + " question" + (n > 1 ? "s" : "")));
        body.appendChild(el("span", "quiz-card-best", bestText(z)));
        b.appendChild(body);
        b.addEventListener("click", function () { start(z); });
        li.appendChild(b);
        listEl.appendChild(li);
      });
    }
    levelInputs.forEach(function (r) { r.addEventListener("change", renderList); });

    function setBar(v, total) { bar.className = "qb-" + Math.round((v / total) * 10); }

    function start(z) {
      current = z;
      var p = shuffle(pool(z));
      if (z.id === "mixte") p = p.slice(0, MIXED_LEN);
      questions = p.map(function (o) {
        var opts = shuffle(o.x.o.map(function (t, k) { return { t: t, ok: k === 0 }; }));
        return { q: o.x.q, e: o.x.e, n: o.x.n, from: o.from, opts: opts };
      });
      i = 0; score = 0;
      listEl.parentNode.hidden = true;
      playEl.hidden = false;
      resultEl.hidden = true;
      render(true);
    }

    function render(first) {
      answered = false;
      var q = questions[i];
      titleEl.textContent = current.title;
      var s = "Question " + (i + 1) + " sur " + questions.length + " · Score : " + score + " · " + LEVELS[q.n];
      if (q.from) s += " · " + q.from;
      stepEl.textContent = s;
      setBar(i, questions.length);
      qEl.textContent = q.q;
      optsEl.innerHTML = "";
      q.opts.forEach(function (o, k) {
        var b = el("button", "quiz-option");
        b.type = "button";
        b.appendChild(el("span", "quiz-letter", letters[k]));
        b.appendChild(el("span", "", o.t));
        b.addEventListener("click", function () { answer(k); });
        optsEl.appendChild(b);
      });
      fbEl.textContent = "";
      fbEl.className = "quiz-feedback";
      nextB.hidden = true;
      restartB.hidden = true;
      if (shareB) shareB.hidden = true;
      if (shareStatus) shareStatus.textContent = "";
      scoreEl.hidden = true;
      resultEl.hidden = true;
      optsEl.hidden = false;
      if (!first) qEl.focus(); else qEl.focus({ preventScroll: false });
      if (!reduceMotion) {
        playEl.classList.remove("q-enter");
        void playEl.offsetWidth;
        playEl.classList.add("q-enter");
      }
      if (first) box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }

    function answer(k) {
      if (answered) return;
      answered = true;
      playEl.classList.remove("q-enter");
      var q = questions[i];
      var btns = optsEl.querySelectorAll("button");
      Array.prototype.forEach.call(btns, function (b, j) {
        b.disabled = true;
        if (q.opts[j].ok) { b.classList.add("correct"); b.appendChild(el("span", "sr-only", " (bonne réponse)")); }
        if (j === k && !q.opts[j].ok) { b.classList.add("wrong"); b.appendChild(el("span", "sr-only", " (votre réponse, incorrecte)")); }
      });
      if (q.opts[k].ok) {
        score++; fbEl.textContent = "Bonne réponse ! " + q.e; fbEl.classList.add("ok");
        if (!reduceMotion && btns[k]) { btns[k].classList.remove("pop-ok"); void btns[k].offsetWidth; btns[k].classList.add("pop-ok"); }
      } else {
        fbEl.textContent = "Mauvaise réponse. " + q.e; fbEl.classList.add("ko");
        if (!reduceMotion && btns[k]) { btns[k].classList.remove("shake-ko"); void btns[k].offsetWidth; btns[k].classList.add("shake-ko"); }
      }
      stepEl.textContent = stepEl.textContent.replace(/Score : \d+/, "Score : " + score);
      if (i < questions.length - 1) { nextB.hidden = false; nextB.focus(); }
      else { finish(); }
    }

    function finish() {
      setBar(questions.length, questions.length);
      var total = questions.length;
      var ratio = score / total;
      var prev = parseInt((store(bestKey(current)) || "0").split("/")[0], 10) || 0;
      var record = score > prev;
      store(bestKey(current), Math.max(prev, score) + "/" + total);
      var msg;
      if (ratio === 1) msg = "Parfait, bravo !";
      else if (ratio >= 0.7) msg = "Très bien !";
      else if (ratio >= 0.4) msg = "Pas mal : relisez les sections du site pour progresser.";
      else msg = "Parcourez le site, puis réessayez.";
      scoreEl.textContent = "Résultat : " + score + " / " + total + ". " + msg + (record ? " Nouveau meilleur score !" : " Meilleur score : " + store(bestKey(current)) + ".");
      scoreEl.hidden = false;
      resultEl.hidden = false;
      restartB.hidden = false;
      if (shareB) {
        var canShareQ = typeof navigator.share === "function";
        var canCopyQ = !!(navigator.clipboard && navigator.clipboard.writeText);
        if (canShareQ || canCopyQ) {
          shareB.hidden = false;
          shareB.textContent = canShareQ ? "Partager mon score" : "Copier mon score";
        }
      }
      var confetti = document.getElementById("quiz-confetti");
      if (confetti) {
        confetti.hidden = true;
        if (!reduceMotion && ratio >= 0.7) { void confetti.offsetWidth; confetti.hidden = false; }
      }
      restartB.focus();
    }

    function back() {
      playEl.hidden = true;
      listEl.parentNode.hidden = false;
      renderList();
      var card = listEl.querySelector('[data-quiz="' + (current ? current.id : "") + '"]');
      (card || listEl).focus({ preventScroll: true });
      box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }

    nextB.addEventListener("click", function () { i++; render(false); });
    restartB.addEventListener("click", function () { start(current); });
    if (shareB) {
      shareB.addEventListener("click", function () {
        if (!current) return;
        var lv = level();
        var lvlTxt = lv !== "0" && LEVELS[lv] ? " (niveau " + LEVELS[lv] + ")" : "";
        var url = "https://histoirekurde.fr/quiz.html";
        var text = "☀️ J'ai eu " + score + "/" + questions.length + " au quiz « " + current.title + " »" + lvlTxt + " sur histoirekurde.fr ! Et toi ?";
        if (shareStatus) shareStatus.textContent = "";
        if (typeof navigator.share === "function") {
          navigator.share({ title: "Mon score sur Histoire du Kurdistan", text: text, url: url }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text + " " + url).then(function () {
            if (shareStatus) shareStatus.textContent = "Score copié dans le presse-papiers !";
          }, function () {
            if (shareStatus) shareStatus.textContent = text;
          });
        }
      });
    }
    backB.addEventListener("click", back);
    renderList();
  })();

  // ---- Recherche sur tout le site (index chargé à la demande) ----
  var PAGE = (document.body && document.body.getAttribute("data-page")) || "index.html";
  function pageHref(p) { return p === "index.html" ? "./" : p; }
  function entryUrl(e) {
    if (e.e) return "histoire.html?evt=" + encodeURIComponent(e.e[0]) + "&titre=" + encodeURIComponent(e.e[1]) + "#frise";
    if (e.l) return "carte.html?lieu=" + encodeURIComponent(e.l) + "#carte";
    return pageHref(e.p) + "?trouver=" + encodeURIComponent(e.k) + (e.a ? "#" + e.a : "");
  }
  function flashNode(node) {
    node.classList.add("flash");
    setTimeout(function () { node.classList.remove("flash"); }, 2600);
  }
  function handleDeepLink() {
    var params = new URLSearchParams(window.location.search);
    var evt = params.get("evt"), lieu = params.get("lieu"), trouver = params.get("trouver");
    if (evt && window.hkShowEvent) { window.hkShowEvent(evt, params.get("titre") || ""); return true; }
    if (lieu && window.hkSelectPlace) {
      window.hkSelectPlace(lieu, true);
      var c = document.getElementById("carte");
      if (c) c.scrollIntoView({ behavior: "auto" });
      return true;
    }
    if (trouver) {
      var k = norm(trouver).trim();
      var nodes = document.querySelectorAll("main p, main li, main dd, main dt, main h3, main h4, main td");
      var best = null;
      Array.prototype.forEach.call(nodes, function (n) {
        if (norm(n.textContent.replace(/\s+/g, " ")).indexOf(k) === -1) return;
        if (!best || n.textContent.length < best.textContent.length) best = n;
      });
      if (best) {
        best.scrollIntoView({ behavior: "auto", block: "center", inline: "center" });
        flashNode(best);
        return true;
      }
    }
    return false;
  }
  window.hkHandleDeepLink = handleDeepLink;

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
    var loaded = false, loading = false;
    function load(cb) {
      if (loaded || typeof SEARCH_INDEX !== "undefined") { loaded = true; cb(); return; }
      if (loading) return;
      loading = true;
      status.textContent = "Chargement de l'index de recherche…";
      var s = document.createElement("script");
      s.src = "search-index.js";
      s.addEventListener("load", function () {
        loading = false; loaded = true;
        SEARCH_INDEX.forEach(function (e) { e.n = norm(e.w + " " + e.t); });
        status.textContent = "";
        cb();
      });
      s.addEventListener("error", function () { loading = false; status.textContent = "La recherche n'a pas pu être chargée. Réessayez."; });
      document.head.appendChild(s);
    }
    function open() { panel.hidden = false; toggle.setAttribute("aria-expanded", "true"); input.focus(); load(run); }
    function close() { panel.hidden = true; toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    toggle.addEventListener("click", function () { panel.hidden ? open() : close(); });
    closeB.addEventListener("click", close);
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    function snippet(text, q) {
      var t = text.replace(/\s+/g, " ").trim();
      var pos = norm(t).indexOf(q);
      var start = Math.max(0, pos - 50);
      return (start > 0 ? "…" : "") + t.slice(start, start + 150) + (t.length > start + 150 ? "…" : "");
    }
    function run() {
      if (!loaded) return;
      var q = norm(input.value).trim();
      results.innerHTML = "";
      if (q.length < 2) { status.textContent = q ? "Tapez au moins 2 caractères." : ""; return; }
      var here = [], other = [];
      SEARCH_INDEX.forEach(function (e) {
        if (e.n.indexOf(q) === -1) return;
        (e.p === PAGE ? here : other).push(e);
      });
      var found = here.concat(other);
      status.textContent = found.length ? found.length + " résultat" + (found.length > 1 ? "s" : "") + " sur le site" : "Aucun résultat.";
      found.slice(0, 40).forEach(function (f) {
        var li = document.createElement("li");
        var a = el("a", "search-result");
        a.href = entryUrl(f);
        a.appendChild(el("span", "search-where", (f.p === PAGE ? "Cette page" : f.pn) + " · " + f.w));
        a.appendChild(el("span", "search-text", snippet(f.t, q)));
        a.addEventListener("click", function (ev) {
          if (f.p !== PAGE) return;
          ev.preventDefault();
          panel.hidden = true; toggle.setAttribute("aria-expanded", "false");
          try { window.history.replaceState(null, "", a.getAttribute("href")); } catch (err) {}
          handleDeepLink();
        });
        li.appendChild(a);
        results.appendChild(li);
      });
      if (found.length > 40) status.textContent += " (40 premiers affichés)";
    }
    input.addEventListener("input", function () { load(run); });
  })();

  // ---- Le saviez-vous ? (carrousel à balayage) ----
  (function initDyk() {
    var track = document.getElementById("dyk-track");
    if (!track || typeof FACTS === "undefined" || !FACTS.length) return;
    var countEl = document.getElementById("dyk-count");
    var liveEl = document.getElementById("dyk-live");
    var order = FACTS.map(function (_, k) { return k; });
    for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = order[k]; order[k] = order[j]; order[j] = t; }
    track.innerHTML = "";
    order.forEach(function (idx, n) {
      var p = el("p", "dyk-text", FACTS[idx]);
      p.setAttribute("role", "group");
      p.setAttribute("aria-roledescription", "fait");
      p.setAttribute("aria-label", (n + 1) + " sur " + order.length);
      track.appendChild(p);
    });
    var car = makeCarousel(track, "Le saviez-vous ?");
    var pos = 0, timer = null, paused = false;
    function width() { return track.clientWidth; }
    function updateCount() {
      pos = Math.max(0, Math.min(order.length - 1, Math.round(track.scrollLeft / width())));
      countEl.textContent = (pos + 1) + " / " + order.length;
    }
    function goTo(n, announce) {
      pos = (n + order.length) % order.length;
      track.scrollTo({ left: pos * width(), behavior: reduceMotion ? "auto" : "smooth" });
      countEl.textContent = (pos + 1) + " / " + order.length;
      if (announce && liveEl) liveEl.textContent = "Fait " + (pos + 1) + " sur " + order.length + " : " + track.children[pos].textContent;
    }
    function schedule() {
      if (timer) clearInterval(timer);
      if (reduceMotion) return;
      timer = setInterval(function () { if (!document.hidden && !paused) goTo(pos + 1, false); }, 12000);
    }
    function pause() { paused = true; }
    function resume() { paused = false; schedule(); }
    track.addEventListener("scroll", function () { window.requestAnimationFrame(updateCount); }, { passive: true });
    document.getElementById("dyk-next").addEventListener("click", function () { goTo(pos + 1, true); schedule(); });
    document.getElementById("dyk-prev").addEventListener("click", function () { goTo(pos - 1, true); schedule(); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(pos + 1, true); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(pos - 1, true); }
    });
    var card = document.getElementById("dyk");
    card.addEventListener("mouseenter", pause);
    card.addEventListener("mouseleave", resume);
    card.addEventListener("focusin", pause);
    card.addEventListener("focusout", resume);
    card.addEventListener("touchstart", pause, { passive: true });
    card.addEventListener("touchend", function () { setTimeout(resume, 6000); }, { passive: true });
    card.addEventListener("touchcancel", resume, { passive: true });
    updateCount();
    schedule();
    if (car) car.refresh();
  })();

  // ---- Partage ----
  (function initShare() {
    var btn = document.getElementById("share-btn");
    var status = document.getElementById("share-status");
    if (!btn) return;
    var canon = document.querySelector('link[rel="canonical"]');
    var url = canon ? canon.href : window.location.href;
    var canShare = typeof navigator.share === "function";
    var canCopy = !!(navigator.clipboard && navigator.clipboard.writeText);
    if (!canShare && !canCopy) return;
    btn.hidden = false;
    if (!canShare) btn.textContent = "Copier le lien";
    btn.addEventListener("click", function () {
      status.textContent = "";
      if (canShare) {
        navigator.share({ title: document.title, text: document.querySelector('meta[name="description"]') ? document.querySelector('meta[name="description"]').content : "Histoire du Kurdistan", url: url }).catch(function () {});
      } else {
        navigator.clipboard.writeText(url).then(function () { status.textContent = "Lien copié : " + url; }, function () { status.textContent = "Copie impossible. Adresse du site : " + url; });
      }
    });
  })();


  // ---- Carrousels à balayage horizontal (scroll-snap) ----
  if (!window.__noop) {}
  function makeCarousel(track, label) {
    if (!track || track.children.length < 2 || track.closest(".carousel")) return null;
    var wrap = el("div", "carousel");
    track.parentNode.insertBefore(wrap, track);
    wrap.appendChild(track);
    track.classList.add("swipe-track");
    if (!track.hasAttribute("tabindex")) track.setAttribute("tabindex", "0");
    track.setAttribute("role", track.getAttribute("role") || "region");
    track.setAttribute("aria-roledescription", "carrousel");
    if (!track.hasAttribute("aria-label")) track.setAttribute("aria-label", label + ", balayez horizontalement pour voir la suite");
    var controls = el("div", "carousel-controls");
    var prev = el("button", "carousel-arrow", "←"); prev.type = "button"; prev.setAttribute("aria-label", label + " : précédent");
    var next = el("button", "carousel-arrow", "→"); next.type = "button"; next.setAttribute("aria-label", label + " : suivant");
    var dots = el("div", "carousel-dots"); dots.setAttribute("aria-hidden", "true");
    controls.appendChild(prev); controls.appendChild(dots); controls.appendChild(next);
    wrap.appendChild(controls);

    function items() { return Array.prototype.filter.call(track.children, function (c) { return !c.hidden; }); }
    function step() {
      var it = items();
      if (it.length < 2) return it.length ? it[0].getBoundingClientRect().width : track.clientWidth;
      var d = it[1].offsetLeft - it[0].offsetLeft;
      return d > 0 ? d : it[0].getBoundingClientRect().width;
    }
    function maxScroll() { return track.scrollWidth - track.clientWidth; }
    function pages() { var st = step(); return st > 0 ? Math.max(1, Math.round(maxScroll() / st) + 1) : 1; }
    function current() {
      var st = step();
      if (track.scrollLeft >= maxScroll() - 2) return pages() - 1;
      return Math.max(0, Math.min(pages() - 1, Math.round(track.scrollLeft / st)));
    }
    function buildDots() {
      var n = pages();
      dots.innerHTML = "";
      var shown = Math.min(n, 30);
      for (var k = 0; k < shown; k++) dots.appendChild(el("span", "carousel-dot"));
      dots.hidden = n < 2;
      controls.hidden = maxScroll() < 4;
    }
    function update() {
      var c = current(), n = pages();
      var ds = dots.children;
      var idx = n > ds.length && ds.length ? Math.round(c * (ds.length - 1) / (n - 1)) : c;
      Array.prototype.forEach.call(ds, function (d, k) { d.classList.toggle("active", k === idx); });
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= maxScroll() - 2;
      wrap.classList.toggle("at-start", prev.disabled);
      wrap.classList.toggle("at-end", next.disabled);
    }
    function go(dir) {
      var target = Math.max(0, Math.min(maxScroll(), (current() + dir) * step()));
      track.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    track.addEventListener("keydown", function (e) {
      if (e.target !== track) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    var raf = false;
    track.addEventListener("scroll", function () {
      if (!raf) { raf = true; window.requestAnimationFrame(function () { update(); raf = false; }); }
    }, { passive: true });
    function refresh() { buildDots(); update(); }
    window.addEventListener("resize", refresh);
    refresh();
    carouselRefreshers.push(refresh);
    return { track: track, go: go, refresh: refresh, current: current, pages: pages };
  }
  window.addEventListener("load", function () { carouselRefreshers.forEach(function (f) { f(); }); });

  Array.prototype.forEach.call(document.querySelectorAll(".figures"), function (t) { makeCarousel(t, "Personnages"); });
  Array.prototype.forEach.call(document.querySelectorAll(".regions"), function (t) { makeCarousel(t, "Les quatre parties du Kurdistan"); });
  Array.prototype.forEach.call(document.querySelectorAll(".numbers"), function (t) { makeCarousel(t, "Chiffres clés"); });
  Array.prototype.forEach.call(document.querySelectorAll(".cards"), function (t) {
    var sec = t.closest("section");
    var h = sec && sec.querySelector("h2");
    makeCarousel(t, h ? h.textContent : "Cartes");
  });
  Array.prototype.forEach.call(document.querySelectorAll(".table-wrap"), function (t) {
    var tb = t.querySelector("table");
    var cap = tb && tb.querySelector("caption");
    makeCarousel(t, "Tableau");
  });


  // ---- Balayage horizontal : quiz (question suivante) et frise (périodes) ----
  function onSwipe(node, handler) {
    if (!node) return;
    var x0 = 0, y0 = 0, t0 = 0, tracking = false;
    node.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); tracking = true;
    }, { passive: true });
    node.addEventListener("touchend", function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5 || Date.now() - t0 > 1200) return;
      handler(dx < 0 ? 1 : -1, e.target);
    }, { passive: true });
    node.addEventListener("touchcancel", function () { tracking = false; }, { passive: true });
  }

  onSwipe(document.getElementById("quiz-play"), function (dir) {
    var nextB = document.getElementById("quiz-next");
    if (dir === 1 && nextB && !nextB.hidden) nextB.click();
  });


  // ---- Menu (iPhone), sommaire de page, barre du haut, progression, retour en haut ----
  (function initMenu() {
    var sheet = document.getElementById("menu-sheet");
    var backdrop = document.getElementById("menu-backdrop");
    var closeB = document.getElementById("menu-close");
    var openers = Array.prototype.slice.call(document.querySelectorAll("[data-menu-open]"));
    if (!sheet || !openers.length) return;
    var last = null, hideTimer = null;
    function isOpen() { return !sheet.hidden && sheet.classList.contains("open"); }
    function open() {
      clearTimeout(hideTimer);
      last = document.activeElement;
      sheet.hidden = false; backdrop.hidden = false;
      void sheet.offsetWidth;
      sheet.classList.add("open"); backdrop.classList.add("open");
      root.classList.add("menu-open");
      openers.forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
      closeB.focus();
    }
    function close() {
      sheet.classList.remove("open"); backdrop.classList.remove("open");
      root.classList.remove("menu-open");
      openers.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      hideTimer = setTimeout(function () { sheet.hidden = true; backdrop.hidden = true; }, reduceMotion ? 0 : 240);
      if (last && last.focus) last.focus({ preventScroll: true });
    }
    openers.forEach(function (b) { b.addEventListener("click", function () { isOpen() ? close() : open(); }); });
    closeB.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    sheet.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a") : null;
      if (a && isOpen()) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        var f = sheet.querySelectorAll("a, button");
        var first = f[0], lastF = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastF.focus(); }
        else if (!e.shiftKey && document.activeElement === lastF) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener("pageshow", function () { if (isOpen()) close(); });
  })();

  (function initReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var items = document.querySelectorAll(".section > h2, .section > .prose, .section > .sub, .page-card, .hero-stats li, .page-next a, .card, .figure, .region, .facts > div, .numbers > li, .quiz-card, .sources > li, .dyk, .du-jour-card, .recipe, .glossary > div");
    if (!items.length) return;
    root.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    // décalage progressif entre éléments voisins d'un même groupe
    Array.prototype.forEach.call(items, function (n) {
      var sibs = n.parentNode ? Array.prototype.indexOf.call(n.parentNode.children, n) : 0;
      var d = Math.min(sibs, 6);
      if (d > 0 && n.parentNode && n.parentNode.children.length > 1) n.classList.add("rd-" + d);
    });
    Array.prototype.forEach.call(items, function (n) { n.classList.add("reveal"); io.observe(n); });
  })();

  // ---- Chiffres clés de l'accueil : comptage animé ----
  (function initCounters() {
    var nums = document.querySelectorAll(".hero-stats strong");
    if (!nums.length || reduceMotion || !("IntersectionObserver" in window) || !window.requestAnimationFrame) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var node = en.target;
        var target = parseInt(node.textContent, 10);
        if (isNaN(target)) return;
        var dur = 1400, t0 = null;
        function step(ts) {
          if (t0 === null) t0 = ts;
          var k = Math.min(1, (ts - t0) / dur);
          var eased = 1 - Math.pow(1 - k, 3);
          node.textContent = String(Math.round(target * eased));
          if (k < 1) window.requestAnimationFrame(step); else { node.textContent = String(target); node.classList.add("counted"); }
        }
        node.textContent = "0";
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(nums, function (n) { io.observe(n); });
  })();

  // ---- Stickers : petit rebond au toucher (le survol est géré en CSS) ----
  document.addEventListener("pointerdown", function (e) {
    var st = e.target && e.target.closest ? e.target.closest(".sticker") : null;
    if (!st || reduceMotion) return;
    var img = st.querySelector("img");
    if (!img) return;
    img.classList.remove("tapped");
    void img.offsetWidth;
    img.classList.add("tapped");
  }, { passive: true });
  document.addEventListener("animationend", function (e) {
    if (e.target && e.target.classList && e.target.classList.contains("tapped")) e.target.classList.remove("tapped");
  });

  var nav = document.getElementById("nav");
  var pageToc = document.getElementById("page-toc");
  var toTop = document.getElementById("to-top");
  var progressBar = document.getElementById("progress-bar");
  var links = pageToc ? Array.prototype.slice.call(pageToc.querySelectorAll("a")) : [];
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", y > 8);
    if (pageToc) pageToc.classList.toggle("stuck", pageToc.getBoundingClientRect().top <= (nav ? nav.offsetHeight : 0) + 1);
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
    if (!links.length) return;
    var offset = (nav ? nav.offsetHeight : 0) + (pageToc ? pageToc.offsetHeight : 0) + 40;
    var active = -1;
    sections.forEach(function (sec, i) {
      if (sec && sec.getBoundingClientRect().top - offset <= 0) active = i;
    });
    if ((window.innerHeight + y) >= document.documentElement.scrollHeight - 4 && active > -1) active = sections.length - 1;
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

  if (window.location.search) {
    if (document.readyState === "complete") handleDeepLink();
    else window.addEventListener("load", function () { setTimeout(handleDeepLink, 60); });
  }

  // ---- Figure et fait du jour (accueil) ----
  (function initDuJour() {
    var sec = document.getElementById("du-jour");
    if (!sec) return;
    var figs = typeof FIGURES_JOUR !== "undefined" && Array.isArray(FIGURES_JOUR) ? FIGURES_JOUR : [];
    var facts = typeof FACTS !== "undefined" && Array.isArray(FACTS) ? FACTS : [];
    var now = new Date();
    var dayNum = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);

    var dateEl = document.getElementById("jour-date-label");
    if (dateEl) {
      try {
        dateEl.textContent = now.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
      } catch (e) { dateEl.textContent = ""; }
    }

    var figIdx = figs.length ? ((dayNum % figs.length) + figs.length) % figs.length : 0;
    var factIdx = facts.length ? (((dayNum * 7 + 3) % facts.length) + facts.length) % facts.length : 0;

    var figDateEl = document.getElementById("jour-fig-date");
    var figNameEl = document.getElementById("jour-fig-name");
    var figDescEl = document.getElementById("jour-fig-desc");
    var factTextEl = document.getElementById("jour-fact-text");

    function renderFig() {
      if (!figs.length) return;
      var f = figs[figIdx];
      if (figDateEl) figDateEl.textContent = f.d;
      if (figNameEl) figNameEl.textContent = f.n;
      if (figDescEl) figDescEl.textContent = f.p;
    }
    function renderFact() {
      if (!facts.length) return;
      if (factTextEl) factTextEl.textContent = facts[factIdx];
    }
    renderFig();
    renderFact();

    var figNext = document.getElementById("jour-fig-next");
    if (figNext && figs.length > 1) {
      figNext.addEventListener("click", function () {
        figIdx = (figIdx + 1) % figs.length;
        renderFig();
      });
    }
    var factNext = document.getElementById("jour-fact-next");
    if (factNext && facts.length > 1) {
      factNext.addEventListener("click", function () {
        factIdx = (factIdx + 1) % facts.length;
        renderFact();
      });
    }
  })();

  // ---- Suivi de lecture : « Continuer où tu t'es arrêté » + pages explorées ----
  (function initReadingProgress() {
    var page = (document.body && document.body.getAttribute("data-page")) || "index.html";
    var pageName = (document.body && document.body.getAttribute("data-page-name")) || "";
    var visited = [];
    try {
      var raw = localStorage.getItem("hk-visited-pages");
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) visited = parsed;
      }
      if (visited.indexOf(page) === -1) {
        visited.push(page);
        localStorage.setItem("hk-visited-pages", JSON.stringify(visited));
      }
      if (page !== "index.html") {
        localStorage.setItem("hk-last-page", JSON.stringify({ file: page, name: pageName }));
      }
    } catch (e) {}

    if (page !== "index.html") return;

    try {
      var lastRaw = localStorage.getItem("hk-last-page");
      var banner = document.getElementById("resume-banner");
      var rText = document.getElementById("resume-text");
      var rLink = document.getElementById("resume-link");
      if (lastRaw && banner && rText && rLink) {
        var last = JSON.parse(lastRaw);
        if (last && last.file && last.file !== "index.html" && document.querySelector('[data-page-card="' + last.file + '"]')) {
          rText.textContent = "Tu t'es arrêté sur « " + (last.name || last.file) + " ».";
          rLink.setAttribute("href", last.file);
          banner.hidden = false;
        }
      }
    } catch (e) {}

    var cards = document.querySelectorAll("[data-page-card]");
    Array.prototype.forEach.call(cards, function (c) {
      var f = c.getAttribute("data-page-card");
      if (visited.indexOf(f) !== -1) c.classList.add("is-visited");
    });

    var prog = document.getElementById("explore-progress");
    if (prog && visited.length > 0) {
      var total = 9;
      var count = Math.min(total, visited.length);
      prog.textContent = count + " / " + total + (count > 1 ? " pages explorées" : " page explorée");
      prog.hidden = false;
    }
  })();

  // ---- PWA : enregistrement du Service Worker pour le mode hors ligne ----
  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
  // ---- MA-17 : photos des villes (fiche ville, bulles de la carte, galerie, visionneuse) ----
  (function initVilles() {
    if (typeof VILLES === "undefined") return;
    var REGION_CLASS = { "Bakur": "turquie", "Başûr": "irak", "Rojhilat": "iran", "Rojava": "syrie" };
    var bySlug = {}, byPlace = {};
    VILLES.forEach(function (v) { bySlug[v.slug] = v; if (v.place) byPlace[v.place] = v; });
    function label(v) { return v.fr === v.ku ? v.fr : v.fr + " (" + v.ku + ")"; }
    function creditInto(node, v) {
      node.textContent = "";
      node.appendChild(document.createTextNode("Photo : "));
      var a = el("a", "", v.author);
      a.href = v.page; a.target = "_blank"; a.rel = "noopener";
      node.appendChild(a);
      node.appendChild(document.createTextNode(", " + v.lic + " · Wikimedia Commons"));
    }

    // Fiche de la ville sélectionnée (page carte)
    var card = document.getElementById("place-card");
    var fig = null;
    if (card && document.getElementById("map")) {
      fig = el("figure", "place-photo");
      fig.hidden = true;
      var fimg = document.createElement("img");
      fimg.width = 960; fimg.height = 600; fimg.decoding = "async";
      var fcap = document.createElement("figcaption");
      fig.appendChild(fimg); fig.appendChild(fcap);
      card.insertBefore(fig, card.firstChild);
      var nameEl = document.getElementById("place-name");
      var syncPhoto = function () {
        var p = typeof PLACES !== "undefined" ? PLACES.filter(function (x) { return x.label === nameEl.textContent; })[0] : null;
        var v = p && byPlace[p.id];
        if (!v) { fig.hidden = true; return; }
        fimg.src = "photos/villes/" + v.slug + ".jpg";
        fimg.alt = v.alt;
        creditInto(fcap, v);
        fig.hidden = false;
      };
      if (nameEl) new MutationObserver(syncPhoto).observe(nameEl, { childList: true, characterData: true, subtree: true });
      syncPhoto();
    }

    // Filtres par région de la galerie
    var filters = document.getElementById("ville-filters");
    var grid = document.getElementById("ville-grid");
    var status = document.getElementById("ville-status");
    if (filters && grid) {
      filters.hidden = false;
      filters.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        var r = b.dataset.region || "";
        Array.prototype.forEach.call(filters.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var n = 0;
        Array.prototype.forEach.call(grid.children, function (li) {
          var ok = !r || li.dataset.region === r;
          li.hidden = !ok;
          if (ok) n++;
        });
        if (status) status.textContent = r ? n + " photo" + (n > 1 ? "s" : "") + " · " + r : "";
      });
    }

    // Visionneuse
    var dlg = document.getElementById("ville-lightbox");
    var links = Array.prototype.slice.call(document.querySelectorAll("a.ville-link[data-ville]"));
    if (!dlg || !links.length) return;
    var img = document.getElementById("vl-img");
    var badge = document.getElementById("vl-badge");
    var nm = document.getElementById("vl-name");
    var cap = document.getElementById("vl-cap");
    var cred = document.getElementById("vl-credit");
    var mapBtn = document.getElementById("vl-map");
    var current = null, opener = null;
    var canDialog = typeof dlg.showModal === "function";
    function visibleLinks() { return links.filter(function (a) { var li = a.closest("li"); return !li || !li.hidden; }); }
    function show(slug) {
      var v = bySlug[slug];
      if (!v) return;
      current = slug;
      img.src = "photos/villes/" + v.slug + ".jpg";
      img.alt = v.alt;
      badge.textContent = v.region + " · " + v.country;
      badge.className = "vl-badge vb-" + (REGION_CLASS[v.region] || "");
      nm.textContent = label(v);
      cap.textContent = v.cap;
      creditInto(cred, v);
      if (v.place) {
        mapBtn.href = "carte.html?lieu=" + encodeURIComponent(v.place) + "#carte";
        mapBtn.textContent = "Voir sur la carte →";
      } else {
        mapBtn.href = "carte.html#carte";
        mapBtn.textContent = "Voir la carte des villes →";
      }
    }
    function open(slug, from) {
      show(slug);
      opener = from || null;
      if (canDialog) { if (!dlg.open) dlg.showModal(); }
      else { dlg.setAttribute("open", ""); }
      document.documentElement.classList.add("vl-open");
      var c = document.getElementById("vl-close");
      if (c) c.focus();
    }
    function close() {
      if (canDialog && dlg.open) dlg.close(); else dlg.removeAttribute("open");
      document.documentElement.classList.remove("vl-open");
      if (opener && opener.focus) opener.focus();
    }
    function step(d) {
      var vis = visibleLinks().map(function (a) { return a.dataset.ville; });
      if (!vis.length) return;
      var i = vis.indexOf(current);
      show(vis[(i + d + vis.length) % vis.length]);
    }
    links.forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        open(a.dataset.ville, a);
      });
    });
    document.getElementById("vl-close").addEventListener("click", close);
    document.getElementById("vl-prev").addEventListener("click", function () { step(-1); });
    document.getElementById("vl-next").addEventListener("click", function () { step(1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener("close", function () { document.documentElement.classList.remove("vl-open"); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    mapBtn.addEventListener("click", function (e) {
      var v = bySlug[current];
      if (!v || !v.place || !window.hkSelectPlace || !document.getElementById("map")) return;
      e.preventDefault();
      close();
      window.hkSelectPlace(v.place, true);
      try { history.replaceState(null, "", "carte.html?lieu=" + encodeURIComponent(v.place) + "#carte"); } catch (err) {}
    });
  })();

})();

