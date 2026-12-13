/* =====================================================================
   DATA HUNT — "Find what the pipeline missed."
   A small data-quality game for the Play page.
   - 5 fixed sets (10 rows x 5 columns, 10 issues each). Each retry loads
     the next set, with its rows shuffled.
   - Shared leaderboard via a separate Google Apps Script web app
     (SITE.game.leaderboardEndpoint). Falls back to this browser only
     if the endpoint can't be reached.
   You normally don't need to edit this file.
   ===================================================================== */
(function () {
  "use strict";
  var SITE = window.SITE || {};
  var CFG = SITE.game || {};
  var SETS = [{"rows": [["ENV-91000", "2026-05-13", "Ciaro", "Egypt", "3000.18"], ["ENV-72700", "2026-08-11", "Berlin", "Germnay", "580O.59"], ["ENV-50006", "2026-02-15", "Toronto", "Australia", "9008.95"], ["ENV-520O4", "2026-02-21", "Kyoto", "Japan", "2000.74"], ["ENV-72900", "2026-02-30", "Dublin", "Ireland", "3400.11"], ["ENV-72000", "2026-05-01", "Lisbon", "Portugal", "-2000.52"], ["ENV-40004", "2026-01-23", "Denver", "USA", "9007.57"], ["ENV-40004", "2026-09-11", "Athens", "Greece", "7000.43"], ["ENV-30007", "2026-03-23", "Nairobi", "Kenya", "9O00.22"], ["ENV-57600", "2026-09-14", "Osaka", "Japan", "130O.11"]], "issues": [{"type": "city", "cells": [[0, 2]], "label": "Misspelled city: Ciaro → Cairo"}, {"type": "country", "cells": [[1, 3]], "label": "Misspelled country: Germnay → Germany"}, {"type": "wrongcountry", "cells": [[2, 3], [2, 2]], "label": "Toronto is in Canada, not Australia"}, {"type": "id_o", "cells": [[3, 0]], "label": "Letter O in the meter ID: ENV-520O4"}, {"type": "date", "cells": [[4, 1]], "label": "Impossible date: 2026-02-30"}, {"type": "negative", "cells": [[5, 4]], "label": "Negative usage: -2000.52 kWh"}, {"type": "duplicate", "cells": [[6, 0], [7, 0]], "label": "Duplicate meter ID: ENV-40004"}, {"type": "usage_o", "cells": [[8, 4]], "label": "Letter O in usage: 9O00.22"}, {"type": "usage_o", "cells": [[9, 4]], "label": "Letter O in usage: 130O.11"}, {"type": "usage_o", "cells": [[1, 4]], "label": "Letter O in usage: 580O.59"}]}, {"rows": [["ENV-20004", "2026-07-15", "Bankgok", "Thailand", "7001.89"], ["ENV-50015", "2026-03-20", "Manila", "Phillipines", "9500.76"], ["ENV-89100", "2026-10-06", "Osaka", "China", "2O07.87"], ["ENV-2O025", "2026-09-09", "Chicago", "USA", "5000.12"], ["ENV-94400", "2026-04-31", "Sydney", "Australia", "7100.30"], ["ENV-10001", "2026-08-25", "Hanoi", "Vietnam", "-4001.83"], ["ENV-20018", "2026-08-18", "Hamburg", "Germany", "7700.81"], ["ENV-20018", "2026-07-07", "Davao", "Philippines", "8009.63"], ["ENV-47001", "2026-08-17", "Kyoto", "Japan", "490O.17"], ["ENV-40018", "2026-02-01", "Milan", "Italy", "210O.49"]], "issues": [{"type": "city", "cells": [[0, 2]], "label": "Misspelled city: Bankgok → Bangkok"}, {"type": "country", "cells": [[1, 3]], "label": "Misspelled country: Phillipines → Philippines"}, {"type": "wrongcountry", "cells": [[2, 3], [2, 2]], "label": "Osaka is in Japan, not China"}, {"type": "id_o", "cells": [[3, 0]], "label": "Letter O in the meter ID: ENV-2O025"}, {"type": "date", "cells": [[4, 1]], "label": "Impossible date: 2026-04-31"}, {"type": "negative", "cells": [[5, 4]], "label": "Negative usage: -4001.83 kWh"}, {"type": "duplicate", "cells": [[6, 0], [7, 0]], "label": "Duplicate meter ID: ENV-20018"}, {"type": "usage_o", "cells": [[8, 4]], "label": "Letter O in usage: 490O.17"}, {"type": "usage_o", "cells": [[9, 4]], "label": "Letter O in usage: 210O.49"}, {"type": "usage_o", "cells": [[2, 4]], "label": "Letter O in usage: 2O07.87"}]}, {"rows": [["ENV-68005", "2026-09-29", "Nairboi", "Kenya", "55O0.84"], ["ENV-60051", "2026-07-03", "Jakarta", "Indoensia", "6500.44"], ["ENV-80027", "2026-03-05", "Hanoi", "Thailand", "1800.61"], ["ENV-8O085", "2026-07-28", "Cairo", "Egypt", "8004.39"], ["ENV-70008", "2026-13-05", "Davao", "Philippines", "9000.67"], ["ENV-15500", "2026-07-22", "Seville", "Spain", "-5000.85"], ["ENV-58800", "2026-03-09", "Athens", "Greece", "6000.36"], ["ENV-58800", "2026-01-06", "Accra", "Ghana", "5900.60"], ["ENV-28200", "2026-02-28", "Madrid", "Spain", "80O6.77"], ["ENV-20002", "2026-03-18", "Santiago", "Chile", "380O.14"]], "issues": [{"type": "city", "cells": [[0, 2]], "label": "Misspelled city: Nairboi → Nairobi"}, {"type": "country", "cells": [[1, 3]], "label": "Misspelled country: Indoensia → Indonesia"}, {"type": "wrongcountry", "cells": [[2, 3], [2, 2]], "label": "Hanoi is in Vietnam, not Thailand"}, {"type": "id_o", "cells": [[3, 0]], "label": "Letter O in the meter ID: ENV-8O085"}, {"type": "date", "cells": [[4, 1]], "label": "Impossible date: 2026-13-05"}, {"type": "negative", "cells": [[5, 4]], "label": "Negative usage: -5000.85 kWh"}, {"type": "duplicate", "cells": [[6, 0], [7, 0]], "label": "Duplicate meter ID: ENV-58800"}, {"type": "usage_o", "cells": [[8, 4]], "label": "Letter O in usage: 80O6.77"}, {"type": "usage_o", "cells": [[9, 4]], "label": "Letter O in usage: 380O.14"}, {"type": "usage_o", "cells": [[0, 4]], "label": "Letter O in usage: 55O0.84"}]}, {"rows": [["ENV-47000", "2026-08-25", "Sydeny", "Australia", "9005.68"], ["ENV-70081", "2026-03-19", "Lisbon", "Portgual", "240O.64"], ["ENV-32009", "2026-07-14", "Quito", "Colombia", "7500.90"], ["ENV-140O0", "2026-11-22", "Brussels", "Belgium", "9000.58"], ["ENV-30006", "2026-06-31", "Davao", "Philippines", "2009.10"], ["ENV-39006", "2026-02-08", "Busan", "Korea", "-2600.60"], ["ENV-84500", "2026-06-09", "Dublin", "Ireland", "9000.54"], ["ENV-84500", "2026-07-31", "Doha", "Qatar", "5000.17"], ["ENV-23700", "2026-01-28", "Tokyo", "Japan", "500O.76"], ["ENV-60081", "2026-07-18", "Cebu", "Philippines", "6O00.63"]], "issues": [{"type": "city", "cells": [[0, 2]], "label": "Misspelled city: Sydeny → Sydney"}, {"type": "country", "cells": [[1, 3]], "label": "Misspelled country: Portgual → Portugal"}, {"type": "wrongcountry", "cells": [[2, 3], [2, 2]], "label": "Quito is in Ecuador, not Colombia"}, {"type": "id_o", "cells": [[3, 0]], "label": "Letter O in the meter ID: ENV-140O0"}, {"type": "date", "cells": [[4, 1]], "label": "Impossible date: 2026-06-31"}, {"type": "negative", "cells": [[5, 4]], "label": "Negative usage: -2600.60 kWh"}, {"type": "duplicate", "cells": [[6, 0], [7, 0]], "label": "Duplicate meter ID: ENV-84500"}, {"type": "usage_o", "cells": [[8, 4]], "label": "Letter O in usage: 500O.76"}, {"type": "usage_o", "cells": [[9, 4]], "label": "Letter O in usage: 6O00.63"}, {"type": "usage_o", "cells": [[1, 4]], "label": "Letter O in usage: 240O.64"}]}, {"rows": [["ENV-30015", "2026-06-11", "Madird", "Spain", "2900.31"], ["ENV-10097", "2026-08-01", "Vienna", "Austira", "5O00.76"], ["ENV-40074", "2026-06-17", "Lagos", "Kenya", "6100.24"], ["ENV-7430O", "2026-01-19", "Prague", "Czechia", "6700.52"], ["ENV-62900", "2026-09-31", "Nairobi", "Kenya", "7000.76"], ["ENV-60063", "2026-05-30", "Busan", "Korea", "-9700.48"], ["ENV-27000", "2026-01-02", "Dublin", "Ireland", "8000.77"], ["ENV-27000", "2026-04-09", "Perth", "Australia", "4000.57"], ["ENV-88009", "2026-10-04", "Doha", "Qatar", "70O2.13"], ["ENV-83700", "2026-06-13", "Bangkok", "Thailand", "120O.18"]], "issues": [{"type": "city", "cells": [[0, 2]], "label": "Misspelled city: Madird → Madrid"}, {"type": "country", "cells": [[1, 3]], "label": "Misspelled country: Austira → Austria"}, {"type": "wrongcountry", "cells": [[2, 3], [2, 2]], "label": "Lagos is in Nigeria, not Kenya"}, {"type": "id_o", "cells": [[3, 0]], "label": "Letter O in the meter ID: ENV-7430O"}, {"type": "date", "cells": [[4, 1]], "label": "Impossible date: 2026-09-31"}, {"type": "negative", "cells": [[5, 4]], "label": "Negative usage: -9700.48 kWh"}, {"type": "duplicate", "cells": [[6, 0], [7, 0]], "label": "Duplicate meter ID: ENV-27000"}, {"type": "usage_o", "cells": [[8, 4]], "label": "Letter O in usage: 70O2.13"}, {"type": "usage_o", "cells": [[9, 4]], "label": "Letter O in usage: 120O.18"}, {"type": "usage_o", "cells": [[1, 4]], "label": "Letter O in usage: 5O00.76"}]}];
  var COLS = [
    { key: "id", label: "Meter ID", short: "ID", mono: true },
    { key: "date", label: "Date", short: "Date", mono: true },
    { key: "city", label: "City", short: "City" },
    { key: "country", label: "Country", short: "Country" },
    { key: "usage", label: "Usage (kWh)", short: "kWh", mono: true, num: true }
  ];
  var LIVES = 3, HINT_MS = 10000, NAME_MAX = 20;
  var SEED = (CFG.seed || [{ name: "CJ", found: 10, timeMs: 14240 }]);

  var root = document.getElementById("game");
  if (!root) return;

  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function icon(n) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function fmt(ms) {
    ms = Math.max(0, Math.round(ms));
    var cs = Math.floor(ms / 10) % 100, s = Math.floor(ms / 1000) % 60, m = Math.floor(ms / 60000);
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s + "." + (cs < 10 ? "0" : "") + cs;
  }
  // Zero and the letter O are drawn as the same ring; only a real zero gets the slash.
  function glyphs(text) {
    return esc(text).replace(/[0O]/g, function (ch) { return '<i class="oz' + (ch === "0" ? " s" : "") + '"></i>'; });
  }
  function cleanName(v) { return String(v || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, NAME_MAX); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------------- state ---------------- */
  var st = { phase: "intro", set: 0, rows: [], issues: [], cellIssue: {}, found: 0, lives: LIVES, penalty: 0, t0: 0, end: 0, raf: 0, hints: 0, name: cleanName(store("dh-name") || "") };
  var nextSet = parseInt(store("dh-next-set") || "0", 10); if (!(nextSet >= 0 && nextSet < SETS.length)) nextSet = 0;

  function elapsed() { return (st.phase === "play" ? performance.now() - st.t0 : st.end) + st.penalty; }

  /* ---------------- leaderboard ---------------- */
  var board = { top: [], me: null, online: false, loading: false };
  function rankSort(a, b) { return (b.found - a.found) || (a.timeMs - b.timeMs) || ((a.at || 0) - (b.at || 0)); }
  function bestPerName(list) {
    var best = {};
    list.forEach(function (r) { var k = r.name.toLowerCase(); if (!best[k] || rankSort(r, best[k]) < 0) best[k] = r; });
    return Object.keys(best).map(function (k) { return best[k]; }).sort(rankSort);
  }
  function localScores() { try { return JSON.parse(store("dh-scores") || "[]"); } catch (e) { return []; } }
  function localBoard(name) {
    var all = bestPerName(SEED.concat(localScores()));
    var me = null;
    if (name) all.forEach(function (r, i) { if (r.name.toLowerCase() === name.toLowerCase()) me = { rank: i + 1, name: r.name, found: r.found, timeMs: r.timeMs }; });
    return { top: all.slice(0, 10), me: me };
  }
  function loadBoard(cb) {
    var url = CFG.leaderboardEndpoint;
    board.loading = true; paintBoard();
    function fallback() { var l = localBoard(st.name); board.top = l.top; board.me = l.me; board.online = false; board.loading = false; paintBoard(); if (cb) cb(); }
    if (!url) return fallback();
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 9000);
    fetch(url + (url.indexOf("?") < 0 ? "?" : "&") + "action=top&name=" + encodeURIComponent(st.name || "") + "&t=" + Date.now(), ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (d) {
        clearTimeout(timer);
        if (!d || !d.ok) throw new Error("bad");
        board.top = d.top || []; board.me = d.me || null; board.online = true; board.loading = false; paintBoard(); if (cb) cb();
      })
      .catch(function () { clearTimeout(timer); fallback(); });
  }
  function submitScore(rec, cb) {
    var list = localScores(); list.push(rec); store("dh-scores", JSON.stringify(list.slice(-50)));
    var url = CFG.leaderboardEndpoint;
    if (!url) return loadBoard(cb);
    var body = new URLSearchParams({ action: "submit", name: rec.name, found: String(rec.found), timeMs: String(rec.timeMs), set: String(rec.set) });
    fetch(url, { method: "POST", mode: "no-cors", body: body })
      .catch(function () {})
      .then(function () { setTimeout(function () { loadBoard(cb); }, 700); });
  }
  function paintBoard() {
    var el = root.querySelector("[data-board]"); if (!el) return;
    var me = (st.name || "").toLowerCase();
    var rows = board.top.map(function (r, i) {
      var mine = me && r.name.toLowerCase() === me;
      return '<tr class="' + (mine ? "me" : "") + (i < 3 ? " podium p" + (i + 1) : "") + '"><td class="rk">' + (i + 1) + '</td><td class="nm"><div class="nm-in"><span class="nm-t">' + esc(r.name) + "</span>" + (mine ? '<span class="you">you</span>' : "") + '</div></td><td class="fd">' + r.found + '<span>/10</span></td><td class="tm">' + fmt(r.timeMs) + "</td></tr>";
    }).join("");
    var inTop = board.me && board.top.some(function (r) { return r.name.toLowerCase() === me; });
    if (board.me && !inTop) rows += '<tr class="gap"><td colspan="4">···</td></tr><tr class="me"><td class="rk">' + board.me.rank + '</td><td class="nm"><div class="nm-in"><span class="nm-t">' + esc(board.me.name) + '</span><span class="you">you</span></div></td><td class="fd">' + board.me.found + '<span>/10</span></td><td class="tm">' + fmt(board.me.timeMs) + "</td></tr>";
    if (!rows) rows = '<tr><td colspan="4" class="empty">' + (board.loading ? "Loading…" : "No scores yet.") + "</td></tr>";
    el.innerHTML = rows;
    var note = root.querySelector("[data-board-note]");
    if (note) note.textContent = board.loading ? "Updating…" : board.online ? "Top 10 · best result per name · shared with every visitor" : "Top 10 · showing this browser only (couldn't reach the shared board)";
  }
  function boardHTML() {
    return '<aside class="hunt-board card"><div class="hb-head">' + icon("trophy") + '<h3>Leaderboard</h3></div><p class="hb-note mono" data-board-note></p>' +
      '<table class="hb-table"><thead><tr><th>#</th><th>Name</th><th>Found</th><th>Time</th></tr></thead><tbody data-board></tbody></table>' +
      '<p class="hb-rule">Ranked by most issues found, then fastest time.</p></aside>';
  }

  /* ---------------- screens ---------------- */
  function intro() {
    stopClock(); st.phase = "intro";
    root.innerHTML = '<div class="hunt-layout"><div class="hunt-main"><div class="hunt-intro card">' +
      '<p class="hunt-lead">Every row below is meter data that slipped through a pipeline. Each table hides <strong>10 data-quality issues</strong>. Tap the cells that are wrong.</p>' +
      '<ul class="hunt-rules">' +
      "<li>" + icon("search") + "<span>Trust nothing. Check every column. Some mistakes are easy to spot, some are hiding in plain sight.</span></li>" +
      "<li>" + icon("clock") + "<span>The clock starts when the table appears. More finds and a faster time put you higher on the board.</span></li>" +
      "<li>" + icon("heart") + "<span>3 lives. Each wrong tap costs one.</span></li>" +
      "<li>" + icon("bulb") + "<span>Stuck? A hint points to an issue but adds 10 seconds.</span></li></ul>" +
      '<form class="hunt-start" novalidate><label for="dh-name">Your name or nickname</label><div class="hs-row"><input id="dh-name" name="name" maxlength="' + NAME_MAX + '" autocomplete="nickname" placeholder="e.g. Pipeline Sleuth" value="' + esc(st.name) + '" required>' +
      '<button class="btn btn-primary" type="submit">' + icon("play") + "Start hunting</button></div><p class=\"hs-err\" role=\"alert\"></p></form></div></div>" + boardHTML() + "</div>";
    var form = root.querySelector("form"), input = form.querySelector("input"), err = form.querySelector(".hs-err");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = cleanName(input.value);
      if (!n) { err.textContent = "Please enter a name or nickname to start."; input.focus(); return; }
      st.name = n; store("dh-name", n); start(nextSet);
    });
    paintBoard(); loadBoard();
  }

  function start(setIndex) {
    st.set = setIndex; nextSet = (setIndex + 1) % SETS.length; store("dh-next-set", String(nextSet));
    var S = SETS[setIndex];
    var order = shuffle(S.rows.map(function (_, i) { return i; }));
    var pos = {}; order.forEach(function (orig, i) { pos[orig] = i; });
    st.rows = order.map(function (i) { return S.rows[i]; });
    st.issues = S.issues.map(function (is) { return { type: is.type, label: is.label, cells: is.cells.map(function (c) { return [pos[c[0]], c[1]]; }), found: false }; });
    st.cellIssue = {};
    st.issues.forEach(function (is, k) { is.cells.forEach(function (c) { st.cellIssue[c[0] + ":" + c[1]] = k; }); });
    st.found = 0; st.lives = LIVES; st.penalty = 0; st.hints = 0; st.end = 0; st.phase = "play";
    renderPlay();
    st.t0 = performance.now(); tick();
  }

  function renderPlay() {
    var head = COLS.map(function (c) { return '<th class="' + (c.num ? "num" : "") + '"><span class="l">' + c.label + '</span><span class="s">' + c.short + "</span></th>"; }).join("");
    var body = st.rows.map(function (row, r) {
      return "<tr>" + row.map(function (v, c) {
        var col = COLS[c];
        return '<td class="' + (col.mono ? "m" : "") + (col.num ? " num" : "") + '"><button type="button" class="cell" data-r="' + r + '" data-c="' + c + '" aria-label="' + col.label + ": " + esc(v) + '">' + (col.mono ? glyphs(v) : esc(v)) + "</button></td>";
      }).join("") + "</tr>";
    }).join("");
    root.innerHTML = '<div class="hunt-layout"><div class="hunt-main">' +
      '<div class="hunt-hud card"><div class="hud-item hud-set"><span class="hud-k">Set</span><span class="hud-v">' + (st.set + 1) + "/" + SETS.length + '</span></div>' +
      '<div class="hud-item"><span class="hud-k">Found</span><span class="hud-v" data-found>0/10</span></div>' +
      '<div class="hud-item"><span class="hud-k">Lives</span><span class="hud-v hearts" data-lives></span></div>' +
      '<div class="hud-item hud-time"><span class="hud-k">Time</span><span class="hud-v" data-time>00:00.00</span></div>' +
      '<button type="button" class="btn btn-ghost btn-sm hud-hint" data-hint>' + icon("bulb") + '<b class="hh">Hint</b> <span>+10s</span></button></div>' +
      '<div class="hunt-table-wrap"><table class="hunt-table"><colgroup><col class="c-id"><col class="c-date"><col class="c-city"><col class="c-country"><col class="c-kwh"></colgroup><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table></div>" +
      '<p class="hunt-status" data-status aria-live="polite">Tap a cell you think is wrong.</p><div data-result></div></div>' + boardHTML() + "</div>";
    paintHud(); paintBoard();
    root.querySelector(".hunt-table").addEventListener("click", onCell);
    root.querySelector("[data-hint]").addEventListener("click", hint);
  }

  function paintHud() {
    var f = root.querySelector("[data-found]"); if (f) f.textContent = st.found + "/10";
    var l = root.querySelector("[data-lives]");
    if (l) { var h = ""; for (var i = 0; i < LIVES; i++) h += '<span class="heart' + (i < st.lives ? "" : " lost") + '">' + icon("heart") + "</span>"; l.innerHTML = h; l.setAttribute("aria-label", st.lives + " lives left"); }
  }
  function tick() {
    var t = root.querySelector("[data-time]"); if (t) t.textContent = fmt(elapsed());
    if (st.phase === "play") st.raf = requestAnimationFrame(tick);
  }
  function stopClock() { cancelAnimationFrame(st.raf); }
  function status(msg, cls) { var s = root.querySelector("[data-status]"); if (s) { s.className = "hunt-status " + (cls || ""); s.textContent = msg; } }
  function cellsOf(is) { return is.cells.map(function (c) { return root.querySelector('.cell[data-r="' + c[0] + '"][data-c="' + c[1] + '"]'); }).filter(Boolean); }

  function onCell(e) {
    var b = e.target.closest(".cell"); if (!b || st.phase !== "play") return;
    if (b.classList.contains("ok") || b.classList.contains("bad")) return;
    var k = st.cellIssue[b.getAttribute("data-r") + ":" + b.getAttribute("data-c")];
    if (k !== undefined) {
      var is = st.issues[k]; if (is.found) return;
      is.found = true; st.found++;
      var mark = is.type === "duplicate" || is.type === "id_o" || is.type === "usage_o" || is.type === "negative" || is.type === "date" ? is.cells : is.cells.slice(0, 1);
      cellsOf({ cells: mark }).forEach(function (c) { c.classList.add("ok"); c.classList.remove("hinted"); });
      cellsOf(is).forEach(function (c) { c.classList.remove("hinted"); });
      status("Found: " + is.label, "good");
      paintHud();
      if (st.found === st.issues.length) finish(true);
    } else {
      st.lives--; b.classList.add("bad");
      if (navigator.vibrate) try { navigator.vibrate(60); } catch (er) {}
      paintHud();
      if (st.lives <= 0) { finish(false); return; }
      status("That one's clean. " + st.lives + (st.lives === 1 ? " life" : " lives") + " left.", "warn");
    }
  }
  function hint() {
    if (st.phase !== "play") return;
    var left = st.issues.filter(function (i) { return !i.found; }); if (!left.length) return;
    var is = left[Math.floor(Math.random() * left.length)];
    st.penalty += HINT_MS; st.hints++;
    var c = cellsOf({ cells: is.cells.slice(0, 1) })[0];
    if (c) { c.classList.remove("hinted"); void c.offsetWidth; c.classList.add("hinted"); c.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    var t = root.querySelector("[data-time]"); if (t) { t.classList.remove("bump"); void t.offsetWidth; t.classList.add("bump"); }
    status("Hint: look at the highlighted cell. +10 seconds.", "warn");
  }

  function finish(won) {
    st.end = performance.now() - st.t0; st.phase = "done"; stopClock(); tick();
    var time = elapsed();
    st.issues.forEach(function (is) { if (!is.found) cellsOf(is).slice(0, is.type === "duplicate" ? 2 : 1).forEach(function (c) { c.classList.add("missed"); }); });
    root.querySelectorAll(".cell").forEach(function (c) { c.disabled = true; });
    var hintBtn = root.querySelector("[data-hint]"); if (hintBtn) hintBtn.disabled = true;
    status(won ? "Clean pipeline! You found all 10 issues." : "Out of lives. The cells you missed are outlined.", won ? "good" : "warn");
    var list = st.issues.map(function (is) { return '<li class="' + (is.found ? "f" : "m") + '">' + icon(is.found ? "check" : "close") + "<span>" + esc(is.label) + "</span></li>"; }).join("");
    var res = root.querySelector("[data-result]");
    res.innerHTML = '<div class="hunt-result card ' + (won ? "won" : "lost") + '"><div class="hr-top"><div><p class="hr-k mono">' + (won ? "All issues found" : "Game over") + '</p><p class="hr-score"><b>' + st.found + "</b>/10 found in <b>" + fmt(time) + "</b></p>" +
      (st.hints ? '<p class="hr-sub">Includes ' + st.hints + " hint" + (st.hints > 1 ? "s" : "") + " (+" + st.hints * 10 + "s)</p>" : "") + '<p class="hr-rank mono" data-rank>Saving your score…</p></div>' +
      '<div class="hr-actions"><button type="button" class="btn btn-primary" data-again>' + icon("refresh") + 'Try a new set</button><button type="button" class="btn btn-ghost" data-copy>' + icon("copy") + "<span>Copy my result</span></button></div></div>" +
      '<details class="hr-list"><summary>See all 10 issues</summary><ul>' + list + "</ul></details></div>";
    res.querySelector("[data-again]").addEventListener("click", function () { start(nextSet); root.scrollIntoView({ block: "start" }); });
    res.querySelector("[data-copy]").addEventListener("click", function () { copyResult(this, time); });
    res.scrollIntoView({ block: "nearest", behavior: "smooth" });
    var rec = { name: st.name, found: st.found, timeMs: Math.round(time), set: st.set + 1, at: Date.now() };
    submitScore(rec, function () {
      var r = root.querySelector("[data-rank]"); if (!r) return;
      r.textContent = board.me ? "Your best: #" + board.me.rank + " on the " + (board.online ? "shared " : "") + "leaderboard" : "Score saved.";
    });
  }
  function copyResult(btn, time) {
    var url = location.origin + location.pathname + "#play";
    var text = "I found " + st.found + "/10 data-quality issues in " + fmt(time) + " on Data Hunt (Set " + (st.set + 1) + "). Find what the pipeline missed: " + url;
    var lbl = btn.querySelector("span");
    function done() { lbl.textContent = "Copied!"; setTimeout(function () { lbl.textContent = "Copy my result"; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { legacy(); });
    else legacy();
    function legacy() { var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} ta.remove(); }
  }

  // Pause-free: the clock keeps running if you leave the page, so leaving ends nothing; it just keeps counting.
  window.DataHunt = {
    active: function () { return st.phase === "play"; },
    onPage: function (id) { if (id === "play" && st.phase === "intro") loadBoard(); },
    _sets: SETS, _state: st, _finish: finish
  };
  intro();
})();
