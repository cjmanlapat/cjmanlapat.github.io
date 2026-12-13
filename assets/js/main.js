/* =====================================================================
   PORTFOLIO ENGINE
   Reads everything from content.js and builds the pages.
   You normally don't need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var icon = function (name, cls) { return '<svg class="ic ' + (cls || "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var list = function (a) { return Array.isArray(a) ? a : []; };
  var ext = function (url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""; };
  var tagsHTML = function (arr) { return list(arr).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join(""); };

  var GALLERY = {};
  list(S.gallery).forEach(function (m) { GALLERY[m.id] = m; });
  function resolveImg(x) {
    if (typeof x === "string") {
      var m = GALLERY[x];
      return m ? { src: m.src, thumb: m.thumb || m.src, caption: m.title + (m.caption ? " — " + m.caption : "") } : null;
    }
    if (x && x.src) return { src: x.src, thumb: x.thumb || x.src, caption: x.caption || "" };
    return null;
  }

  /* ------------------------------------------------------------------ */
  /* 1. FILL IN CONTENT                                                  */
  /* ------------------------------------------------------------------ */
  function renderBasics() {
    $$('[data-bind="name"]').forEach(function (el) { el.textContent = S.name || ""; });
    $$('[data-bind="initials"]').forEach(function (el) { el.textContent = S.initials || ""; });
    $("#year").textContent = new Date().getFullYear();

    var badge = $("#hero-badge");
    if (S.availability) badge.textContent = S.availability; else badge.remove();
    $("#hero-roles").innerHTML = list(S.roles).map(function (r) { return "<span>" + esc(r) + "</span>"; }).join("");

    // quote: last sentence in italic accent on the About page
    if (S.quote) {
      $("#hero-quote").textContent = S.quote;
      var bits = S.quote.match(/[^.!?]+[.!?]*/g) || [S.quote];
      var last = bits.pop();
      $("#about-quote").innerHTML = bits.map(esc).join("") + "<em>" + esc(last) + "</em>";
    } else { $("#hero-quote").remove(); $("#about-quote").remove(); }

    var resume = $("#hero-resume");
    if (S.resume) { resume.href = S.resume; resume.setAttribute("download", S.resume.split("/").pop()); } else resume.remove();

    // Intro with icon tags: {icon|words}
    $("#intro").innerHTML = list(S.intro).map(function (para, n) {
      var html = esc(para).replace(/\{([a-z]+)\|([^}]+)\}/g, function (_, ic, words) {
        return '<span class="pill' + (n % 2 ? " warm" : "") + '">' + icon(ic) + words + "</span>";
      });
      return "<p>" + html + "</p>";
    }).join("");
  }

  function initPortrait() {
    var fig = $("#portrait"), img = $("#portrait-color");
    if (!S.photo) { fig.remove(); return; }
    img.src = S.photo;
    function at(e) {
      var r = fig.getBoundingClientRect();
      fig.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      fig.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }
    var t0 = 0, sx = 0, sy = 0, moved = false, hideT = null;
    fig.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { at(e); fig.classList.add("lens"); } });
    fig.addEventListener("pointermove", function (e) {
      at(e);
      if (e.pointerType !== "mouse" && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 8) moved = true;
    });
    fig.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") fig.classList.remove("lens"); });
    // Touch: press shows the lens under the finger, dragging moves it, a quick tap reveals the whole photo
    fig.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse") return;
      clearTimeout(hideT); t0 = Date.now(); sx = e.clientX; sy = e.clientY; moved = false;
      at(e); fig.classList.remove("full"); fig.classList.add("lens");
    });
    function release(e, cancelled) {
      if (e.pointerType === "mouse") return;
      var tap = !cancelled && !moved && Date.now() - t0 < 300;
      fig.classList.remove("lens");
      if (tap) { at(e); fig.classList.add("full"); hideT = setTimeout(function () { fig.classList.remove("full"); }, 3500); }
    }
    fig.addEventListener("pointerup", function (e) { release(e, false); });
    fig.addEventListener("pointercancel", function (e) { release(e, true); });
    fig.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    fig.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fig.classList.toggle("full"); } });
  }

  function socialLinks() {
    var names = { linkedin: "linkedin", instagram: "instagram", github: "github", email: "email" };
    return Object.keys(S.socials || {}).filter(function (k) { return S.socials[k]; }).map(function (k) {
      var url = S.socials[k];
      return '<a href="' + esc(url) + '"' + ext(url) + ">" + esc(names[k] || k) + " <span>↗</span></a>";
    }).join("");
  }
  function renderSocials() {
    $("#hero-links").innerHTML = socialLinks();
    $("#footer-links").innerHTML = socialLinks();
  }

  function renderStats() {
    var stats = list(S.stats);
    if (!stats.length) { $("#stats").remove(); return; }
    $("#stats").innerHTML = stats.map(function (s) {
      var inner = '<div class="stat-value"><span class="num" data-to="' + Number(s.value || 0) + '">0</span><span class="suffix">' + esc(s.suffix) + '</span></div><div class="stat-label">' + esc(s.label) + "</div>";
      return s.link ? '<a class="stat" href="' + esc(s.link) + '"' + ext(s.link) + ">" + inner + "</a>" : '<div class="stat">' + inner + "</div>";
    }).join("");
  }

  function renderAbout() {
    var a = S.about || {};
    $("#about-body").innerHTML = list(a.paragraphs).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("#facts").innerHTML = list(a.facts).map(function (f) { return '<div class="fact"><dt>' + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>"; }).join("");
    var edu = list(S.education);
    if (edu.length) {
      $("#education").innerHTML = edu.map(function (e) {
        return '<li><span class="edu-deg">' + esc(e.degree) + '</span><span class="edu-years">' + esc(e.years) + '</span><span class="edu-school">' + esc(e.school) + "</span></li>";
      }).join("");
    } else { $("#education").previousElementSibling.remove(); $("#education").remove(); }
    $("#interests").innerHTML = list(S.interests).map(function (it) {
      return '<div class="interest card reveal"><span class="interest-icon">' + icon(it.icon || "spark") + "</span><span>" + esc(it.label) + "</span></div>";
    }).join("");
  }

  function renderStack() {
    $("#stack-intro").textContent = S.stackIntro || "";
    $("#stack-list").innerHTML = list(S.stack).map(function (sec) {
      var groups = list(sec.groups || [sec]);
      return '<section class="skill-section reveal">' + (sec.section ? '<h3 class="skill-section-title">' + esc(sec.section) + "</h3>" : "") + '<div class="stack" style="--cols:' + Math.min(groups.length, 3) + '">' +
        groups.map(function (g) { return '<div class="stack-group"><h4>' + esc(g.group) + '</h4><div class="chips">' + tagsHTML(g.items) + "</div></div>"; }).join("") + "</div></section>";
    }).join("");
  }

  function renderExperience() {
    $("#timeline").innerHTML = list(S.experience).map(function (j) {
      return '<li class="job card reveal"><div class="job-meta"><div class="job-date">' + esc(j.start) + " — " + esc(j.end) + '</div><h3 class="job-role">' + esc(j.role) + '</h3><div class="job-company">' + esc(j.company) + "</div>" +
        (j.location ? '<div class="job-loc">' + esc(j.location) + "</div>" : "") + '<div class="chips sm">' + tagsHTML(j.tools) + "</div></div>" +
        "<ul>" + list(j.points).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></li>";
    }).join("");
  }

  function renderProjects() {
    var projects = list(S.projects);
    $("#count-cases").textContent = projects.length;
    $("#projects-grid").innerHTML = projects.map(function (p, i) {
      return '<article class="project card reveal" tabindex="0" role="button" data-index="' + i + '" aria-label="Open project: ' + esc(p.title) + '">' +
        '<div class="project-media"><img src="' + esc(p.cover || (resolveImg(list(p.images)[0]) || {}).thumb || "") + '" alt="" loading="lazy" />' +
        (p.live ? '<a class="project-live" href="' + esc(p.live) + '" target="_blank" rel="noopener"><span class="dot"></span>' + esc(p.liveLabel || "Live dashboard") + " " + icon("external") + "</a>" : "") +
        '</div><div class="project-body"><div class="project-meta"><span class="cat">' + esc(p.category) + "</span><span>" + esc(p.period) + '</span></div><h3 class="project-title">' + esc(p.title) +
        '</h3><p class="project-summary">' + esc(p.summary) + '</p><div class="chips sm">' + tagsHTML(list(p.tools).slice(0, 4)) + '</div><span class="project-more">View case study ' + icon("arrow") + "</span></div></article>";
    }).join("");
  }

  function renderPublications() {
    var pubs = list(S.publications), box = $("#publications");
    box.innerHTML = pubs.map(function (p) {
      var url = p.url || (p.doi ? "https://doi.org/" + p.doi : "");
      var authors = esc(p.authors);
      if (p.highlight) authors = authors.split(esc(p.highlight)).join("<strong>" + esc(p.highlight) + "</strong>");
      var year = (String(p.date).match(/\d{4}/) || [""])[0];
      var cite = p.authors + " (" + year + "). " + p.title + ". " + p.journal + ", " + (p.volume || "") + ". https://doi.org/" + p.doi;
      return '<article class="paper card reveal">' +
        '<div class="paper-art" aria-hidden="true"><div class="sheet"><span class="sheet-badge">' + icon("check") + 'Peer-reviewed</span><span class="sheet-j">' + esc(p.journal) + '</span><span class="sheet-y">' + esc(year) + '</span><i></i><i></i><i class="s"></i><i></i><i class="s"></i></div><div class="paper-stamp">' + icon("book") + "<span>Published<br>research article</span></div></div>" +
        '<div class="paper-body"><div class="paper-type"><span class="j">' + esc(p.journal) + "</span><span>" + esc(p.type || "") + '</span></div><h3 class="paper-title">' + esc(p.title) + '</h3><p class="paper-authors">' + authors + "</p>" +
        (p.summary ? '<p class="paper-summary">' + esc(p.summary) + "</p>" : "") +
        '<dl class="paper-meta"><div><dt>Published</dt><dd>' + esc(p.date) + "</dd></div><div><dt>Volume</dt><dd>" + esc(p.volume) + "</dd></div><div><dt>DOI</dt><dd>" + esc(p.doi) + '</dd></div></dl><div class="paper-actions">' +
        (url ? '<a class="btn btn-primary btn-sm" href="' + esc(url) + '" target="_blank" rel="noopener">Read the paper ' + icon("external") + "</a>" : "") +
        (p.relatedProject ? '<button class="btn btn-ghost btn-sm" data-related="' + (p.relatedProject - 1) + '">Related project ' + icon("arrow") + "</button>" : "") +
        '<button class="btn btn-ghost btn-sm" data-cite="' + esc(cite) + '">' + icon("copy") + '<span>Copy citation</span></button></div></div></article>';
    }).join("");
    box.addEventListener("click", function (e) {
      var r = e.target.closest("[data-related]");
      if (r) { openProject(+r.getAttribute("data-related")); return; }
      var c = e.target.closest("[data-cite]");
      if (c) {
        var lbl = $("span", c);
        try { navigator.clipboard.writeText(c.getAttribute("data-cite")).then(function () { lbl.textContent = "Copied"; setTimeout(function () { lbl.textContent = "Copy citation"; }, 1600); }); } catch (err) {}
      }
    });
  }

  function renderContact() {
    var c = S.contact || {};
    $("#contact-heading").textContent = c.heading || "Get in Touch";
    $("#contact-text").textContent = c.text || "";
    var items = [];
    if (S.email) items.push('<li class="contact-item"><span class="ci-icon">' + icon("mail") + '</span><a class="ci-text" href="mailto:' + esc(S.email) + '"><small>Email</small><span class="v">' + esc(S.email) + '</span></a><button class="copy-btn" data-copy="' + esc(S.email) + '" aria-label="Copy email address" title="Copy">' + icon("copy") + "</button></li>");
    if (S.phone) items.push('<li><a class="contact-item" href="tel:' + esc(String(S.phone).replace(/\s+/g, "")) + '"><span class="ci-icon">' + icon("phone") + '</span><span class="ci-text"><small>Phone</small><span class="v">' + esc(S.phone) + "</span></span></a></li>");
    if (S.location) items.push('<li class="contact-item"><span class="ci-icon">' + icon("pin") + '</span><span class="ci-text"><small>Location</small><span class="v">' + esc(S.location) + "</span></span></li>");
    if (S.socials && S.socials.linkedin) items.push('<li><a class="contact-item" href="' + esc(S.socials.linkedin) + '" target="_blank" rel="noopener"><span class="ci-icon">' + icon("linkedin") + '</span><span class="ci-text"><small>LinkedIn</small><span class="v">in/' + esc(S.socials.linkedin.replace(/\/+$/, "").split("/").pop()) + "</span></span></a></li>");
    if (S.socials && S.socials.instagram) items.push('<li><a class="contact-item" href="' + esc(S.socials.instagram) + '" target="_blank" rel="noopener"><span class="ci-icon">' + icon("instagram") + '</span><span class="ci-text"><small>Instagram</small><span class="v">@' + esc(S.socials.instagram.replace(/\/+$/, "").split("/").pop()) + "</span></span></a></li>");
    $("#contact-list").innerHTML = items.join("");
  }

  /* ------------------------------------------------------------------ */
  /* 2. PAGES — the menu switches between full-screen pages              */
  /* ------------------------------------------------------------------ */
  var pages = [], current = -1, onPageShow = {};
  function pageIndex(id) { for (var i = 0; i < pages.length; i++) if (pages[i].id === id) return i; return -1; }

  function initPages() {
    pages = $$(".page");
    $("#pager-dots").innerHTML = pages.map(function (p, i) {
      return '<button class="pager-dot" data-i="' + i + '" aria-label="Go to ' + esc(p.getAttribute("data-title") || p.id) + '"></button>';
    }).join("");
    $$(".pager-dot").forEach(function (d) { d.addEventListener("click", function () { navigate(pages[+d.getAttribute("data-i")].id); }); });
    $("#pager-prev").addEventListener("click", function () { step(-1); });
    $("#pager-next").addEventListener("click", function () { step(1); });

    // any link to "#page" switches page instead of jumping
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute("href").slice(1);
      if (pageIndex(id) < 0) { if (id === "") e.preventDefault(); return; }
      e.preventDefault(); navigate(id);
    });
    window.addEventListener("popstate", fromHash);
    window.addEventListener("hashchange", fromHash);

    var header = $(".site-header");
    var pager = $(".pager");
    pages.forEach(function (p) {
      var lastY = 0;
      p.addEventListener("scroll", function () {
        if (!p.classList.contains("active")) return;
        var y = p.scrollTop, nearEnd = y + p.clientHeight >= p.scrollHeight - 60;
        header.classList.toggle("scrolled", y > 10);
        // hide the page switcher while reading down; show it when scrolling up or at the end
        if (y > lastY + 6 && y > 60 && !nearEnd) pager.classList.add("tucked");
        else if (y < lastY - 6 || nearEnd || y < 60) pager.classList.remove("tucked");
        lastY = y;
      }, { passive: true });
    });

    // keyboard: PageUp / PageDown (and arrows when nothing else is focused)
    document.addEventListener("keydown", function (e) {
      if ($$("dialog[open]").length || (window.DataHunt && window.DataHunt.active())) return;
      var t = e.target, typing = /input|textarea|select/i.test(t.tagName) || t.isContentEditable;
      if (typing) return;
      var free = t === document.body || t.classList.contains("page");
      if (e.key === "PageDown" || (free && e.key === "ArrowRight")) { e.preventDefault(); step(1); }
      if (e.key === "PageUp" || (free && e.key === "ArrowLeft")) { e.preventDefault(); step(-1); }
    });

    // mouse wheel / trackpad past the end of a page moves to the next page (desktop)
    var acc = 0, lastWheel = 0, locked = false;
    $(".pages").addEventListener("wheel", function (e) {
      if (e.ctrlKey || $$("dialog[open]").length || Math.abs(e.deltaX) > Math.abs(e.deltaY) || (window.DataHunt && window.DataHunt.active())) return;
      var now = Date.now(), gap = now - lastWheel; lastWheel = now;
      if (gap > 280) { acc = 0; locked = false; }
      if (locked) return;
      var p = pages[current]; if (!p) return;
      var atBottom = p.scrollTop + p.clientHeight >= p.scrollHeight - 2, atTop = p.scrollTop <= 1;
      if ((e.deltaY > 0 && atBottom) || (e.deltaY < 0 && atTop)) {
        acc += e.deltaY;
        if (Math.abs(acc) > 140) { var moved = step(acc > 0 ? 1 : -1); acc = 0; if (moved) locked = true; }
      } else acc = 0;
    }, { passive: true });
  }

  function navigate(id) {
    if (location.hash !== "#" + id) { try { history.pushState(null, "", "#" + id); } catch (e) {} }
    showPage(id);
  }
  function step(d) {
    var i = current + d; if (i < 0 || i >= pages.length) return false;
    navigate(pages[i].id); return true;
  }
  function fromHash() {
    var code = null; try { code = new URLSearchParams(location.search).get("code"); } catch (e) {}
    if (code && CODE_REQ[code]) {
      try { history.replaceState(null, "", location.pathname + "#contact"); } catch (e) {}
      requestCode(CODE_REQ[code]); return;
    }
    var h = location.hash.slice(1), m = h.match(/^project-(\d+)$/);
    if (m) { showPage("projects"); setTab("cases"); setTimeout(function () { openProject(+m[1] - 1, true); }, 350); return; }
    showPage(pageIndex(h) >= 0 ? h : "home");
  }

  function showPage(id) {
    var i = pageIndex(id); if (i < 0 || i === current) return;
    var forward = i > current, prev = pages[current], next = pages[i];
    document.body.classList.remove("menu-open");
    if (prev) {
      prev.style.setProperty("--leave", forward ? "-40px" : "40px");
      prev.classList.add("leaving"); prev.classList.remove("active");
      setTimeout(function () { prev.classList.remove("leaving"); }, 700);
    }
    next.style.setProperty("--enter", forward ? "40px" : "-40px");
    next.scrollTop = 0;
    var rev = $$(".reveal", next);
    rev.forEach(function (el) { el.classList.remove("in"); });
    next.classList.add("active");
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      rev.forEach(function (el, k) { el.style.setProperty("--d", Math.min(k * 0.07, 0.6) + "s"); el.classList.add("in"); });
    }); });
    current = i;
    $(".site-header").classList.remove("scrolled");
    $(".pager").classList.remove("tucked");
    $$("#nav a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-page") === id && !a.classList.contains("nav-cta")); });
    $$(".pager-dot").forEach(function (d, k) { d.classList.toggle("active", k === i); d.setAttribute("aria-current", k === i ? "page" : "false"); });
    $("#pager-label").textContent = (i + 1) + " / " + pages.length + "  ·  " + (next.getAttribute("data-title") || id);
    $("#pager-prev").disabled = i === 0;
    $("#pager-next").disabled = i === pages.length - 1;
    $(".page-progress span").style.transform = "scaleX(" + (pages.length > 1 ? i / (pages.length - 1) : 1) + ")";
    Object.keys(onPageShow).forEach(function (k) { onPageShow[k](id); });
  }

  /* ------------------------------------------------------------------ */
  /* 3. CAROUSEL — swipe track with dots (maps & certificates)           */
  /* ------------------------------------------------------------------ */
  function Carousel(root, opts) {
    opts = opts || {};
    var track = $(".car-track", root), dotsEl = $(".car-dots", root), slides = [], idx = 0, timer = null, hover = false, lastTouch = 0, active = false;
    function maxScroll() { return track.scrollWidth - track.clientWidth; }
    function pos(i) { return slides[i] ? slides[i].offsetLeft - slides[0].offsetLeft : 0; }
    function update() {
      if (!slides.length) return;
      var x = track.scrollLeft, best = 0, bd = Infinity;
      slides.forEach(function (s, i) { var d = Math.abs(pos(i) - x); if (d < bd) { bd = d; best = i; } });
      if (x >= maxScroll() - 4 && x > 0) best = slides.length - 1;
      idx = best;
      $$(".car-dot", dotsEl).forEach(function (d, i) { d.classList.toggle("active", i === idx); d.setAttribute("aria-selected", String(i === idx)); });
    }
    function goTo(i) { if (!slides.length) return; i = Math.max(0, Math.min(slides.length - 1, i)); track.scrollTo({ left: pos(i), behavior: reduceMotion ? "auto" : "smooth" }); }
    function next() { if (track.scrollLeft >= maxScroll() - 4) goTo(0); else goTo(idx + 1); }
    function prev() { if (track.scrollLeft <= 4) goTo(slides.length - 1); else goTo(idx - 1); }
    function touch() { lastTouch = Date.now(); }
    $(".car-next", root).addEventListener("click", function () { touch(); next(); });
    $(".car-prev", root).addEventListener("click", function () { touch(); prev(); });
    var raf = 0;
    track.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    track.addEventListener("pointerdown", touch, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); touch(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); touch(); prev(); }
    });
    root.addEventListener("mouseenter", function () { hover = true; });
    root.addEventListener("mouseleave", function () { hover = false; });
    window.addEventListener("resize", update);
    function tick() { if (active && !hover && Date.now() - lastTouch > 7000 && !$$("dialog[open]").length && !document.hidden) next(); }
    return {
      render: function (html) {
        track.innerHTML = html.join("");
        slides = $$(".slide", track);
        dotsEl.innerHTML = slides.map(function (s, i) { return '<button class="car-dot" role="tab" aria-label="Show item ' + (i + 1) + '"></button>'; }).join("");
        $$(".car-dot", dotsEl).forEach(function (d, i) { d.addEventListener("click", function () { touch(); goTo(i); }); });
        $(".car-controls", root).hidden = slides.length < 2;
        track.scrollLeft = 0; idx = 0; update();
      },
      setActive: function (on) {
        active = on;
        if (opts.autoplay && !reduceMotion) { clearInterval(timer); if (on) timer = setInterval(tick, opts.autoplay); }
        if (on) setTimeout(update, 50);
      }
    };
  }

  /* ---------- Projects: Case Studies / Map Portfolio tabs ---------- */
  var mapsCar = null, activeTab = "cases";
  function setTab(name) {
    activeTab = name;
    $$(".tab").forEach(function (t) {
      var on = t.getAttribute("data-tab") === name;
      t.classList.toggle("active", on); t.setAttribute("aria-selected", String(on));
    });
    $("#panel-cases").hidden = name !== "cases";
    $("#panel-maps").hidden = name !== "maps";
    if (mapsCar) mapsCar.setActive(name === "maps" && pages[current] && pages[current].id === "projects");
    var p = pages[current]; if (p) p.scrollTop = 0;
  }
  function initTabs() {
    $$(".tab").forEach(function (t) { t.addEventListener("click", function () { setTab(t.getAttribute("data-tab")); }); });
  }

  function renderMaps() {
    var all = list(S.gallery), groups = [];
    $("#count-maps").textContent = all.length;
    all.forEach(function (m) { if (m.group && groups.indexOf(m.group) < 0) groups.push(m.group); });
    var root = $("#map-carousel"), car = Carousel(root, { autoplay: 5000 }), shown = all;
    mapsCar = car;
    function draw(items) {
      shown = items;
      car.render(items.map(function (m, i) {
        return '<div class="slide"><button class="map-card card" data-i="' + i + '" aria-label="View map full screen: ' + esc(m.title) + '"><div class="map-img"><img src="' + esc(m.thumb || m.src) + '" alt="' + esc(m.title) + '" loading="lazy" /><span class="map-zoom">' + icon("expand") + '</span></div><div class="map-body"><div class="map-group">' + esc(m.group) + '</div><div class="map-title">' + esc(m.title) + '</div><p class="map-caption">' + esc(m.caption) + "</p></div></button></div>";
      }));
    }
    var mf = $("#map-filters");
    if (groups.length > 1) {
      mf.innerHTML = ["All maps"].concat(groups).map(function (g, i) {
        var n = i ? all.filter(function (m) { return m.group === g; }).length : all.length;
        return '<button class="filter' + (i ? "" : " active") + '" role="tab" aria-selected="' + !i + '" data-g="' + esc(i ? g : "") + '">' + esc(g) + ' <span class="count">' + n + "</span></button>";
      }).join("");
      $$(".filter", mf).forEach(function (b) {
        b.addEventListener("click", function () {
          $$(".filter", mf).forEach(function (x) { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", String(x === b)); });
          var g = b.getAttribute("data-g");
          draw(g ? all.filter(function (m) { return m.group === g; }) : all);
        });
      });
    } else mf.remove();
    root.addEventListener("click", function (e) {
      var c = e.target.closest(".map-card"); if (!c) return;
      openLightbox(shown.map(function (m) { return { src: m.src, caption: m.title + (m.caption ? " — " + m.caption : "") }; }), +c.getAttribute("data-i"));
    });
    draw(all);
    onPageShow.maps = function (id) { car.setActive(id === "projects" && activeTab === "maps"); };
  }

  function renderCerts() {
    var certs = list(S.certifications);
    var root = $("#cert-carousel"), car = Carousel(root, { autoplay: 6000 });
    car.render(certs.map(function (c, i) {
      var media = c.image
        ? '<button class="cert-img" data-cert="' + i + '" aria-label="View certificate: ' + esc(c.title) + '"><img src="' + esc(c.thumb || c.image) + '" alt="' + esc(c.title) + ' certificate" loading="lazy" /><span class="map-zoom">' + icon("expand") + "</span></button>"
        : "";
      var actions = [];
      if (c.image) actions.push('<button class="cert-act" data-cert="' + i + '">' + icon("zoom") + "View</button>");
      if (c.link) actions.push('<a class="cert-act" href="' + esc(c.link) + '" target="_blank" rel="noopener">' + icon("external") + "Verify</a>");
      if (c.pdf) actions.push('<a class="cert-act" href="' + esc(c.pdf) + '" target="_blank" rel="noopener">' + icon("file") + "PDF</a>");
      return '<div class="slide"><article class="cert card">' + media + '<div class="cert-body"><div class="cert-issuer">' + esc(c.issuer) + '</div><div class="cert-title">' + esc(c.title) + '</div><div class="cert-meta">' + esc(c.date || c.year || "") +
        (c.credential ? ' · <span class="cert-id">ID ' + esc(c.credential) + "</span>" : "") + "</div>" + (actions.length ? '<div class="cert-actions">' + actions.join("") + "</div>" : "") + "</div></article></div>";
    }));
    var viewable = certs.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return x.c.image; });
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cert]"); if (!b) return;
      var idx = +b.getAttribute("data-cert"), start = 0;
      viewable.forEach(function (x, k) { if (x.i === idx) start = k; });
      openLightbox(viewable.map(function (x) { var c = x.c; return { src: c.image, caption: c.title + " — " + c.issuer + (c.credential ? " · ID " + c.credential : "") }; }), start);
    });
    onPageShow.certs = function (id) { car.setActive(id === "certificates"); };
  }

  /* ------------------------------------------------------------------ */
  /* 4. OTHER INTERACTIONS                                               */
  /* ------------------------------------------------------------------ */
  function initTheme() {
    $("#theme-toggle").addEventListener("click", function () {
      var nextT = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextT);
      try { localStorage.setItem("theme", nextT); } catch (e) {}
      var meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", nextT === "dark" ? "#0b0e12" : "#f7f7f4");
      if (bg) bg.refreshColors();
    });
  }

  function initMenu() {
    var btn = $("#menu-toggle");
    var set = function (open) {
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    btn.addEventListener("click", function () { set(!document.body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1180) set(false); });
  }

  var counted = false;
  function countUp() {
    if (counted) return; counted = true;
    $$(".num").forEach(function (el) {
      var to = Number(el.getAttribute("data-to")) || 0;
      if (reduceMotion) { el.textContent = to; return; }
      var start = null, dur = 1500;
      (function stepCount(t) {
        if (!start) start = t;
        var p = Math.min(1, (t - start) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(stepCount);
      })(performance.now());
    });
  }

  /* ---------- Full-screen image viewer ---------- */
  var lb = { el: null, imgs: [], i: 0 };
  function openLightbox(imgs, i) {
    lb.imgs = imgs; lb.i = i || 0; showLightbox();
    if (!lb.el.open) lb.el.showModal();
  }
  function showLightbox() {
    var it = lb.imgs[lb.i] || {};
    $("#lb-stage").classList.remove("zoomed");
    $("#lb-img").src = it.src || "";
    $("#lb-img").alt = it.caption || "";
    $("#lb-caption").textContent = (lb.imgs.length > 1 ? (lb.i + 1) + " / " + lb.imgs.length + "  ·  " : "") + (it.caption || "");
    $("#lb-open").href = it.src || "#";
    var multi = lb.imgs.length > 1;
    $(".lb-prev").hidden = !multi; $(".lb-next").hidden = !multi;
  }
  function lbStep(d) { if (lb.imgs.length < 2) return; lb.i = (lb.i + d + lb.imgs.length) % lb.imgs.length; showLightbox(); }
  function toggleZoom(e) {
    var stage = $("#lb-stage"), img = $("#lb-img");
    if (stage.classList.contains("zoomed")) { stage.classList.remove("zoomed"); return; }
    var r = img.getBoundingClientRect();
    var px = e && e.clientX ? (e.clientX - r.left) / r.width : 0.5, py = e && e.clientY ? (e.clientY - r.top) / r.height : 0.5;
    stage.classList.add("zoomed");
    requestAnimationFrame(function () {
      stage.scrollLeft = img.offsetWidth * px - stage.clientWidth / 2;
      stage.scrollTop = img.offsetHeight * py - stage.clientHeight / 2;
    });
  }
  function initLightbox() {
    lb.el = $("#lightbox");
    var stage = $("#lb-stage"), img = $("#lb-img");
    $(".lb-prev").addEventListener("click", function () { lbStep(-1); });
    $(".lb-next").addEventListener("click", function () { lbStep(1); });
    $("#lb-zoom").addEventListener("click", function () { toggleZoom(); });
    var drag = null, moved = false;
    img.addEventListener("mousedown", function (e) {
      if (!stage.classList.contains("zoomed")) return;
      drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop }; moved = false; e.preventDefault();
    });
    window.addEventListener("mousemove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      stage.scrollLeft = drag.l - dx; stage.scrollTop = drag.t - dy;
    });
    window.addEventListener("mouseup", function () { drag = null; });
    img.addEventListener("click", function (e) { if (moved) { moved = false; return; } toggleZoom(e); });
    swipe(stage, function (d) { if (!stage.classList.contains("zoomed")) lbStep(d); });
    lb.el.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") lbStep(-1); if (e.key === "ArrowRight") lbStep(1); });
    wireDialog(lb.el);
  }

  /* ---------- Project detail window ---------- */
  var pm = { el: null, p: null, imgs: [], i: 0 };
  function openProject(idx, fromLink) {
    var p = list(S.projects)[idx]; if (!p) return;
    pm.p = p; pm.i = 0; pm.imgs = list(p.images).map(resolveImg).filter(Boolean);
    $("#pm-meta").textContent = [p.category, p.period].filter(Boolean).join(" · ");
    $("#pm-title").textContent = p.title || "";
    $("#pm-desc").textContent = p.description || p.summary || "";
    $("#pm-tools").innerHTML = tagsHTML(p.tools);
    var hl = list(p.highlights);
    $("#pm-highlights-wrap").hidden = !hl.length;
    $("#pm-highlights").innerHTML = hl.map(function (r) { return "<li>" + icon("check") + "<span>" + esc(r) + "</span></li>"; }).join("");
    var hasReq = false;
    $("#pm-links").innerHTML = list(p.links).map(function (l, k) {
      if (l.request) { hasReq = true; return '<button type="button" class="btn btn-sm ' + (k ? "btn-ghost" : "btn-primary") + '" data-request="' + esc(l.request) + '">' + icon("lock") + " " + esc(l.label || "Request the code") + "</button>"; }
      return '<a class="btn btn-sm ' + (k ? "btn-ghost" : "btn-primary") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " " + icon("external") + "</a>";
    }).join("");
    $("#pm-req-note").hidden = !hasReq;
    $("#pm-thumbs").innerHTML = pm.imgs.length > 1 ? pm.imgs.map(function (im, i) {
      return '<button data-i="' + i + '" aria-label="Show image ' + (i + 1) + '"><img src="' + esc(im.thumb) + '" alt="" loading="lazy" /></button>';
    }).join("") : "";
    $$("#pm-thumbs button").forEach(function (b) { b.addEventListener("click", function () { showSlide(+b.getAttribute("data-i")); }); });
    $("#pm-gallery").hidden = !pm.imgs.length;
    showSlide(0, true);
    pm.el.showModal();
    pm.el.querySelector(".modal-inner").scrollTop = 0;
    $(".gallery", pm.el).scrollTop = 0; $(".pm-body", pm.el).scrollTop = 0;
    if (!fromLink) { try { history.replaceState(null, "", "#project-" + (idx + 1)); } catch (e) {} }
  }
  function showSlide(i, instant) {
    var imgs = pm.imgs; if (!imgs.length) return;
    pm.i = (i + imgs.length) % imgs.length;
    var it = imgs[pm.i], img = $("#pm-img");
    var apply = function () {
      img.src = it.src; img.alt = it.caption || pm.p.title || "";
      $("#pm-caption").textContent = it.caption || "";
      $("#pm-count").textContent = imgs.length > 1 ? (pm.i + 1) + " / " + imgs.length : "";
      $("#pm-count").hidden = imgs.length < 2;
      img.classList.remove("swap");
    };
    if (instant || reduceMotion) apply(); else { img.classList.add("swap"); setTimeout(apply, 160); }
    var multi = imgs.length > 1;
    $(".gallery .gal-prev").hidden = !multi; $(".gallery .gal-next").hidden = !multi;
    $$("#pm-thumbs button").forEach(function (b, k) {
      var on = k === pm.i; b.classList.toggle("active", on);
      if (on && b.scrollIntoView && !instant) b.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    });
  }
  function initProjectModal() {
    pm.el = $("#project-modal");
    var grid = $("#projects-grid");
    grid.addEventListener("click", function (e) {
      if (e.target.closest("a")) return;
      var card = e.target.closest(".project"); if (card) openProject(+card.getAttribute("data-index"));
    });
    grid.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("project")) { e.preventDefault(); openProject(+e.target.getAttribute("data-index")); }
    });
    $(".gallery .gal-prev").addEventListener("click", function () { showSlide(pm.i - 1); });
    $(".gallery .gal-next").addEventListener("click", function () { showSlide(pm.i + 1); });
    var openFull = function () { openLightbox(pm.imgs, pm.i); };
    $(".gal-expand").addEventListener("click", openFull);
    $("#pm-img").addEventListener("click", openFull);
    swipe($(".gallery-stage"), function (d) { showSlide(pm.i + d); });
    pm.el.addEventListener("keydown", function (e) {
      if (lb.el && lb.el.open) return;
      if (e.key === "ArrowLeft") showSlide(pm.i - 1);
      if (e.key === "ArrowRight") showSlide(pm.i + 1);
    });
    pm.el.addEventListener("close", function () { try { history.replaceState(null, "", "#projects"); } catch (e) {} });
    // "Request the code": the source isn't linked directly; visitors ask first through the contact form.
    $("#pm-links").addEventListener("click", function (e) {
      var b = e.target.closest("[data-request]"); if (!b) return;
      var proj = b.getAttribute("data-request");
      pm.el.close();
      setTimeout(function () { requestCode(proj); }, 60);
    });
    wireDialog(pm.el);
  }

  function wireDialog(d) {
    $$("[data-close]", d).forEach(function (b) { b.addEventListener("click", function () { d.close(); }); });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.classList.contains("lb-stage")) d.close(); });
  }

  function swipe(el, cb) {
    var x0 = null, y0 = null;
    el.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) cb(dx < 0 ? 1 : -1);
      x0 = null;
    }, { passive: true });
  }

  function initCopy() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]"); if (!b) return;
      var done = function () { b.classList.add("done"); b.innerHTML = icon("check"); setTimeout(function () { b.classList.remove("done"); b.innerHTML = icon("copy"); }, 1600); };
      try { navigator.clipboard.writeText(b.getAttribute("data-copy")).then(done, function () {}); } catch (err) {}
    });
  }

  /* ---------- Code requests: opens the contact form filled in ---------- */
  var CODE_REQ = { "sinag": "Sinag (rooftop solar calculator)", "carbon-data-checker": "Carbon Data Checker" };
  function requestCode(proj) {
    showPage("contact");
    try { history.replaceState(null, "", "#contact"); } catch (err) {}
    var subj = $("#f-subject"), msg = $("#f-message");
    subj.value = "Code request: " + proj;
    if (!msg.value.trim() || /^Hi CJ,\n\nI'd like to request access to the code/.test(msg.value)) {
      msg.value = "Hi CJ,\n\nI'd like to request access to the code for " + proj + ".\n\nWhat I'll use it for: \nMy GitHub username: ";
    }
    [subj, msg].forEach(function (el) { el.dispatchEvent(new Event("input", { bubbles: true })); });
    setTimeout(function () { var n = $("#f-name"); (n.value.trim() ? msg : n).focus({ preventScroll: true }); }, 450);
  }

  /* ---------- Contact form: Google Sheet + email, Formspree, or email app ---------- */
  function initForm() {
    var form = $("#contact-form"), status = $("#form-status"), btn = form.querySelector("button[type=submit]");
    var endpoint = ((S.contact || {}).formEndpoint || "").trim();
    var setStatus = function (msg, cls) { status.textContent = msg; status.className = "form-status " + (cls || ""); };
    form.addEventListener("input", function (e) { var f = e.target.closest(".field"); if (f) f.classList.remove("invalid"); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      ["f-name", "f-email", "f-message"].forEach(function (id) {
        var el = $("#" + id), v = el.value.trim();
        var bad = !v || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        el.closest(".field").classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) { setStatus("Please fill in your name, a valid email, and a message.", "err"); return; }
      if (form._gotcha && form._gotcha.value) return;
      var data = { name: $("#f-name").value.trim(), email: $("#f-email").value.trim(), subject: $("#f-subject").value.trim(), message: $("#f-message").value.trim() };

      if (!endpoint) {
        var body = data.message + "\n\n— " + data.name + " (" + data.email + ")";
        window.location.href = "mailto:" + encodeURIComponent(S.email || "") + "?subject=" + encodeURIComponent(data.subject || "Message from your portfolio") + "&body=" + encodeURIComponent(body);
        setStatus("Opening your email app…", "ok");
        return;
      }
      var label = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Sending…'; setStatus("");
      var req;
      if (/script\.google(usercontent)?\.com/.test(endpoint)) {
        // Google Apps Script: saves to your Google Sheet and emails you
        var fd = new URLSearchParams(data); fd.append("page", location.href);
        req = fetch(endpoint, { method: "POST", mode: "no-cors", body: fd });
      } else {
        req = fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error("send failed"); });
      }
      req.then(function () { form.reset(); setStatus("Thank you! Your message has been sent.", "ok"); })
        .catch(function () { setStatus("Sorry, something went wrong. Please email me directly at " + (S.email || "") + ".", "err"); })
        .then(function () { btn.disabled = false; btn.innerHTML = label; });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 5. MOVING BACKGROUND — drifting data points that link up            */
  /* ------------------------------------------------------------------ */
  var bg = null;
  function initBackground() {
    var canvas = $("#bg-canvas"); if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, pts = [], mouse = { x: -9999, y: -9999 }, raf = null, colA = "", colB = "", LINK = 140;
    function readColors() {
      var cs = getComputedStyle(document.documentElement);
      colA = cs.getPropertyValue("--net").trim() || "rgba(21,23,26,.16)";
      colB = cs.getPropertyValue("--accent").trim() || "#2dd4bf";
    }
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, Math.max(28, (W * H) / 16000)));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32, r: Math.random() * 1.6 + .7, hot: Math.random() < .12 });
      if (reduceMotion) draw();
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
          if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
        }
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            ctx.globalAlpha = (1 - Math.sqrt(d) / LINK) * .55; ctx.strokeStyle = colA; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        var mx = p.x - mouse.x, my = p.y - mouse.y, md = Math.sqrt(mx * mx + my * my);
        if (md < 180) { ctx.globalAlpha = (1 - md / 180) * .45; ctx.strokeStyle = colB; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.globalAlpha = p.hot ? .75 : .7; ctx.fillStyle = p.hot ? colB : colA;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.hot ? p.r + 1 : p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function loop() { draw(); raf = requestAnimationFrame(loop); }
    readColors(); resize();
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
    window.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") { mouse.x = e.clientX; mouse.y = e.clientY; } }, { passive: true });
    document.addEventListener("mouseleave", function () { mouse.x = mouse.y = -9999; });
    if (!reduceMotion) {
      loop();
      document.addEventListener("visibilitychange", function () { if (document.hidden) { cancelAnimationFrame(raf); raf = null; } else if (!raf) loop(); });
    }
    bg = { refreshColors: function () { readColors(); if (reduceMotion) draw(); } };
  }

  /* ------------------------------------------------------------------ */
  /* START                                                               */
  /* ------------------------------------------------------------------ */
  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.error(e); } }
  [renderBasics, initPortrait, renderSocials, renderStats, renderAbout, renderStack, renderExperience, renderProjects, renderPublications, renderContact,
   initBackground, initTheme, initMenu, initTabs, initLightbox, initProjectModal, renderMaps, renderCerts, initCopy, initForm, initPages].forEach(safe);
  onPageShow.home = function (id) { if (id === "home") setTimeout(countUp, 300); };
  onPageShow.play = function (id) { if (window.DataHunt) window.DataHunt.onPage(id); };
  window.PortfolioSite = { go: function (id) { navigate(id); } };
  safe(fromHash);
})();
