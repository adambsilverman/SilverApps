// SilverApps assignment checklists (SACheck). A live "what's done, what's left" list for a creative app, shown ONLY in course
// view: inside an LMS frame, or after arriving from a course link with ?course=1 (site.js adds html.sa-course / sa-in-lms).
// The public site never shows it. Each app defines its tasks; ?task=<id> in the link picks one (otherwise a menu does).
//   const ck = SACheck.create({ app: "multitrack-studio", before: el, tasks: { w1: { title, items: [ ... ] } } });
//   item: { id, label, how, eval: () => ({ part: 0..1, amt: "2 of 3", dt: "details" }) }  measured by the app
//      or { id, label, how, self: true }                                                  the student ticks it (said so, not measured)
//   ck.refresh() after changes (it also refreshes itself every few seconds); ck.report() → rows for a grading report, or null.
(function () {
  "use strict";
  var root = document.documentElement, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function course() { return root.classList.contains("sa-course") || root.classList.contains("sa-in-lms"); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  var CSS = ".sack{margin:14px 0;padding:14px 16px;border:2px solid #1d6b2f;border-radius:14px;background:#fbfdf9;color:#231d19;font:15px/1.4 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;text-align:left}" +
    ".sack h2{margin:0 0 2px;font:800 18px/1.25 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#231d19;text-transform:none;letter-spacing:0}.sack .n{font-size:14px;font-weight:700;color:#4f4842;margin-left:6px}" +
    ".sack p{margin:4px 0;color:#4f4842;font-size:14px}.sack select{font:inherit;padding:4px 8px;border-radius:8px;border:1px solid #8b8177;background:#fff;color:#231d19;max-width:100%}" +
    ".sack ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}.sack li{display:grid;grid-template-columns:28px 1fr auto;gap:4px 10px;align-items:center;padding:8px 10px;border:1px solid #d9d2c8;border-radius:10px;background:#fff;cursor:help}" +
    ".sack li.done{border-color:#9ccaa6;background:#f1faf2}.sack .mk{width:24px;height:24px;border-radius:50%!important;box-sizing:border-box;display:grid;place-items:center;font-weight:800;border:2px solid #b5aca1;color:#fff;font-size:14px}" +
    ".sack li.done .mk{background:#1d6b2f;border-color:#1d6b2f}.sack li.part .mk{border-color:#c2452d}.sack b.l{font-size:15px;color:#231d19}.sack .amt{font-weight:700;font-size:14px;color:#4f4842;white-space:nowrap}" +
    ".sack .dt{grid-column:2/4;font-size:14px;color:#4f4842}.sack .meter{grid-column:2/4;height:6px;background:#eee6dc;border-radius:99px;overflow:hidden}.sack .meter i{display:block;height:100%;background:#c2452d}" +
    ".sack .how{display:none;grid-column:2/4;font-size:14px;line-height:1.4;color:#14325c;background:#eef4ff;border:1px solid #9db7e8;border-radius:8px;padding:6px 9px;margin-top:2px}" +
    ".sack li:hover .how,.sack li:focus .how,.sack li.open .how{display:block}.sack li:focus-visible{outline:3px solid #2b6cd8;outline-offset:2px}" +
    ".sack .tick{grid-column:2/4;display:flex;gap:8px;align-items:center;font-size:14px;font-weight:600;color:#231d19;cursor:pointer}.sack .tick input{width:20px;height:20px;accent-color:#1d6b2f}" +
    ".sack-mode{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0;font:600 14px/1.3 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:inherit;position:relative}" +
    ".sack-mode button.sw{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:4px 12px 4px 6px;border-radius:999px;border:1px solid #8b8177;background:#fff;color:#231d19;font:inherit;cursor:pointer}" +
    ".sack-mode .kn{width:34px;height:20px;border-radius:99px;background:#b5aca1;position:relative;flex:none;transition:background .15s}.sack-mode .kn::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}" +
    ".sack-mode [aria-checked=true] .kn{background:#1d6b2f}.sack-mode [aria-checked=true] .kn::after{left:16px}" +
    ".sack-mode .tip{display:none;position:absolute;z-index:50;top:calc(100% + 6px);left:0;max-width:min(440px,92vw);padding:10px 12px;border-radius:10px;background:#14325c;color:#fff;font:400 14px/1.45 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3)}" +
    ".sack-mode:hover .tip,.sack-mode:focus-within .tip{display:block}.sack-mode .tip b{color:#ffe08a}" +
    ".sack .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";


  // the course-mode switch: on the public site, previews what students see when the app is linked from a course
  function toggle(before, features) {
    if (!before || !before.parentNode || root.classList.contains("sa-in-lms") || document.getElementById("sack-mode")) return null;   // inside an LMS it's always on
    if (!document.getElementById("sack-css")) { var st = document.createElement("style"); st.id = "sack-css"; st.textContent = CSS; document.head.appendChild(st); }
    var w = document.createElement("div"); w.className = "sack-mode"; w.id = "sack-mode";
    function draw() { var on = course();
      w.innerHTML = '<button type="button" class="sw" role="switch" aria-checked="' + on + '" aria-describedby="sack-tip"><span class="kn" aria-hidden="true"></span>Course mode: ' + (on ? "on" : "off") + "</button>" +
        '<span class="tip" id="sack-tip" role="tooltip"><b>Course mode</b> is how this app works when it’s opened from a course: embedded in an LMS such as D2L, or from a course link (one with <b>?course=1</b>). It adds ' + esc(features) +
        ". Links to drills and Test Yourself are hidden, because students take those inside the course, where scores are recorded. " + (on ? "Switch it off to see the public version." : "Switch it on to preview the course version; it lasts until you close this tab.") + "</span>"; }
    w.addEventListener("click", function (e) { if (!e.target.closest("button.sw")) return;
      var u = new URL(location.href); u.searchParams.set("course", course() ? "0" : "1"); location.href = u.href; });
    before.parentNode.insertBefore(w, before); draw();
    new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ["class"] });
    return w;
  }
  function create(o) {
    var app = o.app, tasks = o.tasks, K = "sacheck:" + app, box = document.createElement("section"), timer = 0, forced = false, override = null;
    var q = (location.search.match(/[?&]task=([\w-]+)/) || [])[1];
    if (q && tasks[q]) { try { sessionStorage.setItem(K + ":task", q); } catch (e) {} }
    var task = q && tasks[q] ? q : (function () { try { var t = sessionStorage.getItem(K + ":task"); return tasks[t] ? t : ""; } catch (e) { return ""; } })();
    box.className = "sack"; box.hidden = true; box.setAttribute("aria-labelledby", K + "-h");
    if (!document.getElementById("sack-css")) { var st = document.createElement("style"); st.id = "sack-css"; st.textContent = CSS; document.head.appendChild(st); }
    (o.before && o.before.parentNode ? o.before.parentNode.insertBefore(box, o.before) : document.body.appendChild(box));
    toggle(box, o.features || "an assignment checklist that shows what’s done and what’s left, with how-to tips");
    function ticks() { return override || store(K + ":" + task + ":self") || {}; }
    function rows() {
      if (!task) return [];
      var T = ticks();
      return tasks[task].items.map(function (it) {
        var r; if (it.self) r = { part: T[it.id] ? 1 : 0, amt: T[it.id] ? "you checked it" : "check it yourself", dt: "" };
        else { try { r = it.eval() || {}; } catch (e) { r = { part: 0, amt: "?", dt: "" }; } }
        var part = Math.max(0, Math.min(1, +r.part || 0));
        return { id: it.id, label: it.label, how: it.how || "", self: !!it.self, part: part, done: part >= 1, amt: r.amt || "", dt: r.dt || "" };
      });
    }
    function draw() {
      var on = course(); box.hidden = !on; if (!on) return;
      var open = box.querySelector("li.open"), keep = open && open.getAttribute("data-id"), R = rows(), n = R.filter(function (x) { return x.done; }).length;
      var opts = Object.keys(tasks).map(function (k) { return '<option value="' + k + '"' + (k === task ? " selected" : "") + ">" + esc(tasks[k].title) + "</option>"; }).join("");
      box.innerHTML = '<h2 id="' + K + '-h">Assignment checklist' + (task ? '<span class="n">' + n + " of " + R.length + " done</span>" : "") + "</h2>" +
        '<p><label>Assignment: <select data-task><option value="">Choose…</option>' + opts + "</select></label></p>" +
        (task ? "<p>Updates as you work. Point at an item (or tap it) to see how to do it. Items with a box are for you to check yourself.</p><ul>" + R.map(function (x) {
          return '<li data-id="' + x.id + '" tabindex="0" class="' + (x.done ? "done" : x.part > 0 ? "part" : "") + (x.id === keep ? " open" : "") + '"><span class="mk" aria-hidden="true">' + (x.done ? "✓" : "") + "</span>" +
            '<b class="l">' + esc(x.label) + '<span class="sr">: ' + (x.done ? "done" : "still to do") + '</span></b><span class="amt">' + esc(x.amt) + "</span>" +
            (x.self ? '<label class="tick"><input type="checkbox" data-self="' + x.id + '"' + (x.done ? " checked" : "") + "> I did this</label>" : (x.part < 1 ? '<span class="meter" aria-hidden="true"><i style="width:' + Math.round(x.part * 100) + '%"></i></span>' : "")) +
            (x.dt ? '<span class="dt">' + esc(x.dt) + "</span>" : "") + (x.how ? '<span class="how"><b>How:</b> ' + esc(x.how) + "</span>" : "") + "</li>"; }).join("") + "</ul>" : "<p>Choose the assignment you're working on to see what it needs.</p>");
    }
    box.addEventListener("change", function (e) {
      var t = e.target;
      if (t.matches("[data-task]")) { task = t.value; try { sessionStorage.setItem(K + ":task", task); } catch (er) {} draw(); return; }
      if (t.matches("[data-self]")) { var T = ticks(); T[t.getAttribute("data-self")] = t.checked; store(K + ":" + task + ":self", T); draw(); var b = box.querySelector('[data-self="' + t.getAttribute("data-self") + '"]'); if (b) b.focus(); }
    });
    box.addEventListener("click", function (e) {
      if (e.target.closest("label.tick, select")) return; var li = e.target.closest("li"); if (!li) return;
      var on = !li.classList.contains("open"); box.querySelectorAll("li.open").forEach(function (x) { x.classList.remove("open"); }); if (on) li.classList.add("open");
    });
    box.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.matches("li")) { e.preventDefault(); e.target.click(); } });
    function refresh() { clearTimeout(timer); timer = setTimeout(function () { if (!box.contains(document.activeElement)) draw(); }, 120); }
    setInterval(function () { if (!document.hidden && !box.contains(document.activeElement)) draw(); }, 2500);
    new MutationObserver(function () { if (box.hidden === course()) draw(); }).observe(root, { attributes: true, attributeFilter: ["class"] });
    draw();
    return {
      refresh: refresh, el: box,
      task: function () { return task; },
      // rows for a grading report (only in course view, with a task chosen)
      // a saved report being re-drawn (?render=1) has no course view: it passes the task it was saved with
      force: function (t, T) { forced = true; if (tasks[t]) task = t; override = T || {}; },
      state: function () { return course() && task ? { task: task, ticks: ticks() } : null; },   // saved inside a report
      report: function () { if (!(forced || course()) || !task) return null; return { task: task, title: tasks[task].title, rows: rows() }; },
      reportHTML: function (h) { var r = this.report(); if (!r) return ""; h = h || esc;
        return "<h2>Checklist: " + h(r.title) + "</h2><table><tr><th></th><th>Task</th><th>How much</th><th>Details</th></tr>" + r.rows.map(function (x) {
          return "<tr><td>" + (x.done ? "✅" : x.part > 0 ? "⏳" : "⬜") + "</td><td>" + h(x.label) + "</td><td><b>" + h(x.amt) + "</b></td><td>" + h(x.self ? "Checked by the student (not measured)." : x.dt) + "</td></tr>"; }).join("") +
          "</table><p class=\"meta\">✅ done · ⏳ started · ⬜ not started. " + r.rows.filter(function (x) { return x.done; }).length + " of " + r.rows.length + " done.</p>"; }
    };
  }
  window.SACheck = { create: create, course: course, toggle: toggle };
})();
