(function () {
  "use strict";
  var $app = document.getElementById("app");
  var LS = window.localStorage;
  var lang = LS.getItem("mol-lang") || "id";
  var favs = JSON.parse(LS.getItem("mol-favs") || "[]");
  var planDone = JSON.parse(LS.getItem("mol-plan") || "[]");
  var theme = document.documentElement.dataset.theme;
  var timer = null, timeLeft = 300, planDay = 0, selfIdx = 0, pick = {};
  var IMG = "assets/img/"; var EMB = window.EMB || {};
  function src(n, ext) { return EMB[n] || IMG + n + (ext || ".jpg"); }

  function t() { return window.T[lang]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var I = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.4 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.4 0 5.6 3.4 4.4 6.7C19.5 15.4 12 20 12 20z"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    kids: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M7 9c-2 1-2.5 4-1 6M17 9c2 1 2.5 4 1 6M9 20c1-2 5-2 6 0"/></svg>',
    self: '<svg viewBox="0 0 24 24"><path d="M12 3c-3 0-5 2.5-5 6v3M12 3c3 0 5 2.5 5 6v3M10 12l2 2 2-2M10 15l2 2 2-2M10 18l2 2 2-2"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 5c3-1 6-1 8 1v14c-2-2-5-2-8-1zM20 5c-3-1-6-1-8 1v14c2-2 5-2 8-1z"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1.8 2 5.2 2 7 0M9 10h.01M15 10h.01"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/></svg>',
    sound: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3z"/></svg>',
    abc: '<svg viewBox="0 0 24 24"><path d="M4 18l4-12 4 12M5.5 14h5M14 6h4a2.5 2.5 0 0 1 0 5h-4zM14 11h4.5a2.5 2.5 0 0 1 0 5H14z"/></svg>'
  };
  var SOC = [
    ["tiktok", "TikTok", '<svg viewBox="0 0 24 24"><path class="f" d="M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3z"/></svg>'],
    ["youtube", "YouTube", '<svg viewBox="0 0 24 24"><rect class="f" x="2" y="5" width="20" height="14" rx="4"/><path class="w" d="M10 9v6l5-3z"/></svg>'],
    ["instagram", "Instagram", '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="f" cx="17.3" cy="6.7" r="1"/></svg>'],
    ["threads", "Threads", '<svg viewBox="0 0 24 24"><path d="M17 8.5C16 5.5 14 4 11.5 4 7.5 4 5 7 5 12s2.5 8 6.5 8c3 0 5.5-1.8 5.5-4.5 0-2.3-2-3.5-4.5-3.5S9 13 9 14.5 10.2 17 12 17c3 0 3.5-3 3.5-5"/></svg>'],
    ["facebook", "Facebook", '<svg viewBox="0 0 24 24"><path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.6 1.7-1.6H18V3a20 20 0 0 0-3-.2c-3 0-4.5 1.8-4.5 4.6v2.1H7.5V13h3v8"/></svg>'],
    ["pinterest", "Pinterest", '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M11 9.5c0-1.8 1.4-2.8 3-2.8 1.8 0 2.8 1.3 2.8 3 0 2.3-1.4 4-3.3 4-1 0-1.6-.6-1.6-.6L10.5 20"/></svg>'],
    ["x", "X", '<svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20"/></svg>'],
    ["lemon8", "Lemon8", '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><circle cx="12" cy="16" r="4.5"/></svg>']
  ];

  function save() { LS.setItem("mol-favs", JSON.stringify(favs)); }
  function isFav(id) { return favs.indexOf(id) > -1; }
  function favBtn(id) {
    return '<button class="fav ' + (isFav(id) ? "on" : "") + '" data-fav="' + id + '" aria-label="' + esc(t().save) + '">' + I.heart + "</button>";
  }
  function img(name, cls, alt) { return name ? '<img class="' + (cls || "") + '" src="' + src(name) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async">' : ""; }

  // ---------- layout ----------
  function header(inner, title) {
    var other = theme === "a" ? "b" : "a";
    var right = '<div class="hdr-r"><button class="pill" data-lang>' + (lang === "id" ? "ID · <i>RU</i>" : "<i>ID</i> · RU") + "</button>" +
      '<button class="pill ghost" data-variant="' + other + '" title="review">' + theme.toUpperCase() + " ⇄ " + other.toUpperCase() + "</button></div>";
    if (!inner) {
      return '<header class="hdr"><div class="brand"><img src="' + src("logo", ".png") + '" alt="Mama Olya &amp; Lera" class="logo"><span class="brand-t">Mama Olya <em>&amp;</em> Lera</span></div>' + right + "</header>";
    }
    var rr = location.hash.replace(/^#\/?/, ""); var up = rr.indexOf("tool/") === 0 ? "#/tools" : rr.indexOf("guide/") === 0 ? "#/guides" : "#/";
    return '<header class="hdr in"><a class="back" href="' + up + '">' + I.back + "<span>" + esc(t().back) + '</span></a><h1 class="hdr-t">' + esc(title) + "</h1>" + right + "</header>";
  }
  function nav(active) {
    var n = t().nav;
    function it(r, ic, label) { return '<a href="#/' + r + '" class="' + (active === r ? "on" : "") + '">' + ic + "<span>" + esc(label) + "</span></a>"; }
    return '<nav class="tabbar">' + it("", I.home, n.home) + it("fav", I.heart, n.fav) + it("contact", I.chat, n.contact) + "</nav>";
  }

  // ---------- screens ----------
  function home() {
    var x = t(), tl = x.tiles;
    var tiles = [
      ["kids", "kids-dutch", I.kids], ["self", "self-noz", I.self], ["guides", "guide-sendiri", I.book],
      ["tools", "", I.grid], ["tips", "tip-belahan", I.bulb], ["about", "olya-lera", I.smile]
    ];
    var day = new Date().getDate() % x.tipsOfDay.length;
    return '<section class="home">' +
      '<div class="greet"><p class="hello">' + esc(x.hello) + '</p><h2 class="hello-sub">' + esc(x.helloSub) + "</h2></div>" +
      '<a class="hero" href="#/about">' + img("olya-lera", "hero-img", "Olya & Lera") + '<div><b>' + esc(x.heroName) + "</b><span>" + esc(x.heroLine) + "</span></div>" + '<i class="hero-go">' + I.next + "</i></a>" +
      '<div class="tiles">' + tiles.map(function (a, i) {
        return '<a class="tile t' + i + '" href="#/' + a[0] + '">' + (a[1] ? '<span class="tile-ph">' + img(a[1], "", tl[a[0]][0]) + "</span>" : '<span class="tile-ph tools-ph"><i>' + I.clock + "</i><i>" + I.abc + "</i><i>" + I.globe + "</i><i>" + I.check + "</i></span>") +
          '<span class="tile-ic">' + a[2] + '</span><span class="tile-t"><b>' + esc(tl[a[0]][0]) + "</b><small>" + esc(tl[a[0]][1]) + "</small></span></a>";
      }).join("") + "</div>" +
      '<div class="tipday"><i>' + I.spark + "</i><div><b>" + esc(x.tipDay) + "</b><span>" + esc(x.tipsOfDay[day]) + "</span></div></div>" +
      "</section>";
  }

  function kids() {
    var k = t().kids;
    return '<section class="inner">' +
      '<p class="lead">' + esc(k.text) + "</p>" +
      '<div class="rail">' + k.items.map(function (it, i) {
        return '<article class="card">' + img(it[0], "card-img", it[1]) + favBtn("kids:" + i) + '<div class="card-b"><h3>' + esc(it[1]) + "</h3><p>" + esc(it[2]) + "</p></div></article>";
      }).join("") + "</div>" +
      '<div class="dots">' + k.items.map(function () { return "<i></i>"; }).join("") + "</div>" +
      '<div class="actions"><a class="btn primary" target="_blank" rel="noopener" href="' + LINKS.tiktok + '">' + I.play + esc(k.tiktok) + '</a><a class="btn" target="_blank" rel="noopener" href="' + LINKS.youtube + '">' + I.play + esc(k.youtube) + "</a></div>" +
      "</section>";
  }

  function self() {
    var s = t().self, r = s.rules[selfIdx];
    return '<section class="inner stepper">' +
      '<div class="step-media">' + img(r[0], "step-img", r[1]) + '<span class="step-n">' + (selfIdx + 1) + " / " + s.rules.length + "</span>" + favBtn("self:" + selfIdx) + "</div>" +
      '<div class="step-dots">' + s.rules.map(function (_, i) { return '<button data-step="' + i + '" class="' + (i === selfIdx ? "on" : "") + '" aria-label="' + (i + 1) + '"></button>'; }).join("") + "</div>" +
      '<h3 class="step-t">' + esc(r[1]) + '</h3><p class="step-p">' + esc(r[2]) + "</p>" +
      (selfIdx === s.rules.length - 1 ? '<p class="note">' + esc(s.foot) + "</p>" : "") +
      '<div class="actions"><button class="btn" data-step="' + Math.max(0, selfIdx - 1) + '"' + (selfIdx === 0 ? " disabled" : "") + ">" + I.back + esc(s.prev) + "</button>" +
      (selfIdx < s.rules.length - 1 ? '<button class="btn primary" data-step="' + (selfIdx + 1) + '">' + esc(s.next) + I.next + "</button>" : '<a class="btn primary" href="#/tool/plan">' + I.clock + esc(s.practice) + "</a>") + "</div>" +
      "</section>";
  }

  function guides() {
    var g = t().guides;
    var go = { mama: "#/guide/mama", pemula: "#/tool/plan", beda: "#/guide/beda", sendiri: "#/self" };
    var pic = { mama: "tip-sisir", pemula: "self-68", beda: "kids-two", sendiri: "guide-sendiri" };
    return '<section class="inner">' + '<p class="lead">' + esc(g.text) + "</p>" +
      '<div class="glist">' + g.items.map(function (it) {
        return '<a class="gitem" href="' + go[it[0]] + '">' + img(pic[it[0]], "g-img", it[2]) + '<div><span class="code">' + it[1] + "</span><b>" + esc(it[2]) + "</b><small>" + esc(it[3]) + "</small></div><i>" + I.next + "</i></a>";
      }).join("") + "</div></section>";
  }

  function guideMama() {
    var g = t().guides, it = g.items[0];
    return '<section class="inner">' + '<div class="big-media">' + img("tip-sisir", "", it[2]) + '<span class="code big">MAMA</span></div>' +
      "<h3 class=\"step-t\">" + esc(it[2]) + '</h3><p class="step-p">' + esc(it[3]) + "</p>" +
      '<div class="howbox"><b>' + esc(g.howTitle) + "</b><p>" + esc(g.how) + '</p><span class="soon">' + esc(g.soon) + "</span></div>" +
      '<div class="actions"><a class="btn primary" target="_blank" rel="noopener" href="' + LINKS.tiktok + '">' + I.play + "TikTok</a>" + favBtn("guide:mama") + "</div></section>";
  }

  function guideBeda() {
    var g = t().guides, it = g.items[2];
    return '<section class="inner">' + '<div class="duo"><figure>' + img("self-68", "", "Prancis") + '<figcaption>Prancis ↑</figcaption></figure><figure>' + img("kids-dutch", "", "Belanda") + '<figcaption>Belanda ↓</figcaption></figure></div>' +
      '<h3 class="step-t">' + esc(it[2]) + "</h3>" +
      '<div class="beda"><div><span class="arrow up">↑</span><p>' + esc(g.bedaRule1) + '</p></div><div><span class="arrow down">↓</span><p>' + esc(g.bedaRule2) + "</p></div></div>" +
      '<p class="note strong">' + esc(g.bedaMemo) + "</p>" +
      '<div class="actions"><a class="btn primary" target="_blank" rel="noopener" href="' + LINKS.tiktok + '">' + I.play + esc(t().kids.tiktok) + "</a>" + favBtn("guide:beda") + "</div></section>";
  }

  function tools() {
    var x = t().tools, it = x.items;
    var list = [["picker", I.spark], ["plan", I.clock], ["dict", I.abc], ["talk", I.globe]];
    return '<section class="inner">' + '<p class="lead">' + esc(x.text) + "</p>" +
      '<div class="tgrid">' + list.map(function (a, i) {
        var pv = { picker: t().picker.t.map(function (z) { return "<em>" + esc(z) + "</em>"; }).join(""), plan: '<em class="big">5:00</em>', dict: "<em>Prancis</em><em>Belanda</em><em>Boxer</em>", talk: "<em>Hi! \ud83d\udd0a</em><em>Your turn!</em>" }[a[0]];
        return '<a class="tool k' + i + '" href="#/tool/' + a[0] + '"><i>' + a[1] + '</i><span class="prev">' + pv + "</span><b>" + esc(it[a[0]][0]) + "</b><small>" + esc(it[a[0]][1]) + "</small></a>";
      }).join("") + "</div></section>";
  }

  function picker() {
    var p = t().picker;
    if (pick.t == null) {
      return '<section class="inner q"><div class="trio">' + img("kids-dutch") + img("kids-cornrow") + img("kids-terbalik") + '</div><p class="chip">1 / 2</p><h3 class="step-t">' + esc(p.q1) + '</h3><div class="opts">' + p.t.map(function (o, i) { return '<button class="opt" data-pt="' + i + '">' + I.clock + esc(o) + "</button>"; }).join("") + "</div></section>";
    }
    if (pick.o == null) {
      return '<section class="inner q"><div class="trio">' + img("kids-two") + img("kids-top") + img("kids-n64") + '</div><p class="chip">2 / 2 · ' + esc(p.t[pick.t]) + '</p><h3 class="step-t">' + esc(p.q2) + '</h3><div class="opts">' + p.o.map(function (o, i) { return '<button class="opt" data-po="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div></section>";
    }
    var key = pick.o === 1 ? "bun" : pick.t === 0 ? "quick" : pick.o === 2 ? "event" : pick.o === 3 ? "play" : "dutch";
    var ph = { quick: "", bun: "", dutch: "kids-dutch", event: "kids-terbalik", play: "kids-cornrow" }[key];
    var r = p.res[key];
    return '<section class="inner"><p class="chip">' + esc(p.t[pick.t]) + " · " + esc(p.o[pick.o]) + '</p><div class="big-media">' + (ph ? img(ph, "", r[0]) : '<div class="card-art art43">' + (key === "bun" ? I.smile : I.spark) + "</div>") + '<span class="code big">' + esc(p.result) + "</span></div>" +
      '<h3 class="step-t">' + esc(r[0]) + '</h3><p class="step-p">' + esc(r[1]) + "</p>" +
      '<div class="actions"><button class="btn" data-pagain>' + esc(p.again) + '</button><a class="btn primary" target="_blank" rel="noopener" href="' + LINKS.tiktok + '">' + I.play + "TikTok</a></div></section>";
  }

  function fmt(s) { var m = Math.floor(s / 60), x = s % 60; return m + ":" + (x < 10 ? "0" : "") + x; }
  function plan() {
    var p = t().plan;
    var R = 54, C = 2 * Math.PI * R, off = C * (1 - timeLeft / 300);
    return '<section class="inner plan"><p class="lead">' + esc(p.sub) + "</p>" +
      '<div class="days">' + p.days.map(function (d, i) { return '<button data-day="' + i + '" class="' + (i === planDay ? "on " : "") + (planDone.indexOf(i) > -1 ? "done" : "") + '">' + esc(d) + (planDone.indexOf(i) > -1 ? I.check : "") + "</button>"; }).join("") + "</div>" +
      '<p class="task">' + esc(p.tasks[planDay]) + "</p>" +
      (planDay < 5 ? '<div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="' + R + '" class="bg"/><circle cx="60" cy="60" r="' + R + '" class="fg" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg><b id="tleft">' + fmt(timeLeft) + "</b></div>" +
        '<div class="actions"><button class="btn primary" data-timer>' + (timer ? esc(p.pause) : I.play + esc(p.start)) + '</button><button class="btn" data-treset>' + esc(p.reset) + '</button><button class="btn" data-pdone>' + I.check + "</button></div>" : '<div class="big-media">' + img("kids-two", "", "") + "</div>") +
      "</section>";
  }

  function dict() {
    var d = t().dict;
    return '<section class="inner"><div class="dlist">' + d.map(function (it, i) { return '<div class="ditem"><span class="dn">' + (i + 1) + "</span><div><b>" + esc(it[0]) + "</b><small>" + esc(it[1]) + "</small></div></div>"; }).join("") + '</div><p class="note">' + esc(t().dictNote) + "</p></section>";
  }

  function talk() {
    var k = t().talk;
    return '<section class="inner"><p class="lead">' + esc(k.note) + "</p>" + k.groups.map(function (g) {
      return '<h4 class="gh">' + esc(g[0]) + "</h4>" + g[1].map(function (p) { return '<div class="phrase"><div><b>' + esc(p[1]) + "</b><small>" + esc(p[0]) + '</small></div><button class="say" data-say="' + esc(p[1]) + '" aria-label="play">' + I.sound + "</button></div>"; }).join("");
    }).join("") + "</section>";
  }

  function tips() {
    var x = t().tips;
    return '<section class="inner"><div class="rail">' + x.items.map(function (it, i) {
      return '<article class="card tipc ' + (it[0] ? "" : "txt") + '">' + (it[0] ? img(it[0], "card-img", it[1]) : '<div class="card-art">' + (i === 3 ? I.spark : I.smile) + "</div>") + favBtn("tips:" + i) + '<div class="card-b"><h3>' + esc(it[1]) + "</h3><p>" + esc(it[2]) + "</p></div></article>";
    }).join("") + '</div><div class="dots">' + x.items.map(function () { return "<i></i>"; }).join("") + "</div>" +
      '<div class="actions"><a class="btn primary" target="_blank" rel="noopener" href="' + LINKS.tiktok + '">' + I.play + esc(t().kids.tiktok) + '</a><a class="btn" href="#/guides">' + I.book + esc(t().tiles.guides[0]) + "</a></div></section>";
  }

  function about() {
    var a = t().about;
    return '<section class="inner about"><div class="big-media round">' + img("olya-lera", "", "Olya & Lera") + "</div>" +
      '<h3 class="step-t">Olya &amp; Lera</h3><p class="step-p">' + esc(a.text) + "</p>" +
      '<div class="vals">' + a.values.map(function (v) { return "<span>" + esc(v) + "</span>"; }).join("") + "</div>" +
      '<div class="actions"><a class="btn primary" href="#/contact">' + I.chat + esc(a.cta) + "</a></div></section>";
  }

  function favScreen() {
    var x = t(), out = [];
    favs.forEach(function (id) {
      var p = id.split(":"), it;
      if (p[0] === "kids" && (it = x.kids.items[+p[1]])) out.push([it[0], it[1], "#/kids"]);
      if (p[0] === "self" && (it = x.self.rules[+p[1]])) out.push([it[0], it[1], "#/self"]);
      if (p[0] === "tips" && (it = x.tips.items[+p[1]])) out.push([it[0], it[1], "#/tips"]);
      if (p[0] === "guide") out.push([p[1] === "mama" ? "tip-sisir" : "kids-dutch", p[1].toUpperCase(), "#/guide/" + p[1]]);
    });
    if (!out.length) return '<section class="inner center"><div class="empty-art">' + I.heart + '</div><p class="lead">' + esc(x.fav.empty) + "</p></section>";
    return '<section class="inner"><div class="glist">' + out.map(function (o) { return '<a class="gitem" href="' + o[2] + '">' + img(o[0], "g-img", o[1]) + "<div><b>" + esc(o[1]) + "</b></div><i>" + I.next + "</i></a>"; }).join("") + "</div></section>";
  }

  function contact() {
    var c = t().contact;
    return '<section class="inner contact"><div class="me">' + img("olya-lera", "me-img", "Olya & Lera") + "<div><b>Mama Olya &amp; Lera</b><small>" + esc(c.text) + "</small></div></div>" +
      '<div class="clist"><span class="citem disabled"><i class="wa">' + I.wa + "</i><b>" + esc(c.wa) + '</b><em>' + esc(c.waSoon) + '</em></span><a class="citem" href="' + LINKS.mail + '"><i>' + I.mail + "</i><b>" + esc(c.mail) + "</b><em>hello@mamaolyalera.com</em></a></div>" +
      '<h4 class="gh">' + esc(c.socials) + '</h4><div class="soc">' + SOC.map(function (s) { return '<a target="_blank" rel="noopener" class="s-' + s[0] + '" href="' + LINKS[s[0]] + '">' + s[2] + "<span>" + s[1] + "</span></a>"; }).join("") + "</div></section>";
  }

  var ROUTES = {
    "": [home, null], kids: [kids, "kids"], self: [self, "self"], guides: [guides, "guides"], tools: [tools, "tools"], tips: [tips, "tips"], about: [about, "about"],
    fav: [favScreen, "fav"], contact: [contact, "contact"],
    "guide/mama": [guideMama, "guides"], "guide/beda": [guideBeda, "guides"],
    "tool/picker": [picker, "picker"], "tool/plan": [plan, "plan"], "tool/dict": [dict, "dict"], "tool/talk": [talk, "talk"]
  };
  function titleFor(k) {
    var x = t();
    return { kids: x.kids.title, self: x.self.title, guides: x.guides.title, tools: x.tools.title, tips: x.tips.title, about: x.about.title, fav: x.fav.title, contact: x.contact.title,
      picker: x.tools.items.picker[0], plan: x.tools.items.plan[0], dict: x.tools.items.dict[0], talk: x.tools.items.talk[0] }[k] || "";
  }

  var lastRoute = null;
  function render() {
    var r = location.hash.replace(/^#\/?/, "");
    var R = ROUTES[r] || ROUTES[""];
    if (r !== "tool/plan" && timer) { clearInterval(timer); timer = null; }
    if (r === "tool/picker" && lastRoute !== r) pick = {};
    if (r === "self" && lastRoute !== r && lastRoute !== null) selfIdx = 0;
    var tab = r === "fav" ? "fav" : r === "contact" ? "contact" : r === "" ? "" : null;
    var dir = lastRoute === null ? "" : (r === "" ? "pop" : "push");
    $app.className = "app r-" + (r.replace("/", "-") || "home");
    $app.innerHTML = header(r !== "", r === "" ? "" : titleFor(R[1])) +
      '<main class="screen ' + dir + '">' + R[0]() + "</main>" + nav(tab);
    document.documentElement.lang = lang;
    if (lastRoute !== r) { var m = $app.querySelector(".screen"); if (m) m.scrollTop = 0; }
    lastRoute = r;
    bindRail();
  }

  function bindRail() {
    var rail = $app.querySelector(".rail"), dots = $app.querySelectorAll(".dots i");
    if (!rail || !dots.length) return;
    function upd() {
      var w = rail.firstElementChild ? rail.firstElementChild.getBoundingClientRect().width + 12 : 1;
      var i = Math.round(rail.scrollLeft / w);
      dots.forEach(function (d, j) { d.className = j === i ? "on" : ""; });
    }
    rail.addEventListener("scroll", upd, { passive: true }); upd();
  }

  $app.addEventListener("click", function (e) {
    var b = e.target.closest("button, a"); if (!b) return;
    if (b.hasAttribute("data-lang")) { lang = lang === "id" ? "ru" : "id"; LS.setItem("mol-lang", lang); render(); return; }
    if (b.dataset.variant) { theme = b.dataset.variant; LS.setItem("mol-v", theme); document.documentElement.dataset.theme = theme; var mt = document.querySelector("meta[name=theme-color]"); if (mt) mt.content = theme === "b" ? "#FFE3F1" : "#FBF5F2"; try { var u = new URL(location.href); u.searchParams.set("v", theme); history.replaceState(null, "", u.toString()); } catch (er) {} lastRoute = null; render(); return; }
    if (b.dataset.fav) { var id = b.dataset.fav; if (isFav(id)) favs.splice(favs.indexOf(id), 1); else favs.push(id); save(); b.classList.toggle("on"); b.classList.add("pop"); if (location.hash === "#/fav") render(); return; }
    if (b.dataset.step != null) { selfIdx = +b.dataset.step; render(); return; }
    if (b.dataset.pt != null) { pick.t = +b.dataset.pt; render(); return; }
    if (b.dataset.po != null) { pick.o = +b.dataset.po; render(); return; }
    if (b.hasAttribute("data-pagain")) { pick = {}; render(); return; }
    if (b.dataset.day != null) { planDay = +b.dataset.day; render(); return; }
    if (b.hasAttribute("data-timer")) {
      if (timer) { clearInterval(timer); timer = null; } else {
        if (timeLeft <= 0) timeLeft = 300;
        timer = setInterval(function () { timeLeft--; if (timeLeft <= 0) { clearInterval(timer); timer = null; timeLeft = 0; if (navigator.vibrate) navigator.vibrate(300); render(); return; } var el = document.getElementById("tleft"); if (el) { el.textContent = fmt(timeLeft); var fg = $app.querySelector(".ring .fg"); var C = 2 * Math.PI * 54; fg.setAttribute("stroke-dashoffset", (C * (1 - timeLeft / 300)).toFixed(1)); } }, 1000);
      }
      render(); return;
    }
    if (b.hasAttribute("data-treset")) { if (timer) clearInterval(timer); timer = null; timeLeft = 300; render(); return; }
    if (b.hasAttribute("data-pdone")) { if (planDone.indexOf(planDay) < 0) planDone.push(planDay); LS.setItem("mol-plan", JSON.stringify(planDone)); if (planDay < 5) planDay++; timeLeft = 300; if (timer) clearInterval(timer); timer = null; render(); return; }
    if (b.dataset.say) { try { var u2 = new SpeechSynthesisUtterance(b.dataset.say); u2.lang = "en-US"; u2.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u2); b.classList.add("pop"); setTimeout(function () { b.classList.remove("pop"); }, 600); } catch (err) {} return; }
  });
  window.addEventListener("hashchange", function () { if (location.hash.indexOf("#/self") === 0) {} render(); });
  render();
})();
