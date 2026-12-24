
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
  // ===== Introduction to Pitch: frequency, overtones, absolute and relative pitch, how voices and instruments make pitch,
  // synthesis, and intervals made by speeding up pulses. Engine: build/harmony/engine.js =====

  // ---------- small audio kit for the lesson's buttons (data-px) ----------
  let AC = null, bus = null;
  function ac() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; if (!AC) AC = new C(); if (AC.state === "suspended") AC.resume(); return AC; }
  function fresh() { if (bus) { const o = bus; o.gain.setTargetAtTime(0, AC.currentTime, .03); setTimeout(() => o.disconnect(), 400); } bus = AC.createGain(); bus.gain.value = .9; bus.connect(AC.destination); return bus; }
  function tone(f, dur = 1.6, type = "sine", amp = .2, t = 0, out = bus) {
    const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + .05 + t; o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(amp, t0 + .03); g.gain.setValueAtTime(amp, t0 + dur - .15); g.gain.linearRampToValueAtTime(0, t0 + dur);
    o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + dur + .05); return o;
  }
  // Pulse trains rendered into a buffer. rates: [[r0, r1], …] pulses per second, sweeping exponentially from r0 to r1 over `sweep` s, then holding r1 for `hold` s.
  function pulses(streams, sweep, hold) {
    const sr = AC.sampleRate, T = sweep + hold, N = Math.ceil(T * sr), buf = AC.createBuffer(1, N, sr), d = buf.getChannelData(0);
    const click = [1, .7, .35, .12, -.2, -.25, -.1];   // a short, bright click
    streams.forEach(([r0, r1, amp]) => {
      const k = Math.log(r1 / r0);
      let ph = 0, last = -1;
      for (let i = 0; i < N; i++) {
        const t = i / sr, r = t < sweep && sweep > 0 ? r0 * Math.exp(k * t / sweep) : r1;
        ph += r / sr;
        const n = Math.floor(ph);
        if (n !== last) { last = n; for (let j = 0; j < click.length && i + j < N; j++) d[i + j] += click[j] * (amp || .32); }
      }
    });
    const fade = Math.floor(.05 * sr); for (let i = 0; i < fade; i++) d[N - 1 - i] *= i / fade;
    const src = AC.createBufferSource(); src.buffer = buf; src.connect(bus); src.start(AC.currentTime + .05); return src;
  }
  const RAT = { "2/1": "an octave", "3/2": "a perfect 5th", "4/3": "a perfect 4th", "5/4": "a major 3rd", "6/5": "a minor 3rd", "5/3": "a major 6th", "8/5": "a minor 6th", "9/8": "a major 2nd", "3/1": "an octave and a 5th (a 12th)", "4/1": "two octaves", "15/8": "a major 7th", "16/15": "a minor 2nd" };
  const frac = s => { const [a, b] = s.split("/").map(Number); return a / b; };
  // ---------- Shepard tones, the Shepard–Risset glissando, Risset's accelerating rhythm and the tritone paradox ----------
  const bell = x => Math.exp(-Math.pow((x - .5) / .17, 2) / 2);   // amplitude over the span of octaves (x from 0 to 1)
  function shepTone(pc, t, dur, amp) {   // one Shepard tone: octave-spaced sines under a fixed bell-shaped envelope
    const base = 16.35 * Math.pow(2, pc / 12);   // C0 = 16.35 Hz
    for (let o = 0; o < 9; o++) { const fr = base * Math.pow(2, o), x = (o + pc / 12) / 9, g = AC.createGain(), osc = AC.createOscillator(); osc.frequency.value = fr; const a = bell(x) * amp;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .03); g.gain.setValueAtTime(a, t + dur - .08); g.gain.linearRampToValueAtTime(0, t + dur); osc.connect(g); g.connect(bus); osc.start(t); osc.stop(t + dur + .05); }
  }
  function shepard(mode, pc) {
    const t0 = AC.currentTime + .05;
    if (mode === "up" || mode === "down") { for (let i = 0; i < 36; i++) shepTone(((mode === "up" ? i : -i) % 12 + 12) % 12, t0 + i * .35, .33, .07); return; }
    if (mode === "pair") { shepTone(pc, t0, .7, .08); shepTone((pc + 6) % 12, t0 + .8, .7, .08); return; }
    if (mode === "gliss") {   // continuous: each component rises an octave every 8 s and wraps at the bottom, where it is silent
      const T = 8, D = 32, R = 50, n = D * R;
      for (let c = 0; c < 9; c++) { const fr = new Float32Array(n), am = new Float32Array(n);
        for (let i = 0; i < n; i++) { const pos = ((c + i / R / T) % 9) / 9; fr[i] = 27.5 * Math.pow(2, pos * 9); am[i] = bell(pos) * .07 * Math.min(1, i / R, (n - i) / R); }
        const o = AC.createOscillator(), g = AC.createGain(); g.gain.value = 0; o.frequency.setValueCurveAtTime(fr, t0, D); g.gain.setValueCurveAtTime(am, t0, D); o.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + D + .05); }
      return;
    }
    if (mode === "rhythm") {   // Risset's endless accelerando: pulse layers at tempos an octave apart, each speeding up and fading in or out
      const sr = AC.sampleRate, D = 30, N = Math.ceil(D * sr), buf = AC.createBuffer(1, N, sr), d = buf.getChannelData(0), T = 10, L = 5, r0 = .75;
      for (let c = 0; c < L; c++) { let ph = 0, last = -1;
        for (let i = 0; i < N; i++) { const t = i / sr, pos = ((c + t / T) % L) / L, rate = r0 * Math.pow(2, pos * L); ph += rate / sr; const nIdx = Math.floor(ph);
          if (nIdx !== last) { last = nIdx; const a = bell(pos) * .9 * Math.min(1, t / 1, (D - t) / 1); for (let j = 0; j < 260 && i + j < N; j++) d[i + j] += a * Math.sin(2 * Math.PI * (120 + 900 * Math.exp(-j / 40)) * j / sr) * Math.exp(-j / 70); } } }
      const src = AC.createBufferSource(); src.buffer = buf; src.connect(bus); src.start(t0);
    }
  }
  // ---------- Shepard tones: visual analogs (spectrum, pitch helix vs circle, barber pole, Necker cube, tritone answers) ----------
  // The spectrum, circle and pole follow whatever Shepard sound is playing (SHV.start/stop, called from px); the tritone circle records the listener's answers.
  const SPC = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], SPC_A = ["C", "C sharp", "D", "E flat", "E", "F", "F sharp", "G", "A flat", "A", "B flat", "B"];
  const SHV = { raf: 0, ans: {} };
  const SPCE = SPC.map(n => n.replace("♯", "&#9839;").replace("♭", "&#9837;"));   // entities: the lesson's rich-text pass would wrap the characters in HTML inside the SVG
  const reduceMo = () => document.documentElement.hasAttribute("data-reduce-motion") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  function shepSpecSVG() {
    const W = 640, L = 30, R = 610, base = 170, top = 40, X = x => L + (R - L) * x, Y = a => base - (base - top) * a;
    let d = ""; for (let i = 0; i <= 120; i++) { const x = i / 120; d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(bell(x)).toFixed(1); }
    let g = `<path d="${d}" fill="none" stroke="currentColor" stroke-dasharray="4 4"/><line x1="${L}" x2="${R}" y1="${base}" y2="${base}" stroke="currentColor"/>`;
    for (let o = 0; o <= 9; o++) g += `<text x="${X(o / 9).toFixed(1)}" y="${base + 16}" text-anchor="middle" font-size="11" fill="currentColor">C${o}</text>`;
    for (let o = 0; o < 9; o++) { const x = o / 9, a = bell(x); g += `<line class="shv-bar" x1="${X(x).toFixed(1)}" x2="${X(x).toFixed(1)}" y1="${base}" y2="${Y(a).toFixed(1)}" stroke="var(--fi-red, #E8573F)" stroke-width="7" stroke-linecap="round"${a < .02 ? ' style="opacity:0"' : ""}/>`; }
    g += `<text x="${X(.5)}" y="28" text-anchor="middle" font-size="12" fill="currentColor">loudest in the middle</text><text x="${L}" y="${top + 10}" font-size="12" fill="currentColor">silent</text><text x="${R}" y="${top + 10}" text-anchor="end" font-size="12" fill="currentColor">silent</text>
      <text x="${X(.5)}" y="${base + 36}" text-anchor="middle" font-size="12" fill="currentColor">frequency (octaves) →</text>`;
    return `<svg class="shv-spec" viewBox="0 0 ${W} 214" role="img" aria-label="One Shepard tone: nine sine waves an octave apart, as bars on a frequency axis from C0 to C9, under a bell-shaped loudness curve that is loudest in the middle and silent at both ends. As the tone steps up, every bar slides right; the top bar fades out as a new one fades in at the bottom." style="width:100%;max-width:${W}px">${g}</svg>`;
  }
  function shepHelixSVG() {
    const W = 640, cx = 150, cy = 222, rx = 90, ry = 24, hgt = 46;
    let back = "", front = "", dots = "";
    const p = kk => { const a = 2 * Math.PI * kk / 12 - Math.PI / 2; return [cx + rx * Math.cos(a), cy - (kk / 12) * hgt + ry * Math.sin(a), Math.sin(a) > 0]; };
    for (let j = 1; j <= 144; j++) { const [x0, y0] = p((j - 1) / 4), [x1, y1, fr] = p(j / 4);
      const seg = `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="currentColor" stroke-linecap="round" stroke-width="${fr ? 2.4 : 1.2}" opacity="${fr ? 1 : .4}"/>`;
      if (fr) front += seg; else back += seg; }
    for (let o = 0; o <= 3; o++) { const [x, y] = p(o * 12); dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="var(--fi-red, #E8573F)"/><text x="${(x + 8).toFixed(1)}" y="${(y + 4).toFixed(1)}" font-size="11" fill="currentColor">C${2 + o}</text>`; }
    const ccx = 470, ccy = 132, cr = 74;
    let circ = `<circle cx="${ccx}" cy="${ccy}" r="${cr}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    SPC.forEach((n, i) => { const a = 2 * Math.PI * i / 12 - Math.PI / 2, x = ccx + (cr + 16) * Math.cos(a), y = ccy + (cr + 16) * Math.sin(a) + 4; circ += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="11" fill="currentColor">${SPCE[i]}</text>`; });
    circ += `<circle class="shv-dot" cx="${ccx}" cy="${ccy - cr}" r="7" fill="var(--fi-red, #E8573F)"/>`;
    const txt = `<text x="${cx}" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Ordinary tones: a helix</text><text x="${cx}" y="40" text-anchor="middle" font-size="11" fill="currentColor">note name goes around, height goes up</text>
      <text x="${ccx}" y="14" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Shepard tones: only the circle</text><text x="${ccx}" y="240" text-anchor="middle" font-size="11" fill="currentColor">height is ambiguous, so the climb never ends</text>`;
    return `<svg class="shv-helix" viewBox="0 0 ${W} 256" role="img" aria-label="Left: pitch drawn as a helix, the note name going around and the height rising each octave, from C2 to C5. Right: for Shepard tones the height is ambiguous, so only a circle of the twelve note names is left; a dot moves around it as the Shepard scale plays, and after twelve steps it is back at C." style="width:100%;max-width:${W}px">${back}${front}${dots}${circ}${txt}</svg>`;
  }
  function shepPoleSVG() {
    return `<svg class="shv-pole" viewBox="0 0 150 230" role="img" aria-label="A barber pole: diagonal red stripes on a turning cylinder seem to climb forever, though nothing moves up. It moves while the glissando or the accelerando plays." style="width:150px;max-width:40%">
      <defs><clipPath id="shvClip"><rect x="45" y="20" width="60" height="190" rx="10"/></clipPath><pattern id="shvStr" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="#fff"/><path d="M-20 40 L40 -20 L60 -20 L0 40Z M20 40 L80 -20 L100 -20 L40 40Z" fill="var(--fi-red, #E8573F)"/></pattern></defs>
      <g clip-path="url(#shvClip)"><rect class="shv-stripes" x="45" y="-60" width="60" height="330" fill="url(#shvStr)"/></g>
      <rect x="45" y="20" width="60" height="190" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><rect x="38" y="6" width="74" height="16" rx="6" fill="currentColor"/><rect x="38" y="208" width="74" height="16" rx="6" fill="currentColor"/></svg>`;
  }
  function neckerSVG() {
    const a = [[30, 60], [110, 60], [110, 140], [30, 140]], o = [36, -36], b = a.map(([x, y]) => [x + o[0], y + o[1]]);
    let g = ""; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; g += `<line x1="${a[i][0]}" y1="${a[i][1]}" x2="${a[j][0]}" y2="${a[j][1]}"/><line x1="${b[i][0]}" y1="${b[i][1]}" x2="${b[j][0]}" y2="${b[j][1]}"/><line x1="${a[i][0]}" y1="${a[i][1]}" x2="${b[i][0]}" y2="${b[i][1]}"/>`; }
    return `<svg viewBox="0 0 180 160" role="img" aria-label="A Necker cube: a wire-frame cube that can be seen with either square face in front; the drawing fits both, and your eyes choose one." style="width:170px;max-width:45%"><g stroke="currentColor" stroke-width="2.5" fill="none">${g}</g></svg>`;
  }
  function tritoneCircleSVG() {
    const c = 120, r = 82;
    let g = `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="currentColor" opacity=".4"/><g class="shv-turns"></g>`;
    SPC.forEach((n, i) => { const a = 2 * Math.PI * i / 12 - Math.PI / 2, x = c + r * Math.cos(a), y = c + r * Math.sin(a);
      g += `<g class="shv-pc" data-pc="${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="var(--fi-card, #fff)" stroke="currentColor" stroke-width="1.5"/><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${SPCE[i]}</text></g>`; });
    g += `<text class="shv-sum" x="${c}" y="${c + 4}" text-anchor="middle" font-size="12" fill="currentColor">your answers</text>`;
    return `<svg class="shv-tri" viewBox="0 0 240 240" role="img" aria-label="A circle of the twelve note names. Each note turns green if you heard the pair starting on it go up, red if down." style="width:240px;max-width:60%">${g}</svg>`;
  }
  function shepFigs() {
    return {
      mech: `<figure class="lfig shv">${shepSpecSVG()}${shepHelixSVG()}<figcaption>Play the Shepard scale or the glissando above and watch: every component slides up, the top one fades out as a new one fades in at the bottom, and the note name just goes round the circle. A <b>barber pole</b> does the same thing for the eyes (below).</figcaption></figure>`,
      pole: `<figure class="lfig shv"><div class="shv-row">${shepPoleSVG()}<p>The visual Shepard tone: a turning <b>barber pole</b>. The stripes seem to climb forever, but each one only goes around; as one leaves the top, another enters at the bottom. It turns while the glissando or the accelerando plays.</p></div></figure>`,
      tri: `<figure class="lfig shv"><div class="shv-row">${neckerSVG()}<p>The tritone paradox is an <b>ambiguous figure for the ears</b>, like this <b>Necker cube</b>: the drawing fits two readings equally (either square can be the front), and your brain picks one. Each tritone pair fits "up" and "down" equally, and your ears pick one.</p></div>
        <div class="shv-ask" aria-live="polite"><p class="shv-q">Play a pair above, then say which way it went.</p><div class="lbtns"><button type="button" class="play" data-shans="up" disabled>It went up</button><button type="button" class="play" data-shans="down" disabled>It went down</button><button type="button" class="play" data-shans="clear">Clear my answers</button></div></div>
        ${tritoneCircleSVG()}<figcaption>Your map: <b style="color:var(--fi-green-dk,#2d6a1f)">green</b> = heard going up, <b style="color:var(--fi-red-dk,#b33a26)">red</b> = going down. Answer all twelve and look for where the colors switch: those are your turning points. Deutsch found that most people's map splits the circle roughly in half, and that where it splits differs from person to person.</figcaption></figure>`
    };
  }
  function shvSet(u) {   // u: how far the stack has risen, in octaves (any real number)
    document.querySelectorAll(".shv-spec").forEach(svg => { const bars = svg.querySelectorAll(".shv-bar"), L = 30, R = 610, base = 170, top = 40;
      bars.forEach((b, o) => { const x = (((o + u) % 9) + 9) % 9 / 9, X = L + (R - L) * x, a = bell(x); b.setAttribute("x1", X.toFixed(1)); b.setAttribute("x2", X.toFixed(1)); b.setAttribute("y2", (base - (base - top) * a).toFixed(1)); b.style.opacity = a < .02 ? 0 : 1; }); });
    const pcf = ((u % 1) + 1) % 1, ang = 2 * Math.PI * pcf - Math.PI / 2;
    document.querySelectorAll(".shv-helix .shv-dot").forEach(d => { d.setAttribute("cx", (470 + 74 * Math.cos(ang)).toFixed(1)); d.setAttribute("cy", (132 + 74 * Math.sin(ang)).toFixed(1)); });
  }
  function shvPole(y) { document.querySelectorAll("#shvStr").forEach(p => p.setAttribute("patternTransform", `translate(0 ${(-(((y % 40) + 40) % 40)).toFixed(1)})`)); }
  SHV.stop = () => { cancelAnimationFrame(SHV.raf); SHV.raf = 0; clearTimeout(SHV.seqT); if (SHV.seqOn) document.querySelectorAll(".shv-q").forEach(q => q.textContent += " (Stopped: you can still answer this one.)"); SHV.seqOn = false; document.querySelectorAll("[data-mode=pair].now").forEach(b => b.classList.remove("now")); };
  // all twelve tritone pairs in turn (random order): the next one starts a moment after you answer, or after a few seconds if you don't
  SHV.seq = () => {
    const order = [...Array(12).keys()].sort(() => Math.random() - .5); let i = 0; SHV.seqOn = true;
    const next = () => {
      document.querySelectorAll("[data-mode=pair].now").forEach(b => b.classList.remove("now"));
      if (i >= 12) { SHV.seqOn = false; SHV.pending = null; document.querySelectorAll("[data-shans=up],[data-shans=down]").forEach(x => x.disabled = true);
        document.querySelectorAll(".shv-q").forEach(q => q.textContent = "That's all twelve pairs. Look for where your colors switch: those are your turning points."); return; }
      const pc = order[i++]; fresh(); shepard("pair", pc); SHV.anim("pair", pc);
      document.querySelectorAll(`[data-mode=pair][data-pc="${pc}"]`).forEach(b => b.classList.add("now"));
      document.querySelectorAll(".shv-q").forEach(q => q.textContent = `Pair ${i} of 12: ${SPC[pc]} → ${SPC[(pc + 6) % 12]}. Up or down?`);
      SHV.seqT = setTimeout(next, 4500);
    };
    SHV.next = () => { clearTimeout(SHV.seqT); SHV.seqT = setTimeout(next, 900); };
    next();
  };
  SHV.start = (mode, pc) => { SHV.stop(); if (mode === "pairs") return SHV.seq(); SHV.anim(mode, pc); };
  SHV.anim = (mode, pc) => {
    cancelAnimationFrame(SHV.raf); if (!AC) return;
    const t0 = AC.currentTime + .05, D = { up: 36 * .35, down: 36 * .35, gliss: 32, rhythm: 30, pair: 1.5 }[mode] || 0, still = reduceMo();
    if (mode === "pair") { shvSet(pc / 12); SHV.pending = pc; document.querySelectorAll("[data-shans=up],[data-shans=down]").forEach(b => b.disabled = false);
      document.querySelectorAll(".shv-q").forEach(q => q.textContent = `${SPC[pc]} → ${SPC[(pc + 6) % 12]}: which way did it go?`); }
    const tick = () => { const t = AC.currentTime - t0; if (t > D + .3) { SHV.raf = 0; return; }
      if (t >= 0) {
        if (mode === "up" || mode === "down") { const i = Math.min(35, Math.floor(t / .35)); shvSet((mode === "up" ? i : -i) / 12); }
        if (mode === "gliss" && !still) { shvSet(t / 8); shvPole(t * 30); }
        if (mode === "rhythm" && !still) shvPole(t * 30 * Math.pow(2, (t % 10) / 10));
        if (mode === "pair") shvSet((pc + (t > .8 ? 6 : 0)) / 12);
      }
      SHV.raf = requestAnimationFrame(tick); };
    tick();
  };
  function shvMap() {
    const A = SHV.ans, n = Object.keys(A).length, up = Object.values(A).filter(v => v === "up").length;
    document.querySelectorAll(".shv-tri").forEach(svg => {
      svg.querySelectorAll(".shv-pc").forEach(g => { const v = A[g.dataset.pc], c = g.querySelector("circle"); c.setAttribute("fill", v === "up" ? "var(--fi-green-dk, #2d6a1f)" : v === "down" ? "var(--fi-red-dk, #b33a26)" : "var(--fi-card, #fff)"); g.querySelector("text").setAttribute("fill", v ? "#fff" : "currentColor"); });
      let t = ""; for (let i = 0; i < 12; i++) { const a = A[i], b = A[(i + 1) % 12]; if (a && b && a !== b) { const ang = 2 * Math.PI * (i + .5) / 12 - Math.PI / 2; t += `<line x1="${(120 + 50 * Math.cos(ang)).toFixed(1)}" y1="${(120 + 50 * Math.sin(ang)).toFixed(1)}" x2="${(120 + 110 * Math.cos(ang)).toFixed(1)}" y2="${(120 + 110 * Math.sin(ang)).toFixed(1)}" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>`; } }
      svg.querySelector(".shv-turns").innerHTML = t;
      svg.querySelector(".shv-sum").textContent = n ? `${up} up, ${n - up} down` : "your answers";
      svg.setAttribute("aria-label", "Your tritone answers: " + (n ? SPC_A.map((nm, i) => A[i] ? nm + " " + A[i] : "").filter(Boolean).join(", ") : "none yet") + ".");
    });
  }
  if (!window.__shvWired) { window.__shvWired = true; document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-shans]"); if (!b) return;
    if (b.dataset.shans === "clear") { SHV.ans = {}; SHV.pending = null; document.querySelectorAll(".shv-q").forEach(q => q.textContent = "Play a pair above, then say which way it went."); }
    else if (SHV.pending != null) { SHV.ans[SHV.pending] = b.dataset.shans; document.querySelectorAll(".shv-q").forEach(q => q.textContent = `Noted: ${SPC[SHV.pending]} → ${SPC[(SHV.pending + 6) % 12]} went ${b.dataset.shans}.` + (SHV.seqOn ? " Next pair coming…" : " Play another pair.")); SHV.pending = null; if (SHV.seqOn) SHV.next(); }
    document.querySelectorAll("[data-shans=up],[data-shans=down]").forEach(x => x.disabled = SHV.pending == null);
    shvMap(); }); }
  function px(b) {
    if (!ac()) return; fresh(); SHV.stop();
    const k = b.dataset.px, f = +b.dataset.f || 220;
    if (k === "tone") tone(f, +b.dataset.d || 1.6, b.dataset.w || "sine", +b.dataset.a || .2);
    if (k === "pair") { const [x, y] = b.dataset.hz.split(" ").map(Number); tone(x, 2.4, "sine", .15); tone(y, 2.4, "sine", .15); }   // both tones at once, as a dyad
    if (k === "series") { const n = +b.dataset.n; for (let h = 1; h <= n; h++) tone(f * h, 1.1, "sine", .22 / Math.sqrt(h), (h - 1) * .55); }
    if (k === "build") { const n = +b.dataset.n; for (let h = 1; h <= n; h++) tone(f * h, 5.2 - (h - 1) * .45, "sine", .2 / h, (h - 1) * .45); }
    if (k === "rate") pulses([[+b.dataset.r, +b.dataset.r]], 0, 2.2);
    if (k === "sweep") pulses([[2, 400]], 9, 2);
    if (k === "poly") { const r = frac(b.dataset.r), lo = +b.dataset.lo || 2, hi = +b.dataset.hi || 165; pulses([[lo, hi, .26], [lo * r, hi * r, .26]], +b.dataset.s || 10, 3); }
    if (k === "polyfast") { const r = frac(b.dataset.r), hi = +b.dataset.hi || 165; pulses([[hi, hi, .26], [hi * r, hi * r, .26]], 0, 2.5); }
    if (k === "polyslow") { const r = frac(b.dataset.r), lo = +b.dataset.lo || 2; pulses([[lo, lo, .3], [lo * r, lo * r, .3]], 0, 4.5); }
    if (k === "wave") tone(f, 1.6, b.dataset.w, b.dataset.w === "sine" ? .22 : b.dataset.w === "triangle" ? .2 : .08);
    if (k === "filter") { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(), t0 = AC.currentTime + .05; o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.Q.value = 6; lp.frequency.setValueAtTime(150, t0); lp.frequency.exponentialRampToValueAtTime(6000, t0 + 2.5); lp.frequency.exponentialRampToValueAtTime(150, t0 + 5); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.12, t0 + .05); g.gain.setValueAtTime(.12, t0 + 4.8); g.gain.linearRampToValueAtTime(0, t0 + 5.1); o.connect(lp); lp.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + 5.2); }
    if (k === "hpair") { const [x, y] = b.dataset.hz.split(" ").map(Number); [x, y].forEach(fr => { for (let h = 1; h <= 6; h++) tone(fr * h, 4.5, "sine", .11 / h); }); }
    if (k === "beats") { tone(f, 4, "sine", .16); tone(f + (+b.dataset.df), 4, "sine", .16); }
    if (k === "custom") { const w = document.getElementById("pcW").value, seq = b.dataset.seq === "1"; [1, 2, 3].forEach((n, i) => { const on = document.getElementById("pcOn" + n).checked, hz = +document.getElementById("pcF" + n).value; if (on && hz >= 10 && hz <= 22000) tone(hz, seq ? 1.2 : 2.6, w, (w === "sine" ? .18 : .08) / (hz > 12000 ? 1 : 1), seq ? i * 1.3 : 0); }); }
    if (k === "chorus") {   // dry sawtooth vs a chorus: copies through short delays whose time slowly wobbles
      const t0 = AC.currentTime + .05, T = 3.2, mk = () => { const o = AC.createOscillator(), lp = AC.createBiquadFilter(); o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = 2500; o.connect(lp); o.start(t0); o.stop(t0 + T + .2); return lp; };
      const g = AC.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.09, t0 + .05); g.gain.setValueAtTime(.09, t0 + T - .2); g.gain.linearRampToValueAtTime(0, t0 + T); g.connect(bus);
      const src = mk(); src.connect(g);
      if (b.dataset.mode === "chorus") [[.015, .4, .003], [.022, .55, .004], [.03, .33, .0035]].forEach(([dt, rate, depth]) => { const d = AC.createDelay(.1), l = AC.createOscillator(), lg = AC.createGain(); d.delayTime.value = dt; l.frequency.value = rate; lg.gain.value = depth; l.connect(lg); lg.connect(d.delayTime); l.start(t0); l.stop(t0 + T + .2); src.connect(d); d.connect(g); });
      if (b.dataset.mode === "detune") { const o2 = AC.createOscillator(), lp2 = AC.createBiquadFilter(); o2.type = "sawtooth"; o2.frequency.value = f * 1.004; lp2.type = "lowpass"; lp2.frequency.value = 2500; o2.connect(lp2); lp2.connect(g); o2.start(t0); o2.stop(t0 + T + .2); }
    }
    if (k === "sweep2") {   // one tone fixed, the other gliding away from it: beats, then roughness, then two separate tones
      const t0 = AC.currentTime + .05, T = +b.dataset.t || 12, f2 = f * (+b.dataset.r || 1.5);
      [[f, f], [f, f2]].forEach(([a, z], i) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(a, t0); if (i) o.frequency.exponentialRampToValueAtTime(z, t0 + T); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.14, t0 + .1); g.gain.setValueAtTime(.14, t0 + T); g.gain.linearRampToValueAtTime(0, t0 + T + .3); o.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + T + .4); });
    }
    if (k === "shep") { if (b.dataset.mode !== "pairs") shepard(b.dataset.mode, +b.dataset.pc || 0); SHV.start(b.dataset.mode, +b.dataset.pc || 0); }
    if (k === "stop") { /* fresh() already silenced */ }
  }
  const TRI = { "major (just 4:5:6)": [1, 5 / 4, 3 / 2], "minor (just 10:12:15)": [1, 6 / 5, 3 / 2], "major (equal-tempered)": [1, Math.pow(2, 4 / 12), Math.pow(2, 7 / 12)], "minor (equal-tempered)": [1, Math.pow(2, 3 / 12), Math.pow(2, 7 / 12)], "diminished": [1, Math.pow(2, 3 / 12), Math.pow(2, 6 / 12)], "augmented": [1, Math.pow(2, 4 / 12), Math.pow(2, 8 / 12)] };
  function setF(list) { [0, 1, 2].forEach(i => { const v = list[i]; document.getElementById("pcF" + (i + 1)).value = v ? +v.toFixed(2) : ""; document.getElementById("pcOn" + (i + 1)).checked = !!v; }); }
  if (!window.__pcWired) { window.__pcWired = true; document.addEventListener("click", e => {
    const playIt = () => { const p = document.querySelector('[data-px="custom"]:not([data-seq])'); if (p) setTimeout(() => p.click(), 0); };
    if (e.target.closest("#pcExGo")) { setF(document.getElementById("pcEx").value.split(",").map(Number).map(v => v || null)); playIt(); return; }
    if (e.target.closest("#pcTri")) { const base = +document.getElementById("pcBase").value || 220, r = TRI[document.getElementById("pcQ").value]; setF(r.map(x => base * x)); playIt(); } }); }
  if (!window.__pxWired) { window.__pxWired = true; document.addEventListener("click", e => { const b = e.target.closest("[data-px]"); if (b) px(b); }); }
  // ---------- illustrations ----------
  const NAMES = ["A", "", "B", "C", "", "D", "", "E", "F", "", "G", "", "A"];   // naturals only: the lesson's rich-text pass would turn sharps into HTML inside the SVG
  // Equal temperament three ways (toggle): hertz, equal steps (cents, as on a piano), guitar frets. Each view marks the pure intervals (▲) against the tempered notes.
  const ETJ = [["m3", 6 / 5, "6:5", 3], ["M3", 5 / 4, "5:4", 4], ["P4", 4 / 3, "4:3", 5], ["P5", 3 / 2, "3:2", 7], ["M6", 5 / 3, "5:3", 9]];
  const ETBLACK = [1, 4, 6, 9, 11];
  const ETNM = ["A", "A♯/B♭", "B", "C", "C♯/D♭", "D", "D♯/E♭", "E", "F", "F♯/G♭", "G", "G♯/A♭", "A (octave)"];
  const ETLONG = { m3: "minor 3rd", M3: "major 3rd", P4: "perfect 4th", P5: "perfect 5th", M6: "major 6th" };
  // Sounds for the figure: a pure tone (hertz view), a piano-like and a guitar-like tone, built from partials so tuning differences beat.
  function etVoice(kind, f, t, amp) {
    const t0 = AC.currentTime + .05 + t, out = AC.createGain(), dur = kind === "hz" ? 2.2 : 2.6; out.gain.value = amp; out.connect(bus);
    const P = kind === "hz" ? 6 : kind === "steps" ? 10 : 12;
    for (let h = 1; h <= P; h++) {
      const fr = kind === "steps" ? f * h * Math.sqrt(1 + .0004 * h * h) : f * h; if (fr > 9000) break;
      const a = kind === "hz" ? 1 / h : kind === "steps" ? Math.pow(h, -1.2) : Math.abs(Math.sin(Math.PI * h * .22)) / h, dec = kind === "hz" ? 0 : kind === "steps" ? 2.4 / Math.pow(h, .6) : 1.9 / Math.pow(h, .5);
      const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = fr;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(a, t0 + (kind === "hz" ? .04 : .004));
      if (dec) g.gain.setTargetAtTime(0, t0 + .01, dec / 3); else g.gain.setValueAtTime(a, t0 + dur - .2);
      g.gain.setTargetAtTime(0, t0 + dur - .2, .05);
      o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + dur + .2);
    }
    return dur;
  }
  // Piano and guitar views play the site's sampled piano and steel-string guitar (assets/samplers.js, loaded on first use), retuned to the exact frequency.
  const ETINST = { steps: "piano", frets: "steel" };
  function etSamp(inst) {
    return new Promise(res => {
      const go = () => window.SAMP.load(AC, inst).then(res, res);
      if (window.SAMP) return go();
      let sc = document.querySelector("script[data-etsamp]");
      if (!sc) { sc = document.createElement("script"); sc.src = "assets/samplers.js"; sc.dataset.etsamp = "1"; document.head.appendChild(sc); }
      sc.addEventListener("load", go); sc.addEventListener("error", () => res());
    });
  }
  function etSound(kind, f, t, amp) {
    const inst = ETINST[kind];
    if (inst && window.SAMP && window.SAMP.ready(AC, inst)) {
      const dur = inst === "piano" ? 2.4 : 2.6;
      window.SAMP.note(AC, inst, 69 + 12 * Math.log2(f / 440), AC.currentTime + .05 + t, .8, bus, dur); return dur;
    }
    return etVoice(kind, f, t, amp);
  }
  async function etPlay(el) {
    if (!ac()) return; fresh();
    const fig = el.closest(".et-fig"), kind = el.closest("[data-etp]").dataset.etp, base = kind === "frets" ? 110 : 220, now = fig.querySelector(".etnow");
    const inst = ETINST[kind];
    if (inst && !(window.SAMP && window.SAMP.ready(AC, inst))) { if (now) now.textContent = `Loading the ${inst === "piano" ? "piano" : "guitar"}…`; await etSamp(inst); fresh(); }
    if (el.dataset.etnote != null) { const i = +el.dataset.etnote, f = base * Math.pow(2, i / 12); etSound(kind, f, 0, .22); if (now) now.textContent = `${ETNM[i]}: ${f.toFixed(1)} Hz`; return; }
    const k = +el.dataset.etint, r = +el.dataset.r, fe = base * Math.pow(2, k / 12), fp = base * r;
    const d = etSound(kind, base, 0, .13); etSound(kind, fe, 0, .13); etSound(kind, base, d + .35, .13); etSound(kind, fp, d + .35, .13);
    if (now) now.textContent = `${ETLONG[el.dataset.n]}: first equal-tempered (${base} + ${fe.toFixed(1)} Hz), then pure ${el.dataset.rs} (${base} + ${fp.toFixed(1)} Hz).${k === 5 || k === 7 ? " Nearly the same: ET is only 2 cents off." : " Listen for the beating in the first."}`;
  }
  function etView(kind) {
    const W = 640, L = 40, R = 600, cents = r => 1200 * Math.log2(r);
    const X = { hz: f => L + (R - L) * (f / 220 - 1), steps: f => L + (R - L) * cents(f / 220) / 1200, frets: f => L + (R - L) * 2 * (1 - 220 / f) }[kind];
    const top = { hz: "In hertz, the steps grow wider: about 13 Hz at the bottom, 25 Hz at the top", steps: "In equal steps (as on a piano), every semitone is 100¢: ×1.0595", frets: "On a guitar string, frets crowd together: fret 12 is halfway to the bridge" }[kind];
    let g = `<text x="${L}" y="16" font-size="14" font-weight="700" fill="currentColor">${top}</text>`;
    const y0 = 62;
    if (kind === "steps") {
      const w = (R - L) / 12;
      for (let i = 0; i < 12; i++) { const blk = ETBLACK.includes(i); g += `<rect x="${(L + i * w).toFixed(1)}" y="${y0 - 22}" width="${w.toFixed(1)}" height="44" fill="${blk ? "currentColor" : "none"}" stroke="currentColor" opacity="${blk ? .85 : 1}"/>`; }
    } else if (kind === "frets") {
      g += `<rect x="${L - 6}" y="${y0 - 24}" width="6" height="48" fill="currentColor"/><line x1="${L}" x2="${R + 20}" y1="${y0}" y2="${y0}" stroke="currentColor" stroke-width="2"/>`;
      [3, 5, 7, 9].forEach(n => { const a = X(220 * Math.pow(2, (n - .5) / 12)); g += `<circle cx="${a.toFixed(1)}" cy="${y0 - 14}" r="3" fill="currentColor" opacity=".35"/>`; });
    } else g += `<line x1="${L}" x2="${R}" y1="${y0}" y2="${y0}" stroke="currentColor"/>`;
    for (let i = 0; i <= 12; i++) {
      const f = 220 * Math.pow(2, i / 12), x = X(f);
      if (kind === "frets") g += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${y0 - 22}" y2="${y0 + 22}" stroke="currentColor" stroke-width="${i ? 2.5 : 0}"/>`;
      else if (kind === "hz") g += `<circle cx="${x.toFixed(1)}" cy="${y0}" r="4.5" fill="var(--fi-red, #E8573F)"/>`;
      if (NAMES[i] && (kind !== "steps")) g += `<text x="${x.toFixed(1)}" y="${y0 - 28}" text-anchor="middle" font-size="11.5" fill="currentColor">${NAMES[i]}</text>`;
      if (kind === "steps" && i < 12 && NAMES[i]) g += `<text x="${(L + (i + .5) * (R - L) / 12).toFixed(1)}" y="${y0 - 28}" text-anchor="middle" font-size="11.5" fill="currentColor">${NAMES[i]}</text>`;
      { const hx0 = kind === "steps" ? (i < 12 ? L + i * (R - L) / 12 : -1) : kind === "frets" ? (i ? X(220 * Math.pow(2, (i - 1) / 12)) : L - 14) : x - 9, hx1 = kind === "steps" ? hx0 + (R - L) / 12 : kind === "frets" ? (i ? x : L) : x + 9;
        if (hx0 >= -0.5) g += `<rect class="ethit" data-etnote="${i}" x="${hx0.toFixed(1)}" y="${y0 - 24}" width="${(hx1 - hx0).toFixed(1)}" height="48" fill="transparent" role="button" tabindex="0" aria-label="Play ${ETNM[i].replace(/♯/g, " sharp").replace(/♭/g, " flat")}${kind === "frets" ? (i ? " (fret " + i + ")" : " (open string)") : ""}"/>`; }
      const lab = kind === "hz" ? (i % 3 === 0 ? Math.round(f) + " Hz" : "") : kind === "steps" ? (i % 3 === 0 ? i * 100 + "¢" : "") : (i % 3 === 0 && i ? "fret " + i : "");
      if (lab) g += `<text x="${x.toFixed(1)}" y="${y0 + 36}" text-anchor="middle" font-size="11.5" fill="currentColor">${lab}</text>`;
    }
    if (kind === "frets") g += `<text x="${L}" y="${y0 + 36}" text-anchor="middle" font-size="11.5" fill="currentColor">nut</text>`;
    const unit = kind === "hz" ? "Hz" : kind === "frets" ? "mm" : "¢";
    g += `<text x="${L}" y="${y0 + 66}" font-size="14" font-weight="700" fill="currentColor">Pure intervals (green): equal temperament (ET) misses each a little</text>`;
    ETJ.forEach(([n, r, rs, k]) => {
      const fp = 220 * r, fe = 220 * Math.pow(2, k / 12), x = X(fp), dc = 100 * k - cents(r);
      const d = kind === "hz" ? fe - fp : kind === "frets" ? 648 * ((1 - 220 / fe) - (1 - 220 / fp)) : dc;
      const fmt = v => (v > 0 ? "+" : "−") + Math.abs(v).toFixed(Math.abs(v) >= 3 ? 0 : 1);
      const row = n === "M3" || n === "P5" ? 1 : 0, anc = n === "m3" ? "end" : n === "P4" ? "start" : "middle", dx = n === "m3" ? 6 : n === "P4" ? -6 : 0, yt = y0 + 84 + row * 52;
      g += `<g class="ethit" data-etint="${k}" data-r="${r}" data-n="${n}" data-rs="${rs}" role="button" tabindex="0" aria-label="Play the ${ETLONG[n]}: equal-tempered, then pure ${rs}"><rect x="${(anc === "end" ? x - 92 : anc === "start" ? x - 10 : x - 50).toFixed(1)}" y="${yt - 4}" width="102" height="48" fill="transparent"/><rect x="${(x - 7).toFixed(1)}" y="${y0 + 26}" width="14" height="${(yt - y0 - 26).toFixed(1)}" fill="transparent"/><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${y0 - (kind === "steps" ? 30 : 10)}" y2="${y0 + (kind === "steps" ? 30 : 10)}" stroke="var(--fi-green-dk, #2d6a1f)" stroke-width="3"/><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${y0 + 72}" y2="${yt - 2}" stroke="var(--fi-green-dk, #2d6a1f)" stroke-dasharray="2 3"/><path d="M${x.toFixed(1)} ${yt} l-6 10 h12z" fill="var(--fi-green-dk, #2d6a1f)"/>
        <text x="${(x + dx).toFixed(1)}" y="${yt + 24}" text-anchor="${anc}" font-size="12.5" font-weight="700" fill="currentColor">${n} ${rs}</text>
        <text x="${(x + dx).toFixed(1)}" y="${yt + 38}" text-anchor="${anc}" font-size="11.5" fill="currentColor">ET ${fmt(d)} ${unit}${kind !== "steps" ? ` (${fmt(dc)}¢)` : ""}</text></g>`;
    });
    const aria = { hz: "On a hertz scale from A3 (220 Hz) to A4 (440 Hz), the 12 equal-tempered steps grow from about 13 Hz to about 25 Hz. Pure intervals compared with equal temperament: minor 3rd 264 Hz, ET 2.4 Hz (16 cents) flat; major 3rd 275 Hz, ET 2.2 Hz (14 cents) sharp; 4th 293.3 Hz, ET 0.3 Hz (2 cents) sharp; 5th 330 Hz, ET 0.4 Hz (2 cents) flat; major 6th 366.7 Hz, ET 3.3 Hz (16 cents) sharp.",
      steps: "On a cents scale, like the keys of a piano, the 12 semitones from A3 to A4 are evenly spaced, 100 cents each. Pure intervals fall between: minor 3rd 316 cents (ET 16 cents flat), major 3rd 386 (ET 14 sharp), 4th 498 (ET 2 sharp), 5th 702 (ET 2 flat), major 6th 884 (ET 16 sharp).",
      frets: "A guitar's A string from the nut to the 12th fret, halfway to the bridge; the frets get closer together going up. The pure intervals' places on a 648 mm string sit a few millimeters from the frets: minor 3rd about 5 mm beyond fret 3, major 3rd about 4 mm short of fret 4, 4th and 5th under 1 mm from frets 5 and 7, major 6th about 4 mm short of fret 9." }[kind];
    return `<svg viewBox="0 0 ${W} 286" role="group" aria-label="${aria}" style="display:block;width:100%;max-width:${W}px;margin:0 auto">${g}</svg>`;
  }
  function etFig() {
    const V = [["steps", "Equal steps (piano)"], ["frets", "Guitar frets"], ["hz", "Hertz"]];
    const CAP = { steps: "Equal temperament makes every semitone the same <i>ratio</i>, so on a cents scale (like a piano's keys) the steps are equal. The 4ths and 5ths land within 2 cents of pure; the 3rds and 6ths are 14 to 16 cents off, enough to beat.",
      frets: "A fret shortens the string by the same <i>ratio</i> each time, so the frets crowd together toward the bridge. A pure interval's spot is a few millimeters from its fret on a 648 mm (25.5-inch) scale: under 1 mm for the 4th and 5th, about 4 to 5 mm for the 3rds and the 6th. (+ means the fret sits closer to the bridge than the pure spot, making the note sharp.)",
      hz: "The same steps measured in hertz: each is ×1.0595, so they grow wider as the pitch rises. Pure intervals miss the tempered notes by only a few hertz here (in parentheses: the same gap in cents)." };
    return `<figure class="lfig et-fig"><div class="tagrow" role="group" aria-label="Show the octave as">${V.map(([k, t], i) => `<button type="button" data-etv="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
      ${V.map(([k], i) => `<div data-etp="${k}" style="width:100%"${i ? " hidden" : ""}>${etView(k)}</div>`).join("")}<p class="etnow" aria-live="polite">Click a note to hear it, or a green interval to hear it equal-tempered, then pure.</p><figcaption>${V.map(([k], i) => `<span data-etp="${k}"${i ? " hidden" : ""}>${CAP[k]}</span>`).join("")}</figcaption></figure>`;
  }
  if (!window.__etWired) { window.__etWired = true;
    document.addEventListener("click", e => { const h = e.target.closest && e.target.closest(".et-fig .ethit"); if (h) etPlay(h); });
    document.addEventListener("keydown", e => { const h = e.target.closest && e.target.closest(".et-fig .ethit"); if (h && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); etPlay(h); } });
    document.addEventListener("click", e => { const b = e.target.closest("[data-etv]"); if (!b) return; const f = b.closest(".et-fig"); if (!f) return;
    f.querySelectorAll("[data-etv]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); f.querySelectorAll("[data-etp]").forEach(p => { p.hidden = p.dataset.etp !== b.dataset.etv; }); }); }
  function wavesFig() {
    const W = 640, L = 70, R = 620, N = 400, a = 14, c1 = 20, c2 = 22, y = [36, 96, 176];
    const path = (fn, y0) => { let d = ""; for (let i = 0; i <= N; i++) { const t = i / N, x = L + (R - L) * t; d += (i ? "L" : "M") + x.toFixed(1) + " " + (y0 - fn(t)).toFixed(1); } return d; };
    const s1 = t => a * Math.sin(2 * Math.PI * c1 * t), s2 = t => a * Math.sin(2 * Math.PI * c2 * t), env = t => 2 * a * Math.abs(Math.cos(Math.PI * (c2 - c1) * t));
    let g = `<path d="${path(s1, y[0])}" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="${path(s2, y[1])}" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="${path(t => s1(t) + s2(t), y[2])}" fill="none" stroke="var(--fi-red, #E8573F)" stroke-width="1.6"/>
      <path d="${path(env, y[2])}" fill="none" stroke="currentColor" stroke-dasharray="4 4"/><path d="${path(t => -env(t), y[2])}" fill="none" stroke="currentColor" stroke-dasharray="4 4"/>`;
    g += `<text x="6" y="${y[0] + 4}" font-size="12" fill="currentColor">tone 1</text><text x="6" y="${y[1] + 4}" font-size="12" fill="currentColor">tone 2</text><text x="6" y="${y[2] + 4}" font-size="12" font-weight="700" fill="currentColor">together</text>`;
    [0, .5, 1].forEach(t => g += `<text x="${L + (R - L) * t}" y="${y[2] + 2 * a + 22}" text-anchor="middle" font-size="11" fill="currentColor">${t === .5 ? "quiet" : "loud"}</text>`);
    return `<figure class="lfig"><svg viewBox="0 0 ${W} 250" role="img" aria-label="Two waves at slightly different frequencies, and their sum. The sum is loud where the peaks line up, at the start and end, and almost silent in the middle where they cancel: one beat." style="width:100%;max-width:${W}px">${g}</svg><figcaption>Tone 2 cycles slightly faster. Where the waves' peaks line up they add (loud); where they're opposite they cancel (quiet). The swell from loud to quiet to loud is one <b>beat</b>. (Real tones cycle hundreds of times per beat; this is slowed down.)</figcaption></figure>`;
  }
  function partialFig() {
    const W = 640, Hh = 300, base = 270, top = 20, Y = f => base - (base - top) * f / 1900, xa = 210, xb = 430;
    let g = `<text x="${xa}" y="${Hh - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">200 Hz tone</text><text x="${xb}" y="${Hh - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">302 Hz tone</text>`;
    for (let h = 1; h <= 9; h++) { const f = 200 * h, y = Y(f); g += `<line x1="${xa - 40}" x2="${xa + 40}" y1="${y}" y2="${y}" stroke="currentColor" stroke-width="2"/><text x="${xa - 46}" y="${y + 4}" text-anchor="end" font-size="11" fill="currentColor">${f}</text>`; }
    for (let h = 1; h <= 6; h++) { const f = 302 * h, y = Y(f); g += `<line x1="${xb - 40}" x2="${xb + 40}" y1="${y}" y2="${y}" stroke="currentColor" stroke-width="2"/><text x="${xb + 46}" y="${y + 4}" font-size="11" fill="currentColor">${f}</text>`; }
    [[600, 604], [1200, 1208], [1800, 1812]].forEach(([p, q]) => { g += `<line x1="${xa + 44}" x2="${xb - 44}" y1="${Y(p)}" y2="${Y(q)}" stroke="var(--fi-red, #E8573F)" stroke-width="2.5"/><text x="${(xa + xb) / 2}" y="${Y(p) - 7}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fi-red-dk, #b33a26)">${q - p} beats/sec</text>`; });
    return `<figure class="lfig"><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Partials of a 200 Hz tone (200, 400, 600 and up to 1800) beside partials of a 302 Hz tone (302, 604, 906, 1208, 1510, 1812). Three pairs nearly coincide and beat: 600 and 604 at 4 per second, 1200 and 1208 at 8, 1800 and 1812 at 12." style="width:100%;max-width:${W}px">${g}</svg><figcaption>A 5th tuned slightly wide (200 and 302 Hz instead of 300): the fundamentals are far apart, but the partials that should coincide are a few hertz apart and <b>beat</b>. Tune the upper note to exactly 300 Hz and all three pairs line up: the beats stop.</figcaption></figure>`;
  }
  // ---------- overtones: waves → notes ----------
  // [partial, written note, staff ("t"/"b"), staff step (0 = bottom line), accidental, label]
  const OVT = [[1, "C2", "b", -4], [2, "C3", "b", 3], [3, "G3", "b", 7], [4, "C4", "t", -2], [5, "E4", "t", 0], [6, "G4", "t", 2], [7, "B4", "t", 4, -1], [8, "C5", "t", 5], [9, "D5", "t", 6], [10, "E5", "t", 7]];
  function overtoneFig(H) {
    const L = 78, cw = 62, W = L + cw * OVT.length + 8, sp = 10, tT = 168, bT = 248, f0 = 65.41, cx = i => L + i * cw + cw / 2;
    const ty = st => tT + 4 * sp - st * sp / 2, by = st => bT + 4 * sp - st * sp / 2;
    let g = `<text x="8" y="22" font-size="11" font-weight="700" fill="currentColor">partial</text><text x="8" y="66" font-size="11" fill="currentColor">wave</text><text x="8" y="112" font-size="11" fill="currentColor">frequency</text>`;
    for (let i = 0; i < 5; i++) g += `<line x1="${L - 56}" x2="${W - 6}" y1="${tT + i * sp}" y2="${tT + i * sp}" stroke="currentColor"/><line x1="${L - 56}" x2="${W - 6}" y1="${bT + i * sp}" y2="${bT + i * sp}" stroke="currentColor"/>`;
    g += `<line x1="${L - 56}" x2="${L - 56}" y1="${tT}" y2="${bT + 4 * sp}" stroke="currentColor" stroke-width="1.5"/><line x1="${W - 6}" x2="${W - 6}" y1="${tT}" y2="${bT + 4 * sp}" stroke="currentColor" stroke-width="2.5"/>`;
    g += `<text x="${L - 52}" y="${tT + 3 * sp + 1.1 * sp}" font-family="'Noto Music', serif" font-size="${sp * 2.95 * 1.4}" fill="currentColor">&#x1D11E;</text><text x="${L - 52}" y="${bT + sp + 3.08 * sp}" font-family="'Noto Music', serif" font-size="${sp * 3.3 * 1.4}" fill="currentColor">&#x1D122;</text>`;
    OVT.forEach(([n, nm, st, step, acc], i) => {
      const x = cx(i), f = f0 * n, y = st === "t" ? ty(step) : by(step), top = st === "t" ? tT : bT, bot = top + 4 * sp;
      // n cycles of a sine in the same time window: twice the frequency, twice the cycles
      let d = ""; for (let k = 0; k <= 60; k++) { const u = k / 60; d += (k ? "L" : "M") + (x - 26 + 52 * u).toFixed(1) + " " + (62 - 16 * Math.sin(2 * Math.PI * n * u)).toFixed(1); }
      g += `<g data-px="tone" data-f="${f.toFixed(2)}" data-d="1.4" data-a=".22" role="button" tabindex="0" aria-label="Play partial ${n}: ${nm[0]}${acc ? " flat" : ""} ${nm.slice(1)}, ${Math.round(f)} hertz" style="cursor:pointer"><rect x="${x - cw / 2 + 2}" y="6" width="${cw - 4}" height="${bot + 30}" rx="8" fill="transparent" class="ovhit"/>
        <text x="${x}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${n}</text>
        <path d="${d}" fill="none" stroke="var(--fi-red, #E8573F)" stroke-width="1.6"/>
        <text x="${x}" y="100" text-anchor="middle" font-size="10" fill="currentColor">×${n}</text><text x="${x}" y="113" text-anchor="middle" font-size="10" fill="currentColor">${Math.round(f)} Hz</text>
        <line x1="${x}" x2="${x}" y1="120" y2="${Math.min(y, top) - 8}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="2 3"/>`;
      for (let l = -2; l >= step; l -= 2) g += `<line x1="${x - 12}" x2="${x + 12}" y1="${st === "t" ? ty(l) : by(l)}" y2="${st === "t" ? ty(l) : by(l)}" stroke="currentColor" stroke-width="1.2"/>`;
      if (acc) { const P = H.ACCP[acc]; g += `<path d="${P.d}" transform="translate(${x - 9 - 6 - P.w * sp} ${y}) scale(${sp})" fill="currentColor"/>`; }
      g += `<ellipse cx="${x}" cy="${y}" rx="${sp * .72}" ry="${sp * .5}" transform="rotate(-20 ${x} ${y})" fill="none" stroke="currentColor" stroke-width="${sp * .26}"/>`;
      const ly = bT + 4 * sp + 44;
      g += acc ? `<text x="${x - 2}" y="${ly}" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">${nm[0]}</text><path d="${H.ACCP[acc].d}" transform="translate(${x - 1} ${ly - 4}) scale(5.5)" fill="currentColor"/><text x="${x + 5}" y="${ly}" font-size="11" font-weight="700" fill="currentColor">${nm.slice(1)}*</text></g>` : `<text x="${x}" y="${ly}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${nm}</text></g>`;
    });
    return `<figure class="lfig ovfig"><svg viewBox="0 0 ${W} ${bT + 4 * sp + 56}" role="group" aria-label="The harmonic series on C2, partials 1 to 10: for each, a wave with that many cycles, its frequency, and its note on the grand staff. Partial 1: C2, 65 Hz; 2: C3, 131 Hz; 3: G3, 196 Hz; 4: C4 (middle C), 262 Hz; 5: E4, 327 Hz; 6: G4, 392 Hz; 7: B flat 4, 458 Hz (flatter than a piano's B flat); 8: C5, 523 Hz; 9: D5, 589 Hz; 10: E5, 654 Hz. Select a partial to hear it." style="width:100%;max-width:${W}px">${g}</svg><figcaption>Each partial vibrates 2, 3, 4… times as fast as the fundamental: in the same moment of time, partial 2's wave fits 2 cycles, partial 3's fits 3, and so on. Each wave's frequency lands on a note: the gaps shrink from an octave to a 5th, a 4th, a 3rd… Select a column to hear that partial. *Partial 7 is about a third of a semitone flatter than a piano's B♭.</figcaption></figure>`;
  }
  if (!window.__ovKeys) { window.__ovKeys = true; document.addEventListener("keydown", e => { const g = e.target.closest && e.target.closest("g[data-px]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); g.dispatchEvent(new MouseEvent("click", { bubbles: true })); } }); }

  // ---------- critical bandwidth: find where two tones split ----------
  const CBR = { low: ["Low (A2, 110 Hz)", 110], mid: ["Middle (A3, 220 Hz)", 220], up: ["Upper (A4, 440 Hz)", 440], high: ["High (A6, 1760 Hz)", 1760] };
  const CB = { reg: "up", c: 0, oscs: null, g: null, marks: {}, raf: 0 };
  const cbHz = f => 25 + 75 * Math.pow(1 + 1.4 * Math.pow(f / 1000, 2), .69);   // Zwicker's critical bandwidth
  const bark = f => 13 * Math.atan(.00076 * f) + 3.5 * Math.atan(Math.pow(f / 7500, 2));
  const cbF1 = () => CBR[CB.reg][1], cbF2 = () => cbF1() * Math.pow(2, CB.c / 1200);
  const cbCents = f => 1200 * Math.log2((f + cbHz(f)) / f);
  const IVN = ["unison", "minor 2nd", "major 2nd", "minor 3rd", "major 3rd", "perfect 4th", "tritone", "perfect 5th", "minor 6th", "major 6th", "minor 7th", "major 7th", "octave"];
  const art = w => (/^[aeiou]/.test(w) ? "an " : "a ") + w;
  const ivName = c => { const k = Math.round(c / 100), off = c - k * 100; return Math.abs(off) < 12 ? art(IVN[k]) : `between ${art(IVN[Math.floor(c / 100)])} and ${art(IVN[Math.ceil(c / 100)])}`; };
  function cbSVG() {
    const W = 560, Hh = 170, f1 = cbF1(), z1 = bark(f1), z0 = z1 - 1.5, z9 = z1 + 4.5, X = z => 20 + (W - 40) * (z - z0) / (z9 - z0), base = 118, top = 26;
    const bump = zc => z => Math.exp(-Math.pow((z - zc) / .42, 2) / 2), b1 = bump(z1), b2 = bump(bark(cbF2()));
    let p1 = "", p2 = "", ov = ""; for (let k = 0; k <= 200; k++) { const z = z0 + (z9 - z0) * k / 200, x = X(z); p1 += (k ? "L" : "M") + x.toFixed(1) + " " + (base - (base - top) * b1(z)).toFixed(1); p2 += (k ? "L" : "M") + x.toFixed(1) + " " + (base - (base - top) * b2(z)).toFixed(1); ov += (k ? "L" : "M") + x.toFixed(1) + " " + (base - (base - top) * Math.min(b1(z), b2(z))).toFixed(1); }
    let g = `<path d="${ov}L${X(z9)} ${base}L${X(z0)} ${base}Z" fill="var(--fi-red, #E8573F)" fill-opacity=".45"/><path d="${p1}" fill="none" stroke="currentColor" stroke-width="2"/><path d="${p2}" fill="none" stroke="var(--fi-red-dk, #b33a26)" stroke-width="2"/>
      <line x1="20" x2="${W - 20}" y1="${base}" y2="${base}" stroke="currentColor"/><text x="20" y="${base + 46}" font-size="11" fill="currentColor">low ← where each tone excites the inner ear (spaced in critical bands) → high</text>
      <text x="20" y="16" font-size="12" font-weight="700" fill="currentColor">Shaded = overlap: the two tones share part of the inner ear</text>`;
    const m = CB.marks[CB.reg];
    if (m != null) { const xc = X(bark(f1 + cbHz(f1))), xm = X(bark(f1 * Math.pow(2, m / 1200))); g += `<line x1="${xc}" x2="${xc}" y1="${top - 4}" y2="${base}" stroke="var(--fi-green-dk, #2d6a1f)" stroke-width="2" stroke-dasharray="5 3"/><text x="${xc + 4}" y="${top + 8}" font-size="11" font-weight="700" fill="var(--fi-green-dk, #2d6a1f)">1 critical band</text><path d="M${xm} ${base + 2} l-6 10 h12z" fill="#1a5fb4"/><text x="${xm}" y="${base + 26}" text-anchor="middle" font-size="11" font-weight="700" fill="#1a5fb4">your mark</text>`; }
    return `<svg viewBox="0 0 ${W} ${Hh}" aria-hidden="true" style="width:100%;max-width:${W}px">${g}</svg>`;
  }
  function cbTable() {
    const rows = Object.entries(CBR).map(([k, [n, f]]) => { const m = CB.marks[k], c = cbCents(f); return `<tr><td>${n}</td><td>${m == null ? "–" : `${Math.round(m)} cents (${ivName(m)}), ${Math.round(f * Math.pow(2, m / 1200) - f)} Hz apart`}</td><td>${Math.round(c)} cents (${ivName(c)}), ${Math.round(cbHz(f))} Hz</td></tr>`; }).join("");
    return `<div class="ltable-wrap" tabindex="0" role="region" aria-label="Your marks"><table class="ltable"><caption>Your marks vs. the critical bandwidth</caption><thead><tr><th scope="col">Register (lower tone)</th><th scope="col">Where you heard them split</th><th scope="col">Critical bandwidth</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  const cbDesc = () => `upper tone ${Math.round(CB.c)} cents above the lower (${ivName(CB.c)}), ${Math.round(cbF2() - cbF1())} Hz apart`;
  function cbToy() {
    return `<div class="toy" id="cbToy">
      <div class="toy-row" role="group" aria-label="Register">${Object.entries(CBR).map(([k, [n]]) => `<button class="play" data-cbreg="${k}" aria-pressed="${CB.reg === k}">${n}</button>`).join("")}</div>
      <div id="cbVis">${cbSVG()}</div>
      <label class="toy-row" for="cbX" style="font-weight:700;gap:10px">Distance<input type="range" id="cbX" min="0" max="1200" step="1" value="${CB.c}" style="flex:1;min-width:160px" aria-valuetext="${cbDesc()}"></label>
      <p class="msinfo" id="cbNow" style="margin:0">${cbDesc()[0].toUpperCase() + cbDesc().slice(1)}</p>
      <div class="toy-row"><button class="play" id="cbPlay" aria-pressed="false"><span aria-hidden="true">▶ </span>Play both tones</button><button class="play" data-cbnudge="-5">◀ closer</button><button class="play" data-cbnudge="5">farther ▶</button><button class="play primary" id="cbMark">They split here</button></div>
      <p class="msinfo" id="cbInfo" aria-live="polite">Press Play and start with the slider at the left (one tone). Move it right slowly: beats, then roughness, then two clear tones. Mark the point where you first hear two separate, smooth pitches.</p>
      <div id="cbTab">${cbTable()}</div></div>`;
  }
  function cbStop() { if (!CB.oscs) return; const t = AC.currentTime; CB.g.gain.cancelScheduledValues(t); CB.g.gain.setTargetAtTime(0, t, .05); CB.oscs.forEach(o => o.stop(t + .4)); CB.oscs = null; const b = document.getElementById("cbPlay"); if (b) { b.setAttribute("aria-pressed", "false"); b.innerHTML = '<span aria-hidden="true">▶ </span>Play both tones'; } }
  function cbStart() {
    if (!ac()) return; fresh(); const t = AC.currentTime + .03, g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(CB.reg === "high" ? .11 : .16, t + .1); g.connect(bus);
    CB.g = g; CB.oscs = [cbF1(), cbF2()].map((f, i) => { const o = AC.createOscillator(); o.frequency.value = f; o._w = i; o.connect(g); o.start(t); return o; });
    const b = document.getElementById("cbPlay"); b.setAttribute("aria-pressed", "true"); b.innerHTML = '<span aria-hidden="true">■ </span>Stop';
  }
  function cbUpdate() {
    const x = document.getElementById("cbX"); if (x) { x.value = CB.c; x.setAttribute("aria-valuetext", cbDesc()); }
    const n = document.getElementById("cbNow"); if (n) n.textContent = cbDesc()[0].toUpperCase() + cbDesc().slice(1);
    const v = document.getElementById("cbVis"); if (v) v.innerHTML = cbSVG();
    if (CB.oscs) CB.oscs.forEach(o => o.frequency.setTargetAtTime(o._w ? cbF2() : cbF1(), AC.currentTime, .02));
  }
  if (!window.__cbWired) { window.__cbWired = true;
    document.addEventListener("input", e => { if (e.target.id === "cbX") { CB.c = +e.target.value; cbUpdate(); } });
    document.addEventListener("click", e => {
      if (e.target.closest("#cbPlay")) { CB.oscs ? cbStop() : cbStart(); return; }
      const nd = e.target.closest("[data-cbnudge]"); if (nd) { CB.c = Math.max(0, Math.min(1200, CB.c + +nd.dataset.cbnudge)); cbUpdate(); return; }
      const rg = e.target.closest("[data-cbreg]"); if (rg) { CB.reg = rg.dataset.cbreg; CB.c = 0; document.querySelectorAll("[data-cbreg]").forEach(b => b.setAttribute("aria-pressed", b === rg)); if (CB.oscs) { cbStop(); cbStart(); } cbUpdate(); document.getElementById("cbInfo").textContent = `${CBR[CB.reg][0]}: start at the left and move right until the tones split.`; return; }
      if (e.target.closest("#cbMark")) { if (CB.c < 5) { document.getElementById("cbInfo").textContent = "Move the slider first: at the far left the two tones are the same pitch."; return; }
        CB.marks[CB.reg] = CB.c; const f = cbF1(), c = cbCents(f), d = CB.c - c;
        document.getElementById("cbInfo").innerHTML = `<b>Marked: ${Math.round(CB.c)} cents (${ivName(CB.c)}).</b> The critical bandwidth here is about ${Math.round(cbHz(f))} Hz, or ${Math.round(c)} cents (${ivName(c)}). ${Math.abs(d) < c * .25 ? "Very close: you split them right around one critical band." : d < 0 ? "You heard them split a little before one full critical band, which is common: roughness fades gradually." : "You marked a bit beyond one critical band: the last of the roughness can linger."} Now try another register and compare.`;
        document.getElementById("cbTab").innerHTML = cbTable(); cbUpdate(); return; }
      if (e.target.closest("[data-px]")) cbStop(); });
    setInterval(() => { if (CB.oscs && !document.getElementById("cbToy")) cbStop(); }, 300);
  }

  // ---------- a mini synthesizer ----------
  const SY = { wave: "sawtooth", det: 7, osc2: true, cut: 1800, q: 4, env: 40, a: .01, d: .3, s: .6, r: .4, lfoR: 5, lfoD: 0, dly: 0, vol: .7, oct: 0, voices: {}, out: null, an: null, raf: 0, last: null };
  const SYP = {
    "Pure sine": { wave: "sine", osc2: false, det: 0, cut: 8000, q: .7, env: 0, a: .02, d: .2, s: 1, r: .3, lfoD: 0 },
    "Brass": { wave: "sawtooth", osc2: true, det: 6, cut: 700, q: 2, env: 70, a: .06, d: .25, s: .75, r: .25, lfoD: 8, lfoR: 5.5 },
    "Pluck": { wave: "sawtooth", osc2: false, det: 0, cut: 400, q: 6, env: 90, a: .002, d: .35, s: 0, r: .3, lfoD: 0 },
    "Soft pad": { wave: "triangle", osc2: true, det: 14, cut: 1200, q: 1, env: 15, a: .8, d: 1, s: .8, r: 1.5, lfoD: 4, lfoR: 4 },
    "Hollow (clarinet-ish)": { wave: "square", osc2: false, det: 0, cut: 1600, q: 1, env: 20, a: .04, d: .2, s: .85, r: .2, lfoD: 6, lfoR: 5 },
    "Wah bass": { wave: "sawtooth", osc2: true, det: 4, cut: 250, q: 14, env: 85, a: .005, d: .5, s: .3, r: .2, lfoD: 0 },
  };
  const SYK = [["sy", "Waveform"], ["det", "Oscillator 2 detune", 0, 50, 1, " cents"], ["cut", "Filter cutoff", 80, 8000, 1, " Hz"], ["q", "Filter resonance", .5, 20, .1, ""], ["env", "Envelope → filter", 0, 100, 1, "%"], ["a", "Attack", .002, 2, .001, " s"], ["d", "Decay", .02, 2, .01, " s"], ["s", "Sustain", 0, 1, .01, ""], ["r", "Release", .02, 3, .01, " s"], ["lfoD", "Vibrato depth", 0, 50, 1, " cents"], ["lfoR", "Vibrato speed", .5, 10, .1, " Hz"], ["dly", "Echo (delay)", 0, 100, 1, "%"], ["vol", "Volume", 0, 1, .01, ""]];
  const NN = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], NS = ["C", "C sharp", "D", "D sharp", "E", "F", "F sharp", "G", "G sharp", "A", "A sharp", "B"];
  const KEYMAP = "awsedftgyhujkolp;'";   // computer keys → semitones from the bottom C
  const syHz = m => 440 * Math.pow(2, (m - 69) / 12);
  function syOut() {
    if (SY.out) return SY.out;
    const o = AC.createGain(), comp = AC.createDynamicsCompressor(); o.gain.value = SY.vol * .5; comp.threshold.value = -12; comp.ratio.value = 4;
    SY.an = AC.createAnalyser(); SY.an.fftSize = 2048; o.connect(comp); comp.connect(SY.an); SY.an.connect(AC.destination); SY.out = o;
    const dl = AC.createDelay(2), fb = AC.createGain(), lp = AC.createBiquadFilter(); SY.dw = AC.createGain(); dl.delayTime.value = .33; fb.gain.value = .4; lp.type = "lowpass"; lp.frequency.value = 4000; SY.dw.gain.value = SY.dly / 100 * .7;
    o.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(SY.dw); SY.dw.connect(comp); return o;
  }
  function syOn(m, vel = 1) {
    if (!ac() || SY.voices[m]) return; const t = AC.currentTime + .005, f = syHz(m), out = syOut(), pk = .35 * vel;
    const lp = AC.createBiquadFilter(), g = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain();
    lp.type = "lowpass"; lp.Q.value = SY.q;
    const peak = Math.min(16000, SY.cut * Math.pow(2, SY.env / 100 * 5));
    lp.frequency.setValueAtTime(SY.env ? peak : SY.cut, t); lp.frequency.setTargetAtTime(SY.cut, t + SY.a, Math.max(.01, SY.d / 3));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + SY.a); g.gain.setTargetAtTime(pk * SY.s, t + SY.a, Math.max(.01, SY.d / 3));
    lfo.frequency.value = SY.lfoR; lg.gain.value = SY.lfoD; lfo.connect(lg); lfo.start(t);
    const oscs = (SY.osc2 ? [0, 1] : [0]).map(i => { const o = AC.createOscillator(); o.type = SY.wave; o.frequency.value = f; o.detune.value = i ? SY.det : 0; lg.connect(o.detune); o.connect(lp); o.start(t); return o; });
    lp.connect(g); g.connect(out);
    SY.voices[m] = { g, oscs, lfo, lp }; SY.last = m; syShow(m);
    const k = document.querySelector(`[data-sykey="${m}"]`); if (k) k.classList.add("on");
    if (!SY.raf) SY.raf = requestAnimationFrame(syScope);
  }
  function syOff(m) {
    const v = SY.voices[m]; if (!v) return; delete SY.voices[m]; const t = AC.currentTime;
    v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value, t); v.g.gain.setTargetAtTime(0, t, Math.max(.005, SY.r / 4));
    const end = t + SY.r * 1.5 + .05; v.oscs.forEach(o => o.stop(end)); v.lfo.stop(end);
    const k = document.querySelector(`[data-sykey="${m}"]`); if (k) k.classList.remove("on");
  }
  const syAllOff = () => Object.keys(SY.voices).forEach(m => syOff(+m));
  function syShow(m) { const el = document.getElementById("syNote"); if (el) el.innerHTML = `<b>${NN[m % 12]}${Math.floor(m / 12) - 1}</b>MIDI ${m}<br>${syHz(m).toFixed(1)} Hz`; }
  function syScope() {
    const cv = document.getElementById("syScope"); if (!cv || !SY.an) { SY.raf = 0; return; }
    const c = cv.getContext("2d"), W = cv.width, Hh = cv.height, d = new Float32Array(SY.an.fftSize); SY.an.getFloatTimeDomainData(d);
    let st = 0; for (let i = 1; i < d.length / 2; i++) if (d[i - 1] < 0 && d[i] >= 0) { st = i; break; }   // trigger on a rising zero crossing so the wave stands still
    c.clearRect(0, 0, W, Hh); c.strokeStyle = "rgba(157,245,157,.18)"; c.beginPath(); c.moveTo(0, Hh / 2); c.lineTo(W, Hh / 2); c.stroke();
    let pk = .05; for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i])); SY.pk = Math.max(pk, (SY.pk || .05) * .97);   // auto-scale, easing back down slowly
    c.strokeStyle = "#9df59d"; c.lineWidth = 2; c.beginPath(); const n = 900; for (let i = 0; i < n; i++) { const x = i / n * W, y = Hh / 2 - (d[st + i] || 0) / SY.pk * Hh * .42; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    SY.raf = requestAnimationFrame(syScope);
  }
  const syFmt = (k, v) => { const sp = SYK.find(x => x[0] === k); return (k === "cut" ? Math.round(v) : +(+v).toFixed(sp[4] < .01 ? 3 : sp[4] < 1 ? 2 : 0)) + sp[5]; };
  const SYG = [["Oscillators", ["sy", "det"]], ["Filter", ["cut", "q", "env"]], ["Envelope", ["a", "d", "s", "r"]], ["Vibrato, echo, level", ["lfoD", "lfoR", "dly", "vol"]]];
  const SYSHORT = { det: "Detune", cut: "Cutoff", q: "Resonance", env: "Env → filter", a: "Attack", d: "Decay", s: "Sustain", r: "Release", lfoD: "Depth", lfoR: "Speed", dly: "Echo", vol: "Volume" };
  function syKnobs() {
    return SYG.map(([h, ks]) => `<div class="sysec" role="group" aria-label="${h}"><h4>${h}</h4>${ks.map(k => { const sp = SYK.find(x => x[0] === k), [, l, mn, mx, st] = sp;
      return k === "sy" ? `<label class="syrow">Wave<select id="syWave">${["sine", "triangle", "square", "sawtooth"].map(w => `<option value="${w}"${SY.wave === w ? " selected" : ""}>${w}</option>`).join("")}</select><span></span></label><label class="syck"><input type="checkbox" id="syOsc2"${SY.osc2 ? " checked" : ""}> Oscillator 2 (detuned copy)</label>`
        : `<label class="syrow"><span title="${l}">${SYSHORT[k]}</span><input type="range" data-syk="${k}" min="${mn}" max="${mx}" step="${st}" value="${SY[k]}" aria-label="${l}"><output data-syo="${k}">${syFmt(k, SY[k])}</output></label>`; }).join("")}</div>`).join("");
  }
  function syKeys() {
    const base = 48 + 12 * SY.oct; let w = "", b = "", wi = 0;
    for (let i = 0; i <= 24; i++) { const m = base + i, pc = m % 12, blk = [1, 3, 6, 8, 10].includes(pc), kc = KEYMAP[i] ? ` (key ${KEYMAP[i].toUpperCase()})` : "";
      const btn = `<button type="button" class="sykey ${blk ? "blk" : "wht"}" data-sykey="${m}" aria-label="${NS[pc]} ${Math.floor(m / 12) - 1}${kc}" ${blk ? `style="left:calc(${wi} * (100% / 15) - (100% / 15) * .3)"` : ""}>${!blk && pc === 0 ? `<span>C${Math.floor(m / 12) - 1}</span>` : ""}</button>`;
      if (blk) b += btn; else { w += btn; wi++; } }
    return `<div class="sykb" role="group" aria-label="Keyboard: press keys to play">${w}${b}</div>`;
  }
  function synthToy() {
    return `<div class="toy sydaw" id="syToy">
      <div class="sybar" role="group" aria-label="Presets"><span class="sylbl">Presets</span>${Object.keys(SYP).map(n => `<button type="button" class="syb" data-sypre="${n}">${n}</button>`).join("")}</div>
      <div class="sytop"><canvas id="syScope" width="560" height="96" aria-hidden="true"></canvas><p class="sylcd" id="syNote" aria-live="polite">Play a key: its note, MIDI number and frequency show here.</p></div>
      <div class="sygrid" id="syKnobs">${syKnobs()}</div>
      <div class="sybar"><button type="button" class="syb" data-syoct="-1" aria-label="Octave down">◀ Oct</button><span id="syOctL" class="sylbl" style="min-width:5.5em;text-align:center">C${3 + SY.oct}–C${5 + SY.oct}</span><button type="button" class="syb" data-syoct="1" aria-label="Octave up">Oct ▶</button><span class="sysep" aria-hidden="true"></span><button type="button" class="syb" id="syMidi" aria-pressed="false">MIDI keyboard</button><span class="synote" id="syMidiS" aria-live="polite">Plug in a USB or Bluetooth MIDI keyboard, then press this (Chrome, Edge, Firefox or Opera).</span></div>
      <div id="syKb">${syKeys()}</div>
      <p class="synote">Click or touch the keys (hold for a long note), or select a key and type on your computer keyboard: A W S E D F T G Y H U J K… play the white and black keys from C. The same synth is in the <a href="multitrack-studio.html">Multitrack Studio</a>: choose “Mini synth” on a synth track.</p></div>`;
  }
  if (!window.__syWired) { window.__syWired = true;
    const down = new Set();
    document.addEventListener("pointerdown", e => { const k = e.target.closest("[data-sykey]"); if (!k) return; e.preventDefault(); k.setPointerCapture && k.releasePointerCapture && k.releasePointerCapture(e.pointerId); syOn(+k.dataset.sykey); down.add(+k.dataset.sykey); });
    document.addEventListener("pointerover", e => { const k = e.target.closest("[data-sykey]"); if (k && e.buttons) { syOn(+k.dataset.sykey); down.add(+k.dataset.sykey); } });
    document.addEventListener("pointerout", e => { const k = e.target.closest("[data-sykey]"); if (k && down.has(+k.dataset.sykey)) { syOff(+k.dataset.sykey); down.delete(+k.dataset.sykey); } });
    const upAll = () => { down.forEach(m => syOff(m)); down.clear(); };
    document.addEventListener("pointerup", upAll); document.addEventListener("pointercancel", upAll);
    document.addEventListener("keydown", e => {
      const toy = document.getElementById("syToy"); if (!toy || !toy.contains(document.activeElement) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.activeElement.matches("select")) return;
      const kb = document.activeElement.closest("[data-sykey]");
      if (kb && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (!e.repeat) { const m = +kb.dataset.sykey; syOn(m); setTimeout(() => syOff(m), 450); } return; }
      const i = KEYMAP.indexOf(e.key.toLowerCase()); if (i < 0) return;
      e.preventDefault(); if (e.repeat) return; syOn(48 + 12 * SY.oct + i); });
    document.addEventListener("keyup", e => { const i = KEYMAP.indexOf(e.key.toLowerCase()); if (i >= 0) syOff(48 + 12 * SY.oct + i); });
    document.addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.syk; if (!k) return; SY[k] = +e.target.value; const o = document.querySelector(`[data-syo="${k}"]`); if (o) o.textContent = syFmt(k, SY[k]); if (k === "vol" && SY.out) SY.out.gain.setTargetAtTime(SY.vol * .5, AC.currentTime, .02); if (k === "dly" && SY.dw) SY.dw.gain.setTargetAtTime(SY.dly / 100 * .7, AC.currentTime, .02);
      if (k === "cut" || k === "q") Object.values(SY.voices).forEach(v => { if (k === "q") v.lp.Q.setTargetAtTime(SY.q, AC.currentTime, .02); else { v.lp.frequency.cancelScheduledValues(AC.currentTime); v.lp.frequency.setTargetAtTime(SY.cut, AC.currentTime, .02); } }); });
    document.addEventListener("change", e => { if (e.target.id === "syWave") SY.wave = e.target.value; if (e.target.id === "syOsc2") SY.osc2 = e.target.checked; });
    document.addEventListener("click", e => {
      const pr = e.target.closest("[data-sypre]"); if (pr) { Object.assign(SY, SYP[pr.dataset.sypre]); document.getElementById("syKnobs").innerHTML = syKnobs(); const m = SY.last || 60; if (ac()) { syOn(m); setTimeout(() => syOff(m), 700); } return; }
      const oc = e.target.closest("[data-syoct]"); if (oc) { syAllOff(); SY.oct = Math.max(-2, Math.min(2, SY.oct + +oc.dataset.syoct)); document.getElementById("syKb").innerHTML = syKeys(); document.getElementById("syOctL").textContent = `C${3 + SY.oct}–C${5 + SY.oct}`; } });
    setInterval(() => { if (!document.getElementById("syToy") && Object.keys(SY.voices).length) syAllOff(); }, 400);
    // external MIDI keyboard (Web MIDI): note on/off with velocity, sustain pedal (CC 64); plays only while the synth is on screen
    const MI = { acc: null, held: new Set(), ped: false, pedHeld: new Set() };
    const miStatus = () => { const s = document.getElementById("syMidiS"), b = document.getElementById("syMidi"); if (!s || !MI.acc) return; const ins = [...MI.acc.inputs.values()].filter(i => i.state !== "disconnected");
      s.textContent = ins.length ? `Listening to ${ins.map(i => i.name || "MIDI input").join(", ")}. Play any key.` : "No MIDI keyboard found yet: plug one in (it's picked up automatically)."; if (b) b.setAttribute("aria-pressed", String(!!ins.length)); };
    const miMsg = e => {
      if (!document.getElementById("syToy")) return; const [st, d1, d2] = e.data, cmd = st & 0xf0;
      if (cmd === 0x90 && d2 > 0) { MI.pedHeld.delete(d1); if (SY.voices[d1]) syOff(d1); syOn(d1, .25 + .75 * d2 / 127); MI.held.add(d1); }
      else if (cmd === 0x80 || (cmd === 0x90 && d2 === 0)) { MI.held.delete(d1); if (MI.ped) MI.pedHeld.add(d1); else syOff(d1); }
      else if (cmd === 0xb0 && d1 === 64) { MI.ped = d2 >= 64; if (!MI.ped) { MI.pedHeld.forEach(m => { if (!MI.held.has(m)) syOff(m); }); MI.pedHeld.clear(); } }
      else if (cmd === 0xb0 && (d1 === 123 || d1 === 120)) syAllOff();
    };
    const miWire = () => { MI.acc.inputs.forEach(i => { i.onmidimessage = ev => { if ((ev.data[0] & 0xf0) === 0x90 && ev.data[2] > 0 && (document.hidden || !document.hasFocus())) return; miMsg(ev); }; }); miStatus(); };   // only the tab in use plays
    document.addEventListener("click", e => {
      if (!e.target.closest("#syMidi")) return; const s = document.getElementById("syMidiS");
      if (!navigator.requestMIDIAccess) { s.textContent = "This browser can't use MIDI keyboards (Safari can't). Try Chrome, Edge, Firefox or Opera."; return; }
      if (MI.acc) { miWire(); return; }
      ac(); s.textContent = "Asking the browser for MIDI access…";
      navigator.requestMIDIAccess().then(acc => { MI.acc = acc; acc.onstatechange = miWire; miWire(); }, () => { s.textContent = "MIDI access was blocked. Allow MIDI for this site in the browser's settings, then try again."; });
    });
  }

  // ---------- tuning game: remove the beats ----------
  const TI = { uni: ["Unison", 1, 1], oct: ["Octave", 2, 1], p5: ["Perfect 5th", 3, 2], m3: ["Major 3rd", 5, 4] };   // [name, p, q]: upper ≈ lower × p/q; partial q of the upper meets partial p of the lower
  const TU = { iv: "p5", f1: 220, v: 50, c0: 50, span: 70, on: false, oscs: null, g: null, done: false, raf: 0, ph: 0, last: 0 };
  const tuF2 = () => { const [, p, q] = TI[TU.iv]; return TU.f1 * p / q * Math.pow(2, (TU.v - TU.c0) / 100 * TU.span / 1200); };
  const tuCents = () => (TU.v - TU.c0) / 100 * TU.span;
  const tuBeats = () => { const [, p, q] = TI[TU.iv]; return Math.abs(q * tuF2() - p * TU.f1); };
  const tuWord = b => b < .25 ? "no beats you can hear: in tune!" : b < 1 ? "very slow beats: almost there" : b < 3 ? "slow beats: close" : b < 8 ? "beating clearly: getting closer" : "fast beats or roughness: far off";
  function tuNew() { TU.c0 = 18 + Math.random() * 64; TU.v = Math.random() < .5 ? Math.max(0, TU.c0 - 25 - Math.random() * 15) : Math.min(100, TU.c0 + 25 + Math.random() * 15); if (Math.abs(TU.v - TU.c0) < 20) TU.v = TU.c0 > 50 ? 0 : 100; TU.done = false; }
  tuNew();
  function tuToy() {
    return `<div class="toy" id="tuToy">
      <div class="toy-row" role="group" aria-label="Interval to tune">${Object.entries(TI).map(([k, [n]]) => `<button class="play" data-tuiv="${k}" aria-pressed="${TU.iv === k}">${n}</button>`).join("")}</div>
      <canvas id="tuCan" width="560" height="120" aria-hidden="true" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;background:var(--fi-paper, #fbf6ec);border-radius:10px"></canvas>
      <div class="tumeter" aria-hidden="true"><span>far</span><div class="tubar"><i id="tuFill"></i></div><span>in tune</span></div>
      <label class="toy-row" for="tuX" style="font-weight:700;gap:10px">Upper note<input type="range" id="tuX" min="0" max="100" step=".1" value="${TU.v}" style="flex:1;min-width:160px" aria-valuetext="${tuWord(tuBeats())}"></label>
      <div class="toy-row"><button class="play" id="tuPlay" aria-pressed="false"><span aria-hidden="true">▶ </span>Play both notes</button><button class="play" data-tunudge="-1" aria-label="Lower the upper note a little">◀ lower</button><button class="play" data-tunudge="1" aria-label="Raise the upper note a little">higher ▶</button><button class="play" id="tuNew">New puzzle</button><span class="msinfo" id="tuInfo" aria-live="polite">Press Play, then move the slider until the beats disappear.</span></div>
      <p class="small" style="margin:0">The lower note stays at 220 Hz. Each note has overtones, so even the 5th and 3rd beat when they're slightly off: listen for a wobble in the sound and make it slow down until it stops. The wave above shows the loudness swelling and fading at the beat rate; the bar fills as you get closer. For fine tuning, use the ◀ lower and higher ▶ buttons or the arrow keys.</p></div>`;
  }
  function tuDraw(now) {
    const cv = document.getElementById("tuCan"); if (!cv) { cancelAnimationFrame(TU.raf); TU.raf = 0; return; }
    const c = cv.getContext("2d"), W = cv.width, Hh = cv.height, b = tuBeats(), dt = TU.last ? (now - TU.last) / 1000 : 0; TU.last = now;
    if (TU.on) TU.ph += dt * Math.min(b, 30);
    const err = Math.abs(tuCents()), close = Math.max(0, 1 - err / 30), col = `hsl(${Math.round(8 + close * 112)} 70% ${40 - close * 8}%)`;
    c.clearRect(0, 0, W, Hh); c.lineWidth = 2;
    // envelope: |cos| at the beat rate over a 2-second window (fast beats drawn as a dense blur)
    c.beginPath(); for (let x = 0; x <= W; x += 2) { const t = x / W * 2, a = !TU.on ? .5 : b < .25 ? .95 : Math.abs(Math.cos(Math.PI * (Math.min(b, 30) * t + TU.ph))); const y = Hh / 2 - a * (Hh / 2 - 10); x ? c.lineTo(x, y) : c.moveTo(x, y); }
    for (let x = W; x >= 0; x -= 2) { const t = x / W * 2, a = !TU.on ? .5 : b < .25 ? .95 : Math.abs(Math.cos(Math.PI * (Math.min(b, 30) * t + TU.ph))); c.lineTo(x, Hh / 2 + a * (Hh / 2 - 10)); }
    c.closePath(); c.fillStyle = col; c.globalAlpha = .35; c.fill(); c.globalAlpha = 1; c.strokeStyle = col; c.stroke();
    const lbl = TU.on ? (b < .25 ? "steady: no beats" : `about ${b < 10 ? b.toFixed(1) : Math.round(b)} beats per second`) : "press Play to hear it"; c.font = "bold 14px sans-serif"; c.fillStyle = "rgba(251,246,236,.92)"; c.fillRect(4, 3, c.measureText(lbl).width + 14, 22); c.fillStyle = "#222"; c.fillText(TU.on ? (b < .25 ? "steady: no beats" : `about ${b < 10 ? b.toFixed(1) : Math.round(b)} beats per second`) : "press Play to hear it", 10, 18);
    const fill = document.getElementById("tuFill"); if (fill) { fill.style.width = (close * 100).toFixed(1) + "%"; fill.style.background = col; }
    TU.raf = requestAnimationFrame(tuDraw);
  }
  function tuStop() { if (!TU.oscs) return; const t = AC.currentTime; TU.g.gain.cancelScheduledValues(t); TU.g.gain.setTargetAtTime(0, t, .05); TU.oscs.forEach(o => o.stop(t + .4)); TU.oscs = null; TU.on = false; const b = document.getElementById("tuPlay"); if (b) { b.setAttribute("aria-pressed", "false"); b.innerHTML = '<span aria-hidden="true">▶ </span>Play both notes'; } }
  function tuStart() {
    if (!ac()) return; fresh(); const t = AC.currentTime + .03, g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .1); g.connect(bus);
    TU.g = g; TU.oscs = [];
    [0, 1].forEach(w => { for (let h = 1; h <= 6; h++) { const o = AC.createOscillator(), og = AC.createGain(); o.frequency.value = (w ? tuF2() : TU.f1) * h; og.gain.value = .5 / h; o.connect(og); og.connect(g); o.start(t); o._w = w; o._h = h; TU.oscs.push(o); } });
    TU.on = true; const b = document.getElementById("tuPlay"); b.setAttribute("aria-pressed", "true"); b.innerHTML = '<span aria-hidden="true">■ </span>Stop';
  }
  function tuUpdate() {
    const x = document.getElementById("tuX"), b = tuBeats();
    if (x) x.setAttribute("aria-valuetext", tuWord(b));
    if (TU.oscs) TU.oscs.forEach(o => { if (o._w) o.frequency.setTargetAtTime(tuF2() * o._h, AC.currentTime, .02); });
    const info = document.getElementById("tuInfo");
    if (b < .25 && !TU.done) { TU.done = true; if (info) info.innerHTML = `<b>In tune!</b> The beats are gone: you were ${Math.abs(tuCents()) < .1 ? "exactly on" : "within " + Math.max(.1, Math.abs(tuCents())).toFixed(1) + " cents of"} a pure ${TI[TU.iv][0].toLowerCase()} (${TI[TU.iv][1]}:${TI[TU.iv][2]}). Try another interval or a new puzzle.`; if (window.SFX) setTimeout(() => SFX.play(true), 150); }
    else if (b >= .25) { if (TU.done) TU.done = false; if (info) info.textContent = tuWord(b)[0].toUpperCase() + tuWord(b).slice(1) + "."; }
  }
  if (!window.__tuWired) { window.__tuWired = true;
    document.addEventListener("input", e => { if (e.target.id === "tuX") { TU.v = +e.target.value; tuUpdate(); } });
    document.addEventListener("click", e => {
      const nd = e.target.closest("[data-tunudge]"); if (nd) { TU.v = Math.max(0, Math.min(100, TU.v + .3 * +nd.dataset.tunudge)); const x = document.getElementById("tuX"); x.value = TU.v; tuUpdate(); return; }
      if (e.target.closest("#tuPlay")) { TU.oscs ? tuStop() : tuStart(); if (!TU.raf) TU.raf = requestAnimationFrame(tuDraw); return; }
      const iv = e.target.closest("[data-tuiv]"), nw = e.target.closest("#tuNew");
      if (iv || nw) { if (iv) { TU.iv = iv.dataset.tuiv; document.querySelectorAll("[data-tuiv]").forEach(x => x.setAttribute("aria-pressed", x === iv)); } tuNew(); const x = document.getElementById("tuX"); x.value = TU.v; if (TU.oscs) TU.oscs.forEach(o => o.frequency.setTargetAtTime((o._w ? tuF2() : TU.f1) * o._h, AC.currentTime, .02)); document.getElementById("tuInfo").textContent = `${TI[TU.iv][0]}: move the slider until the beats disappear.`; tuUpdate(); TU.done = false; return; }
      if (e.target.closest("[data-px]")) tuStop(); });
    setInterval(() => { if (!document.getElementById("tuToy")) { if (TU.oscs) tuStop(); } else if (!TU.raf) TU.raf = requestAnimationFrame(tuDraw); }, 300);
  }
  // ---------- touch-tone (DTMF) keypad: each key sends a dyad, one low (row) + one high (column) sine tone ----------
  const DT_LO = [697, 770, 852, 941], DT_HI = [1209, 1336, 1477], DT_KEYS = ["123", "456", "789", "*0#"];   // the standard 12-key pad
  const DT = { lo: true, hi: true, held: null, t0: 0, timers: [] };
  const DT_IV = ["unison", "minor 2nd", "major 2nd", "minor 3rd", "major 3rd", "perfect 4th", "tritone", "perfect 5th", "minor 6th", "major 6th", "minor 7th", "major 7th", "octave", "minor 9th", "major 9th", "minor 10th", "major 10th"];
  // letters as on a later payphone keypad (all 26 letters: PQRS, WXYZ)
  const DT_LET = { "2": "ABC", "3": "DEF", "4": "GHI", "5": "JKL", "6": "MNO", "7": "PQRS", "8": "TUV", "9": "WXYZ" };
  const dtName = k => k === "*" ? "star" : k === "#" ? "pound" : k;
  function dtWords(k, r, c) {
    const lo = DT_LO[r], hi = DT_HI[c], st = 12 * Math.log2(hi / lo), n = Math.round(st), off = Math.round((st - n) * 100);
    const near = Math.abs(off) <= 10 ? `almost exactly an equal-tempered ${DT_IV[n]}` : `between a ${DT_IV[Math.floor(st)]} and a ${DT_IV[Math.ceil(st)]}`;
    return `<b>${k}</b> = ${lo} Hz + ${hi} Hz. The high tone is ${(hi / lo).toFixed(3)} times the low one: ${st.toFixed(2)} half steps apart, ${near}.`;
  }
  function dtKey(k, r, c) {
    const face = `<span class="lt">${DT_LET[k] || "&nbsp;"}</span><span class="dg">${k}</span>`;
    return `<button type="button" class="dt-key" style="grid-row:${r + 2};grid-column:${c + 2}" data-dtkey="${k}" data-r="${r}" data-c="${c}" aria-label="${dtName(k)}: ${DT_LO[r]} plus ${DT_HI[c]} hertz">${face}</button>`;
  }
  function dtToy() {
    return `<div class="toy dtmf" id="dtToy">
      <div class="dt-grid" role="group" aria-label="Touch-tone keypad: press and hold a key">
        <div class="dt-plate" aria-hidden="true"></div>
        ${DT_HI.map((f, c) => `<span class="dt-h" style="grid-row:1;grid-column:${c + 2}" data-dtcol="${c}" aria-hidden="true">${f}</span>`).join("")}
        ${DT_KEYS.map((row, r) => `<span class="dt-h dt-rh" style="grid-row:${r + 2};grid-column:1" data-dtrow="${r}" aria-hidden="true">${DT_LO[r]}</span>` + [...row].map((k, c) => dtKey(k, r, c)).join("")).join("")}
      </div>
      <p class="dt-read" id="dtRead" aria-live="polite">Press and hold a key. The numbers along the edges are the two groups of tones, in hertz.</p>
      <div class="toy-row" role="group" aria-label="What to hear and show"><button class="play" data-dtpart="lo" aria-pressed="true">Low tone</button><button class="play" data-dtpart="hi" aria-pressed="true">High tone</button></div>
      <div class="toy-row"><label for="dtNum" style="font-weight:700">Number</label><input id="dtNum" type="text" autocomplete="off" value="PE6-5000" maxlength="24" style="font:700 18px var(--mono);padding:6px 10px;border:2px solid var(--ink, #222);border-radius:10px;width:11em"><button class="play" id="dtDial"><span aria-hidden="true">▶ </span>Dial it</button></div>
      <p class="small" style="margin:0">Letters dial the key they're printed on, so PE6-5000 dials 736-5000.</p>
    </div>`;
  }
  function dtLight(r, c, on) {
    document.querySelectorAll(`[data-dtkey][data-r="${r}"][data-c="${c}"], [data-dtrow="${r}"], [data-dtcol="${c}"]`).forEach(x => x.classList.toggle("on", on));
  }
  function dtOn(r, c) {
    if (!ac()) return; dtOff(true); fresh();
    const g = AC.createGain(), t = AC.currentTime + .01; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .012); g.connect(bus);
    const oscs = [...(DT.lo ? [DT_LO[r]] : []), ...(DT.hi ? [DT_HI[c]] : [])].map(f => { const o = AC.createOscillator(); o.frequency.value = f; o.connect(g); o.start(t); return o; });
    DT.held = { g, oscs, r, c }; DT.t0 = performance.now(); dtLight(r, c, true);
    const rd = document.getElementById("dtRead"); if (rd) rd.innerHTML = dtWords(DT_KEYS[r][c], r, c) + (!DT.lo || !DT.hi ? ` <i>(You're hearing only the ${DT.lo ? "low" : "high"} tone.)</i>` : "");
  }
  function dtOff(now) {
    if (!DT.held) return; const h = DT.held; DT.held = null;
    const end = () => { const t = AC.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setTargetAtTime(0, t, .008); h.oscs.forEach(o => o.stop(t + .08)); dtLight(h.r, h.c, false); };
    const left = 140 - (performance.now() - DT.t0); if (now || left <= 0) end(); else setTimeout(end, left);   // every press lasts at least 140 ms
  }
  function dtStopDial() { DT.timers.forEach(clearTimeout); DT.timers = []; }
  function dtDial() {
    dtStopDial(); const digits = (document.getElementById("dtNum") || {}).value || "";
    const L2D = {}; Object.entries(DT_LET).forEach(([d, ls]) => [...ls].forEach(l => L2D[l] = d));   // phone-word letters dial their key
    const seq = [...digits.toUpperCase()].map(ch => L2D[ch] || ch).filter(ch => /[0-9*#]/.test(ch)); let t = 0;
    seq.forEach(ch => { const r = DT_KEYS.findIndex(row => row.includes(ch)), c = DT_KEYS[r].indexOf(ch);
      DT.timers.push(setTimeout(() => dtOn(r, c), t)); DT.timers.push(setTimeout(() => dtOff(true), t + 170)); t += 270; });
  }
  if (!window.__dtWired) { window.__dtWired = true;
    document.addEventListener("pointerdown", e => { const k = e.target.closest("[data-dtkey]"); if (!k) return; e.preventDefault(); dtStopDial(); try { k.setPointerCapture(e.pointerId); } catch (er) {} k.focus({ preventScroll: true }); dtOn(+k.dataset.r, +k.dataset.c); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(ev => document.addEventListener(ev, () => dtOff()));
    document.addEventListener("click", e => {
      const k = e.target.closest("[data-dtkey]"); if (k && e.detail === 0) { dtStopDial(); dtOn(+k.dataset.r, +k.dataset.c); setTimeout(() => dtOff(), 250); return; }   // keyboard or screen reader
      const p = e.target.closest("[data-dtpart]"); if (p) { const on = p.getAttribute("aria-pressed") !== "true"; const other = p.dataset.dtpart === "lo" ? DT.hi : DT.lo; if (!on && !other) return; DT[p.dataset.dtpart] = on; p.setAttribute("aria-pressed", String(on)); return; }
      if (e.target.closest("#dtDial")) { dtDial(); return; }
      if (e.target.closest("[data-px]")) { dtStopDial(); dtOff(true); }
    });
    document.addEventListener("keydown", e => { if (e.target.id === "dtNum" && e.key === "Enter") { e.preventDefault(); dtDial(); } });
  }
  // ---------- the theremin: two radio-frequency oscillators, and the audible difference between them ----------
  const TM = { d: 30, v: 10, on: false, o: null, g: null, hov: false, down: false, inside: false };
  // ---------- a drone to play the theremin against ----------
  const DR = { on: false, pc: 2, oct: 3, voi: "r5", vol: .6, nodes: null, ir: null };
  const JI = [1, 16 / 15, 9 / 8, 6 / 5, 5 / 4, 4 / 3, 45 / 32, 3 / 2, 8 / 5, 5 / 3, 9 / 5, 15 / 8];   // pure (just) ratios above the drone
  const DRMOOD = ["one voice: smooth and still", "crunchy, rubbing hard", "tense, wants to move", "dark and sweet", "bright and sweet", "open, a little unsettled", "restless, floating", "open and strong", "bittersweet", "warm", "bluesy, unfinished", "leaning hard upward"];
  const DRCAT = [0, 3, 3, 2, 2, 1, 3, 1, 2, 2, 3, 3];   // semitones above the drone -> 0 home, 1 strong, 2 sweet, 3 tense
  const DRC = [["home", "#3ddc84", "melts into the drone"], ["strong", "#4ea8ff", "open and solid"], ["sweet", "#c58cff", "warm and singing"], ["tense", "#ff5a5a", "rubs, wants to move"]];
  const drF = () => 440 * Math.pow(2, (DR.pc + 12 * (DR.oct + 1) - 69) / 12);
  function drIR(C) {   // a soft, dark hall: decaying noise, smoothed so the tail is warm rather than hissy
    const sr = C.sampleRate, L = Math.floor(sr * 3.6), b = C.createBuffer(2, L, sr);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L; lp += (.12 + .5 * (1 - t)) * ((Math.random() * 2 - 1) - lp); d[i] = lp * Math.pow(1 - t, 2.4) * Math.min(1, i / (sr * .02)); } }
    return b; }
  function drStart() {
    if (!ac()) return; drStop(true); const C = AC, t = C.currentTime + .02, f0 = drF(), oscs = [];
    if (!DR.ir || DR.irc !== C) { DR.ir = drIR(C); DR.irc = C; }
    const out = C.createGain(), dry = C.createGain(), wet = C.createGain(), rev = C.createConvolver(), comp = C.createDynamicsCompressor(), hp = C.createBiquadFilter();
    out.gain.value = 0; out.gain.setTargetAtTime(DR.vol * .5, t, .7); dry.gain.value = .8; wet.gain.value = .5; rev.buffer = DR.ir;
    hp.type = "highpass"; hp.frequency.value = 38; comp.threshold.value = -20; comp.ratio.value = 3; comp.attack.value = .08; comp.release.value = .5;
    out.connect(hp); hp.connect(dry); hp.connect(rev); rev.connect(wet); dry.connect(comp); wet.connect(comp); comp.connect(C.destination);
    const br = C.createOscillator(), bg = C.createGain(); br.frequency.value = .09; bg.gain.value = DR.vol * .06; br.connect(bg); bg.connect(out.gain); br.start(t); oscs.push(br);   // a slow breath in the loudness
    const pan = v => { if (!C.createStereoPanner) return null; const n = C.createStereoPanner(); n.pan.value = v; n.connect(out); return n; };
    const voices = { r: [[1, 0, 1]], r5: [[1, -.3, 1], [1.5, .3, .55]], r58: [[1, -.35, 1], [1.5, .35, .5], [2, 0, .3]] }[DR.voi];
    // a sub-octave sine gives the bed its floor
    const sub = C.createOscillator(), sg = C.createGain(); sub.frequency.value = f0 / 2; sg.gain.value = .1; sub.connect(sg); sg.connect(out); sub.start(t); oscs.push(sub);
    voices.forEach(([m, pv, a], vi) => { const f = f0 * m, dst = pan(pv) || out;
      // body: four gently detuned saws through a slowly opening and closing low-pass (an analog-string / harmonium colour)
      const lp = C.createBiquadFilter(), g = C.createGain(); lp.type = "lowpass"; lp.frequency.value = Math.min(8000, f * 4.5); lp.Q.value = .6; g.gain.value = a * .055; lp.connect(g); g.connect(dst);
      const lf = C.createOscillator(), lfg = C.createGain(); lf.frequency.value = .045 + vi * .021; lfg.gain.value = f * 2; lf.connect(lfg); lfg.connect(lp.frequency); lf.start(t); oscs.push(lf);
      [-3, -1, 1, 3].forEach((c, k) => { const o = C.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = c; o.connect(lp); o.start(t + k * .004); oscs.push(o); });
      // core: a pure sine on the exact pitch, so the tuning target is clear
      const s0 = C.createOscillator(), s0g = C.createGain(); s0.frequency.value = f; s0g.gain.value = a * .2; s0.connect(s0g); s0g.connect(dst); s0.start(t); oscs.push(s0);
    });
    DR.nodes = { out, comp, oscs };
  }
  function drStop(quick) { const n = DR.nodes; if (!n || !AC) return; DR.nodes = null; const t = AC.currentTime;
    n.out.gain.cancelScheduledValues(t); n.out.gain.setValueAtTime(n.out.gain.value, t); n.out.gain.setTargetAtTime(0, t, quick ? .12 : .5);
    n.oscs.forEach(o => { try { o.stop(t + (quick ? 1 : 3)); } catch (e) {} }); setTimeout(() => { try { n.comp.disconnect(); } catch (e) {} }, quick ? 4200 : 6500); }
  const drBtn = () => { const b = document.getElementById("tmDrPlay"); if (b) { b.setAttribute("aria-pressed", DR.on); b.innerHTML = DR.on ? '<span aria-hidden="true">■ </span>Stop the drone' : '<span aria-hidden="true">▶ </span>Drone'; } };
  function drRead() {
    const el = document.getElementById("tmDrR"), pad = document.getElementById("tmPad"); if (!el) return; let lock = false;
    if (!DR.on) el.innerHTML = "Turn on the drone, then play against it: the readout here names the interval you are making and how close it is to pure.";
    else if (!TM.o) el.innerHTML = `Drone on <b>${NN[DR.pc]}${DR.oct}</b> (${drF().toFixed(1)} Hz). Now play the theremin over it.`;
    else { const c = 1200 * Math.log2(tmDiff(TM.d) / drF()), st = Math.round(c / 100), k = ((st % 12) + 12) % 12, o = Math.floor(st / 12), off = c - 1200 * (Math.log2(JI[k]) + o);
      const oct = n => `${Math.abs(n)} octave${Math.abs(n) > 1 ? "s" : ""}`;
      const nm = k === 0 ? (o === 0 ? "a perfect unison" : `the drone note, ${oct(o)} ${o > 0 ? "up" : "down"}`) : art(IVN[k]) + (o > 0 ? ` (plus ${oct(o)})` : o < 0 ? ` above the drone, ${oct(o)} down` : "");
      const a = Math.abs(off); lock = a < 6 && [0, 3, 4, 5, 7, 8, 9].includes(k);
      const tune = a < 6 ? `<span class="ok">in tune ✓${lock ? " locked in" : ""}</span>` : `${Math.round(a)}¢ ${off > 0 ? "sharp" : "flat"} of pure: ${off > 0 ? "ease away from" : "lean toward"} the antenna`;
      const C = DRC[DRCAT[k]]; el.innerHTML = `Against the drone: <span class="drchip" style="--c:${C[1]}"></span><b>${C[0]}</b>, ${C[2]} <span class="small">(${nm}: ${DRMOOD[k]})</span>. ${tune}`; }
    if (pad) pad.classList.toggle("lock", lock);
  }
  // ---------- play along: Frère Jacques (traditional, public domain); do = the drone's Note and Octave ----------
  const FJM = (() => { const a = [[0, 1, "Frè-"], [2, 1, "re"], [4, 1, "Jac-"], [0, 1, "ques,"]], b = [[4, 1, "dor-"], [5, 1, "mez-"], [7, 2, "vous?"]],
      c = [[7, .5, "Son-"], [9, .5, "nez"], [7, .5, "les"], [5, .5, "ma-"], [4, 1, "ti-"], [0, 1, "nes,"]], d = [[0, 1, "Ding,"], [-5, 1, "dang,"], [0, 2, "dong."]];
    let t = 0; return [a, a, b, b, c, c, d, d].flat().map(([n, du, w]) => { const o = { n, b: t, d: du, w }; t += du; return o; }); })();
  const FJLEN = 32, FJ = { on: false, mode: "follow", bpm: 80, t0: 0, spb: .75, bus: null, raf: 0, fr: [], ok: [], cur: -1 };
  const fjDo = () => drF();
  function fjNote(f, t, dur, amp) { const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), g2 = AC.createGain(), lp = AC.createBiquadFilter();
    o.type = "triangle"; o.frequency.value = f; o2.frequency.value = f * 2; g2.gain.value = .25; lp.type = "lowpass"; lp.frequency.value = Math.min(6000, f * 6);
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(FJ.bus);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + .03); g.gain.setTargetAtTime(amp * .7, t + .05, .15); g.gain.setTargetAtTime(0, t + dur * .9, .05);
    o.start(t); o2.start(t); o.stop(t + dur + .4); o2.stop(t + dur + .4); }
  function fjClick(t, hi) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = hi ? 1760 : 1320; g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .06); o.connect(g); g.connect(FJ.bus); o.start(t); o.stop(t + .08); }
  function fjStop(done) { if (!FJ.on) return; FJ.on = false; cancelAnimationFrame(FJ.raf); if (FJ.bus) { const b = FJ.bus; b.gain.setTargetAtTime(0, AC.currentTime, .05); setTimeout(() => b.disconnect(), 600); FJ.bus = null; }
    FJ.cur = -1; const btn = document.getElementById("fjPlay"); if (btn) { btn.setAttribute("aria-pressed", "false"); btn.innerHTML = '<span aria-hidden="true">▶ </span>Play along: Frère Jacques'; }
    const r = document.getElementById("fjR"); if (r && done) { const hit = FJM.filter((x, i) => FJ.fr[i] && FJ.ok[i] / FJ.fr[i] >= .35).length, F = FJ.fr.reduce((a, b) => a + (b || 0), 0), O = FJ.ok.reduce((a, b) => a + (b || 0), 0), pc = F ? Math.round(100 * O / F) : 0;
      r.innerHTML = `<b>${hit} of ${FJM.length} notes</b> matched, in tune ${pc}% of the time you were sounding. ` + (hit >= 28 ? "Wonderful: that is real theremin playing! Try a faster tempo, or the round." : hit >= 18 ? "Nice work. Play it again and aim for the notes you missed (the empty boxes)." : hit >= 6 ? "A good start. Try a slower tempo, keep the guide playing with you, and turn on the drone as a home base." : "The theremin is hard! Slow the tempo down, turn on the drone, and first just find the starting note before you press Play along."); }
    else if (r && !done) r.textContent = ""; tmPadDraw(); }
  function fjStart() { if (!ac()) return; fjStop(); FJ.on = true; FJ.spb = 60 / FJ.bpm; FJ.fr = []; FJ.ok = []; FJ.bus = AC.createGain(); FJ.bus.gain.value = 1; FJ.bus.connect(AC.destination);
    const t0 = FJ.t0 = AC.currentTime + .15 + 4 * FJ.spb, f0 = fjDo(), amp = { follow: .16, soft: .07, none: 0, round: .15 }[FJ.mode], off = FJ.mode === "round" ? 8 : 0;
    for (let i = 0; i < 4; i++) fjClick(t0 - (4 - i) * FJ.spb, i === 0);
    if (amp) FJM.forEach(x => fjNote(f0 * Math.pow(2, x.n / 12), t0 + (x.b + off) * FJ.spb, x.d * FJ.spb, amp));
    document.querySelectorAll("#fjNotes span").forEach(e => e.className = "");
    const btn = document.getElementById("fjPlay"); btn.setAttribute("aria-pressed", "true"); btn.innerHTML = '<span aria-hidden="true">■ </span>Stop';
    const end = FJLEN + off + .3, loop = () => { if (!FJ.on) return; const bt = (AC.currentTime - t0) / FJ.spb; if (bt > end || !document.getElementById("fjNotes")) { fjStop(true); return; }
      const i = bt < 0 ? -1 : FJM.findIndex(x => bt >= x.b && bt < x.b + x.d), r = document.getElementById("fjR");
      if (i !== FJ.cur) { const sp = document.querySelectorAll("#fjNotes span"); if (FJ.cur >= 0 && sp[FJ.cur]) sp[FJ.cur].className = FJ.fr[FJ.cur] && FJ.ok[FJ.cur] / FJ.fr[FJ.cur] >= .35 ? "hit" : "miss"; if (i >= 0 && sp[i]) sp[i].className = "now"; FJ.cur = i; }
      if (bt < 0) r.innerHTML = `Get ready: ${Math.ceil(-bt)}… find the first note (the green drone line) now.`;
      else if (i >= 0) { const x = FJM[i]; let msg = `<b>${x.w}</b> `; if (TM.o && TM.v > 1) { const c = 1200 * Math.log2(tmDiff(TM.d) / (fjDo() * Math.pow(2, x.n / 12))), cm = ((c % 1200) + 1800) % 1200 - 600, good = Math.abs(cm) < 50;
          FJ.fr[i] = (FJ.fr[i] || 0) + 1; FJ.ok[i] = (FJ.ok[i] || 0) + (good ? 1 : 0); msg += good ? '<span class="ok">in tune ✓</span>' : `${Math.round(Math.abs(cm))}¢ ${cm > 0 ? "high: ease away from" : "low: lean toward"} the antenna`; }
        else msg += "(play: lift your left hand so you can be heard)"; r.innerHTML = msg; }
      else if (FJ.mode === "round") r.innerHTML = "Hold on: the computer is finishing the round behind you.";
      tmPadDraw(); FJ.raf = requestAnimationFrame(loop); };
    loop(); }
  const fjHtml = () => `<div class="tmfj"><div class="toy-row" style="gap:8px 14px;flex-wrap:wrap"><button class="play" id="fjPlay" aria-pressed="false"><span aria-hidden="true">▶ </span>Play along: Frère Jacques</button>
      <label>Guide <select id="fjMode">${[["follow", "Plays the tune with you"], ["soft", "Soft guide"], ["none", "No guide (just the target)"], ["round", "Round: it follows 2 bars behind you"]].map(([v, l]) => `<option value="${v}"${v === FJ.mode ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label style="display:inline-flex;gap:6px;align-items:center">Tempo <input type="range" id="fjT" min="50" max="120" step="5" value="${FJ.bpm}" style="width:110px"><output id="fjTo">${FJ.bpm}</output></label></div>
      <div id="fjNotes" class="fjnotes" aria-hidden="true">${FJM.map(x => `<span style="flex-grow:${x.d}">${x.w}</span>`).join("")}</div>
      <p id="fjR" class="tmdrr" aria-live="off"></p></div>`;
  if (!window.__fjWired) { window.__fjWired = true;
    document.addEventListener("click", e => { if (e.target.closest("#fjPlay")) FJ.on ? fjStop() : fjStart(); });
    document.addEventListener("change", e => { if (e.target.id === "fjMode") FJ.mode = e.target.value; });
    document.addEventListener("input", e => { if (e.target.id === "fjT") { FJ.bpm = +e.target.value; const o = document.getElementById("fjTo"); if (o) o.textContent = FJ.bpm; } });
  }
  const drHtml = () => `<div class="tmdr"><div class="toy-row" style="gap:8px 14px;flex-wrap:wrap"><button class="play" id="tmDrPlay" aria-pressed="false"><span aria-hidden="true">▶ </span>Drone</button>
      <label>Note <select id="tmDrN">${NN.map((n, i) => `<option value="${i}"${i === DR.pc ? " selected" : ""}>${n}</option>`).join("")}</select></label>
      <label>Octave <select id="tmDrO">${[2, 3, 4].map(o => `<option${o === DR.oct ? " selected" : ""}>${o}</option>`).join("")}</select></label>
      <label>Sound <select id="tmDrV">${[["r", "Root alone"], ["r5", "Open 5th"], ["r58", "Root, 5th and octave"]].map(([v, l]) => `<option value="${v}"${v === DR.voi ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      <label style="display:inline-flex;gap:6px;align-items:center">Volume <input type="range" id="tmDrVol" min=".1" max="1" step=".05" value="${DR.vol}" style="width:110px"></label>
      <label style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" id="tmVib"${TM.vib === false ? "" : " checked"}> Theremin vibrato</label></div>
      <div class="drleg">${DRC.map(([n, c, d]) => `<span><i class="drchip" style="--c:${c}"></i><b>${n}</b> ${d}</span>`).join("")}</div>
      <p id="tmDrR" class="tmdrr"></p></div>`;
  if (!window.__drWired) { window.__drWired = true;
    document.addEventListener("click", e => { if (e.target.closest("#tmDrPlay")) { DR.on = !DR.on; DR.on ? drStart() : drStop(); drBtn(); tmPadDraw(); } });
    document.addEventListener("change", e => { const id = e.target.id;
      if (id === "tmVib") { TM.vib = e.target.checked; if (TM.lg) TM.lg.gain.setTargetAtTime(TM.vib ? 14 : 0, AC.currentTime, .05); return; }
      if (id === "tmDrN") DR.pc = +e.target.value; else if (id === "tmDrO") DR.oct = +e.target.value; else if (id === "tmDrV") DR.voi = e.target.value; else return;
      if (DR.on) drStart(); tmPadDraw(); });
    document.addEventListener("input", e => { if (e.target.id === "tmDrVol") { DR.vol = +e.target.value; if (DR.nodes) DR.nodes.out.gain.setTargetAtTime(DR.vol * .5, AC.currentTime, .1); } });
    setInterval(() => { if (DR.on && !document.getElementById("tmToy")) { DR.on = false; drStop(); } }, 400);
  }
  // ---------- an effects chain for the theremin (the same engine as the Effects Chain in Music Software) ----------
  const TFXD = [   // [id, name, params [key, label, min, max, step, value, unit]]
    ["eq", "EQ", [["low", "Low shelf (100 Hz)", -15, 15, .5, 0, "dB"], ["mid", "Mid boost/cut", -15, 15, .5, 0, "dB"], ["midF", "Mid frequency", 200, 5000, 10, 1000, "Hz"], ["high", "High shelf (6 kHz)", -15, 15, .5, 0, "dB"]]],
    ["filter", "Filter / auto-wah", [["cut", "Cutoff", 100, 10000, 10, 1500, "Hz"], ["q", "Resonance", .5, 20, .1, 6, ""], ["rate", "LFO rate", 0, 8, .1, 2, "Hz"], ["depth", "LFO depth", 0, 100, 1, 60, "%"]]],
    ["dist", "Distortion", [["drive", "Drive", 1, 100, 1, 30, ""], ["tone", "Tone", 500, 12000, 50, 4000, "Hz"], ["mix", "Mix", 0, 100, 1, 100, "%"]]],
    ["lofi", "Lo-fi (bit crusher)", [["bits", "Bit depth", 2, 12, 1, 5, "bits"], ["lp", "Bandwidth", 800, 12000, 50, 4000, "Hz"]]],
    ["comp", "Compressor", [["thr", "Threshold", -60, 0, 1, -28, "dB"], ["ratio", "Ratio", 1, 20, .5, 6, ": 1"], ["atk", "Attack", 0, 200, 1, 5, "ms"], ["rel", "Release", 10, 1000, 10, 150, "ms"], ["makeup", "Makeup gain", 0, 24, .5, 8, "dB"]]],
    ["chorus", "Chorus", [["rate", "Rate", .05, 3, .05, .6, "Hz"], ["depth", "Depth", 0, 8, .1, 3, "ms"], ["mix", "Mix", 0, 100, 1, 50, "%"]]],
    ["flanger", "Flanger", [["rate", "Rate", .05, 3, .05, .25, "Hz"], ["depth", "Depth", 0, 5, .1, 2, "ms"], ["fb", "Feedback", 0, 90, 1, 60, "%"], ["mix", "Mix", 0, 100, 1, 50, "%"]]],
    ["phaser", "Phaser", [["rate", "Rate", .05, 4, .05, .5, "Hz"], ["depth", "Depth", 0, 100, 1, 70, "%"], ["mix", "Mix", 0, 100, 1, 50, "%"]]],
    ["trem", "Tremolo", [["rate", "Rate", .5, 15, .1, 6, "Hz"], ["depth", "Depth", 0, 100, 1, 60, "%"]]],
    ["delay", "Delay / echo", [["time", "Time", 20, 1000, 5, 375, "ms"], ["fb", "Feedback", 0, 90, 1, 40, "%"], ["mix", "Mix", 0, 100, 1, 35, "%"], ["pp", "Ping-pong", 0, 1, 1, 1, ""]]],
    ["reverb", "Reverb", [["size", "Decay", .3, 8, .1, 2.5, "s"], ["pre", "Pre-delay", 0, 150, 1, 20, "ms"], ["mix", "Mix", 0, 100, 1, 30, "%"]]],
  ];
  const TFX = { on: {}, p: {}, src: "drums", buf: {}, playing: false, bypass: false, upName: "" };
  TFXD.forEach(([id, , ps]) => { TFX.on[id] = false; TFX.p[id] = Object.fromEntries(ps.map(q => [q[0], q[5]])); });
  // build one chain on any context; returns { input, output, update(), comp }
  function tfxChain(C) {
    const node = (t) => C["create" + t](), G = v => { const g = C.createGain(); g.gain.value = v; return g; }, nodes = {};
    const input = G(1); let prev = input;
    const block = (id, build) => { const dry = G(1), wet = G(0), out = G(1), b = build(); prev.connect(dry); prev.connect(b.in); b.out.connect(wet); dry.connect(out); wet.connect(out); nodes[id] = Object.assign(b, { dry, wet }); prev = out; };
    const lfo = (rate, amt, target) => { const o = C.createOscillator(), g = G(amt); o.frequency.value = rate; o.connect(g); g.connect(target); o.start(); return { o, g }; };
    const curveDist = (k) => { const n = 2048, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); } return c; };
    const curveBits = (bits) => { const n = 4096, c = new Float32Array(n), st = Math.pow(2, bits - 1); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.round(x * st) / st; } return c; };
    const ir = (dec) => { const L = Math.floor(C.sampleRate * dec), b = C.createBuffer(2, L, C.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(10, -3 * i / L); } return b; };
    block("eq", () => { const lo = node("BiquadFilter"), mid = node("BiquadFilter"), hi = node("BiquadFilter"); lo.type = "lowshelf"; lo.frequency.value = 100; mid.type = "peaking"; mid.Q.value = 1; hi.type = "highshelf"; hi.frequency.value = 6000; lo.connect(mid); mid.connect(hi); return { in: lo, out: hi, lo, mid, hi }; });
    block("filter", () => { const f = node("BiquadFilter"); f.type = "lowpass"; const l = lfo(2, 0, f.frequency); return { in: f, out: f, f, l }; });
    block("dist", () => { const pre = G(1), ws = node("WaveShaper"), tone = node("BiquadFilter"), d = G(0), w = G(1), out = G(1); ws.oversample = "4x"; tone.type = "lowpass"; pre.connect(ws); ws.connect(tone); tone.connect(w); pre.connect(d); w.connect(out); d.connect(out); return { in: pre, out, ws, tone, d, w }; });
    block("lofi", () => { const lp1 = node("BiquadFilter"), ws = node("WaveShaper"), lp2 = node("BiquadFilter"); lp1.type = lp2.type = "lowpass"; lp1.connect(ws); ws.connect(lp2); return { in: lp1, out: lp2, ws, lp1, lp2 }; });
    block("comp", () => { const c = node("DynamicsCompressor"), mk = G(1); c.knee.value = 3; c.connect(mk); return { in: c, out: mk, c, mk }; });
    const mod = (id, n, fbOn) => block(id, () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), ds = [], fbs = []; inp.connect(dryG); dryG.connect(out);
      for (let i = 0; i < n; i++) { const d = C.createDelay(.1); const fb = G(0); inp.connect(d); d.connect(wetG); if (fbOn) { d.connect(fb); fb.connect(d); } const l = lfo(.5, 0, d.delayTime); ds.push({ d, l }); fbs.push(fb); } wetG.connect(out); return { in: inp, out, ds, fbs, dryG, wetG }; });
    mod("chorus", 3, false); mod("flanger", 1, true);
    block("phaser", () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), aps = []; let p = inp; for (let i = 0; i < 4; i++) { const a = node("BiquadFilter"); a.type = "allpass"; a.frequency.value = 800; a.Q.value = .7; p.connect(a); p = a; aps.push(a); } p.connect(wetG); inp.connect(dryG); dryG.connect(out); wetG.connect(out); const ls = aps.map(a => lfo(.5, 0, a.frequency)); return { in: inp, out, aps, ls, dryG, wetG }; });
    block("trem", () => { const g = G(1); const l = lfo(6, 0, g.gain); return { in: g, out: g, g, l }; });
    block("delay", () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), dl = C.createDelay(2), dr = C.createDelay(2), fbL = G(0), fbR = G(0), mg = C.createChannelMerger(2), x = G(0), y = G(0);
      inp.connect(dryG); dryG.connect(out); inp.connect(dl); dl.connect(fbL); fbL.connect(dr); dr.connect(fbR); fbR.connect(dl); dl.connect(mg, 0, 0); dr.connect(mg, 0, 1); dl.connect(x); x.connect(mg, 0, 1); dr.connect(y); y.connect(mg, 0, 0); mg.connect(wetG); wetG.connect(out); return { in: inp, out, dl, dr, fbL, fbR, x, y, dryG, wetG }; });
    block("reverb", () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), pd = C.createDelay(1), cv = C.createConvolver(); inp.connect(dryG); dryG.connect(out); inp.connect(pd); pd.connect(cv); cv.connect(wetG); wetG.connect(out); return { in: inp, out, pd, cv, dryG, wetG, size: 0 }; });
    const output = prev;
    function update() {
      const P = TFX.p, now = C.currentTime || 0, set = (prm, v) => prm.setTargetAtTime(v, now, .02);
      Object.keys(nodes).forEach(id => { const on = TFX.on[id] && !TFX.bypass; set(nodes[id].wet.gain, on ? 1 : 0); set(nodes[id].dry.gain, on ? 0 : 1); });
      let n = nodes.eq; set(n.lo.gain, P.eq.low); set(n.mid.gain, P.eq.mid); set(n.mid.frequency, P.eq.midF); set(n.hi.gain, P.eq.high);
      n = nodes.filter; set(n.f.frequency, P.filter.cut); set(n.f.Q, P.filter.q); set(n.l.o.frequency, P.filter.rate); set(n.l.g.gain, P.filter.rate ? P.filter.cut * P.filter.depth / 100 * .9 : 0);
      n = nodes.dist; if (n.k !== P.dist.drive) { n.ws.curve = curveDist(P.dist.drive / 5); n.k = P.dist.drive; } set(n.tone.frequency, P.dist.tone); set(n.w.gain, P.dist.mix / 100 * .7); set(n.d.gain, 1 - P.dist.mix / 100);
      n = nodes.lofi; if (n.b !== P.lofi.bits) { n.ws.curve = curveBits(P.lofi.bits); n.b = P.lofi.bits; } set(n.lp1.frequency, P.lofi.lp); set(n.lp2.frequency, P.lofi.lp);
      n = nodes.comp; set(n.c.threshold, P.comp.thr); set(n.c.ratio, P.comp.ratio); set(n.c.attack, P.comp.atk / 1000); set(n.c.release, P.comp.rel / 1000); set(n.mk.gain, Math.pow(10, P.comp.makeup / 20));
      n = nodes.chorus; n.ds.forEach(({ d, l }, i) => { set(d.delayTime, .012 + i * .007); set(l.o.frequency, P.chorus.rate * (1 + i * .23)); set(l.g.gain, P.chorus.depth / 1000); }); set(n.wetG.gain, P.chorus.mix / 100); set(n.dryG.gain, 1 - P.chorus.mix / 200);
      n = nodes.flanger; n.ds.forEach(({ d, l }) => { set(d.delayTime, .003 + P.flanger.depth / 2000); set(l.o.frequency, P.flanger.rate); set(l.g.gain, P.flanger.depth / 2000); }); n.fbs.forEach(f => set(f.gain, P.flanger.fb / 100)); set(n.wetG.gain, P.flanger.mix / 100); set(n.dryG.gain, 1 - P.flanger.mix / 200);
      n = nodes.phaser; n.ls.forEach(l => { set(l.o.frequency, P.phaser.rate); set(l.g.gain, 700 * P.phaser.depth / 100); }); set(n.wetG.gain, P.phaser.mix / 100); set(n.dryG.gain, 1 - P.phaser.mix / 200);
      n = nodes.trem; set(n.l.o.frequency, P.trem.rate); set(n.l.g.gain, P.trem.depth / 200); set(n.g.gain, 1 - P.trem.depth / 200);
      n = nodes.delay; set(n.dl.delayTime, P.delay.time / 1000); set(n.dr.delayTime, P.delay.time / 1000); set(n.fbL.gain, P.delay.pp ? Math.sqrt(P.delay.fb / 100) : P.delay.fb / 100); set(n.fbR.gain, P.delay.pp ? Math.sqrt(P.delay.fb / 100) : 0); set(n.x.gain, P.delay.pp ? 0 : 1); set(n.y.gain, 0); set(n.wetG.gain, P.delay.mix / 100); set(n.dryG.gain, 1);
      n = nodes.reverb; if (n.size !== P.reverb.size) { n.cv.buffer = ir(P.reverb.size); n.size = P.reverb.size; } set(n.pd.delayTime, P.reverb.pre / 1000); set(n.wetG.gain, P.reverb.mix / 100 * 1.4); set(n.dryG.gain, 1 - P.reverb.mix / 250);
    }
    update(); return { input, output, update, comp: nodes.comp.c };
  }
  const TFX_PRE = { dry: [], scifi: [["chorus", { mix: 40 }], ["delay", { time: 420, fb: 45, mix: 35 }], ["reverb", { size: 3.5, mix: 40 }]], space: [["flanger", { rate: .15, fb: 70, mix: 50 }], ["delay", { time: 600, fb: 60, mix: 45, pp: 1 }], ["reverb", { size: 7, mix: 55 }]], fuzz: [["dist", { drive: 70, tone: 3000 }], ["comp", {}], ["phaser", { rate: 1.2 }], ["reverb", { size: 1.5, mix: 20 }]] };
  const tfxCount = () => Object.values(TFX.on).filter(Boolean).length;
  const tfxHtml = () => `<details class="tmfx"${tfxCount() ? " open" : ""}><summary>Effects chain <span id="tfxN">(${tfxCount() ? tfxCount() + " on" : "all off"})</span></summary>
    <div class="toy-row" role="group" aria-label="Effect presets">Presets: <button class="play" data-tfxpre="dry">Dry</button><button class="play" data-tfxpre="scifi">Sci-fi film</button><button class="play" data-tfxpre="space">Outer space</button><button class="play" data-tfxpre="fuzz">Fuzz pedal</button><button class="play" data-tfxa="bypass" aria-pressed="${TFX.bypass}">Bypass all</button></div>
    <div class="fxgrid">${TFXD.map(([id, name, ps]) => `<fieldset class="fxcard${TFX.on[id] ? " on" : ""}"><legend><label><input type="checkbox" data-tfxon="${id}" ${TFX.on[id] ? "checked" : ""}> ${name}</label></legend>
      ${ps.map(([k, l, mn, mx, st, , u]) => `<label class="syk">${l}<input type="range" data-tfxp="${id}.${k}" min="${mn}" max="${mx}" step="${st}" value="${TFX.p[id][k]}"><output data-tfxo="${id}.${k}">${k === "pp" ? (TFX.p[id][k] ? "on" : "off") : TFX.p[id][k] + " " + u}</output></label>`).join("")}</fieldset>`).join("")}</div>
    <p class="lnote">The theremin's tone runs through these in order: EQ → filter → distortion → lo-fi → compressor → chorus → flanger → phaser → tremolo → delay → reverb. Turn one on and move its sliders while you play.</p></details>`;
  const tfxRT = () => { if (!ac()) return null; if (!TM.fx || TM.fx.ctx !== AC) { TM.fx = tfxChain(AC); TM.fx.ctx = AC; TM.fx.output.connect(AC.destination); } return TM.fx; };
  const tfxSync = () => { if (TM.fx) TM.fx.update(); const n = document.getElementById("tfxN"); if (n) n.textContent = `(${tfxCount() ? tfxCount() + " on" : "all off"})`; };
  if (!window.__tfxWired) { window.__tfxWired = true;
    document.addEventListener("change", e => { const on = e.target.closest("[data-tfxon]"); if (!on) return; TFX.on[on.dataset.tfxon] = on.checked; on.closest(".fxcard").classList.toggle("on", on.checked); tfxSync(); });
    document.addEventListener("input", e => { const p = e.target.closest("[data-tfxp]"); if (!p) return; const [id, k] = p.dataset.tfxp.split("."), v = +p.value; TFX.p[id][k] = v; const d = TFXD.find(x => x[0] === id)[2].find(q => q[0] === k), o = document.querySelector(`[data-tfxo="${id}.${k}"]`); if (o) o.textContent = k === "pp" ? (v ? "on" : "off") : v + " " + d[6];
      if (!TFX.on[id]) { TFX.on[id] = true; const c = document.querySelector(`[data-tfxon="${id}"]`); if (c) { c.checked = true; c.closest(".fxcard").classList.add("on"); } } tfxSync(); });
    document.addEventListener("click", e => { const b = e.target.closest("[data-tfxa='bypass']"); if (b) { TFX.bypass = !TFX.bypass; b.setAttribute("aria-pressed", TFX.bypass); tfxSync(); return; }
      const pr = e.target.closest("[data-tfxpre]"); if (!pr) return; TFXD.forEach(([id, , ps]) => { TFX.on[id] = false; TFX.p[id] = Object.fromEntries(ps.map(q => [q[0], q[5]])); });
      TFX_PRE[pr.dataset.tfxpre].forEach(([id, v]) => { TFX.on[id] = true; Object.assign(TFX.p[id], v); }); TFX.bypass = false;
      const d = pr.closest(".tmfx"); if (d) { d.outerHTML = tfxHtml(); const nd = document.querySelector(".tmfx"); if (nd) nd.open = true; } tfxSync(); if (!TM.o) tmStart(); });
  }
  const TMF = 170000, tmDiff = d => 40 * Math.pow(62 / (d + 2), 1.4);   // a model of the pitch field: the closer the hand, the higher, and the field gets steeper near the antenna
  const tmNote = f => { const m = 69 + 12 * Math.log2(f / 440), r = Math.round(m), c = Math.round((m - r) * 100); return `${NN[((r % 12) + 12) % 12]}${Math.floor(r / 12) - 1}${c ? ` ${c > 0 ? "+" : "−"}${Math.abs(c)}¢` : ""}`; };
  const tmAmp = () => .3 * Math.min(1, TM.v / 30);
  function tmSvg() { const hx = 300 - TM.d * 3.6, hy = 150 - TM.v * 2.2;
    return `<svg viewBox="0 0 520 220" class="tmsvg" aria-hidden="true"><rect x="310" y="150" width="190" height="44" rx="6" fill="var(--ink, #222)"/><rect x="474" y="34" width="5" height="118" fill="#888"/><path d="M310 168 h-62 a16 16 0 0 1 0 -32 h18" fill="none" stroke="#888" stroke-width="5"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${476 - 30 - i * 26} 40 q-10 50 0 100" fill="none" stroke="var(--fi-red, #E8573F)" stroke-opacity="${.5 - i * .1}" stroke-width="2"/>`).join("")}
      <circle cx="${476 - 20 - TM.d * 6.2}" cy="92" r="17" fill="#f2c9a0" stroke="#7a5230" stroke-width="2"/><text x="${476 - 20 - TM.d * 6.2}" y="128" text-anchor="middle" font-size="12" fill="currentColor">right hand</text>
      <circle cx="248" cy="${150 - 16 - TM.v * 2.6}" r="15" fill="#f2c9a0" stroke="#7a5230" stroke-width="2"/><text x="200" y="${150 - 12 - TM.v * 2.6}" text-anchor="end" font-size="12" fill="currentColor">left hand</text>
      <text x="476" y="26" text-anchor="middle" font-size="12" fill="currentColor">pitch antenna</text><text x="250" y="212" text-anchor="middle" font-size="12" fill="currentColor">volume loop</text></svg>`; }
  function tmInfo() { const f = tmDiff(TM.d), st = 12 * Math.log2(tmDiff(Math.max(2, TM.d - .5)) / tmDiff(TM.d + .5));
    return `<div class="tmread"><span>Fixed oscillator <b>${TMF.toLocaleString("en-US")} Hz</b></span><span>Variable oscillator <b>${Math.round(TMF + f).toLocaleString("en-US")} Hz</b></span><span>Difference (what you hear) <b>${f.toFixed(1)} Hz ≈ ${tmNote(f)}</b></span><span>1 cm of hand movement here <b>≈ ${st.toFixed(1)} semitones</b></span></div>`; }
  const tmToy = () => `<div class="toy hw" id="tmToy" style="--hwc:#9B5CFF;--hwt:#fff;--hwf:'hw-monoton'"><div class="hwplate"><span class="hwname">Theremin</span><span class="hwmodel">TM-20</span></div>
      <div id="tmPic" class="lfig" style="--ink:#222;color:#111">${tmSvg()}</div>
      <div class="tmpad" id="tmPad" tabindex="0" role="application" aria-roledescription="theremin" aria-describedby="tmHelp"><canvas id="tmC"></canvas></div>
      <p class="small" id="tmHelp" style="margin:0">Play the field: with a mouse or trackpad, click the pad once to turn on the sound, then just move the pointer. Rightward is closer to the pitch antenna; upward lifts the left hand off the volume loop (louder). On a touch screen, press and drag. The keyboard underneath is stretched the way the field is: wide keys far from the antenna, tiny ones close to it. Keyboard: focus the pad, hold Space, use the arrow keys.</p>
      <label class="toy-row" for="tmD" style="gap:10px">Right hand: distance from the pitch antenna<input type="range" id="tmD" min="2" max="60" step=".1" value="${TM.d}" style="flex:1;min-width:160px"><output id="tmDo">${TM.d} cm</output></label>
      <label class="toy-row" for="tmV" style="gap:10px">Left hand: height above the volume loop<input type="range" id="tmV" min="0" max="30" step=".5" value="${TM.v}" style="flex:1;min-width:160px"><output id="tmVo">${TM.v} cm</output></label>
      <div class="toy-row"><button class="play" id="tmPlay" aria-pressed="false"><span aria-hidden="true">▶ </span>Play</button><span class="small">The two radio oscillators are far above hearing. Only their difference is audible.</span></div>
      ${drHtml()}
      ${fjHtml()}
      <div id="tmInfo" aria-live="polite">${tmInfo()}</div>
      ${tfxHtml()}</div>`;
  // the pad: x = right hand from 60 cm away (left edge) to 2 cm (right edge), y = left hand height (top = 30 cm, louder); a keyboard strip warped by the field
  const TMKB = 34, tmX = d => (60 - d) / 58, tmD = x => 60 - x * 58, tmDofF = f => 62 / Math.pow(f / 40, 1 / 1.4) - 2;
  const tmHov = () => !!(window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches);
  function tmPadDraw() {
    const cv = document.getElementById("tmC"); if (!cv) return; const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; if (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
    const g = cv.getContext("2d"), W = r.width, Hh = r.height, PH = Hh - TMKB; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hh); g.font = "10px sans-serif";
    const xm = m => tmX(tmDofF(440 * Math.pow(2, (m - 69) / 12))) * W, blk = pc => [1, 3, 6, 8, 10].includes(pc), lo = 28, hi = 95;
    for (let m = lo; m <= hi; m++) if (m % 12 === 0) { const x = xm(m); if (x > 0 && x < W) { g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(Math.round(x), 0, 1, PH); } }
    if (DR.on) { let lastX = -99; for (let m = lo; m <= hi; m++) { const iv = ((m - DR.pc) % 12 + 12) % 12, cat = DRCAT[iv], x = xm(m); if (x <= 0 || x >= W) continue;
        if (cat && x - lastX < 5) continue; lastX = x; const col = DRC[cat][1];
        g.globalAlpha = [.9, .75, .7, .55][cat]; g.strokeStyle = col; g.lineWidth = [3, 2, 2, 1.2][cat]; g.setLineDash(cat === 3 ? [3, 4] : []);
        g.beginPath(); g.moveTo(Math.round(x) + .5, 18); g.lineTo(Math.round(x) + .5, PH); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
        if (!cat) { g.fillStyle = col; g.textAlign = "center"; g.fillText(NN[DR.pc] + (Math.floor(m / 12) - 1), x, 28); g.textAlign = "start"; } } g.lineWidth = 1; }
    if (FJ.on) { const m0 = DR.pc + 12 * (DR.oct + 1), bt = AC ? (AC.currentTime - FJ.t0) / FJ.spb : -1, i = bt < 0 ? 0 : FJ.cur, x = FJM[i], nx = FJM[i + 1];
      if (x) { const a = xm(m0 + x.n - .5), b = xm(m0 + x.n + .5); g.fillStyle = "rgba(255,210,80,.28)"; g.fillRect(a, 0, b - a, PH); g.fillStyle = "#ffd250"; g.fillRect(Math.round(xm(m0 + x.n)) - 1, 0, 2, PH); g.font = "bold 13px sans-serif"; g.textAlign = "center"; g.fillText(x.w, xm(m0 + x.n), PH - 8); g.textAlign = "start"; g.font = "10px sans-serif"; }
      if (nx && bt >= 0) { g.strokeStyle = "rgba(255,210,80,.6)"; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(xm(m0 + nx.n), 0); g.lineTo(xm(m0 + nx.n), PH); g.stroke(); g.setLineDash([]); } }
    g.fillStyle = "rgba(255,255,255,.45)"; g.fillText("louder ↑", 6, 13); g.textAlign = "right"; g.fillText("closer to the antenna →", W - 6, 13); g.textAlign = "start";
    const cur = TM.o ? Math.round(69 + 12 * Math.log2(tmDiff(TM.d) / 440)) : null;
    g.fillStyle = "#f4f4f2"; g.fillRect(0, PH, W, TMKB);
    for (let m = lo; m <= hi; m++) { const pc = m % 12; if (blk(pc)) continue; const l = blk((pc + 11) % 12) ? xm(m - 1) : (xm(m) + xm(m - 1)) / 2, rr = blk((pc + 1) % 12) ? xm(m + 1) : (xm(m) + xm(m + 1)) / 2;
      if (m === cur) { g.fillStyle = "#ffb02e"; g.fillRect(l, PH, rr - l, TMKB); } g.fillStyle = "#666"; g.fillRect(Math.round(rr), PH, 1, TMKB);
      if (pc === 0 && rr - l > 14) { g.fillStyle = "#333"; g.textAlign = "center"; g.fillText(NN[0] + (Math.floor(m / 12) - 1), Math.max(12, Math.min(W - 12, xm(m))), Hh - 4); g.textAlign = "start"; } }
    for (let m = lo; m <= hi; m++) { if (!blk(m % 12)) continue; const w = (xm(m + 1) - xm(m - 1)) * .42; g.fillStyle = m === cur ? "#d98a00" : "#1b1c20"; g.fillRect(xm(m) - w / 2, PH, w, TMKB * .6); }
    g.fillStyle = "#000"; g.fillRect(0, PH, W, 1);
    if (DR.on) for (let m = lo; m <= hi; m++) if (((m - DR.pc) % 12 + 12) % 12 === 0) { const x = xm(m); if (x > 2 && x < W - 2) { g.fillStyle = "#1f9d55"; g.beginPath(); g.arc(x, PH + TMKB - 7, 3.5, 0, 7); g.fill(); } }
    const x = tmX(TM.d) * W, y = (1 - TM.v / 30) * PH; g.fillStyle = "#ff5a4e"; g.fillRect(Math.round(x) - 1, PH, 2, TMKB);
    g.fillStyle = TM.o ? "rgba(255,176,46,.28)" : "rgba(255,255,255,.12)"; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.fillStyle = TM.o ? "#ffb02e" : "#b4b8bf"; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
    drRead();
    if (TM.hov && !(AC && AC.state === "running")) { g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, PH / 2 - 20, W, 40); g.fillStyle = "#ffd27a"; g.font = "bold 13px sans-serif"; g.textAlign = "center"; g.fillText("Click once to turn on the sound", W / 2, PH / 2 + 5); g.textAlign = "start"; }
  }
  function tmUpd() { tmPadDraw(); const pic = document.getElementById("tmPic"); if (!pic) return; pic.innerHTML = tmSvg(); document.getElementById("tmInfo").innerHTML = tmInfo(); document.getElementById("tmDo").textContent = TM.d + " cm"; document.getElementById("tmVo").textContent = TM.v + " cm";
    if (TM.o) { TM.o.frequency.setTargetAtTime(tmDiff(TM.d), AC.currentTime, .015); TM.g.gain.setTargetAtTime(tmAmp(), AC.currentTime, .03); } }
  function tmStop() { if (!TM.o) return; const t = AC.currentTime; TM.g.gain.setTargetAtTime(0, t, .04); TM.o.stop(t + .3); TM.lfo.stop(t + .3); TM.o = null; const b = document.getElementById("tmPlay"); if (b) { b.setAttribute("aria-pressed", "false"); b.innerHTML = '<span aria-hidden="true">▶ </span>Play'; } tmPadDraw(); }
  function tmStart() { if (!ac()) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain();
    const re = new Float32Array([0, 1, .32, .16, .08, .04, .02]); o.setPeriodicWave(AC.createPeriodicWave(re, new Float32Array(re.length))); o.frequency.value = tmDiff(TM.d);
    l.frequency.value = 5.6; lg.gain.value = TM.vib === false ? 0 : 14; l.connect(lg); lg.connect(o.detune); g.gain.value = 0; g.gain.setTargetAtTime(tmAmp(), t, .05); o.connect(g); const fx = tfxRT(); g.connect(fx ? fx.input : AC.destination); o.start(t); l.start(t);
    TM.o = o; TM.g = g; TM.lfo = l; TM.lg = lg; const b = document.getElementById("tmPlay"); b.setAttribute("aria-pressed", "true"); b.innerHTML = '<span aria-hidden="true">■ </span>Stop'; tmPadDraw(); }
  if (!window.__tmWired) { window.__tmWired = true;
    document.addEventListener("input", e => { if (e.target.id === "tmD") { TM.d = +e.target.value; tmUpd(); } if (e.target.id === "tmV") { TM.v = +e.target.value; tmUpd(); } });
    document.addEventListener("click", e => { if (e.target.closest("#tmPlay")) { TM.o ? tmStop() : tmStart(); } });
    setInterval(() => { if (TM.o && !document.getElementById("tmToy")) tmStop(); const c = document.getElementById("tmC"); if (c && !c.dataset.drawn) { c.dataset.drawn = "1"; TM.hov = tmHov(); tmPadDraw(); } }, 300);
    const inPad = e => e.target.closest && e.target.closest("#tmPad");
    const tmPos = e => { const r = document.getElementById("tmPad").getBoundingClientRect(); const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / (r.height - TMKB)));
      TM.d = Math.round(tmD(x) * 10) / 10; TM.v = Math.round(y * 30 * 2) / 2; const a = document.getElementById("tmD"), b = document.getElementById("tmV"); if (a) a.value = TM.d; if (b) b.value = TM.v; };
    const ready = () => AC && AC.state === "running";
    document.addEventListener("pointerdown", e => { if (!inPad(e)) return; e.preventDefault(); const p = document.getElementById("tmPad"); p.focus(); p.setPointerCapture(e.pointerId); TM.down = true; tmPos(e); if (!TM.o) tmStart(); tmUpd(); });
    document.addEventListener("pointermove", e => { if (!inPad(e) && !TM.down) return; TM.inside = !!inPad(e); tmPos(e); if (!TM.o && (TM.down || (TM.hov && e.pointerType !== "touch" && ready()))) tmStart(); tmUpd(); });
    document.addEventListener("pointerup", e => { if (!TM.down) return; TM.down = false; if (!(TM.hov && e.pointerType !== "touch" && inPad(e))) tmStop(); tmPadDraw(); });
    document.addEventListener("pointerout", e => { if (inPad(e) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("#tmPad")) && !TM.down && TM.hov) { tmStop(); tmPadDraw(); } });
    document.addEventListener("keydown", e => { if (e.target.id !== "tmPad") return; if (e.key === " ") { e.preventDefault(); if (!e.repeat && !TM.o) tmStart(); tmUpd(); return; }
      const dx = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : 0, dy = e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0; if (!dx && !dy) return; e.preventDefault();
      TM.d = Math.max(2, Math.min(60, Math.round((TM.d + dx * (e.shiftKey ? .2 : 1)) * 10) / 10)); TM.v = Math.max(0, Math.min(30, TM.v + dy * 2)); const a = document.getElementById("tmD"), b = document.getElementById("tmV"); a.value = TM.d; b.value = TM.v; tmUpd(); });
    document.addEventListener("keyup", e => { if (e.target.id === "tmPad" && e.key === " ") { tmStop(); tmPadDraw(); } });
    window.addEventListener("resize", () => tmPadDraw());
  }
  const btn = (label, attrs) => `<button class="play" ${Object.entries(attrs).map(([k, v]) => `data-${k}="${v}"`).join(" ")}><span aria-hidden="true">▶ </span>${label}</button>`;
  const stopBtn = `<button class="play" data-px="stop"><span aria-hidden="true">■ </span>Stop</button>`;
  const row = (...b) => `<div class="lbtns">${b.join("")}</div>`;

  // ---------- facts ----------
  const FACTS = [
    ["Two tones at 440 Hz and 444 Hz produce how many beats per second?", "4", ["2", "8", "440"], "The beat rate is the difference between the frequencies."],
    ["The chorus effect imitates…", "many slightly out-of-tune, out-of-time copies of a sound, as in a choir", ["an echo", "distortion", "a single pure tone"], "It mixes the sound with copies through short, slowly changing delays."],
    ["A Shepard tone seems to rise forever because…", "its octave components fade out at the top as new ones fade in at the bottom", ["it really rises forever", "it gets louder", "it speeds up"], "Pitch class circles round while pitch height stays ambiguous."],
    ["The tritone paradox, discovered by Diana Deutsch, shows that…", "listeners disagree about whether a tritone between Shepard tones rises or falls", ["tritones are always heard rising", "nobody can hear tritones", "tritones are consonant"], "The heard direction depends on the notes and on the listener."],
    ["Pitch is mainly how we hear a sound's…", "frequency (vibrations per second)", ["loudness", "duration", "timbre"], "More vibrations per second → a higher pitch."],
    ["Frequency is measured in…", "hertz (Hz): cycles per second", ["decibels", "cents", "beats per minute"], "Loudness is measured in decibels; cents measure small pitch differences."],
    ["The usual tuning standard today is…", "A4 = 440 Hz", ["C4 = 440 Hz", "A4 = 432 Hz", "A4 = 415 Hz"], "Some orchestras tune a little higher (442–443 Hz); Baroque ensembles often use A = 415 Hz."],
    ["The range of human hearing is roughly…", "20 Hz to 20,000 Hz", ["200 Hz to 2,000 Hz", "1 Hz to 1,000 Hz", "50 Hz to 100,000 Hz"], "The upper limit drops with age and noise exposure."],
    ["Going up an octave…", "doubles the frequency", ["adds 12 Hz", "adds 100 Hz", "halves the frequency"], "A3 = 220, A4 = 440, A5 = 880."],
    ["Two tones in the frequency ratio 3:2 make…", "a perfect 5th", ["an octave", "a major 3rd", "a perfect 4th"], "For example 200 Hz and 300 Hz."],
    ["In equal temperament, each semitone multiplies the frequency by…", "the 12th root of 2 (about 1.0595)", ["1.5", "2", "1.1"], "Twelve equal semitones make exactly one octave (×2)."],
    ["A cent is…", "a hundredth of an equal-tempered semitone", ["a tenth of a hertz", "a hundredth of an octave", "one vibration"], "1200 cents = one octave."],
    ["Overtones (harmonics) are…", "the higher frequencies that sound along with the fundamental", ["echoes", "the loudest note in a chord", "notes played by other instruments"], "Most musical tones contain partials at 2, 3, 4… times the fundamental."],
    ["What mostly makes a flute and a violin sound different on the same note?", "the different strengths of their overtones (and how the sound starts and changes)", ["their frequency", "their loudness", "their key"], "This tone color is called timbre."],
    ["The 2nd partial of the harmonic series is…", "an octave above the fundamental", ["a 5th above", "a major 3rd above", "the same pitch"], "Partial 1 is the fundamental; partial 2 = ×2."],
    ["Which partial is the first to sound a major 3rd (two octaves up)?", "the 5th", ["the 3rd", "the 4th", "the 7th"], "On C2: C2 C3 G3 C4 E4 — E4 is the 5th partial."],
    ["Absolute (perfect) pitch is…", "the ability to name or sing a pitch without a reference note", ["singing perfectly in tune", "hearing very high frequencies", "naming intervals"], "It's rare, and more common in people who began musical training very young."],
    ["Relative pitch is…", "hearing pitches by their relationships (intervals, scale degrees)", ["naming notes with no reference", "tuning by machine", "hearing only octaves"], "It's what most musicians use, and it can be trained at any age."],
    ["Many people without absolute pitch still…", "remember familiar recordings close to their original key", ["can't remember any pitches", "hear all music a 5th low", "need a tuning fork to sing"], "Long-term pitch memory is common, even when note names are not."],
    ["The voice makes pitch with…", "the vocal folds vibrating in the larynx", ["the tongue", "the lungs vibrating", "the teeth"], "Air from the lungs sets the folds vibrating; tension and length set the pitch."],
    ["Vowels (ah, ee, oo) differ because…", "the throat and mouth shape boost different overtone regions (formants)", ["they have different fundamental frequencies", "of the vocal folds' length", "of breath pressure"], "You can sing different vowels on the same pitch."],
    ["A string's pitch rises when it is…", "shorter, tighter or lighter", ["longer", "looser", "heavier"], "Stopping a string on a fingerboard shortens it."],
    ["On wind instruments, the pitch is mostly set by…", "the length of the vibrating air column", ["the size of the bell", "the player's lung size", "the instrument's color"], "Holes and valves change the effective length; overblowing jumps to higher partials."],
    ["Bells, drums and bars usually have…", "inharmonic overtones (not whole-number multiples)", ["no overtones", "only the fundamental", "exactly the harmonic series"], "That's why many percussion sounds have an unclear pitch."],
    ["A sine wave has…", "no overtones: just the fundamental", ["only odd overtones", "all overtones", "random overtones"], "Square waves have odd harmonics; sawtooth waves have all harmonics."],
    ["Subtractive synthesis starts with a rich waveform and…", "filters out some of its overtones", ["adds sine waves one by one", "records a real instrument", "adds reverb"], "Additive synthesis builds a tone from sine waves instead."],
    ["MIDI note number 69 is…", "A4 (440 Hz)", ["middle C", "A0", "C5"], "Middle C (C4) is MIDI note 60."],
    ["Pulses (clicks) repeating faster than about 20 per second are heard as…", "a pitch", ["a slower rhythm", "silence", "a chord"], "Below that we hear separate events: rhythm. Above it they fuse into a tone."],
    ["Two pulse streams in the ratio 3:2 (like a three-against-two polyrhythm), sped up into the audible range, sound…", "a perfect 5th", ["an octave", "a major 3rd", "a unison"], "The ratio of the rhythms becomes the ratio of the frequencies."],
    ["Two tones a few hertz apart (440 and 443 Hz) produce…", "beats: a wavering loudness 3 times a second", ["a perfect 5th", "a new octave", "silence"], "Tuners and players use beats to tune unisons and octaves."],
  ];

  // ---------- drills ----------
  const PAIRS = [["2/1", "P8"], ["3/2", "P5"], ["4/3", "P4"], ["5/4", "M3"], ["6/5", "m3"], ["5/3", "M6"], ["8/5", "m6"], ["9/8", "M2"], ["3/1", "P12 (octave + 5th)"]];
  const INT_NAME = { P8: "octave", P5: "perfect 5th", P4: "perfect 4th", M3: "major 3rd", m3: "minor 3rd", M6: "major 6th", m6: "minor 6th", M2: "major 2nd", "P12 (octave + 5th)": "octave + 5th (12th)" };
  const SERIES = ["C2", "C3", "G3", "C4", "E4", "G4", "B♭4 (flat)", "C5", "D5", "E5", "F♯5 (flat)", "G5", "A5 (flat)", "B♭5 (flat)", "B5", "C6"];
  const SER_INT = { 2: "an octave", 3: "an octave and a 5th", 4: "two octaves", 5: "two octaves and a major 3rd", 6: "two octaves and a 5th", 8: "three octaves" };
  function make(mode, H) {
    if (mode === "freq") {
      const r = Math.random();
      if (r < .35) { const n = H.rnd([-2, -1, 1, 2]), base = H.rnd(n < 0 ? [220, 440, 880] : [55, 110, 220]), f = base * Math.pow(2, n), name = { 55: "A1", 110: "A2", 220: "A3", 440: "A4", 880: "A5" }[base];
        return H.mc(`${name} is ${base} Hz. What is the frequency ${Math.abs(n) === 1 ? "an octave" : "two octaves"} ${n > 0 ? "higher" : "lower"}?`, `${f} Hz`, [f * 2, f / 2, base + 12 * n, base + 100 * n, f * 1.5].map(x => `${+x.toFixed(2)} Hz`), `Each octave ${n > 0 ? "doubles" : "halves"} the frequency: ${base} → ${f} Hz.`, { fig: row(btn(`${base} Hz`, { px: "tone", f: base }), btn(`${f} Hz`, { px: "tone", f })) }); }
      if (r < .7) { const [rt, iv] = H.rnd(PAIRS.slice(0, 8)), [a, b] = rt.split("/").map(Number), base = H.rnd([100, 110, 120, 150, 200]), fl = base * b, fh = base * a;
        return H.mc(`Two tones sound at ${fl} Hz and ${fh} Hz. What interval do they make?`, INT_NAME[iv], PAIRS.slice(0, 8).map(p => INT_NAME[p[1]]), `${fh} : ${fl} = ${a} : ${b}, the ratio of ${RAT[rt]}.`, { fig: row(btn("Hear them", { px: "pair", hz: `${fl} ${fh}` })) }); }
      const f = H.rnd([220, 261.63, 300, 330, 440]), [rt, iv] = H.rnd(PAIRS.slice(0, 5)), [a, b] = rt.split("/").map(Number), ans = +(f * a / b).toFixed(1);
      return H.mc(`What frequency is a pure (just) ${INT_NAME[iv]} above ${f} Hz?`, `${ans} Hz`, [f * 2, f * 1.5, f * 4 / 3, f * 1.25, f * 1.2, f + 100].map(x => `${+x.toFixed(1)} Hz`), `${INT_NAME[iv]} = ${a}:${b}, so ${f} × ${a}/${b} = ${ans} Hz.`);
    }
    if (mode === "series") {
      const n = 2 + Math.floor(Math.random() * 7), r = Math.random();
      if (r < .55) return H.mc(`In the harmonic series on C2, what is partial ${n}?`, SERIES[n - 1], SERIES.slice(1, 10).filter((_, i) => i + 2 !== n), `Partials 1–10 on C2: ${SERIES.slice(0, 10).join(", ")}. Partial n vibrates n times as fast as the fundamental.`, { fig: row(btn(`Partials 1–${n}`, { px: "series", f: 65.41, n })) });
      if (r < .8) { const f = H.rnd([55, 100, 110, 200]), ans = f * n; return H.mc(`A string's fundamental is ${f} Hz. What is the frequency of its ${n}${["", "st", "nd", "rd"][n] || "th"} partial?`, `${ans} Hz`, [f * (n - 1), f * (n + 1), f + n, f * n * 2].map(x => `${x} Hz`), `Partial ${n} = ${n} × ${f} = ${ans} Hz.`); }
      const k = H.rnd(Object.keys(SER_INT)); return H.mc(`How far above the fundamental is partial ${k}?`, SER_INT[k], Object.values(SER_INT), `Partial ${k} is ${k} times the fundamental's frequency.`);
    }
    if (mode === "pulse") {
      const [rt, iv] = H.rnd(PAIRS.slice(0, 7)), [a, b] = rt.split("/").map(Number);
      if (Math.random() < .5) return H.mc(`Listen to the two pulse streams: ${a} pulses against ${b}. Then hear them sped up until they become tones. What interval do they make?`, INT_NAME[iv], PAIRS.slice(0, 7).map(p => INT_NAME[p[1]]), `${a} against ${b} is the ratio ${a}:${b}: ${RAT[rt]}. Speeding up a polyrhythm doesn't change the ratio, only whether we hear it as rhythm or pitch.`,
        { fig: row(btn(`Slow (${a} against ${b})`, { px: "polyslow", r: rt, lo: b === 1 ? 1.5 : 1.2 }), btn("Speed up", { px: "poly", r: rt, lo: 1.2, hi: 140, s: 9 }), stopBtn) });
      const lo = H.rnd([100, 120, 150, 200]), hi = lo * a / b;
      return H.mc(`One stream of clicks repeats ${lo} times a second; another repeats ${hi} times a second. What interval do you hear?`, INT_NAME[iv], PAIRS.slice(0, 7).map(p => INT_NAME[p[1]]), `${hi} : ${lo} = ${a} : ${b}: ${RAT[rt]}.`, { fig: row(btn("Hear the clicks", { px: "polyfast", r: rt, hi: lo }), stopBtn) });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y);
  }

  function reference(H) {
    return `<ul><li><b>Frequency</b> (Hz) = vibrations per second; higher frequency → higher pitch. A4 = 440 Hz; hearing spans about 20–20,000 Hz.</li>
      <li><b>Octave</b> = ×2. <b>Just intervals:</b> 3:2 P5, 4:3 P4, 5:4 M3, 6:5 m3, 5:3 M6, 8:5 m6, 9:8 M2. <b>Equal temperament:</b> semitone = ×1.0595 (100 cents).</li>
      <li><b>Harmonic series</b> on C2: ${SERIES.slice(0, 10).join(", ")}…</li>
      <li><b>Absolute pitch:</b> naming a pitch without a reference. <b>Relative pitch:</b> hearing relationships; trainable.</li>
      <li><b>Voice:</b> vocal folds set the pitch; the vocal tract's formants shape vowels. <b>Strings:</b> shorter, tighter, lighter = higher. <b>Winds:</b> air-column length. <b>Percussion:</b> often inharmonic overtones.</li>
      <li><b>Synthesis:</b> sine (no overtones), triangle and square (odd harmonics), sawtooth (all harmonics); additive, subtractive, FM, sampling. MIDI 69 = A4, 60 = C4.</li>
      <li><b>Pulses → pitch:</b> above about 20 per second, clicks fuse into a tone; a polyrhythm's ratio becomes an interval.</li></ul>`;
  }

  const seriesSpec = { type: "score", clefs: ["treble", "bass"], time: null, vf: "C", sig: {}, final: false, minBar: 420, bars: [{ t: [[{ k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }, { k: ["C4"], d: "q", ly: "4" }, { k: ["E4"], d: "q", ly: "5" }, { k: ["G4"], d: "q", ly: "6" }, { k: ["B♭4"], d: "q", ly: "7 (flat)" }, { k: ["C5"], d: "q", ly: "8" }, { k: ["D5"], d: "q", ly: "9" }, { k: ["E5"], d: "q", ly: "10" }]], b: [[{ k: ["C2"], d: "q", ly: "1" }, { k: ["C3"], d: "q", ly: "2" }, { k: ["G3"], d: "q", ly: "3" }, { k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }, { k: [], d: "q", ghost: true }]] }] };

  // ---------- turntables: two decks playing the same loop; matching their speed matches tempo and pitch ----------
  // The decks live in assets/turntables.js (window.SATT), shared with the Multitrack Studio; build_trainers.py adds its script tag to this page.
  // Deck B starts a few percent off; a record sent from the Groove Maker shows up in each deck's Record menu.
  let ttDeck = null;
  function ttMount() {
    const host = document.getElementById("ttHost"); if (!host || host.dataset.on) return; host.dataset.on = "1";
    const go = () => { if (ttDeck) ttDeck.destroy(); ttDeck = window.SATT.mount(host, { ctx: ac, eager: false, sources: async () => { const g = await window.SATT.fromGrooveMaker(ac()); return g ? [g] : []; } }); };
    if (window.SATT) return go();
    const s = document.createElement("script"); s.src = "assets/turntables.js"; s.onload = go; s.onerror = () => { host.innerHTML = '<p class="lnote">The turntables could not load. Check your connection and reload the page.</p>'; }; document.head.appendChild(s);
  }
  function ttHTML() { setTimeout(ttMount, 0); return '<div class="tt-host" id="ttHost"></div>'; }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "What is pitch?", kick: "Vibration and frequency", render: () => `${BIG("wave", `Sound is the sensation of <strong>vibrations</strong>, whether from a string, a column of air, the vocal cords or a loudspeaker cone moving back and forth, pushing the air into waves of higher and lower pressure.`)}<p>When the vibration repeats regularly, we hear a <b>pitch</b>.</p>
      <p>The number of vibrations per second is the <b>frequency</b>, measured in <b>hertz</b> (Hz) — more vibrations per second sound higher. People hear roughly from 20 Hz (a deep rumble) to 20,000 Hz (a faint hiss), though the top of that range drops with age. A piano runs from about 27.5 Hz to 4,186 Hz.</p>
      <p>Today most musicians tune to <b>A4 = 440 Hz</b> (the A above middle C), which is a convention, not a law of nature. Many orchestras tune to 442 or 443 Hz, and som historic ensembles use A = 415 Hz, noticeably lower.</p>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/NzP7WlFNqWE?start=20" title="Pitch Explained: Music Theory 101, from Gig Based Learning (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      ${row(btn("110 Hz", { px: "tone", f: 110 }), btn("220 Hz", { px: "tone", f: 220 }), btn("440 Hz", { px: "tone", f: 440 }), btn("880 Hz", { px: "tone", f: 880 }), btn("1760 Hz", { px: "tone", f: 1760, a: .12 }))}
      <p class="lnote">Each button is twice the frequency of the one before. Turn your volume down before you start.</p>
      <h3>Choose your own pitches</h3>
      <div class="pcbox">
        <div class="pcrow">${[1, 2, 3].map((n, i) => `<span class="pcf pct"><input type="checkbox" id="pcOn${n}" ${i < 2 ? "checked" : ""} aria-label="Play tone ${n}"><input type="number" id="pcF${n}" min="10" max="22000" step="0.01" value="${[440, 660, 550][i]}" aria-label="Tone ${n} frequency in hertz"> Hz</span>`).join("")}
          <label class="pcf">Wave <select id="pcW"><option>sine</option><option>triangle</option><option>square</option><option>sawtooth</option></select></label></div>
        <div class="pcrow">${btn("Play together", { px: "custom" })}${btn("One by one", { px: "custom", seq: 1 })}${stopBtn}</div>
        <div class="pcrow"><label class="pcf">Example <select id="pcEx">${[["A major triad on A3 (just)", "220,275,330"], ["Beating unison: 440 and 442", "440,442"], ["Out-of-tune 5th: 200 and 302", "200,302"], ["Baroque, modern and orchestral A", "415,440,442"], ["Lowest piano note (27.5 Hz)", "27.5"], ["Highest piano note (4186 Hz)", "4186"], ["The “mosquito tone” (17,400 Hz)", "17400"], ["Hearing check: 8, 12 and 15 kHz", "8000,12000,15000"]].map(([l, v]) => `<option value="${v}">${l}</option>`).join("")}</select></label><button class="play" type="button" id="pcExGo"><span aria-hidden="true">▶ </span>Load</button></div>
        <div class="pcrow"><label class="pcf">Triad on <input type="number" id="pcBase" min="20" max="5000" step="0.01" value="220" aria-label="Lowest note of the triad in hertz"> Hz</label><select id="pcQ" aria-label="Kind of triad">${["major (just 4:5:6)", "minor (just 10:12:15)", "major (equal-tempered)", "minor (equal-tempered)", "diminished", "augmented"].map(q => `<option>${q}</option>`).join("")}</select><button class="play" id="pcTri" type="button"><span aria-hidden="true">▶ </span>Load</button></div>
        <p class="lnote">Tick up to three tones and set their frequencies, or load an example or a triad (it fills in the tones and plays them).</p>
      </div>
      <p class="lnote">The <strong>mosquito tone</strong> (around 17 kHz) is easy for most children and teenagers to hear, but most adults lose hearing that high with age, a change called <em>presbycusis</em>. Keep the volume low when trying very high or very low tones, and stop if anything is uncomfortable. Laptop and phone speakers may not reproduce the lowest tones at all.</p>` },
    { title: "Octaves, ratios and cents", kick: "Pitch is multiplication", render: () => `${BIG("stairs", `We hear pitch <b>proportionally</b>.`)}<p>Doubling a frequency always sounds an <b>octave</b> higher, whether you go from 110 to 220 Hz or from 1000 to 2000 Hz. So 110 Hz → 220 Hz sounds as big a step as 440 Hz → 880 Hz, even though the second gap is four times as many hertz.</p>
      <p>Other simple ratios make the other consonant intervals:</p>
      <div class="ltable-wrap"><table class="ltable"><caption>Simple ratios</caption><thead><tr><th scope="col">Ratio</th><th scope="col">Interval</th><th scope="col">Example</th><th scope="col">Hear it</th></tr></thead><tbody>
      ${[["2 : 1", "octave", "200 → 400 Hz", "200 400"], ["3 : 2", "perfect 5th", "200 → 300 Hz", "200 300"], ["4 : 3", "perfect 4th", "300 → 400 Hz", "300 400"], ["5 : 4", "major 3rd", "200 → 250 Hz", "200 250"], ["6 : 5", "minor 3rd", "250 → 300 Hz", "250 300"]].map(([r, i, e, fs]) => `<tr><td>${r}</td><td>${i}</td><td>${e}</td><td>${btn(i, { px: "pair", hz: fs })}</td></tr>`).join("")}</tbody></table></div>
      <p>Pianos and most fixed-pitch instruments use <b>equal temperament</b>: the octave is split into 12 equal semitones, each multiplying the frequency by the 12th root of 2 (about 1.0595). Equal-tempered 5ths and 3rds are a little off the simple ratios, so every key sounds equally (slightly) impure. Small pitch differences are measured in <b>cents</b>: 100 cents to an equal-tempered semitone, 1200 to the octave.</p>
      ${etFig()}
      ${row(btn("Pure major 3rd: 200 + 250 Hz", { px: "hpair", hz: "200 250" }), btn("Equal-tempered major 3rd: 200 + 252 Hz", { px: "hpair", hz: "200 251.98" }))}` },
    { title: "Beats and the chorus effect", kick: "Almost in tune", render: () => `${BIG("wave", `When two tones are <b>almost</b> the same frequency, their waves drift in and out of phase.`)}<p>When the peaks align, they reinforce each other; half a cycle later they cancel. This pulsation of loudness is called <b>beats</b>, and the number of beats per second equals the <b>difference</b> between the two frequencies.</p>
      ${wavesFig()}
      ${row(btn("440 + 440 Hz (no beats)", { px: "beats", f: 440, df: 0 }), btn("440 + 441 (1 per second)", { px: "beats", f: 440, df: 1 }), btn("440 + 443 (3 per second)", { px: "beats", f: 440, df: 3 }), btn("440 + 447 (7 per second)", { px: "beats", f: 440, df: 7 }))}
      <p>Musicians use beats to tune: slow beats mean nearly in tune, and the beats vanish when the pitches match. Beats also appear between <b>overtones</b>: in a slightly mistuned 5th (200 and 302 Hz), the 3rd partial of the lower note (600) and the 2nd partial of the upper (604) beat 4 times a second. That is why piano tuners and string players can tune 5ths, 4ths and octaves so precisely by ear, and why equal-tempered 3rds and 5ths beat slightly on a piano.</p>
      ${partialFig()}
      ${row(btn("Pure 5th: 200 + 300 Hz", { px: "hpair", hz: "200 300" }), btn("Mistuned 5th: 200 + 302 Hz (beats)", { px: "hpair", hz: "200 302" }))}
      <h3>Try it: tune by ear</h3>
      <p>Tuners and string players tune by making the beats go away. Pick an interval, press Play, and slide the upper note until the sound stops wobbling.</p>
      ${tuToy()}
      <h3>The chorus effect</h3>
      <p>Slow, gentle beating between slightly different copies of the same sound is what makes a choir or a string section sound rich: no two singers or players are ever exactly in tune or in time. The audio <b>chorus effect</b> imitates this: it mixes a sound with copies passed through very short delays whose length slowly wobbles, so each copy is a tiny bit sharp, then flat, then late, then early. Instead of one steady beat you hear a shimmering, widened sound.</p>
      ${row(btn("Plain tone", { px: "chorus", f: 220, mode: "dry" }), btn("Two copies detuned slightly (steady beating)", { px: "chorus", f: 220, mode: "detune" }), btn("Chorus effect (wobbling copies)", { px: "chorus", f: 220, mode: "chorus" }))}` },
    { title: "Overtones", kick: "The harmonic series", render: (H, k, U) => `${BIG("wave", `A string or air column doesn't vibrate at just one frequency.`)}<p>It vibrates as a whole, and also in halves, thirds, quarters and so on, all at once. The whole-length vibration gives the <b>fundamental</b>; the others give <b>overtones</b> (also called harmonics or upper partials) at 2, 3, 4, 5… times the fundamental's frequency. Together they form the <b>harmonic series</b>.</p>
      ${overtoneFig(H)}
      ${row(btn("Play partials 1–10 one by one", { px: "series", f: 65.41, n: 10 }), btn("Add them up into one tone", { px: "build", f: 65.41, n: 10 }))}
      <p>We don't usually hear the overtones separately: they fuse into one pitch, the fundamental. But their balance decides the <b>tone color</b> (timbre). A flute's tone has weak upper partials; an oboe's or a trumpet's has strong ones; a clarinet's low notes are strong in the odd-numbered partials. The harmonic series also explains why octaves, 5ths and 4ths sound so stable: their notes share many overtones.</p>` },
    { title: "From rhythm to pitch", kick: "Pulses, polyrhythms and intervals", render: () => `${BIG("stairs", `Pitch and rhythm are the same thing at different speeds.`)}<p>A click repeated 4 times a second is a rhythm. Speed it up past about <b>20 per second</b> and the clicks fuse: you hear a buzzy tone whose pitch is the click rate.</p>
      ${row(btn("4 per second", { px: "rate", r: 4 }), btn("10", { px: "rate", r: 10 }), btn("20", { px: "rate", r: 20 }), btn("40", { px: "rate", r: 40 }), btn("110", { px: "rate", r: 110 }), btn("220", { px: "rate", r: 220 }), stopBtn)}
      ${row(btn("Sweep from 2 to 400 per second", { px: "sweep" }), stopBtn)}
      <p>Try the sweep and listen for the moment the rhythm turns into a pitch.</p>
      <h3>Polyrhythms become intervals</h3>
      <p>Now take <b>two</b> pulse streams in a simple ratio, such as 3 clicks against 2 (a 3-against-2 polyrhythm). Speed both up together, keeping the ratio. When they cross into the pitch range, the rhythm turns into an <b>interval</b>: 3 : 2 becomes a perfect 5th, 2 : 1 an octave, 5 : 4 a major 3rd.</p>
      <p><b>Game:</b> press a slow button and tap along with the polyrhythm. Then predict the interval before you press <b>Speed up</b>.</p>
      <div class="ltable-wrap"><table class="ltable"><caption>Pulse ratios</caption><thead><tr><th scope="col">Ratio</th><th scope="col">Slow</th><th scope="col">Speed up</th><th scope="col">Becomes</th></tr></thead><tbody>
      ${[["2/1", "2 against 1"], ["3/2", "3 against 2"], ["4/3", "4 against 3"], ["5/4", "5 against 4"], ["6/5", "6 against 5"]].map(([r, l]) => `<tr><td>${l}</td><td>${btn("Slow", { px: "polyslow", r, lo: 1.2 })}</td><td>${btn("Speed up", { px: "poly", r, lo: 1.2, hi: 140, s: 9 })}</td><td><details class="ldet"><summary>Reveal</summary>${RAT[r]}</details></td></tr>`).join("")}</tbody></table></div>
      ${row(btn("Out of tune: 3.03 against 2", { px: "poly", r: "303/200", lo: 1.2, hi: 140, s: 9 }), stopBtn)}
      <p class="lnote">In the out-of-tune version the slow rhythm drifts out of alignment; sped up, that drift becomes beating in a slightly sour 5th. The same arithmetic links rhythm and tuning.</p>` },
    { title: "Turntables: speed is pitch", kick: "Beatmatching two records", render: (H) => `${BIG("wave", `Speed is pitch: play a recording faster and its tempo and its pitch rise together, by exactly the same ratio.`)}<p>A vinyl record holds its sound in a wavy groove. Spin it faster and everything in the groove arrives sooner: the beats come closer together (a faster <b>tempo</b>) and every vibration is faster too (a higher <b>pitch</b>), by exactly the same ratio. On a turntable, tempo and pitch are one control.</p>
      <p>DJ turntables call that control the <b>pitch</b> fader, though it really changes speed, usually by up to ±8%. Since a semitone is a frequency ratio of about 1.06, speeding a record up by 6% raises it almost exactly a semitone, and the tempo rises 6% with it. Play a 33⅓ rpm record at 45 rpm and it runs 35% fast, about 5 semitones higher: a little more than a perfect 4th, and a lot more chipmunk.</p>
      <p>To <b>beatmatch</b>, a DJ adjusts one turntable's pitch fader until its tempo matches the other, then nudges the platter to line up the beats. When the speeds are close but not equal, the two records drift slowly in and out of step: the same thing as the beating between two almost-matching pitches in step 3, slowed down to the scale of drum hits. (DJ software with “key lock” stretches time without changing pitch; a turntable can't.)</p>
      ${TIP("hand", `<b>Try it:</b> both decks play the same record, but deck B's speed is off. Move B's pitch fader until the tempos match (the drums stop drifting apart and the bass and riff sound in tune), then line up the beats: hold the nudge buttons, or grab a platter with the mouse or your finger and push it, drag it back, or scratch. Headphones help: deck A is a little to the left, B to the right.`)}
      <p>The mixer between the decks works like a DJ's: each deck has high, mid and low EQ (pull one all the way down to cut that band out), a filter that sweeps away the lows or the highs, a mute button and a volume fader with a level meter. The crossfader slides between deck A and deck B; the <b>scratch curve</b> makes it cut in almost at once, for chopping a scratch on and off. Each deck can also start and stop on its own, play in reverse, jump back to a cue point, or switch between 33⅓ and 45 rpm.</p>
      <p>To spin your own music, press <b>Import</b> on a deck to load an audio file onto that deck, or <b>Import to both decks</b> (you can also drop a file on a deck). Or build a beat in the <a href="groove-maker.html">Groove Maker</a> and choose <b>Send to turntables</b>; it appears in each deck's Record menu. The <a href="multitrack-studio.html">Multitrack Studio</a> has the same turntables and can record what you play into an audio track.</p>
      ${ttHTML()}
      ${TIP("wave", `<b>Same idea: the Doppler effect.</b> When a car with its horn on drives toward you, each sound wave starts a little closer to you than the last, so the waves bunch up and reach you more often: the pitch goes up. As it drives away they spread out and the pitch drops. Like a sped-up record, every frequency shifts by the same ratio, and even the rhythm arrives a little faster. A car at about 45 mph is moving at about 6% of the speed of sound, so its horn sounds about a semitone high coming toward you and a semitone low going away: the “neeee-yowww” as it passes falls about a whole step, the same as moving a pitch fader from +6% to −6%. The difference: a turntable's change stays put, but a Doppler shift glides as the car goes by.`)}`
      + H.check("A DJ speeds up a record by 6%. What happens to its pitch?", "it rises about a semitone", ["it stays the same", "it rises an octave", "it falls about a semitone"], "On a turntable, speed changes tempo and pitch by the same ratio; 2^(1/12) ≈ 1.06.") },
    { title: "Touch-tone dialing", kick: "A history lesson: dyads on the phone line", render: () => `${BIG("stairs", `Pitch can carry information: a Touch-Tone phone sends each digit as a pair of pitches sounding together, a dyad.`)}<p>Rotary phones dialed with clicks, the same pulses as the last step but slow: dialing 5 sent five clicks down the line, and 0 sent ten. In 1963 the Bell System replaced the clicks with pitch. Its push-button <b>Touch-Tone</b> phones went on sale on November 18, 1963, starting in Carnegie and Greensburg, Pennsylvania. The first ones had just ten keys, like the ten holes of a rotary dial; <b>*</b> and <b>#</b> arrived in 1968.</p>
      <p>Each key sends a <b>dyad</b>: two pure tones at once. The four rows each have a low tone and the three columns each have a high tone, so 7 frequencies make 12 different dyads. The engineers called it <b>dual-tone multi-frequency</b> signaling (DTMF), and it's still how you press 1 for the billing department.</p>
      ${dtToy()}
      <h3>Why two tones, and why these?</h3>
      <p>The phone line also carries voices, and voices are full of pitches. If one pitch meant one digit, a caller could dial by accident just by talking or humming. Asking for exactly one low tone and one high tone at the same time makes that much less likely, and the frequencies were chosen to make it less likely still:</p>
      <ul><li>A voice's overtones line up in whole-number ratios (the harmonic series, two steps back). No high tone is within 4% of double a low tone, and no pair comes within about 3% of 2 : 1, 3 : 2, 4 : 3 or 5 : 4, so a sung note and its overtones don't fake a key. The receivers accept only about 1.5% of error, so the gap is wide enough.</li>
      <li>Within each group, each tone is about 1.105 times the one below it, roughly 1.73 half steps: between the keys of a piano.</li></ul>
      <h3>The letters</h3>
      <p>The letters on the keys come from the days when phone numbers began with an exchange name: Glenn Miller's <i>Pennsylvania 6-5000</i> (1940) is named for the Hotel Pennsylvania's number, PEnnsylvania 6-5000, which you dial as 736-5000. The first keypads left out Q and Z (7 was PRS, 9 was WXY) and printed OPER on the 0; later ones, like this payphone pad, have all 26 letters.</p>
      <p>The system actually has an eighth tone, 1633 Hz, for a fourth column of keys. Home phones and payphones never had it; it appeared as red priority keys on the U.S. military's AUTOVON phones.</p>
      <p>So the dyads are intervals, but odd ones. Try the keys on a diagonal (1, 5, 9): they share the same ratio, about 1.735, so they sound like the same interval moved up. The 3 key is almost exactly an equal-tempered minor 9th, but that isn't a simple ratio either (about 2.12 : 1). Turn off the low or the high tone to hear each half of the dyad alone.</p>` },
    { title: "Shepard tones and the tritone paradox", kick: "Endlessly rising; up or down?", render: () => `${BIG("wave", `We hear pitch two ways at once, as height and as note name (pitch class), and a sound can be built to pull the two apart.`)}<p>In 1964 the psychologist <b>Roger Shepard</b> built a tone that seems to rise forever. Each <b>Shepard tone</b> is a stack of sine waves an octave apart, with the loudest ones in the middle of the range and the highest and lowest fading to silence. Step the whole stack up a semitone at a time: the top octaves fade out while new ones fade in at the bottom, so after twelve steps you are back where you started, yet every step sounds higher.</p>
      ${row(btn("Shepard scale: endlessly rising", { px: "shep", mode: "up" }), btn("Endlessly falling", { px: "shep", mode: "down" }), stopBtn)}
      ${shepFigs().mech}
      <p>The composer and physicist <b>Jean-Claude Risset</b> extended the idea into a continuous glide, the <b>Shepard–Risset glissando</b>, and applied the same trick to tempo: a rhythm that seems to <b>accelerate forever</b> (Risset's rhythm, sometimes called the endless accelerando). Pulse layers at tempos an octave apart (each twice as fast as the last) all speed up together; the fastest layer fades out as a new slow one fades in.</p>
      ${row(btn("Shepard–Risset glissando (30 s)", { px: "shep", mode: "gliss" }), btn("Risset's endless accelerando (30 s)", { px: "shep", mode: "rhythm" }), stopBtn)}
      ${shepFigs().pole}
      <p class="lnote">The illusion works because pitch has two dimensions: <b>pitch class</b> (which note: C, D, E…) circles round, while <b>pitch height</b> (how high) is kept ambiguous by the fading octaves. Film and game composers use the same trick to build endless tension.</p>
      <h3>The tritone paradox</h3>
      <p>Play two Shepard tones a <b>tritone</b> apart (half an octave, such as C then F♯). Because each tone is an ambiguous stack of octaves, the second is exactly as far "up" as "down" from the first. Yet most people hear a clear direction, and the psychologist <b>Diana Deutsch</b> discovered in 1986 that the direction depends on <b>which</b> notes are played, and differs between listeners. People who grew up with different speech patterns (for example, in different regions or countries) tend to hear the pairs differently.</p>
      <p>Play all twelve pairs in turn (in a random order), or pick one at a time, and note whether each seems to go up or down. In the all-twelve run, answer with the buttons under the pairs and the next pair follows; if you don't answer, it moves on after a few seconds.</p>
      ${row(btn("Play all 12 pairs in turn", { px: "shep", mode: "pairs" }), stopBtn)}
      <div class="lbtns">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(pc => btn(["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"][pc] + " → " + ["F♯", "G", "A♭", "A", "B♭", "B", "C", "C♯", "D", "E♭", "E", "F"][pc], { px: "shep", mode: "pair", pc })).join("")}</div>
      ${shepFigs().tri}
      <p>Most listeners hear some pairs rising and others falling, with a turning point somewhere around the circle of pitch classes. Compare your answers with a classmate's: you may find your turning points are in different places.</p>` },
    { title: "Absolute and relative pitch", kick: "Naming notes, hearing relationships", render: () => `${BIG("stairs", `<b>Absolute pitch</b> (often called perfect pitch) is the ability to name a note, or sing a named note, with no reference tone.`)}<p>It's rare: a figure often quoted is about 1 person in 10,000 in Western countries. It's much more common among musicians who began training in early childhood, and some studies find it more often among speakers of tone languages such as Mandarin or Cantonese, where pitch distinguishes words.</p>
      <p>Absolute pitch is a <b>labeling</b> skill. People with it hear an A as "A" the way most people see red as "red". It doesn't mean singing perfectly in tune, and it can be a nuisance with transposing instruments or music tuned to A = 415 Hz.</p>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/t3Cb1qwCUvI" title="Video about absolute pitch (YouTube)" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      <p>Most people have more <b>pitch memory</b> than they think. Studies have found that people without absolute pitch, asked to sing a favorite recording from memory, often start within a semitone or two of the original key, and can tell when a familiar recording has been shifted in pitch. They remember the pitch; they just don't have names for it.</p>
      <h3>Relative pitch</h3>
      <p><b>Relative pitch</b> is hearing notes by their relationships: the interval between two notes, or a note's place in the key (its scale degree). It's what lets you recognize a tune whatever key it's in, sing in harmony, and take melodic dictation. Almost every musician relies on it, and unlike absolute pitch, it improves with practice at any age.</p>
      <p>Movable-do solfège, scale-degree numbers and interval singing are all ways of training relative pitch. The <b>Ear Training</b> app on this site practices them: sing-backs, intervals, scale degrees and dictation.</p>` },
    { title: "How voices and instruments make pitch", kick: "Sources and resonators", render: () => `${BIG("wave", `Every acoustic instrument has a <b>vibrating source</b> and something that sets its frequency.`)}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("wave")}</span><div><b>The voice</b><p>Air from the lungs sets the <b>vocal folds</b> in the larynx vibrating. Stretching and thinning the folds raises the pitch. Typical speaking pitches are around 100–125 Hz for adult men and 200–220 Hz for adult women. The throat, mouth and nose then act as a <b>resonator</b>: their shape boosts certain overtone regions, called <b>formants</b>, which is how we make different vowels on the same pitch.</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Strings</b><p>(violin, guitar, piano, harp): a string's pitch rises when it's <b>shorter, tighter or lighter</b>. Players shorten strings with their fingers; tuning pegs set the tension; low strings are thicker or wound with wire. The body or soundboard amplifies the vibration.</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Winds and brass</b><p>A vibrating <b>column of air</b> sets the pitch; its length is changed with holes, keys, valves or a slide. Air is set moving by an air jet (flute), a reed (clarinet, oboe, saxophone, bassoon) or the player's buzzing lips (brass). <b>Overblowing</b> jumps to higher partials of the same tube, which is how brass players get many notes from one valve setting.</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Percussion</b><p>Bars, plates, membranes and bells vibrate in complex patterns whose overtones usually aren't whole-number multiples (<b>inharmonic</b>). That's why many drums and cymbals have no clear pitch, and why xylophone and marimba bars are carved underneath to tune their overtones.</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Electronic instruments</b><p>An oscillator produces the vibration as an electrical signal, and a loudspeaker turns it into sound.</p></div></li></ul>` },
    { title: "Synthesizing pitch", kick: "Oscillators and filters", render: () => `${BIG("wave", `A synthesizer builds sound from <b>oscillators</b>.`)}<p>Its pitch is simply the oscillator's frequency; its tone color depends on the waveform and what is done to it next.</p>
      ${row(btn("Sine", { px: "wave", w: "sine", f: 220 }), btn("Triangle", { px: "wave", w: "triangle", f: 220 }), btn("Square", { px: "wave", w: "square", f: 220 }), btn("Sawtooth", { px: "wave", w: "sawtooth", f: 220 }))}
      <ul><li><b>Sine:</b> a pure tone with no overtones. <b>Triangle</b> and <b>square:</b> odd-numbered harmonics only (weak in the triangle, strong in the square), a hollow, clarinet-like color. <b>Sawtooth:</b> all harmonics, bright and buzzy, like brass or bowed strings.</li>
      <li><b>Subtractive synthesis</b> starts with a rich wave and removes overtones with a <b>filter</b>; sweeping the filter is the classic synth "wah". ${btn("Filter sweep on a sawtooth", { px: "filter", f: 110 })}</li>
      <li><b>Additive synthesis</b> builds a tone from sine waves, as in the Overtones step. <b>FM synthesis</b> makes one oscillator wobble another's frequency very fast, giving bell-like and electric-piano sounds. <b>Sampling</b> plays back recordings, re-pitched for each note. <b>Wavetable</b> synthesis moves through a series of stored waveforms.</li>
      <li>Digital instruments name pitches with <b>MIDI note numbers</b>: 60 = middle C, 69 = A4 = 440 Hz, one number per semitone. Frequency = 440 × 2<sup>(n − 69)/12</sup>.</li></ul>
      <h3>Try it: a mini synthesizer</h3>
      <p>Pick a preset or start from scratch. Try a sawtooth with the filter cutoff low, then raise it; add resonance for a "wah"; give it a slow attack for a pad or zero sustain for a pluck. The scope shows the waveform you're hearing.</p>
      ${synthToy()}
      <ul class="small"><li><b>Oscillators</b> make the raw wave; a second, slightly detuned oscillator beats against the first for a thicker, chorused sound.</li><li>The <b>filter</b> removes overtones above the cutoff; <b>resonance</b> boosts the overtones right at the cutoff. <b>Envelope → filter</b> opens the filter at the start of each note and lets it close as the note decays.</li><li>The <b>envelope</b> (attack, decay, sustain, release) shapes loudness over the life of a note. <b>Vibrato</b> is a slow wobble in pitch from a low-frequency oscillator (LFO).</li></ul>` },
    { title: "The curious theremin", kick: "Playing a field you can't see", render: (H) => `${BIG("layers", `Every instrument needs a way to set its pitch; the theremin sets it by the distance between the player's hand and an antenna.`)}<p>The player never touches it. A theremin is a box with a metal rod sticking up on the right and a metal loop on the left, and the sound comes from where the hands hang in the air around them.</p>
      <p>Lev Termen (Leon Theremin outside Russia) built the first one around 1920 while working on gauges for measuring gas density. Each antenna is one plate of a <b>capacitor</b>. Your body, which is grounded and full of salty water, is the other. As your hand nears the rod, the capacitance rises by a tiny amount, a fraction of a trillionth of a farad, and that is enough to change the frequency of an oscillator wired to it.</p>
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/w5qf9O6c20o?rel=0" title="Leon Theremin playing his own instrument (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>The inventor himself, Leon Theremin, playing his instrument. Watch his right hand near the pitch rod and his left hand over the volume loop, the same two controls as the TM-20 below.</figcaption></figure>
      <p>That oscillator runs at radio frequencies, far above hearing. A second oscillator holds steady at almost the same frequency. The instrument mixes the two and keeps only the <b>difference</b>, a process called heterodyning. It is the same arithmetic as the beats in step 3: two frequencies close together produce a third at the gap between them. There, the gap was a few hertz and came out as a wobble in loudness. Here, it is hundreds of hertz, so it comes out as a pitch.</p>
      <h3>Try it: the two oscillators</h3>
      ${tmToy()}
      <p>Move the right hand slowly from far to near and watch the last line of the readout. Far from the rod, a centimeter barely changes the note. Close in, the same centimeter jumps several semitones. The field is not evenly spaced like frets or keys, so a thereminist learns the positions by ear and memory, and plays in tune only by listening. The loop on the left works the same way, but its circuit turns the change into loudness: the hand approaches the loop to make the note quieter.</p>
      <h3>Play along with a drone</h3>
      <p>A <b>drone</b> is a note that just keeps sounding, like the tanpura behind an Indian raga, the low pipes of a bagpipe, or a held organ note. Turn it on with the <b>Drone</b> button, choose a note, and play the theremin over it. While the drone is on, colored lines on the pad show how each note will sound against it:</p>
      <ul class="drtry drkey">
        <li><i class="drchip" style="--c:#3ddc84"></i><b>Green, home:</b> the same note as the drone, in any octave. Right on the line, the two sounds melt into one.</li>
        <li><i class="drchip" style="--c:#4ea8ff"></i><b>Blue, strong:</b> open and solid. These lock in almost as firmly as green.</li>
        <li><i class="drchip" style="--c:#c58cff"></i><b>Purple, sweet:</b> warm and singing. These are the notes that make chords sound rich.</li>
        <li><i class="drchip" style="--c:#ff5a5a"></i><b>Red (dashed), tense:</b> they rub against the drone and seem to want to move to a neighbor.</li>
      </ul>
      <p>The readout under the controls names the color you are on, tells you how close you are to the exact spot where the sound settles, and glows green when you lock in. Some things to try:</p>
      <ul class="drtry">
        <li><b>Melt into the green line.</b> As you get close you hear a slow wobble (the beats from step 3). Make it slower and slower until it disappears. Turn off <b>Theremin vibrato</b> to hear the wobble clearly, then turn it back on.</li>
        <li><b>Visit the blue lines.</b> Notice how steady and open they sound, and how the pad glows when you land.</li>
        <li><b>Taste the purple lines.</b> Two purple lines sit close together just above the drone: one sounds brighter, the other darker. Hold each and decide which mood you like.</li>
        <li><b>Lean on a red line, then escape.</b> Hang on it, feel the pull, then glide to the nearest green or blue line. That tension and release drives a lot of music.</li>
        <li><b>Make a beautiful melodic shape.</b> Start on green, travel mostly through blue and purple (a red on the way adds spice), rise slowly to one high point, and glide back down to rest on green.</li>
        <li><b>Change the drone and do it again.</b> The colors move with the new note, so your hand has to follow your ears.</li>
      </ul>
      <h3>Play along: <i>Frère Jacques</i></h3>
      <p>Press <b>Play along</b> and play the tune on the theremin after a four-click count-in. Its first note (do) is the drone's Note and Octave, so set those first and find that note before you start. The yellow band on the pad shows where the current note is and the dashed line shows the next one, but use your ears: the bands are only a map. Each box above the readout turns green when you match its note (any octave counts) and red when you miss it. Start slowly with the guide playing along, then try the soft guide, no guide, and finally the <b>round</b>: you start, and the computer comes in two bars later with the same tune, so you have to hold your own line against it, just as singers do.</p>
      <ul class="small"><li><b>Clara Rockmore</b> made the theremin a concert instrument in the 1930s and 40s, playing the violin repertoire with a tiny, precise finger technique.</li><li>Film composers adopted it for the uncanny: Miklós Rózsa's <i>Spellbound</i> (1945) and Bernard Herrmann's <i>The Day the Earth Stood Still</i> (1951).</li><li>Robert Moog built and sold theremins before his synthesizers. The <a href="multitrack-studio.html">Multitrack Studio</a> has a theremin track you can record.</li></ul>`
      + H.check("A theremin's audible pitch is…", "the difference between two radio-frequency oscillators", ["the frequency of the antenna itself", "the speed of the player's hand", "a recording played back faster or slower"], "Heterodyning: the instrument hears only the gap between a fixed and a variable oscillator.") },
    { title: "Quick check", kick: "Before the drills", render: (H) => [0, 4, 8, 12, 17, 28].map(i => H.check(FACTS[i][0], FACTS[i][1], FACTS[i][2], FACTS[i][3])).join("") },
  ] };

  return {
    key: "silverapps-pitch-v1", lesson, make, reference,
    modes: [{ id: "freq", kicker: "Frequency and ratios" }, { id: "series", kicker: "The harmonic series" }, { id: "pulse", kicker: "Pulses into pitch" }, { id: "facts", kicker: "How pitch works" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 6, "q": "On a turntable, speeding up a record changes…", "a": "both its tempo and its pitch, by the same ratio", "w": ["only its tempo", "only its pitch", "only its volume"], "hint": "Everything in the groove arrives sooner.", "why": "Faster playback makes the beats and every vibration faster by the same proportion."}, {"s": 6, "q": "About how much faster must a record spin to sound a semitone higher?", "a": "about 6%", "w": ["about 1%", "about 50%", "twice as fast"], "hint": "A semitone is a frequency ratio of about 1.06.", "why": "2^(1/12) ≈ 1.059, so roughly 6% faster."}, {"s": 6, "q": "Two records at almost the same speed drift slowly in and out of step. That's the rhythmic version of…", "a": "beats between two almost-matching pitches", "w": ["an octave", "a key change", "the harmonic series"], "hint": "Step 3.", "why": "A small difference in rate makes a slow cycle of alignment, just as two close frequencies beat."}, {"s": 12, "q": "Why does a theremin's pitch change when the player's hand moves toward the rod?", "a": "The body forms a capacitor with the antenna, and changing that distance shifts an oscillator's frequency", "w": ["The hand blocks sound waves coming from the rod", "The rod vibrates faster when it gets warm", "The hand presses a hidden key"], "hint": "The hand and the antenna act like the two plates of something.", "why": "Hand and antenna form a capacitor; a change in capacitance retunes the variable oscillator."}, {"s": 12, "q": "Near the theremin's pitch antenna, a small hand movement…", "a": "has a bigger effect than it would farther away", "w": ["has a smaller effect", "affects only the volume", "does nothing"], "hint": "Watch the semitones-per-centimeter line in the toy.", "why": "The pitch field is uneven: it gets steeper close to the rod, so players place notes by ear."}, {"s": 1, "q": "Most orchestras and bands tune the A above middle C (A4) to about…", "a": "440 Hz", "w": ["415 Hz", "261 Hz", "1,000 Hz"], "hint": "It's a convention, not a law of nature. Baroque groups use a lower one.", "why": "A4 = 440 Hz is the usual standard. Some orchestras go a little higher (442–443); Baroque ensembles often use 415, about a semitone lower."}, {"s": 2, "q": "220 Hz to 440 Hz is an octave. What frequency is an octave above 440 Hz?", "a": "880 Hz", "w": ["660 Hz", "452 Hz", "1,320 Hz"], "hint": "We hear pitch by multiplying, not by adding.", "why": "An octave doubles the frequency: 440 × 2 = 880."}, {"s": 2, "q": "Which frequency ratio makes a perfect 5th?", "a": "3 : 2", "w": ["2 : 1", "4 : 3", "5 : 4"], "hint": "Check the table of simple ratios.", "why": "3 : 2 is the perfect 5th. 2 : 1 is the octave, 4 : 3 the perfect 4th, 5 : 4 the major 3rd."}, {"s": 2, "q": "How many cents are in one equal-tempered semitone?", "a": "100", "w": ["12", "50", "1,200"], "hint": "An octave is 1,200 cents, and equal temperament splits it into 12 equal semitones.", "why": "1,200 ÷ 12 = 100 cents."}, {"s": 3, "q": "A violinist tunes against an A and hears the beats getting slower. What's happening?", "a": "The two pitches are converging", "w": ["The pitches are moving further apart", "The string is growing louder", "The overtones are fading out"], "hint": "Beats per second equal the difference between the two frequencies.", "why": "As the difference shrinks, the beats slow down, and they stop when the pitches match."}, {"s": 4, "q": "A string's fundamental is 100 Hz. Its 3rd partial vibrates at…", "a": "300 Hz", "w": ["103 Hz", "33 Hz", "150 Hz"], "hint": "Partials are whole-number multiples of the fundamental.", "why": "Partial 3 vibrates 3 times as fast: 3 × 100 = 300 Hz."}, {"s": 4, "q": "What mostly decides whether a note sounds like a flute or an oboe?", "a": "the balance of its overtones", "w": ["its fundamental frequency", "how loudly it's played", "the key it's in"], "hint": "The overtones fuse into one pitch, but they color it.", "why": "Both can play the same pitch. The oboe's strong upper partials give it a different timbre from the flute's weak ones."}, {"s": 5, "q": "Speed up a click past about how many per second and you start to hear a pitch?", "a": "20", "w": ["2", "200", "2,000"], "hint": "It's the same number as the bottom of the human hearing range, in hertz.", "why": "Around 20 per second the clicks fuse, and the pitch you hear is the click rate."}, {"s": 7, "q": "What does each key on a touch-tone phone send?", "a": "two pitches at once, one low and one high", "w": ["one pitch for each digit", "as many clicks as the digit", "a short melody"], "hint": "Rows and columns.", "why": "Each row has a low tone and each column a high tone; a key sends its row's tone and its column's tone together, a dyad."}, {"s": 9, "q": "Absolute (perfect) pitch is the ability to…", "a": "name or sing a note with no reference tone", "w": ["sing perfectly in tune", "hear the interval between two notes", "tune an instrument by listening for beats"], "hint": "It's described in the lesson as a labeling skill.", "why": "Absolute pitch is labeling. Hearing notes by their relationships is relative pitch."}, {"s": 10, "q": "Which change raises a string's pitch?", "a": "making it shorter or tighter", "w": ["making it longer", "making it heavier", "loosening the tuning peg"], "hint": "Think about what a player's finger does on a guitar string.", "why": "Shorter, tighter or lighter strings vibrate faster, so they sound higher."}, {"s": 11, "q": "Which synthesizer waveform is a pure tone with no overtones?", "a": "sine", "w": ["square", "sawtooth", "triangle"], "hint": "The others all add harmonics: odd ones only, or all of them.", "why": "A sine wave has no overtones. Triangle and square have odd harmonics; sawtooth has all of them."}, {"s": 1, "q": "What is frequency measured in?", "a": "hertz (Hz): vibrations per second", "w": ["decibels", "beats per minute", "cents"], "hint": "Vibrations per second.", "why": "Pitch depends on frequency: cycles per second, or hertz."}, {"s": 1, "q": "Roughly what range of frequencies can people hear?", "a": "about 20 Hz to 20,000 Hz", "w": ["about 200 to 2,000 Hz", "about 1 to 100 Hz", "about 20,000 to 40,000 Hz"], "hint": "From a deep rumble to a faint hiss.", "why": "Human hearing spans roughly 20 Hz to 20,000 Hz (less at the top with age)."}, {"s": 2, "q": "Which sounds like a bigger step: 110 → 220 Hz or 440 → 880 Hz?", "a": "they sound the same: both are octaves", "w": ["110 → 220", "440 → 880", "neither is an octave"], "hint": "We hear ratios, not differences.", "why": "Both double the frequency, so both are octaves."}, {"s": 2, "q": "Which frequency ratio makes a perfect 4th?", "a": "4 : 3", "w": ["3 : 2", "2 : 1", "5 : 4"], "hint": "300 → 400 Hz.", "why": "Simple ratios make consonances: 2:1 octave, 3:2 fifth, 4:3 fourth."}, {"s": 3, "q": "Two tones at 440 and 443 Hz beat how many times a second?", "a": "3", "w": ["443", "1", "883"], "hint": "The difference.", "why": "Beats per second equal the difference in frequency."}, {"s": 3, "q": "What does the audio chorus effect imitate?", "a": "many slightly different singers or players sounding together", "w": ["an echo in a large hall", "a single pure tone", "a sudden key change"], "hint": "No two singers are exactly in tune.", "why": "Slow beating between slightly detuned copies sounds rich, like a choir."}, {"s": 4, "q": "What are overtones also called?", "a": "harmonics or upper partials", "w": ["fundamentals", "formants", "beats"], "hint": "Several names.", "why": "The overtones above the fundamental are harmonics or upper partials."}, {"s": 4, "q": "A string vibrating in halves produces which partial?", "a": "the 2nd: twice the fundamental, an octave higher", "w": ["the fundamental", "the 3rd partial", "no partial at all"], "hint": "Halves vibrate twice as fast.", "why": "Vibrating in halves gives 2× the frequency: the octave above."}, {"s": 5, "q": "Two pulse streams in a 3 : 2 ratio, sped up into the pitch range, become…", "a": "a perfect 5th", "w": ["an octave", "a major 3rd", "a tritone"], "hint": "The same ratio as the interval.", "why": "3:2 is the ratio of the perfect 5th."}, {"s": 7, "q": "How did a rotary phone dial a 5?", "a": "by sending five clicks down the line", "w": ["by sending two tones at once", "by sending a single high tone", "by sending a short melody"], "hint": "The pulses from the previous step.", "why": "Rotary dials sent one click per number (ten for 0)."}, {"s": 7, "q": "Why do touch-tone frequencies avoid simple ratios like 2:1 and 3:2?", "a": "so voices and music on the line don't fake a key", "w": ["to make the tones sound pleasant", "because phones can't play octaves", "to save electricity"], "hint": "Voices have overtones in whole-number ratios.", "why": "Harmonically unrelated pairs are unlikely to come from a voice."}, {"s": 8, "q": "How is a Shepard tone built?", "a": "a stack of sine waves an octave apart, loudest in the middle of the range", "w": ["one sine wave sweeping upward", "a chord of major triads", "white noise filtered by a resonator"], "hint": "Octaves fading in and out.", "why": "The top octaves fade out as new ones fade in at the bottom."}, {"s": 8, "q": "What makes the Shepard scale seem to rise forever?", "a": "after twelve semitone steps the stack returns to where it started", "w": ["each step gets louder", "the tempo speeds up", "the tones change instrument"], "hint": "An auditory illusion.", "why": "Every step sounds higher, yet the cycle repeats."}, {"s": 9, "q": "Relative pitch is the ability to…", "a": "hear and name the relationships between notes", "w": ["name any note with no reference", "sing louder than others", "hear frequencies above 20,000 Hz"], "hint": "Intervals, not note names.", "why": "Relative pitch hears intervals and relationships; absolute pitch names notes."}, {"s": 9, "q": "Some studies find absolute pitch more often among speakers of…", "a": "tone languages such as Mandarin or Cantonese", "w": ["languages with long words", "Latin-based languages", "languages with no vowels"], "hint": "Pitch distinguishes words.", "why": "In tone languages, pitch carries meaning."}, {"s": 10, "q": "What sets the voice's pitch?", "a": "the vibration rate of the vocal folds in the larynx", "w": ["the shape of the mouth", "the size of the lungs", "the nose"], "hint": "Source and resonator.", "why": "The folds are the source; the throat, mouth and nose shape the tone."}, {"s": 10, "q": "What are formants?", "a": "overtone regions boosted by the shape of the throat, mouth and nose", "w": ["the lowest notes of a voice", "the vocal folds", "beats between two singers"], "hint": "The resonator at work.", "why": "Formants shape vowels and tone color."}, {"s": 11, "q": "Which waveform has all harmonics and sounds bright and buzzy?", "a": "sawtooth", "w": ["sine", "triangle", "square"], "hint": "Like brass or bowed strings.", "why": "Sawtooth contains every harmonic; square and triangle only odd ones."}, {"s": 11, "q": "Subtractive synthesis starts with a rich waveform and…", "a": "filters some of its overtones away", "w": ["adds more oscillators", "speeds it up", "turns it into a sine"], "hint": "Subtract.", "why": "A filter removes overtones to shape the tone color."}];
