
window.LV = (() => {
  // ===== Shared visual helpers for lessons: icons, big-idea banner, icon cards, call-outs, timelines, numbered steps,
  // good/bad comparisons, chips and share bars. Styles: ly-*, pp-*, lv-* in extra.css. Every visual has visible text labels. =====
  const IC = {
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 20a5 5 0 0 1 6.5-4.8"/>',
    band: '<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><path d="M2 19a5 5 0 0 1 10 0M12 19a5 5 0 0 1 10 0"/>',
    pencil: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    quote: '<path d="M4 4h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
    chat: '<path d="M4 4h16v11H10l-5 4v-4H4z"/>',
    note: '<path d="M9 18V5l10-2v13"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="16" r="2.2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
    headphones: '<path d="M4 16v-4a8 8 0 0 1 16 0v4"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    gift: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/>',
    crown: '<path d="M3 18h18L19 7l-4 4-3-6-3 6-4-4z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.4-2.9-5.5-3"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    balance: '<path d="M12 4v16M6 20h12M4 8h16M7 8l-3 6h6zM17 8l-3 6h6z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
    folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
    repeat: '<path d="M4 9a5 5 0 0 1 5-5h9l-3-3M20 15a5 5 0 0 1-5 5H6l3 3"/>',
    pie: '<path d="M12 3v9h9a9 9 0 1 1-9-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    percent: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    contract: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h4M9 19c1-2 2 1 3-1"/>',
    register: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>',
    vinyl: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 6a6 6 0 0 1 6 6"/>',
    ear: '<path d="M8 9a5 5 0 1 1 9 3c-1 1.5-3 2-3 4a3 3 0 0 1-6 0"/><path d="M11 10a2 2 0 1 1 3 1.7"/>',
    spark: '<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    piano: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M8 5v9M12 5v9M16 5v9M7 14h2M11 14h2M15 14h2"/>',
    guitar: '<path d="M13.5 10.5L20 4M18 2.5l3.5 3.5"/><path d="M11 9.5c-2-1-4.5-.5-6 1.5-2 2.5-1.5 6 1 8s6 1.5 8-1c1.5-2 1.5-4 .5-6"/><circle cx="9" cy="15" r="1.5"/>',
    sax: '<path d="M15 3h4M17 3v9a6 6 0 0 1-12 0v-1"/><circle cx="5" cy="9" r="2"/><path d="M11 12h2M11 15h2"/>',
    drum: '<ellipse cx="12" cy="8" rx="8" ry="3"/><path d="M4 8v8c0 1.7 3.6 3 8 3s8-1.3 8-3V8M7 10.5v8M17 10.5v8"/>',
    pulse: '<path d="M3 12h3l2-5 3 10 3-8 2 3h5"/>',
    wave: '<path d="M2 12h3l2-6 3 12 3-9 2 5 2-2h5"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    chord: '<circle cx="8" cy="17" r="2"/><circle cx="8" cy="11" r="2"/><circle cx="8" cy="5" r="2"/><path d="M10 5v12"/><path d="M14 8h7M14 14h7"/>',
    scale: '<path d="M3 19h4v-4h4v-4h4V7h4V3"/>',
    stairs: '<path d="M3 19h4v-4h4v-4h4V7h4V3"/>',
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
    seed: '<path d="M12 21V11"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7zM12 14c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"/>',
    tree: '<path d="M12 21v-6"/><path d="M12 3l6 8h-3l4 5H5l4-5H6z"/>',
    puzzle: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z"/>',
    shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    mirror: '<path d="M12 3v18"/><path d="M8 7l-4 5 4 5M16 7l4 5-4 5"/>',
    scissors: '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5L20 18M8 15.5L20 6"/>',
    eraser: '<path d="M8 20h12M4 15l9-9 6 6-7 7H8z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7c-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.5-1.5L8 15"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4z"/>',
    book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
    lead: '<path d="M3 6h18M3 10h18M3 14h18M3 18h18"/><path d="M8 3h3M14 3h3"/><circle cx="9" cy="14" r="1.6" fill="currentColor"/>',
    score: '<path d="M3 6h18M3 10h18M3 14h18M3 18h18"/><circle cx="9" cy="14" r="1.6" fill="currentColor"/><circle cx="15" cy="10" r="1.6" fill="currentColor"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    arrowup: '<path d="M12 20V4M6 10l6-6 6 6"/>',
    hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    beam: '<path d="M6 18V7M18 15V5M6 7l12-2M6 10l12-2"/><circle cx="4.5" cy="18" r="2"/><circle cx="16.5" cy="15" r="2"/>',
    tie: '<path d="M4 15c4 5 12 5 16 0"/><circle cx="4" cy="12" r="2"/><circle cx="20" cy="12" r="2"/>',
    ruler: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    fire: '<path d="M12 21c-4 0-7-3-7-6.5 0-3 2-4.5 3-7 1 2 2 2.5 3 2.5 0-3 1-6 4-7-1 3 3 5 3 9.5C21 18 16 21 12 21z"/>',
    one: '<circle cx="12" cy="12" r="9"/><path d="M10.5 9l2-1.5V16"/>',
  };
  const icon = (k, cls = "pp-ic") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k] || IC.spark}</svg>`;
  const BIG = (k, t) => `<div class="ly-big"><span class="ly-bigic">${icon(k, "ly-ic28")}</span><p>${t}</p></div>`;
  const CARDS = items => `<ul class="pp-cards ly-cards">${items.map(([k, t, d, foot]) => `<li><span class="pp-cic">${icon(k)}</span><div><b>${t}</b>${d ? `<p>${d}</p>` : ""}${foot ? `<p class="pp-foot">${foot}</p>` : ""}</div></li>`).join("")}</ul>`;
  const TIP = (k, t) => `<div class="pp-callout ly-try">${icon(k)}<div>${t}</div></div>`;
  const TL = (cap, items) => `<figure class="pp-tlwrap"><figcaption>${cap}</figcaption><ol class="pp-tl">${items.map(([y, t, d]) => `<li><span class="pp-yr">${y}</span><div><b>${t}</b>${d ? `<br>${d}` : ""}</div></li>`).join("")}</ol></figure>`;
  const STEPS = (items, word = "Step") => `<ol class="ly-check">${items.map(([k, t, d], i) => `<li><span class="ly-cnode">${icon(k)}</span><div><span class="ly-cnum">${word} ${i + 1}</span><b>${t}</b>${d ? `<p>${d}</p>` : ""}</div></li>`).join("")}</ol>`;
  const VS = (good, bad, gh = "Try this", bh = "Not this") => `<div class="ly-vs"><div class="ly-good"><p class="ly-vh"><span aria-hidden="true">✓</span> ${gh}</p><p>${good}</p></div><div class="ly-bad"><p class="ly-vh"><span aria-hidden="true">✗</span> ${bh}</p><p>${bad}</p></div></div>`;
  const CHIPS = (label, items) => `<div class="lv-chips"><span class="lv-chlab">${label}</span>${items.map(t => `<span class="lv-chip">${t}</span>`).join("")}</div>`;
  const FLOW = (cap, items) => `<figure class="ly-fig"><figcaption>${cap}</figcaption><ol class="lv-flow">${items.map(([k, t, d]) => `<li><span class="lv-fnode">${icon(k)}</span><b>${t}</b>${d ? `<small>${d}</small>` : ""}</li>`).join("")}</ol></figure>`;
  const SHARE = (cap, parts, note) => `<figure class="ly-fig"><figcaption>${cap}</figcaption><div class="lv-share" role="img" aria-label="${parts.map(([n, p]) => `${n} ${p}%`).join(", ")}">${parts.map(([n, p], i) => `<span class="lv-sh${i % 4}" style="flex:${p}"><b>${p}%</b><small>${n}</small></span>`).join("")}</div>${note ? `<p class="ly-cap">${note}</p>` : ""}</figure>`;
  return { IC, icon, BIG, CARDS, TIP, TL, STEPS, VS, CHIPS, FLOW, SHARE };
})();

window.FAM = (() => {
  // ===== Meter and Beaming. Engine: build/harmony/engine.js =====
  const P = "B4";
  const tokN = x => { const rest = /r/.test(x), tie = /~/.test(x), d = x.replace(/[r~]/g, ""); return { k: rest ? [] : [P], d, tie }; };
  // percussion rhythm: bars are strings of tokens, or { r: "tokens", time: "5/8", groups: [...] }
  const rh = (time, bars, o = {}) => ({ type: "score", clefs: ["percussion"], time, vf: "C", sig: {}, bpm: o.bpm || 96, final: o.final, groups: o.groups, minBar: o.minBar, bars: bars.map(b => typeof b === "string" ? { t: [b.split(" ").map(tokN)] } : Object.assign({ t: [b.r.split(" ").map(tokN)] }, b.time ? { time: b.time } : {}, b.groups ? { groups: b.groups } : {}, b.minBar ? { minBar: b.minBar } : {})) });
  // Dr. Silverman's MTC 501 examples (assets/img|audio/meter); lyrics removed, excerpts used for educational purposes
  const MX = (f, w, h, alt, cap, aud, max) => `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/meter/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">This browser can't play this audio clip.</audio>` : ""}<img src="assets/img/meter/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
  const fig = (U, sp, cap, o) => U.fig(sp, cap, Object.assign({ small: true, play: window.__harm ? window.__harm.H.withClick(sp) : null }, o || {}));
  const KIND = {
    "2/4": "simple duple", "3/4": "simple triple", "4/4": "simple quadruple", "2/2": "simple duple", "3/8": "simple triple", "3/2": "simple triple",
    "6/8": "compound duple", "9/8": "compound triple", "12/8": "compound quadruple", "6/4": "compound duple",
    "5/8": "asymmetrical", "7/8": "asymmetrical", "5/4": "asymmetrical", "7/4": "asymmetrical", "11/8": "asymmetrical",
  };
  const BEATS = { "2/4": [2, "quarter"], "3/4": [3, "quarter"], "4/4": [4, "quarter"], "2/2": [2, "half"], "3/8": [3, "eighth"], "3/2": [3, "half"], "6/8": [2, "dotted quarter"], "9/8": [3, "dotted quarter"], "12/8": [4, "dotted quarter"], "6/4": [2, "dotted half"] };
  // one beat of rhythm (tokens)
  const SIMPLE = [["q"], ["8", "8"], ["8", "8"], ["16", "16", "16", "16"], ["8d", "16"], ["8", "16", "16"], ["16", "16", "8"]];
  const COMPOUND = [["qd"], ["8", "8", "8"], ["8", "8", "8"], ["q", "8"], ["8", "q"], ["16", "16", "8", "8"], ["8d", "16", "8"]];
  const METERS = { "2/4": ["s", 2, ["1/4"]], "3/4": ["s", 3, ["1/4"]], "4/4": ["s", 4, ["1/4"]], "6/8": ["c", 2, ["3/8"]], "9/8": ["c", 3, ["3/8"]], "12/8": ["c", 4, ["3/8"]] };
  function barOf(H, ts) {
    const [t, n] = METERS[ts]; let cells = [];
    for (let g = 0; g < 30; g++) { cells = Array.from({ length: n }, () => H.rnd(t === "s" ? SIMPLE : COMPOUND)); if (t === "s" && ts !== "2/4" ? cells.some(c => c.length > 1 && c[0] !== "q") : true) break; }
    return cells.flat().join(" ");
  }

  // ---------- meter player: beats and divisions on a synthesized drum kit ----------
  const MP = { m: "4/4", div: true, beat: true, sub: false, bpm: 84, on: false };
  const MTR = {   // groups: divisions per beat; kind
    "2/4": [[2, 2], "Simple duple"], "3/4": [[2, 2, 2], "Simple triple"], "4/4": [[2, 2, 2, 2], "Simple quadruple"],
    "6/8": [[3, 3], "Compound duple"], "9/8": [[3, 3, 3], "Compound triple"], "12/8": [[3, 3, 3, 3], "Compound quadruple"],
    "5/8 (2+3)": [[2, 3], "Asymmetrical: 2 + 3"], "5/8 (3+2)": [[3, 2], "Asymmetrical: 3 + 2"], "7/8 (2+2+3)": [[2, 2, 3], "Asymmetrical: 2 + 2 + 3"], "7/8 (3+2+2)": [[3, 2, 2], "Asymmetrical: 3 + 2 + 2"] };
  let KAC = null, KNZ = null, kTimer = 0, kNext = 0, kI = 0, kQ = [];
  function kac() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; if (!KAC) KAC = new C(); if (KAC.state === "suspended") KAC.resume(); return KAC; }
  function kdrum(kind, t, v) {
    const A = KAC; if (!KNZ) { KNZ = A.createBuffer(1, A.sampleRate * .5, A.sampleRate); const d = KNZ.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const g = A.createGain(); g.connect(A.destination);
    const nz = (type, f, len, a) => { const n = A.createBufferSource(), fl = A.createBiquadFilter(), ng = A.createGain(); n.buffer = KNZ; fl.type = type; fl.frequency.value = f; ng.gain.setValueAtTime(a * v, t); ng.gain.exponentialRampToValueAtTime(.001, t + len); n.connect(fl); fl.connect(ng); ng.connect(g); n.start(t); n.stop(t + len + .02); };
    const osc = (f0, f1, len, a) => { const o = A.createOscillator(), og = A.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len * .5); og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(a * v, t + .002); og.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(og); og.connect(g); o.start(t); o.stop(t + len + .02); };
    if (kind === "kick") osc(150, 45, .45, 1);
    if (kind === "snare") { nz("bandpass", 2000, .2, .55); osc(200, 150, .12, .35); }
    if (kind === "tom") osc(170, 110, .3, .7);
    if (kind === "hat") nz("highpass", 7500, .05, .35);
    if (kind === "shk") nz("highpass", 10000, .035, .22);
  }
  // strong beat = kick; medium (the 3rd beat of quadruple meters) = tom; weak beats = snare; divisions = hi-hat; subdivisions (each division split in two) = shaker
  function kStart() { if (!kac()) return; MP.on = true; kI = 0; kQ = []; kNext = KAC.currentTime + .1; kTimer = setInterval(kTick, 25); requestAnimationFrame(kDraw); }
  function kStop() { MP.on = false; clearInterval(kTimer); document.querySelectorAll(".mpd.now").forEach(e => e.classList.remove("now")); }
  function kTick() {
    if (!document.querySelector("[data-mp]")) { kStop(); return; }
    const g = MTR[MP.m][0], n = g.reduce((a, b) => a + b, 0), simple = g.every(x => x === 2), dv = simple ? 60 / MP.bpm / 2 : 60 / MP.bpm / 3;   // in compound and asymmetrical meters the eighth stays constant
    const starts = []; g.reduce((a, b) => (starts.push(a), a + b), 0);
    const spd = MP.sub ? 2 : 1;
    while (kNext < KAC.currentTime + .12) {
      const i = Math.floor(kI / spd) % n, on = kI % spd === 0, b = on ? starts.indexOf(i) : -1, quad = g.length === 4;
      if (b >= 0 && MP.beat) kdrum(b === 0 ? "kick" : quad && b === 2 ? "tom" : "snare", kNext, b === 0 ? 1 : .8);
      if (on && MP.div) kdrum("hat", kNext, b >= 0 ? .9 : .6);
      if (MP.sub && !on) kdrum("shk", kNext, .8);
      kQ.push([kNext, on ? i : "s" + i]); kNext += dv / spd; kI++;
    }
  }
  function kDraw() { if (!MP.on) return; let cur = null; while (kQ.length && kQ[0][0] <= KAC.currentTime) cur = kQ.shift()[1]; if (cur != null) { document.querySelectorAll(".mpd.now").forEach(e => e.classList.remove("now")); const el = document.querySelector(typeof cur === "string" ? `.mpd[data-s="${cur.slice(1)}"]` : `.mpd[data-i="${cur}"]`); if (el) el.classList.add("now"); } requestAnimationFrame(kDraw); }
  const mpDots = () => { const g = MTR[MP.m][0]; let i = 0; return g.map((d, b) => `<span class="mpb">${Array.from({ length: d }, (_, k) => { const j = i++; return `<i class="mpd${k === 0 ? " beat" : ""}${k === 0 && b === 0 ? " one" : ""}" data-i="${j}"></i>` + (MP.sub ? `<i class="mpd sub" data-s="${j}"></i>` : ""); }).join("")}</span>`).join(""); };
  const mpKindText = () => { const g = MTR[MP.m][0]; return `<b>${MTR[MP.m][1]}</b>: ${g.length} beats, each divided into ${[...new Set(g)].join(" or ")}${MP.sub ? `; each division split in two (subdivisions)` : ""}.`; };
  const mpView = () => `<div class="toy hw" data-mp style="--hwc:#2FAE4E;--hwt:#111;--hwf:'hw-russo-one'"><div class="hwplate"><span class="hwname">Meter Machine</span><span class="hwmodel">MT-3</span></div>
    ${[["Simple", ["2/4", "3/4", "4/4"]], ["Compound", ["6/8", "9/8", "12/8"]], ["Asymmetrical", ["5/8 (2+3)", "5/8 (3+2)", "7/8 (2+2+3)", "7/8 (3+2+2)"]]].map(([lab, ms]) => `<div class="toy-row mprow" role="group" aria-label="${lab} meters"><span class="mplab">${lab}</span>${ms.map(m => `<button class="play" data-mpm="${m}" aria-pressed="${m === MP.m}">${m}</button>`).join("")}</div>`).join("")}
    <div class="toy-row"><button class="play" data-mpx="go">${MP.on ? "■ Stop" : "▶ Play"}</button>
      <label><input type="checkbox" data-mpx="beat" ${MP.beat ? "checked" : ""}> Beats (kick, snare${"/"}tom)</label>
      <label><input type="checkbox" data-mpx="div" ${MP.div ? "checked" : ""}> Divisions (hi-hat)</label>
      <label><input type="checkbox" data-mpx="sub" ${MP.sub ? "checked" : ""}> Subdivisions (shaker)</label>
      <label>Tempo <input type="range" data-mpx="bpm" min="40" max="160" value="${MP.bpm}"> <output id="mpBpm">${MP.bpm}</output></label></div>
    <p class="mpkind" id="mpKind">${mpKindText()}</p>
    <div class="mpdots" id="mpDots" aria-hidden="true">${mpDots()}</div></div>`;
  if (!window.__mpWired) { window.__mpWired = true;
    document.addEventListener("click", e => { const m = e.target.closest("[data-mpm]"); if (m) { MP.m = m.dataset.mpm; document.querySelectorAll("[data-mpm]").forEach(b => b.setAttribute("aria-pressed", b === m)); document.getElementById("mpDots").innerHTML = mpDots(); const g = MTR[MP.m][0]; document.getElementById("mpKind").innerHTML = mpKindText(); kI = 0; kQ = []; if (!MP.on) kStart(); return; }
      const x = e.target.closest('[data-mpx="go"]'); if (x) { MP.on ? kStop() : kStart(); x.textContent = MP.on ? "■ Stop" : "▶ Play"; } });
    document.addEventListener("change", e => { const x = e.target.closest("[data-mpx]"); if (!x || x.type !== "checkbox") return;
      if (x.dataset.mpx === "sub" && MP.sub !== x.checked) { kI = x.checked ? kI * 2 : Math.floor(kI / 2); kQ = []; }
      MP[x.dataset.mpx] = x.checked;
      if (x.dataset.mpx === "sub") { document.getElementById("mpDots").innerHTML = mpDots(); document.getElementById("mpKind").innerHTML = mpKindText(); } });
    document.addEventListener("input", e => { const x = e.target.closest('[data-mpx="bpm"]'); if (!x) return; MP.bpm = +x.value; document.getElementById("mpBpm").textContent = MP.bpm; }); }

  const FACTS = [
    ["Meter is…", "the recurring pattern of strong and weak beats", ["the speed of the beat", "the length of a phrase", "the key of a piece"], "Duple (strong–weak), triple (strong–weak–weak), quadruple."],
    ["In simple meter, each beat divides into…", "two", ["three", "four", "five"], "The beat is an undotted value."],
    ["In compound meter, each beat divides into…", "three", ["two", "four", "five"], "The beat is a dotted value."],
    ["In compound meter, the top number of the time signature counts…", "divisions of the beat (beats × 3)", ["beats", "bars", "measures per phrase"], "6/8 = two beats of three eighths."],
    ["An asymmetrical meter…", "has beats of unequal length, like 5/8 grouped 2 + 3", ["changes time signature often", "has no beat", "is always compound"], "Also called additive or irregular meter."],
    ["Mixed meter means…", "the time signature changes often, as a consistent feature", ["two meters at once", "a single change for a new section", "meter with no time signature"], "Two meters at once is polymeter."],
    ["When the meter changes at the start of a new line, the copyist should…", "put a cautionary time signature at the end of the previous line", ["repeat the time signature on every line", "omit the new time signature", "add a double bar in every part"], "Readers get a warning before the line break."],
    ["An anacrusis (pick-up) is…", "one or more notes before the first downbeat", ["an accented note on beat 1", "a note held over the bar line", "a change of meter"], "The last bar is often shortened to balance it."],
    ["Syncopation is…", "a note starting on a weak beat or offbeat and held into a stronger one", ["three notes in the time of two", "a pick-up", "a change of tempo"], "It goes against the meter's normal accents."],
    ["A hemiola is…", "three groups in the time of two (or two in the time of three), shifting the meter's feel", ["a note before the downbeat", "any tied note", "a fast tempo"], "Often two bars of 3/4 felt as three bars of 2/4, at cadences."],
    ["Beams should show…", "the beats of the meter", ["the melodic contour", "the syllables of the text", "nothing in particular"], "Beam by beat: in twos (or fours) in simple meter, threes in compound."],
    ["In 4/4, eighth notes may be beamed in fours, but never…", "across the middle of the bar (beats 2–3)", ["within beat 1", "in pairs", "with a rest"], "The middle of the bar must stay visible."],
    ["Older vocal music beamed notes…", "only within a melisma (one syllable); each syllable got its own flag", ["the same as instrumental music", "never", "in groups of four always"], "Modern editions usually beam vocal parts by beat, like instrumental music."],
    ["3/4 and 6/8 both hold six eighth notes. What tells them apart?", "the grouping: 3/4 beams in twos (three beats), 6/8 in threes (two beats)", ["nothing", "6/8 is faster", "3/4 always has quarter notes"], "Beaming shows the beat."],
  ];

  // ---------- add the bar lines: notes in a row with no bar lines; tap the gaps where each bar ends ----------
  const EI = { w: 8, hd: 6, h: 4, qd: 3, q: 2, "8d": 1.5, "8": 1, "16": .5 };
  const GL = { w: "𝅝", hd: "𝅗𝅥.", h: "𝅗𝅥", qd: "♩.", q: "♩", "8d": "♪.", "8": "♪", "16": "𝅘𝅥𝅯" };
  const GN = { w: "whole note", hd: "dotted half note", h: "half note", qd: "dotted quarter note", q: "quarter note", "8d": "dotted eighth note", "8": "eighth note", "16": "sixteenth note" };
  const LONG = { "2/4": ["h", "q q"], "3/4": ["hd", "h q", "q h"], "4/4": ["w", "h h", "h q q", "q q h", "hd q", "q hd"], "6/8": ["hd", "qd qd"], "9/8": ["hd qd", "qd hd"], "12/8": ["hd hd", "hd qd qd"] };
  const blAns = list => list.length ? `bar lines after note${list.length > 1 ? "s" : ""} ${list.length > 1 ? list.slice(0, -1).join(", ") + " and " + list[list.length - 1] : list[0]}` : "no bar lines";
  function barsQ(H) {
    let ts, bars, notes;
    for (let k = 0; k < 40; k++) {
      ts = H.rnd(Object.keys(METERS)); const nb = /4\/4|12\/8/.test(ts) ? 3 : 4;
      bars = Array.from({ length: nb }, () => Math.random() < .3 ? H.rnd(LONG[ts]) : barOf(H, ts));
      notes = bars.map(b => b.split(" ")); const n = notes.flat().length;
      if (n >= 8 && n <= 26 && new Set(bars).size > 1) break;
    }
    const after = []; let c = 0; notes.slice(0, -1).forEach(b => { c += b.length; after.push(c); });
    const flat = notes.flat(), sp = rh(ts, bars, { groups: METERS[ts][2], final: true });
    const ans = blAns(after), eighths = METERS[ts][0] === "s" ? METERS[ts][1] * 2 : METERS[ts][1] * 3;
    const wrong = [blAns(after.map(x => x + 1)), blAns(after.map(x => Math.max(1, x - 1))), blAns(after.slice(0, -1))];
    return H.mc(`The time signature is ${ts}. Tap the gaps between the notes where each bar ends. The last bar line is already there.`, ans, wrong,
      `Each bar of ${ts} holds ${BEATS[ts][0]} ${BEATS[ts][1]} beat${BEATS[ts][0] > 1 ? "s" : ""}, the length of ${eighths} eighth notes. Counting in eighths, the bars end after notes ${after.join(", ")}. Here it is with bar lines and beaming.`,
      { widget: "barlines", blTs: ts, blNotes: flat, blAfter: after, staffAns: sp, play: H.withClick(sp), playLabel: "Play with the beat" });
  }
  const widgets = { barlines: {
    html(c, q) {
      if (!q.blSel) q.blSel = [];
      const n = c.blNotes.length, ok = new Set(c.blAfter);
      let h = `<div class="blrow" role="group" aria-label="Notes in ${c.blTs} without bar lines. Each gap is a button: press it to add or remove a bar line."><span class="blts" aria-hidden="true"><span>${c.blTs.split("/")[0]}</span><span>${c.blTs.split("/")[1]}</span></span>`;
      c.blNotes.forEach((t, i) => { h += `<span class="bln" style="--w:${16 + EI[t] * 9}px" role="img" aria-label="Note ${i + 1}: ${GN[t]}">${GL[t]}</span>`;
        if (i < n - 1) { const on = q.blSel.includes(i + 1), st = !q.done ? "" : on && ok.has(i + 1) ? " good" : on ? " bad" : ok.has(i + 1) ? " miss" : "";
          h += `<button type="button" class="blgap${on ? " on" : ""}${st}" data-bl="${i + 1}" aria-pressed="${on}" aria-label="Bar line after note ${i + 1}"${q.done ? " disabled" : ""}><i></i></button>`; } });
      h += `<span class="blend" aria-hidden="true"></span></div>`;
      if (q.done) h += `<p class="bllegend"><span class="good">█</span> correct bar line <span class="bad">█</span> not a bar line <span class="miss">┆</span> missed bar line</p>`;
      return h;
    },
    wire(root, c, q) {
      root._bl = { c, q }; const btn = root.querySelector("[data-wcheck]");
      const upd = () => { if (btn) btn.disabled = !q.blSel.length; };
      root.querySelectorAll("[data-bl]").forEach(b => b.onclick = () => { const i = +b.dataset.bl, k = q.blSel.indexOf(i); if (k < 0) q.blSel.push(i); else q.blSel.splice(k, 1); const on = k < 0; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); upd(); });
      upd();
    },
    value(root) { const x = root._bl; if (!x || !x.q.blSel.length) return null; return blAns(x.q.blSel.slice().sort((a, b) => a - b)); },
  } };

  function make(mode, H) {
    if (mode === "classify") {
      if (Math.random() < .15) {
        const seq = H.shuffle(["3/4", "2/4", "5/8", "3/8", "4/4", "7/8"]).slice(0, 4);
        return H.mc(`A piece's time signatures go ${seq.join(" → ")} → ${seq[0]}… changing every bar or two. What is this called?`, "mixed meter", ["mixed meter", "asymmetrical meter", "compound meter", "polymeter"], "The meter keeps changing as a consistent feature: mixed meter (polymeter is two meters at the same time).", { kicker: "Kinds of meter" });
      }
      const ts = H.rnd(Object.keys(KIND)), k = KIND[ts];
      return H.mc(`What kind of meter is ${ts}?`, k, ["simple duple", "simple triple", "simple quadruple", "compound duple", "compound triple", "compound quadruple", "asymmetrical"], k === "asymmetrical" ? `${ts} divides into unequal groups (such as ${ts.startsWith("5") ? "2 + 3" : ts.startsWith("7") ? "2 + 2 + 3" : "3 + 3 + 3 + 2"}): asymmetrical.` : `${ts}: ${BEATS[ts][0]} beats, the beat a ${BEATS[ts][1]} note, ${k.startsWith("simple") ? "dividing in two" : "dividing in three"}.`, { kicker: "Kinds of meter" });
    }
    if (mode === "which") {
      const ts = H.rnd(Object.keys(METERS)), b1 = barOf(H, ts), b2 = barOf(H, ts);
      const sp = rh(ts, [b1, b2], { groups: METERS[ts][2] }); sp.time = null;
      const full = rh(ts, [b1, b2], { groups: METERS[ts][2] });
      return H.mc("The time signature is missing. Judging by the bar length and the beaming, what is it?", ts, Object.keys(METERS), `Each bar holds ${ts.endsWith("8") ? +ts.split("/")[0] + " eighths" : ts.split("/")[0] + " quarters"}, beamed ${METERS[ts][0] === "c" ? "in threes (dotted-quarter beats): compound" : "by quarter-note beat: simple"}: ${ts}.`, { kicker: "Find the meter", staff: sp, staffAns: full, playQ: H.scorePlay(full), playQLabel: "Play", play: H.withClick(full), playLabel: "Play with the beat" });
    }
    if (mode === "group") {
      const opts = H.rnd([["5/8", ["2+3", "3+2"]], ["7/8", ["2+2+3", "3+2+2", "2+3+2"]], ["8/8", ["3+3+2", "3+2+3", "2+3+3"]]]), ts = opts[0], g = H.rnd(opts[1]);
      const toks = g.split("+").map(n => Array(+n).fill("8").join(" ")).join(" ");
      const sp = rh(ts, [toks, toks], { groups: g.split("+").map(n => n + "/8") });
      return H.mc(`How are the eighth notes grouped in this ${ts} bar?`, g, opts[1].concat(["2+2+2+2", "3+3"]).filter((v, i, a) => a.indexOf(v) === i), `The beams group ${g.split("+").join(", ")} eighths: ${g}. Each group is one (unequal) beat${ts === "8/8" ? "; 3+3+2 is a classic “tresillo” grouping" : ""}.`, { kicker: "Asymmetrical grouping", staff: sp, playQ: Object.assign(H.scorePlay(sp), {}), playQLabel: "Play" });
    }
    if (mode === "bars") return barsQ(H);
    if (mode === "beam" && Math.random() < .4) mode = "group";   // beaming and asymmetrical grouping share a mode
    if (mode === "classify" && Math.random() < .5) mode = "terms";   // kinds of meter and terms share a mode
    if (mode === "beam") {
      const ts = H.rnd(["2/4", "3/4", "4/4", "6/8", "9/8"]), good = Math.random() < .45;
      const b = METERS[ts] ? Array(+ts.split("/")[0] * (ts.endsWith("8") ? 1 : 2)).fill("8").join(" ") : "";
      const wrong = { "2/4": ["3/8"], "3/4": ["3/8"], "4/4": ["3/8", "2/8", "3/8"], "6/8": ["2/8"], "9/8": ["2/8", "2/8", "2/8", "3/8"] }[ts];
      const sp = rh(ts, [b], { groups: good ? METERS[ts][2] : wrong });
      const W = { "2/4": "in 2/4 the eighths should be beamed by quarter-note beat (or all four together); grouping 3 + 1 hides beat 2", "3/4": "grouped in threes, it looks like 6/8; in 3/4 beam by quarter beat (2 + 2 + 2, or all six)", "4/4": "3 + 2 + 3 hides beats 2 and 3 (and crosses the middle of the bar); beam 2 + 2 + 2 + 2 or 4 + 4", "6/8": "grouped in twos, it looks like 3/4; in 6/8 beam in threes to show the two dotted-quarter beats", "9/8": "pairs hide the three dotted-quarter beats; beam in threes" };
      return H.mc(`Is this ${ts} bar beamed clearly?`, good ? "Yes: the beams show the beats" : "No: the beams hide the beats", ["Yes: the beams show the beats", "No: the beams hide the beats"], good ? `The beams group by ${ts.endsWith("8") ? "dotted-quarter" : "quarter-note"} beat${ts === "4/4" || ts === "2/4" ? " (beaming a whole half bar together is also fine)" : ""}.` : `No: ${W[ts]}.`, { kicker: "Beaming", staff: sp });
    }
    if (mode === "device") {
      const kind = H.rnd(["ana", "sync", "hem", "none"]);
      const T = {
        ana: [["3/4", [{ r: "q" }, "h q", "q q q", "h"]], ["4/4", [{ r: "8 8" }, "q q q q", "h q 8 8", "hd"]], ["6/8", [{ r: "8" }, "q 8 q 8", "qd qd", "q 8 q"]]],
        sync: [["4/4", ["8 q 8 q q", "q q h"]], ["4/4", ["q 8 q 8 q", "h h"]], ["2/4", ["8 q 8", "q q"]], ["4/4", ["8 8~ 8 8~ 8 8 q", "w"]]],
        hem: [["3/4", ["h q~", "q h", "hd"]], ["6/8", ["q q q", "qd qd", "qd qd"]].slice(0, 0)].filter(x => x.length),
        none: [["4/4", ["q q q q", "h h"]], ["3/4", ["q 8 8 q", "hd"]], ["6/8", ["8 8 8 qd", "qd qd"]]],
      };
      const [ts, bars] = H.rnd(T[kind]), sp = rh(ts, bars);
      const N = { ana: "Anacrusis (pick-up)", sync: "Syncopation", hem: "Hemiola", none: "None of these" };
      const W = { ana: "The first bar is incomplete: the music starts with a pick-up before the first downbeat.", sync: "Notes start off the beat and are held into a stronger beat: syncopation.", hem: "Across two bars of 3/4, three half-note groups replace two bars of three beats: a hemiola (it sounds like 3/2).", none: "The rhythms line up with the meter's strong beats: no pick-up, syncopation or hemiola." };
      return H.mc("Which rhythmic device does this passage use?", N[kind], Object.values(N), W[kind], { kicker: "Pick-ups, syncopation, hemiola", staff: sp, playQ: H.withClick(sp), playQLabel: "Play with the beat" });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Terms" });
  }

  function reference() {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Kind</th><th scope="col">Examples</th><th scope="col">Beat</th></tr></thead><tbody>
      <tr><td><b>Simple</b> (beat ÷ 2)</td><td>2/4, 3/4, 4/4, 2/2, 3/8</td><td>undotted</td></tr>
      <tr><td><b>Compound</b> (beat ÷ 3)</td><td>6/8, 9/8, 12/8, 6/4</td><td>dotted; top number ÷ 3 = beats</td></tr>
      <tr><td><b>Asymmetrical</b></td><td>5/8, 7/8, 5/4, 11/8</td><td>unequal beats (2 + 3…)</td></tr>
      <tr><td><b>Mixed</b></td><td>changing time signatures</td><td>—</td></tr></tbody></table></div>
      <p class="legend">Beam by beat; never hide the middle of a 4/4 bar; in compound meter beam in threes.</p>`;
  }

  // ===== Mixed-meter groove toy (lesson step "Mixed meter"): build a pattern of bars in different meters, hear it as a groove
  // (drum kit, Adam's beatbox, hand percussion or Adam's counting voice), see it notated. The eighth note stays constant;
  // each bar's beats are groups of 2 or 3 eighths, so the groove marks the bar line (kick / cowbell) and every beat (snare / claves).
  const MXG_M = { "2/4": [2, 2], "3/4": [2, 2, 2], "4/4": [2, 2, 2, 2], "3/8": [3], "6/8": [3, 3], "9/8": [3, 3, 3], "9/8 (2+2+2+3)": [2, 2, 2, 3],
    "5/8 (3+2)": [3, 2], "5/8 (2+3)": [2, 3], "7/8 (2+2+3)": [2, 2, 3], "7/8 (2+3+2)": [2, 3, 2], "7/8 (3+2+2)": [3, 2, 2] };
  const MXG_PRE = { ex: ["3/4", "5/8 (3+2)", "2/4", "7/8 (2+2+3)"], shrink: ["4/4", "7/8 (2+2+3)", "3/4", "5/8 (2+3)"], sc: ["3/4", "6/8", "3/4", "6/8"], aksak: ["7/8 (3+2+2)", "7/8 (3+2+2)", "9/8 (2+2+2+3)", "5/8 (2+3)"] };
  const MXG_PRE_L = [["ex", "The example above (3/4, 5/8, 2/4, 7/8)"], ["shrink", "Shrinking bars (4/4, 7/8, 3/4, 5/8)"], ["sc", "Simple and compound (3/4, 6/8…)"], ["aksak", "Uneven beats (7/8, 7/8, 9/8, 5/8)"]];
  const MXG_SND = [["drums", "Drum kit"], ["beatbox", "Beatbox"], ["perc", "Hand percussion"], ["count", "Counting voice"]];
  const MXG = { bars: MXG_PRE.ex.slice(), snd: "drums", speed: 240, loop: true, playing: false, timer: 0, next: 0, i: 0, ev: [], bufs: {}, rr: {}, out: null, tos: [] };
  const mxgTS = m => m.split(" ")[0];
  function mxgEvents() { const ev = []; let cell = 0;
    MXG.bars.forEach((m, b) => { (MXG_M[m] || [2, 2]).forEach((g, bi) => { for (let j = 0; j < g; j++) ev.push({ b, bi, j, g, cell: cell++ }); }); });
    return ev; }
  const mxgSyl = (bi, j) => j === 0 ? String(bi + 1) : j === 1 ? "and" : "a";
  function mxgHtml() {
    const opt = (sel) => Object.keys(MXG_M).map(m => `<option ${m === sel ? "selected" : ""}>${m}</option>`).join("");
    return `<div class="toy hw" id="mxg" role="group" aria-labelledby="mxgH" style="--hwc:#1F6FD1;--hwt:#fff;--hwf:'hw-orbitron'"><div class="hwplate"><span class="hwname" id="mxgH">Mixed Meter Groove</span><span class="hwmodel">MM-7</span></div>
      <p class="small" style="margin:0">Choose a meter for each bar, pick a sound and press Play. The eighth note stays the same speed; the groove hits the <b>first beat of every bar</b> hardest and marks <b>each beat</b>, so the change of grouping is audible.</p>
      <div class="toy-row" id="mxgBars">${MXG.bars.map((m, i) => `<label>Bar ${i + 1} <select data-mxgbar="${i}" aria-label="Bar ${i + 1} meter">${opt(m)}</select></label>${MXG.bars.length > 1 ? `<button type="button" data-mxgdel="${i}" aria-label="Remove bar ${i + 1}">✕</button>` : ""}`).join("")}${MXG.bars.length < 8 ? `<button type="button" id="mxgAdd">+ Add a bar</button>` : ""}</div>
      <div class="toy-row"><label>Start from <select id="mxgPre"><option value="">(choose a pattern)</option>${MXG_PRE_L.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>
        <label>Sound <select id="mxgSnd">${MXG_SND.map(([v, l]) => `<option value="${v}" ${v === MXG.snd ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label>Speed (♪ per minute) <input type="number" id="mxgSpd" min="120" max="420" step="10" value="${MXG.speed}"></label>
        <label><input type="checkbox" id="mxgLoop" ${MXG.loop ? "checked" : ""}> Loop</label>
        <button type="button" id="mxgGo" aria-pressed="${MXG.playing}">${MXG.playing ? "■ Stop" : "▶ Play"}</button></div>
      <div id="mxgCells" class="mxgcells" aria-hidden="true">${mxgCells()}</div>
      <div class="lfig" style="margin:0"><div class="staff" id="mxgStaff"></div></div>
      <p class="small" id="mxgSay" aria-live="polite" style="margin:0">${mxgSay()}</p>
      <style>#mxg .mxgcells{display:flex;flex-wrap:wrap;gap:10px}#mxg .mxgbar{display:flex;flex-direction:column;gap:3px}#mxg .mxgbar b{font-size:.85rem}#mxg .mxgrow{display:flex;gap:6px}#mxg .mxgbeat{display:flex;gap:2px}#mxg .mxgc{width:30px;height:30px;border:1.5px solid var(--line,#bbb);border-radius:6px;display:grid;place-items:center;font:600 .8rem/1 var(--fi-ui,sans-serif);background:var(--card,#fff)}#mxg .mxgc.dn{border-color:var(--ink,#222);border-width:2.5px}#mxg .mxgc.bt{background:var(--field,#f3efe6)}#mxg .mxgc.now{background:var(--hwc);color:var(--hwt);border-color:var(--hwc);box-shadow:0 0 10px var(--hwc)}</style>
    </div>`;
  }
  function mxgCells() { const ev = mxgEvents(); return MXG.bars.map((m, b) => { const bars = ev.filter(e => e.b === b), beats = [...new Set(bars.map(e => e.bi))];
    return `<div class="mxgbar"><b>${mxgTS(m)}</b><div class="mxgrow">${beats.map(bi => `<div class="mxgbeat">${bars.filter(e => e.bi === bi).map(e => `<span class="mxgc${e.j === 0 ? (e.bi === 0 ? " dn bt" : " bt") : ""}" data-mxgc="${e.cell}">${e.j === 0 ? e.bi + 1 : e.j === 1 ? "&amp;" : "a"}</span>`).join("")}</div>`).join("")}</div></div>`; }).join(""); }
  function mxgSay() { return MXG.bars.map((m, i) => `bar ${i + 1}: ${mxgTS(m)} = ${(MXG_M[m] || []).join(" + ")} eighths`).join("; ") + "."; }
  function mxgSpec() { return rh(mxgTS(MXG.bars[0]), MXG.bars.map((m, i) => { const g = MXG_M[m], n = g.reduce((a, b) => a + b, 0); return Object.assign({ r: Array(n).fill("8").join(" "), groups: g.map(x => x + "/8") }, i ? { time: mxgTS(m) } : {}); }), { bpm: Math.round(MXG.speed / 2) }); }
  // samples
  const MXG_FILES = { drums: { dn: ["assets/audio/drums/kick.mp3"], bt: ["assets/audio/drums/snare.mp3"], sub: ["assets/audio/drums/hat.mp3"] },
    beatbox: { dn: [1, 2, 3, 4].map(i => `assets/audio/beatbox/kick-${i}.wav`), bt: [1, 2, 3, 4].map(i => `assets/audio/beatbox/snare-${i}.wav`), sub: [1, 2, 3, 4, 5].map(i => `assets/audio/beatbox/hihat-${i}.wav`) },
    perc: { dn: ["assets/audio/drums/cowbell.mp3"], bt: ["assets/audio/drums/claves.mp3"], sub: ["assets/audio/drums/shaker.mp3"] },
    count: { v: ["1", "2", "3", "4", "and", "a"].map(s => `assets/count-voice-Adam/${s}.wav`) } };
  const mxgUrls = () => Object.values(MXG_FILES[MXG.snd]).flat();
  function mxgLoad(C) { return Promise.all(mxgUrls().map(u => MXG.bufs[u] ? 0 : fetch(u).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => new Promise((res, rej) => C.decodeAudioData(b, res, rej))).then(x => { MXG.bufs[u] = x; }).catch(() => {}))); }
  function mxgHit(C, url, t, v) { const b = MXG.bufs[url]; if (!b) return; const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(MXG.out); s.start(t); }
  const mxgPick = (k, list) => { MXG.rr[k] = ((MXG.rr[k] || 0) + 1) % list.length; return list[MXG.rr[k]]; };
  function mxgPlayEv(C, e, t) { const F = MXG_FILES[MXG.snd];
    if (MXG.snd === "count") { mxgHit(C, `assets/count-voice-Adam/${mxgSyl(e.bi, e.j)}.wav`, t, e.j ? .7 : 1); }
    else { if (e.j === 0 && e.bi === 0) mxgHit(C, mxgPick("dn", F.dn), t, 1); else if (e.j === 0) mxgHit(C, mxgPick("bt", F.bt), t, MXG.snd === "perc" ? .8 : .75);
      mxgHit(C, mxgPick("sub", F.sub), t, e.j === 0 ? .55 : .32); }
    const d = Math.max(0, (t - C.currentTime) * 1000); MXG.tos.push(setTimeout(() => { const box = document.getElementById("mxgCells"); if (!box) return; box.querySelectorAll(".now").forEach(x => x.classList.remove("now")); const c = box.querySelector(`[data-mxgc="${e.cell}"]`); if (c) c.classList.add("now"); }, d)); }
  function mxgStop() { MXG.playing = false; clearInterval(MXG.timer); MXG.timer = 0; MXG.tos.forEach(clearTimeout); MXG.tos = []; const b = document.getElementById("mxgGo"); if (b) { b.textContent = "▶ Play"; b.setAttribute("aria-pressed", "false"); } document.querySelectorAll("#mxgCells .now").forEach(x => x.classList.remove("now")); }
  let MXG_AC = null; const mxgAC = () => { if (!MXG_AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; MXG_AC = new C(); } if (MXG_AC.state === "suspended") MXG_AC.resume(); return MXG_AC; };
  function mxgStart(H) { const C = mxgAC(); if (!C) return; MXG.playing = true; const b = document.getElementById("mxgGo"); b.textContent = "■ Stop"; b.setAttribute("aria-pressed", "true");
    if (!MXG.out) { MXG.out = C.createGain(); MXG.out.gain.value = .9; const cp = C.createDynamicsCompressor(); cp.threshold.value = -10; MXG.out.connect(cp); cp.connect(C.destination); }
    mxgLoad(C).then(() => { if (!MXG.playing) return; MXG.ev = mxgEvents(); MXG.i = 0; MXG.next = C.currentTime + .08;
      MXG.timer = setInterval(() => { if (!document.getElementById("mxg")) { mxgStop(); return; } const dt = 60 / MXG.speed;
        while (MXG.next < C.currentTime + .15) { if (MXG.i >= MXG.ev.length) { if (!MXG.loop) { setTimeout(mxgStop, (MXG.next - C.currentTime) * 1000 + 50); clearInterval(MXG.timer); return; } MXG.ev = mxgEvents(); MXG.i = 0; }
          mxgPlayEv(C, MXG.ev[MXG.i], MXG.next); MXG.i++; MXG.next += dt; } MXG.tos = MXG.tos.slice(-64); }, 25); }); }
  function mxgWire(root, H, tools) {
    const box = root.querySelector("#mxg"); if (!box) return;
    const redraw = () => { const was = MXG.playing; box.outerHTML = mxgHtml(); mxgWire(root, H, tools); if (was) { MXG.ev = mxgEvents(); MXG.i = Math.min(MXG.i, MXG.ev.length); } };
    const staff = box.querySelector("#mxgStaff"); if (staff && tools && tools.drawStaff) try { tools.drawStaff(staff, mxgSpec()); } catch (e) {}
    box.addEventListener("change", e => { const t = e.target;
      if (t.dataset.mxgbar != null) { const i = +t.dataset.mxgbar; MXG.bars[i] = t.value; redraw(); const f = root.querySelector(`[data-mxgbar="${i}"]`); if (f) f.focus(); return; }
      if (t.id === "mxgPre" && MXG_PRE[t.value]) { MXG.bars = MXG_PRE[t.value].slice(); redraw(); return; }
      if (t.id === "mxgSnd") { MXG.snd = t.value; if (MXG.playing) { mxgStop(); mxgStart(H); } return; }
      if (t.id === "mxgSpd") { MXG.speed = Math.max(120, Math.min(420, +t.value || 240)); return; }
      if (t.id === "mxgLoop") MXG.loop = t.checked; });
    box.addEventListener("click", e => { const t = e.target;
      if (t.id === "mxgGo") { MXG.playing ? mxgStop() : mxgStart(H); return; }
      if (t.id === "mxgAdd") { MXG.bars.push(MXG.bars[MXG.bars.length - 1]); redraw(); return; }
      if (t.dataset.mxgdel != null) { MXG.bars.splice(+t.dataset.mxgdel, 1); redraw(); } });
  }
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Meter: a quick review", kick: "From Units of Rhythm", render: (H, k, U) => `<p>The basics of meter were introduced in <a href="note-values-lesson.html#step=5">Understanding Units of Rhythm</a> (steps 5&ndash;7). In short:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("pulse")}</span><div><b>Meter</b><p>Groups beats into a repeating pattern of strong and weak, marked off by bar lines: <b>duple</b> (2 beats, strong–weak), <b>triple</b> (3, strong–weak–weak) or <b>quadruple</b> (4, strong–weak–medium–weak).</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Simple</b><p>Meter: each beat is a plain note and divides into <b>two</b> (1 &amp; 2 &amp;). The top number counts beats; the bottom number names the beat (2/4, 3/4, 4/4, 2/2).</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Compound</b><p>Meter: each beat is a <b>dotted</b> note and divides into <b>three</b> (1 &amp; a 2 &amp; a). The top number counts divisions, so divide by 3 (6/8, 9/8, 12/8).</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>3/4 vs. 6/8</b><p>The same six eighths, grouped 2 + 2 + 2 (three beats) or 3 + 3 (two beats). Beaming shows which (more on beaming below).</p></div></li></ul>
      <p>This lesson adds a third kind, <b>asymmetrical</b> meter, whose beats are <b>unequal</b> (groups of two and three), then shows how beaming, pick-ups, syncopation and hemiola work within a meter. Choose a meter below and listen: the kick drum marks beat 1, the snare (and in quadruple meters a tom on the medium-strong beat 3) marks the other beats, and the hi-hat plays the divisions. Turn the layers on and off to hear the beat alone, then how it divides.</p>
      ${mpView()}`
      + H.check("How many beats are in a bar of 9/8?", "3", ["9", "4", "6"], "Nine eighths in groups of three: three dotted-quarter beats.") },
    { title: "Asymmetrical meter", kick: "Unequal beats", render: (H, k, U) => `${BIG("pulse", `In an <b>asymmetrical</b> (additive, irregular) meter the beats are unequal: groups of two and three eighths.`)}<p>5/8 can be 2 + 3 or 3 + 2; 7/8 can be 2 + 2 + 3, 3 + 2 + 2 or 2 + 3 + 2. Even an even number of eighths can be grouped unevenly (3 + 3 + 2 in 8/8 or 4/4), shown by the beaming, which may change as the music goes on.</p>
      <div class="lfigs">${fig(U, rh("5/8", ["8 8 8 8 8"], { groups: ["2/8", "3/8"] }), "5/8 as 2 + 3")}${fig(U, rh("7/8", ["8 8 8 8 8 8 8"], { groups: ["2/8", "2/8", "3/8"] }), "7/8 as 2 + 2 + 3")}${fig(U, rh("8/8", ["8 8 8 8 8 8 8 8"], { groups: ["3/8", "3/8", "2/8"] }), "3 + 3 + 2")}</div>
      <p>The same idea works with quarter-note beats: 5/4 can be felt as 3 + 2 or 2 + 3. The beaming (or, with longer values, the way the notes are grouped) tells the performer which.</p>`
      + MX("moeran-fantasy-quartet.png", 1667, 416, "Oboe melody in 8/8 after a 2/4 pick-up bar, marked Allegro con brio. Handwritten counts above each bar show the eighths grouped 3 + 3 + 2 (1 + + 2 + + 3 +) or 3 + 2 + 3, changing from bar to bar.", "E. J. Moeran, <i>Fantasy Quartet</i>: 8/8 bars grouped 3 + 3 + 2, 3 + 2 + 3 and other ways, shown by the beaming and the counts.", ["moeran-fantasy-quartet", "Moeran, Fantasy Quartet, excerpt"]) },
    { title: "Mixed meter", kick: "Changing time signatures", after: (root, H, k, tools) => mxgWire(root, H, tools), render: (H, k, U) => {
      const sp = rh("3/4", ["q q q", { r: "8 8 8 8 8", time: "5/8", groups: ["3/8", "2/8"] }, { r: "q q", time: "2/4" }, { r: "8 8 8 8 8 8 8", time: "7/8", groups: ["2/8", "2/8", "3/8"] }, { r: "hd", time: "3/4" }]);
      return `<p><b>Mixed meter</b>: the time signature changes as a consistent feature of the music, not just once for a new section. Each change gets a new time signature; if a change falls at the start of a line, add a <b>cautionary</b> time signature at the end of the previous line.</p>`
        + U.fig(sp, "3/4, 5/8, 2/4, 7/8, 3/4: a new time signature at every change.", { play: H.withClick(sp) })
        + mxgHtml()
        + `<p>Some music changes meter so often that the beaming, not the time signature, is the clearest guide to the groups. In Jessie Montgomery's <i>Strum</i>, the eighth-note groupings are so flexible that the usual rules for simple and compound meter fall away: there's even a 2 + 4 grouping in 6/8.</p>`
        + MX("montgomery-strum.png", 991, 263, "Two lines of a melody whose time signature changes almost every bar: 7/8, 6/8, 5/8, 7/8, 6/8, 6/8, 7/8, 5/8, with beams grouping the eighths unevenly.", "Jessie Montgomery, <i>Strum</i> (from bar 13): 7/8, 6/8 and 5/8 in quick succession.", ["montgomery-strum", "Montgomery, Strum, excerpt"], 760)
        + `<p>Other music grows or shrinks a repeating pattern by one note at a time. In “Knee 3” from Philip Glass's <i>Einstein on the Beach</i>, the meter contracts and expands one note per section, so the time signature keeps changing while the chord pattern stays steady. The chorus sings the counts.</p>`
        + MX("glass-knee-3.png", 1400, 1832, "Score page of Knee 3 for chorus and organ. Section 1 has bars of eight eighth notes counted 1 2 3 4 1 2 3 4; section 2 has seven, counted 1 2 3 4 1 2 3; section 3 has six, counted 1 2 3 1 2 3; section 4 has five, counted 1 2 3 1 2.", "Philip Glass, “Knee 3” from <i>Einstein on the Beach</i>: eight eighths per bar, then seven, six and five, over the same chords.", ["glass-knee-3", "Glass, Knee 3, opening"], 640)
        + `<p>(Two meters at the <i>same</i> time is <b>polymeter</b>.)</p>`;
    } },
    { title: "Beaming shows the beat", kick: "Making everything clear", render: (H, k, U) => `<ul><li><b>Beam by beat</b>: by quarter note in 2/4, 3/4, 4/4; in threes in 6/8, 9/8, 12/8; by the written groups in asymmetrical meters.</li>
      <li>In 4/4, eighths may be beamed in fours (half a bar), but <b>never across the middle</b> of the bar (beats 2–3).</li>
      <li>Sixteenths are beamed by beat (four per quarter beat), with secondary beams that can break to show the subdivision.</li>
      <li>Rests can sit inside a beamed group; beams can extend over a rest when the group is still one beat.</li>
      <li>Don't use a note value that hides a beat (see the Rhythm Notation lesson): <b>clarity for the reader</b> comes first.</li></ul>
      <div class="lfigs">${fig(U, rh("4/4", ["8 8 8 8 8 8 8 8"], { groups: ["2/8"] }), "Clear: by beat")}${fig(U, rh("4/4", ["8 8 8 8 8 8 8 8"], { groups: ["4/8"] }), "Clear: half bars")}${fig(U, rh("4/4", ["8 8 8 8 8 8 8 8"], { groups: ["3/8", "2/8", "3/8"] }), "Unclear: hides beats 2 and 3")}${fig(U, rh("6/8", ["8 8 8 8 8 8"], { groups: ["2/8"] }), "Unclear in 6/8: looks like 3/4")}</div>` },
    { title: "Historical vocal beaming", kick: "One flag per syllable", render: (H, k, U) => `<p>Older vocal music (and many editions into the 20th century) beamed notes only when they were sung to one syllable: in a <b>melisma</b>. Every new syllable got its own flagged note, so the beams showed the text, not the beat.</p>
      <figure class="lfig"><img src="assets/img/Beethoven%20-%20Fidelio.png" alt="Five bars of a soprano line in E-flat major, 2/4, from Beethoven's Fidelio, with the words O wär' ich schon mit dir vereint und dürfte Mann dich nennen, written twice. Traditional notation, above: each syllable has its own flagged eighth or sixteenth note, and only the two notes sung to the one syllable dir are beamed, under a slur. Modern notation, below: the same notes beamed by beat, so the dotted rhythms in bars 2 and 3 are joined into beat-long groups." style="width:100%;max-width:900px;display:block;margin:0 auto;background:#fff">
        <figcaption>Beethoven, <i>Fidelio</i> (Marzelline's aria “O wär' ich schon mit dir vereint”). Above: traditional vocal notation, with a beam only on the melisma “dir”. Below: modern practice, beamed by beat as in instrumental music.</figcaption>
        <audio controls preload="none" src="assets/audio/meter/beethoven-fidelio.mp3" style="width:100%;max-width:520px;display:block;margin:8px auto 0">This browser can't play this audio clip.</audio>
        <p class="small lcite">Ludwig van Beethoven, <i>Fidelio</i>, Op. 72 (1814), Act 1, No. 2 (recording excerpt).</p><p class="note lcite fair-use" data-fair-use></p></figure>
      <p>Today most editions beam vocal parts by beat, like instrumental music, because it shows the meter and is easier to read. Either way, a <b>slur</b> joins the notes of a melisma, each syllable is centered under its first note, and a <b>hyphen</b> sits centered in the space between the syllables of a word (in a long melisma, several hyphens may be spread through the gap). A word's last syllable sung to a melisma gets an <b>extender line</b> instead.</p>` },
    { title: "Pick-ups", kick: "Anacrusis", render: (H, k, U) => `${BIG("pulse", `An <b>anacrusis</b> (pick-up, upbeat) is one or more notes before the first downbeat of a phrase.`)}<p>The first bar is incomplete. Traditionally the final bar is shortened to balance it, so the two together make one full bar, but many pieces simply end with a full bar. Bar numbering usually starts with the first <i>complete</i> bar.</p>`
      + fig(U, rh("3/4", [{ r: "q", minBar: 26 }, "h q", "q q q", "q q q", "hd"]), "A one-beat pick-up in 3/4 (the click starts on beat 3). This example ends with a full bar.", { small: false })
      + (() => {   // pull-out: Happy Birthday (melody from Mildred and Patty Hill, "Good Morning to All", 1893; public domain), shown without words
        const N = (k, d) => ({ k: k ? [k] : [], d }), mel = (bars) => ({ type: "score", clefs: ["treble"], time: "3/4", vf: "C", sig: {}, bpm: 100, // even spacing: one line on wide screens; on phones, rows of three equal bars (big enough to read)
          ...(typeof innerWidth === "number" && innerWidth < 600 ? { minBar: 270, rowW: 980 } : { evenBars: true, rowW: 1300 }), bars: bars.map(b => ({ t: [b] })) });
        // playback: melody + click + Adam's spoken count on every beat ("1, 2, 3"), so you hear where beat 1 falls
        const counted = sp => { const p = H.withClick(sp), spb = 60 / sp.bpm, ev = p.ev.slice(); for (let i = 0; i < sp.bars.length * 3; i++) ev.push([0, i * spb, 0, i % 3 ? .8 : 1, "say", String(i % 3 + 1)]); return Object.assign({}, p, { ev }); };
        const tune = [[N("A4", "q"), N("G4", "q"), N("C5", "q")], [N("B4", "h"), N("G4", "8d"), N("G4", "16")], [N("A4", "q"), N("G4", "q"), N("D5", "q")], [N("C5", "hd")]];
        const right = mel([[N(null, "q"), N(null, "q"), N("G4", "8d"), N("G4", "16")]].concat(tune));
        const wrong = mel([[N("G4", "8d"), N("G4", "16"), N("A4", "q"), N("G4", "q")], [N("C5", "q"), N("B4", "h")], [N("G4", "8d"), N("G4", "16"), N("A4", "q"), N("G4", "q")], [N("D5", "q"), N("C5", "h")]]);
        return `<aside class="callout lpull" aria-labelledby="hbdH"><b id="hbdH">Pull-out: “Happy Birthday to You”</b>
          <p>The most-sung song in English starts with a pick-up. In 3/4, its first two quick notes come on beat 3, and the downbeat arrives on the stressed first syllable of “birthday.”</p>
          <p>That's why so many groups get off to a bad start. Someone counts “one, two, three!” and everyone starts singing on the next “one,” treating the pick-up as the downbeat. Now the stress falls on the wrong syllable and the long note lands on beat 2, so the group stretches and squeezes notes until it finds the meter again, or sings the whole song a beat off.</p>
          <p>The secret: count “<strong>one, two,</strong>” and have the whole crowd come in on “<strong>Hap-py</strong>” right as the leader leaves the word “two.” “Hap-py” <i>is</i> beat 3, the pick-up, so the downbeat lands where it belongs, on “<strong>birth</strong>-day.” (A conductor gives the preparation on beat 2.) Listen to both versions: the voice counts every beat, and the accented click marks each beat 1.</p>
          ${fig(U, right, "Counted right: “one, two,” then everyone sings “Hap-py” on beat 3. The first long note falls on beat 1.", { small: false, play: counted(right) })}${fig(U, wrong, "Counted wrong: the pick-up starts on beat 1, so every stress lands a beat early and the long notes fall on beat 2.", { small: false, play: counted(wrong) })}</aside>`;
      })() },
    { title: "Syncopation", kick: "Against the beat, in songs", render: (H, k, U) => `${BIG("pulse", `<b>Syncopation</b> begins a note on a weak beat or an offbeat and sustains it into a normally accented position, so the accent falls “between” beats.`)}
      <div class="lfigs">${fig(U, rh("4/4", ["8 q 8 q q", "q q h"]), "Eighth–quarter–eighth: a classic syncopation")}${fig(U, rh("4/4", ["8 8~ 8 8~ 8 8 q", "w"]), "Ties across beats, keeping every beat visible")}</div>
      <p>In much popular music, syncopation is the normal way to set words. Two common habits:</p>
      <p><b>Anticipation.</b> A note arrives half a beat early, on the “and” of the last beat, and is tied over the bar line, so the downbeat is felt but not sounded. In this chorus nearly every bar ends that way: the last note of the bar lands on the “and” of 4 and is held into the next bar.</p>`
      + MX("firework.png", 2304, 884, "Melody in A-flat major, 4/4, on three staves, with a few key words under the notes. The syncopated notes are circled: most are eighth notes on the last offbeat of a bar, tied over the bar line into a long note.", "Katy Perry, Mikkel S. Eriksen, Tor Erik Hermansen, Sandy Wilhelm and Ester Dean, “Firework” (2010), chorus: an anticipation tied over almost every bar line. <b>The syncopated syllables are circled.</b>", ["firework", "Firework, chorus"])
      + `<p><b>A chain of syncopations.</b> Rap is often notated as rhythm alone, with x-shaped noteheads. Here each bar opens with a <b>tresillo</b>: three notes grouped 3 + 3 + 2 sixteenths (dotted eighth, dotted eighth, eighth, the middle one written as a sixteenth tied to an eighth). The second and third notes fall between beats. The rest of each bar keeps going off the beat: notes start just before or after a beat and are tied across it, so the words almost never line up with the pulse. The tresillo comes from Afro-Cuban music and is everywhere in pop, R&B and hip-hop bass lines.</p>`
      + MX("the-message.png", 1392, 205, "Rhythm only, with x-shaped noteheads on a percussion staff in 4/4, four bars. Each bar begins with dotted eighth, sixteenth tied to an eighth, and eighth (the 3 + 3 + 2 tresillo), followed by more tied and offbeat notes.", "Grandmaster Flash and the Furious Five, “The Message” (1982; Edward G. Fletcher, Melle Mel, Clifton Chase and Sylvia Robinson), opening verse (lyrics removed): a tresillo in each bar, then a chain of syncopations.", ["the-message", "The Message, opening verse"]) },
    { title: "Hemiola", kick: "Three against two", render: (H, k, U) => `${BIG("pulse", `A <b>hemiola</b> shifts the feel of the meter by asserting three groups in the time of two, or vice versa.`)}<p>The classic case: two bars of 3/4 (2 × 3 beats) heard as three half notes (3 × 2), often just before a cadence.</p>`
      + fig(U, rh("3/4", ["q q q", "h q~", "q h", "hd"]), "Bars 2–3 regroup six beats as three half notes (written with a tie to keep the bar line clear).", { small: false })
      + `<p>Alternating 6/8 and 3/4 (strong–weak / strong–weak–weak) is a related effect: hear it in Bernstein&rsquo;s “America” in <a href="note-values-lesson.html#step=7">Units of Rhythm: 3/4 or 6/8?</a>.</p>`
      + `<p>Pop uses all three of these devices constantly. In this chorus, each phrase starts with a pick-up, groups its sixteenths in threes against the 4/4 beat (a hemiola), and ends with a syncopation.</p>`
      + MX("till-the-world-ends.png", 2000, 314, "Melody in 4/4, two phrases. Each is labeled: an eighth-note anacrusis, a hemiola of dotted eighths tied across the beat, and a syncopated ending.", "Britney Spears, “Till the World Ends” (lyrics removed): anacrusis, hemiola and syncopation, twice.", ["till-the-world-ends", "Till the World Ends, excerpt"]) },
    { title: "Quick check", kick: "Before the drills", render: (H) => H.check("6/8 is…", "compound duple", ["simple triple", "compound triple", "asymmetrical"], "Two dotted-quarter beats.") + H.check("7/8 grouped 2 + 2 + 3 is…", "asymmetrical", ["compound", "simple", "mixed"], "Unequal beats.") + H.check(FACTS[11][0], FACTS[11][1], FACTS[11][2], FACTS[11][3]) + H.check(FACTS[9][0], FACTS[9][1], FACTS[9][2], FACTS[9][3]) },
  ] };

  return {
    key: "silverapps-meter-v1", lesson, make, reference, widgets,
    modes: [{ id: "classify", kicker: "Kinds of meter and terms" }, { id: "which", kicker: "Find the meter" }, { id: "bars", kicker: "Add the bar lines" }, { id: "beam", kicker: "Beaming and asymmetrical grouping" }, { id: "device", kicker: "Pick-ups, syncopation, hemiola" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 2, "q": "A bar of 7/8 beamed 2 + 2 + 3 has how many beats?", "a": "3, and they aren't equal", "w": ["7, all equal", "2, both equal", "3, all equal"], "hint": "Each beamed group is one beat in an asymmetrical meter.", "why": "Three beats: two short (2 eighths) and one long (3 eighths)."}, {"s": 3, "q": "A piece goes 3/4, 5/8, 2/4, 7/8 as a regular feature. That's…", "a": "mixed meter", "w": ["polymeter", "hemiola", "syncopation"], "hint": "Two meters at the same time has a different name.", "why": "Changing time signatures as an ongoing feature is mixed meter. Polymeter is two meters at once."}, {"s": 4, "q": "How should eighth notes be beamed in 6/8?", "a": "in threes", "w": ["in pairs", "in fours", "all six together"], "hint": "Beam by beat, and a 6/8 beat is a dotted quarter.", "why": "Each dotted-quarter beat holds three eighths, so beam in threes."}, {"s": 5, "q": "In older vocal music, beams showed…", "a": "the syllables of the text (joined notes shared one syllable: a melisma)", "w": ["the beat, as in instrumental music", "the dynamics", "which notes to breathe after"], "hint": "Every new syllable got its own flagged note.", "why": "Traditional vocal beaming followed the text. Modern editions usually beam by beat."}, {"s": 6, "q": "A piece in 3/4 begins with a single quarter-note pick-up. Which bar is usually bar 1?", "a": "the first complete bar", "w": ["the pick-up bar", "the last bar", "the bar after the first phrase"], "hint": "Bar numbering skips the incomplete bar.", "why": "Bar numbering usually starts with the first complete bar."}, {"s": 7, "q": "An eighth–quarter–eighth rhythm puts the longest note on the offbeat. That's…", "a": "syncopation", "w": ["hemiola", "an anacrusis", "compound meter"], "hint": "It starts a note between beats and holds it into an accented spot.", "why": "Starting on an offbeat and sustaining into a stronger position is syncopation."}, {"s": 8, "q": "Two bars of 3/4 heard as three half notes, just before a cadence, is a…", "a": "hemiola", "w": ["syncopation", "mixed meter", "pick-up"], "hint": "Three groups in the time of two.", "why": "Six beats regrouped 3 × 2 instead of 2 × 3 is the classic hemiola."}, {"s": 2, "q": "A meter whose beats are unequal, mixing groups of two and three, is…", "a": "asymmetrical (additive)", "w": ["compound", "simple", "mixed"], "hint": "1 & 2 & a.", "why": "Asymmetrical meters combine beats of two and three divisions."}, {"s": 2, "q": "How can 5/8 be grouped?", "a": "2 + 3 or 3 + 2", "w": ["only 2 + 2 + 1", "5 equal beats", "only 3 + 2"], "hint": "Groups of two and three eighths.", "why": "Asymmetrical meters mix groups of two and three; the beaming shows which."}, {"s": 3, "q": "A mixed-meter change falls at the start of a new line. What else should be written?", "a": "a cautionary time signature at the end of the system before it", "w": ["nothing", "a double bar", "a repeat sign"], "hint": "Warn the reader ahead of time.", "why": "The cautionary time signature at the end of the line warns of the change."}, {"s": 3, "q": "Two different meters sounding at the same time is…", "a": "polymeter", "w": ["mixed meter", "hemiola", "syncopation"], "hint": "Poly = many at once.", "why": "Mixed meter changes over time; polymeter layers meters simultaneously."}, {"s": 4, "q": "In 4/4, eighth notes may be beamed in fours, but never…", "a": "across the middle of the bar (beats 2–3)", "w": ["in pairs", "on beat 1", "with a rest inside"], "hint": "Keep the half bar visible.", "why": "Beaming across beats 2–3 hides the middle of the bar."}, {"s": 4, "q": "How are sixteenth notes beamed?", "a": "by beat, four per quarter-note beat", "w": ["eight at a time", "by half bar", "one flag each"], "hint": "Show the beat.", "why": "Sixteenths are beamed by beat, with secondary beams showing subdivision."}, {"s": 5, "q": "In vocal music, what joins the notes of a melisma?", "a": "a slur", "w": ["a tie", "a hyphen", "an extender line"], "hint": "One syllable, several notes.", "why": "A slur joins a melisma; hyphens and extenders belong to the lyrics."}, {"s": 5, "q": "A word's last syllable is sung to a melisma. What follows it under the notes?", "a": "an extender line", "w": ["a hyphen", "a slur", "nothing"], "hint": "Hyphens are for between syllables.", "why": "The extender line shows the final syllable is held through the melisma."}, {"s": 6, "q": "Traditionally, a piece that starts with a pick-up ends with…", "a": "a shortened final bar that completes the pick-up's bar", "w": ["an extra full bar", "a fermata", "a repeat"], "hint": "The two together make one full bar.", "why": "The pick-up and the shortened last bar add up to one bar (though many pieces end with a full bar)."}, {"s": 7, "q": "Syncopation puts the accent…", "a": "between the beats, on a weak beat or offbeat sustained into a strong position", "w": ["only on beat 1", "on every beat equally", "only in compound meter"], "hint": "Against the beat.", "why": "A note starting off the beat and held into an accented spot shifts the accent."}, {"s": 8, "q": "Alternating 6/8 and 3/4 creates an effect related to…", "a": "hemiola", "w": ["syncopation", "an anacrusis", "mixed meter only"], "hint": "Two groups of three versus three groups of two.", "why": "6/8 (3 + 3) against 3/4 (2 + 2 + 2) is the hemiola's three-against-two."}];
