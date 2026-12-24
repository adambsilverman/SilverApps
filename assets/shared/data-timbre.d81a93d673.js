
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
  // ===== Timbre: spectrum, envelope, formants, noise, performance and orchestration. Engine: build/harmony/engine.js =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  // ---------- audio kit ----------
  let AC = null, bus = null, NZ = null;
  function ac() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; if (!AC) AC = new C(); if (AC.state === "suspended") AC.resume(); return AC; }
  function fresh() { if (bus) { const o = bus; o.gain.setTargetAtTime(0, AC.currentTime, .03); setTimeout(() => o.disconnect(), 400); } bus = AC.createGain(); bus.gain.value = .9; bus.connect(AC.destination); return bus; }
  const noise = () => { if (!NZ) { NZ = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = NZ.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return NZ; };
  const pwave = amps => { const re = new Float32Array(amps.length + 1), im = new Float32Array(amps.length + 1); amps.forEach((a, i) => im[i + 1] = a); return AC.createPeriodicWave(re, im, { disableNormalization: false }); };
  // envelope on a gain node: a, d (s), s (0–1), r (s). The held level at the note's end is computed (Dec 22: reading g.gain.value there gave the node's default 1, a loud blip)
  function envG(g, t, dur, A, D, Sus, R, peak) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + A); const tc = Math.max(.001, D / 3), h = Math.max(A, dur) - A; g.gain.setTargetAtTime(peak * Sus, t + A, tc); g.gain.setValueAtTime(peak * Sus + (peak - peak * Sus) * Math.exp(-h / tc), t + Math.max(A, dur)); g.gain.setTargetAtTime(0, t + Math.max(A, dur), Math.max(.005, R / 4)); return t + Math.max(A, dur) + R + .1; }
  // a note from an amplitude spectrum (partials 1…n) with an envelope
  function specNote(amps, f, t, dur, env = [.02, .2, .85, .15], amp = .22, dest = bus, vib = 0) {
    const o = AC.createOscillator(), g = AC.createGain(); o.setPeriodicWave(pwave(amps)); o.frequency.value = f; o.connect(g); g.connect(dest);
    if (vib) { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = 5.5; lg.gain.value = vib; l.connect(lg); lg.connect(o.detune); l.start(t + .15); l.stop(t + dur + 1); }
    const end = envG(g, t, dur, ...env, amp); o.start(t); o.stop(end); return o;
  }
  const SPEC = {
    sine: [1], triangle: [1, 0, -1 / 9, 0, 1 / 25, 0, -1 / 49, 0, 1 / 81, 0, -1 / 121], square: [1, 0, 1 / 3, 0, 1 / 5, 0, 1 / 7, 0, 1 / 9, 0, 1 / 11, 0, 1 / 13, 0, 1 / 15], sawtooth: Array.from({ length: 24 }, (_, i) => 1 / (i + 1)),
    "flute-like": [1, .25, .08, .03], "clarinet-like": [1, .02, .7, .02, .45, .02, .3, .01, .18, .01, .1], "oboe-like": [.45, .85, 1, .8, .55, .4, .3, .2, .12, .08], "brass-like": [1, .9, .8, .7, .6, .5, .42, .35, .28, .22, .17, .13, .1, .08], "organ (drawbars)": [1, .8, .5, .6, 0, .4, 0, .3], "hollow (odd only)": [1, 0, .6, 0, .4, 0, .25, 0, .15],
  };
  // synthesized instruments (approximations, for comparison only)
  function instr(name, f, t, dur, dest = bus) {
    if (name === "flute") { specNote(SPEC["flute-like"], f, t, dur, [.08, .2, .9, .12], .26, dest, 9); const n = AC.createBufferSource(), bp = AC.createBiquadFilter(), g = AC.createGain(); n.buffer = noise(); bp.type = "bandpass"; bp.frequency.value = f * 2; bp.Q.value = 2; n.connect(bp); bp.connect(g); g.connect(dest); envG(g, t, dur, .05, .2, .5, .1, .05); n.start(t); n.stop(t + dur + .4); }
    if (name === "clarinet") specNote(SPEC["clarinet-like"], f, t, dur, [.04, .2, .9, .08], .22, dest, 0);
    if (name === "oboe") specNote(SPEC["oboe-like"], f, t, dur, [.03, .15, .85, .08], .2, dest, 6);
    if (name === "trumpet") { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(); o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.setValueAtTime(f * 1.5, t); lp.frequency.linearRampToValueAtTime(f * 9, t + .07); lp.frequency.setTargetAtTime(f * 6, t + .1, .2); lp.Q.value = 1.5; o.connect(lp); lp.connect(g); g.connect(dest); const e = envG(g, t, dur, .05, .2, .8, .08, .2); o.start(t); o.stop(e); }
    if (name === "violin") { const o = AC.createOscillator(), g = AC.createGain(), mix = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain(); o.type = "sawtooth"; o.frequency.value = f; l.frequency.value = 6; lg.gain.value = 14; l.connect(lg); lg.connect(o.detune); l.start(t + .2); l.stop(t + dur + 1);
      [[280, 4, 1], [1000, 3, .8], [2800, 3, .6], [4500, 3, .25]].forEach(([fq, q, a]) => { const bp = AC.createBiquadFilter(), ga = AC.createGain(); bp.type = "bandpass"; bp.frequency.value = fq; bp.Q.value = q; ga.gain.value = a * 1.6; o.connect(bp); bp.connect(ga); ga.connect(mix); });
      mix.connect(g); g.connect(dest); const e = envG(g, t, dur, .12, .2, .9, .15, .3); o.start(t); o.stop(e); }
    if (name === "plucked") { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(); o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.setValueAtTime(f * 12, t); lp.frequency.setTargetAtTime(f * 1.5, t, .15); o.connect(lp); lp.connect(g); g.connect(dest); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .003); g.gain.setTargetAtTime(0, t + .003, .45); o.start(t); o.stop(t + 3); }
    if (name === "piano") specNote([1, .5, .3, .2, .12, .08, .05], f, t, dur, [.005, 1.2, 0, .3], .3, dest);
    if (name === "bell") [[.56, 1, 1.4], [.92, .67, 1], [1.19, 1, .7], [1.71, 1.8, .55], [2, 2.7, .5], [2.74, 1.67, .35], [3, 1.46, .3], [3.76, 1.33, .2], [4.07, 1.33, .15]].forEach(([r, a, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f * 2 * r; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07 * a, t + .003); g.gain.setTargetAtTime(0, t + .003, d); o.connect(g); g.connect(dest); o.start(t); o.stop(t + d * 6); });
  }
  const INSTR = { flute: "Flute-like", clarinet: "Clarinet-like", oboe: "Oboe-like", trumpet: "Trumpet-like", violin: "Violin-like", plucked: "Plucked string", piano: "Piano-like", bell: "Bell" };
  const VOW = { a: ["ah (as in “father”)", [730, 1090, 2440]], e: ["eh (as in “bed”)", [530, 1840, 2480]], i: ["ee (as in “see”)", [270, 2290, 3010]], o: ["aw (as in “law”)", [570, 840, 2410]], u: ["oo (as in “boot”)", [300, 870, 2240]] };
  function vowel(v, f, t, dur, dest = bus) {
    const o = AC.createOscillator(), g = AC.createGain(), mix = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain(); o.type = "sawtooth"; o.frequency.value = f; l.frequency.value = 5.3; lg.gain.value = 15; l.connect(lg); lg.connect(o.detune); l.start(t + .25); l.stop(t + dur + 1);
    VOW[v][1].forEach((fq, i) => { const bp = AC.createBiquadFilter(), ga = AC.createGain(); bp.type = "bandpass"; bp.frequency.value = fq; bp.Q.value = fq / (60 + 30 * i); ga.gain.value = [3, 2, 1][i]; o.connect(bp); bp.connect(ga); ga.connect(mix); });
    mix.connect(g); g.connect(dest); const e = envG(g, t, dur, .08, .2, .9, .15, .4); o.start(t); o.stop(e);
  }
  const ENVS = { perc: ["Percussive: instant attack, then it dies away", [.003, .5, 0, .2]], sus: ["Sustained: quick attack, steady level, quick release", [.02, .1, .95, .05]], swell: ["Swell: slow attack, held, slow release", [.9, .2, 1, .8]], rev: ["Reversed: grows slowly, then stops suddenly", [1.4, .1, 1, .01]] };
  function envNote(kind, f, t, dest = bus) { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(); o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = f * 5; o.connect(lp); lp.connect(g); g.connect(dest); const [A, D, Sus, R] = ENVS[kind][1], e = envG(g, t, kind === "perc" ? .1 : 1.6, A, D, Sus, R, .25); o.start(t); o.stop(e); }
  function brightNote(cut, f, t, dur, dest = bus) { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(); o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = cut; lp.Q.value = .7; o.connect(lp); lp.connect(g); g.connect(dest); const e = envG(g, t, dur, .02, .2, .9, .1, .25); o.start(t); o.stop(e); }

  // ---------- toys ----------
  const TS = { amps: [1, .5, .33, .25, .2, .17, .14, .12, .11, .1], env: [.02, .3, .7, .3], cut: 1500, f: 220, live: null, vol: .7 };
  const VM = () => TS.vol / .7;   // volume slider: 70% = the original level
  const volRow = () => `<div class="toy-row"><label>Volume <input type="range" min="0" max="1" step="0.01" value="${TS.vol}" data-tvol="1"><output data-tvolo="1">${Math.round(TS.vol * 100)}%</output></label></div>`;
  try { const q = new URLSearchParams(location.search).get("tb"); if (q) { const v = q.split(",").map(Number).filter(x => !isNaN(x)).slice(0, 10); if (v.length) TS.amps = Array.from({ length: 10 }, (_, i) => Math.max(0, Math.min(1, v[i] || 0))); } } catch (e) {}
  // Tone Builder: a held tone (no set length), changed live by the sliders, ended by Stop (or by any other example, or leaving the step)
  function holdStart(t) {
    const o = AC.createOscillator(), g = AC.createGain(); o.setPeriodicWave(pwave(TS.amps)); o.frequency.value = TS.f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22 * VM(), t + .03); o.connect(g); g.connect(bus); o.start(t);
    TS.hold = { o, g }; TS.live = o;
    if (!window.__tmHoldObs) { window.__tmHoldObs = new MutationObserver(() => { if (TS.hold && !document.getElementById("tmBuild")) holdStop(); }); window.__tmHoldObs.observe(document.body, { childList: true, subtree: true }); }
  }
  function holdStop() {
    if (!TS.hold) return; const { o, g } = TS.hold, n = AC.currentTime;
    try { g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + .15); o.stop(n + .2); } catch (x) {}
    TS.hold = null; TS.live = null;
  }
  function play(b) {
    if (!ac()) return; const k = b.dataset.tm, f = +b.dataset.f || 220, t = AC.currentTime + .05;
    if (k === "buildstop") { holdStop(); return; }
    if (k === "build" && TS.hold) return;   // already sounding: Stop ends it
    fresh(); TS.hold = null; TS.live = null;
    if (k === "wave") specNote(SPEC[b.dataset.w], f, t, 1.4, undefined, .22);
    if (k === "inst") instr(b.dataset.i, f, t, 1.6);
    if (k === "install") Object.keys(INSTR).forEach((n, i) => instr(n, f, t + i * 1.3, 1));
    if (k === "vowel") vowel(b.dataset.v, f, t, 1.4);
    if (k === "vowels") "aeiou".split("").forEach((v, i) => vowel(v, f, t + i * 1.1, .9));
    if (k === "env") envNote(b.dataset.e, f, t);
    if (k === "bright") brightNote(+b.dataset.c, f, t, 1.3);
    if (k === "ab") { brightNote(+b.dataset.a, f, t, 1); brightNote(+b.dataset.b, f, t + 1.4, 1); }
    if (k === "build") holdStart(t);   // Dec 22: the Tone Builder holds its tone until Stop
    if (k === "adsr") specNote(SPEC.sawtooth.slice(0, 12), TS.f, t, 1.2, TS.env, .2 * VM());
    if (k === "sweep") { const o = AC.createOscillator(), lp = AC.createBiquadFilter(), g = AC.createGain(); o.type = "sawtooth"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.setValueAtTime(150, t); lp.frequency.exponentialRampToValueAtTime(8000, t + 3); lp.frequency.exponentialRampToValueAtTime(150, t + 6); o.connect(lp); lp.connect(g); g.connect(bus); envG(g, t, 6, .05, .1, 1, .2, .25); o.start(t); o.stop(t + 6.5); }
    if (k === "cut") { const n = b.dataset.i; instr(n, f, t, 1.4); const g = AC.createGain(); g.connect(bus); g.gain.setValueAtTime(0, t + 2); g.gain.linearRampToValueAtTime(1, t + 2.35); instr(n, f, t + 2, 1.4, g); }
    if (k === "harm") { specNote([1, .5, .3, .2, .15, .1], f, t, 1.5, undefined, .25); }
    if (k === "inharm") instr("bell", f, t, 1.5);
    if (k === "breath") { const n = AC.createBufferSource(), bp = AC.createBiquadFilter(), g = AC.createGain(); n.buffer = noise(); bp.type = "bandpass"; bp.frequency.value = 1200; bp.Q.value = .8; n.connect(bp); bp.connect(g); g.connect(bus); envG(g, t, 1.2, .2, .2, .8, .3, .4); n.start(t); n.stop(t + 2); }
    if (k === "double") { const a = b.dataset.a.split(","); if (b.dataset.mode === "seq") { instr(a[0], f, t, 1.2); instr(a[1], f, t + 1.5, 1.2); instr(a[0], f, t + 3, 1.2); instr(a[1], f, t + 3, 1.2); } }
    if (k === "kfm") [["flute", 392], ["clarinet", 330], ["oboe", 349], ["violin", 294], ["trumpet", 262], ["plucked", 392], ["bell", 330]].forEach(([n, fr], i) => instr(n, fr, t + i * .55, .5));
    if (k === "stop") { /* fresh() silenced it */ }
  }
  if (!window.__tmShare) { window.__tmShare = true; document.addEventListener("click", e => { if (!e.target.closest("[data-tmshare]")) return; const url = location.href.split(/[?#]/)[0] + "?tb=" + TS.amps.map(a => +a.toFixed(2)).join(",") + "#step=3", m = document.getElementById("tmShareMsg"); if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => { if (m) m.textContent = "Link copied: it opens this timbre."; }, () => { if (m) m.textContent = url; }); else if (m) m.textContent = url; }); }
  if (!window.__tmWired) { window.__tmWired = true;
    document.addEventListener("click", e => { const b = e.target.closest("[data-tm]"); if (b) play(b); });
    document.addEventListener("input", e => {
      const s = e.target.closest("[data-tp]"); if (s) { TS.amps[+s.dataset.tp] = +s.value; const o = document.querySelector(`[data-tpo="${s.dataset.tp}"]`); if (o) o.textContent = (+s.value).toFixed(2); if (TS.live) try { TS.live.setPeriodicWave(pwave(TS.amps)); } catch (x) {} const sv = document.getElementById("tmSpec"); if (sv) sv.outerHTML = specSVG(TS.amps, "Your spectrum", "tmSpec"); return; }
      const vv = e.target.closest("[data-tvol]"); if (vv) { TS.vol = +vv.value; document.querySelectorAll("[data-tvol]").forEach(x => { if (x !== vv) x.value = vv.value; }); document.querySelectorAll("[data-tvolo]").forEach(o => o.textContent = Math.round(TS.vol * 100) + "%"); if (TS.hold) try { TS.hold.g.gain.setTargetAtTime(.22 * VM(), AC.currentTime, .03); } catch (x) {} return; }
      const a = e.target.closest("[data-te]"); if (a) { TS.env[+a.dataset.te] = +a.value; const o = document.querySelector(`[data-teo="${a.dataset.te}"]`); if (o) o.textContent = a.value + (a.dataset.te === "2" ? "" : " s"); return; }
    });
    document.addEventListener("change", e => { const p = e.target.closest("#tmPre"); if (!p) return; const v = SPEC[p.value]; if (!v) return; TS.amps = Array.from({ length: 10 }, (_, i) => Math.abs(v[i] || 0)); if (TS.live) try { TS.live.setPeriodicWave(pwave(TS.amps)); } catch (x) {} const w = document.getElementById("tmBuild"); if (w) w.outerHTML = buildToy(); });
  }
  // ---------- harmonic → inharmonic slider ----------
  const BAR = [1, 2.756, 5.404, 8.933, 13.345, 18.638, 24.81, 31.87];   // free–free bar (glockenspiel-like) partial ratios
  const INH = { x: 0, f: 196, oscs: null, g: null };
  const inhRatio = (n, x) => Math.pow(n, 1 - x) * Math.pow(BAR[n - 1], x);
  const inhAmp = n => .9 / Math.pow(n, .9);
  function inhSVG() {
    const W = 560, Hh = 170, L = 40, R = 16, top = 16, base = 136, maxR = 34, X = r => L + (Math.log2(r) / Math.log2(maxR)) * (W - L - R);
    let g = "";
    for (let n = 1; n <= 32; n *= 2) g += `<text x="${X(n)}" y="${base + 18}" text-anchor="middle" font-size="11" fill="currentColor">${Math.round(INH.f * n)} Hz</text>`;
    for (let n = 1; n <= 8; n++) g += `<line x1="${X(n)}" x2="${X(n)}" y1="${top}" y2="${base}" stroke="currentColor" stroke-opacity=".45" stroke-dasharray="3 4"/>`;
    for (let n = 1; n <= 8; n++) { const r = inhRatio(n, INH.x), h = (base - top - 10) * inhAmp(n) / inhAmp(1); g += `<rect x="${X(r) - 4}" y="${base - h}" width="8" height="${h}" rx="2" fill="var(--fi-red, #E8573F)"/>`; }
    g += `<line x1="${L - 6}" x2="${W - R}" y1="${base}" y2="${base}" stroke="currentColor"/><text x="${L - 4}" y="${Hh - 4}" font-size="11" fill="currentColor">frequency (log scale) · dashed lines = harmonic series</text>`;
    const desc = INH.x < .02 ? "all eight partials sit exactly on the harmonic series" : INH.x > .97 ? "the partials sit at a metal bar's ratios, far from the harmonic series" : `the partials have moved ${Math.round(INH.x * 100)}% of the way from the harmonic series toward a metal bar's ratios; the upper ones have drifted farthest`;
    return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Spectrum: ${desc}" style="width:100%;max-width:${W}px">${g}</svg>`;
  }
  const inhWord = x => x < .03 ? "harmonic: one clear pitch" : x < .2 ? "slightly stretched, like a piano" : x < .55 ? "pitch becoming unclear" : x < .85 ? "clangy, bell-like" : "metallic: inharmonic";
  function inhToy() {
    return `<div class="toy" id="inhToy"><div id="inhSpec">${inhSVG()}</div>
      <div class="toy-row"><label for="inhX" style="font-weight:700">Harmonic</label><input type="range" id="inhX" min="0" max="1" step=".01" value="${INH.x}" style="flex:1;min-width:140px" aria-valuetext="${Math.round(INH.x * 100)}%: ${inhWord(INH.x)}"><span aria-hidden="true" style="font-weight:700">Inharmonic</span></div>
      <div class="toy-row"><button class="play" id="inhPlay" aria-pressed="false"><span aria-hidden="true">▶ </span>Play the tone</button><span class="msinfo" id="inhInfo" aria-live="polite">${inhWord(INH.x)[0].toUpperCase() + inhWord(INH.x).slice(1)}</span></div></div>`;
  }
  function inhStop() { if (!INH.oscs) return; const t = AC.currentTime; INH.g.gain.cancelScheduledValues(t); INH.g.gain.setTargetAtTime(0, t, .05); INH.oscs.forEach(o => o.stop(t + .4)); INH.oscs = null; const b = document.getElementById("inhPlay"); if (b) { b.setAttribute("aria-pressed", "false"); b.innerHTML = '<span aria-hidden="true">▶ </span>Play the tone'; } }
  function inhStart() {
    if (!ac()) return; fresh(); const t = AC.currentTime + .03, g = AC.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .08); g.connect(bus);
    INH.g = g; INH.oscs = [];
    for (let n = 1; n <= 8; n++) { const o = AC.createOscillator(), og = AC.createGain(); o.frequency.value = INH.f * inhRatio(n, INH.x); og.gain.value = inhAmp(n) / 3; o.connect(og); og.connect(g); o.start(t); INH.oscs.push(o); }
    const b = document.getElementById("inhPlay"); b.setAttribute("aria-pressed", "true"); b.innerHTML = '<span aria-hidden="true">■ </span>Stop';
  }
  if (!window.__inhWired) { window.__inhWired = true;
    document.addEventListener("input", e => { if (e.target.id !== "inhX") return; INH.x = +e.target.value; e.target.setAttribute("aria-valuetext", `${Math.round(INH.x * 100)}%: ${inhWord(INH.x)}`);
      document.getElementById("inhSpec").innerHTML = inhSVG(); const w = inhWord(INH.x); document.getElementById("inhInfo").textContent = w[0].toUpperCase() + w.slice(1);
      if (INH.oscs) INH.oscs.forEach((o, i) => o.frequency.setTargetAtTime(INH.f * inhRatio(i + 1, INH.x), AC.currentTime, .03)); });
    document.addEventListener("click", e => { if (e.target.closest("#inhPlay")) { INH.oscs ? inhStop() : inhStart(); } else if (e.target.closest("[data-tm]")) inhStop(); });
    // stop when the step changes (the toy leaves the page)
    setInterval(() => { if (INH.oscs && !document.getElementById("inhToy")) inhStop(); }, 300);
  }
  const btn = (label, attrs) => `<button class="play" ${Object.entries(attrs).map(([k, v]) => `data-${k}="${v}"`).join(" ")}><span aria-hidden="true">▶ </span>${label}</button>`;
  const row = (...b) => `<div class="lbtns">${b.join("")}</div>`;
  const stop = `<button class="play" data-tm="stop"><span aria-hidden="true">■ </span>Stop</button>`;
  function specSVG(amps, cap, id) {
    const n = Math.min(16, amps.length), W = 320, Hh = 110, bw = W / 16;
    const bars = Array.from({ length: n }, (_, i) => { const a = Math.min(1, Math.abs(amps[i] || 0)), h = a * 85; return `<rect x="${i * bw + 3}" y="${92 - h}" width="${bw - 6}" height="${h}" rx="2" fill="currentColor"/><text x="${i * bw + bw / 2}" y="106" font-size="9" text-anchor="middle" fill="currentColor">${i + 1}</text>`; }).join("");
    return `<svg ${id ? `id="${id}"` : ""} class="tmspec" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${cap}: strengths of partials 1 to ${n}: ${Array.from({ length: n }, (_, i) => Math.abs(amps[i] || 0).toFixed(2)).join(", ")}">${bars}<line x1="0" y1="92" x2="${W}" y2="92" stroke="currentColor" stroke-width="1"/></svg>`;
  }
  function waveSVG(type) {
    const pts = []; for (let i = 0; i <= 200; i++) { const x = i / 200 * 2, ph = x % 1; const y = type === "sine" ? Math.sin(2 * Math.PI * x) : type === "square" ? (ph < .5 ? 1 : -1) : type === "sawtooth" ? 1 - 2 * ph : (ph < .25 ? 4 * ph : ph < .75 ? 2 - 4 * ph : 4 * ph - 4); pts.push(`${(i * 1.5).toFixed(1)},${(40 - y * 30).toFixed(1)}`); }
    return `<svg class="tmwave" viewBox="0 0 300 80" aria-hidden="true"><polyline points="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="0" y1="40" x2="300" y2="40" stroke="currentColor" stroke-opacity=".3"/></svg>`;
  }
  const buildToy = () => `<div class="toy hw" id="tmBuild" style="--hwc:#14B8A6;--hwt:#111;--hwf:'hw-zen-dots'"><div class="hwplate"><span class="hwname">Tone Builder</span><span class="hwmodel">TB-9</span></div><div class="toy-row"><label>Start from <select id="tmPre"><option value="">choose…</option>${Object.keys(SPEC).map(k => `<option>${k}</option>`).join("")}</select></label>${btn("Play", { tm: "build" })}<button class="play" data-tm="buildstop"><span aria-hidden="true">■ </span>Stop</button><button class="play" data-tmshare="1">Copy link to this timbre</button><span class="lnote" id="tmShareMsg" aria-live="polite"></span></div>${volRow()}
    <p class="lnote">Press Play: the tone keeps sounding until you press Stop. Move sliders while it plays to hear the color change. The pitch never changes: only the levels of partials.</p>
    <div class="sygrid">${TS.amps.map((a, i) => `<label class="syk">Partial ${i + 1}<input type="range" min="0" max="1" step=".01" value="${a}" data-tp="${i}"><output data-tpo="${i}">${a.toFixed(2)}</output></label>`).join("")}</div>
    ${specSVG(TS.amps, "Your spectrum", "tmSpec")}</div>`;
  const adsrToy = () => `<div class="toy hw" style="--hwc:#FFD23F;--hwt:#111;--hwf:'hw-wallpoet'"><div class="hwplate"><span class="hwname">Envelope Shaper</span><span class="hwmodel">EG-4</span></div><div class="sygrid">${[["Attack", 0, 0, 2, .005], ["Decay", 1, .01, 2, .01], ["Sustain level", 2, 0, 1, .01], ["Release", 3, .01, 3, .01]].map(([l, i, mn, mx, st]) => `<label class="syk">${l}<input type="range" min="${mn}" max="${mx}" step="${st}" value="${TS.env[i]}" data-te="${i}"><output data-teo="${i}">${TS.env[i]}${i === 2 ? "" : " s"}</output></label>`).join("")}</div>${row(btn("Play the same tone with this envelope", { tm: "adsr" }))}${volRow()}</div>`;

  // ---------- drills ----------
  const FACTS = [
    ["Timbre is…", "the color or quality that makes two sounds of the same pitch and loudness sound different", ["how high or low a sound is", "how loud a sound is", "the speed of the beat"], "Also called tone color. It depends on the spectrum, the envelope, noise and how all of these change over time."],
    ["Two instruments play the same pitch. What mainly differs in their spectra?", "the relative strengths of the partials", ["the frequency of the fundamental", "the number of octaves", "the key"], "Same fundamental, different recipe of overtones."],
    ["A clarinet's low register sounds hollow because its spectrum…", "is strong in odd-numbered partials", ["has only even partials", "has no fundamental", "is pure noise"], "A cylindrical tube closed at one end favors odd harmonics in the low register."],
    ["Removing the first fraction of a second (the attack) from recorded notes…", "makes many instruments hard to identify", ["makes no difference", "raises the pitch", "makes them louder"], "Much of an instrument's identity is in its attack transient."],
    ["Formants are…", "resonant frequency regions that stay fixed while the pitch changes", ["the lowest notes of an instrument", "the notes of a chord", "the beats in a bar"], "Vowels are recognized by their formants; instrument bodies have them too."],
    ["Which sound has inharmonic partials (not whole-number multiples)?", "a bell", ["a flute", "a clarinet", "a violin"], "Bells, gongs and many drums have inharmonic spectra, which is why their pitch can sound ambiguous."],
    ["Playing louder on most acoustic instruments makes the tone…", "brighter: higher partials grow stronger", ["darker", "lower in pitch", "purely sinusoidal"], "Dynamics and timbre are linked; a loud trumpet is brassier than a soft one."],
    ["A sine wave contains…", "only the fundamental", ["all harmonics equally", "only odd harmonics", "only noise"], "It's the simplest, 'purest' tone."],
    ["Which waveform contains all harmonics, getting weaker as they rise (1/n)?", "sawtooth", ["sine", "square", "triangle"], "Square and triangle contain only odd harmonics; triangle's fade much faster."],
    ["Sul ponticello on a string instrument means bowing…", "near the bridge, for a glassy, bright sound", ["over the fingerboard, for a soft sound", "with the wood of the bow", "plucking the string"], "Near the bridge, higher partials are emphasized."],
    ["Klangfarbenmelodie (\"sound-color melody\"), a term Arnold Schoenberg used in 1911, describes…", "a line passed among different instruments, so timbre changes like pitch", ["a melody with no rhythm", "a melody in parallel 5ths", "an instrument's lowest notes"], "Composers such as Anton Webern spread a melody across many instruments, one or a few notes each."],
    ["Doubling a melody in flute and clarinet in unison mostly…", "creates a blended new color", ["makes the melody higher", "creates harmony", "cancels the sound"], "Unison doublings mix spectra into a composite timbre."],
    ["A low-pass filter makes a sound…", "darker, by removing high partials", ["brighter", "higher in pitch", "louder at all frequencies"], "Turning down the cutoff of a low-pass filter is the classic synth 'darkening' move."],
    ["Bright, dark, warm, nasal, breathy and reedy are…", "words musicians use to describe timbre", ["dynamic markings", "tempo markings", "names of chords"], "There's no single scale for timbre, so we rely on descriptive words linked to spectrum and noise."],
  ];
  function make(mode, H) {
    if (mode === "bright") mode = Math.random() < .5 ? "bright" : "env";   // one combined drill: brightness and envelopes
    if (mode === "wave") { const w = H.rnd(["sine", "triangle", "square", "sawtooth"]), f = H.rnd([147, 165, 196, 220, 262]);
      return H.mc("Listen. Which waveform is this?", w, ["sine", "triangle", "square", "sawtooth"], { sine: "A sine is pure: just the fundamental, smooth and flute-like.", triangle: "A triangle has weak odd harmonics: soft, a little hollow.", square: "A square has strong odd harmonics: hollow and buzzy, like a clarinet's low register.", sawtooth: "A sawtooth has every harmonic: bright and brassy or string-like." }[w], { kicker: "Listen: waveform", fig: row(btn("Play", { tm: "wave", w, f })) }); }
    if (mode === "env") { const e = H.rnd(Object.keys(ENVS)), f = H.rnd([196, 220, 262]);
      return H.mc("Listen. Which describes this sound's envelope (how its loudness changes)?", ENVS[e][0], Object.values(ENVS).map(x => x[0]), "The tone color is identical each time; only the envelope changes.", { kicker: "Listen: envelope", fig: row(btn("Play", { tm: "env", e, f })) }); }
    if (mode === "vowel") { const v = H.rnd(["a", "i", "u", "o", "e"]), f = H.rnd([110, 131, 147, 165]);
      return H.mc("Listen. Which vowel is this synthetic voice singing?", VOW[v][0], Object.values(VOW).map(x => x[0]), `Its formants are at about ${VOW[v][1].join(", ")} Hz.`, { kicker: "Listen: vowels", fig: row(btn("Play", { tm: "vowel", v, f })) }); }
    if (mode === "inst") { const n = H.rnd(Object.keys(INSTR)), f = n === "bell" ? H.rnd([262, 330]) : n === "trumpet" || n === "violin" ? H.rnd([294, 392, 440]) : H.rnd([220, 262, 330, 392]);
      const why = { flute: "Nearly pure, with breath noise and gentle vibrato.", clarinet: "Strong odd partials: hollow.", oboe: "Partials 2–4 stronger than the fundamental: nasal and reedy.", trumpet: "Many partials, with a brightening attack: brassy.", violin: "A bowed sawtooth through body resonances, with vibrato.", plucked: "Sharp attack, then the high partials die first.", piano: "Struck: fast attack, long decay, no sustain.", bell: "Inharmonic partials with long, uneven decays." }[n];
      return H.mc("Listen. Which synthesized instrument is this?", INSTR[n], Object.values(INSTR), why + " (These are simple synthesized models, not recordings.)", { kicker: "Listen: instruments", fig: row(btn("Play", { tm: "inst", i: n, f })) }); }
    if (mode === "bright") { const lo = H.rnd([500, 700, 900]), hi = lo * H.rnd([4, 6, 8]), aFirst = Math.random() < .5, f = H.rnd([131, 165, 196]);
      const same = Math.random() < .15, a = same ? lo * 2 : aFirst ? hi : lo, b = same ? lo * 2 : aFirst ? lo : hi, ans = same ? "They're the same" : aFirst ? "The first is brighter" : "The second is brighter";
      return H.mc("Listen to two tones. Which is brighter (has stronger high partials)?", ans, ["The first is brighter", "The second is brighter", "They're the same"], "Same pitch and waveform; the low-pass filter cutoff differs: higher cutoff, more high partials, brighter tone.", { kicker: "Listen: brightness", fig: row(btn("Play both", { tm: "ab", a, b, f })), nWrong: 2 }); }
    const [q, a, w, y] = H.rnd(FACTS); return H.mc(q, a, w, y, { kicker: "Concepts" });
  }
  function reference() {
    return tbl("What shapes timbre", ["Ingredient", "What to listen for"], [["Spectrum", "which partials are present and how strong (bright vs dark, hollow, nasal)"], ["Envelope", "attack, decay, sustain, release; the attack transient especially"], ["Formants", "fixed resonances: vowels, instrument bodies"], ["Noise", "breath, bow, hammer, consonants"], ["Change over time", "vibrato, brightening, decay of high partials"]]);
  }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "What is timbre?", kick: "Tone color", render: H => `${BIG("stairs", `<b>Timbre</b> (pronounced TAM-ber), or <b>tone color</b>, is what distinguishes one instrument from another when both play the same pitch at the same loudness.`)}<p>A standard acoustical definition says just that: timbre is the attribute that distinguishes two sounds with the same pitch, loudness and duration.</p>
      <p>Here is the same note played by eight simple synthesized "instruments":</p>
      ${row(...Object.keys(INSTR).map(n => btn(INSTR[n], { tm: "inst", i: n, f: 262 })), btn("All in turn", { tm: "install", f: 262 }), stop)}
      <p>Timbre comes from several ingredients: the <b>spectrum</b> (which overtones sound and how strongly), the <b>envelope</b> (how the sound starts, holds and fades), <b>resonances</b> (formants), <b>noise</b>, and how all of these <b>change over time</b>. The next steps take them one at a time.</p>` + H.check("Two sounds have the same pitch, loudness and length but sound different. What differs?", "timbre", ["tempo", "meter", "key"], "That's the definition of timbre.") },
    { title: "Waveforms and spectra", kick: "Which partials, and how loud", render: H => `${BIG("wave", `Almost every pitched sound is a blend of <b>partials</b>: the fundamental plus overtones at 2, 3, 4… times its frequency (the harmonic series; see Introduction to Pitch).`)}<p>The strengths of the partials are the sound's <b>spectrum</b>. Four classic synthesizer waveforms show how much the recipe matters:</p>
      <div class="lfigs">${["sine", "triangle", "square", "sawtooth"].map(w => `<figure class="lfig small">${waveSVG(w)}${specSVG(SPEC[w], w + " spectrum")}<figcaption><b>${w}</b>: ${{ sine: "fundamental only; pure", triangle: "odd partials, fading fast; soft", square: "odd partials (1/n); hollow, clarinet-like", sawtooth: "all partials (1/n); bright, brassy or string-like" }[w]}</figcaption>${row(btn("Play", { tm: "wave", w, f: 220 }))}</figure>`).join("")}</div>
      <p>Real instruments have their own recipes: a flute is close to a sine; a clarinet in its low register favors odd partials; an oboe's 2nd–4th partials are stronger than its fundamental, giving its nasal sound; brass and bowed strings are rich in high partials.</p>` + H.check("Which waveform has only odd-numbered partials, at 1/n strength?", "square", ["sine", "sawtooth", "triangle"], "Square: 1, 1/3, 1/5, 1/7…; triangle has odd partials too, but much weaker (1/n²).") },
    { title: "Build a timbre", kick: "Additive synthesis", render: () => `<p>Set the strength of each of the first ten partials and listen. This is <b>additive synthesis</b>, the method behind pipe organ stops (each "rank" adds a partial) and the drawbars of a Hammond organ.</p>${buildToy()}
      <p>Try: only odd partials (hollow), only the fundamental and partial 2 (sweet), partials 3–6 strong (nasal), or everything strong (buzzy).</p>` },
    { title: "Envelope", kick: "Attack, decay, sustain, release", render: H => `${BIG("note", `The <b>envelope</b> is the loudness shape of a note.`)}<p>Synthesizers describe this with four stages, <b>ADSR</b>: attack (time to reach full level), decay (time to fall to the sustain level), sustain (the level held while the note is held) and release (time to fade after it ends).</p>
      ${adsrToy()}
      <p>The <b>attack</b> is especially important: in experiments, listeners often misidentified instruments once the first fraction of a second was removed. Hear a plucked note and a trumpet-like note, each first normally and then with its attack faded in:</p>
      ${row(btn("Plucked: normal, then no attack", { tm: "cut", i: "plucked", f: 196 }), btn("Trumpet-like: normal, then no attack", { tm: "cut", i: "trumpet", f: 262 }), btn("Piano-like: normal, then no attack", { tm: "cut", i: "piano", f: 262 }))}
      <p>Struck and plucked instruments (piano, guitar, harp, marimba) have very little sustain. Bowed and blown instruments, organs and voices can sustain and swell.</p>` + H.check("Which instruments can't sustain a note at a steady level?", "plucked and struck ones like guitar and piano", ["bowed strings", "organ", "voices"], "Once plucked or struck, the string or bar can only ring and decay.") },
    { title: "Brightness and filters", kick: "Bright or dark", render: H => `${BIG("arrowup", `The most noticeable dimension of timbre is <b>brightness</b>: how much energy is in the high partials.`)}<p>Here a sawtooth plays through a low-pass filter, which removes partials above a cutoff:</p>
      ${row(...[300, 800, 2000, 6000].map(c => btn(`Cutoff ${c} Hz`, { tm: "bright", c, f: 131 })), btn("Slow filter sweep", { tm: "sweep", f: 110 }), stop)}
      ${tbl("Some words for timbre", ["Word", "Often linked to"], [["bright / brilliant", "strong high partials"], ["dark / mellow / warm", "weak high partials, strong low ones"], ["hollow", "weak even partials (clarinet's low register)"], ["nasal / reedy", "strong partials in the middle of the spectrum (oboe)"], ["brassy", "many strong partials that grow as the note gets louder"], ["breathy / airy", "noise mixed with the tone"], ["pure", "few partials (flute, sine)"], ["metallic", "inharmonic partials (bells, cymbals)"]])}
      <p>On acoustic instruments brightness goes up with <b>loudness</b>: a fortissimo trumpet has far more high partials than a pianissimo one. That's one reason a recording made louder doesn't sound like the performer playing louder.</p>` + H.check("Lowering the cutoff of a low-pass filter makes a tone…", "darker", ["brighter", "higher", "faster"], "It removes high partials.") },
    { title: "Formants: voices and vowels", kick: "Resonances that stay put", render: H => `${BIG("chord", `The vocal folds make a buzz rich in harmonics.`)}<p>The throat, mouth and lips then act as filters with a few resonant peaks called <b>formants</b>. Changing the shape of your mouth moves the formants, and we hear that as different <b>vowels</b>, even at the same pitch:</p>
      ${row(...Object.keys(VOW).map(v => btn(VOW[v][0].split(" (")[0], { tm: "vowel", v, f: 131 })), btn("All five", { tm: "vowels", f: 131 }), btn("All five, higher", { tm: "vowels", f: 262 }))}
      ${tbl("Approximate formants (adult male voice)", ["Vowel", "F1", "F2", "F3"], Object.values(VOW).map(([n, f]) => [n, f[0] + " Hz", f[1] + " Hz", f[2] + " Hz"]))}
      <p>Formants don't move when the pitch changes, which is why a vowel stays recognizable across a melody and why speeding up a recording (moving formants up too) produces the "chipmunk" effect. Instruments have formants as well: the body of a violin or the bore of an oboe emphasizes the same frequency regions on every note. Trained classical singers add a <b>singer's formant</b> (a peak around 2,500–3,500 Hz) that helps a voice carry over an orchestra.</p>` + H.check("Why does a vowel stay recognizable when you sing it on different pitches?", "its formants stay in roughly the same place", ["its fundamental stays the same", "it has no partials", "vowels have no timbre"], "Formants are tied to the shape of the vocal tract, not to the pitch.") },
    { title: "Noise and inharmonic sounds", kick: "Sounds without a clear pitch", render: H => `<p>Not every component of a sound is a neat harmonic:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("wave")}</span><div><b>Noise</b><p>Is part of many timbres: the breath in a flute, the scrape of a bow, the thump of a piano hammer, the consonants of speech.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Inharmonic</b><p>Partials (not whole-number multiples of the fundamental) give bells, gongs, cymbals and many drums their metallic or ambiguous pitch. Piano strings are slightly inharmonic too: their upper partials run a little sharp.</p></div></li></ul>
      ${row(btn("Harmonic tone", { tm: "harm", f: 262 }), btn("Inharmonic bell", { tm: "inharm", f: 262 }), btn("Breath noise", { tm: "breath" }))}
      <h3>Try it: from harmonic to inharmonic</h3>
      <p>Start the tone, then move the slider. At the left, the eight partials sit exactly on the harmonic series (the dashed lines): you hear one clear pitch. Moving right slides each partial toward the ratios of a struck metal bar, a bell-like sound. Partway, the tone starts to sound like a piano's slightly stretched partials. Then the pitch turns ambiguous, and finally it sounds metallic.</p>
      ${inhToy()}` + H.check("Why does a bell's pitch sometimes seem unclear?", "its partials are inharmonic", ["it has no overtones", "it has only odd partials", "it's always out of tune"], "Partials that don't line up with the harmonic series weaken the sense of a single pitch.") },
    { title: "Timbre in performance", kick: "Register, dynamics, technique", render: H => `${BIG("wave", `Performers change timbre constantly.`)}<p>Each instrument has distinct colors in each <b>register</b> (the clarinet's dark chalumeau and bright clarion; a voice's chest and head registers), and techniques can change the color without changing the pitch:</p>
      ${tbl("Some timbre-changing techniques", ["Technique", "Effect"], [["Vibrato (more, less, none)", "warmth and shimmer; straight tone sounds purer"], ["Mutes (strings, brass)", "veiled or buzzy colors: straight, cup, harmon, practice mutes"], ["Sul ponticello / sul tasto", "bowing near the bridge (glassy, bright) or over the fingerboard (soft, flute-like)"], ["Pizzicato", "plucked instead of bowed: percussive envelope"], ["Harmonics", "light, pure, flute-like tones on strings and harp"], ["Flutter-tonguing, growls", "rough, noisy colors on winds and brass"], ["Breathy tone, subtone", "airy colors on voice and saxophone"], ["Piano pedal, una corda", "more resonance, or a softer, darker sound"], ["Guitar pick position", "near the bridge bright, near the neck warm"]])}
      <p>The orchestration apps (Strings, Winds & Brass, Percussion, Harp, Keyboard Instruments, Plucked Instruments) describe each instrument's registers and colors in detail.</p>` + H.check("Bowing over the fingerboard (sul tasto) makes a string sound…", "softer and flute-like", ["glassy and bright", "plucked", "an octave higher"], "Bowing farther from the bridge weakens the high partials.") },
    { title: "Combining timbres", kick: "Blend, contrast and color melodies", render: H => `<p>Orchestrators mix timbres like paint:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("wave")}</span><div><b>Unison doubling</b><p>Blends spectra into a new color: flute and clarinet together sound like neither alone.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Octave doubling</b><p>Adds brilliance (an octave above) or weight (an octave below).</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Contrast</b><p>Separates layers: a melody in a reed instrument stands out from string accompaniment.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Klangfarbenmelodie</b><p>("sound-color melody"), a term Arnold Schoenberg introduced in 1911, treats timbre as a melodic element: a line passed from instrument to instrument. Anton Webern often passed a melody among instruments a few notes at a time.</p></div></li></ul>
      ${row(btn("Flute, then clarinet, then both together", { tm: "double", a: "flute,clarinet", mode: "seq", f: 330 }), btn("A line passed among timbres", { tm: "kfm" }))}
      <p>Electronic music opened timbre up completely: <b>synthesizers</b> build sounds from oscillators, filters and envelopes; <b>samplers</b> replay recorded sounds; and <b>effects</b> (distortion, chorus, reverb and more; see About Music Software) reshape any sound. In much pop, electronic and film music, the choice of sounds is as central as melody and harmony.</p>` + H.check("Playing the same line in flute and clarinet at once usually…", "makes a blended new color", ["makes harmony", "raises the pitch", "cancels the sound"], "Unison doubling mixes the spectra.") },
    { title: "Quick check", kick: "Before the drills", render: H => [0, 1, 3, 4, 5, 6].map(i => { const [q, a, w, y] = FACTS[i]; return H.check(q, a, w, y); }).join("") },
  ] };
  return {
    key: "silverapps-timbre-v1", lesson, make, reference,
    modes: [{ id: "wave", kicker: "Listen: waveform" }, { id: "bright", kicker: "Listen: brightness and envelopes" }, { id: "concepts", kicker: "Concepts" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "A flute and a violin play the same pitch, equally loud, for the same length. What lets you tell them apart?", "a": "timbre", "w": ["pitch", "dynamics", "rhythm"], "hint": "The standard definition of timbre names exactly the three things held equal here.", "why": "Timbre is what's left to tell two sounds apart when pitch, loudness and duration match."}, {"s": 2, "q": "Which waveform contains every partial (1, 2, 3, 4…) and sounds bright and buzzy?", "a": "sawtooth", "w": ["sine", "square", "triangle"], "hint": "Square and triangle waves skip the even-numbered partials.", "why": "The sawtooth has all partials at 1/n strength. Square and triangle have odd partials only; a sine has just the fundamental."}, {"s": 2, "q": "Why does an oboe sound nasal?", "a": "Its 2nd–4th partials are stronger than its fundamental", "w": ["It has no overtones", "It plays only odd partials", "Its fundamental is very loud"], "hint": "Look at the paragraph on real instruments' recipes.", "why": "The oboe's middle partials outweigh its fundamental. A flute is close to a sine; a low clarinet favors odd partials."}, {"s": 3, "q": "On a Hammond organ, pulling out more drawbars adds partials. What kind of synthesis is that?", "a": "additive", "w": ["subtractive", "FM", "sampling"], "hint": "Each drawbar or organ rank adds one partial to the mix.", "why": "Building a tone partial by partial is additive synthesis."}, {"s": 4, "q": "In an ADSR envelope, which stage is the time a note takes to reach full level?", "a": "attack", "w": ["decay", "sustain", "release"], "hint": "It's the first of the four.", "why": "Attack is the rise; decay falls to the sustain level; sustain holds; release fades after the note ends."}, {"s": 5, "q": "A sound described as “dark” or “mellow” has…", "a": "weak high partials", "w": ["strong high partials", "inharmonic partials", "noise mixed in"], "hint": "Brightness is energy in the high partials. Dark is its opposite.", "why": "Dark, mellow and warm sounds have little energy up high. Bright ones have a lot."}, {"s": 6, "q": "Speeding up a recording of a voice makes a “chipmunk” sound. Why?", "a": "the formants move up along with the pitch", "w": ["the formants disappear", "the voice loses its fundamental", "the envelope gets longer"], "hint": "In real singing the formants stay put while the pitch moves.", "why": "Speeding up shifts everything, formants included, so the vowels and the voice's color change."}, {"s": 8, "q": "A clarinet's low (chalumeau) notes sound dark; its higher clarion notes sound bright. That's a difference of…", "a": "register", "w": ["dynamics", "tempo", "texture"], "hint": "It's the first item in the list of ways performers change timbre.", "why": "Each instrument has distinct colors in each register."}, {"s": 8, "q": "Which technique makes a string instrument sound glassy and bright?", "a": "sul ponticello (bowing near the bridge)", "w": ["sul tasto (bowing over the fingerboard)", "pizzicato", "a practice mute"], "hint": "One of the two bowing positions is soft and flute-like; this is the other.", "why": "Near the bridge is glassy and bright; over the fingerboard is soft and flute-like."}, {"s": 9, "q": "A melody passed from instrument to instrument, a few notes at a time, so that timbre becomes part of the line, is called…", "a": "Klangfarbenmelodie", "w": ["unison doubling", "octave doubling", "contrast"], "hint": "Schoenberg's German term, “sound-color melody.”", "why": "Schoenberg named it in 1911, and Webern used it often."}, {"s": 1, "q": "How do you pronounce timbre?", "a": "TAM-ber", "w": ["TIM-ber", "tim-BRAY", "TAMB"], "hint": "It's French.", "why": "Timbre is pronounced TAM-ber."}, {"s": 1, "q": "Which of these is NOT one of timbre's ingredients?", "a": "the tempo", "w": ["the spectrum", "the envelope", "noise"], "hint": "Timbre is about one sound's color.", "why": "Spectrum, envelope, formants, noise and their changes over time make timbre."}, {"s": 2, "q": "Which instrument's tone is close to a sine wave?", "a": "the flute", "w": ["the oboe", "the trumpet", "the violin"], "hint": "Few partials.", "why": "The flute has weak upper partials, close to a pure tone."}, {"s": 2, "q": "A square wave contains…", "a": "odd partials only, giving a hollow, clarinet-like color", "w": ["all partials", "only the fundamental", "only even partials"], "hint": "Like the clarinet's low register.", "why": "Square and triangle waves have only odd partials."}, {"s": 3, "q": "Building a tone by setting the levels of individual partials is…", "a": "additive synthesis", "w": ["subtractive synthesis", "sampling", "frequency modulation"], "hint": "Adding partials together.", "why": "Organ stops and Hammond drawbars work the same way."}, {"s": 3, "q": "While you move the partial sliders, what stays the same?", "a": "the pitch", "w": ["the tone color", "the spectrum", "the brightness"], "hint": "Only the levels change.", "why": "Changing partial levels alters color, not pitch."}, {"s": 4, "q": "Struck and plucked instruments like piano and guitar have no…", "a": "sustain: they only decay", "w": ["attack", "release", "pitch"], "hint": "They can't keep a note going.", "why": "Once struck or plucked, the sound only fades."}, {"s": 4, "q": "In classic experiments, what made instruments hard to identify?", "a": "removing the first fraction of a second (the attack)", "w": ["removing the last second", "playing them louder", "playing them higher"], "hint": "The beginning matters.", "why": "The attack carries much of an instrument's identity."}, {"s": 5, "q": "What does a low-pass filter do?", "a": "removes partials above a cutoff, making the sound darker", "w": ["removes the fundamental", "makes the sound louder", "raises the pitch"], "hint": "Lets the lows pass.", "why": "Cutting high partials reduces brightness."}, {"s": 5, "q": "On acoustic instruments, what happens to brightness as you play louder?", "a": "it goes up", "w": ["it goes down", "it stays the same", "it disappears"], "hint": "More energy in the high partials.", "why": "Louder playing brings out higher partials."}, {"s": 6, "q": "How do we tell vowels apart?", "a": "by their formants, set by the shape of the mouth", "w": ["by their pitch", "by their loudness", "by their length"], "hint": "Resonances that stay put.", "why": "Different mouth shapes move the formants, which we hear as different vowels."}, {"s": 6, "q": "Why does a vowel stay recognizable across a melody?", "a": "formants don't move when the pitch changes", "w": ["the pitch never changes", "vowels have no overtones", "the singer changes vowels"], "hint": "Resonances stay put.", "why": "Formants are fixed by mouth shape, not by pitch."}, {"s": 7, "q": "What gives bells and cymbals their metallic, ambiguous pitch?", "a": "inharmonic partials", "w": ["a pure sine tone", "only even partials", "a slow attack"], "hint": "Not whole-number multiples.", "why": "Partials that don't fit the harmonic series blur the pitch."}, {"s": 7, "q": "Which of these is noise in a timbre?", "a": "the breath in a flute", "w": ["the fundamental of a violin", "the 2nd partial of a trumpet", "a sustained sine tone"], "hint": "Not a neat harmonic.", "why": "Breath, bow scrape and hammer thumps add noise to tones."}, {"s": 8, "q": "What does pizzicato do to a string instrument's sound?", "a": "it's plucked instead of bowed, giving a percussive envelope", "w": ["it adds vibrato", "it mutes the strings", "it plays harmonics"], "hint": "A different envelope.", "why": "Plucking replaces the bow's sustained sound with a quick decay."}, {"s": 8, "q": "Bowing over the fingerboard (sul tasto) makes the tone…", "a": "soft and flute-like", "w": ["glassy and bright", "buzzy", "percussive"], "hint": "The opposite of sul ponticello.", "why": "Sul tasto softens the tone; sul ponticello brightens it."}, {"s": 9, "q": "Doubling a melody an octave above adds…", "a": "brilliance", "w": ["weight", "noise", "a new pitch center"], "hint": "Above or below.", "why": "An octave above adds brilliance; an octave below adds weight."}, {"s": 9, "q": "What happens when a flute and clarinet play a melody in unison?", "a": "their spectra blend into a new color", "w": ["the melody becomes polyphonic", "the pitch rises", "the clarinet disappears"], "hint": "Like mixing paint.", "why": "Unison doubling creates a color neither has alone."}];
