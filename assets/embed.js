/* SilverApps embedded view. A lesson step can be shown inside another site's page (for example a course textbook in an LMS) as
   <lesson>.html?embed=1&course=1&theme=book#step=N
   embed=1  adds html.sa-embed: only that step's content shows (no site strip, step list, navigation or drills; see indie.css),
            reports the page height to the parent (postMessage {type:"silverapps-embed-height", h, step}) so its frame can fit
            the content, opens links in a new tab, and leaves the student's own place in the lesson (localStorage) alone.
   theme=x  adds html.sa-theme-x (indie.css has "book": serif type, paper and gold, square corners), with or without embed=1.
   Loaded in <head> on every page (common.py HEAD_ASSETS), so the classes are set before the page draws. */
(function () {
  var q = location.search, root = document.documentElement, t = /[?&]theme=([a-z0-9-]+)/.exec(q);
  if (t) root.classList.add("sa-theme-" + t[1]);
  if (!/[?&]embed=1(?![0-9])/.test(q)) return;
  root.classList.add("sa-embed");
  window.SA_EMBED = true;
  var last = 0, timer = null;
  function post() {
    timer = null; var b = document.body; if (!b) return;
    var h = 0, kids = b.children;   // the bottom of the lowest visible element (the frame's own height doesn't count)
    for (var i = 0; i < kids.length; i++) { var r = kids[i].getBoundingClientRect(); if (r.height) h = Math.max(h, r.bottom + (window.scrollY || 0)); }
    h = Math.ceil(h + 4);
    if (Math.abs(h - last) < 2) return; last = h;
    try { parent.postMessage({ type: "silverapps-embed-height", h: h, step: (/[#&]step=(\d+)/.exec(location.hash) || [])[1] || null }, "*"); } catch (e) {}
  }
  function kick() { if (!timer) timer = setTimeout(post, 60); }
  document.addEventListener("DOMContentLoaded", function () { kick(); try { new ResizeObserver(kick).observe(document.body); } catch (e) { setInterval(post, 600); } });
  window.addEventListener("load", kick);
  window.addEventListener("message", function (e) { if (e.data && e.data.type === "silverapps-embed-ping") { last = 0; post(); } });
  document.addEventListener("click", function (e) {   // links leave the frame: open them in a new tab
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    var h = a.getAttribute("href"); if (!h || h.charAt(0) === "#" || /^javascript:/i.test(h)) return;
    a.target = "_blank"; a.rel = "noopener";
  }, true);
})();
