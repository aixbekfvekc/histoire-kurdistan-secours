// Mini-jeux de la page jeux.html (fichier externe, compatible CSP).
(function () {
  "use strict";
  var root = document.getElementById("jeux");
  if (!root || typeof JEUX_DATA === "undefined") return;

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stage = document.getElementById("jeu-stage");
  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-jeu]"));
  var confetti = document.getElementById("jeux-confetti");

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function shuffle(a) { a = a.slice(); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; } return a; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function best(k) { var v = parseInt(store(k), 10); return isNaN(v) ? null : v; }
  function sample(a, n) { return shuffle(a).slice(0, n); }
  function plural(n, s, p) { return n + " " + (n > 1 ? p : s); }
  function fmtTime(s) { var m = Math.floor(s / 60); var r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; }
  function btn(cls, text) { var b = el("button", "btn " + cls, text); b.type = "button"; return b; }
  function restart(node, cls) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }

  function hideBurst() { if (confetti) { clearTimeout(burst.t); confetti.hidden = true; } }
  function burst() {
    if (!confetti || reduceMotion) return;
    confetti.hidden = true; void confetti.offsetWidth; confetti.hidden = false;
    clearTimeout(burst.t);
    burst.t = setTimeout(function () { confetti.hidden = true; }, 4500);
  }

  function result(cls, title, lines, actions) {
    var r = el("div", "jeu-result " + (cls || ""));
    r.setAttribute("role", "status");
    r.appendChild(el("p", "jeu-result-title", title));
    lines.forEach(function (l) { if (l) r.appendChild(el("p", "jeu-result-text", l)); });
    var a = el("div", "jeu-actions");
    actions.forEach(function (b) { a.appendChild(b); });
    r.appendChild(a);
    return r;
  }

  // ---------------- Memory ----------------
  var mem = { size: 6, timer: null };
  function memory() {
    clearInterval(mem.timer);
    stage.innerHTML = "";
    var pairs = mem.size;
    var chosen = sample(JEUX_DATA.memory, pairs);
    var deck = shuffle(chosen.concat(chosen));
    var moves = 0, found = 0, secs = 0, started = false, lock = false, first = null;
    var key = "hk-jeux-memory-" + pairs;

    var tools = el("div", "jeu-tools");
    var sizes = el("div", "jeu-seg");
    sizes.setAttribute("role", "group"); sizes.setAttribute("aria-label", "Taille du Memory");
    [6, 8].forEach(function (n) {
      var b = el("button", "jeu-seg-btn" + (n === pairs ? " is-on" : ""), n + " paires");
      b.type = "button"; b.setAttribute("aria-pressed", n === pairs ? "true" : "false");
      b.addEventListener("click", function () { mem.size = n; memory(); });
      sizes.appendChild(b);
    });
    var again = btn("btn-small", "↻ Nouvelle partie");
    again.addEventListener("click", memory);
    tools.appendChild(sizes); tools.appendChild(again);
    stage.appendChild(tools);

    var stats = el("div", "jeu-stats");
    var sMoves = el("span", "jeu-stat"), sTime = el("span", "jeu-stat"), sBest = el("span", "jeu-stat");
    stats.appendChild(sMoves); stats.appendChild(sTime); stats.appendChild(sBest);
    stage.appendChild(stats);
    function paint() {
      sMoves.textContent = "Coups : " + moves;
      sTime.textContent = "Temps : " + fmtTime(secs);
      var b = best(key);
      sBest.textContent = "Record : " + (b == null ? "—" : plural(b, "coup", "coups"));
    }
    paint();

    var grid = el("div", "mem-grid mem-" + pairs);
    grid.setAttribute("role", "group"); grid.setAttribute("aria-label", "Cartes du Memory");
    deck.forEach(function (c, k) {
      var card = el("button", "mem-card");
      card.type = "button";
      card.dataset.s = c.s;
      card.setAttribute("aria-label", "Carte " + (k + 1) + ", face cachée");
      var inner = el("span", "mem-inner");
      var back = el("span", "mem-face mem-back");
      back.appendChild(el("img", "", null));
      back.firstChild.src = "soleil.svg"; back.firstChild.alt = ""; back.firstChild.width = 60; back.firstChild.height = 60;
      var front = el("span", "mem-face mem-front");
      var img = el("img"); img.src = "stickers/" + c.s + ".svg"; img.alt = ""; img.width = 80; img.height = 80;
      front.appendChild(img);
      front.appendChild(el("span", "mem-name", c.n));
      inner.appendChild(back); inner.appendChild(front);
      card.appendChild(inner);
      card.addEventListener("click", function () { flip(card, c); });
      grid.appendChild(card);
    });
    stage.appendChild(grid);
    var out = el("div", "jeu-out"); out.setAttribute("aria-live", "polite");
    stage.appendChild(out);

    function flip(card, c) {
      if (lock || card.classList.contains("is-flipped") || card.classList.contains("is-matched")) return;
      if (!started) {
        started = true;
        mem.timer = setInterval(function () { secs++; sTime.textContent = "Temps : " + fmtTime(secs); }, 1000);
      }
      card.classList.add("is-flipped");
      card.setAttribute("aria-label", c.n);
      if (!first) { first = { card: card, c: c }; return; }
      moves++;
      paint();
      if (first.c.s === c.s) {
        var a = first.card; first = null; found++;
        a.classList.add("is-matched"); card.classList.add("is-matched");
        if (found === pairs) win();
      } else {
        lock = true;
        var prev = first; first = null;
        card.classList.add("is-miss"); prev.card.classList.add("is-miss");
        setTimeout(function () {
          [prev.card, card].forEach(function (x) { x.classList.remove("is-flipped", "is-miss"); });
          prev.card.setAttribute("aria-label", "Carte face cachée"); card.setAttribute("aria-label", "Carte face cachée");
          lock = false;
        }, reduceMotion ? 500 : 850);
      }
    }
    function win() {
      clearInterval(mem.timer);
      var b = best(key);
      var record = b == null || moves < b;
      if (record) store(key, String(moves));
      paint();
      var fact = chosen[Math.floor(Math.random() * chosen.length)];
      var rb = btn("btn-small btn-solid", "Rejouer");
      rb.addEventListener("click", memory);
      var big = btn("btn-small", pairs === 6 ? "Essayer 8 paires" : "Revenir à 6 paires");
      big.addEventListener("click", function () { mem.size = pairs === 6 ? 8 : 6; memory(); });
      out.appendChild(result("is-win", "🎉 Gagné en " + plural(moves, "coup", "coups") + " et " + fmtTime(secs) + " !",
        [record ? "Nouveau record !" : "Record : " + plural(best(key), "coup", "coups") + ".", "💡 Le saviez-vous ? " + fact.f], [rb, big]));
      burst();
    }
  }

  // ---------------- Quelle région ? ----------------
  var REGIONS = [
    { cat: "Turquie", name: "Bakur", sub: "Turquie" },
    { cat: "Irak", name: "Başûr", sub: "Irak" },
    { cat: "Iran", name: "Rojhilat", sub: "Iran" },
    { cat: "Syrie", name: "Rojava", sub: "Syrie" }
  ];
  function regionOf(cat) { return REGIONS.filter(function (r) { return r.cat === cat; })[0]; }
  function geo() {
    stage.innerHTML = "";
    if (typeof PLACES === "undefined") { stage.appendChild(el("p", "", "Les villes n'ont pas pu être chargées.")); return; }
    var rounds = sample(PLACES, 10), i = 0, score = 0, streak = 0, bestStreak = 0, answered = false;
    var stats = el("div", "jeu-stats");
    var sRound = el("span", "jeu-stat"), sScore = el("span", "jeu-stat"), sStreak = el("span", "jeu-stat"), sBest = el("span", "jeu-stat");
    [sRound, sScore, sStreak, sBest].forEach(function (s) { stats.appendChild(s); });
    stage.appendChild(stats);
    function paint() {
      sRound.textContent = "Manche " + Math.min(i + 1, 10) + "/10";
      sScore.textContent = "Score : " + score;
      sStreak.textContent = "Série : " + streak + (streak >= 3 ? " 🔥" : "");
      var b = best("hk-jeux-geo");
      sBest.textContent = "Record : " + (b == null ? "—" : b + "/10");
    }
    var card = el("div", "geo-card");
    stage.appendChild(card);
    var opts = el("div", "geo-options");
    stage.appendChild(opts);
    var fb = el("p", "jeu-feedback"); fb.setAttribute("role", "status"); fb.setAttribute("aria-live", "polite");
    stage.appendChild(fb);
    var actions = el("div", "jeu-actions");
    var next = btn("btn-small btn-solid", "Ville suivante →");
    next.hidden = true;
    actions.appendChild(next);
    stage.appendChild(actions);
    var out = el("div", "jeu-out");
    stage.appendChild(out);

    function show() {
      answered = false;
      var p = rounds[i];
      paint();
      card.innerHTML = "";
      card.appendChild(el("p", "geo-label", "Dans quelle région se trouve…"));
      card.appendChild(el("p", "geo-city", p.label));
      card.appendChild(el("p", "geo-hint", "Indice : " + (JEUX_DATA.geoHints[p.id] || "une ville kurde.")));
      if (!reduceMotion) restart(card, "jeu-slide");
      opts.innerHTML = "";
      REGIONS.forEach(function (r) {
        var b = el("button", "geo-option geo-" + r.cat.toLowerCase());
        b.type = "button";
        b.appendChild(el("strong", "", r.name));
        b.appendChild(el("span", "", r.sub));
        b.addEventListener("click", function () { answer(r, b); });
        opts.appendChild(b);
      });
      fb.textContent = ""; fb.className = "jeu-feedback";
      next.hidden = true;
    }
    function answer(r, b) {
      if (answered) return;
      answered = true;
      var p = rounds[i];
      var good = regionOf(p.category);
      var ok = r.cat === p.category;
      Array.prototype.forEach.call(opts.children, function (x, k) {
        x.disabled = true;
        if (REGIONS[k].cat === p.category) x.classList.add("correct");
      });
      if (ok) {
        score++; streak++; bestStreak = Math.max(bestStreak, streak);
        fb.textContent = "Bonne réponse !"; fb.classList.add("ok");
        if (!reduceMotion) restart(b, "pop-ok");
      } else {
        streak = 0;
        b.classList.add("wrong");
        fb.textContent = "Raté…"; fb.classList.add("ko");
        if (!reduceMotion) restart(b, "shake-ko");
      }
      fb.textContent += " " + p.label + " se trouve au " + good.name + " (" + good.cat + ").";
      paint();
      next.textContent = i < 9 ? "Ville suivante →" : "Voir mon résultat →";
      next.hidden = false;
      next.focus({ preventScroll: true });
    }
    next.addEventListener("click", function () {
      i++;
      if (i < 10) { show(); card.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); }
      else finish();
    });
    function finish() {
      card.hidden = true; opts.hidden = true; fb.hidden = true; next.hidden = true;
      sRound.textContent = "Terminé";
      var b = best("hk-jeux-geo");
      var record = b == null || score > b;
      if (record) store("hk-jeux-geo", String(score));
      paint();
      var msg = score >= 9 ? "Impressionnant, vous connaissez la carte par cœur !" : score >= 7 ? "Très bien joué !" : score >= 4 ? "Pas mal : un tour sur la carte vous aidera." : "Explorez la carte des 30 villes, puis réessayez.";
      var rb = btn("btn-small btn-solid", "Rejouer");
      rb.addEventListener("click", function () { geo(); });
      var map = el("a", "btn btn-small", "Voir la carte"); map.href = "carte.html";
      out.appendChild(result(score >= 7 ? "is-win" : "", "Résultat : " + score + "/10", [msg, "Meilleure série : " + bestStreak + (record ? " · Nouveau record !" : " · Record : " + best("hk-jeux-geo") + "/10")], [rb, map]));
      if (score >= 7) burst();
      out.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    }
    show();
  }

  // ---------------- Remets l'Histoire dans l'ordre ----------------
  function ordre() {
    stage.innerHTML = "";
    var pool = JEUX_DATA.ordre, round = 0, wins = 0;
    var stats = el("div", "jeu-stats");
    var sRound = el("span", "jeu-stat"), sWins = el("span", "jeu-stat"), sBest = el("span", "jeu-stat");
    [sRound, sWins, sBest].forEach(function (s) { stats.appendChild(s); });
    stage.appendChild(stats);
    function paint() {
      sRound.textContent = "Manche " + round;
      sWins.textContent = "Réussies : " + wins + "/" + (checked ? round : round - 1);
      var b = best("hk-jeux-ordre");
      sBest.textContent = "Record : " + (b == null ? "—" : plural(b, "réussie", "réussies") + " d'affilée");
    }
    var checked = false, streakNow = 0;
    var help = el("p", "jeu-help", "Du plus ancien (en haut) au plus récent (en bas). Touchez deux cartes pour les échanger, ou utilisez les flèches ↑ ↓.");
    stage.appendChild(help);
    var list = el("ol", "ordre-list");
    stage.appendChild(list);
    var actions = el("div", "jeu-actions");
    var verify = btn("btn-small btn-solid", "Vérifier");
    var again = btn("btn-small", "Autre manche →");
    again.hidden = true;
    actions.appendChild(verify); actions.appendChild(again);
    stage.appendChild(actions);
    var out = el("div", "jeu-out"); out.setAttribute("aria-live", "polite");
    stage.appendChild(out);

    var items = [], selected = -1;
    function render() {
      list.innerHTML = "";
      items.forEach(function (ev, k) {
        var li = el("li", "ordre-item");
        var card = el("button", "ordre-card");
        card.type = "button";
        card.appendChild(el("span", "ordre-pos", String(k + 1)));
        var body = el("span", "ordre-body");
        body.appendChild(el("span", "ordre-text", ev.t));
        var date = el("span", "ordre-date", checked ? ev.d : "");
        body.appendChild(date);
        card.appendChild(body);
        if (k === selected) { card.classList.add("is-selected"); card.setAttribute("aria-pressed", "true"); }
        else card.setAttribute("aria-pressed", "false");
        card.setAttribute("aria-label", "Position " + (k + 1) + " : " + ev.t + (checked ? ", " + ev.d : ""));
        if (checked) {
          li.classList.add(ev.y === sorted[k].y ? "is-ok" : "is-ko");
          card.disabled = true;
        }
        card.addEventListener("click", function () { pick(k); });
        li.appendChild(card);
        var arrows = el("span", "ordre-arrows");
        var up = el("button", "ordre-arrow", "↑"); up.type = "button"; up.setAttribute("aria-label", "Monter : " + ev.t);
        var down = el("button", "ordre-arrow", "↓"); down.type = "button"; down.setAttribute("aria-label", "Descendre : " + ev.t);
        up.disabled = checked || k === 0; down.disabled = checked || k === items.length - 1;
        up.addEventListener("click", function () { swap(k, k - 1, k - 1); });
        down.addEventListener("click", function () { swap(k, k + 1, k + 1); });
        arrows.appendChild(up); arrows.appendChild(down);
        li.appendChild(arrows);
        list.appendChild(li);
      });
    }
    var sorted = [];
    function swap(a, b, focusK) {
      if (checked || a === b) return;
      var t = items[a]; items[a] = items[b]; items[b] = t;
      selected = -1;
      render();
      if (!reduceMotion) {
        [a, b].forEach(function (k) { if (list.children[k]) restart(list.children[k], "ordre-swap"); });
      }
      if (focusK != null) { var btnA = list.children[focusK] && list.children[focusK].querySelector(".ordre-arrow" + (focusK < a || focusK < b ? ":first-child" : ":last-child")); if (btnA && !btnA.disabled) btnA.focus({ preventScroll: true }); }
    }
    function pick(k) {
      if (checked) return;
      if (selected === -1) { selected = k; render(); return; }
      if (selected === k) { selected = -1; render(); return; }
      swap(selected, k);
    }
    function deal() {
      round++; checked = false; selected = -1;
      hideBurst();
      out.innerHTML = "";
      // 4 événements séparés d'au moins 3 ans (toutes les dates du pool le sont déjà, on garde une marge)
      do { items = sample(pool, 4); sorted = items.slice().sort(function (a, b) { return a.y - b.y; }); }
      while (items.every(function (e, k) { return e === sorted[k]; }));
      verify.hidden = false; again.hidden = true;
      paint();
      render();
      if (!reduceMotion) restart(list, "jeu-slide");
    }
    verify.addEventListener("click", function () {
      if (checked) return;
      checked = true;
      var good = items.filter(function (e, k) { return e === sorted[k]; }).length;
      var perfect = good === 4;
      if (perfect) { wins++; streakNow++; var b = best("hk-jeux-ordre"); if (b == null || streakNow > b) store("hk-jeux-ordre", String(streakNow)); }
      else streakNow = 0;
      paint();
      render();
      verify.hidden = true; again.hidden = false;
      var rb = again;
      out.appendChild(result(perfect ? "is-win" : "", perfect ? "🎉 Parfait, bon ordre !" : good + " carte" + (good > 1 ? "s" : "") + " bien placée" + (good > 1 ? "s" : "") + " sur 4",
        [perfect ? "Série en cours : " + plural(streakNow, "manche", "manches") + "." : (good ? "Les cartes vertes sont bien placées. " : "") + "L'ordre correct : " + sorted.map(function (e) { return e.d; }).join(" → ") + "."], []));
      if (perfect) burst();
      rb.focus({ preventScroll: true });
    });
    again.addEventListener("click", function () { deal(); list.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); });
    deal();
  }

  // ---------------- Mot mystère kurde ----------------
  var MAX_MISS = 6;
  var ROWS = ["ABCDEFG", "HIJKLMN", "OPQRSTU", "VWXYZ"];
  function mot() {
    stage.innerHTML = "";
    var words = shuffle(JEUX_DATA.mots), wi = 0, foundCount = 0, played = 0;
    var stats = el("div", "jeu-stats");
    var sWord = el("span", "jeu-stat"), sFound = el("span", "jeu-stat"), sBest = el("span", "jeu-stat");
    [sWord, sFound, sBest].forEach(function (s) { stats.appendChild(s); });
    stage.appendChild(stats);
    var box = el("div", "mot-box");
    stage.appendChild(box);
    var kb = el("div", "mot-kb");
    kb.setAttribute("role", "group"); kb.setAttribute("aria-label", "Clavier A à Z");
    stage.appendChild(kb);
    var live = el("p", "sr-only"); live.setAttribute("aria-live", "polite");
    stage.appendChild(live);
    var out = el("div", "jeu-out");
    stage.appendChild(out);

    var word, guessed, misses, over;
    function paint() {
      sWord.textContent = "Mot " + (wi + 1) + "/" + words.length;
      sFound.textContent = "Trouvés : " + foundCount + "/" + played;
      var b = best("hk-jeux-mot");
      sBest.textContent = "Record : " + (b == null ? "—" : plural(b, "essai restant", "essais restants"));
    }
    function draw() {
      box.innerHTML = "";
      var w = words[wi];
      box.appendChild(el("p", "mot-cat", "Catégorie : " + w.c));
      box.appendChild(el("p", "mot-hint", "💡 " + w.h));
      var rays = el("div", "mot-rays");
      rays.setAttribute("role", "img");
      rays.setAttribute("aria-label", plural(MAX_MISS - misses, "essai restant", "essais restants") + " sur " + MAX_MISS);
      for (var k = 0; k < MAX_MISS; k++) rays.appendChild(el("span", "mot-ray" + (k < misses ? " is-lost" : "")));
      var sun = el("span", "mot-sun");
      var img = el("img"); img.src = "soleil.svg"; img.alt = ""; img.width = 40; img.height = 40;
      sun.appendChild(img);
      rays.insertBefore(sun, rays.firstChild);
      box.appendChild(rays);
      var letters = el("div", "mot-letters");
      letters.setAttribute("aria-label", "Mot à deviner");
      var shown = [];
      w.w.split("").forEach(function (ch) {
        var on = guessed.indexOf(ch) >= 0 || (over && !won);
        var cell = el("span", "mot-letter" + (on ? " is-shown" : "") + (over && !won && guessed.indexOf(ch) < 0 ? " is-missed" : ""), on ? ch : "");
        letters.appendChild(cell);
        shown.push(on ? ch : "_");
      });
      box.appendChild(letters);
      box.appendChild(el("p", "mot-left", over ? "" : plural(MAX_MISS - misses, "essai restant", "essais restants")));
      live.textContent = "Mot : " + shown.join(" ");
      
    }
    var won = false;
    function drawKb() {
      kb.innerHTML = "";
      ROWS.forEach(function (row) {
        var r = el("div", "mot-row");
        row.split("").forEach(function (ch) {
          var b = el("button", "mot-key", ch);
          b.type = "button";
          b.dataset.l = ch;
          if (guessed.indexOf(ch) >= 0) {
            b.disabled = true;
            b.classList.add(word.w.indexOf(ch) >= 0 ? "is-good" : "is-bad");
          }
          if (over) b.disabled = true;
          b.addEventListener("click", function () { guess(ch); });
          r.appendChild(b);
        });
        kb.appendChild(r);
      });
    }
    function start() {
      word = words[wi]; guessed = []; misses = 0; over = false; won = false;
      hideBurst();
      out.innerHTML = "";
      paint(); draw(); drawKb();
    }
    function guess(ch) {
      if (over || guessed.indexOf(ch) >= 0) return;
      guessed.push(ch);
      var hit = word.w.indexOf(ch) >= 0;
      if (!hit) misses++;
      won = word.w.split("").every(function (c) { return guessed.indexOf(c) >= 0; });
      if (won || misses >= MAX_MISS) over = true;
      draw(); drawKb();
      var key = kb.querySelector('[data-l="' + ch + '"]');
      if (key && !reduceMotion) restart(key, hit ? "key-good" : "key-bad");
      if (!hit && !reduceMotion) { var rays = box.querySelector(".mot-rays"); if (rays) restart(rays, "rays-hit"); }
      if (over) end();
    }
    function end() {
      played++;
      var left = MAX_MISS - misses;
      if (won) {
        foundCount++;
        var b = best("hk-jeux-mot");
        if (b == null || left > b) store("hk-jeux-mot", String(left));
      }
      paint();
      var nb = btn("btn-small btn-solid", wi < words.length - 1 ? "Mot suivant →" : "Recommencer avec de nouveaux mots");
      nb.addEventListener("click", function () {
        wi++;
        if (wi >= words.length) { words = shuffle(JEUX_DATA.mots); wi = 0; foundCount = 0; played = 0; }
        start();
        box.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
      });
      out.appendChild(result(won ? "is-win" : "", won ? "🎉 Bravo, c'était " + word.w + " !" : "Perdu… le mot était " + word.w,
        [won ? (left === MAX_MISS ? "Sans aucune erreur !" : "Avec " + plural(misses, "erreur", "erreurs") + ".") : "", word.e], [nb]));
      if (won) burst();
    }
    document.addEventListener("keydown", function (e) {
      if (current !== "mot" || over || e.metaKey || e.ctrlKey || e.altKey) return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      var ch = (e.key || "").toUpperCase();
      if (/^[A-Z]$/.test(ch)) { e.preventDefault(); guess(ch); }
    });
    start();
  }

  // ---------------- Sélecteur ----------------
  var GAMES = { memory: memory, geo: geo, ordre: ordre, mot: mot };
  var current = null;
  function open(id, focus) {
    if (!GAMES[id]) id = "memory";
    if (current === "memory") clearInterval(mem.timer);
    current = id;
    tabs.forEach(function (t) {
      var on = t.dataset.jeu === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.classList.toggle("is-on", on);
      t.tabIndex = on ? 0 : -1;
    });
    stage.setAttribute("aria-labelledby", "jeu-tab-" + id);
    hideBurst();
    GAMES[id]();
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    if (focus) stage.focus({ preventScroll: true });
  }
  tabs.forEach(function (t, k) {
    t.addEventListener("click", function () { open(t.dataset.jeu, false); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabs[(k + d + tabs.length) % tabs.length];
      n.focus(); open(n.dataset.jeu, false);
    });
  });
  var initial = (window.location.hash || "").slice(1);
  open(GAMES[initial] ? initial : "memory", false);
})();
