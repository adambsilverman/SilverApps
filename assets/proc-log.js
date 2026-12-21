// SilverApps process record for grading reports (Groove Maker, Multitrack Studio, Minimalist Process Lab, Game Scoring Lab).
// It keeps, in this browser only (localStorage), a short history of how a piece was made: when each kind of change happened,
// whether the music was playing at the time, active minutes, and how often the student left the page. Nothing is sent anywhere.
// A report shows it as "How it was made", with plain-language signs that the work may have come from somewhere else
// (an AI tool, a shared link, another person). Signs are not proof: they tell the teacher where to look.
//   const P = SAProc.create("groove-maker");  P.log("chord", "added V7", playing);  P.mark("link", "opened from a shared link");
//   P.data() → the record (saved inside a report);  SAProc.html(data, extraSigns, esc) → the report section.
(function () {
  "use strict";
  var KEEP = 30 * 864e5, MAXEV = 3000;
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function create(app) {
    var K = "saproc:" + app, D = load(K) || { app: app, first: Date.now(), ev: [], active: 0, away: 0, awayMs: 0, sessions: 0, marks: {} };
    var now = Date.now(); D.ev = (D.ev || []).filter(function (e) { return now - e.t < KEEP; }); D.sessions = (D.sessions || 0) + 1; D.marks = D.marks || {};
    var last = 0, hidAt = 0, dirty = false;
    function save() { dirty = false; try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {} }
    function soon() { if (!dirty) { dirty = true; setTimeout(save, 800); } }
    ["pointerdown", "keydown"].forEach(function (ev) { document.addEventListener(ev, function () { var n = Date.now(); if (last && n - last < 120000) D.active += n - last; last = n; soon(); }, true); });
    document.addEventListener("visibilitychange", function () { var n = Date.now();
      if (document.hidden) hidAt = n; else if (hidAt) { var gone = n - hidAt; if (gone > 5000) { D.away++; D.awayMs += gone; D.ev.push({ t: n, k: "away", d: Math.round(gone / 1000) + " s" }); soon(); } hidAt = 0; } });
    addEventListener("pagehide", save);
    return {
      log: function (k, d, playing) { D.ev.push({ t: Date.now(), k: k, d: d || "", p: playing ? 1 : 0 }); if (D.ev.length > MAXEV) D.ev.splice(0, D.ev.length - MAXEV); soon(); },
      mark: function (k, d) { D.marks[k] = { t: Date.now(), d: d || "" }; soon(); },
      data: function () { return JSON.parse(JSON.stringify(D)); },
      reset: function () { D = { app: app, first: Date.now(), ev: [], active: 0, away: 0, awayMs: 0, sessions: 1, marks: {} }; save(); }
    };
  }
  // how the work was made: counts, and runs of steady, unchanged entry
  function summary(D, kinds) {
    var ev = (D && D.ev || []).filter(function (e) { return e.k !== "away"; }), by = {}, play = 0;
    ev.forEach(function (e) { by[e.k] = (by[e.k] || 0) + 1; if (e.p) play++; });
    var span = ev.length ? ev[ev.length - 1].t - ev[0].t : 0;
    // the longest run of "add" events with no change, delete or undo between them, and how even its pace was
    var addK = kinds && kinds.add || ["add"], fixK = kinds && kinds.fix || ["change", "delete", "move", "undo"], run = [], best = [];
    ev.forEach(function (e) { if (addK.indexOf(e.k) >= 0) { run.push(e.t); if (run.length > best.length) best = run.slice(); } else if (fixK.indexOf(e.k) >= 0) run = []; });
    var gaps = [], i; for (i = 1; i < best.length; i++) gaps.push((best[i] - best[i - 1]) / 1000);
    var mean = gaps.length ? gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length : 0, sd = gaps.length ? Math.sqrt(gaps.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / gaps.length) : 0;
    var fixes = ev.filter(function (e) { return fixK.indexOf(e.k) >= 0; }).length, adds = ev.filter(function (e) { return addK.indexOf(e.k) >= 0; }).length;
    return { n: ev.length, by: by, play: play, activeMin: Math.round((D && D.active || 0) / 6e4), away: D && D.away || 0, awayMin: Math.round((D && D.awayMs || 0) / 6e4), sessions: D && D.sessions || 1, span: span,
      run: best.length, runMean: mean, runEven: mean ? sd / mean : 0, adds: adds, fixes: fixes, first: D && D.first };
  }
  // the usual signs; apps add their own (for example "the drum beat is a preset")
  function signs(D, o) {
    o = o || {}; var s = summary(D, o.kinds), out = [];
    if (D && D.marks && D.marks.link) out.push("It was opened from a shared link, so the whole setup arrived at once (" + (D.marks.link.d || "link") + ").");
    if (o.minActive && s.activeMin < o.minActive) out.push("Only about " + s.activeMin + " minute" + (s.activeMin === 1 ? "" : "s") + " of active work in this browser (a piece like this usually takes " + o.minActive + "+).");
    if (o.wantPlay && s.n >= 6 && s.play === 0) out.push("None of the changes were made while the music was playing, although the assignment asks students to edit while listening.");
    if (s.run >= 8 && s.runMean > 0 && s.runEven < .45 && s.fixes <= 1) out.push(s.run + " " + (o.addWord || "items") + " entered one after another at an even pace (about " + s.runMean.toFixed(1) + " s each) with almost no changes, as if copied from somewhere.");
    else if (s.adds >= 8 && s.fixes === 0) out.push("Everything was entered without a single change, move or deletion.");
    if (s.away >= 5) out.push("The student left the page " + s.away + " times while working (" + s.awayMin + " min in all), for example to look something up or use another tool.");
    return out.concat(o.extra || []);
  }
  function html(D, o, h) {
    h = h || function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    o = o || {}; var s = summary(D, o.kinds), sg = signs(D, o), lvl = sg.length === 0 ? ["No signs", "#17602a", "#d9f2dc"] : sg.length === 1 ? ["One sign worth a look", "#7a5200", "#fdf0cf"] : ["Several signs worth a look", "#8f1d16", "#f9d9d6"];
    var kinds = Object.keys(s.by).sort(function (a, b) { return s.by[b] - s.by[a]; }).map(function (k) { return h((o.names && o.names[k]) || k) + " " + s.by[k]; }).join(" · ");
    return '<h2>' + h(o.title || "How it was made") + '</h2><div class="kpis"><div><b>' + s.activeMin + ' min</b>active work in this browser</div><div><b>' + s.n + '</b>changes recorded</div><div><b>' + s.play + '</b>made while the music played</div><div><b>' + s.fixes + '</b>fixes (changes, moves, deletions, undos)</div><div><b>' + s.away + '</b>times the student left the page</div><div><b>' + s.sessions + '</b>visit' + (s.sessions === 1 ? "" : "s") + ' to the page</div></div>' +
      (kinds ? '<p class="meta">Kinds of change: ' + kinds + '.</p>' : '') +
      '<h3>Signs of outside help (such as AI) <span style="font-size:.8rem;font-weight:700;padding:1px 9px;border-radius:99px;background:' + lvl[2] + ';color:' + lvl[1] + '">' + lvl[0] + '</span></h3>' +
      (sg.length ? '<ul>' + sg.map(function (x) { return '<li>' + h(x) + '</li>'; }).join("") + '</ul>' : '<p>The record looks like work done here, step by step, by ear.</p>') +
      '<p class="meta">These are signs, not proof. The record covers this browser only' + (s.first ? ', since ' + new Date(s.first).toLocaleDateString() : '') + ': work done on another computer, or after clearing the browser, doesn’t show. Talk with the student before drawing conclusions.</p>';
  }
  window.SAProc = { create: create, summary: summary, signs: signs, html: html };
})();
