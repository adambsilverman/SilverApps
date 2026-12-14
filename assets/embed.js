/* SilverApps embedded view. A lesson step can be shown inside another site's page (for example a course textbook in an LMS) as
   <lesson>.html?embed=1&course=1&theme=book#step=N
   embed=1  adds html.sa-embed: only that step's content shows (no site strip, step list, navigation or drills; see indie.css),
            reports the page height to the parent (postMessage {type:"silverapps-embed-height", h, step}) so its frame can fit
            the content, opens links in a new tab, and leaves the student's own place in the lesson (localStorage) alone.
   seen=a,b with embed=1: media the host page already showed in an earlier step (a YouTube id, or an audio/image file name) is
            replaced by a one-line note pointing back to it, so a page that runs several steps in a row doesn't repeat a clip.
   theme=x  adds html.sa-theme-x (indie.css has "book": serif type, paper and gold, square corners), with or without embed=1.
   Loaded in <head> on every page (common.py HEAD_ASSETS), so the classes are set before the page draws. */
(function () {
  var q = location.search, root = document.documentElement, t = /[?&]theme=([a-z0-9-]+)/.exec(q);
  if (t) root.classList.add("sa-theme-" + t[1]);
  // the course look (theme=book) also uses the course's own audio player in place of the browser's controls
  if (t && t[1] === "book") {
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "assets/book-player.css"; document.head.appendChild(l);
    var sc = document.createElement("script"); sc.src = "assets/book-player.js"; sc.defer = true; document.head.appendChild(sc);
  }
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
  var seen = (/[?&]seen=([^&#]+)/.exec(q) || [])[1];
  if (seen) {
    seen = decodeURIComponent(seen).split(",").filter(Boolean);
    var hit = function (src) { src = src || ""; for (var i = 0; i < seen.length; i++) if (src.indexOf(seen[i]) >= 0) return true; return false; };
    var dedupe = function () {
      var els = document.querySelectorAll("iframe[src], audio[src], audio source[src]");
      for (var i = 0; i < els.length; i++) {
        var el = els[i]; if (!hit(el.getAttribute("src"))) continue;
        var box = el.closest("figure") || el.closest(".lvideo") || el.closest("audio") || el;
        if (box.dataset.saSeen) continue; box.dataset.saSeen = "1";
        var media = el.closest("iframe") || el.closest("audio") || el, cap = box.querySelector && box.querySelector("figcaption");
        var what = (media.getAttribute("title") || media.getAttribute("aria-label") || (cap ? cap.textContent.split(/[:(]/)[0] : "")).replace(/\s*\(YouTube\)\s*$/, "").trim();
        var note = document.createElement("p"); note.className = "sa-seen-note";
        note.textContent = what ? "Listen again to \u201c" + what + "\u201d in the step above." : "Listen again to this example in the step above.";
        box.style.display = "none"; box.parentNode.insertBefore(note, box);
      }
    };
    document.addEventListener("DOMContentLoaded", function () { dedupe(); try { new MutationObserver(dedupe).observe(document.body, { childList: true, subtree: true }); } catch (e) {} });
  }
  document.addEventListener("click", function (e) {   // links leave the frame: open them in a new tab
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    var h = a.getAttribute("href"); if (!h || h.charAt(0) === "#" || /^javascript:/i.test(h)) return;
    a.target = "_blank"; a.rel = "noopener";
  }, true);
})();
