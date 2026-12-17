(function () {
  "use strict";
  var COLORS = { "Turquie": "#c2410c", "Irak": "#15803d", "Iran": "#1d4ed8", "Syrie": "#a16207" };

  // ---- Timeline ----
  var periodsEl = document.getElementById("periods");
  var titleEl = document.getElementById("period-title");
  var countEl = document.getElementById("period-count");
  var timelineEl = document.getElementById("timeline");
  var prevBtn = document.getElementById("prev-period");
  var nextBtn = document.getElementById("next-period");
  var currentIndex = 0;
  var tabs = [];

  PERIODS.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.id = "tab-" + p.value;
    b.setAttribute("aria-controls", "period-title");
    b.textContent = p.label;
    b.addEventListener("click", function () { showPeriod(i, false); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var n = (i + (e.key === "ArrowRight" ? 1 : PERIODS.length - 1)) % PERIODS.length;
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
    currentIndex = Math.max(0, Math.min(PERIODS.length - 1, i));
    var p = PERIODS[currentIndex];
    tabs.forEach(function (t, j) {
      t.setAttribute("aria-selected", j === currentIndex ? "true" : "false");
      t.tabIndex = j === currentIndex ? 0 : -1;
    });
    var tb = tabs[currentIndex];
    periodsEl.scrollTo({ left: tb.offsetLeft - (periodsEl.clientWidth - tb.offsetWidth) / 2, behavior: "smooth" });
    titleEl.textContent = p.label;
    titleEl.setAttribute("aria-labelledby", "tab-" + p.value);
    var introEl = document.getElementById("period-intro");
    if (introEl) introEl.textContent = p.intro || "";
    var events = EVENTS[p.value] || [];
    countEl.textContent = events.length + " étape" + (events.length > 1 ? "s" : "");
    timelineEl.innerHTML = "";
    events.forEach(function (ev, k) {
      var li = document.createElement("li");
      li.style.animationDelay = (k * 40) + "ms";
      var h = document.createElement("h4");
      var parts = splitTitle(ev.title);
      if (parts.date) {
        var dt = document.createElement("span");
        dt.className = "tl-date";
        dt.textContent = parts.date;
        var tt = document.createElement("span");
        tt.className = "tl-title";
        tt.textContent = parts.text;
        h.appendChild(dt);
        h.appendChild(tt);
      } else {
        h.textContent = ev.title;
      }
      var d = document.createElement("p");
      d.textContent = ev.detail;
      li.appendChild(h);
      li.appendChild(d);
      timelineEl.appendChild(li);
    });
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === PERIODS.length - 1;
    if (scroll) {
    var tabsTop = periodsEl.getBoundingClientRect().top;
    if (tabsTop < 0 || tabsTop > window.innerHeight * 0.6) document.getElementById("frise").scrollIntoView({ behavior: "smooth" });
  }
  }
  prevBtn.addEventListener("click", function () { showPeriod(currentIndex - 1, true); });
  nextBtn.addEventListener("click", function () { showPeriod(currentIndex + 1, true); });
  showPeriod(0, false);

  // ---- Map ----
  var listEl = document.getElementById("place-list");
  var nameEl = document.getElementById("place-name");
  var countryEl = document.getElementById("place-country");
  var detailEl = document.getElementById("place-detail");
  var markers = {};
  var map = null;
  var selected = "erbil";

  function selectPlace(id, pan) {
    var p = PLACES.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    selected = id;
    nameEl.textContent = p.label;
    countryEl.textContent = p.category;
    countryEl.style.color = COLORS[p.category] || "";
    detailEl.textContent = p.detail;
    Array.prototype.forEach.call(listEl.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false");
    });
    Object.keys(markers).forEach(function (k) {
      var el = markers[k].getElement && markers[k].getElement();
      var inner = el && el.firstChild;
      if (inner) inner.classList.toggle("selected", k === id);
    });
    if (map && pan) map.panTo([p.lat, p.lng]);
  }

  PLACES.forEach(function (p) {
    var li = document.createElement("li");
    var b = document.createElement("button");
    b.type = "button";
    b.dataset.id = p.id;
    var dot = document.createElement("span");
    dot.className = "dot";
    dot.style.setProperty("--c", COLORS[p.category]);
    b.appendChild(dot);
    b.appendChild(document.createTextNode(p.label));
    b.addEventListener("click", function () { selectPlace(p.id, true); });
    li.appendChild(b);
    listEl.appendChild(li);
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
        html: '<div class="city-marker mk-' + ({ "Turquie": "turquie", "Irak": "irak", "Iran": "iran", "Syrie": "syrie" }[p.category] || "") + '"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      var m = L.marker([p.lat, p.lng], { icon: icon, title: p.label, alt: p.label }).addTo(map);
      m.bindTooltip(p.label, { direction: "top", offset: [0, -8] });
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

  // ---- Navigation : section active, ombre, retour en haut ----
  var nav = document.getElementById("nav");
  var toTop = document.getElementById("to-top");
  var links = Array.prototype.slice.call(document.querySelectorAll("#nav-links a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", y > 8);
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
        if (Math.abs(ul.scrollLeft - left) > 4) ul.scrollTo({ left: left, behavior: "smooth" });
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
