/* Course audio player (copied from the MTC 501 site build so embedded steps match the course pages). Loaded by embed.js with theme=book.
   Course audio player: a flat, square play/pause button, seek bar and times in place of the browser's rounded controls.
   The <audio> stays in the page (hidden); without JavaScript the browser's own controls show. One clip plays at a time. */
(function () {
  var PLAY = '<svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';
  var PAUSE = '<svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3.2v11H3.5zM9.3 2.5h3.2v11H9.3z"/></svg>';
  function fmt(s) { if (!isFinite(s) || s < 0) s = 0; s = Math.floor(s); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function q(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
  var all = [];
  window.mtcPlayers = function (root) {
    (root || document).querySelectorAll("audio").forEach(function (a) {
      if (a.dataset.mp || a.dataset.saSeen || a.closest("[data-no-mp]")) return; a.dataset.mp = "1";
      var lab = a.closest(".listen") && a.closest(".listen").querySelector("span");
      var name = a.getAttribute("aria-label") || a.getAttribute("title") || (lab && lab.textContent) || "recording";
      var w = document.createElement("div"); w.className = "mp";
      w.innerHTML = '<button type="button" class="mp-btn" aria-label="Play ' + q(name) + '">' + PLAY + PAUSE + '</button>' +
        '<span class="mp-t cur">0:00</span><input class="mp-seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Seek: ' + q(name) + '">' +
        '<span class="mp-t end">–:––</span>';
      var src = a.currentSrc || a.getAttribute("src") || (a.querySelector("source") && a.querySelector("source").getAttribute("src")) || "";
      if (src && !a.hasAttribute("data-no-dl")) {   // download the recording (Adam, Dec 19 2026)
        var file = decodeURIComponent(src.split("?")[0].split("/").pop() || "recording.mp3");
        w.innerHTML += '<a class="mp-dl" href="' + q(src) + '" download="' + q(file) + '" aria-label="Download ' + q(name) + ' (' + q(file) + ')" title="Download"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 1.5h2v7.2l2.6-2.6 1.4 1.4L8 12.5 3 7.5l1.4-1.4L7 8.7z"/><path d="M2 13h12v2H2z"/></svg></a>';
      }
      a.controls = false; a.removeAttribute("controls"); a.style.display = "none";
      a.parentNode.insertBefore(w, a.nextSibling); w._a = a;
      var btn = w.querySelector(".mp-btn"), cur = w.querySelector(".cur"), end = w.querySelector(".end"), seek = w.querySelector(".mp-seek"), drag = false;
      function paint() { var d = a.duration, p = d ? a.currentTime / d : 0; if (!drag) seek.value = Math.round(p * 1000); seek.style.setProperty("--p", (seek.value / 10) + "%"); cur.textContent = fmt(a.currentTime); if (isFinite(d)) end.textContent = fmt(d); }
      btn.addEventListener("click", function () { if (a.paused) { var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } else a.pause(); });
      a.addEventListener("play", function () { all.forEach(function (o) { if (o !== a && !o.paused) o.pause(); }); w.classList.add("playing"); btn.setAttribute("aria-label", "Pause " + name); });
      a.addEventListener("pause", function () { w.classList.remove("playing"); btn.setAttribute("aria-label", "Play " + name); });
      ["timeupdate", "loadedmetadata", "durationchange", "seeked"].forEach(function (e) { a.addEventListener(e, paint); });
      seek.addEventListener("input", function () { drag = true; seek.style.setProperty("--p", (seek.value / 10) + "%"); if (isFinite(a.duration)) cur.textContent = fmt(seek.value / 1000 * a.duration); });
      seek.addEventListener("change", function () { drag = false; var go = function () { a.currentTime = seek.value / 1000 * a.duration; paint(); }; if (isFinite(a.duration)) go(); else { a.preload = "metadata"; a.load(); a.addEventListener("loadedmetadata", go, { once: true }); } });
      all.push(a);
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { window.mtcPlayers(); }); else window.mtcPlayers();

  // lesson steps draw (and redraw) their content after load: style new clips, and drop players whose clip was removed
  var pend = null;
  function sweep() { pend = null; document.querySelectorAll(".mp").forEach(function (w) { if (w._a && !document.contains(w._a)) w.remove(); }); window.mtcPlayers(); }
  function watch() { try { new MutationObserver(function () { if (!pend) pend = setTimeout(sweep, 80); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
})();
