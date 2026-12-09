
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
  // ===== Voice Motion and Polyphony: content (lesson + drills). Engine: build/harmony/engine.js =====
  const KEYS = ["C", "G", "F", "D", "B♭", "A", "E♭"];
  const RANGE = { S: [60, 79], A: [55, 74], T: [48, 67], B: [40, 60] };
  const RANGE_TXT = { S: "C4–G5", A: "G3–D5", T: "C3–G4", B: "E2–C4" };
  const VNAME = { S: "soprano", A: "alto", T: "tenor", B: "bass" };
  const IVN = ["unison", "2nd", "3rd", "4th", "5th", "6th", "7th", "octave"];
  const ivName = st => st === 0 ? "unison" : st % 7 === 0 ? (st === 7 ? "octave" : "two octaves") : (st > 7 ? "compound " : "") + IVN[st % 7];
  const dirName = n => n > 0 ? "up" : n < 0 ? "down" : "stays";

  // diatonic note i steps above the tonic (octave 4 for i = 0…6)
  const dn = (H, k, i) => { const m = H.mod(i, 7), s = k.scale[m]; return H.N(s.l, s.a, s.o + Math.floor(i / 7)); };
  const step = (H, n) => n.o * 7 + n.l;   // diatonic position (letters only)
  const voicesSpec = (k, cols, extra = {}) => Object.assign({ type: "voices", vf: k.vf, sig: k.sig, cols }, extra);

  // ---------- motion ----------
  function classify(H, s1, s2, b1, b2) {
    const ds = H.midi(s2) - H.midi(s1), db = H.midi(b2) - H.midi(b1);
    if (!ds && !db) return "none";
    if (!ds || !db) return "oblique";
    if (Math.sign(ds) !== Math.sign(db)) return "contrary";
    return step(H, s1) - step(H, b1) === step(H, s2) - step(H, b2) ? "parallel" : "similar";
  }
  const MOT = { contrary: "Contrary", oblique: "Oblique", similar: "Similar", parallel: "Parallel" };
  const MOTWHY = { contrary: "the voices move in opposite directions", oblique: "one voice holds (or repeats) its note while the other moves", similar: "both voices move in the same direction, but by different intervals", parallel: "both voices move in the same direction by the same interval" };
  function motionPair(H, want) {
    const k = H.key(H.rnd(KEYS), "major");
    for (let g = 0; g < 400; g++) {
      const si = 7 + Math.floor(Math.random() * 9), bi = -9 + Math.floor(Math.random() * 8);
      const s1 = dn(H, k, si), b1 = dn(H, k, bi);
      const ds = H.rnd([-3, -2, -1, 0, 1, 2, 3, 4]), db = H.rnd([-4, -3, -2, -1, 0, 1, 2, 3]);
      const s2 = dn(H, k, si + ds), b2 = dn(H, k, bi + db);
      if (H.midi(s1) < RANGE.S[0] || H.midi(s2) > RANGE.S[1] || H.midi(b1) < RANGE.B[0] || H.midi(b2) > RANGE.B[1] || H.midi(s2) < RANGE.S[0] || H.midi(b2) < RANGE.B[0]) continue;
      const c = classify(H, s1, s2, b1, b2);
      if (c === want) return { k, s1, s2, b1, b2, ds, db };
    }
    return null;
  }
  const descMove = (H, a, b) => { const d = step(H, b) - step(H, a); return d ? `${dirName(d)} a ${ivName(Math.abs(d))}` : "stays on " + H.nm(a); };

  // ---------- parallels ----------
  function isPerfect(H, lo, hi) { const st = step(H, hi) - step(H, lo), se = H.midi(hi) - H.midi(lo); if (st % 7 === 4 && se % 12 === 7) return "5"; if (st % 7 === 0 && se % 12 === 0) return st === 0 ? "1" : "8"; return null; }
  function passage(H, want) {
    const k = H.key(H.rnd(KEYS), "major"), OK = [2, 4, 5, 7, 9, 11];
    for (let g = 0; g < 600; g++) {
      let bi = -7 + Math.floor(Math.random() * 6), si = bi + H.rnd(OK);
      const S = [dn(H, k, si)], B = [dn(H, k, bi)];
      for (let i = 1; i < 4; i++) {
        const nb = bi + H.rnd([-3, -2, -1, 1, 2, 3, 4, -4]), cand = OK.map(x => nb + x).filter(x => Math.abs(x - si) <= 3 && x !== si || Math.random() < .05);
        if (!cand.length) break; bi = nb; si = H.rnd(cand); S.push(dn(H, k, si)); B.push(dn(H, k, bi));
      }
      if (S.length < 4) continue;
      if (S.some(n => H.midi(n) < 57 || H.midi(n) > 79) || B.some(n => H.midi(n) < 40 || H.midi(n) > 60)) continue;
      if (S.some((n, i) => isPerfect(H, B[i], n) === null && ![2, 5].includes((step(H, n) - step(H, B[i])) % 7))) continue;   // consonances only (3rds, 6ths, perfect)
      const hits = [];
      for (let i = 1; i < 4; i++) {
        const p0 = isPerfect(H, B[i - 1], S[i - 1]), p1 = isPerfect(H, B[i], S[i]);
        const ms = H.midi(S[i]) - H.midi(S[i - 1]), mb = H.midi(B[i]) - H.midi(B[i - 1]);
        if (p0 && p0 === p1 && ms && mb && Math.sign(ms) === Math.sign(mb)) hits.push({ at: i, kind: p0 });
      }
      const kinds = hits.map(h => h.kind);
      if (want === "none" ? hits.length === 0 : hits.length === 1 && kinds[0] === want) return { k, S, B, hit: hits[0] };
    }
    return null;
  }

  // ---------- SATB ----------
  function satb(H, want) {
    const k = H.key(H.rnd(KEYS), "major"), d = H.rnd([1, 2, 4, 5, 6]), c = H.diat(k, d);
    const cand = (pcs, lo, hi) => { const out = []; for (let o = 1; o <= 6; o++) pcs.forEach((p, ti) => { const n = H.N(p.l, p.a, o), m = H.midi(n); if (m >= lo && m <= hi) out.push({ n, m, ti }); }); return out; };
    const ext = 3, Bs = cand([c.tones[0]], RANGE.B[0] - ext, RANGE.B[1] + ext);
    const pools = { S: cand(c.tones, RANGE.S[0] - ext, RANGE.S[1] + ext), A: cand(c.tones, RANGE.A[0] - ext, RANGE.A[1] + ext), T: cand(c.tones, RANGE.T[0] - ext, RANGE.T[1] + ext) };
    const found = [];
    for (const b of Bs) for (const t of pools.T) for (const a of pools.A) for (const s of pools.S) {
      const v = { S: s, A: a, T: t, B: b }, ms = [s.m, a.m, t.m, b.m];
      if (new Set([s.ti, a.ti, t.ti, 0]).size < 3) continue;                       // complete triad
      if (ms[0] === ms[1] || ms[1] === ms[2] || ms[2] === ms[3]) continue;         // no unisons (clearer on the staff)
      const cross = s.m < a.m || a.m < t.m || t.m < b.m;
      const space = Math.abs(s.m - a.m) > 12 || Math.abs(a.m - t.m) > 12;
      const out = ["S", "A", "T", "B"].filter(x => v[x].m < RANGE[x][0] || v[x].m > RANGE[x][1]);
      const kind = (cross ? 1 : 0) + (space ? 1 : 0) + (out.length ? 1 : 0) > 1 ? "multi" : cross ? "cross" : space ? "space" : out.length ? "range" : "ok";
      if (kind === want && (want !== "range" || out.length === 1) && Math.abs(t.m - b.m) <= 19) found.push({ v, out });
    }
    if (!found.length) return null;
    const f = H.rnd(found);
    return { k, c, d, v: f.v, out: f.out };
  }
  const SATBA = { cross: "Voice crossing", space: "Spacing: more than an octave between upper voices", range: "A voice is out of its range", ok: "Nothing: it's well written" };

  // ---------- textures (generated audio) ----------
  const MEL_KEYS = [60, 62, 65, 67];   // C, D, F, G
  const MAJ = [0, 2, 4, 5, 7, 9, 11];
  const sc = (t, i) => t + 12 * Math.floor(i / 7) + MAJ[((i % 7) + 7) % 7];
  function melody(H, n = 8) {
    const t = H.rnd(MEL_KEYS); let i = H.rnd([0, 2, 4]); const deg = [i];
    for (let j = 1; j < n - 1; j++) { i += H.rnd([-2, -1, -1, 1, 1, 2, 0]); i = Math.max(-1, Math.min(8, i)); deg.push(i); }
    deg.push(H.rnd([0, 7].filter(x => Math.abs(x - i) <= 4)) ?? 0);
    return { t, deg, m: deg.map(d => sc(t, d)) };
  }
  const B = .5;   // beat length (s)
  function texture(H, kind) {
    const mel = melody(H), ev = [], t = mel.t;
    // the second voice (organum, canon, countermelody, ornamented copy, answer) gets a reedy timbre and sits to the right; the melody is a voice on the left
    const two = ["organum", "canon", "free", "hetero", "hocket", "anti"].includes(kind), L = two ? -.45 : 0;
    const line = (ms, start = 0, oct = 0, vel = .85, durs, tim) => ms.forEach((m, i) => ev.push([m + oct, start + (durs ? durs.slice(0, i).reduce((a, b) => a + b, 0) : i * B), (durs ? durs[i] : B) * .95, tim ? vel * 1.1 : vel, 0, tim || "voice", tim ? .5 : L]));
    const R = "reed";
    const len = mel.m.length * B;
    if (kind === "mono") line(mel.m);
    if (kind === "drone") { line(mel.m); ev.push([t - 24, 0, len + .4, .55]); ev.push([t - 17, 0, len + .4, .45]); }
    if (kind === "organum") { line(mel.m); line(mel.m.map(m => m - H.rnd([5, 7])), 0, 0, .7, undefined, R); }
    if (kind === "homo") {
      line(mel.m);
      mel.deg.forEach((d, i) => { if (i % 2) return; const r = [0, 3, 4].find(x => [x, x + 2, x + 4].some(y => (((d - y) % 7) + 7) % 7 === 0)) ?? 0; const root = sc(t, r) - 12; ev.push([root - 12, i * B, B * 1.9, .55], [root, i * B, B * 1.9, .4], [sc(t, r + 2) - 12, i * B, B * 1.9, .4], [sc(t, r + 4) - 12, i * B, B * 1.9, .4]); });
    }
    if (kind === "canon") { const n = mel.m.length; line(mel.m); line(mel.m, 2 * B, -12, .75, undefined, R); ev.push(...[]); void n; }
    if (kind === "free") {   // non-imitative: a slower, independent second line
      line(mel.m);
      let i = H.rnd([-7, -5, -3]); const ms = [], durs = [];
      for (let tt = 0; tt < mel.m.length; tt += 2) { ms.push(sc(t, i)); durs.push(2 * B); i += H.rnd([-2, -1, 1, 2]); }
      line(ms, B * .5, 0, .75, durs.map((d, j) => j === durs.length - 1 ? d - B * .5 : d), R);
    }
    if (kind === "hetero") {
      line(mel.m);
      mel.m.forEach((m, i) => { const st = i * B + .03; if (i < mel.m.length - 1 && Math.random() < .55) { const mid = mel.m[i + 1] > m ? sc(t, mel.deg[i] + 1) : mel.m[i + 1] < m ? sc(t, mel.deg[i] - 1) : sc(t, mel.deg[i] + 1); ev.push([m - 12, st, B * .48, .7, 0, R, .5], [mid - 12, st + B * .5, B * .45, .7, 0, R, .5]); } else ev.push([m - 12, st, B * .93, .7, 0, R, .5]); });
    }
    if (kind === "hocket") mel.m.forEach((m, i) => ev.push([m + (i % 2 ? -12 : 0), i * B, B * .9, .85, 0, i % 2 ? R : "voice", i % 2 ? .5 : L]));
    if (kind === "anti") { line(mel.m.slice(0, 4)); line(mel.m.slice(0, 4), 4 * B + .3, -12, .8, undefined, R); }
    return { ev, timbre: "voice" };
  }
  const TEX = { mono: "Monophony", homo: "Homophony (melody + chords)", canon: "Imitative polyphony (canon)", free: "Non-imitative polyphony", hetero: "Heterophony", drone: "Melody over a drone", organum: "Parallel organum" };
  const TEXWHY = {
    mono: "a single melodic line with nothing else.", homo: "one melody supported by chords that move with it.", canon: "the second voice enters later with the same melody: imitation (a canon).",
    free: "two independent lines with different melodic material: non-imitative polyphony.", hetero: "two performers play the same tune at once, one adding ornaments: heterophony.",
    drone: "a melody over a steady, held bass note (and its fifth).", organum: "a second voice doubles the melody a perfect 4th or 5th below throughout: parallel organum.",
  };
  const FACTS = [
    ["Which kind of organum moves the added voice in parallel 4ths or 5ths with the chant?", "parallel organum", ["free organum", "melismatic organum", "hocket"], "Parallel organum (9th–10th centuries); the 9th-century treatise Musica enchiriadis describes it."],
    ["In which kind of organum does the added voice sing long melismas over held notes of the chant?", "melismatic organum", ["parallel organum", "free organum", "canon"], "Melismatic organum (11th–12th centuries), as in Pérotin's music."],
    ["In free organum, the added voice…", "moves note-against-note using a variety of intervals", ["only moves in parallel 5ths", "holds one note throughout", "imitates the chant later"], "Free organum (10th–11th centuries) mixes contrary, oblique and parallel motion."],
    ["Polyphony in Western music history begins with…", "organum", ["the fugue", "the canon", "the madrigal"], "Organum added a voice to plainchant during the Medieval period."],
    ["A texture where each voice echoes a musical idea from another is…", "imitative polyphony", ["non-imitative polyphony", "homophony", "heterophony"], "Canons and fugues are imitative."],
    ["In a canon, the voices…", "perform the same melody, starting at different times", ["play different melodies", "play the same melody in parallel 5ths", "alternate single notes"], "A round is a simple canon."],
    ["Hocket is…", "a melody split between voices, a few notes at a time", ["a held bass note", "two groups answering each other", "a fast ornament"], "The voices take turns with single notes or small groups."],
    ["Antiphony is…", "two groups singing or playing alternately, like call and response", ["one melody varied by two performers at once", "a melody over a drone", "a canon at the octave"], "The groups may also be separated in the performance space."],
    ["Heterophony occurs when…", "performers vary the same melody at the same time", ["a melody is accompanied by chords", "independent melodies are combined", "one melody is sung alone"], "Each performer adds ornaments, rhythm changes or pitch variations to one tune."],
    ["Which traditions are known for heterophony?", "Middle Eastern music, Southeast Asian gamelan, Celtic fiddle tunes", ["Renaissance motets only", "Classical string quartets", "Baroque fugues"], "Heterophony is relatively rare in Western classical music."],
    ["Which traditions feature a melody over a drone?", "Indian classical music, bagpipes, Central Asian throat singing", ["fugues", "barbershop quartets", "the Classical symphony"], "Drones are found around the world."],
    ["Linear independence in polyphony means…", "each line has melodic interest and rhythmic integrity of its own", ["all voices move in parallel", "every voice has the same rhythm", "the voices never form chords"], "Balanced with harmonic coherence and contrapuntal interaction."],
    ["Harmonic coherence in polyphony means…", "the combined lines still form intended harmonies or dissonances", ["every chord is a major triad", "the voices sing in unison", "there is no bass line"], "Independent lines must still work together vertically."],
    ["A fugue is an example of…", "imitative polyphony", ["heterophony", "monophony", "non-imitative polyphony"], "Fugue subjects enter in successive voices."],
    ["Melody plus chords that move with it is…", "homophony", ["polyphony", "heterophony", "monophony"], "Most hymns and pop songs are homophonic."],
    ["When is a note “oblique” motion?", "when one voice holds or repeats while the other moves", ["when both voices move up", "when both voices leap", "when voices cross"], "Oblique: one voice stays."],
    ["Which motion gives voices the most independence?", "contrary motion", ["parallel motion", "similar motion", "unison doubling"], "Opposite directions keep the lines distinct."],
    ["Which parallels should be avoided in part-writing?", "parallel perfect unisons, fifths and octaves", ["parallel thirds and sixths", "parallel fourths in the bass", "all parallel motion"], "Parallel 3rds and 6ths are fine."],
    ["Which melodic interval should be avoided in part-writing (common in harmonic minor)?", "the augmented 2nd", ["the major 2nd", "the perfect 4th", "the minor 3rd"], "Between le (♭6̂) and ti (raised 7̂)."],
    ["In a root-position triad in four voices, which tone is usually doubled?", "the root", ["the third", "the leading tone", "the seventh"], "The fifth may be doubled; the third only rarely."],
    ["Stems in SATB on two staves: which voices have stems up?", "soprano and tenor", ["alto and bass", "soprano and alto", "tenor and bass"], "Soprano and tenor up; alto and bass down."],
    ["What is the largest usual distance between adjacent upper voices?", "an octave", ["a fifth", "a tenth", "two octaves"], "Bass and tenor may be farther apart."],
  ];


  // ---------- harmonizing a bass ----------
  const HPAT = [["1", "4", "5", "1"], ["1", "26", "5", "1"], ["1", "6", "4", "5", "1"], ["1", "4", "57", "1"], ["1", "56", "1", "4", "5", "1"], ["1", "2", "57", "1"], ["1", "6", "26", "57", "1"], ["1", "16", "4", "5", "1"], ["1", "5", "6", "4", "57", "1"], ["1", "46", "5", "1"]];
  const ERRN = { par5: "Parallel 5ths", par8: "Parallel octaves or unisons", lt: "The leading tone doesn't resolve", sev: "A chordal 7th doesn't resolve down", dblLT: "Doubled leading tone", space: "Spacing: upper voices too far apart", none: "No errors" };
  const vtxt = (H, v) => `S ${H.nmO(v.S)} · A ${H.nmO(v.A)} · T ${H.nmO(v.T)}`;
  const vcol = (H, v, lab) => ({ t: [H.nmO(v.S)], a: [H.nmO(v.A)], tn: [H.nmO(v.T)], b: [H.nmO(v.B)], lab });
  const vplay = (H, vs) => ({ chords: vs.map(v => [v.S, v.A, v.T, v.B].map(H.midi)), timbre: "voice", gap: .95 });
  function probs(H, k, c1, v1, c2, v2) {
    const out = new Set(); if (v1) H.pwIssues(k, c1, v1, c2, v2).forEach(x => { if (["par5", "con5"].includes(x.code)) out.add("par5"); if (["par8", "con8"].includes(x.code)) out.add("par8"); if (x.code === "lt") out.add("lt"); if (x.code === "sev") out.add("sev"); if (["aug2", "leap", "overlap", "dir5", "dir8"].includes(x.code)) out.add("other"); });
    (v2.flags || []).forEach(f => { if (f === "dblLT") out.add("dblLT"); else if (f === "space") out.add("space"); else out.add("other"); }); return out;
  }
  function harmQ(H, mode) {
    for (let g = 0; g < 30; g++) {
      const k = H.key(H.rnd(KEYS), "major"), toks = H.rnd(HPAT), x = H.voiceToks(k, toks); if (!x) continue;
      const labs = x.chords.map(c => c.rn);
      if (mode === "harm") {
        const i = 1 + Math.floor(Math.random() * (toks.length - 1)), prev = x.vs[i - 1], good = x.vs[i], c1 = x.chords[i - 1], c2 = x.chords[i];
        if (good.dcost > 0 || good.flags.length) continue;
        const cands = H.satbCands(k, c2, { loose: true }).filter(v => H.midi(v.B) === H.midi(good.B) && vtxt(H, v) !== vtxt(H, good));
        const bad = H.shuffle(cands.map(v => ({ v, p: [...probs(H, k, c1, prev, c2, v)] })).filter(o => o.p.length && !o.p.includes("other"))).filter((o, j, a) => a.findIndex(z => z.p[0] === o.p[0]) === j).slice(0, 3);
        if (bad.length < 2) continue;
        const cols = x.vs.map((v, j) => j < i ? vcol(H, v, labs[j]) : { b: [H.nmO(v.B)], lab: labs[j], hl: j === i });
        const ans = x.vs.map((v, j) => Object.assign(vcol(H, v, labs[j]), { hl: j === i }));
        const why = bad.map(o => `${vtxt(H, o.v)}: ${o.p.map(c => ERRN[c].toLowerCase()).join(", ")}.`).join(" ");
        return H.mc(`In ${k.label}, the bass and Roman numerals are given, and the chords before the highlighted one are voiced. Which upper voices are best for the highlighted chord ({rn:${c2.rn}})?`, vtxt(H, good), bad.map(o => vtxt(H, o.v)), `Best: ${vtxt(H, good)}: each voice moves to a near chord tone with no forbidden parallels and good doubling. The others: ${why}`, { kicker: "Harmonize the bass", staff: voicesSpec(k, cols), staffAns: voicesSpec(k, ans), playQ: vplay(H, x.vs.slice(0, i)), playQLabel: "Play up to here", play: vplay(H, x.vs), playLabel: "Play the answer", nWrong: 3, topic: "harm" });
      }
      // find the error
      const want = H.rnd(["par5", "par8", "lt", "sev", "dblLT", "none", "par5", "par8"]);
      let vs = x.vs.slice(), at = -1;
      if (want !== "none") {
        const opts = [];
        for (let i = 1; i < vs.length; i++) H.satbCands(k, x.chords[i], { loose: true }).forEach(v => {
          if (H.midi(v.B) !== H.midi(vs[i].B)) return; const a = probs(H, k, x.chords[i - 1], vs[i - 1], x.chords[i], v), b = i + 1 < vs.length ? probs(H, k, x.chords[i], v, x.chords[i + 1], vs[i + 1]) : new Set();
          const all = new Set([...a, ...b]); if (all.size === 1 && all.has(want)) opts.push([i, v]); });
        if (!opts.length) continue; const [i, v] = H.rnd(opts); vs[i] = v; at = i;
      }
      const cols = vs.map((v, j) => vcol(H, v, labs[j])), ans = vs.map((v, j) => Object.assign(vcol(H, v, labs[j]), { hl: j === at || (want !== "none" && ["par5", "par8", "lt", "sev"].includes(want) && j === at - 1 && false) }));
      const where = at < 0 ? "Every move is fine: no forbidden parallels, tendency tones resolve, and doubling is good." : `The problem is at chord ${at + 1} ({rn:${labs[at]}}): ${ERRN[want].toLowerCase()}${want === "par5" || want === "par8" || want === "lt" || want === "sev" ? ` (between chords ${at} and ${at + 1}, or ${at + 1} and ${at + 2})` : ""}.`;
      return H.mc(`In ${k.label}: what's wrong with this four-part harmonization?`, ERRN[want], Object.values(ERRN), where, { kicker: "Find the error", staff: voicesSpec(k, cols), staffAns: voicesSpec(k, ans), playQ: vplay(H, vs), playQLabel: "Play", nWrong: 3, topic: "harm" });
    }
    return null;
  }
  function make(mode, H) {
    if (mode === "harm" || mode === "errs") return harmQ(H, mode);
    if (mode === "motion") {
      const want = H.rnd(Object.keys(MOT)), p = motionPair(H, want);
      if (!p) return null;
      const spec = voicesSpec(p.k, [{ t: [H.nmO(p.s1)], b: [H.nmO(p.b1)] }, { t: [H.nmO(p.s2)], b: [H.nmO(p.b2)] }]);
      const iv1 = step(H, p.s1) - step(H, p.b1), iv2 = step(H, p.s2) - step(H, p.b2);
      return H.mc("What kind of motion is this between the two voices?", MOT[want], Object.values(MOT), `Upper voice: ${descMove(H, p.s1, p.s2)}. Lower voice: ${descMove(H, p.b1, p.b2)}. The interval between them goes from a ${ivName(iv1)} to a ${ivName(iv2)}. That's ${want} motion: ${MOTWHY[want]}.`, { kicker: "Motion types", staff: spec, playQ: { chords: [[H.midi(p.s1), H.midi(p.b1)], [H.midi(p.s2), H.midi(p.b2)]], timbre: "voice" }, playQLabel: "Play", topic: "motion" });
    }
    if (mode === "parallels") {
      const want = H.rnd(["5", "8", "none", "none"]), p = passage(H, want);
      if (!p) return null;
      const cols = p.S.map((s, i) => ({ t: [H.nmO(s)], b: [H.nmO(p.B[i])] }));
      const ans = { "5": "Parallel 5ths", "8": "Parallel octaves", none: "No forbidden parallels" }[want];
      const ivs = p.S.map((s, i) => ivName(step(H, s) - step(H, p.B[i]))).join(", ");
      const done = voicesSpec(p.k, cols.map((c, i) => Object.assign({}, c, { hl: p.hit && (i === p.hit.at || i === p.hit.at - 1), lab: String(i + 1) })));
      return H.mc("Does this two-voice passage have forbidden parallels?", ans, ["Parallel 5ths", "Parallel octaves", "No forbidden parallels", "Parallel 3rds (forbidden)"], `Intervals between the voices: ${ivs}. ${p.hit ? `From note ${p.hit.at} to note ${p.hit.at + 1} both voices move the same way from a perfect ${p.hit.kind === "5" ? "5th" : "octave"} to another perfect ${p.hit.kind === "5" ? "5th" : "octave"}: parallel ${p.hit.kind === "5" ? "5ths" : "octaves"}, which part-writing avoids.` : "No perfect 5th or octave moves in parallel to another one. (Parallel 3rds and 6ths are fine.)"}`, { kicker: "Parallels", staff: voicesSpec(p.k, cols), staffAns: done, playQ: { chords: p.S.map((s, i) => [H.midi(s), H.midi(p.B[i])]), timbre: "voice", gap: .8 }, playQLabel: "Play", topic: "voice" });
    }
    if (mode === "satb") {
      const want = H.rnd(["cross", "space", "range", "ok"]), x = satb(H, want);
      if (!x) return null;
      const v = x.v, spec = voicesSpec(x.k, [{ t: [H.nmO(v.S.n)], a: [H.nmO(v.A.n)], tn: [H.nmO(v.T.n)], b: [H.nmO(v.B.n)] }]);
      const names = ["S", "A", "T", "B"].map(y => `${VNAME[y]} ${H.nmO(v[y].n)}`).join(", ");
      const why = want === "cross" ? `${v.S.m < v.A.m ? "The alto is above the soprano" : v.A.m < v.T.m ? "The tenor is above the alto" : "The bass is above the tenor"}: voice crossing hides the independence of the parts.`
        : want === "space" ? `${Math.abs(v.S.m - v.A.m) > 12 ? "Soprano and alto" : "Alto and tenor"} are more than an octave apart. Keep adjacent upper voices within an octave (the bass and tenor may be farther apart).`
        : want === "range" ? `The ${VNAME[x.out[0]]} (${H.nmO(v[x.out[0]].n)}) is outside its range, ${RANGE_TXT[x.out[0]]}.` : "Every voice is in range, no voices cross, and the upper voices are within an octave of each other.";
      return H.mc(`This ${x.c.sym} chord is written for SATB choir (stems: soprano and tenor up, alto and bass down). What's wrong with it?`, SATBA[want], Object.values(SATBA), `${names}. ${why}`, { kicker: "Ranges & spacing", staff: spec, playQ: { chords: [[v.S.m, v.A.m, v.T.m, v.B.m]], timbre: "voice", dur: 1.6 }, playQLabel: "Play", topic: "voice" });
    }
    // texture
    if (Math.random() < .55) {
      const kinds = Object.keys(TEX), kind = H.rnd(kinds), snd = texture(H, kind);
      return H.mc("Listen. Which texture is this? (The melody is a voice on the left; a second part, if any, is a reed sound on the right.)", TEX[kind], kinds.filter(x => x !== kind).map(x => TEX[x]), `It's ${TEX[kind].toLowerCase().replace(/ \(.*\)/, "")}: ${TEXWHY[kind]}`, { kicker: "Hear the texture", playQ: snd, playQLabel: "Play the example", play: snd, playLabel: "Play again", auto: true, topic: "texture" });
    }
    const [q, a, w, why] = H.rnd(FACTS);
    return H.mc(q, a, w, why, { kicker: "Polyphony & texture", topic: "texture" });
  }

  function reference(H) {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Motion</th><th scope="col">What the voices do</th></tr></thead><tbody>
      <tr><td>Contrary</td><td>move in opposite directions</td></tr><tr><td>Oblique</td><td>one holds or repeats, the other moves</td></tr>
      <tr><td>Similar</td><td>same direction, different intervals</td></tr><tr><td>Parallel</td><td>same direction, same interval (avoid with perfect unisons, 5ths, 8ves)</td></tr></tbody></table></div>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Voice</th><th scope="col">Range</th><th scope="col">Stems</th></tr></thead><tbody>${["S", "A", "T", "B"].map(v => `<tr><td>${VNAME[v]}</td><td>${RANGE_TXT[v]}</td><td>${v === "S" || v === "T" ? "up" : "down"}</td></tr>`).join("")}</tbody></table></div>
      <p class="legend">Textures: monophony (one line) · homophony (melody + chords) · polyphony (independent lines: imitative or non-imitative) · heterophony (one melody, varied at once).</p>`;
  }

  const ex2 = (H, k, s1, s2, b1, b2) => ({ spec: voicesSpec(k, [{ t: [s1], b: [b1] }, { t: [s2], b: [b2] }]), play: { chords: [[H.midi(H.parse(s1)), H.midi(H.parse(b1))], [H.midi(H.parse(s2)), H.midi(H.parse(b2))]], timbre: "voice" } });
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { intro: { kick: "Several melodies at once", html: "<p>Music with several parts is really several melodies sounding at once. How those lines move against each other (together, in contrast, or one imitating another) shapes the sound as much as the chords they make.</p><p>This lesson starts with four-voice writing and the kinds of motion between voices, then the guidelines for smooth voice leading, and widens out to textures and the history of polyphony, from early church music to imitation.</p>" }, steps: [
    { title: "Four voices", kick: "Ranges and stems", render: (H, k, U) => {
      const C = H.key("G", "major");
      const sp = voicesSpec(C, [{ t: ["B4"], a: ["G4"], tn: ["D4"], b: ["G2"] }, { t: ["C5"], a: ["G4"], tn: ["E4"], b: ["C3"] }], {});
      return `<p>In <b>part-writing</b>, each line (“part” or “voice”) is imagined as a section of a choir: <b>soprano, alto, tenor, bass</b>. The bass is always the lowest voice; the others are the <i>upper voices</i>.</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Voice</th><th scope="col">Practical range</th><th scope="col">Staff</th><th scope="col">Stems</th></tr></thead><tbody>${["S", "A", "T", "B"].map(v => `<tr><td>${VNAME[v]}</td><td>${RANGE_TXT[v]}</td><td>${v === "S" || v === "A" ? "treble" : "bass"}</td><td>${v === "S" || v === "T" ? "up" : "down"}</td></tr>`).join("")}</tbody></table></div>`
      + U.fig(sp, "Soprano and alto share the treble staff, tenor and bass the bass staff. Never write three voices on one staff.", { play: { chords: [[71, 67, 62, 43], [72, 67, 64, 48]], timbre: "voice", dur: 1.5 } });
    } },
    { title: "Four kinds of motion", kick: "Two voices at a time", render: (H, k, U) => {
      const C = H.key("C", "major");
      const ex = [["Contrary", ex2(H, C, "E5", "F5", "C3", "A2"), "opposite directions"], ["Oblique", ex2(H, C, "G4", "A4", "C3", "C3"), "one voice holds, the other moves"], ["Similar", ex2(H, C, "E4", "G4", "C3", "D3"), "same direction, different intervals"], ["Parallel", ex2(H, C, "E4", "F4", "C3", "D3"), "same direction, same interval (3rds here)"]];
      return `<p>Between any two voices, motion from one pair of notes to the next is one of four kinds. (A single pair of notes can't “have” motion: it's always from one pair to the next.)</p>
      <div class="lfigs">${ex.map(([n, e, w]) => U.fig(e.spec, `<b>${n}</b>: ${w}`, { small: true, play: e.play })).join("")}</div>`
      + H.check("The soprano moves up a step while the bass holds its note. What motion is that?", "Oblique", ["Contrary", "Similar", "Parallel"], "One voice stays: oblique.");
    } },
    { title: "Smooth voice leading", kick: "Nearest notes", render: (H, k, U) => {
      const G = H.key("G", "major");
      const sp = voicesSpec(G, [{ t: ["B4"], a: ["G4"], tn: ["D4"], b: ["G2"] }, { t: ["C5"], a: ["G4"], tn: ["E4"], b: ["C3"] }, { t: ["A4"], a: ["F♯4"], tn: ["D4"], b: ["D3"] }, { t: ["B4"], a: ["G4"], tn: ["D4"], b: ["G2"] }]);
      return `<ul><li>Move each voice to its <b>nearest</b> possible chord tone.</li><li>Keep <b>common tones</b> in the same voice.</li><li>Look hard at any leap in an upper voice; keep necessary leaps small (a 3rd or 4th). Leaps are more common in the bass.</li><li>Avoid the melodic <b>augmented 2nd</b> (le to ti in harmonic minor) and the augmented 4th.</li></ul>`
      + U.fig(sp, "I – IV – V – I in G major: the upper voices move by step or hold common tones, and move down against the rising bass from IV to V.", { play: { chords: [[71, 67, 62, 43], [72, 67, 64, 48], [69, 66, 62, 50], [71, 67, 62, 43]], timbre: "voice", gap: 1 } });
    } },
    { title: "Forbidden parallels", kick: "5ths and octaves", render: (H, k, U) => {
      const C = H.key("C", "major");
      const ex4 = (cols) => ({ spec: voicesSpec(C, cols.map(([s, a, tn, b]) => ({ t: [s], a: [a], tn: [tn], b: [b] })), { light: ["a", "tn"] }), play: { chords: cols.map(c => c.map(x => H.midi(H.parse(x)))), vels: cols.map(() => [1.25, .45, .45, 1.25]), timbre: "voice" } });
      const p5 = ex4([["G4", "E4", "C4", "C3"], ["A4", "F4", "A3", "D3"]]), p8 = ex4([["C5", "G4", "E4", "C3"], ["D5", "F4", "A3", "D3"]]), fix = ex4([["E4", "C4", "G3", "C3"], ["D4", "B3", "G3", "G2"]]);
      return `<p>The strongest rule in part-writing: avoid <b>parallel perfect unisons, fifths and octaves</b>, even at the expense of normal doubling, spacing or voice leading. Perfect intervals moving in parallel make two voices sound like one, and the independence of the parts is lost. Parallel 3rds and 6ths are fine.</p>
      <p>In these four-voice examples the soprano and bass are dark and loud; the inner voices are lighter and quieter so you can follow the outer pair.</p>
      <div class="lfigs">${U.fig(p5.spec, "Parallel 5ths between soprano and bass (avoid)", { small: true, play: p5.play })}${U.fig(p8.spec, "Parallel octaves between soprano and bass (avoid)", { small: true, play: p8.play })}${U.fig(fix.spec, "Contrary motion: no problem", { small: true, play: fix.play })}</div>
      <p class="note">It is often useful to check the motion between important points too (successive strong beats or bars), not just between neighboring notes.</p>`
      + H.check("Bass C3 → D3, soprano G4 → A4. What's the problem?", "Parallel 5ths", ["Parallel octaves", "Voice crossing", "Nothing"], "C–G to D–A: perfect 5th to perfect 5th, both voices up.");
    } },
    { title: "Crossing, spacing, doubling", kick: "Four-part chords", render: (H, k, U) => {
      const G = H.key("G", "major");
      const good = voicesSpec(G, [{ t: ["D5"], a: ["B4"], tn: ["G4"], b: ["G2"] }]), cross = voicesSpec(G, [{ t: ["B4"], a: ["D5"], tn: ["G4"], b: ["G2"] }]), space = voicesSpec(G, [{ t: ["D5"], a: ["G4"], tn: ["B3"], b: ["G2"] }].map(c => c)), wide = voicesSpec(G, [{ t: ["G5"], a: ["B4"], tn: ["D3"], b: ["G2"] }]);
      return `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>Doubling</b><p>A triad in four voices doubles one note. In root position, double the <b>root</b> (or the 5th); double the 3rd only rarely.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Voicing (spacing)</b><p>A wide gap between bass and tenor is normal, but keep adjacent <i>upper</i> voices within an octave. Close voicing: soprano, alto and tenor as close as possible. Open voicing: a chord tone is skipped between them.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Voice crossing</b><p>When a voice goes below the next lower voice (soprano under alto). Avoid it: it hides the independence of the parts.</p></div></li></ul>
      <div class="lfigs">${U.fig(good, "Close voicing, root doubled", { small: true, play: { chords: [[74, 71, 67, 43]], timbre: "voice", dur: 1.5 } })}${U.fig(space, "Open voicing", { small: true, play: { chords: [[74, 67, 59, 43]], timbre: "voice", dur: 1.5 } })}${U.fig(cross, "Voice crossing: alto above soprano", { small: true, play: { chords: [[71, 74, 67, 43]], timbre: "voice", dur: 1.5 } })}${U.fig(wide, "Too wide: more than an octave between alto and tenor", { small: true, play: { chords: [[79, 71, 50, 43]], timbre: "voice", dur: 1.5 } })}</div>`;
    } },
    { title: "Beyond SATB", kick: "Melody and bass in pop", render: (H, k, U) => {
      const mel = ["G4", "G4", "A4", "B4", "C5", "C5", "B4", "B4", "C5"], bas = ["C3", "B2", "A2", "G2", "F2", "E2", "D2", "G2", "C3"], sy = ["C", "G/B", "Am", "Em/G", "F", "C/E", "Dm", "G", "C"];
      const bar = (i0, n, d) => ({ t: [mel.slice(i0, i0 + n).map((x, i) => ({ k: [x], d, sym: sy[i0 + i] }))], b: [bas.slice(i0, i0 + n).map(x => ({ k: [x], d }))] });
      const sp = { type: "score", clefs: ["treble", "bass"], time: "4/4", vf: "C", sig: {}, bpm: 92, minBar: 70, bars: [bar(0, 4, "q"), bar(4, 4, "q"), bar(8, 1, "w")] };
      return `<p>The same principles work far beyond four-part chorale writing. In almost any style, the two lines listeners hear most clearly are the <b>melody</b> and the <b>bass</b>, so they form a two-voice counterpoint, whatever the chords in between are doing.</p>
      <ul><li>In a pop song, the <b>vocal melody</b> and the <b>bass line</b> (bass guitar, synth bass or the pianist's left hand) are the outer voices. Contrary and oblique motion between them sounds strong and independent; long stretches of parallel motion make them sound like one line.</li>
      <li>A <b>stepwise bass</b> under a held or rising melody (often using inverted chords, like C – G/B – Am) is one of the most common pop and rock textures: the slash chords exist to make the bass move by step.</li>
      <li>The <b>inner parts</b> (guitar chords, keyboard pads, horn backgrounds) often move in parallel chord shapes; that's a texture choice, not an error. Common tones and nearest-note moves still make pads and backing vocals sound smooth.</li>
      <li>In jazz, the 3rds and 7ths of the chords (the <b>guide tones</b>) form smooth inner lines that move by step from chord to chord.</li></ul>`
      + U.fig(sp, "A descending bass under a melody that holds and then rises: mostly contrary and oblique motion between the outer voices.")
      + H.check("In a pop song, which two lines form the main counterpoint?", "the vocal melody and the bass line", ["the guitar and the drums", "the two middle voices of the keyboard part", "the backing vocals and the snare"], "They're the outer voices, the ones listeners hear most clearly.");
    } },
    { title: "Textures", kick: "Listen", render: (H, k, U) => {
      const row = (kind, name, what) => `<tr><td><b>${name}</b></td><td>${what}</td><td>${U.sound(texture(H, kind), "Play")}</td></tr>`;
      return `<p>How many lines are sounding, and how do they relate? That's a piece's <b>texture</b>. Each example is newly made every time you open this step.</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Texture</th><th scope="col">What you hear</th><th scope="col">Example</th></tr></thead><tbody>
      ${row("mono", "Monophony", "one melodic line")}${row("homo", "Homophony", "one melody with chords that move with it")}${row("free", "Polyphony", "multiple independent melodic lines at once")}${row("hetero", "Heterophony", "two or more performers varying the same melody at the same time, with ornaments, rhythm changes or pitch variations")}</tbody></table></div>
      <p>Heterophony is common in Middle Eastern music, Southeast Asian gamelan, and Appalachian, Celtic and other fiddle traditions; it's relatively rare in Western classical music.</p>`;
    } },
    { title: "Early polyphony", kick: "Drone and organum", render: (H, k, U) => {
      const row = (kind, name, what) => `<tr><td><b>${name}</b></td><td>${what}</td><td>${kind ? U.sound(texture(H, kind), "Play") : "—"}</td></tr>`;
      return `<p>Around the world, harmony often begins with a melody sung or played over a steady <b>drone</b>: in Indian classical music, bagpipe playing (British Isles, Eastern Europe, North Africa) and Central Asian throat singing, among others.</p>
      <p>In Western music, polyphony begins with <b>organum</b> in the Medieval period (roughly the 9th to 13th centuries), when a second voice was added to monophonic plainchant (“Gregorian chant”):</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Kind</th><th scope="col">How the added voice moves</th><th scope="col">Hear</th></tr></thead><tbody>
      ${row("drone", "Melody over a drone", "the lower voice holds one note (often with its 5th)")}${row("organum", "Parallel organum (9th–10th c.)", "in parallel 4ths or 5ths above or below the chant; described in the treatise <i>Musica enchiriadis</i>")}${row("", "Free organum (10th–11th c.)", "note-against-note, using a variety of intervals")}${row("", "Melismatic organum (11th–12th c.)", "long melismas over held notes of the chant in the lower voice (as in Pérotin's music)")}</tbody></table></div>`;
    } },
    { title: "Imitation and beyond", kick: "Canon, hocket, antiphony", render: (H, k, U) => {
      return `<p><b>Imitative polyphony:</b> each voice echoes an idea presented by another. A <b>canon</b> is the strictest kind: every voice performs the same melody, starting at different times (a round is a simple canon). A <b>fugue</b> uses imitation in a freer, more developed way. ${U.sound(texture(H, "canon"), "Hear a canon")}</p>
      <p><b>Non-imitative polyphony:</b> each voice moves independently with different melodic material. ${U.sound(texture(H, "free"), "Hear two independent lines")}</p>
      <p>Good polyphony balances <b>linear independence</b> (each line has its own melodic and rhythmic interest), <b>harmonic coherence</b> (the lines still form intended harmonies) and <b>contrapuntal interaction</b> (imitation and dialogue between the lines).</p>
      <p><b>Hocket:</b> a melody shared out between voices a note or a few notes at a time. ${U.sound(texture(H, "hocket"), "Hear hocket")} <b>Antiphony:</b> two groups alternate, like call and response, sometimes placed apart in the space. ${U.sound(texture(H, "anti"), "Hear antiphony")}</p>
      <p>Canon became a favorite tool of 20th- and 21st-century composers, especially minimalists, who sometimes set canonic lines just one beat (or less) apart.</p>`;
    } },
    { title: "Quick check", kick: "Before the drills", render: (H) => {
      return H.check("Both voices move up, the top by a step and the bottom by a 4th. What motion?", "Similar", ["Parallel", "Contrary", "Oblique"], "Same direction, different intervals: similar.")
        + H.check(FACTS[17][0], FACTS[17][1], FACTS[17][2], FACTS[17][3]) + H.check(FACTS[0][0], FACTS[0][1], FACTS[0][2], FACTS[0][3]) + H.check(FACTS[8][0], FACTS[8][1], FACTS[8][2], FACTS[8][3]) + H.check(FACTS[5][0], FACTS[5][1], FACTS[5][2], FACTS[5][3]);
    } },
  ] };

  return {
    key: "silverapps-voicemotion-v1", lesson, make, reference,
    modes: [{ id: "motion", kicker: "Motion types" }, { id: "parallels", kicker: "Parallels" }, { id: "satb", kicker: "Ranges & spacing" }, { id: "texture", kicker: "Textures" }, { id: "harm", kicker: "Harmonize the bass" }, { id: "errs", kicker: "Find the error" }],
    topics: [],
  };
})();
window.FAM.quiz = [
  {"s": 1, "q": "In four-part writing, which voice is always the lowest?", "a": "bass", "w": ["tenor", "alto", "soprano"], "hint": "SATB, top to bottom.", "why": "The other three are the upper voices."},
  {"s": 1, "q": "Which two voices share the treble staff?", "a": "soprano and alto", "w": ["tenor and bass", "alto and tenor", "soprano and tenor"], "hint": "The two highest.", "why": "Tenor and bass share the bass staff."},
  {"s": 1, "q": "On a shared staff, the alto's stems point…", "a": "down", "w": ["up", "sideways", "either way at random"], "hint": "The upper voice on each staff takes stems up.", "why": "Soprano and tenor stem up; alto and bass stem down."},
  {"s": 1, "q": "The tenor's practical range is about…", "a": "C3–G4", "w": ["C4–G5", "E2–C4", "G3–D5"], "hint": "Below the alto, above the bass.", "why": "Soprano C4–G5, alto G3–D5, tenor C3–G4, bass E2–C4."},
  {"s": 2, "q": "One voice holds a note while the other moves. That motion is…", "a": "oblique", "w": ["contrary", "similar", "parallel"], "hint": "Only one line changes.", "why": "Oblique motion keeps one voice still."},
  {"s": 2, "q": "Two voices move in opposite directions. That motion is…", "a": "contrary", "w": ["oblique", "similar", "parallel"], "hint": "Away from or toward each other.", "why": "Contrary motion is the most independent."},
  {"s": 2, "q": "Both voices move up, but by different intervals. That motion is…", "a": "similar", "w": ["parallel", "contrary", "oblique"], "hint": "Same direction, interval changes.", "why": "If the interval stayed the same, it would be parallel."},
  {"s": 2, "q": "Both voices move the same direction and keep the same interval. That motion is…", "a": "parallel", "w": ["similar", "oblique", "contrary"], "hint": "The interval doesn't change.", "why": "Parallel 3rds and 6ths are common; parallel perfect intervals are avoided."},
  {"s": 3, "q": "Smooth voice leading moves each voice to…", "a": "its nearest possible chord tone", "w": ["the highest available note", "a note an octave away", "the bass note"], "hint": "Shortest path.", "why": "Keep common tones and move the rest by step where possible."},
  {"s": 3, "q": "Which melodic interval should be avoided in part-writing?", "a": "the augmented 2nd", "w": ["the major 2nd", "the minor 3rd", "the perfect 4th"], "hint": "Le to ti in harmonic minor.", "why": "It's awkward to sing; the augmented 4th is avoided too."},
  {"s": 3, "q": "Leaps are most common in which voice?", "a": "the bass", "w": ["the soprano", "the alto", "the tenor"], "hint": "The lowest line.", "why": "Upper voices keep leaps small; the bass moves more freely."},
  {"s": 4, "q": "Why are parallel perfect 5ths and octaves avoided?", "a": "they make two voices sound like one, so the parts lose independence", "w": ["they are hard to sing", "they are out of tune", "they change the key"], "hint": "Perfect intervals blend.", "why": "Parallel 3rds and 6ths keep the voices distinct."},
  {"s": 4, "q": "Which parallels are fine in part-writing?", "a": "3rds and 6ths", "w": ["perfect 5ths", "octaves", "unisons"], "hint": "Imperfect consonances.", "why": "They keep the lines distinct."},
  {"s": 4, "q": "Bass C3 → D3, soprano G4 → A4. What's the problem?", "a": "parallel 5ths", "w": ["parallel octaves", "voice crossing", "nothing"], "hint": "Measure the interval each time.", "why": "C–G is a 5th and D–A is a 5th, moving the same way."},
  {"s": 5, "q": "In a root-position triad in four voices, which note is usually doubled?", "a": "the root", "w": ["the 3rd", "the 7th", "no note"], "hint": "The 5th is the next choice.", "why": "Doubling the 3rd is rare."},
  {"s": 5, "q": "Adjacent upper voices should stay within…", "a": "an octave", "w": ["a 3rd", "two octaves", "a 5th"], "hint": "Bass–tenor is the exception.", "why": "A wide gap between bass and tenor is normal."},
  {"s": 5, "q": "When the alto goes above the soprano, that's…", "a": "voice crossing", "w": ["open voicing", "a doubling", "oblique motion"], "hint": "Lines change places.", "why": "It hides the independence of the parts."},
  {"s": 5, "q": "In close voicing, soprano, alto and tenor are…", "a": "with no chord tone skipped between them", "w": ["more than an octave apart", "all on the same note", "below the bass"], "hint": "Compact.", "why": "Open voicing skips a chord tone between them."},
  {"s": 6, "q": "In a pop song, which two lines form the main counterpoint?", "a": "the vocal melody and the bass line", "w": ["the guitar and the drums", "the backing vocals and the snare", "two inner keyboard voices"], "hint": "The lines heard most clearly.", "why": "They're the outer voices of the texture."},
  {"s": 6, "q": "Slash chords such as C – G/B – Am often exist to…", "a": "make the bass move by step", "w": ["change the key", "double the melody", "add a drum fill"], "hint": "Look at the bass notes.", "why": "C, B, A: a stepwise line."},
  {"s": 6, "q": "Inner parts moving in parallel chord shapes in pop are…", "a": "a texture choice, not an error", "w": ["always wrong", "forbidden parallels", "voice crossing"], "hint": "Different style, different expectations.", "why": "Outer-voice independence still matters most."},
  {"s": 7, "q": "Homophony is…", "a": "one melody with chords that move with it", "w": ["one melodic line alone", "several independent lines", "performers varying one melody at once"], "hint": "Melody plus accompaniment.", "why": "Most hymns and pop songs are homophonic."},
  {"s": 7, "q": "Monophony is…", "a": "a single melodic line", "w": ["melody with chords", "several independent lines", "a drone with chords"], "hint": "One line only.", "why": "Plainchant is monophonic."},
  {"s": 7, "q": "Heterophony occurs when…", "a": "two or more performers vary the same melody at the same time", "w": ["independent melodies are combined", "one melody is sung alone", "a melody is accompanied by chords"], "hint": "Same tune, different versions at once.", "why": "It's common in gamelan, Middle Eastern music and fiddle traditions."},
  {"s": 7, "q": "Several independent melodic lines at once is…", "a": "polyphony", "w": ["homophony", "monophony", "heterophony"], "hint": "Many voices.", "why": "Each line has its own melodic interest."},
  {"s": 8, "q": "In parallel organum, the added voice moves…", "a": "in 4ths or 5ths, keeping the same interval with the chant", "w": ["freely, with varied intervals", "in long melismas over held notes", "in contrary 3rds"], "hint": "Ninth and tenth centuries.", "why": "It's described in Musica enchiriadis."},
  {"s": 8, "q": "In melismatic organum, the lower voice…", "a": "holds the chant's notes while the upper voice sings long melismas", "w": ["moves in parallel 5ths", "is silent", "sings a different chant"], "hint": "Eleventh and twelfth centuries.", "why": "The chant is stretched out underneath."},
  {"s": 8, "q": "Western polyphony began with…", "a": "organum in the Medieval period", "w": ["the Baroque fugue", "Classical sonatas", "Romantic opera"], "hint": "Roughly the 9th to 13th centuries.", "why": "A second voice was added to plainchant."},
  {"s": 9, "q": "In a canon, the voices…", "a": "perform the same melody, starting at different times", "w": ["alternate single notes", "play different melodies", "play in parallel 5ths"], "hint": "A round is a simple one.", "why": "It's the strictest imitation."},
  {"s": 9, "q": "Hocket shares a melody between voices…", "a": "a note or a few notes at a time", "w": ["in parallel octaves", "by repeating it a bar later", "only in the bass"], "hint": "Hiccup.", "why": "The voices alternate fragments of one line."},
  {"s": 9, "q": "Antiphony is…", "a": "two groups alternating, like call and response", "w": ["one line alone", "a melody shared note by note", "a drone under a melody"], "hint": "Often placed apart in the space.", "why": "The groups answer each other."},
  {"s": 9, "q": "Compared with a canon, a fugue uses imitation…", "a": "in a freer, more developed way", "w": ["more strictly", "never", "only in one voice"], "hint": "Canon is strictest.", "why": "A fugue develops its subject."}
];
