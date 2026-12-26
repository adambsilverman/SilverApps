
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
  // ===== Texture: monophony, heterophony, homophony, polyphony and more. Engine: build/harmony/engine.js =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  // ---------- audio kit ----------
  let AC = null, bus = null;
  function ac() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; if (!AC) AC = new C(); if (AC.state === "suspended") AC.resume(); return AC; }
  function fresh() { stemStop(); if (bus) { const o = bus; o.gain.setTargetAtTime(0, AC.currentTime, .03); setTimeout(() => o.disconnect(), 400); } bus = AC.createGain(); bus.gain.value = .9; bus.connect(AC.destination); return bus; }
  const mf = m => 440 * Math.pow(2, (m - 69) / 12);
  const PW = {};
  const pw = (k, amps) => { if (!PW[k] || PW[k].ctx !== AC) { const re = new Float32Array(amps.length + 1), im = new Float32Array(amps.length + 1); amps.forEach((a, i) => im[i + 1] = a); PW[k] = { w: AC.createPeriodicWave(re, im), ctx: AC }; } return PW[k].w; };
  const TIMB = { flute: [[1, .25, .08, .03], [.06, .9, .1], 8], clar: [[1, .02, .7, .02, .45, .02, .3, .01, .18], [.04, .9, .08], 0], oboe: [[.45, .85, 1, .8, .55, .4, .3, .2], [.03, .85, .08], 5], str: [[1, .5, .33, .25, .2, .16, .14, .12, .1, .09], [.08, .9, .12], 10], horn: [[1, .7, .45, .3, .18, .1, .06], [.05, .9, .1], 0], piano: [[1, .5, .3, .2, .12, .08, .05], [.005, 0, .25], 0], bass: [[1, .6, .3, .15, .08], [.01, .6, .08], 0], voice: [[1, .7, .5, .45, .3, .15, .1, .06], [.07, .9, .12], 9] };
  function note(tim, m, t, d, v = 1) {
    const [amps, [A, Sus, R], vib] = TIMB[tim], o = AC.createOscillator(), g = AC.createGain(); o.setPeriodicWave(pw(tim, amps)); o.frequency.value = mf(m); o.connect(g); g.connect(bus);
    if (vib) { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 5.3; lg.gain.value = vib; l.connect(lg); lg.connect(o.detune); l.start(t + .15); l.stop(t + d + .6); }
    const pk = .16 * v; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + A);
    if (tim === "piano") g.gain.setTargetAtTime(0, t + A, .5); else { g.gain.setTargetAtTime(pk * Sus, t + A, .1); g.gain.setValueAtTime(pk * Sus, t + Math.max(A, d - .02)); }
    g.gain.setTargetAtTime(0, t + Math.max(A, d), R / 3); o.start(t); o.stop(t + d + R * 3 + (tim === "piano" ? 2 : .1));
  }
  // ---------- generating short examples (4 bars of 4/4 in a major key) ----------
  const SC = [0, 2, 4, 5, 7, 9, 11];
  const dm = (tonic, d) => tonic + 12 * Math.floor(d / 7) + SC[((d % 7) + 7) % 7];   // scale degree (0-based, any octave) → MIDI
  const PROGS = [[0, 3, 4, 0], [0, 5, 4, 0], [0, 1, 4, 0], [0, 5, 3, 0]];   // every tune ends on the tonic chord
  const RHY = [[1, 1, 1, 1], [1, .5, .5, 1, 1], [2, 1, 1], [1.5, .5, 1, 1], [1, 1, 2], [.5, .5, 1, 1, 1]];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  function gen0(tonic) {
    const prog = rnd(PROGS); let d = rnd([2, 4, 7]); const mel = [];
    prog.forEach((ch, bar) => {
      const r = bar === 3 ? [2, 2] : rnd(RHY); let t = bar * 4;
      r.forEach((len, i) => { const strong = t % 1 === 0 && (t % 2 === 0 || len >= 1); const tones = [ch, ch + 2, ch + 4].map(x => ((x % 7) + 7) % 7);
        if (bar === 3 && i === r.length - 1) d = Math.abs(d - 7) < Math.abs(d) ? 7 : 0;
        else if (strong || bar === 3) { let best = d, bd = 99; for (let c = -3; c <= 10; c++) if (tones.includes(((c % 7) + 7) % 7) && Math.abs(c - d) < bd && Math.abs(c - d) > 0) { best = c; bd = Math.abs(c - d); } d = Math.random() < .3 ? best + (Math.random() < .5 ? 2 : -2) : best; if (!tones.includes(((d % 7) + 7) % 7)) d = best; }
        else d += Math.random() < .5 ? 1 : -1;
        d = Math.max(-1, Math.min(9, d)); mel.push({ t, d: len, deg: d, ch }); t += len; });
    });
    return { tonic, prog, mel };
  }
  // ---------- counterpoint checks: generate many candidates and keep the one that breaks the fewest rules ----------
  const PERF = i => i === 0 || i === 7;
  const sounding = (v, t) => v.find(n => n.t <= t && t < n.t + n.d);
  // two voices (arrays of {t, d, m}, v1 above v2): strong-beat dissonance, parallel 5ths/8ves, crossing, big leaps
  function cpCost(v1, v2, o = {}) {
    const ts = [...new Set([...v1, ...v2].map(n => n.t))].sort((a, b) => a - b); let c = 0, prev = null;
    ts.forEach(t => { const a = sounding(v1, t), b = sounding(v2, t); if (!a || !b) { prev = null; return; }
      const iv = a.m - b.m, pc = ((iv % 12) + 12) % 12, strong = t % 1 === 0;
      if (iv < 0) c += 12;
      const dis = [1, 2, 6, 10, 11].includes(pc) || (pc === 5 && !o.fourthOK);
      if (dis) c += t % 2 === 0 ? 10 : strong ? 3 : 1;   // downbeats and beat 3 must be consonant; beats 2 and 4 may carry passing dissonance
      if (strong && iv === 0) c += 3;
      if (prev && PERF(pc) && prev.pc === pc && a.m !== prev.a && b.m !== prev.b) c += 20;   // parallel (or consecutive) 5ths / octaves
      if (prev && PERF(pc) && !PERF(prev.pc) && Math.sign(a.m - prev.a) === Math.sign(b.m - prev.b) && a.m !== prev.a && Math.abs(a.m - prev.a) > 2) c += 4;   // hidden 5th/8ve with a leap on top
      prev = { pc, a: a.m, b: b.m }; });
    return c;
  }
  const leaps = v => v.slice(1).reduce((c, n, i) => { const L = Math.abs(n.m - v[i].m); return c + (L > 7 ? 6 : L > 5 ? 1 : 0) + (L === 6 ? 5 : 0); }, 0);
  const melV = g => g.mel.map(n => ({ t: n.t, d: n.d, m: dm(g.tonic, n.deg) }));
  const bassV = g => g.prog.map((ch, bar) => ({ t: bar * 4, d: 4, m: dm(g.tonic, ch) - 24 }));
  const comesV = g => melV(g).filter(n => n.t < 12).map(n => ({ t: n.t + 4, d: n.d, m: n.m - 12 }));
  // a countermelody below the tune: long notes where the tune is busy, motion where it rests; stepwise, consonant, contrary where it can be
  function counterOf(g) {
    const mv = melV(g), bv = bassV(g); let best = null;
    for (let tr = 0; tr < 120; tr++) {
      const v = []; let prevD = null;
      g.prog.forEach((ch, bar) => {
        const fast = g.mel.filter(n => n.t >= bar * 4 && n.t < bar * 4 + 4).length >= 4, pts = bar === 3 ? [0] : fast ? [0, 2] : rnd([[0, 1, 1.5, 2, 3], [0, 1, 2, 3], [0, 2, 3]]);
        pts.forEach((p, i) => { const t = bar * 4 + p, d = (pts[i + 1] ?? 4) - p, top = sounding(mv, t), tones = [ch, ch + 2, ch + 4];
          const cands = []; for (let x = -9; x <= 4; x++) { const m = dm(g.tonic, x), ct = tones.some(y => ((y - x) % 7 + 7) % 7 === 0);
            if (top && m >= top.m - 2) continue; let c = (ct ? 0 : t % 1 === 0 ? 8 : 1) + Math.random() * 1.5;
            if (prevD != null) { const L = Math.abs(x - prevD); c += L === 0 ? 2 : L === 1 ? 0 : L === 2 ? .5 : L <= 4 ? 2 : 9; }
            if (top) { const pc = ((top.m - m) % 12 + 12) % 12; if ([3, 4, 8, 9].includes(pc)) c -= 1.5; }
            if (bar === 3) c += ct && x % 7 === 0 ? 0 : 6;
            cands.push({ x, m, c }); }
          const pick = cands.sort((a, b) => a.c - b.c)[0]; prevD = pick.x; v.push({ t, d, m: pick.m }); });
      });
      const cost = cpCost(mv, v) + cpCost(v, bv, { fourthOK: true }) * .5 + leaps(v);
      if (!best || cost < best.cost) best = { v, cost };
    }
    return best.v;
  }
  // chordal homophony: four voices, a chord on every melody note, smooth inner voices, complete triads, no parallel 5ths or octaves
  function chordalOf(g) {
    const CHS = [0, 3, 4, 5, 1], pcOf = m => ((m - g.tonic) % 12 + 12) % 12;
    const cands = g.mel.map((n, ni) => {   // every acceptable voicing for this melody note, with its own cost
      const S = dm(g.tonic, n.deg), last = ni === g.mel.length - 1, list = [];
      CHS.forEach(ch => { const pcs = [ch, ch + 2, ch + 4].map(x => ((x % 7) + 7) % 7); if (!pcs.includes(((n.deg % 7) + 7) % 7) || (last && ch !== 0)) return;
        const chC = ch === n.ch ? 0 : ch === 0 || ch === 3 || ch === 4 ? 4 : 7, pm = pcs.map(x => SC[x]);
        const inR = (lo, hi) => { const r = []; for (let m = lo; m <= hi; m++) if (pm.includes(pcOf(m))) r.push(m); return r; };
        inR(g.tonic - 22, g.tonic - 8).forEach(B => { const inv = pcOf(B) === pm[0] ? 0 : pcOf(B) === pm[1] && !last ? 3 : 99; if (inv > 50) return;
          inR(Math.max(B + 3, g.tonic - 17), S - 3).forEach(T => inR(Math.max(T + 1, g.tonic - 10), S - 1).forEach(A => {
            if (S - A > 12 || A - T > 12) return; const V = [S, A, T, B];
            let c = chC + inv + (new Set(V.map(pcOf)).size < 3 ? 25 : 0);
            if (V.filter(m => pcOf(m) === pm[1]).length > 1) c += 6; if (V.filter(m => pcOf(m) === 11).length > 1) c += 40;
            list.push({ V, c }); })); }); });
      return list.length ? list : [{ V: [S, ...chordTones(g.tonic, n.ch, -1).slice(0, 2), dm(g.tonic, n.ch) - 24], c: 50 }];
    });
    const trans = (P, V) => { let c = Math.abs(V[1] - P[1]) + Math.abs(V[2] - P[2]) + Math.abs(V[3] - P[3]) * .3;
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const p1 = ((P[i] - P[j]) % 12 + 12) % 12, p2 = ((V[i] - V[j]) % 12 + 12) % 12; if (PERF(p2) && p1 === p2 && V[i] !== P[i] && V[j] !== P[j]) c += 200; }
      return c; };
    // best path through the voicings (dynamic programming), so a cadence can be prepared a chord ahead
    let row = cands[0].map(x => ({ c: x.c, back: -1 })); const backs = [row];
    for (let i = 1; i < cands.length; i++) { row = cands[i].map(x => { let best = null; cands[i - 1].forEach((p, j) => { const c = backs[i - 1][j].c + trans(p.V, x.V); if (!best || c < best.c) best = { c, back: j }; }); return { c: best.c + x.c, back: best.back }; }); backs.push(row); }
    let j = row.reduce((bi, r, i) => r.c < row[bi].c ? i : bi, 0); const out = [];
    for (let i = cands.length - 1; i >= 0; i--) { out.unshift({ t: g.mel[i].t, d: g.mel[i].d, V: cands[i][j].V }); j = backs[i][j].back; }
    return out;
  }
  // the tune itself: also check its outer voices against the bass, and (for a canon) against itself a bar later
  function gen(tonic = 60 + rnd([0, 2, -3, 5, -5]), canon) {
    let best = null;
    for (let tr = 0; tr < (canon ? 2000 : 60); tr++) { const g = gen0(tonic), mv = melV(g);
      let c = cpCost(mv, bassV(g), { fourthOK: true }) * .5 + leaps(mv);
      if (canon) c += cpCost(mv, comesV(g)) * 2;
      if (!best || c < best.c) best = { g, c }; if (c === 0) break; }
    return best.g;
  }
  const chordTones = (tonic, ch, oct) => [ch, ch + 2, ch + 4].map(x => dm(tonic, x) + 12 * oct);
  // schedule one texture; returns its length in seconds
  function render(kind, g, t0, bpm = 92) {
    const b = 60 / bpm, T = x => t0 + x * b, M = n => dm(g.tonic, n.deg);
    const melT = kind === "hetero" ? "voice" : kind === "chordal" ? "voice" : "flute";
    if (kind !== "chordal") g.mel.forEach(n => note(melT, M(n), T(n.t), n.d * b * .95));
    if (kind === "hetero") g.mel.forEach((n, i) => {   // a second performer: same tune, ornamented, slightly late
      const m = M(n) - 12 + 12, lag = .03 + Math.random() * .03, nx = g.mel[i + 1];
      if (n.d >= 1 && nx) { note("oboe", m, T(n.t) + lag, n.d * b * .45, .8); const step = nx.deg > n.deg ? -1 : 1; note("oboe", dm(g.tonic, n.deg + step), T(n.t + n.d / 2) + lag, n.d * b * .2, .7); note("oboe", m, T(n.t + n.d * .75) + lag, n.d * b * .23, .7); }
      else note("oboe", m, T(n.t) + lag, n.d * b * .95, .8); });
    if (kind === "chordal") (g.chordal || (g.chordal = chordalOf(g))).forEach(c => c.V.forEach((m, i) => note("voice", m, T(c.t), c.d * b * .95, [1.1, .7, .7, .9][i])));
    if (kind === "melacc") g.prog.forEach((ch, bar) => { const c = chordTones(g.tonic, ch, -1); note("bass", dm(g.tonic, ch) - 24, T(bar * 4), 4 * b * .9, 1.1); [0, 2, 1, 2, 0, 2, 1, 2].forEach((k, i) => note("piano", c[k], T(bar * 4 + i * .5), b * .5, .6)); });
    if (kind === "canon") g.mel.forEach(n => { if (n.t < 12) note("clar", M(n) - 12, T(n.t + 4), n.d * b * .95, .9); });
    if (kind === "free") { (g.counter || (g.counter = counterOf(g))).forEach(n => note("clar", n.m, T(n.t), n.d * b * .95, .85)); bassV(g).forEach(n => note("bass", n.m, T(n.t), n.d * b * .9, .5)); }
    return 16 * b + (kind === "canon" ? 4 * b : 0);
  }
  const KIND = { mono: "Monophony", hetero: "Heterophony", chordal: "Homophony: chordal (homorhythmic)", melacc: "Homophony: melody and accompaniment", canon: "Polyphony: imitative", free: "Polyphony: free (non-imitative)" };
  const WHY = { mono: "one unaccompanied melody", hetero: "two performers play the same tune at once, one with ornaments and slightly different timing", chordal: "all voices move together in the same rhythm, in block chords", melacc: "a clear melody over a supporting accompaniment (broken chords and bass)", canon: "a second voice enters later with the same melody", free: "two independent melodies with different rhythms and contours" };
  let SEED = {};
  function playKind(kind, key) { if (!ac()) return; fresh(); if (!SEED[key]) SEED[key] = gen(undefined, kind === "canon"); render(kind, SEED[key], AC.currentTime + .1); }
  // texture builder: layers over one tune
  const LAY = { melody: "Melody (flute)", double: "Melody doubled an octave lower (clarinet)", counter: "Countermelody (clarinet)", canon: "Canon: the melody a bar later", block: "Block chords (strings)", broken: "Broken chords (piano)", bass: "Bass line", drone: "Drone on the tonic" };
  const LS = { on: { melody: true }, g: null };
  function builderName() {
    const o = LS.on, poly = o.counter || o.canon, acc = o.block || o.broken || o.bass || o.drone;
    if (!o.melody && !Object.values(o).some(Boolean)) return "Silence";
    if (!o.melody) return "Accompaniment only (no melody)";
    if (poly) return o.canon && !o.counter ? "Polyphony (imitative)" + (acc ? " with accompaniment" : "") : "Polyphony" + (acc ? " with accompaniment" : "");
    if (acc) return o.drone && !o.block && !o.broken && !o.bass ? "Melody over a drone (often grouped with homophony)" : "Homophony (melody and accompaniment)";
    return o.double ? "Monophony (doubled in octaves: still one line)" : "Monophony";
  }
  function playBuilder() {
    if (!ac()) return; fresh(); if (!LS.g) LS.g = gen(undefined, true); const g = LS.g, b = 60 / 92, t0 = AC.currentTime + .1, T = x => t0 + x * b, o = LS.on;
    if (o.melody) g.mel.forEach(n => note("flute", dm(g.tonic, n.deg), T(n.t), n.d * b * .95));
    if (o.double) g.mel.forEach(n => note("clar", dm(g.tonic, n.deg) - 12, T(n.t), n.d * b * .95, .8));
    if (o.canon) g.mel.forEach(n => { if (n.t < 12) note("horn", dm(g.tonic, n.deg) - 12, T(n.t + 4), n.d * b * .95, .8); });
    g.prog.forEach((ch, bar) => { const c = chordTones(g.tonic, ch, -1);
      if (o.block) c.forEach(m => note("str", m, T(bar * 4), 4 * b * .95, .5));
      if (o.broken) [0, 1, 2, 1, 0, 1, 2, 1].forEach((k, i) => note("piano", c[k] + (k === 0 ? 0 : 0), T(bar * 4 + i * .5), b * .5, .55));
      if (o.bass) [0, 2].forEach(bt => note("bass", dm(g.tonic, ch) - 24 + (bt === 2 && bar % 2 ? 7 - 12 : 0), T(bar * 4 + bt), 2 * b * .9, 1));
    });
    if (o.drone) { note("str", g.tonic - 24, T(0), 16 * b, .8); note("str", g.tonic - 17, T(0), 16 * b, .6); }
    if (o.counter) (g.counter || (g.counter = counterOf(g))).forEach(n => note("clar", n.m, T(n.t), n.d * b * .95, .8));
  }
  if (!window.__txWired) { window.__txWired = true;
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-tx]"); if (!b) return; const k = b.dataset.tx;
      if (k === "kind") playKind(b.dataset.k, b.dataset.s || b.dataset.k);
      if (k === "new") { SEED = {}; LS.g = null; }
      if (k === "build") playBuilder();
      if (k === "stop") { if (ac()) fresh(); }
      if (k === "stems") stemPlay();
    });
    document.addEventListener("change", e => { const c = e.target.closest("[data-smlay]"); if (!c) return; const k = c.dataset.smlay; SM.on[k] = c.checked;
      if (SM.g[k] && AC) SM.g[k].gain.setTargetAtTime(c.checked ? 1 : 0, AC.currentTime, .03); const o = document.getElementById("smName"); if (o) o.textContent = stemName(); });
    document.addEventListener("change", e => { const c = e.target.closest("[data-lay]"); if (!c) return; LS.on[c.dataset.lay] = c.checked; const o = document.getElementById("txName"); if (o) o.textContent = builderName(); });
  }
  const btn = (label, attrs) => `<button class="play" ${Object.entries(attrs).map(([k, v]) => `data-${k}="${v}"`).join(" ")}><span aria-hidden="true">▶ </span>${label}</button>`;
  const row = (...b) => `<div class="lbtns">${b.join("")}</div>`;
  const stop = `<button class="play" data-tx="stop"><span aria-hidden="true">■ </span>Stop</button>`;
  const newTune = `<button class="play" data-tx="new">New tune</button>`;
  const builder = () => `<div class="toy"><fieldset class="txlay"><legend>Layers</legend>${Object.entries(LAY).map(([k, l]) => `<label><input type="checkbox" data-lay="${k}" ${LS.on[k] ? "checked" : ""}> ${l}</label>`).join("")}</fieldset>
    <p class="lnote">Texture: <b id="txName" aria-live="polite">${builderName()}</b></p>${row(btn("Play", { tx: "build" }), stop, newTune)}</div>`;

  const FACTS = [
    ["Musical texture describes…", "how the layers of sound combine: how many, and how they relate", ["how loud the music is", "the tone color of one instrument", "the speed of the beat"], "Texture is often compared to the weave of a fabric."],
    ["Monophony is…", "a single melodic line with no accompaniment", ["two melodies at once", "a melody with chords", "music without melody"], "Plainchant, a solo unaccompanied song, or a group singing in unison."],
    ["A choir singing one melody in octaves (men and women) is…", "still monophony", ["polyphony", "homophony", "heterophony"], "Octave doubling doesn't create a new line."],
    ["Heterophony is…", "simultaneous variations of the same melody", ["a melody with chordal accompaniment", "two different melodies", "a drone with melody"], "Found in many traditions, from Middle Eastern ensembles and Javanese gamelan to folk fiddling with a singer."],
    ["Homophony is…", "one main melody supported by accompaniment, or voices moving together in chords", ["two equally important melodies", "a single unaccompanied line", "the same melody in canon"], "Chordal (homorhythmic) homophony and melody-and-accompaniment are its two main types."],
    ["A hymn sung in four parts with all voices in the same rhythm is…", "chordal homophony (homorhythm)", ["imitative polyphony", "monophony", "heterophony"], "Block chords moving together."],
    ["Polyphony is…", "two or more independent melodic lines at once", ["one melody with chords", "one melody in octaves", "silence between phrases"], "Also called counterpoint."],
    ["A round or a canon is an example of…", "imitative polyphony", ["monophony", "chordal homophony", "heterophony"], "Each voice enters with the same melody at a delay."],
    ["An Alberti bass (low–high–middle–high broken chords) is typical of…", "melody-and-accompaniment homophony", ["monophony", "imitative polyphony", "heterophony"], "It's a classic Classical-era keyboard accompaniment."],
    ["A fugue is built mainly on…", "imitative polyphony", ["chordal homophony", "monophony", "heterophony"], "A subject enters in each voice in turn."],
    ["Describing texture as 'thin' or 'thick' refers to…", "how many layers or notes sound at once (density)", ["the tempo", "the key", "the dynamics only"], "A solo flute is thin; full orchestra with doublings is thick."],
    ["A sustained or repeated note under changing harmony or melody is…", "a drone or pedal point", ["an ostinato", "a canon", "a cadence"], "Drones are central to many traditions, such as bagpipe music and Indian classical music."],
    ["Micropolyphony, associated with György Ligeti, is…", "many dense lines blurring into a shimmering mass", ["one melody played very quietly", "a fast monophonic line", "two-part counterpoint"], "Individual lines are hard to hear; the overall texture is what is perceived."],
    ["In a typical pop arrangement, adding layers through a verse and chorus and stripping them out for a breakdown changes the…", "texture and density", ["key", "meter", "tempo"], "Builds and drops are texture changes."],
  ];
  function make(mode, H) {
    if (mode === "listen") {
      const kind = H.rnd(Object.keys(KIND)), s = "q" + Math.random().toString(36).slice(2, 8);
      return H.mc("Listen. Which texture is this?", KIND[kind], Object.values(KIND), `It's ${KIND[kind].toLowerCase()}: ${WHY[kind]}.`, { kicker: "Listen: texture", fig: row(btn("Play", { tx: "kind", k: kind, s }), stop) });
    }
    if (mode === "describe" || mode === "concepts") {
      if (Math.random() < .45) { const [q, a, w, y] = H.rnd(FACTS); return H.mc(q, a, w, y, { kicker: "Describe and define" }); }
      const D = [["A single voice sings an unaccompanied chant.", "Monophony"], ["A singer and a fiddler perform the same tune together, each decorating it differently.", "Heterophony"], ["A four-part choir sings a hymn, all voices in the same rhythm.", "Homophony"], ["A singer is accompanied by strummed guitar chords.", "Homophony"], ["Three voices sing a round, each entering a few beats after the last.", "Polyphony"], ["A violin and a cello play two different, equally important melodies at once.", "Polyphony"], ["An orchestra plays one melody in unison and octaves, with nothing else.", "Monophony"], ["A pianist plays a tune in the right hand over Alberti-bass broken chords.", "Homophony"], ["The subject of a fugue enters in one voice, then another, while the first continues.", "Polyphony"], ["Two flutes play the same melody at the same time, one adding trills and runs.", "Heterophony"]];
      const [q, a] = H.rnd(D); return H.mc(`${q} Which texture is this?`, a, ["Monophony", "Heterophony", "Homophony", "Polyphony"], { Monophony: "One line, even if doubled in unison or octaves.", Heterophony: "Simultaneous variants of one melody.", Homophony: "One main melody with accompaniment, or block chords moving together.", Polyphony: "Independent lines: imitative (rounds, canons, fugues) or free." }[a], { kicker: "Describe and define" });
    }
  }
  function reference() {
    return tbl("The four basic textures", ["Texture", "What is heard", "Examples"], [["Monophony", "one line (even in unison or octaves)", "chant, solo song, unison singing"], ["Heterophony", "variants of one melody at once", "folk ensembles, gamelan, Middle Eastern ensembles"], ["Homophony", "melody + accompaniment, or block chords", "hymns, songs with guitar or piano"], ["Polyphony", "independent lines", "rounds, canons, fugues, Renaissance motets"]]);
  }
  const ex = (k, label) => row(btn(label || "Play an example", { tx: "kind", k }), stop, newTune);
  // real-music examples (from Adam's course pages): YouTube embeds, hosted excerpts, score images
  const YT = (id, title, start) => `<div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ""}" title="${title} (YouTube)" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  const AUD = f => `<audio controls preload="none" src="assets/audio/texture/${f}.mp3" style="width:100%;margin-top:8px"></audio>`;
  const IMG = (f, alt) => `<img src="assets/img/texture/${f}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">`;
  const EXF = (cap, ...parts) => `<figure class="lfig txex">${parts.join("")}<figcaption>${cap}${/<audio\b/.test(parts.join("")) ? `<p class="note lcite fair-use" data-fair-use></p>` : ""}</figcaption></figure>`;   // fair-use note when someone else's recording is hosted here
  const SCORE = (f, label = "score (PDF)") => ` [<a href="assets/scores/texture/${f}.pdf" target="_blank" rel="noopener">${label}</a>]`;
  const { icon, BIG, CARDS, TIP } = window.LV;
  // little pictures of the four textures: each line is one musical layer
  const TXD = (k, big) => { const W = 160, Hh = 70, P = { mono: ['<path d="M6 36 C30 14 46 58 70 34 S110 18 154 38" class="tx-m"/>'],
      hetero: ['<path d="M6 36 C30 14 46 58 70 34 S110 18 154 38" class="tx-m"/>', '<path d="M8 40 C24 26 30 30 38 22 C46 52 58 50 72 38 C84 30 92 44 104 26 S132 26 154 42" class="tx-v"/>'],
      homo: ['<path d="M6 22 C30 8 46 34 70 18 S110 8 154 20" class="tx-m"/>', ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${8 + i * 18.5}" y="38" width="13" height="24" rx="3" class="tx-c"/>`)],
      poly: ['<path d="M6 18 C30 6 46 28 70 14 S110 6 154 16" class="tx-m"/>', '<path d="M6 40 C26 52 40 30 60 44 S96 56 116 36 S146 34 154 46" class="tx-p2"/>', '<path d="M6 60 C40 54 60 66 90 58 S136 52 154 62" class="tx-p3"/>'] };
    const alt = { mono: "one melodic line", hetero: "one melody with a decorated version of it at the same time", homo: "a melody on top of block chords", poly: "three independent melodic lines" }[k];
    return `<svg class="tx-svg${big ? " big" : ""}" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Picture of the texture: ${alt}">${P[k].join("")}</svg>`; };
  const TXH = (k, name, idea) => `<div class="tx-head">${TXD(k, true)}<div><span class="ly-label">${name}</span><p>${idea}</p></div></div>`;
  // "What is texture?": a real song split into stems (The Beatles, "Help!", 10-second excerpt), all looping in sync; each switch fades its layer in or out
  const STEMS = [["melody", "Lead vocal (melody)"], ["counter", "Backing vocal (counterpoint)"], ["guitar", "Guitar (strummed chords)"], ["bass", "Bass"], ["drums", "Drums"]];
  const SM = { on: { melody: true, counter: true, guitar: true, bass: true, drums: true }, buf: {}, src: [], g: {} };
  function stemName() { const o = SM.on, mel = o.melody || o.counter, two = o.melody && o.counter, acc = o.guitar || o.bass;
    if (!STEMS.some(([k]) => o[k])) return "Silence: switch on a layer";
    if (!mel && !acc) return "Rhythm alone: drums, with no pitched line";
    if (!mel) return "Accompaniment alone: chords, bass and groove, with the melody missing";
    if (!acc) return two ? "Polyphony: two independent vocal lines" + (o.drums ? " (over drums)" : "") : "Monophony: one melodic line" + (o.drums ? " (over drums)" : "");
    return two ? "Homophony (melody and accompaniment), with a polyphonic strand: the counter-melody" : "Homophony: melody and accompaniment"; }
  function stemStop() { SM.src.forEach(s => { try { s.stop(); } catch (e) {} }); SM.src = []; SM.g = {}; }
  async function stemPlay() { if (!ac()) return; const b = document.getElementById("smPlay"), A = AC; if (b) b.disabled = true;
    try { await Promise.all(STEMS.map(async ([k]) => { if (!SM.buf[k]) SM.buf[k] = await A.decodeAudioData(await (await fetch(`assets/audio/texture/help-${k}.mp3`)).arrayBuffer()); })); }
    catch (e) { if (b) b.disabled = false; return; }
    if (b) b.disabled = false; const out = fresh(), t = A.currentTime + .08;
    SM.src = STEMS.map(([k]) => { const s = A.createBufferSource(), g = A.createGain(); s.buffer = SM.buf[k]; s.loop = true; g.gain.value = SM.on[k] ? 1 : 0; s.connect(g); g.connect(out); SM.g[k] = g; s.start(t); return s; }); }
  const stemMixer = () => `<figure class="lfig txex"><div class="toy"><fieldset class="txlay"><legend>Layers</legend>${STEMS.map(([k, l]) => `<label><input type="checkbox" data-smlay="${k}" ${SM.on[k] ? "checked" : ""}> ${l}</label>`).join("")}</fieldset>
    <p class="lnote">Texture: <b id="smName" aria-live="polite">${stemName()}</b></p><div class="lbtns"><button class="play" id="smPlay" data-tx="stems"><span aria-hidden="true">▶ </span>Play (loops)</button>${stop}</div></div>
    <figcaption>The Beatles, “Help!” (John Lennon and Paul McCartney, 1965): a ten-second excerpt split into its layers. Switching a layer off while it plays takes it out of the mix.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>`;
  const lesson = { steps: [
    { title: "What is texture?", kick: "The weave of the music", render: H => `${BIG("layers", "<b>Texture</b> is the weave of the music: how many layers there are, what each one does, and how they relate.")}<p>Like the weave of a fabric, a texture can be thin or thick, transparent or dense, and it can change from moment to moment.</p>
      <ul class="tx-four">${[["mono", "Monophony", "one line"], ["hetero", "Heterophony", "one tune, decorated at once"], ["homo", "Homophony", "melody with support"], ["poly", "Polyphony", "independent lines"]].map(([k, n, d]) => `<li>${TXD(k)}<b>${n}</b><small>${d}</small></li>`).join("")}</ul><p>Musicians usually describe four basic textures: <b>monophony</b>, <b>heterophony</b>, <b>homophony</b> and <b>polyphony</b>. Hear the layers of a real song: switch each one on and off and see what the texture is called.</p>${stemMixer()}` + H.check("Texture describes…", "how layers of sound combine", ["how loud the music is", "one instrument's tone color", "the tempo"], "How many layers and how they relate.") },
    { title: "Monophony", kick: "One line", render: H => `${TXH("mono", "Monophony", "<b>One line</b>, with no accompaniment. Doubling it in unison or octaves is still one line.")}<p><b>Monophony</b> ("one sound") is a single melodic line without accompaniment: plainchant, a lullaby sung alone, a solo flute, a crowd singing in unison. Doubling the line in unison or octaves doesn't change the texture: there's still only one line.</p>${ex("mono")}
      ${EXF("<b>Monophony in real music:</b> Hildegard von Bingen (1098–1179), <i>O virtus Sapientiae</i>, a single unaccompanied melodic line, sung by Hildegard von Blingin'.", YT("C9K9PfjRjxM", "Hildegard von Bingen, O virtus Sapientiae"))}
      <p>Monophony is the oldest and most widespread texture. The earliest notated Western music, such as Gregorian chant and the songs of Hildegard of Bingen (12th century), is monophonic.</p>` + H.check("Men and women sing the same melody an octave apart. The texture is…", "monophony", ["polyphony", "homophony", "heterophony"], "Octave doubling is still one line.") },
    { title: "Heterophony", kick: "Variations at once", render: H => `${TXH("hetero", "Heterophony", "<b>One tune</b>, played or sung by several performers at once, each in their own way.")}<p><b>Heterophony</b> ("different sounds") happens when several performers play or sing the <i>same</i> melody at the same time, each in their own way: one adds ornaments, another simplifies, timing differs slightly. It's central to many traditions: Middle Eastern and Turkish ensembles, Javanese and Balinese gamelan, Japanese gagaku, Gaelic psalm singing, Irish and old-time fiddle and vocal music, and countless folk groups.</p>${ex("hetero")}
      ${TIP("ear", "<b>Listen for</b> one tune that seems to be “smeared” or decorated in one part: not two different tunes, and not chords.")}
      <h3>Heterophony in real music</h3>
      ${EXF("<b>Middle Eastern music:</b> instruments and voice follow the same melody with different embellishments. <i>Nami Nami</i>, a traditional Egyptian lullaby, performed by the ODO Ensemble.", YT("L0pQVnLIDig", "Nami Nami, ODO Ensemble"))}
      ${EXF("<b>Southeast Asian gamelan:</b> variations of a core melody are layered, from slow, plain versions to fast, elaborate ones. Gamelan from Indonesia (Genelec Music Channel, <i>Sound Tracker</i>).", YT("UEWCCSuHsuQ", "Sound Tracker, Gamelan (Indonesia)"))}
      ${EXF("<b>Appalachian fiddle tunes and Celtic music:</b> musicians play the same melody with personal flourishes. <i>Snake Chapman's Tune</i>, played by Jeff Norman.", YT("9ygk-wN1544", "Snake Chapman's Tune, Jeff Norman"))}
      ${EXF("<b>Western classical music:</b> heterophony is relatively rare but appears in both historic and modern music. A video essay from Score Circuit, starting at 2:11.", YT("kTN1y3Mx7xI", "The chaotic texture loved by the masters: Heterophony (Score Circuit)", 131))}
      ${EXF(`Adam Silverman, <i>Together</i>, performed by the BRN Duo${SCORE("silverman-together-score")}.`, YT("-m7ziVMrjxc", "Adam Silverman, Together (feat. BRN Duo)"))}
      ${EXF("David Lang, <i>sunray</i>: clarinet, vibraphone and electric guitar all play the same line, while the piano's right hand plays a busier version of it (\"shadow the vibes\").", IMG("lang-sunray.jpg", "Score excerpt of David Lang's sunray for clarinet, piano, vibraphone, electric guitar, cello and double bass in changing meters (3/8, 2/4, 5/8). The clarinet, vibraphone and electric guitar share one melody, marked legato; the piano right hand plays a running eighth-note version of it; cello and double bass hold long bass notes."), AUD("lang-sunray"))}` + H.check("A fiddler and a singer perform the same tune, the fiddler adding runs and ornaments. The texture is…", "heterophony", ["homophony", "monophony", "imitative polyphony"], "Simultaneous variants of one melody.") },
    { title: "Homophony", kick: "Melody with support", render: H => `${TXH("homo", "Homophony", "<b>One main melody</b>, supported by other parts.")}<p>Homophony comes in two main kinds:</p>
      <p><b>Chordal homophony</b> (homorhythm): all voices move together in the same rhythm, in block chords, as in a hymn or a barbershop tag.</p>${ex("chordal", "Play chordal homophony")}
      ${EXF("Frédéric Chopin, Prelude in C minor, Op. 28 No. 20: chordal homophony, block chords in both hands moving in one rhythm. Listen also for the many small moments where the melody moves slightly on its own, changing notes while the chord beneath it holds.", YT("XeX4X_1_lo0", "Chopin, Prelude in C minor, Op. 28 No. 20"))}
      <p><b>Melody and accompaniment</b>: a melody over chords that have their own rhythm: strummed guitar, block or broken piano chords, an Alberti bass, a pop band's groove.</p>${ex("melacc", "Play melody and accompaniment")}
      ${EXF("Frédéric Chopin, Prelude in E minor, Op. 28 No. 4: melody and accompaniment. A slow, nearly static melody in the right hand floats over steady repeated chords in the left hand, whose slowly sliding harmonies carry much of the expression.", YT("Hj3daBN5F-o", "Chopin, Prelude in E minor, Op. 28 No. 4"))}
      <p>Homophony dominates most popular music and much music since about 1600: a singer with a band, an aria with orchestra, a piano piece with melody in the right hand.</p>` + H.check("A singer with strummed guitar chords is…", "homophony (melody and accompaniment)", ["polyphony", "heterophony", "monophony"], "One main melody, with the guitar supporting it.") },
    { title: "Polyphony", kick: "Independent lines", render: H => `${TXH("poly", "Polyphony", "<b>Two or more independent melodies</b> at once, each with its own rhythm and shape.")}<p><b>Polyphony</b> ("many sounds"), also called <b>counterpoint</b>, combines two or more independent melodies. Each has its own rhythm and shape, yet together they make harmony.</p>
      ${CARDS([["repeat", "Imitative polyphony", "Voices enter one after another with the same melody: rounds, canons, fugues, and the points of imitation in Renaissance motets."], ["shuffle", "Free (non-imitative) polyphony", "Different melodies at once, like a countermelody against a tune, or the independent lines of a jazz ensemble or a medieval motet."]])}
      <p>Polyphony flourished in Renaissance choral music and in the works of J. S. Bach; it's also found in Dixieland jazz, in many African and Central African vocal traditions, and whenever a pop arrangement adds a real countermelody.</p>
      <h3>Before polyphony: melody over a drone</h3>
      <p>Around the world, harmony often begins with a melody over a steady <b>drone</b>: it's implied in the music of <a href="https://youtu.be/-JKNqnDYwj0" target="_blank" rel="noopener">ancient Greece</a> and heard in <a href="https://youtu.be/e70Py6kgEsc" target="_blank" rel="noopener">Indian classical music</a>, <a href="https://youtu.be/hnSNfxjrwck" target="_blank" rel="noopener">bagpipe playing</a> and Central Asian throat singing.</p>
      <h3>Early polyphony: organum</h3>
      <p>Western polyphony begins with <b>organum</b> in the Middle Ages (roughly the 9th to 13th centuries): a second voice added to a plainchant, at first doubling it in simple intervals, then growing more independent in rhythm.</p>
      ${EXF(`<b>Parallel organum</b> (9th–10th centuries): the added voice moves in parallel 4ths or 5ths with the chant. <i>Tu patris sempiternus es filius</i>, from the <i>Musica enchiriadis</i> (9th century), the first treatise with rules for polyphony.`, YT("W4rYZmEnZO8", "Parallel organum, Tu patris sempiternus, Musica enchiriadis"))}
      ${EXF(`<b>Free organum</b> (10th–11th centuries): the added voice moves note against note, using a variety of intervals and directions. <i>Dicant nunc judei</i>, from the Chartres fragment (about 11th century), the earliest fully legible practical source of composed polyphony.`, YT("SgHzH5iDcGQ", "Music of the Middle Ages: Early Organum"))}
      ${EXF(`<b>Melismatic organum</b> (11th–12th centuries): the upper voices sing long melismas over very long held notes in the lowest voice, which still carries the chant. Pérotin, <i>Sederunt principes</i> (about 1199).`, YT("PhqWgfGK1Xw", "Pérotin, Sederunt principes, with score"))}
      <h3>Polyphony in Musical Theater</h3>
      <p>A good polyphonic texture balances <b>linear independence</b> (every line has melodic interest and its own rhythm), <b>harmonic coherence</b> (the lines still make intended consonances and dissonances together) and <b>contrapuntal interaction</b> (imitation, canon, answering lines).</p>
      ${EXF(`Frank Loesser, “Fugue for Tinhorns” from <i>Guys and Dolls</i> (1950). Despite the title, it isn't a fugue: the melody that begins in bar 7 is layered against new entries as other characters join in bars 19 and 23.`, YT("BAIlVCStp3c", "Frank Loesser, Fugue for Tinhorns"))}
      <h3>Imitative polyphony: a fugue</h3>
      ${EXF(`J. S. Bach, Fugue in C minor from <i>The Well-Tempered Clavier</i>, Book I (1722)${SCORE("bach-fugue-c-minor")}. Entries of the subject in bar 1 (treble staff, down-stems), bar 3 (up-stems, a 5th higher) and bar 7 (bass staff, an octave lower), then an episode that develops fragments of the subject, and a return to the home key in bar 26.`, AUD("bach-fugue-c-minor"))}
      <h3>Free polyphony in real music</h3>
      ${EXF(`Claudio Monteverdi, “Lasciatemi morire” from the opera <i>L'Arianna</i> (1608)${SCORE("monteverdi-lasciatemi-morire")}: independent voices with different material.`, AUD("monteverdi-lasciatemi-morire"))}
      ${EXF(`Lin-Manuel Miranda, “We Don't Talk About Bruno” from <i>Encanto</i>: different melodies from different characters, sung at once.`, AUD("miranda-bruno"))}
      ${EXF(`Arvo Pärt, <i>I Am the True Vine</i> (opening): the voices work “cooperatively”, passing the melody among themselves to build one overall shape.`, AUD("part-true-vine"))}` + H.check("In a round, each voice sings the same tune but starts later. That's…", "imitative polyphony", ["chordal homophony", "heterophony", "monophony"], "Imitation at a time delay.") },
    { title: "Beyond the four types", kick: "Density, layers and change", render: H => `${BIG("spark", "Real music often <b>mixes</b> textures. The four labels are a starting point; here is more to listen for.")}
      ${CARDS([["layers", "Density", "How many notes or layers sound at once: thin ↔ thick, sparse ↔ dense."], ["stairs", "Spacing and register", "Close or wide spacing; high, middle and low layers."], ["plus", "Doubling", "The same line in unison or octaves: more weight, not more lines."], ["wave", "Drone / pedal point", "A held or repeated note under changing music."], ["repeat", "Ostinato, riff, loop", "A repeating figure that forms a layer."], ["chat", "Call and response", "Alternating leader and group (or two groups)."], ["map", "Stratification", "Contrasting layers that seem to run independently."], ["spark", "Sound mass, micropolyphony", "So many lines that they blur into one shimmering whole (Ligeti, Penderecki)."], ["arrowup", "Build-up and breakdown", "Layers added and removed to shape form, as in pop and dance music."]])}
      <h3>More polyphonic techniques</h3>
      ${EXF("<b>Hocket:</b> a single melody, or small groups of its notes, is passed back and forth between voices or instruments. Maddie Ashman, <i>Bonfire (Otherworld)</i>.", YT("puIH0MFvH2E", "Maddie Ashman, Bonfire (Otherworld)"))}
      ${EXF("<b>Antiphony:</b> two groups or voices alternate, often as call and response, sometimes placed apart in the performance space. The Edwin Hawkins Singers, <i>Oh Happy Day</i> (1969).", YT("PevFV3qAvQw", "The Edwin Hawkins Singers, Oh Happy Day"))}
      <p><b>Canon</b> (the same melody in every voice, starting at different times) is the strictest kind of imitation: sung rounds such as <i>Row, Row, Row Your Boat</i>, or in Baroque practice a melody in canon over a ground bass, like Pachelbel's Canon in D. It became a favorite tool of 20th- and 21st-century composers, especially minimalists, who often write canonic lines as close as a single division of the beat:</p>
      <div class="lfigs">${EXF("Emma O'Halloran, <i>Night Music</i> (2014), for saxophone quartet.", YT("c4RvAKi5M7M", "Emma O'Halloran, Night Music"))}${EXF("Steve Reich, <i>Proverb</i>, with score.", YT("YAWobfclhGo", "Steve Reich, Proverb"))}${EXF("Louis Andriessen, <i>Hout</i> (Wood), played by Asko|Schönberg.", YT("1FDayJX2Eq4", "Louis Andriessen, Hout, Asko|Schönberg"))}</div>
      <p>In popular music, each layer has a role: lead vocal (melody), hooks and countermelodies, pads or rhythm guitar (harmony), bass, and drums. Arrangers change the texture section by section: sparse verses, fuller choruses, a stripped-down bridge, a big final chorus.</p>` + H.check("Adding instruments for a chorus and dropping most of them for a breakdown changes the…", "texture and density", ["key", "meter", "tempo"], "That's a texture change.") },
    { title: "Quick check", kick: "Before the drills", render: H => [1, 3, 4, 6, 7, 2].map(i => { const [q, a, w, y] = FACTS[i]; return H.check(q, a, w, y); }).join("") },
  ] };
  return {
    key: "silverapps-texture-v1", lesson, make, reference,
    modes: [{ id: "listen", kicker: "Listen: texture" }, { id: "describe", kicker: "Describe and define" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 2, "q": "A solo flute plays a tune, and then a clarinet doubles it an octave lower. What's the texture now?", "a": "still monophony", "w": ["polyphony", "homophony", "heterophony"], "hint": "Doubling in unison or octaves doesn't add a line.", "why": "There's still only one melodic line, so it's monophony."}, {"s": 2, "q": "Which of these is the oldest and most widespread texture?", "a": "monophony", "w": ["homophony", "polyphony", "heterophony"], "hint": "Gregorian chant and Hildegard's songs are examples.", "why": "The earliest notated Western music is monophonic, and single-line singing is found everywhere."}, {"s": 3, "q": "Fiddlers play the same tune together, each adding their own ornaments. That's…", "a": "heterophony", "w": ["polyphony", "monophony", "homophony"], "hint": "One tune, decorated differently at the same time.", "why": "Simultaneous variations of one melody is heterophony."}, {"s": 4, "q": "A barbershop quartet sings all four parts in the same rhythm, in block chords. That's…", "a": "chordal homophony (homorhythm)", "w": ["melody and accompaniment", "imitative polyphony", "heterophony"], "hint": "All voices move together.", "why": "Same rhythm in every voice, one tune on top: chordal homophony."}, {"s": 5, "q": "A round, where voices enter one after another singing the same melody, is…", "a": "imitative polyphony", "w": ["free polyphony", "heterophony", "chordal homophony"], "hint": "Each voice copies the one before it.", "why": "A round is a canon, the strictest kind of imitative polyphony."}, {"s": 5, "q": "What was organum?", "a": "early Western polyphony: a voice added to a plainchant", "w": ["a kind of organ", "a monophonic chant", "a dance rhythm"], "hint": "It's described under “Early polyphony.”", "why": "Organum added a second voice to chant, first in parallel 4ths or 5ths, then more independently."}, {"s": 6, "q": "A repeating figure that forms a layer, like a bass riff or a loop, is called an…", "a": "ostinato", "w": ["antiphony", "hocket", "organum"], "hint": "Check the texture vocabulary table.", "why": "Ostinato, riff and loop all name a repeating figure that forms a layer."}, {"s": 6, "q": "A melody's notes are passed back and forth between voices, a few at a time. That's…", "a": "hocket", "w": ["antiphony", "doubling", "a drone"], "hint": "It's under “More polyphonic techniques.”", "why": "Hocket splits one melody between voices; antiphony alternates whole phrases between groups."}, {"s": 6, "q": "Ligeti's music packs so many lines together that they blur into a shimmer. That's called…", "a": "sound mass (micropolyphony)", "w": ["monophony", "call and response", "build-up"], "hint": "It's in the vocabulary table, with Penderecki.", "why": "So many lines that they blur into one whole: sound mass, or micropolyphony."}, {"s": 1, "q": "What does texture describe?", "a": "how the layers of a piece fit together", "w": ["how fast the music goes", "how loud the music is", "which key the music is in"], "hint": "Like the weave of a fabric.", "why": "Texture is about how many layers there are and how they relate."}, {"s": 1, "q": "What are the four basic textures?", "a": "monophony, heterophony, homophony and polyphony", "w": ["solo, duet, trio and quartet", "melody, harmony, rhythm and form", "major, minor, modal and atonal"], "hint": "Mono-, hetero-, homo-, poly-.", "why": "These four describe how the layers relate."}, {"s": 2, "q": "Men and women sing the same melody an octave apart. The texture is…", "a": "monophony", "w": ["heterophony", "homophony", "polyphony"], "hint": "Doubling doesn't add a line.", "why": "Octave doubling is still one line."}, {"s": 2, "q": "Hildegard of Bingen's chants are examples of…", "a": "monophony", "w": ["polyphony", "homophony", "heterophony"], "hint": "Single unaccompanied lines.", "why": "The earliest notated Western music is monophonic."}, {"s": 3, "q": "How is heterophony recognized?", "a": "one tune decorated differently by several performers at once", "w": ["two different tunes at once", "a melody over chords", "one voice alone"], "hint": "A smeared tune.", "why": "Heterophony is one melody, varied simultaneously."}, {"s": 3, "q": "Which tradition is heterophony central to?", "a": "Javanese and Balinese gamelan", "w": ["Bach fugues", "barbershop quartets", "Gregorian chant"], "hint": "Many ensembles worldwide.", "why": "Gamelan, Middle Eastern ensembles and fiddle music all use it."}, {"s": 4, "q": "A singer with strummed guitar chords is…", "a": "homophony (melody and accompaniment)", "w": ["polyphony", "monophony", "heterophony"], "hint": "One main melody, supported.", "why": "A melody over chords with their own rhythm is homophony."}, {"s": 4, "q": "Since about when has homophony dominated much Western music?", "a": "about 1600", "w": ["about 1000", "about 1900", "about 1400"], "hint": "Arias, songs with bands.", "why": "Homophony dominates most music since about 1600."}, {"s": 5, "q": "Voices entering one after another with the same melody make…", "a": "imitative polyphony", "w": ["free polyphony", "homophony", "heterophony"], "hint": "Rounds, canons, fugues.", "why": "Imitation passes the same melody between entering voices."}, {"s": 5, "q": "A countermelody against a tune is an example of…", "a": "free (non-imitative) polyphony", "w": ["imitative polyphony", "monophony", "chordal homophony"], "hint": "Two different melodies.", "why": "Different simultaneous melodies make free polyphony."}, {"s": 6, "q": "What does density describe?", "a": "how many notes or layers sound at once", "w": ["how loud the music is", "how fast the tempo is", "how high the melody is"], "hint": "Thin or thick.", "why": "Density runs from thin and sparse to thick and dense."}, {"s": 6, "q": "Contrasting layers that seem to run independently are called…", "a": "stratification", "w": ["doubling", "call and response", "a drone"], "hint": "Layers like rock strata.", "why": "Stratification sets independent layers against each other."}];
