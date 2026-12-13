/* SilverApps — make Web Audio play on iPhone and iPad.
   1. Every AudioContext a page creates is remembered and resumed (with a silent one-sample sound) on the first tap, click or key,
      and again whenever the page comes back into view (iOS suspends audio when you switch apps or lock the screen).
   2. iOS mutes Web Audio when the ring/silent switch is set to silent. Declaring the page a "playback" audio session (iOS 17+)
      and, on older versions, playing a silent <audio> loop makes the apps play like a music app instead. */
(function () {
  var Base = window.AudioContext || window.webkitAudioContext;
  if (!Base) return;
  var list = [], unlocked = false, isApple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && "ontouchend" in document);
  function kick(c) {
    try { if (c.state !== "running" && c.state !== "closed") { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
    try { var b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) {}
  }
  function Wrapped(opts) { var c = opts ? new Base(opts) : new Base(); list.push(c); if (unlocked) kick(c); return c; }
  Wrapped.prototype = Base.prototype;
  try { window.AudioContext = Wrapped; if (window.webkitAudioContext) window.webkitAudioContext = Wrapped; } catch (e) {}
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  // A "playback" session can't record: iOS then refuses the mic (InvalidStateError: AudioSession category is not
  // compatible with audio capture). Switch to "play-and-record" while a mic is open, and back when every mic track ends.
  var md = navigator.mediaDevices, liveMics = 0;
  function setSession(t) { try { if (navigator.audioSession && navigator.audioSession.type !== t) navigator.audioSession.type = t; } catch (e) {} }
  if (navigator.audioSession && md && md.getUserMedia) {
    var gum = md.getUserMedia.bind(md);
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    // iOS changes the category only while the session is idle: pause our sounds, switch, open the mic, then resume them.
    function quiet() {
      var paused = list.filter(function (x) { return x.state === "running"; });
      return Promise.all(paused.map(function (x) { return x.suspend().catch(function () {}); })).then(function () {
        var n = 0; return (function idle() { return navigator.audioSession.state !== "active" || n++ > 10 ? paused : wait(50).then(idle); })();
      });
    }
    function wake(paused) { paused.forEach(function (x) { if (x.state === "suspended") x.resume().catch(function () {}); }); }
    md.getUserMedia = function (c) {
      if (!c || !c.audio) return gum(c);
      var paused = [];
      return quiet().then(function (p) { paused = p; setSession("play-and-record"); return gum(c); })
        .catch(function (e) {   // still refused: let iOS choose the category itself and try once more
          if (!e || e.name !== "InvalidStateError") throw e;
          setSession("auto"); return wait(150).then(function () { return gum(c); });
        })
        .then(function (s) {
          wake(paused);
          s.getAudioTracks().forEach(function (tr) {
            liveMics++; var done = false, end = function () { if (done) return; done = true; if (--liveMics <= 0) { liveMics = 0; setSession("playback"); } };
            var stop = tr.stop.bind(tr); tr.stop = function () { stop(); end(); }; tr.addEventListener("ended", end);
          });
          return s;
        }, function (e) { wake(paused); if (liveMics <= 0) setSession("playback"); throw e; });
    };
  }
  var tag = null;
  function silentLoop() {   // a valid half-second of silence, looped, so older iOS treats the page as media playback
    if (tag || !isApple) return;
    var n = 4000, buf = new Uint8Array(44 + n), v = new DataView(buf.buffer), w = function (o, s) { for (var i = 0; i < s.length; i++) buf[o + i] = s.charCodeAt(i); };
    w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, "data"); v.setUint32(40, n, true);
    for (var i = 0; i < n; i++) buf[44 + i] = 128;
    tag = document.createElement("audio"); tag.setAttribute("playsinline", ""); tag.setAttribute("x-webkit-airplay", "deny"); tag.loop = true; tag.preload = "auto";
    tag.src = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
    var p = tag.play(); if (p && p.catch) p.catch(function () {});
  }
  function unlock() {
    unlocked = true;
    if (isApple && !(navigator.audioSession)) silentLoop();
    list.forEach(kick);
  }
  ["touchend", "pointerup", "click", "keydown"].forEach(function (ev) { window.addEventListener(ev, unlock, true); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { list.forEach(kick); if (tag && tag.paused) { var p = tag.play(); if (p && p.catch) p.catch(function () {}); } }
    else if (tag) tag.pause();
  });
})();
