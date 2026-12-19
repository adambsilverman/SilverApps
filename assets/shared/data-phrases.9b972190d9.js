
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
  // ===== Phrases and Phrase Combinations. Engine: build/harmony/engine.js =====
  // Adam's MTC 501 examples (assets/img|audio/phrases); lyric lines removed from the copyrighted songs' images
  const FU = `<p class="note lcite fair-use" data-fair-use></p>`;
  const PX = (f, w, h, alt, cap, aud) => `<figure class="lfig ph-fig">${aud ? `<audio controls preload="none" src="assets/audio/phrases/${aud}.mp3" aria-label="${aud.replace(/-/g, " ")}, excerpt" style="width:100%">Your browser can't play this audio clip.</audio>` : ""}<img src="assets/img/phrases/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px;margin-top:8px"><figcaption><p>${cap}</p>${FU}</figcaption></figure>`;
  const KEYS = ["C", "G", "D", "F", "B♭", "E♭", "A"];
  const dn = (H, k, i) => { const s = k.scale[H.mod(i, 7)]; return H.N(s.l, s.a, s.o + Math.floor(i / 7)); };
  const isCT = (d, i) => [0, 2, 4].includes(((i - (d - 1)) % 7 + 7) % 7);
  // harmonic plans: two chords per bar (degrees); the 4th bar is one chord
  const OPEN = [[[1, 1], [4, 1], [2, 5], [5]], [[1, 5], [1, 4], [6, 2], [5]], [[1, 4], [1, 5], [4, 2], [5]]];
  const CLOSE = [[[1, 1], [4, 1], [2, 5], [1]], [[1, 5], [1, 4], [4, 5], [1]], [[1, 4], [1, 5], [2, 5], [1]]];
  const BRIDGE = [[[6, 6], [2, 5], [4, 5], [1]], [[4, 4], [1, 6], [2, 5], [1]], [[6, 4], [5, 1], [2, 5], [1]]];
  const RH = [[1, 1, 1, 1], [2, 1, 1], [1, 1, 2], [1.5, .5, 1, 1]];
  // a melody for one phrase: bars of chords; start/end constraints; returns [{ i, q }]
  function melody(H, plan, end, seedBars) {
    for (let g = 0; g < 400; g++) {
      const notes = [], bars = seedBars ? seedBars.map(b => b.slice()) : [];
      let prev = notes.length ? notes[notes.length - 1].i : H.rnd([2, 4, 7]), ok = true;
      bars.forEach(b => b.forEach(n => { notes.push(n); prev = n.i; }));
      for (let b = bars.length; b < 4 && ok; b++) {
        if (b === 3) { // cadence bar: one whole note
          const want = end === "open" ? H.rnd([1, 4, 6]) : 0;
          let i = [want, want + 7, want - 7].sort((x, y) => Math.abs(x - prev) - Math.abs(y - prev))[0];
          if (Math.abs(i - prev) > 3) { ok = false; break; }
          notes.push({ i, q: 4, bar: b }); break;
        }
        const rh = H.rnd(RH); let t = 0;
        for (const q of rh) {
          const d = plan[b][t < 2 ? 0 : 1];
          const c = []; for (let i = -1; i <= 8; i++) if (isCT(d, i) && Math.abs(i - prev) <= 3 && (i !== prev || Math.random() < .15)) c.push(i);
          if (!c.length) { ok = false; break; }
          const w = c.flatMap(i => Array(Math.abs(i - prev) <= 2 ? 3 : 1).fill(i));
          const i = H.rnd(w); notes.push({ i, q, bar: b }); prev = i; t += q;
        }
      }
      if (!ok) continue;
      if (notes.some(n => n.i < -1 || n.i > 8)) continue;
      const hi = Math.max(...notes.map(n => n.i)); if (notes.filter(n => n.i === hi).length > 2) continue;   // one climax, more or less
      return notes;
    }
    return null;
  }
  const barsOf = notes => [0, 1, 2, 3].map(b => notes.filter(n => n.bar === b));
  // two-phrase passage for a combination type
  const COMBO = { pp: "Parallel period", cp: "Contrasting period", rp: "Repeated phrase", ppg: "Parallel phrase group", cpg: "Contrasting phrase group" };
  const COMBOW = { pp: "the phrases begin alike (a, a′), and the first ends open (half cadence) while the second closes (authentic cadence): antecedent and consequent.", cp: "the phrases begin differently (a, b), the first open and the second closed: antecedent and consequent.", rp: "the second phrase is the same as the first.", ppg: "the phrases begin alike (a, a′) but both end closed, so they don't form antecedent and consequent.", cpg: "the phrases are different (a, b) and both end closed, so they belong together without forming a period." };
  function passage(H, type) {
    for (let g = 0; g < 60; g++) {
      const k = H.key(H.rnd(KEYS), "major");
      const end1 = type === "pp" || type === "cp" ? "open" : type === "rp" ? H.rnd(["open", "closed"]) : "closed";
      const p1 = H.rnd(end1 === "open" ? OPEN : CLOSE), m1 = melody(H, p1, end1);
      if (!m1) continue;
      let p2, m2;
      if (type === "rp") { p2 = p1; m2 = m1.map(n => Object.assign({}, n)); }
      else if (type === "pp" || type === "ppg") { p2 = type === "pp" ? CLOSE[OPEN.indexOf(p1)] : H.rnd(CLOSE.filter(x => x[0].join() === p1[0].join() && x[1].join() === p1[1].join() && x !== p1).concat([[p1[0], p1[1], [4, 5], [1]]])); m2 = melody(H, p2, "closed", barsOf(m1).slice(0, 2)); if (m2 && m2.map(n => n.i).join() === m1.map(n => n.i).join()) continue; }
      else { p2 = H.rnd(BRIDGE); m2 = melody(H, p2, "closed"); if (m2 && barsOf(m2)[0].map(n => n.i).join() === barsOf(m1)[0].map(n => n.i).join()) continue; }
      if (!m2) continue;
      if (type === "ppg" && p1[3][0] !== 1) continue;
      return { k, type, p: [p1, p2], m: [m1, m2] };
    }
    return null;
  }
  function specOf(H, x, o = {}) {
    const mel = [], bass = [];
    [0, 1].forEach(ph => {
      x.m[ph].forEach((n, j) => mel.push(Object.assign({ k: [H.nmO(dn(H, x.k, n.i))], q: n.q }, o.br && j === 0 ? { bs: ph ? (x.type === "pp" || x.type === "ppg" ? "a′" : x.type === "rp" ? "a" : "b") : "a" } : {}, o.br && j === x.m[ph].length - 1 ? { be: true } : {})));
      x.p[ph].forEach((bar, b) => bar.forEach(d => { const c = H.diat(x.k, d); bass.push({ k: H.lh(c), q: bar.length === 1 ? 4 : 2, lab: o.labs ? H.rnOf(x.k, d) : null }); }));
    });
    return { type: "score", vf: x.k.vf, sig: x.k.sig, time: "4/4", bpm: 112, rowW: 900, bars: H.toBars({ t: [mel], b: [bass] }) };
  }

  // text diagrams
  const DIAG = [
    ["a (open) → a′ (closed)", "Parallel period"], ["a (open) → b (closed)", "Contrasting period"], ["a (any) → a (same)", "Repeated phrase"],
    ["a (closed) → a′ (closed)", "Parallel phrase group"], ["a (closed) → b (closed)", "Contrasting phrase group"],
    ["open → open → closed (three phrases)", "Three-phrase period"], ["open → open → open → closed (four phrases)", "Double period"],
    ["a (weak: IAC) → a′ (closed: PAC)", "Parallel period"], ["a (weak: DC) → b (closed: PAC)", "Contrasting period"],
  ];
  const DNAMES = ["Parallel period", "Contrasting period", "Repeated phrase", "Parallel phrase group", "Contrasting phrase group", "Three-phrase period", "Double period"];
  const FACTS = [
    ["A phrase is…", "a passage with a sense of completeness, like a sentence, usually ending with a cadence", ["any four bars", "a short motive", "a section of a sonata"], "Most strongly marked by a melodic arch and a cadential gesture."],
    ["Phrases are labeled with…", "lowercase letters (a, a′, b)", ["Roman numerals", "x, y, z", "capital letters only"], "a′ (“a prime”) is a varied return of a."],
    ["A divided phrase is made of…", "sub-phrases that show too little harmonic progression to be phrases themselves", ["two complete phrases", "two cadences", "a motive and its inversion"], "Each sub-phrase covers a harmonic motion, but only the phrase ends with a cadence."],
    ["A sentence has two phases:", "presentation and continuation", ["antecedent and consequent", "exposition and development", "verse and chorus"], "An idea, repeated or sequenced, then material leading to a cadence."],
    ["Why can the 12-bar blues be considered a sentence?", "it's a series of fragments with no inner cadence", ["it has two cadences", "it modulates", "it's in ternary form"], "Like a presentation followed by a continuation."],
    ["A period is…", "two phrases forming antecedent and consequent, the second with a more conclusive cadence", ["any two phrases", "a single long phrase", "a phrase with a deceptive cadence"], "Open (or weak), then closed."],
    ["A balanced period has…", "phrases of the same length", ["the same melody twice", "two authentic cadences", "no cadences"], "Phrases of different lengths make it asymmetrical."],
    ["A progressive period…", "modulates", ["has three phrases", "is always parallel", "ends with a half cadence"], "It ends in a different key."],
    ["What makes a double period?", "four phrases where the cadence ending the first pair is weaker than the final cadence", ["two periods in different songs", "two phrases repeated", "any eight bars"], "The middle cadence lacks closure, so the four phrases don't split into two pairs."],
    ["Small, distinctive melodic units that aren't developed like motives are called…", "figures or gestures", ["periods", "sentences", "cadences"], "Distinctive, but not developed."],
    ["In a double period, the second phrase can end with an authentic cadence when…", "it's in a contrasting key (like the relative major)", ["it's in the tonic", "it's a plagal cadence", "never"], "The contrasting key provides the needed openness."],
  ];

  // Real music for "On the staff" (Dec 19 2026, at the instructor's request: from the Fall 2026 course quiz; public-domain music only).
  // ans: accepted answers (first = the one offered as a choice; any other is kept out of the wrong choices and named in the explanation).
  const RTYPE = { rp: "Repeated phrase", pp: "Parallel period", cp: "Contrasting period", ppg: "Parallel phrase group", cpg: "Contrasting phrase group", sp: "Single phrase", sen: "Sentence", three: "Three-phrase group", dp: "Double period", ppp: "Progressive parallel period", pppg: "Progressive parallel phrase group" };
  const RTYPEW = { rp: "the second phrase repeats the first.", pp: "two phrases begin alike (a, a′); the first ends open, the second closes in the home key: antecedent and consequent.", cp: "two phrases begin differently (a, b); the first ends open, the second closes: antecedent and consequent.", ppg: "the phrases begin alike but each comes to its own close, so they don't form antecedent and consequent.", cpg: "different phrases that each close, so they belong together without forming a period.", sp: "one phrase, with no inner cadence dividing it.", sen: "a short idea, its repetition (the presentation), then a continuation that drives on to the cadence.", three: "three phrases, the last bringing the strongest close.", dp: "four phrases in two pairs: the first pair ends open, the second pair closes.", ppp: "a parallel period whose consequent closes in a new key (it modulates).", pppg: "phrases that begin alike and move to a new key, without the open-closed pairing of a period." };
  const REAL = [
    ["beethoven-ab", "png", "Ludwig van Beethoven, Piano Sonata in A♭ major, Op. 26, mvt. 1 (theme)", ["pp", "dp"]],
    ["beethoven-bb", "png", "Ludwig van Beethoven, Piano Sonata in B♭ major, Op. 22, Menuetto", ["cp"]],
    ["beach", "png", "Amy Beach, Mazurka, Op. 40, No. 3", ["sen"]],
    ["brahms", "png", "Johannes Brahms, “Die Sonne scheint nicht mehr”", ["rp"]],
    ["lang", "png", "Lang, Arabeske", ["pp"]],
    ["lawes", "png", "Henry Lawes, “As Spring the Winter Doth Succeed” (1638)", ["dp"]],
    ["mozart-k377", "png", "Wolfgang Amadeus Mozart, Violin Sonata in F major, K. 377, mvt. 2", ["pp"]],
    ["go-down-moses", "png", "African American spiritual, “Go Down, Moses”", ["rp"]],
    ["haydn", "png", "Joseph Haydn, Piano Sonata", ["ppp"]],
    ["weber", "png", "Carl Maria von Weber, Variations on “Vien qua, Dorina bella”", ["three"]],
    ["little-brown-jug", "png", "Joseph E. Winner, “Little Brown Jug”", ["rp", "ppg"]],
    ["mozart-zufriedenheit", "png", "Wolfgang Amadeus Mozart, “Die Zufriedenheit”", ["three"]],
    ["michael-row", "png", "Spiritual, “Michael, Row the Boat Ashore”", ["pp"]],
    ["beethoven-d", "png", "Ludwig van Beethoven, Piano Sonata in D major, Op. 28, mvt. 2", ["ppp"]],
    ["bologne", "jpg", "Joseph Bologne, Chevalier de Saint-Georges, String Quartet", ["pp"]],
    ["ponce", "jpg", "Esteban Ponce de León, “Veni”", ["cp"]],
    ["shalom-aleichem", "jpg", "Traditional Hebrew, “Shalom Aleichem”", ["ppg"]],
    ["chaminade", "png", "Cécile Chaminade, Rigaudon", ["ppg"]],
    ["burleigh", "png", "H. T. Burleigh, Southland Sketches, No. 4", ["pppg"]],
    ["landini", "jpg", "Francesco Landini, “Ecco la primavera”", ["sen", "three"]],
    ["mendelssohn", "png", "Felix Mendelssohn, Song Without Words in G minor", ["ppp", "pppg"]],
    ["mo-li-hua", "png", "Traditional Chinese, “Mo Li Hua” (Jasmine Flower)", ["sen"]],
    ["tingue", "jpg", "Children's song from Cameroon, “Tingué Tingué”", ["sen"]],
  ];
  function makeReal(H) {
    const [id, ext, title, ans] = H.rnd(REAL), main = RTYPE[ans[0]], also = ans.slice(1).map(a => RTYPE[a]);
    const fig = `<figure class="ph-real"><img src="assets/img/phrases-real/${id}.${ext}" alt="Score excerpt: ${H.esc(title)}." loading="lazy"><audio controls preload="none" src="assets/audio/phrases-real/${id}.mp3">Your browser can't play this audio clip.</audio><figcaption>${H.esc(title)}</figcaption><p class="note lcite fair-use" data-fair-use></p></figure>`;
    const wrong = Object.values(RTYPE).filter(v => v !== main && !also.includes(v));
    return H.mc("Listen while you follow the score. What formal type is this?", main, wrong,
      `${main}: ${RTYPEW[ans[0]]}` + (also.length ? ` (It can also be heard as a ${also.join(" or a ").toLowerCase()}.)` : ""),
      { kicker: "On the staff · real music", fig, nWrong: 4 });
  }
  function make(mode, H) {
    if (mode === "staff" && Math.random() < .5) return makeReal(H);
    if (mode === "staff") {
      const type = H.rnd(Object.keys(COMBO)), x = passage(H, type);
      if (!x) return null;
      const spec = specOf(H, x), ans = specOf(H, x, { br: true, labs: true });
      const cad = p => p[3][0] === 5 ? "a half cadence (open)" : "an authentic cadence (closed)";
      return H.mc(`In ${x.k.label}: bars 1–4 and 5–8 are two phrases. How do they combine?`, COMBO[type], Object.values(COMBO), `Phrase 1 ends with ${cad(x.p[0])}; phrase 2 ends with ${cad(x.p[1])}. ${COMBO[type]}: ${COMBOW[type]}`, { kicker: "On the staff", staff: spec, staffAns: ans, playQ: H.scorePlay(spec), playQLabel: "Play", nWrong: 4 });
    }
    if (mode === "diagram") {
      const [d, a] = H.rnd(DIAG);
      return H.mc(`Phrase plan: ${d}. What's the combination?`, a, DNAMES, `Open = half (or plagal half, secondary half) cadence; weak = deceptive or imperfect authentic; closed = perfect authentic or plagal. ${a}.`, { kicker: "Phrase diagrams" });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Terms" });
  }

  function reference() {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Combination</th><th scope="col">Phrases and cadences</th></tr></thead><tbody>
      <tr><td><b>Repeated phrase</b></td><td>a (any) – a (same)</td></tr>
      <tr><td><b>Parallel period</b></td><td>a (open) – a′ (closed)</td></tr><tr><td><b>Contrasting period</b></td><td>a (open) – b (closed)</td></tr>
      <tr><td><b>Parallel phrase group</b></td><td>a (closed) – a′ (closed)</td></tr><tr><td><b>Contrasting phrase group</b></td><td>a (closed) – b (closed)</td></tr>
      <tr><td><b>Three-phrase period</b></td><td>open or weak – open or weak – closed</td></tr>
      <tr><td><b>Double period</b></td><td>open/weak – open/weak – open/weak – closed</td></tr></tbody></table></div>
      <p class="legend">Open: half, plagal half, secondary half cadences. Weak: deceptive, imperfect authentic. Closed: (perfect) authentic, plagal.</p>`;
  }

  const ex = (H, type) => { const x = passage(H, type); return x ? specOf(H, x, { br: true, labs: true }) : null; };
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "What is a phrase?", kick: "Musical sentences", render: () => `${BIG("route", `Writers agree that a phrase must show some degree of completeness and come to a point of relative repose.`)}<p>In this course:</p>
      <div class="callout"><b>Phrase</b>A passage distinguished by melodic and harmonic features that give it a sense of “completeness,” like a sentence in language. A melodic arch ending in a strong cadential gesture marks a phrase most clearly; elision, a missing melody, or an amorphous line can blur it while keeping its function.</div>
      <p>Label phrases with lowercase letters: <b>a</b> for the first, <b>a′</b> (“a prime”) for a varied return, <b>b</b> for contrasting material, and so on.</p>` },
    { title: "Indivisible or divided", kick: "Phrase structure", render: () => `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("route")}</span><div><b>Indivisible phrases</b><p>Can't be split into smaller units.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Divided phrases</b><p>Are made of <b>sub-phrases</b>: smaller melodic units with too little harmonic progression to be phrases themselves. A phrase ends with a cadence; sub-phrases divide it into two or more harmonic motions. In a typical hymn, the first phrase may have two sub-phrases (I to IV, then I to V) while the second spans one complete T–PD–D–T motion.</p></div></li></ul>
      <p>Small melodic units that are distinctive but not developed like motives are called <b>figures</b> or <b>gestures</b>.</p>`
      + PX("bach-herz-und-mund.png", 2064, 294, "Bach, Herz und Mund und Tat und Leben: one line of flowing triplet eighth notes in G major, 3/4, with no break until the end.", "An indivisible phrase: J. S. Bach, Cantata 147, “Herz und Mund und Tat und Leben.” The triplets run on without a place to stop.")
      + PX("nearer-my-god.png", 2184, 977, "Nearer, My God, to Thee, two phrases in G major with chord symbols. Brackets above the staff mark each phrase and the two sub-phrases inside it: phrase 1 has sub-phrases G to C and G to D7; phrase 2 has G to C and G/D, D7, G.", "A divided phrase: the hymn “Nearer, My God, to Thee” (words by Sarah Flower Adams). Phrase 1 splits into two harmonic motions, I to IV and I to V; phrase 2's second half makes one full T–PD–D–T motion.", "nearer-my-god") },
    { title: "The sentence", kick: "Presentation + continuation", render: () => `${BIG("note", `A <b>sentence</b> is a phrase with a specific construction: a melodic idea is repeated or sequenced, then followed by related or unrelated material leading to a cadence (<i>Music Theory for the 21st-Century Classroom</i>).`)}<p>Typically eight bars, it splits into a <b>presentation</b> and a <b>continuation</b>:</p>
      <p class="steprow" aria-label="Sentence: idea, idea repeated, continuation, cadence"><span>idea (2 bars)</span><span>idea again or sequenced (2)</span><span class="hot">continuation (3–4)</span><i>→</i><span>cadence</span></p>
      <p>Cécile Chaminade's <i>Idylle</i> shows it clearly. Two short presentation units state the idea twice; the continuation picks up speed and runs to the cadence.</p>`
      + PX("chaminade-idylle.png", 2176, 970, "Chaminade, Idylle Op. 126 No. 1, in 6/8 for piano: brackets above the staff mark presentation phase part 1, presentation phase part 2, and a long continuation phase ending at the point of cadence.", "Cécile Chaminade, <i>Idylle</i>, Op. 126 No. 1: a sentence.", "chaminade-idylle")
      + `<p>The <b>12-bar blues</b> can be thought of as a sentence: a series of fragments with no inner cadence. For more, see <a href="https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/35-sentences-and-periods/" target="_blank" rel="noopener">“Sentences and Periods” in <i>Fundamentals, Function, and Form</i></a>.</p>` },
    { title: "Pairs: periods", kick: "Antecedent and consequent", render: (H, k, U) => {
      return `<p>Phrases combine according to <b>closure</b>: the more open a phrase ends, the more likely it's followed by a phrase with a more final cadence. A <b>period</b> is a pair of phrases that group naturally: an <b>antecedent</b> and a <b>consequent</b>, usually with progressively more conclusive cadences. Periods can be:</p>
        <ul><li><b>balanced</b> (phrases the same length) or <b>asymmetrical</b>;</li><li><b>parallel</b> (similar beginnings) or <b>contrasting</b>;</li><li>in one key, or <b>progressive</b> (modulating).</li></ul>`
        + `<p>The first two phrases of Bill Withers' “Lean On Me” make a parallel period: phrase 1 ends on a half cadence, phrase 2 starts the same way and closes with an authentic cadence. The two phrases after them are the next step's subject: a repeated phrase.</p>`
        + PX("lean-on-me.png", 2400, 1419, "Lean On Me in C major, four lines of melody with chord symbols C, F, G. The first two lines are labeled parallel period, a then a prime: phrase 1 ends in a half cadence, phrase 2 in an authentic cadence. The last two lines are labeled repeated phrase, b then b, both ending in authentic cadences.", "Bill Withers, “Lean On Me” (1972) (lyrics not shown).", "lean-on-me");
    } },
    { title: "Phrase groups", kick: "Together, but not a period", render: (H, k, U) => {
      return `<p>A <b>phrase group</b> is two or more phrases that seem to belong together but don't form antecedent and consequent: for instance, both end closed. It can be parallel or contrasting. The <b>repeated phrase</b> is one kind of phrase group.</p>`
        + `<p>The second pair of phrases in “Lean On Me” (previous step) is a <b>repeated phrase</b>: the same b phrase twice, each ending closed. François Couperin's <i>Le Petit-Rien</i> is a <b>parallel phrase group</b>: the second phrase starts like the first, and both close.</p>`
        + PX("couperin-petit-rien.jpg", 1280, 800, "Couperin, Le Petit-Rien, in D major for keyboard: two phrases that begin alike, the second marked forte.", "François Couperin, <i>Le Petit-Rien</i>, from <i>Pièces de clavecin</i> (1722).", "couperin-petit-rien");
    } },
    { title: "Three and four phrases", kick: "Chains and double periods", render: () => `${BIG("clock", `In a <b>three-phrase period</b> (sometimes called a phrase chain), the phrases belong together and the last has the most conclusive cadence.`)}<p>In this chorus from Mozart's <i>Le nozze di Figaro</i>, phrase 1 closes with an authentic cadence, phrase 2 opens up with a half cadence, and phrase 3 answers with a PAC.</p>`
      + PX("mozart-giovani-liete.jpg", 1828, 903, "Mozart, Giovani liete, in G major: three lines, each labeled phrase 1, 2 and 3 of 3, with chord symbols; phrase 1 ends with an authentic cadence, phrase 2 with a half cadence on D7, phrase 3 with a perfect authentic cadence.", "W. A. Mozart, “Giovani liete,” from <i>Le nozze di Figaro</i> (1786): a three-phrase period.", "mozart-giovani-liete")
      + `<p>Four phrases in two pairs form a <b>double period</b> when the cadence ending the first pair is weaker than the one ending the whole group. In Amy Beach's “Phantoms”: phrase 1, IAC in A major; phrase 2, IAC in C♯ minor (weaker because of the modulation); phrase 3, IAC in A; phrase 4, PAC in A.</p>`
      + PX("beach-phantoms.jpg", 2400, 1788, "Amy Beach, Phantoms, Allegretto scherzando in A major, 3/8, for piano: sixteen bars on three systems.", "Amy Beach, “Phantoms,” from <i>Four Sketches</i>, Op. 15 (1892): a double period.", "beach-phantoms")
      + `<p>The key: the four phrases don't split into two pairs because there's no closure in the middle. In the verse of Dave Frishberg's “Dodger Blue,” phrase 1 closes with a PAC, but phrases 2 and 3 both end on half cadences, so nothing settles until phrase 4's PAC.</p>`
      + PX("dodger-blue.png", 2200, 1394, "Dodger Blue, verse, four lines in C major with chord symbols, each labeled phrase 1 to 4; cadences marked PAC, HC, HC, PAC.", "Dave Frishberg, “Dodger Blue,” verse (lyrics not shown).", "dodger-blue")
      + `<p>Phrase 2 can also supply the openness with an authentic cadence in a contrasting key, such as the relative major, as in the finale of Clara Schumann's Piano Concerto.</p>`
      + PX("schumann-concerto.jpg", 2400, 3639, "Clara Schumann, Piano Concerto in A minor, third movement: the opening theme for piano, four phrases on several systems.", "Clara Schumann, Piano Concerto in A minor, Op. 7 (1835), third movement: a double period whose second phrase cadences in the relative major.", "schumann-concerto") },
    { title: "Phrase diagrams", kick: "Reference", render: (H) => reference(H) },
    { title: "Quick check", kick: "Before the drills", render: (H) => H.check("a (half cadence) → a′ (perfect authentic cadence):", "Parallel period", ["Contrasting period", "Parallel phrase group", "Double period"], "Open, then closed, with similar beginnings.") + [FACTS[3], FACTS[5], FACTS[8]].map(([q, a, w, y]) => H.check(q, a, w, y)).join("") },
  ] };

  return {
    key: "silverapps-phrases-v1", lesson, make, reference,
    modes: [{ id: "staff", kicker: "On the staff" }, { id: "diagram", kicker: "Phrase diagrams" }, { id: "terms", kicker: "Terms" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "What marks a phrase most clearly?", "a": "a melodic arch ending in a strong cadential gesture", "w": ["a change of time signature", "a loud dynamic", "a new instrument entering"], "hint": "Read the course's definition of a phrase.", "why": "A phrase reaches a point of repose, most clearly with a cadence at the end of a melodic arch."}, {"s": 1, "q": "A phrase comes back varied. How is it labeled?", "a": "a′ (“a prime”)", "w": ["b", "A", "x′"], "hint": "Phrases get lowercase letters; contrasting material gets the next letter.", "why": "a′ is a varied return of a; b is contrasting; x′ is for motives."}, {"s": 2, "q": "What's the difference between a phrase and a sub-phrase?", "a": "A sub-phrase has too little harmonic progression to be a phrase; a phrase ends with a cadence", "w": ["Sub-phrases are always longer", "A sub-phrase ends with a perfect authentic cadence", "There's no difference"], "hint": "A divided phrase is made of sub-phrases.", "why": "Only the full phrase reaches a cadence; sub-phrases divide it into smaller harmonic motions."}, {"s": 3, "q": "A sentence's presentation usually consists of…", "a": "a short idea, then the idea repeated or sequenced", "w": ["two complete phrases", "a cadence followed by a new idea", "an antecedent and a consequent"], "hint": "idea (2 bars), idea again (2), then continuation.", "why": "Presentation: idea + its repetition. Then the continuation leads to the cadence."}, {"s": 4, "q": "In a period, how do the two phrases usually end?", "a": "the second with a more conclusive cadence than the first", "w": ["both with perfect authentic cadences", "the first with the stronger cadence", "neither with a cadence"], "hint": "Antecedent, then consequent.", "why": "The antecedent ends more open; the consequent closes."}, {"s": 4, "q": "a (half cadence) → b (perfect authentic cadence) is a…", "a": "contrasting period", "w": ["parallel period", "parallel phrase group", "double period"], "hint": "The second phrase begins with different material.", "why": "Open then closed, with different beginnings: contrasting period."}, {"s": 4, "q": "A period that modulates is called…", "a": "progressive", "w": ["parallel", "balanced", "asymmetrical"], "hint": "Periods can stay in one key or move.", "why": "A progressive period ends in a different key from the one it starts in."}, {"s": 5, "q": "Two phrases both end with authentic cadences and begin alike. What are they?", "a": "a parallel phrase group", "w": ["a parallel period", "a contrasting period", "a sentence"], "hint": "Without an open first cadence there's no antecedent–consequent pair.", "why": "Both closed: a phrase group, not a period. Similar beginnings make it parallel."}, {"s": 6, "q": "Four phrases where the cadence ending the first pair is weaker than the one ending all four form a…", "a": "double period", "w": ["three-phrase period", "phrase group", "sentence"], "hint": "Two pairs, with no full closure in the middle.", "why": "That's the definition of a double period."}, {"s": 1, "q": "What two qualities must a phrase have?", "a": "some completeness, and a point of relative repose", "w": ["a melodic leap and a key change", "at least eight bars", "a repeated motive"], "hint": "Like a sentence in language.", "why": "A phrase is complete and comes to rest at its end."}, {"s": 1, "q": "What can blur where a phrase ends?", "a": "elision, a missing melody, or an amorphous line", "w": ["a strong cadence", "a melodic arch", "a clear rest"], "hint": "They blur it but keep its function.", "why": "Elisions and unclear lines can hide the phrase ending."}, {"s": 2, "q": "A phrase that can't be split into smaller units is…", "a": "indivisible", "w": ["divided", "a sub-phrase", "a figure"], "hint": "No sub-phrases.", "why": "Divided phrases contain sub-phrases; indivisible ones don't."}, {"s": 2, "q": "Small melodic units that are distinctive but not developed like motives are called…", "a": "figures or gestures", "w": ["sub-phrases", "periods", "cadences"], "hint": "Not quite motives.", "why": "Figures and gestures are distinctive but undeveloped."}, {"s": 3, "q": "A sentence is typically how long?", "a": "eight bars", "w": ["four bars", "twelve bars", "sixteen bars"], "hint": "2 + 2 + 3–4.", "why": "Idea, repeated idea, then a 3–4-bar continuation to the cadence."}, {"s": 3, "q": "Which common pattern can be thought of as a sentence?", "a": "the 12-bar blues", "w": ["the AABA song form", "a minuet and trio", "a fugue subject"], "hint": "Fragments with no inner cadence.", "why": "The 12-bar blues runs through fragments to one cadence at the end."}, {"s": 4, "q": "In a period, the first phrase is the…", "a": "antecedent", "w": ["consequent", "continuation", "presentation"], "hint": "It comes before.", "why": "The antecedent is answered by the consequent."}, {"s": 4, "q": "A period whose two phrases begin alike is…", "a": "parallel", "w": ["contrasting", "asymmetrical", "progressive"], "hint": "a and a′.", "why": "Similar beginnings make a parallel period."}, {"s": 5, "q": "Two phrases belong together but both end closed. That's a…", "a": "phrase group", "w": ["period", "double period", "sentence"], "hint": "Not antecedent and consequent.", "why": "With no open first cadence, they form a phrase group, not a period."}, {"s": 6, "q": "In a three-phrase period, which phrase has the most conclusive cadence?", "a": "the last", "w": ["the first", "the middle", "they're all equal"], "hint": "The phrases build to it.", "why": "A three-phrase period saves its strongest cadence for the end."}, {"s": 6, "q": "A piece's second phrase ends with an IAC in a new key. Why is that cadence weaker than one in the home key?", "a": "it arrives somewhere other than home", "w": ["it's a half cadence", "it has no melody", "it's a deceptive cadence"], "hint": "Think about the modulation.", "why": "An arrival away from the home key is weaker than one back home."}, {"s": 7, "q": "a (closed) – b (closed) is a…", "a": "contrasting phrase group", "w": ["contrasting period", "parallel phrase group", "repeated phrase"], "hint": "Both closed, different beginnings.", "why": "Two closed phrases with contrasting material form a contrasting phrase group."}, {"s": 7, "q": "Which cadences count as weak?", "a": "deceptive and imperfect authentic", "w": ["half and plagal half", "perfect authentic and plagal", "secondary half and half"], "hint": "Not open, not fully closed.", "why": "Open: half types. Weak: deceptive, IAC. Closed: PAC, plagal."}];
