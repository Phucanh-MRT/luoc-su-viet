/* NẾP VIỆT — giao diện. Dữ liệu nằm ở data/timeline.js và data/garments.js. */
(function () {
  "use strict";
  var NV = window.NV, app = document.getElementById("app");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];

  /* ================= tiện ích dữ liệu ================= */
  function chapter(id) { return NV.chapters.find(function (c) { return c.id === id; }); }
  function garment(id) { return NV.garments.find(function (g) { return g.id === id; }); }
  function region(id) { return NV.regions.find(function (r) { return r.id === id; }); }
  function entryOf(g) { var c = chapter(g.chapter); return c && c.entries.find(function (e) { return e.id === g.entry; }); }
  /* xếp bộ sưu tập theo thời gian: chương → mốc trong chương → tầng lớp → nam/nữ */
  (function sortGarments() {
    var cls = Object.keys(NV.classes || {}), kinds = Object.keys(NV.kinds);
    function key(g) {
      var ci = NV.chapters.findIndex(function (c) { return c.id === g.chapter; }), c = NV.chapters[ci];
      var ei = c ? c.entries.findIndex(function (e) { return e.id === g.entry; }) : 0;
      return [ci, ei, cls.indexOf(g["class"]), kinds.indexOf(g.kind)];
    }
    var orig = NV.garments.slice();
    NV.garments.sort(function (a, b) { var x = key(a), y = key(b); for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return orig.indexOf(a) - orig.indexOf(b); });
  })();
  function classLabel(g) { return (NV.classes || {})[g["class"]] || ""; }
  function garmentsOf(chId, entryId) {
    return NV.garments.filter(function (g) { return (!chId || g.chapter === chId) && (!entryId || g.entry === entryId); });
  }
  function views(g) { return Object.keys(g.views || {}); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var IMG_V = "35";   /* tăng số này mỗi khi thay ảnh trong assets */
  function img(u) { return u && u.indexOf("assets/") === 0 ? u + "?v=" + IMG_V : u; }
  function yr(y) { return y < 0 ? (-y) + " TCN" : String(y); }
  function cent(n) { return n < 0 ? ROMAN[-n] + " TCN" : ROMAN[n]; }
  function fmtDate(d) {
    if (!d) return "";
    if (d.text) return d.text;
    if (d.century) return "thế kỷ " + (d.century[0] === d.century[1] ? cent(d.century[0]) : cent(d.century[0]) + " – " + cent(d.century[1]));
    var pre = d.approx ? "khoảng " : "";
    if (d.at != null) return pre + "năm " + yr(d.at);
    if (d.from < 0 && d.to < 0) return pre + (-d.from) + " – " + (-d.to) + " TCN";
    return pre + yr(d.from) + " – " + yr(d.to);
  }
  function barOf(e) {
    if (e.bar) return e.bar;
    var d = e.date || {};
    if (d.at != null) return [d.at, d.at];
    if (d.from != null) return [d.from, d.to];
    return null;
  }

  /* ================= ảnh và vùng phóng ================= */
  function mediaHTML(g, view, eager) {
    var v = g.views[view] || {};
    var inner = v.src
      ? '<img src="' + esc(img(v.src)) + '" alt="' + esc(g.title + ", " + g.subtitle + ", " + (NV.viewNames[view] || "")) + '"' + (eager ? "" : ' loading="lazy"') + ">"
      : NV.placeholder(g, view);
    return '<div class="media" style="aspect-ratio:' + g.ratio[0] + "/" + g.ratio[1] + '">' + inner + "</div>";
  }
  function cropHTML(g, d) {
    if (d.src) return '<div class="crop crop-own"><img src="' + esc(img(d.src)) + '" alt="' + esc(d.name) + '"></div>';
    var r = d.region, W = g.ratio[0], H = g.ratio[1];
    return '<div class="crop" style="aspect-ratio:' + (r[2] * W) + "/" + (r[3] * H) + '"><div class="crop-in" style="width:' + (10000 / r[2]) +
      "%;left:" + (-r[0] / r[2] * 100) + "%;top:" + (-r[1] / r[3] * 100) + '%">' + mediaHTML(g, d.view, true) + "</div></div>";
  }

  /* ================= định tuyến ================= */
  function parse() {
    var h = location.hash.replace(/^#\/?/, ""), q = {}, i = h.indexOf("?");
    if (i > -1) { h.slice(i + 1).split("&").forEach(function (kv) { var p = kv.split("="); if (p[0]) q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ""); }); h = h.slice(0, i); }
    return { parts: h.split("/").filter(Boolean), q: q };
  }
  function href(path, q) {
    var s = Object.keys(q || {}).filter(function (k) { return q[k]; }).map(function (k) { return k + "=" + encodeURIComponent(q[k]); }).join("&");
    return "#/" + path + (s ? "?" + s : "");
  }
  var scrollMem = {}, keySeq = (history.state && history.state.k) || 0;
  if (!history.state) history.replaceState({ k: keySeq }, "");
  try { history.scrollRestoration = "manual"; } catch (e) {}

  function go(hash, opts) {
    opts = opts || {};
    if (opts.replace) { history.replaceState(history.state, "", hash); return; }
    scrollMem[history.state.k] = window.scrollY;
    var stay = parse().parts[0] === "bo-suu-tap" && hash.indexOf("#/bo-suu-tap") === 0; /* đổi bộ lọc: giữ nguyên chỗ đang đứng */
    var run = function () { history.pushState({ k: ++keySeq }, "", hash); render(); if (!stay) window.scrollTo(0, 0); };
    if (opts.morph && document.startViewTransition && !reduce.matches) {
      opts.morph.style.viewTransitionName = "garment";
      document.startViewTransition(run);
    } else run();
  }
  window.addEventListener("popstate", function () {
    if (!history.state) history.replaceState({ k: ++keySeq }, "");
    var y = scrollMem[history.state.k] || 0, back = lastGarment;
    render();
    window.scrollTo(0, y);
    if (back) { var card = app.querySelector('[data-g="' + back + '"]'); if (card) card.focus({ preventScroll: true }); }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#/"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (a.hasAttribute("data-back") && cameFromApp) { history.back(); return; }
    var morph = a.hasAttribute("data-morph") ? a.querySelector(".media") : null;
    go(a.getAttribute("href"), { morph: morph });
  });

  var lastGarment = null, cameFromApp = false, firstRender = true;
  function render() {
    var r = parse(), p = r.parts;
    closeDetail(true);
    if (p[0] === "dong-thoi-gian") homeTimeline(p[1], p[2]);
    else if (p[0] === "bo-suu-tap") viewGallery(r.q);
    else if (p[0] === "bo" && garment(p[1])) viewGarment(garment(p[1]), r.q);
    else if (p[0] === "doi-chieu") viewCompare(r.q);
    else viewHome();
    document.querySelectorAll(".top a[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === (p[0] === "bo" || p[0] === "doi-chieu" ? "bo-suu-tap" : p[0]);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (!firstRender) { cameFromApp = true; var h = app.querySelector("h1"); if (h) { h.setAttribute("tabindex", "-1"); } }
    firstRender = false;
  }

  /* đường dẫn cũ #/dong-thoi-gian/<chương>/<mốc>: mở trang chủ, cuộn tới dòng thời gian và mở đúng mốc */
  function homeTimeline(chId, entryId) {
    viewHome();
    if (chId) igOpen(chId, entryId || null, false);
    setTimeout(function () {
      var t = (entryId && app.querySelector('.ig-row[data-ch="' + chId + '"] .ig-stop[data-entry="' + entryId + '"]')) ||
        (chId && document.getElementById("igc-" + chId)) || app.querySelector(".ig-home");
      if (t) t.scrollIntoView({ block: entryId ? "center" : "start" });
    }, 0);
  }

  /* ================= TRANG CHỦ ================= */
  function viewHome() {
    document.title = "Lược Sử Việt · 4000 năm xiêm y";
    var hg = garment(NV.home.hero.garment), hd = hg.details.find(function (d) { return d.id === NV.home.hero.detail; });
    var first = views(hg)[0], slides = NV.home.slides || [];
    app.innerHTML =
      '<section class="hero" style="--tint:' + hg.tint + '">' +
        '<div class="hero-text"><h1>4000 năm xiêm y</h1>' +
          '<p class="scope">Từ tiền sử đến năm 1975</p>' +
          '<a class="btn" href="#/bo-suu-tap">Khám phá bộ sưu tập</a></div>' +
        (slides.length ? slidesHTML(slides) :
        '<div class="hero-show">' +
          '<a class="hero-frame" href="' + href("bo/" + hg.id) + '" data-morph aria-label="' + esc(hg.title + ", " + hg.subtitle) + '">' + mediaHTML(hg, first, true) + "</a>" +
          '<div class="hero-side">' +
            (hd ? '<a class="closeup" href="' + href("bo/" + hg.id, { ct: hd.id }) + '">' + cropHTML(hg, hd) + "<span>" + esc(NV.home.hero.label) + "</span></a>" : "") +
            '<p class="hero-cap"><b>' + esc(hg.title) + "</b> " + esc(hg.subtitle) + "</p>" +
          "</div>" +
        "</div>") +
      "</section>" +

      '<section class="ig ig-home" aria-labelledby="ig-home-h">' +
        '<header class="ig-head"><h2 id="ig-home-h">Theo dòng thời gian</h2>' + igStats() + "</header>" +
        igBodyHTML() +
        '<div class="ig-more"><a href="#/" data-top>Thu gọn các mốc</a><a href="#/bo-suu-tap">Sang bộ sưu tập</a></div>' +
      "</section>";
    if (slides.length) initSlides(slides.length);
    igBind(true);
  }

  /* ---------- slide ảnh trang chủ ---------- */
  var slideTimer = null;
  function slidesHTML(s) {
    return '<div class="slides" role="region" aria-roledescription="trình chiếu" aria-label="Ảnh trưng bày các thời kỳ">' +
      '<div class="slide-stage">' + s.map(function (x, i) {
        var c = chapter(x.chapter);
        return '<a class="slide' + (i === 0 ? " on" : "") + '" href="' + href("bo-suu-tap", { chuong: x.chapter }) + '" aria-hidden="' + (i ? "true" : "false") + '"' + (i ? ' tabindex="-1"' : "") +
          ' aria-label="' + esc(x.era + (c ? ", xem chương " + c.roman : "")) + '">' +
          (x.video ? '<video class="slide-vid" src="' + esc(img(x.video)) + '" poster="' + esc(img(x.src)) + '" muted playsinline preload="' + (i ? "none" : "auto") + '" aria-label="' + esc(x.alt || x.era) + '"></video>'
                   : '<img src="' + esc(img(x.src)) + '" alt="' + esc(x.alt || x.era) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ">") +
          '<span class="slide-cap"><span class="roman">' + (c ? c.roman : "") + "</span>" + esc(x.era) + "</span></a>";
      }).join("") +
      (s.some(function (x) { return x.video; }) ? '<div class="vid-ctl" hidden><button type="button" class="vc-snd" aria-pressed="false" aria-label="Bật tiếng"></button>' +
        '<input type="range" class="vc-seek" min="0" max="1000" step="1" value="0" aria-label="Tua video"><span class="vc-t">0:00 / 0:00</span></div>' : "") +
      "</div>" +
      '<div class="slide-bar">' +
        '<button type="button" class="slide-nav" data-step="-1" aria-label="Ảnh trước">←</button>' +
        '<div class="slide-dots">' + s.map(function (x, i) {
          return '<button type="button" class="dot-btn" data-go="' + i + '" aria-label="Ảnh ' + (i + 1) + ": " + esc(x.era) + '"' + (i === 0 ? ' aria-current="true"' : "") + "><span></span></button>";
        }).join("") + "</div>" +
        '<button type="button" class="slide-nav" data-step="1" aria-label="Ảnh sau">→</button>' +
        '<span class="slide-n" aria-live="polite">1 / ' + s.length + "</span>" +
        '<button type="button" class="slide-play" aria-label="Tạm dừng trình chiếu">Dừng</button>' +
      "</div></div>";
  }
  function initSlides(n) {
    var root = app.querySelector(".slides"); if (!root) return;
    var items = root.querySelectorAll(".slide"), dots = root.querySelectorAll(".dot-btn"), playBtn = root.querySelector(".slide-play");
    var cur = 0, playing = !reduce.matches, hover = false, snd = root.querySelector(".vc-snd"), vctl = root.querySelector(".vid-ctl"),
        seek = root.querySelector(".vc-seek"), vt = root.querySelector(".vc-t"), cnt = root.querySelector(".slide-n");
    function mmss(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + ("0" + t % 60).slice(-2); }
    function upd() { var v = vidOf(cur); if (!v || !seek) return; var d = v.duration || 0; if (!seeking) seek.value = d ? Math.round(v.currentTime / d * 1000) : 0; vt.textContent = mmss(v.currentTime) + " / " + mmss(d); seek.style.setProperty("--p", (seek.value / 10) + "%"); }
    var seeking = false;
    if (seek) {
      seek.addEventListener("input", function () { var v = vidOf(cur); seeking = true; if (v && v.duration) { v.currentTime = seek.value / 1000 * v.duration; } seek.style.setProperty("--p", (seek.value / 10) + "%"); });
      seek.addEventListener("change", function () { seeking = false; upd(); });
    }
    /* slide video: phát khi đang hiện, chạy hết video mới sang slide sau; rời slide thì dừng */
    function vidOf(k) { return items[k] && items[k].querySelector("video"); }
    function syncVid() {
      items.forEach(function (el, k) { var v = vidOf(k); if (v && k !== cur) { v.pause(); try { v.currentTime = 0; } catch (e) {} } });
      var v = vidOf(cur);
      if (vctl) vctl.hidden = !v;
      if (cnt) cnt.textContent = (cur + 1) + " / " + n;
      upd();
      if (v) { v.preload = "auto"; if (playing && document.contains(root)) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); }
    }
    function show(i) {
      cur = (i + n) % n;
      items.forEach(function (el, k) { var on = k === cur; el.classList.toggle("on", on); el.setAttribute("aria-hidden", on ? "false" : "true"); el.tabIndex = on ? 0 : -1; });
      dots.forEach(function (d, k) { if (k === cur) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
      syncVid();
    }
    function tick() { clearTimeout(slideTimer); if (playing && !hover && !vidOf(cur) && document.contains(root)) slideTimer = setTimeout(function () { show(cur + 1); tick(); }, 5200); }
    items.forEach(function (el, k) { var v = vidOf(k); if (v) { v.addEventListener("timeupdate", function () { if (k === cur) upd(); }); v.addEventListener("loadedmetadata", function () { if (k === cur) upd(); }); } });
    items.forEach(function (el, k) { var v = vidOf(k); if (v) v.addEventListener("ended", function () { if (k === cur && playing) { show(cur + 1); tick(); } else { v.currentTime = 0; } }); });
    if (snd) snd.addEventListener("click", function () {
      var on = snd.getAttribute("aria-pressed") !== "true";
      items.forEach(function (el, k) { var v = vidOf(k); if (v) v.muted = !on; });
      snd.setAttribute("aria-pressed", String(on)); snd.setAttribute("aria-label", on ? "Tắt tiếng" : "Bật tiếng");
    });
    function setPlay(p) { playing = p; playBtn.textContent = p ? "Dừng" : "Chạy"; playBtn.setAttribute("aria-label", p ? "Tạm dừng trình chiếu" : "Chạy trình chiếu"); root.classList.toggle("paused", !p); syncVid(); tick(); }
    root.querySelectorAll("[data-step]").forEach(function (b) { b.addEventListener("click", function () { show(cur + (+b.dataset.step)); tick(); }); });
    dots.forEach(function (d) { d.addEventListener("click", function () { show(+d.dataset.go); tick(); }); });
    playBtn.addEventListener("click", function () { setPlay(!playing); });
    root.addEventListener("mouseenter", function () { hover = true; clearTimeout(slideTimer); });
    root.addEventListener("mouseleave", function () { hover = false; tick(); });
    root.addEventListener("focusin", function () { hover = true; clearTimeout(slideTimer); });
    root.addEventListener("focusout", function () { hover = false; tick(); });
    root.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { show(cur + 1); tick(); } if (e.key === "ArrowLeft") { show(cur - 1); tick(); } });
    var x0 = null;
    root.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(cur + (dx < 0 ? 1 : -1)); tick(); } x0 = null; });
    setPlay(playing);
  }

  /* ================= DÒNG THỜI GIAN (infographic) =================
     Sợi chỉ đỏ uốn khúc qua 8 hàng, mỗi hàng một chương; mỗi mốc là một nút trên sợi chỉ.
     Bấm mốc: mở bảng chi tiết ngay dưới hàng. Địa chỉ: #/dong-thoi-gian/<chương>/<mốc>. */
  function rng(a, b, approx) {
    var t = a === b ? yr(a) : (a < 0 && b < 0 ? (-a) + "–" + (-b) + " TCN" : yr(a) + "–" + yr(b));
    return (approx ? "~" : "") + t;
  }
  function shortDate(e) {
    var d = e.date || {}, b = e.bar;
    if (d.from != null) return rng(d.from, d.to, d.approx);
    if (d.at != null) return yr(d.at);
    if (d.century) return "TK " + (d.century[0] === d.century[1] ? cent(d.century[0]) : cent(d.century[0]) + "–" + cent(d.century[1]));
    if (b) return rng(b[0], b[1], true);
    return "Chưa rõ";
  }
  function entryStart(e) { var b = barOf(e); return b ? b[0] : null; }
  function overlaps(c) {
    var bs = c.entries.map(barOf).filter(Boolean);
    for (var i = 0; i < bs.length; i++) for (var j = i + 1; j < bs.length; j++) if (bs[i][0] < bs[j][1] && bs[j][0] < bs[i][1]) return true;
    return false;
  }
  function thumbs(gs) {
    return gs.slice(0, 3).map(function (g) {
      var v = g.views[views(g)[0]];
      return v && v.src ? '<img src="' + esc(img(v.src)) + '" alt="" loading="lazy">' : "";
    }).join("");
  }
  var igHome = false;   /* true khi infographic đang nằm trên trang chủ: không đổi địa chỉ khi mở mốc */
  function igStats() {
    var total = NV.garments.filter(function (g) { return g.views.truoc && g.views.truoc.src; }).length;
    var marks = NV.chapters.reduce(function (n, c) { return n + c.entries.length; }, 0);
    return '<p class="ig-stats"><b>' + NV.chapters.length + '</b> chương <b>' + marks + '</b> mốc <b>' + total + '</b> bộ trang phục và hiện vật</p>' +
      '<p class="legend"><span class="dot on"></span> có ảnh trong bộ sưu tập <span class="dot"></span> mới có tên trong mục lục <span class="pt-turn"></span> mốc chuyển chương <span class="pt-flag"></span> cờ viền nét đứt là hình vẽ đời nay, chỉ để minh hoạ</p>';
  }
  function igBodyHTML() {
    return '<nav class="ig-ribbon" aria-label="Các chương">' + NV.chapters.map(function (c) {
        return '<a href="' + href("dong-thoi-gian/" + c.id) + '" data-jump="' + c.id + '"><span class="roman">' + c.roman + "</span><b>" + esc(c.short || c.title) + "</b><small>" + esc(c.rangeLabel) + "</small></a>";
      }).join("") + ((NV.territory || []).length ? '<button type="button" class="ig-rb-terr" data-terr-jump><span class="roman">◈</span><b>Lãnh thổ</b><small>' + NV.territory.length + " bản đồ mốc</small></button>" : "") + "</nav>" +
      '<div class="ig-path">' + NV.chapters.map(igRowHTML).join("") + "</div>" + terrHTML();
  }
  /* đo vị trí sợi chỉ từng hàng để đường cong nối đúng sang hàng sau (máy tính, máy tính bảng) */
  function igLink() {
    var rows = app.querySelectorAll(".ig-row"); if (!rows.length) return;
    var ig = app.querySelector(".ig"), ly = parseFloat(getComputedStyle(ig).getPropertyValue("--ly")) || 112;
    var pos = [].map.call(rows, function (r) {
      var t = r.querySelector(".ig-track"), rb = r.getBoundingClientRect();
      return { top: rb.top, y: t.getBoundingClientRect().top - rb.top + ly };
    });
    [].forEach.call(rows, function (r, i) {
      r.style.setProperty("--line-y", pos[i].y + "px");
      var t = r.querySelector(".ig-track"), line = r.querySelector(".ig-line");
      r.querySelectorAll(".ig-arrow").forEach(function (a) { a.style.top = (t.offsetTop + ly) + "px"; });
      igEdges(t);
      if (pos[i + 1]) r.style.setProperty("--link-h", (pos[i + 1].top + pos[i + 1].y) - (pos[i].top + pos[i].y) + "px");
    });
  }
  /* mũi tên hai đầu và viền mờ cho dải mốc cuộn ngang (thay thanh cuộn) */
  function igEdges(t) {
    var line = t.parentNode, max = t.scrollWidth - t.clientWidth, x = Math.abs(t.scrollLeft);
    var rev = getComputedStyle(t).flexDirection === "row-reverse";
    var atStart = x <= 2, atEnd = x >= max - 2, can = max > 4;
    /* với hàng chạy ngược, vị trí 0 là mép phải */
    var leftMore = can && (rev ? !atEnd : !atStart), rightMore = can && (rev ? !atStart : !atEnd);
    t.classList.toggle("fade-l", leftMore); t.classList.toggle("fade-r", rightMore);
    var p = line.querySelector(".ig-arrow.prev"), n = line.querySelector(".ig-arrow.next");
    if (p) p.hidden = !leftMore; if (n) n.hidden = !rightMore;
  }
  function igScrollers() {
    app.querySelectorAll(".ig-track").forEach(function (t) {
      var line = t.parentNode;
      if (!line.querySelector(".ig-arrow")) {
        line.insertAdjacentHTML("beforeend", '<button type="button" class="ig-arrow prev" aria-label="Xem các mốc phía trái" hidden>←</button><button type="button" class="ig-arrow next" aria-label="Xem các mốc phía phải" hidden>→</button>');
        line.querySelector(".ig-arrow.prev").addEventListener("click", function () { t.scrollBy({ left: -t.clientWidth * 0.8, behavior: reduce.matches ? "auto" : "smooth" }); });
        line.querySelector(".ig-arrow.next").addEventListener("click", function () { t.scrollBy({ left: t.clientWidth * 0.8, behavior: reduce.matches ? "auto" : "smooth" }); });
      }
      t.addEventListener("scroll", function () { igEdges(t); }, { passive: true });
      /* kéo bằng chuột */
      var sx = 0, sl = 0, down = false, moved = false;
      t.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; });
      t.addEventListener("pointermove", function (e) {
        if (!down) return; var dx = e.clientX - sx;
        if (!moved && Math.abs(dx) > 5) { moved = true; t.classList.add("dragging"); t.setPointerCapture(e.pointerId); }
        if (moved) t.scrollLeft = sl - dx;
      });
      function end() { down = false; setTimeout(function () { t.classList.remove("dragging"); }, 0); }
      t.addEventListener("pointerup", end); t.addEventListener("pointercancel", end);
      t.addEventListener("click", function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    });
  }
  var igLinkTimer = null;
  function igLinkSoon() { clearTimeout(igLinkTimer); igLinkTimer = setTimeout(igLink, 60); }
  window.addEventListener("resize", igLinkSoon);
  window.addEventListener("load", igLinkSoon);
  function igBind(home) {
    igHome = home;
    app.querySelectorAll(".ig-stop button").forEach(function (b) {
      b.addEventListener("click", function () {
        var open = b.getAttribute("aria-expanded") !== "true";
        igOpen(b.dataset.ch, open ? b.dataset.entry : null, true);
      });
    });
    app.querySelectorAll("[data-jump]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        igOpen(a.dataset.jump, null, true);
        var row = document.getElementById("igc-" + a.dataset.jump);
        if (row) row.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      });
    });
    app.querySelectorAll("[data-map-ch]").forEach(function (b) {
      b.addEventListener("click", function () {
        igOpen(b.dataset.mapCh, b.dataset.mapEntry, true);
        var st = app.querySelector('.ig-row[data-ch="' + b.dataset.mapCh + '"] .ig-detail');
        if (st) st.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "nearest" });
      });
    });
    app.querySelectorAll("[data-map-pop]").forEach(function (b) {
      b.addEventListener("click", function (e) { e.stopPropagation(); mapPop(b.dataset.mapPop, b.dataset.popEntry, b); });
    });
    var top = app.querySelector("[data-top]");
    if (top) top.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); igOpen(null, null, true);
      var at = app.querySelector(".ig");
      if (home && at) at.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
    });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -10% 0px" });
      app.querySelectorAll(".ig-row").forEach(function (r) { io.observe(r); });
    } else app.querySelectorAll(".ig-row").forEach(function (r) { r.classList.add("in"); });
    igScrollers();
    igLink();
    terrBind();
    var tj = app.querySelector("[data-terr-jump]"), ts = app.querySelector(".terr");
    if (tj && ts) tj.addEventListener("click", function () { ts.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" }); });
    app.querySelectorAll(".ig-flag img, .ig-thumbs img").forEach(function (im) { if (!im.complete) im.addEventListener("load", igLinkSoon, { once: true }); });
  }
  function viewTimeline(openId, entryId) {
    document.title = "Dòng thời gian · Lược Sử Việt";
    app.innerHTML =
      '<section class="ig">' +
        '<header class="ig-head"><h1>Dòng thời gian</h1>' + igStats() + "</header>" +
        igBodyHTML() +
        '<div class="end"><p>Triển lãm khép lại ở năm 1975.</p><a href="#/dong-thoi-gian" data-top>Về đầu dòng thời gian</a><a href="#/bo-suu-tap">Sang bộ sưu tập</a></div>' +
      "</section>";
    igBind(false);
    igOpen(openId, entryId, false);
    if (openId) {
      setTimeout(function () {
        var t = (entryId && app.querySelector('.ig-stop[data-entry="' + entryId + '"]')) || document.getElementById("igc-" + openId);
        if (t) t.scrollIntoView({ block: entryId ? "center" : "start" });
      }, 0);
    }
  }
  function mapsOf(chId, entryId) {
    return (NV.maps || []).filter(function (m) { return m.chapter === chId && (!entryId || m.entries.indexOf(entryId) > -1); });
  }
  function mapSrc(m) { return "assets/ban-do/ve/" + m.id + ".svg?v=" + IMG_V; }
  function mapsStripHTML(chId) {
    var ms = mapsOf(chId); if (!ms.length) return "";
    return '<div class="ig-maps" aria-label="Bản đồ trong chương">' + ms.map(function (m) {
      return '<button type="button" data-map-ch="' + chId + '" data-map-entry="' + m.entries[0] + '"><img src="' + mapSrc(m) + '" alt="" loading="lazy"><span>' + esc(m.year) + "</span></button>";
    }).join("") + "</div>";
  }
  function mapGeo(m) { return "assets/ban-do/" + m.id + ".json?v=" + IMG_V; }
  function mapById(id) { return (NV.maps || []).filter(function (x) { return x.id === id; })[0]; }
  /* khung bản đồ: tabs (khi nhiều bản đồ), nút đổi kiểu nền, nút phóng to, tiêu đề, chú giải */
  function mapBoxHTML(ms, cap) {
    var m = ms[0], alt = "Bản đồ " + esc(m.label) + ", " + esc(m.year);
    var tabs = ms.length > 1 ? '<div class="lf-tabs" role="tablist" aria-label="Chọn bản đồ">' + ms.map(function (x, i) {
      return '<button type="button" role="tab" data-lf-map="' + x.id + '" aria-selected="' + (i === 0) + '">' + esc(x.label) + " · " + esc(x.year) + "</button>";
    }).join("") + "</div>" : "";
    return '<figure class="ig-map" data-map="' + m.id + '">' + tabs +
      '<div class="ig-map-svg lf-box"><div class="lf-map" role="region" aria-label="' + alt + '"></div><div class="lf-year" aria-hidden="true"></div>' +
      '<div class="lf-tools"><span class="lf-zoom"><button type="button" data-z="in" aria-label="Phóng to bản đồ">+</button><button type="button" data-z="out" aria-label="Thu nhỏ bản đồ">−</button></span><button type="button" class="lf-style" aria-pressed="false" title="Đổi nền bản đồ">Nền địa hình</button>' +
      '<button type="button" class="map-zoom-btn lf-full" aria-pressed="false"><span class="map-zoom-hint">Phóng to</span></button></div></div>' +
      '<div class="lf-head"></div><div class="lf-legend"></div>' + (cap ? "<figcaption>" + cap + "</figcaption>" : "") + "</figure>";
  }
  function mapFigHTML(chId, entryId) {
    var ms = mapsOf(chId, entryId); if (!ms.length) return "";
    return mapBoxHTML(ms, "Lăn chuột để phóng to, kéo để di chuyển, bấm vào một vùng để xem thông tin. Bấm một dải thời gian hoặc một ô màu để làm nổi vùng tương ứng.");
  }
  /* diễn biến ngắn: hình thành → giao tranh → kết thúc (data/dien-bien.js) */
  function storyHTML(m) {
    var s = m && (NV.story || {})[m.id]; if (!s) return "";
    var k = ["Hình thành", "Giao tranh", "Kết thúc"];
    return '<ol class="lf-story">' + s.map(function (t, i) { return '<li><b>' + k[i] + "</b>" + esc(t) + "</li>"; }).join("") + "</ol>";
  }
  function linkKeys(m, eid) { var k = m && m.links && m.links[eid]; return k ? [].concat(k) : []; }

  /* bản đồ (Leaflet) các vùng lãnh thổ. Hai kiểu nền:
     - "vd": vẽ theo phong cách video tư liệu: biển xanh xám, đất trung tính xanh lá, vùng màu đặc lấy đúng màu khung video, viền đen, chữ viết tay;
     - "dh": nền địa hình Esri, vùng phủ màu bán trong suốt. */
  var leafReady = null, landData = null;
  var VD = { sea: "#93a7ae", land: "#b1c38a", ink: "#1f1d1a" };
  function needLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (leafReady) return leafReady;
    leafReady = new Promise(function (ok, no) {
      var c = document.createElement("link"); c.rel = "stylesheet"; c.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"; document.head.appendChild(c);
      var sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      sc.onload = function () { ok(window.L); }; sc.onerror = no; document.head.appendChild(sc);
    });
    return leafReady;
  }
  function needLand() {
    if (!landData) landData = fetch("assets/ban-do/dat.json?v=" + IMG_V).then(function (r) { return r.json(); });
    return landData;
  }
  function mapStyle(v) {
    try { if (v) localStorage.setItem("nv-map-style2", v); return localStorage.getItem("nv-map-style2") || "vd"; } catch (e) { return v || "vd"; }
  }
  /* màu bảng màu pha với màu đất trung tính: dùng cho nước không có màu riêng trong video */
  function mix(a, b, t) {
    function p(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
    var x = p(a), y = p(b);
    return "#" + x.map(function (v, i) { return ("0" + Math.round(v * (1 - t) + y[i] * t).toString(16)).slice(-2); }).join("");
  }
  var GATE = '<svg viewBox="0 0 24 16" width="26" height="17" aria-hidden="true"><path fill="#1f1d1a" d="M1 4.2 12 0l11 4.2v1.3H19v1.4h3v1.3h-3V16h-4.4v-4.4a2.6 2.6 0 0 0-5.2 0V16H5V8.2H2V6.9h3V5.5H1z"/></svg>';
  /* det: khối chứa; ms: các bản đồ chọn được; opt.chain: true khi dùng cho chuỗi lãnh thổ (giữ bản đồ, bay sang vùng mới) */
  function mapInline(det, ms, opt) {
    opt = opt || {};
    var fig = det.querySelector(".ig-map");
    var rows = det.querySelectorAll(".ig-g-row[data-entry]");
    var st = { m: ms[0], map: null, geo: null, grp: null, base: null, data: null, current: null, style: mapStyle() };
    function vd() { return st.style === "vd"; }
    function colorOf(k) { var f = st.data && st.data.legend.filter(function (x) { return x.k === k; })[0]; return f ? fillOf(f.k, f.color, f.vc) : ""; }
    function fillOf(k, c, vc) { return vd() ? (vc || (k === "china" ? "#c7beaa" : mix(c, VD.land, 0.68))) : c; }
    function paint() {
      rows.forEach(function (r) {
        var ks = linkKeys(st.m, r.dataset.entry); r.dataset.k = ks.join(" ");
        var bar = r.querySelector(".ig-g-bar"), sw = r.querySelector(".ig-g-sw");
        var cs = ks.map(colorOf).filter(Boolean);
        if (cs.length) {
          bar.style.background = cs.length > 1 ? "linear-gradient(90deg," + cs.join(",") + ")" : cs[0];
          if (sw) { sw.style.background = bar.style.background; sw.hidden = false; }
        }
      });
    }
    /* vùng thuộc lãnh thổ Việt (kể cả thời bị đô hộ, chia cắt); các nước khác tô mờ */
    var VNK = ["viet", "viet2", "dtrong", "mac", "tayson", "bau", "han", "bac54", "nam54", "phap", "bachviet", "trantay"];
    function base(l) {
      var p = l.feature.properties, own = VNK.indexOf(p.k) > -1 || (p.k === "china" && /^(han-111|nam-viet-179|minh-1407)$/.test(st.m.id) && false);
      if (st.m.id === "minh-1407" || st.m.id === "han-111" || st.m.id === "nam-viet-179") own = own || p.k === "han";
      return vd() ? { fillColor: fillOf(p.k, p.color, p.vc), fillOpacity: own ? 1 : 0.38, color: VD.ink, weight: own ? 1.4 : 0.8, opacity: own ? 1 : 0.45 }
                  : { fillColor: p.color, fillOpacity: own ? 0.55 : 0.18, color: "#24221f", weight: own ? 1.2 : 0.7, opacity: own ? 0.9 : 0.4 };
    }
    function setHL(keys) {
      var on = keys && keys.length;
      det.classList.toggle("hl-on", !!on);
      if (st.geo) st.geo.eachLayer(function (l) {
        var hit = on && keys.indexOf(l.feature.properties.k) > -1, b = base(l);
        if (on) { b.fillOpacity = hit ? (vd() ? 1 : 0.72) : (vd() ? 0.35 : 0.12); b.weight = hit ? 2.6 : 0.6; b.opacity = hit ? 1 : 0.4; }
        l.setStyle(b); if (hit) l.bringToFront();
      });
      var vps = box.querySelectorAll(".vk-l:last-child .rg"), any = on && [].some.call(vps, function (pth) { return keys.indexOf(pth.dataset.k) > -1; });
      if (vps.length && on && !any) { on = false; det.classList.remove("hl-on"); }
      vps.forEach(function (pth) { var hit = on && keys.indexOf(pth.dataset.k) > -1; pth.classList.toggle("lit", !!hit); pth.classList.toggle("dim", !!on && !hit); });
      fig.querySelectorAll(".lf-legend [data-k]").forEach(function (el) { el.classList.toggle("lit", !!on && keys.indexOf(el.dataset.k) > -1); el.classList.toggle("dim", !!on && keys.indexOf(el.dataset.k) < 0); });
      rows.forEach(function (r) { var ks = (r.dataset.k || "").split(" ").filter(Boolean); var hit = on && ks.some(function (k) { return keys.indexOf(k) > -1; }); r.classList.toggle("lit", !!hit); r.classList.toggle("dim", !!on && !hit); });
    }
    function toggle(keys, id) { if (st.current === id) { st.current = null; setHL(null); } else { st.current = id; setHL(keys); } }
    rows.forEach(function (r) {
      r.tabIndex = 0; r.setAttribute("role", "button");
      function go() { toggle((r.dataset.k || "").split(" ").filter(Boolean), "e:" + r.dataset.entry); }
      r.addEventListener("click", go);
      r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    det.querySelectorAll("[data-flag-entry]").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = det.querySelector('.ig-g-row[data-entry="' + b.dataset.flagEntry + '"]');
        if (r) r.click(); else toggle(linkKeys(st.m, b.dataset.flagEntry), "e:" + b.dataset.flagEntry);
      });
    });
    if (!fig || !st.m) return null;
    var box = fig.querySelector(".lf-map"), labels = [], styleBtn = fig.querySelector(".lf-style");
    /* nhãn không đè lên nhau: hiện theo thứ tự ưu tiên, ẩn nhãn chạm nhãn đã hiện */
    function declutter() {
      if (!st.map) return;
      var shown = [];
      labels.forEach(function (o) {
        var el = o.m.getElement(); if (!el) return;
        el.style.visibility = "visible";
        var r = el.firstChild.getBoundingClientRect(), hit = false;
        if (o.minZ && st.map.getZoom() < o.minZ) hit = true;
        for (var i = 0; !hit && i < shown.length; i++) { var q = shown[i]; if (r.left < q.right + 2 && r.right > q.left - 2 && r.top < q.bottom + 1 && r.bottom > q.top - 1) hit = true; }
        if (hit) el.style.visibility = "hidden"; else shown.push(r);
      });
    }
    function inV(lat, lon) { return !st.vb || !vd() || st.vb.contains([lat, lon]); }
    function label(L, lat, lon, html, cls, pri, minZ) {
      if (!inV(lat, lon)) return;
      var mk = L.marker([lat, lon], { icon: L.divIcon({ className: "lf-lab " + cls, html: "<span>" + html + "</span>", iconSize: null }), interactive: false, keyboard: false }).addTo(st.grp);
      labels.push({ m: mk, p: pri, minZ: minZ });
    }
    function legendHTML(d) {
      return d.legend.map(function (x) {
        return x.k === "line" ? '<span class="lf-lg-i"><i class="lf-line"></i>' + esc(x.t) + "</span>"
          : '<button type="button" class="lf-lg-i" data-k="' + x.k + '"><i style="background:' + fillOf(x.k, x.color, x.vc) + '"></i>' + esc(x.t) + "</button>";
      }).join("") +
        (d.capitals.length ? '<p class="lf-caps"><b>Kinh đô, nơi đóng đô:</b> ' + d.capitals.map(function (c, i) { return '<span><b class="lf-no">' + (i + 1) + "</b> " + esc(c.t) + ": " + esc(c.note) + "</span>"; }).join("") + "</p>" : "") +
        '<p class="lf-note">' + esc(d.isleNote) + " Ranh giới gần đúng, theo video “Lịch sử lãnh thổ Việt Nam qua các thời kỳ” và bộ bản đồ Lãnh thổ Việt Nam qua các thời kỳ.</p>";
    }
    function setBase(L) {
      if (st.base) { st.map.removeLayer(st.base); st.base = null; }
      fig.classList.toggle("lf-vd", vd());
      styleBtn.textContent = vd() ? "Nền địa hình" : "Bản đồ 2D";
      styleBtn.setAttribute("aria-pressed", vd() ? "false" : "true");
      if (vd()) {
        return needLand().then(function (g) {
          if (!vd() || !st.map) return;
          st.base = L.geoJSON(g, { interactive: false, style: { fillColor: VD.land, fillOpacity: 1, color: VD.ink, weight: 1.1, opacity: 0.9 } }).addTo(st.map);
          st.base.bringToBack();
        });
      }
      st.base = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}", {
        maxNativeZoom: 8, maxZoom: 10, attribution: "Nền: Esri, US National Park Service" }).addTo(st.map);
      return Promise.resolve();
    }
    function build(L, d, keepView) {
      st.data = d; labels = []; st.current = null;
      fig.querySelector(".lf-head").innerHTML = "<b>" + esc(d.title) + "</b><span>" + esc(d.sub) + "</span>" + storyHTML(st.m);
      fig.querySelector(".lf-year").textContent = opt.chain ? (st.m.year || "") : "";
      var first = !st.map;
      if (first) {
        st.map = L.map(box, { zoomSnap: 0.1, zoomDelta: 0.5, wheelPxPerZoomLevel: 90, minZoom: 3, maxZoom: 10, worldCopyJump: false, attributionControl: true });
        st.map.setView([16, 106], 5);
        st.map.createPane("lfMask").style.zIndex = 450;
        st.map.on("zoomend moveend", declutter);
        setBase(L);
      }
      if (st.grp) st.grp.clearLayers(); else st.grp = L.layerGroup().addTo(st.map);
      var map = st.map;
      /* chỉ vẽ trong khung ảnh video tư liệu (như bức tranh có khung): ngoài khung che bằng màu trang */
      st.vb = d.view ? L.latLngBounds([[d.view[1], d.view[0]], [d.view[3], d.view[2]]]) : null;
      if (st.vb && vd()) {   /* chỉ kiểu video mới che ngoài khung; nền địa hình hiện trọn */
        var vb = st.vb, hole = [[vb.getSouth(), vb.getWest()], [vb.getNorth(), vb.getWest()], [vb.getNorth(), vb.getEast()], [vb.getSouth(), vb.getEast()]];
        L.polygon([[[-85, -179], [85, -179], [85, 179], [-85, 179]], hole], { pane: "lfMask", interactive: false, stroke: false, fillColor: "#F5F1E8", fillOpacity: 1 }).addTo(st.grp);
        L.rectangle(vb, { pane: "lfMask", interactive: false, fill: false, color: "#24221f", weight: 1.5, opacity: 0.8 }).addTo(st.grp);
      }
      st.geo = L.geoJSON(d.features, {
        style: function (f) { return base({ feature: f }); },
        onEachFeature: function (f, l) {
          l.on("click", function (e) {
            L.popup({ className: "lf-pop", autoPan: true, maxWidth: 280 }).setLatLng(e.latlng)
              .setContent("<b>" + esc(f.properties.name) + "</b>" + (f.properties.desc ? "<span>" + esc(f.properties.desc) + "</span>" : "")).openOn(map);
            toggle([f.properties.k], "k:" + f.properties.k);
          });
        }
      }).addTo(st.grp);
      (d.lines || []).forEach(function (ln) {
        L.polyline(ln[0].map(function (p) { return [p[1], p[0]]; }), { color: "#24221f", weight: 2.5, dashArray: "6 4" }).addTo(st.grp);
        label(L, ln[0][1][1], ln[0][1][0] + 0.15, esc(ln[1]), "lf-s lf-left", 3);
      });
      d.labels.slice().sort(function (a, b) { return b.w - a.w; }).forEach(function (o) { label(L, o.lat, o.lon, esc(o.t), "lf-l", 1); });
      d.capitals.forEach(function (c, i) {
        if (!inV(c.lat, c.lon)) return;
        var ic = vd() ? L.divIcon({ className: "lf-gate", html: GATE + "<b>" + (i + 1) + "</b>", iconSize: [26, 17], iconAnchor: [13, 12] })
                      : L.divIcon({ className: "lf-cap", html: "<span>★</span><b>" + (i + 1) + "</b>", iconSize: [26, 18], iconAnchor: [7, 9] });
        L.marker([c.lat, c.lon], { icon: ic, title: c.t + ": " + c.note })
          .bindPopup("<b>" + esc(c.t) + "</b><span>" + esc(c.note) + "</span>", { className: "lf-pop" }).addTo(st.grp);
        label(L, c.lat - 0.34, c.lon + 0.05, esc(c.t), "lf-c", 2, 6);
      });
      d.foreign.forEach(function (c) {
        if (!inV(c.lat, c.lon)) return;
        L.circleMarker([c.lat, c.lon], { radius: 4, color: "#5a554c", weight: 1.5, fillColor: "#fff", fillOpacity: 1 }).bindPopup("<b>" + esc(c.t) + "</b><span>" + esc(c.note) + "</span>", { className: "lf-pop" }).addTo(st.grp);
        label(L, c.lat - 0.25, c.lon, esc(c.t), "lf-f", 4, 6);
      });
      d.isles.forEach(function (c) {
        if (!inV(c.lat, c.lon)) return;
        label(L, c.lat - 0.55, c.lon, esc(c.t), "lf-i", 2);
        if (vd()) L.marker([c.lat, c.lon], { icon: L.divIcon({ className: "lf-isle", html: "★", iconSize: [14, 14], iconAnchor: [7, 7] }), interactive: false }).addTo(st.grp);
        else L.circleMarker([c.lat, c.lon], { radius: 3, color: "#24221f", fillOpacity: 1, weight: 1 }).addTo(st.grp);
      });
      d.neighbors.forEach(function (o) { label(L, o.lat, o.lon, esc(o.t), "lf-n", 5); });
      labels.sort(function (a, b) { return a.p - b.p; });
      if (!keepView) {
        var b = L.latLngBounds([]);
        st.geo.eachLayer(function (l) { if (l.feature.properties.k !== "china") b.extend(l.getBounds()); });
        if (!b.isValid() || b.getEast() - b.getWest() > 26) b = L.latLngBounds([[8, 99], [24, 113]]);
        if (st.vb) b = st.vb; else b = b.pad(0.05);
        if (opt.chain && !first && !reduce.matches) map.flyToBounds(b, { duration: 0.9 });
        else map.fitBounds(b);
      }
      setTimeout(declutter, 60);
      fig.querySelector(".lf-legend").innerHTML = legendHTML(d);
      fig.querySelectorAll(".lf-legend [data-k]").forEach(function (el) { el.addEventListener("click", function () { toggle([el.dataset.k], "k:" + el.dataset.k); }); });
      paint();
      if (st.hl) { setHL(st.hl); st.current = "hl"; }
    }
    var seq = 0;
    /* bản vẽ lại y như khung hình video (assets/ban-do/ve/<id>.svg): các lớp chồng nhau, lớp mới hiện dần */
    function dropLeaflet() { if (st.map) { st.map.remove(); st.map = null; st.grp = null; st.base = null; st.geo = null; box.className = "lf-map"; box.innerHTML = ""; } }
    function loadVe(m, my) {
      return Promise.all([fetch("assets/ban-do/ve/" + m.id + ".svg?v=" + IMG_V).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }),
                          fetch(mapGeo(m)).then(function (r) { return r.json(); })]).then(function (x) {
        if (!document.contains(box) || my !== seq) return;
        dropLeaflet(); mapTip(box, null);
        var d = x[1]; st.data = d; st.current = null;
        fig.classList.add("lf-vd");
        fig.querySelector(".lf-head").innerHTML = "<b>" + esc(d.title) + "</b><span>" + esc(d.sub) + "</span>" + storyHTML(m);
        fig.querySelector(".lf-year").textContent = opt.chain ? (m.year || "") : "";
        var lay = document.createElement("div"); lay.className = "vk-l"; lay.innerHTML = x[0];
        var olds = box.querySelectorAll(".vk-l");
        box.appendChild(lay);
        var svg = lay.querySelector("svg");
        if (olds.length && !reduce.matches) { lay.style.opacity = "0"; void lay.offsetWidth; lay.style.opacity = "1";
          setTimeout(function () { olds.forEach(function (o) { if (o.parentNode) o.remove(); }); }, 900); }
        else olds.forEach(function (o) { o.remove(); });
        panZoom(lay, svg);
        lay.addEventListener("click", function (e) {
          var rg = e.target.closest(".rg, .cap");
          mapTip(box, rg, e.clientX, e.clientY);
          if (rg && rg.dataset.k) toggle([rg.dataset.k], "k:" + rg.dataset.k);
        });
        /* màu ô chú giải lấy đúng màu bản vẽ */
        var fills = {}; svg.querySelectorAll(".rg").forEach(function (pth) { if (!fills[pth.dataset.k]) fills[pth.dataset.k] = pth.getAttribute("fill"); });
        d.legend = d.legend.filter(function (it) { return fills[it.k] || it.k === "line"; });
        d.legend.forEach(function (it) { if (fills[it.k]) it.vc = fills[it.k]; });
        fig.querySelector(".lf-legend").innerHTML = legendHTML(d);
        fig.querySelectorAll(".lf-legend [data-k]").forEach(function (el) { el.addEventListener("click", function () { toggle([el.dataset.k], "k:" + el.dataset.k); }); });
        paint();
        if (st.hl) { setHL(st.hl); st.current = "hl"; }
      });
    }
    function load(m, hl, keepView) {
      st.m = m; st.hl = hl && hl.length ? hl : null; fig.dataset.map = m.id; var my = ++seq;
      fig.querySelectorAll("[data-lf-map]").forEach(function (t) { t.setAttribute("aria-selected", t.dataset.lfMap === m.id ? "true" : "false"); });
      if (vd()) return loadVe(m, my).catch(function () { st.style = "dh"; load(m, hl, keepView); st.style = mapStyle(); });
      box.querySelectorAll(".vk-l").forEach(function (o) { o.remove(); });
      return Promise.all([needLeaflet(), fetch(mapGeo(m)).then(function (r) { return r.json(); })]).then(function (x) {
        if (!document.contains(box) || my !== seq) return; build(x[0], x[1], keepView);
      }).catch(function (err) { if (window.console) console.error("Bản đồ lỗi:", err); if (!st.map) box.innerHTML = '<img src="' + mapSrc(m) + '" alt="Bản đồ ' + esc(m.label) + '" style="width:100%">'; });
    }
    fig.querySelectorAll("[data-lf-map]").forEach(function (t) {
      t.addEventListener("click", function () { var m = mapById(t.dataset.lfMap); if (m) load(m); });
    });
    styleBtn.addEventListener("click", function () {
      st.style = mapStyle(vd() ? "dh" : "vd");
      styleBtn.textContent = vd() ? "Nền địa hình" : "Bản đồ 2D";
      fig.classList.toggle("lf-vd", vd());
      load(st.m, st.hl, false);
    });
    fig.querySelectorAll(".lf-zoom [data-z]").forEach(function (b) {
      b.addEventListener("click", function () {
        var ls = box.querySelectorAll(".vk-l"), lay = ls[ls.length - 1];
        if (lay && lay._pz) lay._pz.zoom(b.dataset.z === "in" ? 1 / 1.4 : 1.4);
        else if (st.map) st.map[b.dataset.z === "in" ? "zoomIn" : "zoomOut"]();
      });
    });
    var full = fig.querySelector(".lf-full");
    var ph = null;
    function setFull(on) {
      /* toàn màn hình: đưa khung bản đồ ra thẳng body (tránh bị khối cha có transform giữ lại) */
      if (on && !ph) { ph = document.createComment("ban-do"); fig.parentNode.insertBefore(ph, fig); document.body.appendChild(fig); }
      if (!on && ph) { ph.parentNode.replaceChild(fig, ph); ph = null; }
      fig.classList.toggle("lf-fs", on); full.setAttribute("aria-pressed", on ? "true" : "false");
      full.querySelector(".map-zoom-hint").textContent = on ? "Thu nhỏ" : "Phóng to";
      document.documentElement.classList.toggle("lf-lock", on);
      if (st.map) [80, 260].forEach(function (t) { setTimeout(function () { st.map.invalidateSize({ animate: false }); if (st.vb) st.map.fitBounds(st.vb, { animate: false }); declutter(); }, t); });
    }
    full.addEventListener("click", function () { setFull(!fig.classList.contains("lf-fs")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && fig.classList.contains("lf-fs")) setFull(false); });
    if (!opt.lazy) load(st.m);
    return { load: load, fig: fig };
  }

  /* ================= BẢNG NỔI BẢN ĐỒ: bấm chip trên cột mốc; Trước/Sau đi qua toàn bộ bản đồ theo thứ tự thời gian ================= */
  var pop = null;
  function mapPop(id, entryId, from) {
    var M = NV.maps || [], m = mapById(id); if (!m) return;
    if (!pop) {
      var el = document.createElement("div");
      el.className = "mp-pop"; el.hidden = true;
      el.innerHTML = '<div class="mp-dlg" role="dialog" aria-modal="true" aria-labelledby="mp-t">' +
        '<header class="mp-head"><div><p class="mp-k">Bản đồ lãnh thổ</p><h2 id="mp-t"></h2><p class="mp-sub"></p></div><button type="button" class="mp-x" aria-label="Đóng">Đóng</button></header>' +
        '<div class="mp-body">' + mapBoxHTML([m], "") + "</div>" +
        '<div class="mp-ctl"><button type="button" class="mp-prev">← Trước</button><div class="mp-sib" role="group" aria-label="Bản đồ cùng mốc"></div>' +
        '<span class="mp-n"></span><button type="button" class="mp-next">Sau →</button></div>' +
        '<a class="mp-go" href="#">Xem trang phục mốc này</a></div>';
      document.body.appendChild(el);
      pop = { el: el, ctl: mapInline(el.querySelector(".mp-body"), [m], { chain: true, lazy: true }), i: -1, from: null, entry: null };
      pop.close = function () {
        pop.el.hidden = true; document.documentElement.classList.remove("lf-lock");
        if (pop.from) pop.from.focus();
      };
      el.addEventListener("click", function (e) { if (e.target === el) pop.close(); });
      el.querySelector(".mp-x").addEventListener("click", pop.close);
      el.querySelector(".mp-prev").addEventListener("click", function () { pop.show(pop.i - 1); });
      el.querySelector(".mp-next").addEventListener("click", function () { pop.show(pop.i + 1); });
      el.querySelector(".mp-sib").addEventListener("click", function (e) { var b = e.target.closest("[data-sib]"); if (b) pop.show(+b.dataset.sib, pop.entry); });
      el.querySelector(".mp-go").addEventListener("click", function (e) {
        e.preventDefault(); var mm = M[pop.i], en = pop.entry || mm.entries[0]; pop.close();
        igOpen(mm.chapter, en, true);
        var t = app.querySelector('.ig-stop[data-entry="' + en + '"]');
        if (t) t.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "center" });
      });
      document.addEventListener("keydown", function (e) {
        if (pop.el.hidden || document.querySelector(".lf-fs")) return;
        if (e.key === "Escape") pop.close();
        else if (e.target.closest && e.target.closest("input")) return;
        else if (e.key === "ArrowLeft") pop.show(pop.i - 1);
        else if (e.key === "ArrowRight") pop.show(pop.i + 1);
      });
      pop.show = function (i, ent) {
        i = Math.max(0, Math.min(M.length - 1, i)); if (i === pop.i && !ent) return;
        var mm = M[i]; pop.i = i;
        pop.entry = ent && mm.entries.indexOf(ent) > -1 ? ent : mm.entries[0];
        var c = chapter(mm.chapter), e = c && c.entries.find(function (x) { return x.id === pop.entry; });
        pop.el.querySelector("#mp-t").textContent = mm.label + " · " + mm.year;
        pop.el.querySelector(".mp-sub").textContent = (c ? "Chương " + c.roman + " · " + c.title : "") + (e ? " · " + e.name : "");
        pop.el.querySelector(".mp-n").textContent = (i + 1) + "/" + M.length;
        pop.el.querySelector(".mp-prev").disabled = i === 0; pop.el.querySelector(".mp-next").disabled = i === M.length - 1;
        var sib = M.map(function (x, j) { return [x, j]; }).filter(function (q) { return q[0].entries.indexOf(pop.entry) > -1; });
        pop.el.querySelector(".mp-sib").innerHTML = sib.length > 1 ? sib.map(function (q) {
          return '<button type="button" data-sib="' + q[1] + '" aria-pressed="' + (q[1] === i) + '"><img src="' + mapSrc(q[0]) + '" alt=""><span>' + esc(q[0].year) + "</span></button>";
        }).join("") : "";
        pop.el.querySelector(".mp-go").hidden = !e;
        pop.ctl.load(mm);
      };
    }
    pop.from = from || null;
    pop.el.hidden = false; document.documentElement.classList.add("lf-lock");
    pop.i = -1; pop.show(M.indexOf(m), entryId);
    pop.el.querySelector(".mp-x").focus();
  }

  /* ================= CHUỖI LÃNH THỔ: các mốc nối nhau, cuộn tới mốc nào bản đồ đổi theo mốc đó ================= */
  function noteOf(e) { return e && (e.note || (NV.summary || {})[e.id]) || ""; }
  /* thẻ mốc lãnh thổ: tóm tắt + nút mở rộng xem chi tiết (diễn biến, mốc trên dòng thời gian, trang phục) */
  function terrCardHTML(o, open) {
    var c = chapter(o.ch), e = c && c.entries.find(function (x) { return x.id === o.e; }), m = mapById(o.map);
    var gs = e ? garmentsOf(o.ch, o.e).filter(function (g) { return g.views.truoc && g.views.truoc.src; }) : [];
    return '<span class="terr-yr">' + esc(o.yr) + "</span><h3>" + esc(o.t) + "</h3><p>" + esc(o.x) + "</p>" +
      '<details class="terr-more"' + (open ? " open" : "") + "><summary>Xem chi tiết mốc này</summary>" +
        (m ? storyHTML(m) : "") +
        (e ? '<div class="terr-entry"><h4>' + esc(e.name) + " <small>" + esc(NV.entryTypes[e.type] || "") + " · " + esc(fmtDate(e.date)) + "</small></h4>" +
          (noteOf(e) ? "<p>" + esc(noteOf(e)) + "</p>" : "") + "</div>" : "") +
        (gs.length ? '<div class="terr-gs">' + gs.slice(0, 8).map(function (g) {
          return '<a href="' + href("bo/" + g.id) + '" style="--tint:' + g.tint + '"><img src="' + esc(img(g.views.truoc.src)) + '" alt="" loading="lazy"><span>' + esc(g.title) + "</span></a>";
        }).join("") + "</div>" : "") +
        (c ? '<a class="terr-go" href="' + href("dong-thoi-gian/" + o.ch + "/" + o.e) + '" data-terr-ch="' + o.ch + '" data-terr-e="' + o.e + '">Mở mốc này trên dòng thời gian, chương ' + c.roman + " →</a>" : "") +
      "</details>";
  }
  function terrHTML() {
    var T = NV.territory || []; if (!T.length || !(NV.maps || []).length) return "";
    var m0 = mapById(T[0].map);
    return '<section class="terr" id="lanh-tho" aria-labelledby="terr-h">' +
      '<header class="terr-head"><h2 id="terr-h">Lãnh thổ qua các thời kỳ</h2>' +
      '<p>' + T.length + ' mốc, từ thời Bách Việt đến năm 1976. Bấm vào một mốc để xem bản đồ thời đó; bấm vào vùng màu để xem tên nước.</p></header>' +
      '<div class="terr-grid"><div class="terr-map">' + mapBoxHTML([m0], "") +
      '<div class="terr-ctl" role="group" aria-label="Chuyển mốc bản đồ"><button type="button" class="terr-prev" aria-label="Mốc trước">← Trước</button>' +
      '<div class="terr-mid"><span class="terr-now" aria-live="polite"></span><input type="range" class="terr-rng" min="0" max="' + (T.length - 1) + '" value="0" aria-label="Chọn mốc"></div>' +
      '<button type="button" class="terr-play" aria-pressed="false">▶ Tự chạy</button><button type="button" class="terr-next" aria-label="Mốc sau">Sau →</button></div>' +
      '<article class="terr-card" aria-live="polite"></article></div>' +
      '<ol class="terr-list">' + T.map(function (o, i) {
        var c = (NV.chapters || []).filter(function (x) { return x.id === o.ch; })[0];
        return '<li class="terr-step" data-i="' + i + '" tabindex="0"><span class="terr-yr">' + esc(o.yr) + "</span><h3>" + esc(o.t) + "</h3><p>" + esc(o.x) + "</p>" +
          (c ? '<a class="terr-go" href="' + href("dong-thoi-gian/" + o.ch + "/" + o.e) + '" data-terr-ch="' + o.ch + '" data-terr-e="' + o.e + '">Xem trang phục thời này, chương ' + c.roman + "</a>" : "") + "</li>";
      }).join("") + "</ol></div></section>";
  }
  function terrBind() {
    var sec = app.querySelector(".terr"); if (!sec) return;
    var T = NV.territory, steps = sec.querySelectorAll(".terr-step"), cur = -1;
    var ctl = mapInline(sec.querySelector(".terr-map"), [mapById(T[0].map)], { chain: true, lazy: true });
    if (!ctl) return;
    var rng = sec.querySelector(".terr-rng"), now = sec.querySelector(".terr-now"), lock = 0, timer = null, playBtn = sec.querySelector(".terr-play"), card = sec.querySelector(".terr-card");
    function go(i, fromCtl) {
      i = Math.max(0, Math.min(T.length - 1, i));
      if (i === cur) return; cur = i;
      steps.forEach(function (s, j) { s.classList.toggle("on", j === i); });
      var wasOpen = !!card.querySelector(".terr-more[open]");
      card.innerHTML = terrCardHTML(T[i], wasOpen);
      rng.value = i; now.innerHTML = "<b>" + esc(T[i].yr) + "</b> " + esc(T[i].t) + " <small>" + (i + 1) + "/" + T.length + "</small>";
      sec.querySelector(".terr-prev").disabled = i === 0; sec.querySelector(".terr-next").disabled = i === T.length - 1;
      var o = T[i], m = mapById(o.map); if (m) ctl.load(m, o.hl);
      if (fromCtl) { lock = Date.now() + 1600; steps[i].scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "nearest" }); }
    }
    function stop() { clearInterval(timer); timer = null; playBtn.setAttribute("aria-pressed", "false"); playBtn.textContent = "▶ Tự chạy"; }
    sec.querySelector(".terr-prev").addEventListener("click", function () { stop(); go(cur - 1, true); });
    sec.querySelector(".terr-next").addEventListener("click", function () { stop(); go(cur + 1, true); });
    rng.addEventListener("input", function () { stop(); go(+rng.value, true); });
    playBtn.addEventListener("click", function () {
      if (timer) return stop();
      if (cur >= T.length - 1) go(0, true);
      playBtn.setAttribute("aria-pressed", "true"); playBtn.textContent = "❚❚ Dừng";
      timer = setInterval(function () { if (cur >= T.length - 1) return stop(); go(cur + 1, true); }, 3200);
    });
    sec.querySelector(".terr-map").addEventListener("keydown", function (e) {
      if (e.target.closest("input")) return;
      if (e.key === "ArrowRight") { stop(); go(cur + 1, true); } if (e.key === "ArrowLeft") { stop(); go(cur - 1, true); }
    });
    steps.forEach(function (s, i) {
      s.addEventListener("click", function (e) { if (!e.target.closest("a")) { stop(); lock = Date.now() + 800; go(i); } });
      s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(i); } });
    });
    sec.addEventListener("click", function (e) {
      var a = e.target.closest("[data-terr-ch]"); if (!a) return;
      (function () {
        if (!igHome) return;
        e.preventDefault(); igOpen(a.dataset.terrCh, a.dataset.terrE, true);
        var t = app.querySelector('.ig-stop[data-entry="' + a.dataset.terrE + '"]');
        if (t) t.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "center" });
      })();
    });
    /* bản đồ chỉ đổi khi bấm chọn mốc (không đổi theo cuộn trang) */
    card.addEventListener("toggle", function (e) {
      var col = sec.querySelector(".terr-map");
      if (e.target.open && col.scrollHeight > col.clientHeight) col.scrollTo({ top: card.offsetTop - 8, behavior: reduce.matches ? "auto" : "smooth" });
      else if (!e.target.open) col.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
    }, true);
    /* chỉ tải bản đồ khi khối chuỗi lãnh thổ gần tới màn hình */
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io2.disconnect(); if (cur < 0) go(0); } }, { rootMargin: "300px 0px" });
      io2.observe(sec);
    } else go(0);
  }
  /* ---------- lăn chuột trên bản đồ trong trang: phóng to / thu nhỏ; kéo để di chuyển; bấm đúp về như cũ ---------- */
  function panZoom(box, svg) {
    var v0 = (svg.getAttribute("viewBox") || "0 0 560 800").split(/[\s,]+/).map(Number), v = v0.slice(), drag = null, moved = 0;
    function set() { svg.setAttribute("viewBox", v.join(" ")); box.classList.toggle("zoomed", v[2] < v0[2] - 0.5); }
    function clamp() {
      v[2] = Math.min(v0[2], Math.max(v0[2] / 10, v[2])); v[3] = v[2] * v0[3] / v0[2];
      v[0] = Math.min(v0[0] + v0[2] - v[2], Math.max(v0[0], v[0])); v[1] = Math.min(v0[1] + v0[3] - v[3], Math.max(v0[1], v[1]));
    }
    function zoomAt(k, fx, fy) {
      var w = v[2] * k, h = v[3] * k;
      v[0] += (v[2] - w) * fx; v[1] += (v[3] - h) * fy; v[2] = w; v[3] = h; clamp(); set();
      mapTip(box, null);
    }
    svg.addEventListener("wheel", function (e) {
      e.preventDefault();
      var r = svg.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1 / 1.2 : 1.2, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    }, { passive: false });
    box._pz = { zoom: function (k) { zoomAt(k, 0.5, 0.5); }, reset: function () { v = v0.slice(); set(); } };
    svg.addEventListener("pointerdown", function (e) { if (e.button) return; drag = [e.clientX, e.clientY]; moved = 0; });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var r = svg.getBoundingClientRect(), dx = e.clientX - drag[0], dy = e.clientY - drag[1];
      moved += Math.abs(dx) + Math.abs(dy); drag = [e.clientX, e.clientY];
      if (v[2] >= v0[2] - 0.5) return;               /* chưa phóng to thì không kéo */
      v[0] -= dx * v[2] / r.width; v[1] -= dy * v[3] / r.height; clamp(); set();
      if (moved > 5) mapTip(box, null);
    });
    window.addEventListener("pointerup", function () { drag = null; });
    svg.addEventListener("click", function (e) { if (moved > 5) { e.stopPropagation(); e.preventDefault(); } }, true);
    svg.addEventListener("dblclick", function (e) { e.preventDefault(); v = v0.slice(); set(); mapTip(box, null); });
  }

  /* ---------- hộp thông tin khi bấm vào một vùng trên bản đồ ---------- */
  function mapTip(host, rg, clientX, clientY) {
    var tip = host.querySelector(":scope > .map-tip");
    if (!rg || !rg.dataset.name) { if (tip) tip.remove(); return; }
    if (!tip) { tip = document.createElement("div"); tip.className = "map-tip"; tip.setAttribute("role", "status"); host.appendChild(tip); }
    tip.innerHTML = "<b>" + esc(rg.dataset.name) + "</b>" + (rg.dataset.desc ? "<span>" + esc(rg.dataset.desc) + "</span>" : "");
    var r = host.getBoundingClientRect(), x = clientX - r.left, y = clientY - r.top;
    tip.style.left = "0px"; tip.style.top = "0px";
    var w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(6, Math.min(r.width - w - 6, x + 12)) + "px";
    tip.style.top = Math.max(6, (y + 12 + h > r.height ? y - h - 12 : y + 12)) + "px";
  }

  /* ---------- khung phóng to bản đồ: lăn chuột, kéo, chụm hai ngón, nút + − ---------- */
  var mz = null;
  function mapZoom(src, alt, opener) {
    if (!mz) {
      mz = document.createElement("dialog");
      mz.className = "mz";
      mz.setAttribute("aria-label", "Xem ảnh phóng to");
      mz.innerHTML = '<div class="mz-stage"><img alt="" draggable="false"><div class="mz-svg" hidden></div></div>' +
        '<div class="mz-bar"><button type="button" data-z="-1" aria-label="Thu nhỏ">−</button><button type="button" data-z="0" aria-label="Vừa khung">Vừa khung</button>' +
        '<button type="button" data-z="1" aria-label="Phóng to">+</button><button type="button" class="mz-x" aria-label="Đóng">Đóng</button></div>';
      document.body.appendChild(mz);
      var stage = mz.querySelector(".mz-stage"), im = mz.querySelector("img"), sv = mz.querySelector(".mz-svg");
      var st = { k: 1, x: 0, y: 0 }, pts = {}, last = null, moved = 0;
      function el() { return sv.hidden ? im : sv; }
      mz.apply = function () { el().style.transform = "translate(" + st.x + "px," + st.y + "px) scale(" + st.k + ")"; };
      mz.fit = function () {
        var r = stage.getBoundingClientRect(), w = sv.hidden ? (im.naturalWidth || 560) : sv.offsetWidth, h = sv.hidden ? (im.naturalHeight || 800) : sv.offsetHeight;
        st.k = Math.min(r.width / w, r.height / h) * 0.96; st.x = (r.width - w * st.k) / 2; st.y = (r.height - h * st.k) / 2; mz.apply();
      };
      function zoomAt(f, cx, cy) {
        var nk = Math.max(0.2, Math.min(8, st.k * f)); f = nk / st.k;
        st.x = cx - (cx - st.x) * f; st.y = cy - (cy - st.y) * f; st.k = nk; mz.apply();
      }
      function rel(e) { var r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      stage.addEventListener("wheel", function (e) { e.preventDefault(); var p = rel(e); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, p[0], p[1]); }, { passive: false });
      stage.addEventListener("pointerdown", function (e) { stage.setPointerCapture(e.pointerId); pts[e.pointerId] = rel(e); last = null; moved = 0; });
      stage.addEventListener("pointermove", function (e) {
        if (!pts[e.pointerId]) return;
        var p = rel(e), ids = Object.keys(pts);
        if (ids.length === 1) { moved += Math.abs(p[0] - pts[e.pointerId][0]) + Math.abs(p[1] - pts[e.pointerId][1]); st.x += p[0] - pts[e.pointerId][0]; st.y += p[1] - pts[e.pointerId][1]; mz.apply(); }
        else moved += 99;
        pts[e.pointerId] = p;
        if (ids.length === 2) {
          var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          if (last) zoomAt(d / last, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
          last = d;
        }
      });
      function up(e) {
        var tap = e.type === "pointerup" && moved < 6 && Object.keys(pts).length === 1;
        delete pts[e.pointerId]; last = null;
        if (tap && !sv.hidden) {          /* chạm nhẹ, không kéo: hiện thông tin vùng dưới ngón tay */
          var hit = document.elementFromPoint(e.clientX, e.clientY), rg = hit && hit.closest && hit.closest(".rg");
          sv.querySelectorAll(".rg.lit").forEach(function (x) { x.classList.remove("lit"); });
          if (rg) rg.classList.add("lit");
          mapTip(stage, rg, e.clientX, e.clientY);
        }
      }
      stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
      stage.addEventListener("dblclick", function (e) { var p = rel(e); zoomAt(2, p[0], p[1]); });
      mz.querySelectorAll("[data-z]").forEach(function (b) {
        b.addEventListener("click", function () {
          var r = stage.getBoundingClientRect(), z = +b.dataset.z;
          if (z === 0) mz.fit(); else zoomAt(z > 0 ? 1.4 : 1 / 1.4, r.width / 2, r.height / 2);
        });
      });
      mz.querySelector(".mz-x").addEventListener("click", function () { mz.close(); });
      mz.addEventListener("click", function (e) { if (e.target === mz) mz.close(); });
      mz.addEventListener("close", function () { if (mz.opener) mz.opener.focus(); });
      im.addEventListener("load", function () { mz.fit(); });
      window.addEventListener("resize", function () { if (mz.open) mz.fit(); });
    }
    var img = mz.querySelector("img"), svgBox = mz.querySelector(".mz-svg"), isSvg = /\.svg(\?|$)/.test(src);
    mz.opener = opener; img.alt = alt || "";
    mapTip(mz.querySelector(".mz-stage"), null);
    mz.showModal();
    img.hidden = isSvg; svgBox.hidden = !isSvg;
    if (isSvg) {
      if (svgBox.dataset.src === src) mz.fit();
      else {
        svgBox.dataset.src = src; svgBox.innerHTML = "";
        fetch(src).then(function (r) { return r.text(); }).then(function (txt) {
          svgBox.innerHTML = txt;
          var s = svgBox.querySelector("svg"), vb = (s.getAttribute("viewBox") || "0 0 560 800").split(/\s+/);
          s.setAttribute("width", vb[2]); s.setAttribute("height", vb[3]); s.setAttribute("aria-label", alt || "");
          mz.fit();
        });
      }
    } else if (img.getAttribute("src") !== src) img.src = src; else mz.fit();
    mz.querySelector('[data-z="1"]').focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-zoom-map]");
    if (b) { e.preventDefault(); mapZoom(b.dataset.zoomMap, b.dataset.zoomAlt, b); }
  });
  function igRowHTML(c, i) {
    var gsAll = garmentsOf(c.id).filter(function (g) { return g.views.truoc && g.views.truoc.src; });
    var cover = gsAll.find(function (g) { return g.kind !== "hien-vat"; }) || gsAll[0];
    var es = c.entries.slice();
    if (c.scale) es.sort(function (a, b) { var x = entryStart(a), y = entryStart(b); return (x == null ? -1e9 : x) - (y == null ? -1e9 : y); });
    var gantt = c.scale && overlaps(c);
    return '<section class="ig-row' + (i % 2 ? " rev" : "") + '" id="igc-' + c.id + '" data-ch="' + c.id + '"' + (cover ? ' style="--tint:' + cover.tint + '"' : "") + ">" +
      '<div class="ig-line">' +
        '<div class="ig-flag"><span class="roman">' + c.roman + "</span>" +
          "<h2>" + esc(c.title) + "</h2>" +
          '<p class="ig-range">' + esc(c.rangeLabel) + "</p>" +
          '<p class="ig-count">' + c.entries.length + " mốc · " + gsAll.length + " bộ</p>" +
          (gsAll.length ? '<a href="' + href("bo-suu-tap", { chuong: c.id }) + '">Xem bộ sưu tập</a>' : "") +
          (gantt ? '<button type="button" class="ig-gbtn" data-gantt="' + c.id + '" aria-expanded="false" aria-controls="igg-' + c.id + '">Các giai đoạn cùng thời</button>' : "") +
          (flagsOf(c.id).length ? flagsHTML(flagsOf(c.id)) : (NV.flagGaps && NV.flagGaps[c.id] ? '<p class="ig-noflag">' + esc(NV.flagGaps[c.id]) + "</p>" : "")) +
        "</div>" +
        '<ol class="ig-track' + (mapsOf(c.id).length ? " has-maps" : "") + '">' + es.map(function (e) {
          var gs = garmentsOf(c.id, e.id).filter(function (g) { return g.views.truoc && g.views.truoc.src; });
          var rg = e.region && region(e.region);
          var em = mapsOf(c.id, e.id);
          return '<li class="ig-stop' + (gs.length ? " has" : "") + (e.turning ? " turning" : "") + (em.length ? " has-map" : "") + '" data-entry="' + e.id + '">' +
            (em.length ? '<button type="button" class="ig-mchip" data-map-pop="' + em[0].id + '" data-pop-entry="' + e.id + '" aria-label="Xem bản đồ ' + esc(e.name) + ' (' + em.length + ' bản)">' +
              '<img src="' + mapSrc(em[0]) + '" alt="" loading="lazy"><span>' + esc(em[0].year) + (em.length > 1 ? " <i>+" + (em.length - 1) + "</i>" : "") + "</span></button>" : '<span class="ig-mchip-sp" aria-hidden="true"></span>') +
            '<button type="button" data-ch="' + c.id + '" data-entry="' + e.id + '" aria-expanded="false" aria-controls="igd-' + c.id + '">' +
              '<span class="ig-thumbs' + (gs.length ? "" : " empty") + '">' + thumbs(gs) + "</span>" +
              '<span class="ig-year">' + esc(shortDate(e)) + "</span>" +
              '<span class="ig-dot" aria-hidden="true"></span>' +
              '<span class="ig-name">' + esc(e.name) + "</span>" +
              '<span class="ig-type">' + esc(NV.entryTypes[e.type] || "") + (rg ? " · " + esc(rg.name) : "") + "</span>" +
            "</button></li>";
        }).join("") + "</ol>" +
      "</div>" +
      '<div class="ig-detail" id="igd-' + c.id + '" hidden></div>' +
      (gantt ? igGantt(c).replace('<details class="ig-gantt"', '<details class="ig-gantt" id="igg-' + c.id + '"') : "") +
    "</section>";
  }
  /* nút "Các giai đoạn cùng thời": mở bảng chi tiết của chương (bản đồ + dải thời gian tô cùng màu + cờ), chọn sẵn mốc đầu có bản đồ */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".ig-gbtn"); if (!b) return;
    var row = b.closest(".ig-row"), c = chapter(b.dataset.gantt); if (!c) return;
    if (row.classList.contains("active") && row.querySelector(".ig-stop.on")) { igOpen(c.id, null, true); return; }
    var es = c.entries.filter(barOf).sort(function (x, y) { return entryStart(x) - entryStart(y); });
    var en = es.find(function (x) { return mapsOf(c.id, x.id).length; }) || es[0] || c.entries[0];
    igOpen(c.id, en.id, true);
    var g = row.querySelector(".ig-detail .ig-gantt") || row.querySelector(".ig-detail");
    if (g) setTimeout(function () { g.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "center" }); }, 60);
  });
  function flagsOf(chId, entryId) {
    return (NV.flags || []).filter(function (f) { return f.chapter === chId && (!entryId || f.entry === entryId); });
  }
  function flagsHTML(fs, big) {
    if (!fs.length) return "";
    return '<div class="ig-flags' + (big ? " big" : "") + '">' + fs.map(function (f) {
      return '<figure class="' + (f.conf === "phuc-dung" ? "phuc-dung" : "su-lieu") + '" title="' + esc(f.name + " · " + f.years + (f.conf === "phuc-dung" ? " · bản dựng lại" : "")) + '">' +
        '<img src="' + esc(f.src) + '" alt="' + esc(f.name) + '" loading="lazy">' +
        (big ? "<figcaption><b>" + esc(f.name) + "</b><span>" + esc(f.years) + "</span>" + (f.note ? "<small>" + esc(f.note) + "</small>" : "") + "</figcaption>" : "") +
        "</figure>";
    }).join("") + "</div>";
  }
  function igGantt(c, cur) {
    var s = c.scale, span = s[1] - s[0];
    return '<details class="ig-gantt' + (cur ? " in-detail" : "") + '" open><summary>Các giai đoạn cùng thời <small>· các triều đại, thế lực, vùng đất tồn tại song song</small></summary>' +
      '<div class="ig-g-axis" aria-hidden="true"><span>' + yr(s[0]) + "</span><span>" + yr(s[1]) + "</span></div>" +
      c.entries.map(function (e, i) { return [e, i]; }).sort(function (x, y) { var a = entryStart(x[0]), b = entryStart(y[0]); return (a == null ? 1e9 : a) - (b == null ? 1e9 : b) || x[1] - y[1]; }).map(function (q) { return q[0]; }).map(function (e) {
        var b = barOf(e); if (!b) return "";
        var l = Math.max(0, (b[0] - s[0]) / span * 100), r = Math.min(100, (b[1] - s[0]) / span * 100);
        var gs = garmentsOf(c.id, e.id).length;
        var fl = cur ? flagsOf(c.id, e.id) : [];
        return '<div class="ig-g-row' + (cur === e.id ? " cur" : "") + '"' + (cur ? ' data-entry="' + e.id + '"' : "") + '><span class="ig-g-name">' + (cur ? '<i class="ig-g-sw" hidden></i>' : "") + esc(e.name) +
          (fl.length ? '<span class="ig-g-flags">' + fl.map(function (f) { return '<img src="' + esc(f.src) + '" alt="' + esc(f.name) + '" title="' + esc(f.name + " · " + f.years) + '" loading="lazy">'; }).join("") + "</span>" : "") + '</span><span class="ig-g-track"><span class="ig-g-bar' + (gs ? " has" : "") + (e.continues ? " cont" : "") + '" style="left:' + l + "%;width:" + Math.max(0.8, r - l) + '%"></span></span></div>';
      }).join("") + "</details>";
  }
  var narrow = window.matchMedia("(max-width: 759px)");
  function igOpen(chId, entryId, push) {
    var chk = chId && chapter(chId);
    if (!chk) chId = null;
    if (entryId && !(chk && chk.entries.some(function (x) { return x.id === entryId; }))) entryId = null;
    app.querySelectorAll(".ig-row").forEach(function (row) {
      var on = row.dataset.ch === chId;
      row.classList.toggle("active", on);
      var gb = row.querySelector(".ig-gbtn"); if (gb) gb.setAttribute("aria-expanded", String(on && !!entryId));
      var det = row.querySelector(".ig-detail");
      row.querySelectorAll(".ig-stop").forEach(function (st) {
        var o = on && st.dataset.entry === entryId;
        st.classList.toggle("on", o);
        st.querySelector("button").setAttribute("aria-expanded", o ? "true" : "false");
      });
      if (on && entryId) {
        var c = chapter(chId), e = c.entries.find(function (x) { return x.id === entryId; });
        var gs = garmentsOf(chId, entryId).filter(function (g) { return g.views.truoc && g.views.truoc.src; });
        det.innerHTML =
          '<div class="ig-d-head"><div><h3>' + esc(e.name) + '</h3><p class="ig-d-meta">' + esc(NV.entryTypes[e.type] || "") + " · " + esc(fmtDate(e.date)) + (e.region && region(e.region) ? " · " + esc(region(e.region).name) : "") + "</p></div>" +
          '<button type="button" class="x" data-close>Đóng</button></div>' +
          (noteOf(e) ? '<p class="ig-d-sum">' + esc(noteOf(e)) + "</p>" : "") +
          flagsHTML(flagsOf(chId, entryId), true) +
          (function () {
            var mf = mapFigHTML(chId, entryId), gt = c.scale ? igGantt(c, entryId) : "";
            var fl = flagsOf(chId);
            var fh = fl.length ? '<div class="ig-d-flagset"><p class="ig-d-flagset-h">Cờ trong chương</p><div>' + fl.map(function (f) {
              return '<button type="button" data-flag-entry="' + f.entry + '"' + (f.entry === entryId ? ' class="cur"' : "") + '><img src="' + esc(f.src) + '" alt="" loading="lazy"><span><b>' + esc(f.name) + "</b>" + esc(f.years) + (f.conf === "phuc-dung" ? " · hình vẽ đời nay" : "") + "</span></button>";
            }).join("") + "</div></div>" : "";
            var right = gt || fh ? '<div class="ig-d-side">' + gt + fh + "</div>" : "";
            return mf || right ? '<div class="ig-d-media' + (mf && right ? " two" : "") + '">' + mf + right + "</div>" : "";
          })() +
          (e.turning ? "<p>Mốc chuyển sang chương sau.</p>" : "") +
          (e.continues ? "<p>Nhánh này còn tiếp ở các thế kỷ sau, sẽ nối dài khi có tư liệu.</p>" : "") +
          (gs.length
            ? '<div class="ig-d-cards">' + gs.map(function (g) {
                return '<a href="' + href("bo/" + g.id) + '" data-g="' + g.id + '" style="--tint:' + g.tint + '">' + mediaHTML(g, views(g)[0]) +
                  "<b>" + esc(g.title) + "</b><span>" + esc(classLabel(g) || NV.kinds[g.kind] || "") + "</span></a>";
              }).join("") + "</div>"
            : '<p class="ig-d-empty">Mục này chưa có ảnh trang phục trong triển lãm. Tên vẫn ở đây để giữ mạch thời gian.</p>');
        det.hidden = false;
        mapInline(det, mapsOf(chId, entryId));
        var stop = row.querySelector('.ig-stop[data-entry="' + entryId + '"]');
        if (narrow.matches && stop) { stop.appendChild(det); if (push) det.scrollIntoView({ block: "nearest", behavior: reduce.matches ? "auto" : "smooth" }); }
        else row.querySelector(".ig-line").after(det);
        det.querySelector("[data-close]").addEventListener("click", function () { igOpen(chId, null, true); });
      } else { det.hidden = true; det.innerHTML = ""; }
    });
    app.querySelectorAll("[data-jump]").forEach(function (a) { if (a.dataset.jump === chId) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    igLink();
    if (push && !igHome) go(href("dong-thoi-gian" + (chId ? "/" + chId + (entryId ? "/" + entryId : "") : "")), { replace: true });
  }

  /* ================= BỘ SƯU TẬP ================= */
  function viewGallery(q) {
    document.title = "Bộ sưu tập · Lược Sử Việt";
    var kind = NV.kinds[q.loai] ? q.loai : "nam", ch = chapter(q.chuong), entry = q.muc, kv = q.khu;
    var withImg = NV.chapters.filter(function (c) { return garmentsOf(c.id).length; });
    var without = NV.chapters.filter(function (c) { return !garmentsOf(c.id).length; });
    var tang = (NV.classes || {})[q.tang] ? q.tang : "";
    var pool = garmentsOf(ch && ch.id), list = pool.filter(function (g) { return g.kind === kind && (!entry || g.entry === entry) && (!kv || g.region === kv) && (!tang || g["class"] === tang); });
    function link(over) { var n = { chuong: q.chuong, muc: q.muc, loai: kind, khu: q.khu, tang: tang }; Object.keys(over).forEach(function (k) { n[k] = over[k]; }); return href("bo-suu-tap", n); }
    function chip(label, h, on) { return '<a class="chip" href="' + h + '"' + (on ? ' aria-current="true"' : "") + ">" + label + "</a>"; }

    var entries = ch ? ch.entries.filter(function (e) { return garmentsOf(ch.id, e.id).length; }) : [];
    var regs = ch ? NV.regions.filter(function (r) { return ch.entries.some(function (e) { return e.region === r.id; }) && (ch.groupBy === "region" || ch.entries.some(function (e) { return e.type === "khu-vuc" && e.region === r.id; })); }) : [];

    app.innerHTML =
      '<section class="gal"><header class="gal-head"><h1>Bộ sưu tập</h1>' +
        '<div class="tabs" role="group" aria-label="Loại">' + Object.keys(NV.kinds).map(function (k) {
          return '<a class="tab" href="' + link({ loai: k }) + '"' + (k === kind ? ' aria-current="true"' : "") + ">" + NV.kinds[k] + "</a>";
        }).join("") + "</div></header>" +
        '<nav class="filters" aria-label="Lọc theo chương">' +
          '<div class="chips">' + chip("Tất cả", link({ chuong: "", muc: "", khu: "" }), !ch) + withImg.map(function (c) {
            return chip('<span class="roman">' + c.roman + "</span> " + esc(c.short || c.title), link({ chuong: c.id, muc: "", khu: "" }), ch && ch.id === c.id);
          }).join("") + "</div>" +
          (entries.length > 1 ? '<div class="chips sub">' + chip("Cả chương", link({ muc: "" }), !entry) + entries.map(function (e) { return chip(esc(e.name), link({ muc: e.id }), entry === e.id); }).join("") + "</div>" : "") +
          '<div class="chips sub" aria-label="Tầng lớp">' + chip("Mọi tầng lớp", link({ tang: "" }), !tang) + Object.keys(NV.classes || {}).filter(function (c) { return pool.some(function (g) { return g.kind === kind && g["class"] === c; }); }).map(function (c) { return chip(esc(NV.classes[c]), link({ tang: c }), tang === c); }).join("") + "</div>" +
          (regs.length > 1 ? '<div class="chips sub" aria-label="Khu vực">' + chip("Mọi khu vực", link({ khu: "" }), !kv) + regs.map(function (r) { return chip(esc(r.name), link({ khu: r.id }), kv === r.id); }).join("") + "</div>" : "") +
        "</nav>" +
        (list.length
          ? '<div class="grid">' + list.map(cardHTML).join("") + "</div>"
          : '<p class="empty">Chưa có ảnh ' + NV.kinds[kind].toLowerCase() + " cho lựa chọn này. " +
            (pool.length ? '<a href="' + link({ loai: pool[0].kind, muc: "", khu: "" }) + '">Xem ' + NV.kinds[pool[0].kind].toLowerCase() + " của chương</a>" : "") + "</p>") +
        (ch && ch.compare && garment(ch.compare[0]) ? '<a class="cmp-link" href="' + href("doi-chieu", { a: ch.compare[0], b: ch.compare[1], ct: ch.compare[2] }) + '">Đối chiếu hai bộ trong chương này</a>' : "") +
        (!ch && without.length ? '<p class="gal-note">' + without.map(function (c) { return "Chương " + c.roman; }).join(" và ") + ' chưa có ảnh. <a href="#/dong-thoi-gian">Các mốc vẫn có trong dòng thời gian</a>.</p>' : "") +
        (ch && ch.last ? endHTML() : "") +
      "</section>";
  }
  function cardHTML(g) {
    return '<a class="card" href="' + href("bo/" + g.id) + '" data-morph data-g="' + g.id + '" style="--tint:' + g.tint + '">' + mediaHTML(g, views(g)[0]) +
      '<span class="card-cap"><b>' + esc(g.title) + "</b><span>" + esc(g.subtitle) + "</span></span>" + (classLabel(g) ? '<span class="card-class">' + esc(classLabel(g)) + "</span>" : "") + "</a>";
  }
  function endHTML() {
    return '<div class="end"><p>Triển lãm khép lại ở năm 1975.</p><a href="#/dong-thoi-gian">Về mục lục</a><a href="#/bo-suu-tap">Chọn chương khác</a></div>';
  }

  /* ================= TRANG XEM BỘ ĐỒ ================= */
  var cur = null; /* { g, view, detail } */
  function viewGarment(g, q) {
    lastGarment = g.id;
    var vs = views(g), view = vs.indexOf(q.mat) > -1 ? q.mat : vs[0], c = chapter(g.chapter), e = entryOf(g), pair = g.pair && garment(g.pair);
    cur = { g: g, view: view, detail: null };
    document.title = g.title + ", " + g.subtitle + " · Lược Sử Việt";
    var order = NV.garments.filter(function (x) { return x.kind === g.kind; }), i = order.indexOf(g), prev = order[i - 1], next = order[i + 1];
    var note = (NV.notes || {})[g.id];
    var hasNotes = !!(note || g.description || (g.sources && g.sources.length));
    var single = vs.length < 2;
    var board = (NV.boards || {})[g.id];

    app.innerHTML =
      '<article class="g' + (single ? " single" : "") + '" style="--tint:' + g.tint + ";--motif:" + NV.motifURI(g).replace(/"/g, "'") + '">' +
        '<a class="back" data-back href="' + href("bo-suu-tap", { chuong: g.chapter, loai: g.kind }) + '">Bộ sưu tập' + (c ? " · Chương " + c.roman : "") + "</a>" +
        '<div class="g-grid">' +
          '<div class="stage"><div class="frame" id="frame" style="aspect-ratio:' + g.ratio[0] + "/" + g.ratio[1] + '"><div class="layer" style="view-transition-name:garment">' + mediaHTML(g, view, true) + "</div></div></div>" +
          '<div class="g-side" id="side">' +
            "<h1>" + esc(g.title) + "</h1>" +
            '<p class="g-sub">' + esc(g.subtitle) + (e && e.date ? " · " + esc(fmtDate(e.date)) : "") + "</p>" +
            (classLabel(g) ? '<p class="g-class">' + esc(classLabel(g)) + "</p>" : "") +
            '<div class="diem" aria-hidden="true"></div>' +
            (pair ? '<div class="seg" role="group" aria-label="Nam hoặc nữ">' + [g, pair].sort(function (a) { return a.kind === "nam" ? -1 : 1; }).map(function (x) {
              return x === g ? '<span class="seg-i" aria-current="true">' + (x.kind === "nam" ? "Nam" : "Nữ") + "</span>" : '<a class="seg-i" href="' + href("bo/" + x.id) + '">' + (x.kind === "nam" ? "Nam" : "Nữ") + "</a>";
            }).join("") + "</div>" : "") +
            (single && !board ? "" : '<div class="seg" role="group" aria-label="Góc nhìn">' + (single ? "" : vs.map(function (v) {
              return '<button class="seg-i" type="button" data-view="' + v + '" aria-pressed="' + (v === view) + '">' + NV.viewNames[v] + "</button>";
            }).join("")) + (board ? '<button class="seg-i seg-bang" type="button" data-zoom-map="' + esc(img(board)) + '" data-zoom-alt="' + esc("Bảng gốc không cắt: " + g.title) + '" title="Xem nguyên bảng ảnh, không cắt">Toàn bảng</button>' : "") + "</div>") +
            (g.details.length ? '<h2 class="g-h2">Chi tiết</h2><div class="tiles">' + g.details.map(function (d) {
              return '<button class="tile" type="button" data-detail="' + d.id + '">' + cropHTML(g, d) + "<span>" + esc(d.name) + "</span></button>";
            }).join("") + "</div>" : "") +
            '<div class="detail" id="detail" hidden role="dialog" aria-modal="false" aria-labelledby="detail-name"></div>' +
          "</div>" +
        "</div>" +
        (hasNotes ? '<section class="notes"><h2 class="notes-h">Mô tả theo tư liệu</h2>' +
          (note
            ? (note.lead ? '<p class="lead">' + esc(note.lead) + "</p>" : "") +
              (note.parts && note.parts.length ? '<dl class="parts">' + note.parts.map(function (p) { return "<div><dt>" + esc(p[0]) + "</dt><dd>" + esc(p[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
              (note.ai ? '<p class="ai"><b>Chi tiết dựng thêm trên ảnh.</b> ' + esc(note.ai) + "</p>" : "") +
              (note.sources && note.sources.length ? '<h3 class="g-h2">Nguồn</h3><ul class="src">' + note.sources.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" : "")
            : (g.description ? '<p class="desc">' + esc(g.description) + "</p>" : "") +
              (g.sources && g.sources.length ? '<ul class="src">' + g.sources.map(function (s) { return "<li>" + (s.url ? '<a href="' + esc(s.url) + '" rel="noopener">' + esc(s.label) + "</a>" : esc(s.label)) + "</li>"; }).join("") + "</ul>" : "")) +
          "</section>" : "") +
        '<nav class="pn" aria-label="Bộ trước và sau">' +
          (prev ? '<a href="' + href("bo/" + prev.id) + '"><small>Trước</small>' + esc(prev.title + ", " + prev.subtitle) + "</a>" : "<span></span>") +
          (next ? '<a class="pn-next" href="' + href("bo/" + next.id) + '"><small>Tiếp</small>' + esc(next.title + ", " + next.subtitle) + "</a>" : "<span></span>") +
        "</nav>" +
        (!next && c && c.last ? endHTML() : "") +
      "</article>" +
      '<div class="scrim" id="scrim" hidden></div>';

    app.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { setView(b.dataset.view); }); });
    app.querySelectorAll("[data-detail]").forEach(function (b) { b.addEventListener("click", function () { openDetail(b.dataset.detail, b); }); });
    document.getElementById("scrim").addEventListener("click", function () { closeDetail(); });
    if (q.ct && g.details.some(function (d) { return d.id === q.ct; })) openDetail(q.ct, null, true);
  }
  function syncURL() {
    if (!cur) return;
    go(href("bo/" + cur.g.id, { mat: cur.view !== views(cur.g)[0] ? cur.view : "", ct: cur.detail || "" }), { replace: true });
  }
  function setView(v, silent) {
    if (!cur || v === cur.view || !cur.g.views[v]) return;
    cur.view = v;
    var frame = document.getElementById("frame"), old = frame.querySelector(".layer");
    var neu = document.createElement("div"); neu.className = "layer"; neu.innerHTML = mediaHTML(cur.g, v, true);
    frame.appendChild(neu);
    if (reduce.matches || !neu.animate) old.remove();
    else {
      neu.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
      old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-out" }).onfinish = function () { old.remove(); };
    }
    app.querySelectorAll("[data-view]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.view === v ? "true" : "false"); });
    if (!silent) syncURL();
  }
  var detailFrom = null;
  function openDetail(id, fromEl, instant) {
    var g = cur.g, d = g.details.find(function (x) { return x.id === id; }); if (!d) return;
    if (d.view !== cur.view) setView(d.view, true);
    var was = cur.detail; cur.detail = id; detailFrom = fromEl || app.querySelector('[data-detail="' + id + '"]');
    var panel = document.getElementById("detail"), idx = g.details.indexOf(d), n = g.details.length;
    panel.innerHTML =
      '<div class="detail-bar"><h2 id="detail-name">' + esc(d.name) + '</h2><button type="button" class="x" id="detail-x" aria-label="Đóng cận cảnh">Đóng</button></div>' +
      '<div class="detail-img">' + cropHTML(g, d) + "</div>" +
      '<div class="detail-foot"><span class="diem" aria-hidden="true"></span>' +
        (n > 1 ? '<button type="button" id="detail-prev" aria-label="Chi tiết trước">Trước</button><span>' + (idx + 1) + " / " + n + '</span><button type="button" id="detail-next" aria-label="Chi tiết sau">Sau</button>' : "") + "</div>";
    panel.hidden = false; document.getElementById("scrim").hidden = false;
    document.body.classList.add("detail-open");
    document.getElementById("detail-x").addEventListener("click", function () { closeDetail(); });
    if (n > 1) {
      document.getElementById("detail-prev").addEventListener("click", function () { openDetail(g.details[(idx + n - 1) % n].id, null, true); });
      document.getElementById("detail-next").addEventListener("click", function () { openDetail(g.details[(idx + 1) % n].id, null, true); });
    }
    app.querySelectorAll(".tile").forEach(function (t) { t.classList.toggle("on", t.dataset.detail === id); });
    var mobile = window.matchMedia("(max-width: 859px)").matches;
    if (!instant && !was && !reduce.matches && panel.animate) {
      if (mobile) panel.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" });
      else if (detailFrom) {
        var a = detailFrom.getBoundingClientRect(), b = panel.getBoundingClientRect();
        panel.animate([
          { transformOrigin: "0 0", transform: "translate(" + (a.left - b.left) + "px," + (a.top - b.top) + "px) scale(" + a.width / b.width + "," + a.height / b.height + ")", opacity: 0.4 },
          { transformOrigin: "0 0", transform: "none", opacity: 1 }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" });
      }
    }
    document.getElementById("detail-x").focus({ preventScroll: true });
    syncURL();
  }
  function closeDetail(silent) {
    var panel = document.getElementById("detail");
    document.body.classList.remove("detail-open");
    if (!panel || panel.hidden) return;
    panel.hidden = true; var sc = document.getElementById("scrim"); if (sc) sc.hidden = true;
    app.querySelectorAll(".tile.on").forEach(function (t) { t.classList.remove("on"); });
    if (cur) cur.detail = null;
    if (!silent) { if (detailFrom && document.contains(detailFrom)) detailFrom.focus({ preventScroll: true }); syncURL(); }
  }
  document.addEventListener("keydown", function (e) {
    if (!cur || !cur.detail) return;
    if (e.key === "Escape") { e.preventDefault(); closeDetail(); }
    else if (e.key === "ArrowRight") { var n = document.getElementById("detail-next"); if (n) n.click(); }
    else if (e.key === "ArrowLeft") { var p = document.getElementById("detail-prev"); if (p) p.click(); }
  });

  /* ================= ĐỐI CHIẾU ================= */
  function viewCompare(q) {
    document.title = "Đối chiếu · Lược Sử Việt";
    var a = garment(q.a) || NV.garments[1], b = garment(q.b) || NV.garments[2];
    var shared = a.details.filter(function (d) { return b.details.some(function (x) { return x.id === d.id; }); });
    var ct = shared.some(function (d) { return d.id === q.ct; }) ? q.ct : "";
    var vs = views(a).filter(function (v) { return b.views[v]; }), view = vs.indexOf(q.mat) > -1 ? q.mat : vs[0];
    function link(over) { var n = { a: a.id, b: b.id, ct: ct, mat: view === vs[0] ? "" : view }; Object.keys(over).forEach(function (k) { n[k] = over[k]; }); return href("doi-chieu", n); }
    function opts(sel) { return NV.garments.filter(function (g) { return g.kind !== "hien-vat"; }).map(function (g) { return '<option value="' + g.id + '"' + (g === sel ? " selected" : "") + ">" + esc(g.subtitle + " · " + g.title) + "</option>"; }).join(""); }
    function side(g, key) {
      var d = ct && g.details.find(function (x) { return x.id === ct; });
      return '<div class="cmp-col" style="--tint:' + g.tint + '"><label class="cmp-pick"><span class="vh">Bộ ' + key.toUpperCase() + '</span><select data-pick="' + key + '">' + opts(g) + "</select></label>" +
        '<div class="frame cmp-frame">' + (d ? cropHTML(g, { id: d.id, name: d.name, view: view, region: d.region, src: d.view === view ? d.src : null }) : mediaHTML(g, view, true)) + "</div>" +
        '<a class="cmp-open" href="' + href("bo/" + g.id) + '">Mở ' + esc(g.title.toLowerCase() + ", " + g.subtitle) + "</a></div>";
    }
    app.innerHTML =
      '<section class="cmp"><a class="back" data-back href="' + href("bo-suu-tap", { chuong: a.chapter }) + '">Bộ sưu tập</a><h1>Đối chiếu</h1>' +
        '<div class="cmp-ctl"><div class="seg" role="group" aria-label="Vùng xem">' +
          '<a class="seg-i" href="' + link({ ct: "" }) + '"' + (!ct ? ' aria-current="true"' : "") + ">Toàn thân</a>" +
          shared.map(function (d) {
            var other = b.details.find(function (x) { return x.id === d.id; }).name;
            var label = other === d.name ? d.name : d.name.split(" ")[0];   /* hai bộ đặt tên khác nhau: dùng tên chung (Mũ, Hia…) */
            return '<a class="seg-i" href="' + link({ ct: d.id }) + '"' + (ct === d.id ? ' aria-current="true"' : "") + ">" + esc(label) + "</a>";
          }).join("") + "</div>" +
          (vs.length > 1 ? '<div class="seg" role="group" aria-label="Góc nhìn">' + vs.map(function (v) { return '<a class="seg-i" href="' + link({ mat: v === vs[0] ? "" : v }) + '"' + (v === view ? ' aria-current="true"' : "") + ">" + NV.viewNames[v] + "</a>"; }).join("") + "</div>" : "") +
        "</div>" +
        '<div class="cmp-grid">' + side(a, "a") + side(b, "b") + "</div></section>";
    app.querySelectorAll("[data-pick]").forEach(function (s) {
      s.addEventListener("change", function () { var o = {}; o[s.dataset.pick] = s.value; o.ct = ""; go(link(o), { replace: true }); render(); });
    });
    /* các nút trong trang đối chiếu thay địa chỉ tại chỗ, không chất thêm lịch sử */
    app.querySelectorAll(".cmp-ctl a").forEach(function (l) { l.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); go(l.getAttribute("href"), { replace: true }); render(); }); });
  }

  window.addEventListener("hashchange", function () { if (!history.state) { history.replaceState({ k: ++keySeq }, ""); render(); window.scrollTo(0, 0); } });
  render();
})();
