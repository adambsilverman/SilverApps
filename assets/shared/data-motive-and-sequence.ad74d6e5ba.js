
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
  const BIG = (k, t) => `<div class="ly-big"><span class="ly-bigic">${icon(k, "ly-ic28")}</span><p><span class="ly-label">Big idea</span>${t}</p></div>`;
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
  // ===== Motive and Sequence. Engine: build/harmony/engine.js =====
  const KEYS = ["C", "G", "D", "F", "B♭", "E♭", "A"];
  const RHY = { 3: [[1, 1, 2], [.5, .5, 3], [1.5, .5, 2], [2, 1, 1]], 4: [[.5, .5, 1, 2], [1, .5, .5, 2], [1, 1, 1, 1], [.5, .5, .5, .5].slice(0, 0), [1.5, .5, 1, 1]], 5: [[.5, .5, .5, .5, 2], [1, .5, .5, 1, 1], [.5, .5, 1, 1, 1]] };
  const dn = (H, k, i) => { const s = k.scale[H.mod(i, 7)]; return H.N(s.l, s.a, s.o + Math.floor(i / 7)); };
  const ix = (k, x) => (x.o * 7 + x.l) - (k.scale[0].o * 7 + k.scale[0].l);   // note → scale index
  const PERM = { rep: "Repetition", tonal: "Tonal transposition", real: "Real transposition", inv: "Inversion", retro: "Retrograde", aug: "Augmentation", dim: "Diminution", frag: "Fragmentation" };
  const PERMW = {
    rep: "the same notes and rhythm again.", tonal: "the whole motive moves to another scale step, staying in the key: interval sizes stay the same, but some qualities change (a major 3rd may become minor).",
    real: "the whole motive moves with every interval kept exactly the same quality, so accidentals outside the key appear.", inv: "every interval goes the opposite direction: the contour is turned upside down.",
    retro: "the pitches come in reverse order (back to front), with the same rhythm.", aug: "the same pitches in longer note values.", dim: "the same pitches in shorter note values.", frag: "only part of the motive is used, broken off from the whole.",
  };
  function motive(H) {
    for (let g = 0; g < 200; g++) {
      const n = H.rnd([3, 4, 4, 5]), rh = H.rnd(RHY[n].filter(r => r.length)), idx = [H.rnd([2, 3, 4, 5, 6])];
      for (let i = 1; i < n; i++) idx.push(idx[i - 1] + H.rnd([-2, -1, -1, 1, 1, 2, 3, -3, 4]));
      if (idx.some(i => i < 0 || i > 9)) continue;
      if (new Set(idx).size < n - 1) continue;
      const ivs = idx.slice(1).map((x, i) => x - idx[i]);
      if (ivs.every(v => Math.abs(v) === 1)) continue;          // too plain
      if (idx.join() === idx.slice().reverse().join()) continue;
      if (ivs.some(v => v === 0)) continue;
      return { idx, rh };
    }
    return { idx: [2, 4, 3, 1], rh: [1, .5, .5, 2] };
  }
  const semis = (H, a, b) => H.midi(b) - H.midi(a);
  // build a permutation: returns { notes: [N], rh } or null when it would be ambiguous
  function permute(H, k, m, type) {
    const base = m.idx.map(i => dn(H, k, i));
    const ivSemis = ns => ns.slice(1).map((x, i) => semis(H, ns[i], x));
    if (type === "rep") return { notes: base, rh: m.rh };
    if (type === "tonal") {
      for (const sh of H.shuffle([-3, -2, -1, 1, 2, 3])) { const ns = m.idx.map(i => dn(H, k, i + sh)); if (ivSemis(ns).join() !== ivSemis(base).join() && ns.every(x => H.midi(x) >= 60 && H.midi(x) <= 81)) return { notes: ns, rh: m.rh }; }
      return null;
    }
    if (type === "real") {
      for (const [st, se] of H.shuffle([[1, 2], [-1, -2], [2, 4], [-2, -3], [3, 5], [-3, -5], [1, 1], [4, 7]])) {
        const ns = base.map(x => H.up(x, st, se)), tonal = m.idx.map(i => dn(H, k, i + st));
        if (ns.some(x => Math.abs(x.a) > 1) || ns.some(x => H.midi(x) < 60 || H.midi(x) > 81)) continue;
        if (ns.map(H.nm).join() === tonal.map(H.nm).join()) continue;     // must differ from the tonal version
        return { notes: ns, rh: m.rh };
      }
      return null;
    }
    if (type === "inv") { const sh = H.rnd([0, 0, 2, -2, 3]), first = m.idx[0] + sh; const ns = m.idx.map(i => dn(H, k, first - (i - m.idx[0]))); if (ns.some(x => H.midi(x) < 60 || H.midi(x) > 81)) return null; return { notes: ns, rh: m.rh }; }
    if (type === "retro") return { notes: base.slice().reverse(), rh: m.rh };
    if (type === "aug") { if (m.rh.reduce((a, b) => a + b, 0) * 2 > 8) return null; return { notes: base, rh: m.rh.map(x => x * 2) }; }
    if (type === "dim") { if (m.rh.some(x => x < 1)) return null; return { notes: base, rh: m.rh.map(x => x / 2) }; }
    if (type === "frag") {
      const opts = [2, 3].filter(n => n < m.idx.length && Number.isInteger(m.rh.slice(0, n).reduce((a, b) => a + b, 0)) && m.rh.slice(0, n).reduce((a, b) => a + b, 0) <= 2);
      if (!opts.length) return null;
      const n = H.rnd(opts), len = m.rh.slice(0, n).reduce((a, b) => a + b, 0), reps = Math.max(2, Math.min(3, Math.floor(4 / len))), ns = [], rh = [];
      for (let r = 0; r < reps; r++) m.idx.slice(0, n).forEach((i, j) => { ns.push(dn(H, k, i - r)); rh.push(m.rh[j]); });
      return { notes: ns, rh };
    }
    return null;
  }
  // notes → flat score notes, padded to whole bars with a rest; optional bracket label
  const flat = (H, ns, rh, label, per = 4) => {
    const out = ns.map((n, i) => ({ k: [H.nmO(n)], q: rh[i] }));
    if (label) { out[0].bs = label; out[out.length - 1].be = label; }
    const tot = rh.reduce((a, b) => a + b, 0), pad = (per - (tot % per)) % per;
    if (pad) { let p = pad; [2, 1, .5].forEach(v => { while (p >= v - 1e-9) { out.push({ k: [], q: v }); p -= v; } }); }
    return out;
  };
  const scoreOf = (H, k, parts, bpm = 96) => ({ type: "score", vf: k.vf, sig: k.sig, time: "4/4", clefs: ["treble"], bpm, bars: H.toBars({ t: [parts.flat()] }) });

  // sequences
  const SEQ = { tonal: "Tonal sequence", real: "Real sequence", modified: "Modified sequence", none: "Not a sequence (free continuation)" };
  function seqEx(H, type) {
    for (let g = 0; g < 100; g++) {
      const k = H.key(H.rnd(KEYS), "major"), m = motive(H);
      if (m.rh.reduce((a, b) => a + b, 0) !== 4) continue;
      const dir = H.rnd([-1, 1]), base = m.idx.map(i => dn(H, k, i + (dir < 0 ? 3 : -1)));
      const parts = [base];
      for (let s = 1; s < 3; s++) {
        if (type === "real") parts.push(base.map(x => H.up(x, dir * s, dir * 2 * s)));
        else parts.push(m.idx.map(i => dn(H, k, i + (dir < 0 ? 3 : -1) + dir * s)));
      }
      if (type === "modified") { const p = parts[2], j = p.length - 1 - H.rnd([0, 1]); p[j] = dn(H, k, ix(k, p[j]) + H.rnd([-2, 2, 3])); }
      if (type === "none") { parts[2] = parts[2].map((x, j) => j ? dn(H, k, H.rnd([0, 1, 2, 3, 4, 5, 6, 7])) : x); }
      if (parts.flat().some(x => H.midi(x) < 60 || H.midi(x) > 83 || Math.abs(x.a) > 1)) continue;
      if (type === "real" && parts.flat().map(H.nm).join() === [0, 1, 2].map(s => m.idx.map(i => H.nm(dn(H, k, i + (dir < 0 ? 3 : -1) + dir * s)))).flat().join()) continue;
      if (type === "modified" && parts[2].map(H.nm).join() === m.idx.map(i => H.nm(dn(H, k, i + (dir < 0 ? 3 : -1) + 2 * dir))).join()) continue;
      if (type === "none" && semisOk(H, parts)) continue;
      return { k, dir, spec: scoreOf(H, k, parts.map((p, i) => flat(H, p, m.rh, i === 0 ? "x" : i === 1 ? "x′" : null))) };
    }
    return null;
  }
  const semisOk = (H, parts) => { const iv = p => p.slice(1).map((x, i) => Math.sign(H.midi(x) - H.midi(p[i]))).join(); return iv(parts[2]) === iv(parts[0]); };

  const FACTS = [
    ["A motive is…", "a short, distinctive musical idea: the shortest part of a theme that keeps its identity", ["a complete phrase ending in a cadence", "any repeated accompaniment pattern", "the key of a piece"], "Melodic, harmonic, rhythmic, or a combination."],
    ["Motives are usually labeled with…", "lowercase letters from the end of the alphabet (x, y, z)", ["Roman numerals", "capital letters A, B, C", "scale-degree numbers"], "Capital letters label sections; lowercase a, b label phrases."],
    ["A short ostinato that repeats many times but isn't developed is…", "usually not considered a motive worth analyzing", ["always the main motive", "a sequence", "a cadence"], "Motives are distinctive and constructive."],
    ["Which permutations are most common?", "repetition, free variation and transposition", ["retrograde and inversion", "augmentation and diminution only", "fragmentation only"], "Others do occur, but less often."],
    ["Inversion vs. retrograde:", "inversion turns intervals upside down; retrograde plays the notes backwards", ["they're the same thing", "inversion is backwards; retrograde is upside down", "both change only the rhythm"], "Different axes: up/down vs. front/back."],
    ["A melodic sequence is…", "a melodic pattern repeated at successively higher or lower pitch levels", ["any repeated phrase", "a motive played backwards", "a series of cadences"], "Usually up or down by step."],
    ["A tonal sequence…", "stays in the key, so some interval qualities change", ["keeps every interval exactly", "always modulates", "has no harmony"], "A real sequence keeps exact intervals (and may change key)."],
    ["A real sequence…", "keeps the exact intervals, adding accidentals or changing key", ["stays in one key", "changes the rhythm", "is always descending"], "Exact transposition."],
    ["A modified sequence…", "adapts or embellishes a repetition (often the third), to avoid monotony", ["keeps every repetition identical", "has only two statements", "inverts the motive"], "Common on the third statement."],
    ["A mixed sequence is…", "real in some repetitions and tonal in others", ["melodic and harmonic at once", "a sequence that inverts", "a sequence in two keys at once"], "Often to avoid modulating too far."],
    ["The most common harmonic pattern in sequences is…", "descending fifths (around the circle of fifths)", ["ascending tritones", "repeated tonic chords", "chromatic chord streams"], "Each repetition moves the chords down a 5th (or up a 4th)."],
    ["A “melodic-only” sequence…", "repeats a melodic pattern while the chords don't follow a sequential pattern", ["has no melody", "never changes key", "uses only one chord"], "Free chords under a melody that repeats a step lower are a melodic-only sequence."],
    ["Augmentation means…", "longer note values for the same notes", ["more notes added", "a higher transposition", "playing it backwards"], "Diminution is the reverse; neither is usually strictly proportional."],
  ];

  function make(mode, H) {
    if (mode === "perm") {
      const pool = Object.keys(PERM).filter(t => H.topicOn(t === "frag" || t === "aug" || t === "dim" ? "rhythm" : t === "inv" || t === "retro" ? "mirror" : "trans"));
      for (let g = 0; g < 30; g++) {
        const k = H.key(H.rnd(KEYS), "major"), m = motive(H), type = H.rnd(pool.length ? pool : ["tonal"]), p = permute(H, k, m, type);
        if (!p) continue;
        const base = m.idx.map(i => dn(H, k, i));
        if (type !== "rep" && p.notes.map(H.nmO).join() === base.map(H.nmO).join() && p.rh.join() === m.rh.join()) continue;
        const spec = scoreOf(H, k, [flat(H, base, m.rh, "x"), flat(H, p.notes, p.rh, "?")]);
        return H.mc("Motive x starts the passage. How is it changed in the bracket marked “?”", PERM[type], Object.values(PERM), `${PERM[type]}: ${PERMW[type]}`, { kicker: "Motive changes", staff: spec, playQ: H.scorePlay(spec), playQLabel: "Play", topic: type === "frag" || type === "aug" || type === "dim" ? "rhythm" : type === "inv" || type === "retro" ? "mirror" : "trans" });
      }
      return null;
    }
    if (mode === "seq") {
      const type = H.rnd(["tonal", "tonal", "real", "modified", "none"]), x = seqEx(H, type);
      if (!x) return null;
      const W = { tonal: "Each statement moves a step within the key, so a few interval qualities change: a tonal sequence.", real: "Each statement keeps the exact intervals, so accidentals appear: a real sequence.", modified: "The second statement follows the pattern, but the third is changed: a modified sequence.", none: "The first two bars make a sequence, but the third bar doesn't continue the pattern: it's a free continuation." };
      return H.mc(`In ${x.k.label}: what happens to the pattern in this melody?`, SEQ[type], Object.values(SEQ), W[type], { kicker: "Sequences", staff: x.spec, playQ: H.scorePlay(x.spec), playQLabel: "Play", topic: "trans" });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Terms" });
  }

  function reference() {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Permutation</th><th scope="col">What changes</th></tr></thead><tbody>
      ${Object.keys(PERM).map(t => `<tr><td><b>${PERM[t]}</b></td><td>${PERMW[t]}</td></tr>`).join("")}</tbody></table></div>
      <p class="legend">Sequences: tonal (stays in key), real (exact intervals), modified (a statement is adapted), mixed (some real, some tonal); melodic, harmonic or both.</p>`;
  }

  const M = { idx: [2, 4, 3, 1], rh: [1, .5, .5, 2] };
  // real-music examples from Adam Silverman's course materials: annotated scores (assets/img/motive/) with recordings (assets/audio/motive/) or YouTube clips
  const FU = `<p class="note lcite fair-use" data-fair-use></p>`, PD = new Set(["angels-tonal", "angels-real", "schumann-first-loss", "ash-grove-motive-x"]);   // PD: public-domain music, Adam's own recordings
  const EX = (imgc, w, h, alt, cap, audio, audLabel) => { const [img, cls = ""] = imgc.split(" "); return `<figure class="lfig mvex ${cls}"><img src="assets/img/motive/${img}.png" width="${w}" height="${h}" alt="${alt}" loading="lazy">
      <figcaption><p>${cap}</p>${audio ? `<audio controls preload="none" src="assets/audio/motive/${audio}.mp3" aria-label="${audLabel}">Your browser can't play this audio clip.</audio>` : ""}${PD.has(img) ? "" : FU}</figcaption></figure>`; };
  const YT = (id, title, start) => `<div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0${start ? `&start=${start}` : ""}" title="${title} (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;

  // ===== The Ash Grove (traditional Welsh): labels and brackets are separate transparent layers over a clean score,
  // revealed one group at a time (assets/img/motive/ash-grove*.png); Play = melody with a simple waltz accompaniment =====
  const AG = (() => {
    const G = [
      ["x", "Listen to the opening. Motive x has two parts. How is part 2 related to part 1? Where else does x appear?", "<b>x</b>: part 1 rises (E–A–C♯); part 2 is its <b>inversion</b>, falling (E–D–C♯–A). It comes back to begin the last section."],
      ["xp", "Where does x come back changed, to fit new chords?", "<b>x′</b>, adapted to new harmony (B minor to E7) and to tonic harmony (A/C♯ to D): twice in the first section and twice again in the last."],
      ["y", "A closing gesture ends each third of the tune. Can you find it?", "<b>y</b>, a cadence figure: it closes the first section (on A), the middle section (on E), and the last section (on A)."],
      ["z", "The middle section introduces a new idea and repeats it at lower and lower pitch levels. What's that called?", "<b>z</b>, repeated <b>sequentially</b> (three statements, each a step lower). Its last four beats resemble an inversion of x′."]];
    // melody [midi, beats] and chords per bar [bass, [chord]] x 3 beats; A major, 3/4
    const MEL = [[64,1],[69,1],[73,1],[76,.5],[74,.5],[73,1],[69,1],[69,1],[71,1],[74,.5],[73,.5],[71,.5],[69,.5],[68,1],[64,1],[64,1],
      [69,1],[73,.5],[71,.5],[69,.5],[68,.5],[66,1],[62,1],[66,1],[64,1],[69,1],[68,1],[69,2],[73,.5],[74,.5],
      [76,1],[73,.5],[74,.5],[76,.5],[78,.5],[76,1],[74,1],[73,1],[74,1],[71,.5],[73,.5],[74,.5],[76,.5],[74,1],[73,1],[71,1],
      [73,1],[69,.5],[71,.5],[73,.5],[74,.5],[73,1],[71,1],[69,1],[68,1],[76,1],[75,1],[76,2],[64,1],
      [69,1],[73,1],[76,.5],[74,.5],[73,1],[69,1],[69,1],[71,1],[74,.5],[73,.5],[71,.5],[69,.5],[68,1],[64,1],[64,1],
      [69,1],[73,.5],[71,.5],[69,.5],[68,.5],[66,1],[62,1],[66,1],[64,1],[69,1],[68,1],[69,3]];
    const C = { A: [45, [57, 61, 64]], Fm: [42, [54, 57, 61]], Bm: [47, [54, 59, 62]], E7: [40, [56, 59, 62]], AC: [49, [57, 61, 64]], D: [38, [54, 57, 62]],
      AE: [40, [57, 61, 64]], EB: [47, [56, 59, 64]], B7: [47, [51, 54, 57]] };
    const A1 = ["A", "Fm", "Bm", "E7", "AC", "D", ["AE", "AE", "E7"], "A"], BARS = [...A1, "A", "A", "E7", "E7", "Fm", "Fm", ["EB", "EB", "B7"], "E7", ...A1];
    function events() {
      const q = .56, ev = []; let t = 0;
      MEL.forEach(([m, d]) => { ev.push([m, t * q, d * q * .95, .85]); t += d; });
      BARS.forEach((b, i) => { const t0 = 1 + i * 3; [0, 1, 2].forEach(bt => { const c = C[Array.isArray(b) ? b[bt] : b]; if (bt === 0 || (Array.isArray(b) && b[bt] !== b[bt - 1])) ev.push([c[0], (t0 + bt) * q, q * (bt === 0 ? 1.8 : .9), .42]);
        if (bt) c[1].forEach(m => ev.push([m, (t0 + bt) * q, q * .8, .22])); }); });
      return ev;
    }
    const html = () => `<p>“The Ash Grove,” a traditional Welsh tune, is built almost entirely from a few motives, transformed. Listen, then work through the questions: each answer reveals its labels and brackets on the score.</p>
      <figure class="lfig mvex ag"><div class="ag-wrap"><img src="assets/img/motive/ash-grove.png" width="1800" height="2090" alt="The Ash Grove in A major, 3/4, six lines of melody with chord symbols and lyrics: a first section of eight bars (the second half repeated, with two verses of words), a middle section of eight bars, and a final section of eight bars that repeats the first. Motive labels appear as each answer below is revealed." loading="lazy">
        ${G.map(([g]) => `<img class="ag-l" data-ag="${g}" src="assets/img/motive/ash-grove-${g}.png" width="1800" height="2090" alt="" hidden>`).join("")}</div>
        <figcaption><p>“The Ash Grove” (traditional Welsh; English words by John Oxenford). Colors: <b class="ag-c-x">x and x′</b>, <b class="ag-c-y">y</b>, <b class="ag-c-z">z</b>.</p>
        <div class="toy-row"><button type="button" class="play" id="agPlay">▶ Play the tune</button><button type="button" class="play" id="agAll" aria-pressed="false">Show all labels</button></div></figcaption></figure>
      <ol class="ag-q">${G.map(([g, q, a], i) => `<li><p>${q}</p><button type="button" class="play" data-agr="${g}" aria-expanded="false" aria-controls="agA${i}">Reveal</button><p class="ag-a" id="agA${i}" hidden>${a}</p></li>`).join("")}</ol>`;
    function wire(root, tools) {
      const box = root.querySelector(".ag"); if (!box) return; const list = root.querySelector(".ag-q");
      const set = (g, on) => { root.querySelector(`.ag-l[data-ag="${g}"]`).hidden = !on; const b = list.querySelector(`[data-agr="${g}"]`); b.setAttribute("aria-expanded", String(on)); b.textContent = on ? "Hide" : "Reveal"; b.nextElementSibling.hidden = !on;
        const all = G.every(([x]) => !root.querySelector(`.ag-l[data-ag="${x}"]`).hidden), ab = box.querySelector("#agAll"); ab.setAttribute("aria-pressed", String(all)); ab.textContent = all ? "Hide all labels" : "Show all labels"; };
      list.addEventListener("click", e => { const b = e.target.closest("[data-agr]"); if (b) set(b.dataset.agr, b.getAttribute("aria-expanded") !== "true"); });
      box.querySelector("#agAll").onclick = e => { const on = e.currentTarget.getAttribute("aria-pressed") !== "true"; G.forEach(([g]) => set(g, on)); };
      box.querySelector("#agPlay").onclick = () => tools.play({ ev: events() });
    }
    return { html, wire };
  })();
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { defMode: "major", steps: [
    { title: "What is a motive?", kick: "The smallest idea", render: () => `${BIG("note", `A <b>motive</b> (or motif; the terms are interchangeable) is a short musical idea: melodic, harmonic, rhythmic, or any combination.`)}<p>It's usually thought of as the shortest part of a theme or phrase that still keeps its identity as an idea. (After William Drabkin, “Motif,” <i>Grove Music Online</i>.)</p>`
        + EX("ash-grove-motive-x xs", 1165, 480, "The first two bars of The Ash Grove in A major, 3/4, with chord symbols A and F-sharp minor. A bracket labels motive x; under it, x part 1 (a rising pickup figure, E, A, C-sharp) and x part 2, an inversion of part 1 (falling, E, D, C-sharp, A).", "The opening of “The Ash Grove” (traditional Welsh): motive x, whose second part inverts the first. The whole tune is explored in <b>The Ash Grove</b>, near the end of this lesson.")
        + `<ul><li><b>Motives are small</b> (a few notes) and <b>distinctive</b>. A long gesture may be a phrase or sub-phrase; a nondescript one (like an undeveloped ostinato) isn't of much analytical interest.</li>
        <li><b>Motives are usually in the foreground.</b> In the accompaniment, they usually imitate the melody.</li>
        <li>Label motives with lowercase letters from the end of the alphabet: <b>x, y, z</b>. A changed version can take a prime: <b>x′</b>.</li>
        <li>Favor observations about <b>audible processes</b> and compositional approach: an inversion might be obvious or might not; a retrograde is often more interesting to a composer than audible to a listener.</li></ul>` },
    { title: "Motives at work", kick: "Recurrence and rhythm", render: () => `${BIG("spark", `Motive can be found in most music, but it matters more where it's used thoroughly.`)}<p>In the Eagles' fight song, two fragments are prominent, labeled <b>x</b> and <b>y</b>, and a third, <b>z</b>, starts as a fragment of y before gaining independence:</p>
      ${EX("eagles", 1800, 1211, "Lead sheet of The Eagles' Victory Song in cut time, four lines. Brackets mark motive x (a long note, a step down to a 3rd lower, then rising), motive y (stepwise quarter notes rising to a held note), and a two-note fragment of y labeled z. Later lines label x transposed, y transposed with its contour changed, z up a third, z with intervals reduced, and y with its contour changed.", "Charles Borrelli and Roger Courtland, <i>The Eagles' Victory Song</i> (“Fly, Eagles, Fly”): x, y and z, each coming back transposed or with its contour or intervals changed.", "eagles", "The Eagles' Victory Song")}
      <p>In Mel Tormé's <i>The Christmas Song</i>, two motives are prominent. <b>x</b>, a leap at the start of each two-bar unit, keeps changing its interval (an octave, a sixth, a unison). <b>y</b>, a stepwise descent, is more interesting: it shifts its scale position with the changing harmony, then turns up unexpectedly at the end of the phrase, forming an elision with the first beat of the next verse.</p>
      ${EX("christmas-song sm", 1632, 1601, "Lead sheet of the opening of The Christmas Song in D-flat major with chord symbols, four lines. Brackets label x (octave), y (steps down to scale degree 3), x (sixth), y (steps down to 1), x (unison) twice, y harmonizing G-flat, and y steps down to 1 at the end.", "Mel Tormé and Bob Wells, <i>The Christmas Song</i>: x changes its interval each time; y moves with the harmony.", "christmas-song", "The Christmas Song")}
      <p>Rhythmic placement can be immediately interesting to a listener. A clever pattern: a motive at regular intervals, then an <b>acceleration</b> of its appearances. Don't confuse this with <i>diminution</i>: it's about how often the motive appears, not how long its notes are.</p>
      ${EX("turkish-rondo", 1800, 347, "Mozart's Turkish Rondo opening in 2/4: a four-sixteenth-note turn figure. Brackets show the regular pattern established, one occurrence per bar, then an accelerated pattern, one occurrence per beat.", "Mozart, Piano Sonata K. 331, third movement (“Rondo alla turca”): the turn figure comes once a bar, then once a beat.", "turkish-rondo", "Mozart, Rondo alla turca, opening")}` },    { title: "Transposition", kick: "Same shape, new pitch", render: () => `<p>A motive may recur within a phrase or at the start of parallel phrases, often <b>transposed</b> to start on another pitch:</p>
      <ul><li><b>Real</b> transposition keeps every interval's exact quality. Billy Joel's “Allentown” (in <b>Transposition or sequence?</b>, at the end of this lesson) moves a whole gesture up a 4th this way.</li><li><b>Tonal</b> transposition keeps interval sizes (2nds, 3rds…) but not necessarily their qualities (m2, M3…).</li><li>Many transpositions just keep the basic contour, as when x comes back transposed in the Eagles' fight song.</li></ul>
      <p>In “Let It Go” from <i>Frozen</i>, a figure is immediately repeated with a slight change (its last two pitches swapped), then heard a third time with every note a diatonic step lower: a tonal transposition.</p>`
        + EX("let-it-go", 1800, 238, "Melody in A-flat major, 4/4: motive x (eighth notes leaping and a tied note), x adapted (last two notes reversed), and x transposed down a step.", "Kristen Anderson-Lopez and Robert Lopez, “Let It Go” (<i>Frozen</i>, 2013): x, x adapted, then x transposed down a step.", "let-it-go", "Let It Go, excerpt") },
    { title: "Changing the shape", kick: "Inversion and retrograde", render: H => `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("ruler")}</span><div><b>Inversion</b><p>Reverses the contour: “upside down,” a mirror image. Each interval changes direction. Inversions may be transposed. In “The Ash Grove,” the second half of motive x inverts the first: a rising figure answered by a falling one.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Retrograde</b><p>Plays the notes backwards, keeping the original rhythm or reversing it too.</p></div></li></ul>
      <p>“Do You Want to Build a Snowman?” (also from <i>Frozen</i>) uses the same motive as “Let It Go” three times in a row, each one changed: in <b>augmentation</b> (longer note values, ending on a long held note), then augmented an octave higher, then augmented and in <b>retrograde</b>. The notes are numbered 1–5, then 5–1:</p>`
        + EX("snowman", 1800, 529, "Melody in E-flat major with three bracketed statements: x in augmentation with notes numbered 1 to 5, x in augmentation an octave higher, and x in augmentation and retrograde with notes numbered 5 to 1.", "Anderson-Lopez and Lopez, “Do You Want to Build a Snowman?” (<i>Frozen</i>, 2013): augmentation, augmentation an octave up, augmentation in retrograde.", "snowman", "Do You Want to Build a Snowman?, excerpt")
        + `<p>Inversion and retrograde work on different axes. Here the pitches are in retrograde while the rhythm stays the same; compare what an inversion of the same motive would be. Retrograde reverses the <b>order of the pitches</b>; inversion reverses the <b>direction of each interval</b>.</p>`
        + EX("inv-retro", 1800, 506, "Two comparisons in E-flat major. Top: the original motive with note order 1 2 3 4 5, and its retrograde with note order 5 4 3 2 1. Bottom: the original with intervals up a 2nd, down a 6th, up a 5th, up a 2nd, and its inversion with intervals down a 2nd, up a 6th, down a 5th, down a 2nd.", "Retrograde reverses the note order; inversion reverses each interval's direction.")
        + H.check("The notes come back in reverse order. That's…", "retrograde", ["inversion", "augmentation", "tonal transposition"], "Back to front.") },
    { title: "Rhythm and length", kick: "Augmentation, diminution, fragmentation", render: H => `<p>The examples so far show the other common changes:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>Change of interval</b><p>Often to fit a change of harmony or a stepwise pattern of starting notes: x in <i>The Christmas Song</i> leaps an octave, then a sixth, then a unison; in “The Ash Grove,” x′ is x adapted to new chords.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Change of rhythm</b><p>Keeping pitches or contour: <b>augmentation</b> (longer values) and <b>diminution</b> (shorter values), usually not strictly proportional. “Do You Want to Build a Snowman?” brings back the “Let It Go” motive in augmentation.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Change of length</b><p><b>fragmentation</b> (breaking off part of a motive and developing it), or adding and removing notes through extension or ornamentation. In the Eagles' fight song, z starts as a fragment of y and then gains independence.</p></div></li></ul>`
      + H.check("A motive comes back with every note longer. That's…", "augmentation", ["diminution", "fragmentation", "retrograde"], "Longer values: augmentation.")
      + H.check("Only the first few notes of a motive are repeated and developed. That's…", "fragmentation", ["augmentation", "inversion", "real transposition"], "A fragment of the motive takes on a life of its own.") },
    { title: "Sequence", kick: "Tonal, real and modified", render: () => `${BIG("note", `A <b>sequence</b> is the more or less exact repetition of a melody at another level, higher or lower (<i>Oxford Companion to Music</i>).`)}<p>If only the melody repeats, with changed harmony, it's a <b>melodic sequence</b>; if the harmony follows the pattern too, a <b>harmonic sequence</b>.</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Tonal sequence</b><p>The repetitions stay in the key, so some intervals get larger or smaller by a half step.</p></div></li><li><span class="pp-cic">${icon("tag")}</span><div><b>Real sequence</b><p>Exact intervals are kept, so the key changes (or accidentals appear).</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Mixed sequence</b><p>Real in some repetitions, tonal in others (sometimes to avoid modulating too far).</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Modified sequence</b><p>A repetition is adapted or embellished, most often the third, to avoid monotony.</p></div></li></ul>
      <h3>Tonal</h3>
      <p>A famous sequence: the “Gloria” of “Angels We Have Heard on High.” It has both melodic and harmonic elements. The one-bar melodic pattern moves down a step each bar; harmonically, the chords move around the circle of fifths (D7–G–C–F–B♭), then ordinary progression returns for the cadence (C7 as V7, then I–IV–I⁶₄–V7). Because it stays within the notes of F major, it's a <b>tonal sequence</b>.</p>`
        + EX("angels-tonal", 959, 166, "Angels We Have Heard on High in F major, the Gloria: a one-bar descending eighth-note pattern repeated a step lower each bar, with chord symbols F, D7, G minor, C7, F, B-flat, C7, then F, B-flat, F over C, C7 at the cadence.", "Traditional, “Angels We Have Heard on High”: a tonal sequence descending by step.", "angels-tonal", "Angels We Have Heard on High, Gloria, as written")
        + `<h3>Real</h3><p>If the same “Gloria” kept its exact pattern of whole and half steps, adjusting the harmony to match, it would be a <b>real sequence</b>, and it would end up cadencing in a new key:</p>`
        + EX("angels-real", 983, 168, "The same Gloria rewritten as a real sequence: each one-bar pattern keeps exact intervals, adding A-flats, then D-sharp and B, with chords F, D7, G minor, C7, F minor, B-flat 7, D-sharp minor, B7, E, A, E over B, B7.", "“Angels We Have Heard on High” adapted as a real sequence: exact intervals pull it out of F and into E.", "angels-real", "Angels We Have Heard on High, Gloria, adapted as a real sequence")
        + `<h3>Modified</h3><p>From Schumann's “First Loss” (<i>Album for the Young</i>, starting in bar 17):</p>`
        + EX("schumann-first-loss", 1000, 220, "Piano score, Schumann's First Loss in E minor, from bar 17: a one-bar figure in the right hand repeated at lower pitch levels, the later statements adapted, over a moving left-hand bass.", "Robert Schumann, “Erster Verlust” (“First Loss”), <i>Album für die Jugend</i>, Op. 68 No. 16, from bar 17.")
        + YT("OpbDKmXVKnY", "Schumann, First Loss")
        + `<p>From the jazz canon, Paul Desmond's “Take Five”: the third instance of the pattern is modified.</p>`
        + EX("take-five", 806, 149, "Lead sheet in E-flat minor with chord symbols C-flat major 7, A-flat minor 7, B-flat minor 7, G-flat major 7, A-flat minor 7, D-flat 7, G-flat major 7; brackets mark the first, second and third instances of a one-bar sequence pattern.", "Paul Desmond, “Take Five” (Dave Brubeck Quartet, 1959): first, second and third instances of the sequence.")
        + YT("vmDDOFXSgAs", "Dave Brubeck Quartet, Take Five", 41)
        + `<p>In “The Ash Grove,” z is heard three times, each a step lower, adapted each time to fit its chord.</p>
      <h3>Melodic only, harmonic only, modulating</h3>
      <p>Some sequences are <b>melodic only</b>: the melody repeats at new pitch levels but the chords don't follow the pattern, as in the jazz standard “As Time Goes By”:</p>`
        + EX("as-time-goes-by", 960, 143, "Lead sheet in E-flat major, 4/4, with chord symbols F minor 7, B-flat 7, F minor 7, B-flat 7, E-flat, E-flat 6: a one-bar melodic figure repeated a step higher while the chords alternate F minor 7 and B-flat 7.", "Herman Hupfeld, “As Time Goes By” (1931): the melody sequences up by step over a repeating ii–V.")
        + YT("d22CiKMPpaY", "As Time Goes By", 11)
        + `<p>Others are <b>harmonic only</b>, with a free melody over a sequential chord pattern. And some sequences <b>modulate</b>: one in a Billy Joel song moves from D♭ to E♭ major.</p>` },
    { title: "Transposition or sequence?", kick: "The spirit of sequence", render: () => `${BIG("stairs", `A repetition at a new pitch acts like a sequence when it sets up a pattern the listener expects to continue, even if it breaks off.`)}<p>Is every repetition at a new pitch a sequence? In Billy Joel's “Allentown,” a segment is transposed up a 4th (a real transposition: the melody's intervals repeat exactly), with the chords moving right along with it, like ii–V–I in D and then in G. A third repetition begins (“Out in Bethlehem”) before the pattern breaks off and the phrase moves on.</p>
      ${EX("allentown", 886, 375, "Lead sheet in D major with chord symbols: E minor 7, A7 sus, D; then A minor 7, D7 sus, G, the same melody a fourth higher; then E minor 7, A, B minor, F-sharp minor over A, E minor over G, D over F-sharp, A7 sus as the phrase continues.", "Billy Joel, “Allentown” (1982): a gesture transposed up a 4th, chords and all.")}
      ${YT("BHnJp0oyOxs", "Billy Joel, Allentown", 17)}
      <p>Is that a sequence, or just transposition? Adam Silverman's view: there's a “spirit” of sequence missing there. A true sequence, rooted in Baroque practice, uses transposed motives and chord patterns to move a phrase along its path to the cadence. That song uses transposed gestures as the beginning of a musical <i>sentence</i> instead. Common usage often applies “sequence” to any transposition (even in descriptions of the sentence on openmusictheory.com), but that colloquial usage misses the majesty of a true sequence.</p>` },
    { title: "The Ash Grove", kick: "Putting it together", render: () => AG.html(), after: (root, H, k, tools) => AG.wire(root, tools) },
    { title: "Quick check", kick: "Before the drills", render: (H) => [FACTS[4], FACTS[6], FACTS[8], FACTS[12]].map(([q, a, w, y]) => H.check(q, a, w, y)).join("") },
  ] };

  return {
    key: "silverapps-motive-v1", lesson, make, reference,
    modes: [{ id: "perm", kicker: "Motive changes" }, { id: "seq", kicker: "Sequences" }, { id: "terms", kicker: "Terms" }],
    topics: [{ id: "trans", name: "Repetition and transposition", group: "p" }, { id: "mirror", name: "Inversion and retrograde", group: "p" }, { id: "rhythm", name: "Rhythm and fragments", group: "p" }],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "How are motives usually labeled?", "a": "lowercase letters from the end of the alphabet: x, y, z", "w": ["capital letters: A, B, C", "Roman numerals", "numbers: 1, 2, 3"], "hint": "A changed version gets a prime: x′.", "why": "x, y, z, with primes (x′) for changed versions. Capital letters are for sections."}, {"s": 2, "q": "A motive keeps its rhythm, but its leap changes each time: an octave, then a sixth, then a unison. Which kind of motivic variation is that?", "a": "a change of interval", "w": ["retrograde", "diminution", "real transposition"], "hint": "The rhythm and the idea of a leap stay; the size changes.", "why": "The motive changes its interval, often to fit the harmony."}, {"s": 3, "q": "A motive returns starting on another note, keeping its interval sizes (2nds, 3rds) but not all their qualities. That's…", "a": "tonal transposition", "w": ["real transposition", "inversion", "augmentation"], "hint": "Staying in the key makes some major intervals minor, and vice versa.", "why": "Tonal transposition keeps sizes; real transposition keeps exact qualities too."}, {"s": 4, "q": "Every interval of a motive changes direction: up becomes down. That's…", "a": "inversion", "w": ["retrograde", "augmentation", "fragmentation"], "hint": "A mirror image, upside down.", "why": "Inversion flips contour; retrograde plays the notes backwards."}, {"s": 4, "q": "A motive comes back with its notes in reverse order. That's…", "a": "retrograde", "w": ["inversion", "diminution", "tonal transposition"], "hint": "Notes 1–5 become 5–1.", "why": "Reversing the note order is retrograde."}, {"s": 5, "q": "A motive comes back with every note shorter. That's…", "a": "diminution", "w": ["augmentation", "fragmentation", "extension"], "hint": "Its opposite gives longer values.", "why": "Diminution shortens note values; augmentation lengthens them."}, {"s": 5, "q": "A new motive starts as a piece broken off an earlier one, then develops on its own. That's…", "a": "fragmentation", "w": ["inversion", "retrograde", "augmentation"], "hint": "Breaking off part of a motive and developing it.", "why": "The new motive is a fragment that gains independence."}, {"s": 6, "q": "A sequence keeps its exact intervals at each repetition, so accidentals appear and the key changes. That's a…", "a": "real sequence", "w": ["tonal sequence", "modified sequence", "melodic sequence only"], "hint": "Tonal sequences stay in the key.", "why": "Exact intervals = real sequence. Staying in the key, with some qualities changed = tonal."}, {"s": 6, "q": "A melody repeats a pattern one step lower each bar, keeping to the notes of F major. It's a…", "a": "tonal sequence", "w": ["real sequence", "retrograde", "modulation"], "hint": "It stays within the notes of F major.", "why": "Because it keeps to F major's notes, some intervals change quality: tonal."}, {"s": 7, "q": "Some passages repeat a whole gesture at a new pitch just to open a musical sentence. What do they lack that a true sequence has?", "a": "a push along the phrase's path toward the cadence", "w": ["exact intervals", "chords", "a melody"], "hint": "Think about where a sequence leads.", "why": "A true sequence uses transposed patterns to drive toward a cadence; these use them to begin a sentence."}, {"s": 8, "q": "A motive goes E–A–C♯, then E–D–C♯–A. How is its second part related to the first?", "a": "it's an inversion: up, then down", "w": ["it's the same notes repeated", "it's a retrograde", "it's an augmentation"], "hint": "Compare the two contours.", "why": "A rising figure answered by a falling one: inversion."}, {"s": 1, "q": "What is a motive?", "a": "a short, distinctive musical idea that keeps its identity", "w": ["a whole section of a piece", "any repeated accompaniment pattern", "the final cadence of a phrase"], "hint": "The shortest part of a theme that's still an idea.", "why": "A motive is small and distinctive: melodic, harmonic, rhythmic or a mix."}, {"s": 1, "q": "Is an undeveloped ostinato usually treated as a motive?", "a": "not usually: it's too nondescript to matter analytically", "w": ["yes, always", "only if it's in the bass", "only in Baroque music"], "hint": "Motives are distinctive.", "why": "A nondescript, undeveloped figure isn't of much analytical interest."}, {"s": 2, "q": "Besides starting as a brand-new idea, where can a new motive come from?", "a": "a broken-off piece of an earlier motive", "w": ["only from the bass line", "only from the chords", "only from the lyrics"], "hint": "Think of fragmentation.", "why": "A fragment of one motive can gain independence and become a motive of its own."}, {"s": 3, "q": "Real transposition keeps…", "a": "every interval's exact quality", "w": ["only the contour", "only the rhythm", "only the first note"], "hint": "Real = exact.", "why": "Real transposition reproduces each interval exactly (m3 stays m3)."}, {"s": 3, "q": "Tonal transposition keeps…", "a": "interval sizes, but not always their qualities", "w": ["every interval's exact quality", "only the rhythm", "nothing but the contour"], "hint": "It stays in the key.", "why": "A 3rd stays a 3rd, but it may change from major to minor to fit the key."}, {"s": 4, "q": "Retrograde means…", "a": "playing the notes backwards", "w": ["turning the contour upside down", "playing in longer note values", "starting on a new pitch"], "hint": "Reverse the order.", "why": "Retrograde reverses the order of the notes (and sometimes the rhythm)."}, {"s": 4, "q": "The first half of a motive rises. If the second half is its inversion, the second half…", "a": "falls", "w": ["rises again", "plays the notes backward", "moves in longer notes"], "hint": "A mirror image.", "why": "Inversion turns each rising interval into a falling one."}, {"s": 5, "q": "Augmentation means…", "a": "longer note values", "w": ["shorter note values", "more notes", "a higher octave"], "hint": "Augment = make bigger.", "why": "Augmentation lengthens the rhythm; diminution shortens it."}, {"s": 5, "q": "Why might a motive change its interval?", "a": "to fit new harmony or a stepwise pattern of starting notes", "w": ["because the singer forgot it", "to alter the meter", "to avoid using the tonic"], "hint": "Think of a motive repeated over changing chords.", "why": "Intervals bend to fit new chords or a sequence of starting pitches."}, {"s": 6, "q": "If only the melody repeats at a new level, with changed harmony, it's a…", "a": "melodic sequence", "w": ["harmonic sequence", "real transposition", "modified sequence"], "hint": "Melody only.", "why": "When the harmony follows the pattern too, it's a harmonic sequence."}, {"s": 6, "q": "A tonal sequence…", "a": "stays in the key, so some intervals change by a half step", "w": ["keeps exact intervals and changes key", "never repeats more than once", "uses only perfect intervals"], "hint": "It stays diatonic.", "why": "Tonal sequences keep to the key; real sequences keep exact intervals."}, {"s": 6, "q": "Which repetition of a sequence is most often modified?", "a": "the third", "w": ["the first", "the second", "none: sequences are never modified"], "hint": "To avoid monotony.", "why": "The third repetition is the one most often adapted or embellished."}, {"s": 7, "q": "When a whole gesture is transposed, like ii–V–I in D and then in G, what moves along with the melody?", "a": "the chords", "w": ["nothing: the harmony stays put", "only the bass line", "the meter"], "hint": "Harmony and all.", "why": "The whole gesture, harmony included, moves up a 4th."}, {"s": 8, "q": "A motive returns with its intervals adjusted to fit new chords. How is it labeled?", "a": "with a prime mark, like x′", "w": ["with a new letter", "with a capital letter", "with a number"], "hint": "The prime marks a change.", "why": "x′ is x with its intervals adjusted to new harmony."}];
