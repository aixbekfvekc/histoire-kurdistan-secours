// Sélecteur de langue « toutes les langues » : interface maison (sans script ni style en ligne, compatible CSP)
// qui pilote le widget Google Traduction chargé uniquement à la demande. Le choix est gardé (cookie googtrans + localStorage).
(function () {
  "use strict";
  var LANGS = [["fr","Français","Français"],["ab","Abkhaze","Аԥсуа"],["ace","Aceh","Bahsa Acèh"],["ach","Acholi","Lwo"],["aa","Afar","Qafar"],["af","Afrikaans","Afrikaans"],["sq","Albanais","Shqip"],["de","Allemand","Deutsch"],["alz","Alur","Alur"],["am","Amharique","አማርኛ"],["en","Anglais","English"],["ar","Arabe","العربية"],["hy","Arménien","Հայերեն"],["as","Assamais","অসমীয়া"],["av","Avar","Авар мацӏ"],["awa","Awadhi","अवधी"],["ay","Aymara","Aymar aru"],["az","Azéri","Azərbaycanca"],["ba","Bachkir","Башҡортса"],["ban","Balinais","Basa Bali"],["bal","Baloutchi","بلۏچی"],["bm","Bambara","Bamanankan"],["bci","Baoulé","Baoulé"],["eu","Basque","Euskara"],["btx","Batak Karo","Batak Karo"],["bts","Batak Simalungun","Batak Simalungun"],["bbc","Batak Toba","Batak Toba"],["bem","Bemba","Ichibemba"],["bn","Bengali","বাংলা"],["bew","Betawi","Betawi"],["bho","Bhodjpouri","भोजपुरी"],["bik","Bicol","Bikol"],["be","Biélorusse","Беларуская"],["bs","Bosniaque","Bosanski"],["bua","Bouriate","Буряад"],["br","Breton","Brezhoneg"],["bg","Bulgare","Български"],["yue","Cantonais","粵語"],["ca","Catalan","Català"],["ceb","Cebuano","Cebuano"],["ch","Chamorro","Chamoru"],["ny","Chichewa","Chichewa"],["zh-CN","Chinois (simplifié)","简体中文"],["zh-TW","Chinois (traditionnel)","繁體中文"],["chk","Chuuk","Chuuk"],["si","Cinghalais","සිංහල"],["ko","Coréen","한국어"],["co","Corse","Corsu"],["ht","Créole haïtien","Kreyòl ayisyen"],["mfe","Créole mauricien","Kreol morisien"],["crs","Créole seychellois","Kreol Seselwa"],["hr","Croate","Hrvatski"],["da","Danois","Dansk"],["fa-AF","Dari","دری"],["din","Dinka","Thuɔŋjäŋ"],["dyu","Dioula","Julakan"],["dv","Divéhi","ދިވެހި"],["doi","Dogri","डोगरी"],["dov","Dombe","Dombe"],["dz","Dzongkha","རྫོང་ཁ"],["es","Espagnol","Español"],["eo","Espéranto","Esperanto"],["et","Estonien","Eesti"],["ee","Ewe","Eʋegbe"],["fo","Féroïen","Føroyskt"],["fj","Fidjien","Vosa Vakaviti"],["fi","Finnois","Suomi"],["fon","Fon","Fɔngbè"],["fr-CA","Français (Canada)","Français (Canada)"],["fur","Frioulan","Furlan"],["fy","Frison","Frysk"],["gaa","Ga","Gã"],["gd","Gaélique (Écosse)","Gàidhlig"],["gl","Galicien","Galego"],["cy","Gallois","Cymraeg"],["ka","Géorgien","ქართული"],["el","Grec","Ελληνικά"],["gn","Guarani","Avañe'ẽ"],["gu","Gujarati","ગુજરાતી"],["cnh","Hakha Chin","Hakha Lai"],["ha","Haoussa","Hausa"],["haw","Hawaïen","ʻŌlelo Hawaiʻi"],["iw","Hébreu","עברית"],["hil","Hiligaïnon","Ilonggo"],["hi","Hindi","हिन्दी"],["hmn","Hmong","Hmoob"],["hu","Hongrois","Magyar"],["hrx","Hunsrik","Hunsrik"],["iba","Iban","Jaku Iban"],["ig","Igbo","Igbo"],["ilo","Ilocano","Ilokano"],["id","Indonésien","Bahasa Indonesia"],["iu-Latn","Inuktut (latin)","Inuktut"],["iu","Inuktut (syllabique)","ᐃᓄᒃᑎᑐᑦ"],["ga","Irlandais","Gaeilge"],["is","Islandais","Íslenska"],["it","Italien","Italiano"],["ja","Japonais","日本語"],["jw","Javanais","Basa Jawa"],["kac","Jingpo","Jinghpaw"],["kl","Kalaallisut","Kalaallisut"],["kn","Kannada","ಕನ್ನಡ"],["kr","Kanuri","Kanuri"],["kk","Kazakh","Қазақша"],["kha","Khasi","Khasi"],["km","Khmer","ខ្មែរ"],["cgg","Kiga","Rukiga"],["kg","Kikongo","Kikongo"],["rw","Kinyarwanda","Ikinyarwanda"],["ky","Kirghiz","Кыргызча"],["ktu","Kituba","Kituba"],["trp","Kok Borok","Kokborok"],["kv","Komi","Коми"],["gom","Konkani","कोंकणी"],["kri","Krio","Krio"],["ku","Kurde (Kurmandji)","Kurmancî"],["ckb","Kurde (Sorani)","کوردیی ناوەندی"],["lo","Laotien","ລາວ"],["ltg","Latgalien","Latgalīšu"],["la","Latin","Latina"],["lv","Letton","Latviešu"],["lij","Ligure","Ligure"],["li","Limbourgeois","Limburgs"],["ln","Lingala","Lingála"],["lt","Lituanien","Lietuvių"],["lmo","Lombard","Lombard"],["lg","Luganda","Luganda"],["luo","Luo","Dholuo"],["lb","Luxembourgeois","Lëtzebuergesch"],["mak","Macassar","Basa Mangkasara"],["mk","Macédonien","Македонски"],["mad","Madurais","Madhura"],["mai","Maïthili","मैथिली"],["ms-Arab","Malais (Jawi)","بهاس ملايو"],["ms","Malaisien","Bahasa Melayu"],["ml","Malayalam","മലയാളം"],["mg","Malgache","Malagasy"],["mt","Maltais","Malti"],["mam","Mam","Qyool Mam"],["gv","Manx","Gaelg"],["mi","Maori","Te Reo Māori"],["mr","Marathi","मराठी"],["chm","Mari des prairies","Олык марий"],["mh","Marshallais","Kajin M̧ajeļ"],["mwr","Marwari","मारवाड़ी"],["yua","Maya yucatèque","Maaya t'aan"],["mni-Mtei","Meitei (Manipuri)","ꯃꯤꯇꯩꯂꯣꯟ"],["min","Minangkabau","Baso Minangkabau"],["lus","Mizo","Mizo ṭawng"],["mn","Mongol","Монгол"],["my","Myanmar (Birman)","မြန်မာ"],["nhe","Nahuatl (Huasteca oriental)","Nahuatl"],["ndc-ZW","Ndau","Ndau"],["nr","Ndébélé (Sud)","isiNdebele"],["nl","Néerlandais","Nederlands"],["ne","Népalais","नेपाली"],["new","Nepalbhasa (Newari)","नेपाल भाषा"],["bm-Nkoo","NKo","ߒߞߏ"],["no","Norvégien","Norsk"],["nus","Nuer","Thok Nath"],["oc","Occitan","Occitan"],["or","Odia (Oriya)","ଓଡ଼ିଆ"],["om","Oromo","Afaan Oromoo"],["os","Ossète","Ирон"],["udm","Oudmourte","Удмурт"],["ug","Ouïgour","ئۇيغۇرچە"],["uz","Ouzbek","Oʻzbekcha"],["ps","Pachtô","پښتو"],["pam","Pampangan","Kapampangan"],["pag","Pangasinan","Pangasinan"],["pa","Panjabi (Gurmukhi)","ਪੰਜਾਬੀ"],["pa-Arab","Panjabi (Shahmukhi)","پنجابی"],["pap","Papiamento","Papiamentu"],["jam","Patois jamaïcain","Jamaican Patois"],["fa","Persan","فارسی"],["ff","Peul","Fulfulde"],["tl","Philippin","Filipino"],["pl","Polonais","Polski"],["pt","Portugais (Brésil)","Português (Brasil)"],["pt-PT","Portugais (Portugal)","Português (Portugal)"],["kek","Q'eqchi'","Q'eqchi'"],["qu","Quechua","Runasimi"],["rom","Romani","Romani"],["ro","Roumain","Română"],["rn","Roundi","Ikirundi"],["ru","Russe","Русский"],["se","Same (Nord)","Davvisámegiella"],["sm","Samoan","Gagana Sāmoa"],["sg","Sango","Sängö"],["sa","Sanskrit","संस्कृतम्"],["sat-Latn","Santali (latin)","Santali"],["sat","Santali (ol chiki)","ᱥᱟᱱᱛᱟᱲᱤ"],["nso","Sepedi","Sesotho sa Leboa"],["sr","Serbe","Српски"],["st","Sesotho","Sesotho"],["shn","Shan","လိၵ်ႈတႆး"],["sn","Shona","chiShona"],["scn","Sicilien","Sicilianu"],["szl","Silésien","Ślōnskŏ gŏdka"],["sd","Sindhî","سنڌي"],["sk","Slovaque","Slovenčina"],["sl","Slovène","Slovenščina"],["so","Somali","Soomaali"],["su","Soundanais","Basa Sunda"],["sus","Soussou","Sosoxui"],["sv","Suédois","Svenska"],["sw","Swahili","Kiswahili"],["ss","Swati","SiSwati"],["tg","Tadjik","Тоҷикӣ"],["ty","Tahitien","Reo Tahiti"],["ber-Latn","Tamazight","Tamaziɣt"],["ber","Tamazight (Tifinagh)","ⵜⴰⵎⴰⵣⵉⵖⵜ"],["ta","Tamoul","தமிழ்"],["tt","Tatar","Татарча"],["crh","Tatar de Crimée (cyrillique)","Къырымтатар"],["crh-Latn","Tatar de Crimée (latin)","Qırımtatar"],["cs","Tchèque","Čeština"],["ce","Tchétchène","Нохчийн"],["cv","Tchouvache","Чӑвашла"],["te","Telugu","తెలుగు"],["tet","Tétoum","Tetun"],["th","Thaï","ไทย"],["bo","Tibétain","བོད་སྐད་"],["ti","Tigrigna","ትግርኛ"],["tiv","Tiv","Tiv"],["tpi","Tok pisin","Tok Pisin"],["to","Tongien","Lea faka-Tonga"],["tcy","Toulou","ತುಳು"],["tyv","Touvain","Тыва дыл"],["lua","Tshiluba","Tshiluba"],["ts","Tsonga","Xitsonga"],["tn","Tswana","Setswana"],["tum","Tumbuka","chiTumbuka"],["tr","Turc","Türkçe"],["tk","Turkmène","Türkmençe"],["ak","Twi","Twi"],["uk","Ukrainien","Українська"],["ur","Urdu","اردو"],["ve","Venda","Tshivenḓa"],["vec","Vénitien","Veneto"],["vi","Vietnamien","Tiếng Việt"],["war","Waray-waray","Winaray"],["wo","Wolof","Wolof"],["xh","Xhosa","isiXhosa"],["sah","Yakoute","Саха тыла"],["yi","Yiddish","ייִדיש"],["yo","Yoruba","Yorùbá"],["zap","Zapotèque","Diidxazá"],["zu","Zoulou","isiZulu"]];
  var PRIORITY = ["fr", "ku", "ckb", "en", "tr", "de", "ar", "fa", "es", "it", "nl", "sv"];
  var RTL = { ckb: 1, ar: 1, fa: 1, "fa-AF": 1, iw: 1, ur: 1, ps: 1, sd: 1, ug: 1, yi: 1, dv: 1, "ms-Arab": 1, "pa-Arab": 1 };
  var KEY = "hk-lang";
  var byCode = {};
  LANGS.forEach(function (l) { byCode[l[0]] = l; });

  function lsGet() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function lsSet(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {} }
  function readCookie() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
    return m ? decodeURIComponent(m[1]) : "";
  }
  function domains() {
    var h = location.hostname, out = ["", h, "." + h];
    var parts = h.split(".");
    for (var i = 1; i < parts.length - 1; i++) { var d = parts.slice(i).join("."); out.push(d, "." + d); }
    return out;
  }
  function paths() {
    var p = location.pathname, dir = p.replace(/[^\/]*$/, ""), out = ["/"];
    if (dir && dir !== "/") { out.push(dir, dir.replace(/\/$/, "")); }
    return out;
  }
  function clearCookies() {
    domains().forEach(function (d) {
      paths().forEach(function (p) {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=" + p + (d ? "; domain=" + d : "");
      });
    });
  }
  function writeCookie(code) {
    clearCookies();
    var v = "/fr/" + code;
    document.cookie = "googtrans=" + v + "; path=/; SameSite=Lax";
    var h = location.hostname;
    if (h.indexOf(".") > 0 && !/^[\d.]+$/.test(h) && h !== "localhost") {
      document.cookie = "googtrans=" + v + "; path=/; domain=" + h + "; SameSite=Lax";
    }
  }
  function currentLang() {
    var s = lsGet();
    if (s && byCode[s]) return s;
    var c = readCookie().split("/");
    var code = c.length >= 3 ? c[2] : "";
    return code && code !== "fr" && byCode[code] ? code : "fr";
  }

  var current = currentLang();
  if (current !== "fr") {
    if (readCookie() !== "/fr/" + current) writeCookie(current);
    if (RTL[current]) document.documentElement.setAttribute("dir", "rtl");
    document.documentElement.setAttribute("lang", current);
  } else if (readCookie()) {
    clearCookies();
  }

  function shortCode(code) {
    if (code === "ckb") return "CKB";
    return code.split("-")[0].toUpperCase();
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // ---- Chargement du widget Google Traduction (seulement si une traduction est demandée) ----
  var gtRequested = false, gtReady = false, pending = null;
  function combo() { return document.querySelector("select.goog-te-combo"); }
  function loadGoogle() {
    if (gtRequested) return;
    gtRequested = true;
    var host = el("div", "gt-host notranslate");
    host.id = "google_translate_element";
    host.setAttribute("aria-hidden", "true");
    document.body.appendChild(host);
    window.googleTranslateElementInit = function () {
      try {
        new google.translate.TranslateElement({ pageLanguage: "fr", autoDisplay: false }, "google_translate_element");
      } catch (e) {}
      waitCombo(0);
    };
    var s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    s.onerror = function () { setStatus("La traduction n'a pas pu être chargée. Vérifiez votre connexion."); };
    document.body.appendChild(s);
  }
  function waitCombo(n) {
    var c = combo();
    if (c && c.options.length > 1) { gtReady = true; if (pending) { var p = pending; pending = null; p(); } return; }
    if (n > 150) { setStatus("La traduction met du temps à répondre. Réessayez dans un instant."); return; }
    setTimeout(function () { waitCombo(n + 1); }, 100);
  }
  function applyGoogle(code) {
    var run = function () {
      var c = combo();
      if (!c) return;
      c.value = code;
      c.dispatchEvent(new Event("change"));
    };
    if (gtReady) run(); else { pending = run; loadGoogle(); }
  }

  // ---- Interface ----
  var btn, sheet, backdrop, search, list, statusEl, resetBtn, lastFocus;
  function setStatus(t) { if (statusEl) statusEl.textContent = t || ""; }

  function updateButton() {
    if (!btn) return;
    var code = btn.querySelector(".lang-code");
    code.textContent = shortCode(current);
    var l = byCode[current];
    btn.setAttribute("aria-label", "Choisir la langue du site (langue actuelle : " + (l ? l[1] : current) + ")");
    btn.classList.toggle("is-translated", current !== "fr");
  }

  function makeItem(l, pinned) {
    var li = el("li");
    var b = el("button", "lang-item" + (pinned ? " lang-pinned" : ""));
    b.type = "button";
    b.setAttribute("data-lang", l[0]);
    b.setAttribute("lang", l[0] === "ckb" ? "ckb" : l[0].split("-")[0]);
    var names = el("span", "lang-names");
    names.appendChild(el("span", "lang-native", l[0] === "ku" ? "Kurmancî" : l[0] === "ckb" ? "Soranî" : l[2]));
    var fr = l[0] === "fr" ? "Langue d'origine" : l[0] === "ku" ? "Kurde kurmandji" : l[0] === "ckb" ? "Kurde sorani" : l[1];
    if (norm(fr) !== norm(names.firstChild.textContent)) names.appendChild(el("span", "lang-fr", fr));
    b.appendChild(names);
    b.appendChild(el("span", "lang-badge", shortCode(l[0])));
    b.appendChild(el("span", "lang-check", "✓"));
    if (l[0] === current) { b.classList.add("is-active"); b.setAttribute("aria-current", "true"); }
    b.addEventListener("click", function () { choose(l[0]); });
    li.appendChild(b);
    return li;
  }

  function render(filter) {
    list.textContent = "";
    var q = norm(filter).trim();
    var shown = 0;
    if (!q) {
      var hp = el("li", "lang-group", "Langues principales");
      list.appendChild(hp);
      PRIORITY.forEach(function (c) { if (byCode[c]) { list.appendChild(makeItem(byCode[c], true)); shown++; } });
      list.appendChild(el("li", "lang-group", "Toutes les langues (A → Z)"));
    }
    LANGS.filter(function (l) { return l[0] !== "fr"; })
      .slice()
      .sort(function (a, b) { return a[1].localeCompare(b[1], "fr"); })
      .forEach(function (l) {
        if (q) {
          var hay = norm(l[1] + " " + l[2] + " " + l[0] + (l[0] === "ku" ? " kurmanci kurmandji kurde" : "") + (l[0] === "ckb" ? " sorani kurde" : ""));
          if (hay.indexOf(q) < 0) return;
        }
        list.appendChild(makeItem(l, false));
        shown++;
      });
    if (!shown) list.appendChild(el("li", "lang-empty", "Aucune langue trouvée."));
  }

  function open() {
    lastFocus = document.activeElement;
    backdrop.hidden = false;
    sheet.hidden = false;
    requestAnimationFrame(function () { backdrop.classList.add("open"); sheet.classList.add("open"); });
    btn.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("lang-open");
    search.value = "";
    render("");
    setStatus("");
    var act = list.querySelector(".lang-item.is-active");
    if (act && act.scrollIntoView) { try { act.scrollIntoView({ block: "nearest" }); } catch (e) {} }
    setTimeout(function () { try { search.focus({ preventScroll: true }); } catch (e) { search.focus(); } }, 60);
  }
  function close() {
    backdrop.classList.remove("open");
    sheet.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("lang-open");
    setTimeout(function () { if (!sheet.classList.contains("open")) { sheet.hidden = true; backdrop.hidden = true; } }, 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function choose(code) {
    if (code === current) { close(); return; }
    if (code === "fr") {
      lsSet(null);
      clearCookies();
      close();
      location.reload();
      return;
    }
    lsSet(code);
    writeCookie(code);
    current = code;
    updateButton();
    if (RTL[code]) document.documentElement.setAttribute("dir", "rtl"); else document.documentElement.removeAttribute("dir");
    setStatus("Traduction en cours…");
    applyGoogle(code);
    close();
  }

  function buildUI() {
    var tools = document.querySelector(".nav-tools");
    if (!tools) return;
    btn = el("button", "tool-btn lang-btn notranslate");
    btn.type = "button";
    btn.id = "lang-toggle";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "lang-sheet");
    btn.setAttribute("translate", "no");
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3z"/></svg><span class="lang-code" aria-hidden="true"></span>';
    tools.insertBefore(btn, tools.firstChild);
    updateButton();

    backdrop = el("div", "lang-backdrop");
    backdrop.hidden = true;
    backdrop.addEventListener("click", close);

    sheet = el("div", "lang-sheet notranslate");
    sheet.id = "lang-sheet";
    sheet.hidden = true;
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-labelledby", "lang-title");
    sheet.setAttribute("translate", "no");
    sheet.setAttribute("dir", "ltr");

    sheet.appendChild(el("div", "sheet-handle"));
    var head = el("div", "sheet-head");
    var title = el("p", "sheet-title", "Choisir la langue");
    title.id = "lang-title";
    head.appendChild(title);
    var x = el("button", "tool-btn sheet-close", "✕");
    x.type = "button";
    x.setAttribute("aria-label", "Fermer le choix de langue");
    x.addEventListener("click", close);
    head.appendChild(x);
    sheet.appendChild(head);

    var sr = el("div", "lang-search");
    var label = el("label", "visually-hidden-lang", "Rechercher une langue");
    label.setAttribute("for", "lang-search-input");
    sr.appendChild(label);
    search = el("input", "lang-search-input");
    search.type = "search";
    search.id = "lang-search-input";
    search.placeholder = "Rechercher une langue…";
    search.autocomplete = "off";
    search.setAttribute("autocapitalize", "off");
    search.spellcheck = false;
    search.addEventListener("input", function () { render(search.value); });
    sr.appendChild(search);
    sheet.appendChild(sr);

    var bar = el("div", "lang-bar");
    resetBtn = el("button", "lang-reset", "↺ Revenir au français (original)");
    resetBtn.type = "button";
    resetBtn.addEventListener("click", function () { choose("fr"); });
    bar.appendChild(resetBtn);
    statusEl = el("p", "lang-status");
    statusEl.setAttribute("role", "status");
    statusEl.setAttribute("aria-live", "polite");
    bar.appendChild(statusEl);
    sheet.appendChild(bar);

    list = el("ul", "lang-list");
    sheet.appendChild(list);
    var note = el("p", "lang-note", LANGS.length + " langues disponibles · traduction automatique par Google Traduction");
    sheet.appendChild(note);

    document.body.appendChild(backdrop);
    document.body.appendChild(sheet);

    btn.addEventListener("click", function () { if (sheet.hidden) open(); else close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !sheet.hidden) close();
    });
    sheet.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = sheet.querySelectorAll('button, input, [href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  // Empêche Google de retraduire en boucle les éléments marqués notranslate (rien d'autre).
  function init() {
    buildUI();
    if (current !== "fr") loadGoogle();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
