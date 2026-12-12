// SilverApps report viewer: loaded by grading reports that creative apps save (Game Scoring Lab, Multitrack Studio).
// A saved report holds the student's raw work as JSON (<script id="sa-report-data">). When the report is opened online, this
// script asks the app itself (in a hidden frame, ?render=1) to draw the report again from that data, so the report always
// shows the app's CURRENT grading view: new checklist items, new measurements, fixed wording. Offline, or if anything fails,
// the report stays exactly as it was saved. Nothing is sent anywhere: the data goes only to the app page, and nothing is stored.
(function () {
  "use strict";
  var el = document.getElementById("sa-report-data"), me = document.currentScript;
  if (!el || !me || window.__saReportView) return; window.__saReportView = 1;
  var data; try { data = JSON.parse(el.textContent); } catch (e) { return; }
  if (!data || !/^[a-z0-9-]+$/.test(data.app || "")) return;
  var page = new URL("../" + data.app + ".html?render=1", me.src).href, id = Math.random().toString(36).slice(2), done = false;
  var saved = { head: document.head.innerHTML, body: document.body.innerHTML }, fresh = null;
  var f = document.createElement("iframe");
  f.setAttribute("aria-hidden", "true"); f.tabIndex = -1; f.title = "report helper";
  f.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;visibility:hidden";
  function show(which) {
    var v = which === "fresh" ? fresh : saved; document.head.innerHTML = v.head; document.body.innerHTML = v.body; bar(which);
  }
  function bar(which) {
    var b = document.createElement("div"), when = data.when ? new Date(data.when).toLocaleString() : "";
    b.setAttribute("role", "note");
    b.style.cssText = "font:14px/1.4 system-ui,-apple-system,'Segoe UI',Arial,sans-serif;background:#eef4ff;border:1px solid #9db7e8;color:#14325c;border-radius:8px;padding:8px 12px;margin:0 0 14px;display:flex;flex-wrap:wrap;gap:8px;align-items:center";
    b.innerHTML = (which === "fresh" ? "<span>Updated to the current grading view of the app (the student's work is unchanged, saved " + when + ").</span>"
      : "<span>This is the report exactly as it was saved" + (when ? " (" + when + ")" : "") + ".</span>") +
      '<button type="button" style="font:inherit;font-weight:700;padding:3px 10px;border-radius:6px;border:1px solid #14325c;background:#fff;color:#14325c;cursor:pointer">' +
      (which === "fresh" ? "Show it as saved" : "Show the current view") + "</button>";
    b.querySelector("button").onclick = function () { show(which === "fresh" ? "saved" : "fresh"); };
    document.body.insertBefore(b, document.body.firstChild);
  }
  window.addEventListener("message", function (e) {
    if (e.source !== f.contentWindow) return; var m = e.data || {};
    if (m.type === "sa-report-ready") f.contentWindow.postMessage({ type: "sa-report-render", id: id, data: data, viewer: me.src }, "*");
    else if (m.type === "sa-report-html" && m.id === id && !done) {
      done = true; setTimeout(function () { f.remove(); }, 0);
      if (!m.html) return;   // keep the saved report
      var d = new DOMParser().parseFromString(m.html, "text/html");
      fresh = { head: d.head.innerHTML, body: d.body.innerHTML }; show("fresh");
    }
  });
  setTimeout(function () { if (!done) { done = true; f.remove(); } }, 25000);
  f.src = page; (document.body || document.documentElement).appendChild(f);
})();
