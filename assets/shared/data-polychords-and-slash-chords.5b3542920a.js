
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

window.CHR_ONLY = "poly";   // which part of the chromatic-chords material this lesson shows (read by chromatic.js)

(window.FAMS = window.FAMS || {}).mix = (() => {
  // examples from Dr. Silverman's course materials (assets/img|audio/chromatic); lyrics removed, excerpts used for educational purposes
  const CX = (f, w, h, alt, cap, aud, max) => { if (aud && !Array.isArray(aud)) { max = aud; aud = null; } return `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/chromatic/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">This browser can't play this audio clip.</audio>` : ""}<img src="assets/img/chromatic/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`; };
  // ===== Mode Mixture: content (lesson + drills). Engine: build/harmony/engine.js =====
  const okSp = c => c.tones.every(n => Math.abs(n.a) < 2);
  // borrowed chords in a major key, built from the parallel (natural) minor
  const BOR = [
    { d: 1, q: "m", rn: "i" }, { d: 2, q: "d", rn: "ii°" }, { d: 2, q: "h7", rn: "iiø7" }, { d: 3, q: "M", rn: "♭III" },
    { d: 4, q: "m", rn: "iv" }, { d: 4, q: "m7", rn: "iv7" }, { d: 5, q: "m", rn: "v" }, { d: 6, q: "M", rn: "♭VI" }, { d: 7, q: "M", rn: "♭VII" }, { d: 7, q: "o7", rn: "vii°7", lt: true },
  ];
  const MAJRN = ["I", "ii", "iii", "IV", "V", "vi", "vii°"];
  const pm = (H, k) => H.key(k.name, "minor");
  function bor(H, k, b, inv = 0) {
    const root = b.lt ? H.deg(k, 7) : H.deg(pm(H, k), b.d);
    const c = H.chord(root, b.q, inv);
    const sev = c.tones.length === 4, figs = sev ? ["7", "65", "43", "42"] : ["", "6", "64"];
    const base = b.rn.replace(/7$/, "");
    const rn = sev ? base + figs[inv] : b.rn + figs[inv];
    return { c, rn, b };
  }
  const usable = (H, k) => BOR.every(b => okSp(bor(H, k, b).c));
  function pickKey(H) { for (let i = 0; i < 40; i++) { const k = H.randKey(["major"]); if (usable(H, k)) return k; } return H.key("C", "major"); }
  const spell = (H, c) => c.tones.map(H.nm).join("–");
  const diatRN = (k, d) => MAJRN[d - 1];
  function whyB(H, k, s) {
    const d = s.b.d, dc = H.diat(k, d, s.c.tones.length === 4), m = pm(H, k);
    const ch = s.c.tones.filter(n => !H.inKey(k, n)).map(H.nm);
    return `{sym:${s.c.sym}} is ${spell(H, s.c)}. ${ch.length ? `${ch.join(" and ")} ${ch.length > 1 ? "come" : "comes"} from ${m.label}, the parallel minor.` : ""} ${s.b.lt ? `It's the leading-tone 7th chord with le (♭6̂) borrowed from minor, so it's fully diminished: {rn:${s.rn}}.` : `In ${k.label} the chord on that degree is normally {sym:${dc.sym}} ({rn:${diatRN(k, d)}}); borrowed from minor it becomes {rn:${s.rn}}${/^♭/.test(s.b.rn) ? ": capital for a major chord, ♭ for the lowered root" : /^[iv]/.test(s.b.rn) ? ": lower case for minor (or diminished)" : ""}.`}`;
  }
  // near-miss labels for a borrowed chord
  function wrongRN(s) {
    const r = s.rn, out = new Set();
    const flip = x => x.replace(/^(♭?)([ivIV]+)/, (_, f, n) => f + (n === n.toUpperCase() ? n.toLowerCase() : n.toUpperCase()));
    out.add(flip(r)); out.add(r.startsWith("♭") ? r.slice(1) : "♭" + r); out.add(flip(r.startsWith("♭") ? r.slice(1) : "♭" + r));
    const alts = { "♭III": ["iii", "III", "♭iii", "V/vi"], "♭VI": ["vi", "VI", "♭vi", "IV"], "♭VII": ["vii°", "VII", "♭vii", "♭VII7"], i: ["I", "vi", "♭I"], iv: ["IV", "ii", "♭IV"], v: ["V", "iii", "♭v"], "ii°": ["ii", "vii°", "♭II"], "iiø7": ["ii7", "viiø7", "♭II7"], iv7: ["IV7", "ii7", "IV△7"], "vii°7": ["viiø7", "vii°7/V", "V7"] };
    (alts[r.replace(/\d+$/, "")] || alts[r] || []).forEach(x => out.add(x + (/\d$/.test(r) && !/\d$/.test(x) ? r.match(/\d+$/)[0] : "")));
    out.delete(r);
    return [...out].filter(x => !/[ivIV]°\d*$/.test(x) || true);
  }
  // secondary decoys for the "kind" mode (major or dom7 / °7 chords that are not borrowed)
  function secDecoy(H, k) {
    for (let i = 0; i < 30; i++) {
      const d = H.rnd([2, 3, 4, 5, 6]), T = H.deg(k, d);
      if (Math.random() < .55) { const q = d === 4 ? "7" : H.rnd(["M", "7"]), c = H.chord(H.up(T, 4, 7), q); if (okSp(c) && H.isChromatic(k, c)) return { c, kind: "dom", rn: (q === "7" ? "V7/" : "V/") + MAJRN[d - 1] }; }
      else { const c = H.chord(H.down(T, 1, 1), "o7"); if (okSp(c) && H.isChromatic(k, c) && d !== 1) return { c, kind: "lt", rn: "vii°7/" + MAJRN[d - 1] }; }
    }
    return { c: H.chord(H.up(H.deg(k, 5), 4, 7), "7"), kind: "dom", rn: "V7/V" };
  }
  const KIND = { mix: "Mode mixture (borrowed)", dom: "Secondary dominant", lt: "Secondary leading-tone chord", dia: "Diatonic" };
  function progFor(H, k, s) {
    const I = H.diat(k, 1), IV = H.diat(k, 4), V = H.diat(k, 5), I64 = H.diat(k, 1, false, 2);
    const r = s.b.rn, c = s.c;
    const P = {
      "♭VI": [[I, c, H.diat(k, 4), V, I], ["I", "?", "IV", "V", "I"], 1],
      "♭VII": [[I, H.diat(k, 4), c, I], ["I", "IV", "?", "I"], 2],
      "♭III": [[I, c, IV, I], ["I", "?", "IV", "I"], 1],
      iv: [[I, IV, c, I], ["I", "IV", "?", "I"], 2],
      iv7: [[I, IV, c, V, I], ["I", "IV", "?", "V", "I"], 2],
      "ii°": [[I, c, V, I], ["I", "?", "V", "I"], 1],
      "iiø7": [[I, c, V, I], ["I", "?", "V", "I"], 1],
      v: [[I, c, IV, I], ["I", "?", "IV", "I"], 1],
      i: [[I, c, IV, V, I], ["I", "?", "IV", "V", "I"], 1],
      "vii°7": [[I, IV, c, I], ["I", "IV", "?", "I"], 2],
    }[r];
    return P;
  }
  const CONCEPT = [
    ["Mode mixture (modal borrowing) means…", "using chords from the parallel key", ["using chords from the relative key", "changing key with a cadence", "using two modes at once in different instruments"], "Parallel keys share a tonic: C major borrows from C minor."],
    ["Does mode mixture change the key?", "no: only a cadence can confirm a new key", ["yes, always", "yes, if the chord is minor", "only in minor keys"], "Borrowed chords color the key without leaving it."],
    ["In a major key, a major chord changed to minor (like iv for IV) usually shows…", "mode mixture", ["a secondary dominant", "a modulation", "a Picardy third"], "Major → minor: mixture. Minor → major: usually a secondary dominant."],
    ["In a major key, a minor chord changed to major (like II for ii) usually shows…", "a secondary dominant", ["mode mixture", "a Picardy third", "a Neapolitan"], "D major in C major is V/V, not a borrowed chord."],
    ["What is a Picardy third?", "a major tonic chord at the end of a minor-key passage", ["a minor tonic in a major key", "a chord on the third degree", "a third added above a melody"], "Many minor-key pieces end on I instead of i."],
    ["In minor, using the raised leading tone (V, vii°) is…", "normal in minor, not mode mixture", ["mode mixture", "a secondary function", "a Picardy third"], "The raised 7th (and melodic minor's raised 6th) are native to the minor mode."],
    ["In C major, what does ♭VI show about the chord?", "it's major, built on A♭ (the lowered 6th degree)", ["it's minor, built on A", "it's major, built on A", "it's diminished, built on A♭"], "Capital = major; ♭ = the root is the lowered scale degree."],
    ["Which borrowed chord shares two notes with V and leads well to it?", "iiø⁷", ["♭VII", "♭III", "i"], "iiø⁷ (borrowed from minor) is a strong pre-dominant."],
  ];

  function make(mode, H) {
    // no diminished triad (ii°) in the drills: D° in C major could just as well be vii°/♭III
    const k = pickKey(H), b = H.rnd(BOR.filter(x => x.q !== "d")), inv = b.q.length > 1 && Math.random() < .25 ? 1 : 0;
    const s = bor(H, k, b, b.d === 1 || b.lt ? 0 : inv);
    if (mode === "label") {
      if (Math.random() < .12) {
        const m = H.key(H.rnd(H.KEYS.minor), "minor"), I = H.chord(m.tonic, "M");
        return H.mc(`In ${m.label}, a piece ends on {sym:${I.sym}}. What is it?`, "I", ["i", "III", "V/iv"], `A major tonic at the end of a minor-key passage is a Picardy third: label it I (capital: major).`, { big: `{sym:${I.sym}}`, kicker: `Label it · ${m.label}`, fmt: "rn" });
      }
      return H.mc(`In ${k.label}, label {sym:${s.c.sym}} with a Roman numeral.`, s.rn, wrongRN(s), whyB(H, k, s), { big: `{sym:${s.c.sym}}`, kicker: `Label it · ${k.label}`, fmt: "rn" });
    }
    if (mode === "spell") {
      const w = new Set(), dc = H.diat(k, b.d, s.c.tones.length === 4, s.c.bass);
      if (!b.lt) w.add(dc.sym);
      const r = s.c.tones[0];
      if (r.a === -1) { const e = H.down(r, 1, 0); if (Math.abs(e.a) < 2) w.add(H.chord(e, b.q, s.c.bass).sym); }
      const flipQ = { M: "m", m: "M", d: "m", h7: "m7", m7: "7", o7: "h7" }[b.q]; w.add(H.chord(r, flipQ, s.c.bass).sym);
      const nat = H.N(r.l, r.a + 1); if (b.rn.startsWith("♭")) w.add(H.chord(nat, b.q, s.c.bass).sym);
      if (s.c.tones.length > 1) w.add(H.chord(r, b.q, (s.c.bass + 1) % s.c.tones.length).sym);
      w.delete(s.c.sym);
      return H.mc(`In ${k.label}, which chord is {rn:${s.rn}}?`, s.c.sym, [...w], whyB(H, k, s), { big: s.rn, bigFmt: "rn", kicker: `Spell it · ${k.label}`, fmt: "sym" });
    }
    if (mode === "kind") {
      const r = Math.random();
      if (r < .45) { const bb = H.rnd(BOR.filter(x => !x.lt && x.d !== 1 && x.q !== "d")), ss = bor(H, k, bb); return H.mc(`In ${k.label}, what kind of chord is {sym:${ss.c.sym}}?`, KIND.mix, [KIND.dom, KIND.lt, KIND.dia], whyB(H, k, ss), { big: `{sym:${ss.c.sym}}`, kicker: `Borrowed or secondary? · ${k.label}` }); }
      if (r < .85) { const x = secDecoy(H, k); return H.mc(`In ${k.label}, what kind of chord is {sym:${x.c.sym}}?`, KIND[x.kind], [KIND.mix, KIND.dom, KIND.lt, KIND.dia], `{sym:${x.c.sym}} is ${spell(H, x.c)}. ${x.kind === "dom" ? "It's a major or dom7 chord where the key has a minor or diminished one (or a dom7 on I): a minor chord made major points to a secondary dominant," : "It's fully diminished with a raised note leading up to its target:"} {rn:${x.rn}}.`, { big: `{sym:${x.c.sym}}`, kicker: `Borrowed or secondary? · ${k.label}` }); }
      const d = H.rnd([2, 3, 4, 5, 6]), c = H.diat(k, d, Math.random() < .3);
      return H.mc(`In ${k.label}, what kind of chord is {sym:${c.sym}}?`, KIND.dia, [KIND.mix, KIND.dom, KIND.lt], `{sym:${c.sym}} is ${spell(H, c)}: every note is in ${k.label}. It's diatonic: {rn:${MAJRN[d - 1]}}.`, { big: `{sym:${c.sym}}`, kicker: `Borrowed or secondary? · ${k.label}` });
    }
    // staff
    if (Math.random() < .15) {
      const m = H.key(H.rnd(["A", "E", "D", "G", "C", "B"]), "minor"), I = H.chord(m.tonic, "M");
      const ch = [H.diat(m, 1), H.diat(m, 4), H.diat(m, 5), I], lab = ["i", "iv", "V", "?"];
      const staff = H.grand({ key: m, chords: ch, labels: lab, hl: 3 });
      return H.mc(`Key: ${m.label}. Label the highlighted chord.`, "I", ["i", "III", "V/iv", "♭III"], "The final tonic is major in a minor key: a Picardy third, labeled I.", { kicker: `On the staff · ${m.label}`, fmt: "rn", staff, staffAns: H.grand({ key: m, chords: ch, labels: ["i", "iv", "V", "I"], hl: 3 }), playQ: H.playOf(staff), playQLabel: "Play the progression", play: H.playOf(staff), playLabel: "Play again" });
    }
    const s0 = bor(H, k, b, 0), P = progFor(H, k, s0);
    const staff = H.grand({ key: k, chords: P[0], labels: P[1], hl: P[2] });
    const done = H.grand({ key: k, chords: P[0], labels: P[1].map(x => x === "?" ? s0.rn : x), syms: P[0].map(c => c.sym), hl: P[2] });
    return H.mc(`Key: ${k.label}. Label the highlighted chord.`, s0.rn, wrongRN(s0), whyB(H, k, s0), { kicker: `On the staff · ${k.label}`, fmt: "rn", staff, staffAns: done, playQ: H.playOf(staff), playQLabel: "Play the progression", play: H.playOf(staff), playLabel: "Play again" });
  }

  function reference(H) {
    const k = H.key("C", "major");
    return `<p>Borrowed chords in a major key come from its parallel minor. In C major:</p><div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Label</th><th scope="col">C major</th><th scope="col">Instead of</th></tr></thead><tbody>${BOR.map(b => { const s = bor(H, k, b); return `<tr><td>${H.rnHTML(s.rn)}</td><td>${H.symHTML(s.c.sym)}</td><td>${b.lt ? H.rnHTML("viiø7") : H.rnHTML(MAJRN[b.d - 1] + (b.q.length > 1 && b.d !== 7 ? "7" : ""))}</td></tr>`; }).join("")}</tbody></table></div>
      <p class="legend">Capital = major, lower case = minor, ° = diminished, ø = half-diminished; ♭ before the numeral = lowered root. A major chord made minor → mixture; a minor chord made major → secondary dominant.</p>`;
  }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Borrowing from the parallel key", kick: "Same tonic", keyed: "major", nokeys: true, defKey: "G", render: (H, k, U) => {
      const m = pm(H, k), maj = [1, 2, 3, 4, 5, 6, 7].map(d => H.diat(k, d)), min = [1, 2, 3, 4, 5, 6, 7].map(d => d === 7 ? H.chord(H.deg(m, 7), "M") : d === 5 ? H.chord(H.deg(m, 5), "m") : H.diat(m, d));
      return `<p><b>Mode mixture</b> (also called <i>modal borrowing</i>) means using chords from the <b>parallel</b> key, the key with the same tonic: a passage in ${H.esc(k.label)} using chords from ${H.esc(m.label)}. It is not a modulation: without a cadence in a new key, the chords are simply “borrowed.”</p>`
      + `${U.fig(H.grand({ key: k, chords: maj, labels: MAJRN, syms: maj.map(c => c.sym) }), `${k.label}`)}${U.fig(H.grand({ key: m, chords: min, labels: ["i", "ii°", "III", "iv", "v", "VI", "VII"], syms: min.map(c => c.sym) }), `${m.label} (natural minor)`)}`
      + `<p class="note">Using the raised leading tone (V, vii°) or melodic minor (sol–la–ti–do) in a minor key is <i>not</i> mode mixture: those notes are native to minor.</p>`;
    } },
    { title: "How to label borrowed chords", kick: "Case and flats", keyed: "major", nokeys: true, defKey: "G", render: (H, k, U) => {
      const b3 = bor(H, k, BOR[3]), b6 = bor(H, k, BOR[7]);
      return `<ul><li><b>Same root, different quality:</b> just change the case. IV → <b>iv</b>, I → <b>i</b>, V → <b>v</b>, ii → <b>ii°</b> (or <b>iiø⁷</b>).</li>
      <li><b>Different root:</b> the mediant, submediant and subtonic are a half step lower in minor. Add ♭ to show the lowered root, and a capital for the major quality: <b>♭III</b>, <b>♭VI</b>, <b>♭VII</b>.</li>
      <li>Compare: in ${H.esc(k.label)}, iii is {sym:${H.diat(k, 3).sym}}; ♭III is {sym:${b3.c.sym}}. vi is {sym:${H.diat(k, 6).sym}}; ♭VI is {sym:${b6.c.sym}}.</li></ul>`
      + U.fig(H.grand({ key: k, chords: [H.diat(k, 6), b6.c, H.diat(k, 3), b3.c], labels: ["vi", "♭VI", "iii", "♭III"], syms: [H.diat(k, 6).sym, b6.c.sym, H.diat(k, 3).sym, b3.c.sym] }), "Diatonic chord, then its borrowed replacement.")
      + H.check(`In ${k.label}, how is {sym:${b6.c.sym}} labeled?`, "♭VI", ["vi", "VI", "♭vi"], "Major (capital) on the lowered 6th degree (♭).", "rn");
    } },
    { title: "The borrowed chords", kick: "From minor into major", keyed: "major", nokeys: true, defKey: "C", render: (H, k, U) => {
      const list = BOR.map(b => bor(H, k, b));
      return `<p>These chords become available in ${H.esc(k.label)} by borrowing from ${H.esc(pm(H, k).label)}:</p>`
      + U.fig(H.grand({ key: k, chords: list.slice(0, 5).map(s => s.c), labels: list.slice(0, 5).map(s => s.rn), syms: list.slice(0, 5).map(s => s.c.sym) }), "")
      + U.fig(H.grand({ key: k, chords: list.slice(5).map(s => s.c), labels: list.slice(5).map(s => s.rn), syms: list.slice(5).map(s => s.c.sym) }), "Each one contains at least one note from the parallel minor: me (♭3̂), le (♭6̂) or te (♭7̂).")
      + `<p>The same idea in G, both directions. Borrowing runs the other way too: a minor key can take I, ii, ♯iii and ♮vi from its parallel major.</p>`
      + CX("mixture-chords.png", 2224, 658, "Mode mixture chords in G major: Gm (i), A diminished or A half-diminished 7th (ii° or iiø7), B-flat (flat III), Cm (iv), Dm (v), E-flat (flat VI), F (flat VII). Mode mixture chords in G minor: G (I), Am (ii), Bm (sharp iii), Em (natural vi).", "Borrowed chords in G major (from G minor) and in G minor (from G major).");
    } },
    { title: "Borrowed or secondary?", kick: "The rule of thumb", keyed: "major", nokeys: true, defKey: "F", render: (H, k, U) => {
      const iv = bor(H, k, BOR[4]), II = H.chord(H.up(H.deg(k, 5), 4, 7), "M");
      return `<div class="callout"><b>Which way did it change?</b>A <b>major chord changed to minor</b> (IV → iv, V → v) usually reflects <b>mode mixture</b>. A <b>minor chord changed to major</b> (ii → II) usually makes a <b>secondary dominant</b>.</div>`
      + `<div class="lfigs">${U.fig(H.grand({ key: k, chords: [H.diat(k, 4), iv.c, H.diat(k, 1)], labels: ["IV", "iv", "I"], hl: 1 }), "IV → iv: borrowed", { small: true })}${U.fig(H.grand({ key: k, chords: [H.diat(k, 2), II, H.diat(k, 5)], labels: ["ii", "V/V", "V"], hl: 1 }), "ii → II: secondary dominant (V/V)", { small: true })}</div>`
      + H.check(`In ${k.label}, {sym:${II.sym}} replaces {sym:${H.diat(k, 2).sym}}. What is it most likely to be?`, "a secondary dominant", ["mode mixture", "a Picardy third", "a Neapolitan"], "A minor chord made major: V/V.")
      + H.check(`In ${k.label}, {sym:${iv.c.sym}} replaces {sym:${H.diat(k, 4).sym}}. What is it?`, "mode mixture (iv)", ["a secondary dominant", "a modulation", "a diatonic chord"], "A major chord made minor: borrowed iv.");
    } },
    { title: "Hear the color", kick: "Progressions", keyed: "major", nokeys: true, defKey: "D", render: (H, k, U) => {
      const s6 = bor(H, k, BOR[7]).c, s7 = bor(H, k, BOR[8]).c, s3 = bor(H, k, BOR[3]).c, iv = bor(H, k, BOR[4]).c, ii = bor(H, k, BOR[2]).c;
      const I = H.diat(k, 1), IV = H.diat(k, 4), V = H.diat(k, 5);
      return `<p>Borrowed chords darken a major key for a moment. Play each progression and listen for the borrowed chord.</p><div class="lfigs">`
      + U.fig(H.grand({ key: k, chords: [I, s6, s7, I], labels: ["I", "♭VI", "♭VII", "I"], hl: [1, 2] }), "I – ♭VI – ♭VII – I", { small: true })
      + U.fig(H.grand({ key: k, chords: [I, IV, iv, I], labels: ["I", "IV", "iv", "I"], hl: 2 }), "I – IV – iv – I", { small: true })
      + U.fig(H.grand({ key: k, chords: [I, s3, IV, I], labels: ["I", "♭III", "IV", "I"], hl: 1 }), "I – ♭III – IV – I", { small: true })
      + U.fig(H.grand({ key: k, chords: [I, ii, V, I], labels: ["I", "iiø7", "V", "I"], hl: 1 }), "I – iiø⁷ – V – I", { small: true }) + `</div>`
      + `<h3>In real songs</h3><p>Label every diatonic chord first. Color additions such as add2 or sus9 don't change the Roman numeral: C(add2) in G major is just IV. Then sort the chromatic chords: dom7, dim or a major chord replacing a diatonic minor one points to a secondary function; the rest is often mixture.</p>`
      + CX("youll-be-back.png", 2864, 1580, "Voice and piano excerpt in G major with chord symbols C add 2, D sus 9, D, G, G over F, C over E, A half-diminished 7th, D. The A half-diminished chord has an E-flat in the melody and the piano.", "Lin-Manuel Miranda, “You'll Be Back” from <i>Hamilton</i> (lyrics removed).", ["youll-be-back", "You'll Be Back, excerpt"])
      + `<ul><li>Diatonic: {sym:C(add2)} ({rn:IV}), {sym:D(sus9)} and {sym:D} ({rn:V}), {sym:G} ({rn:I}), {sym:C/E} ({rn:IV6}).</li><li>Secondary: {sym:G/F} is {rn:V42/IV}. The F♮ in the bass leads down to E.</li><li>Mixture: {sym:Aø7} is {rn:iiø7}, borrowed from G minor. Its E♭ is le.</li></ul>`
      + CX("you-keep-me-hangin-on.png", 2928, 1834, "Lead sheet in A major with chord symbols A, Em over G, D, F, then A, Em over G, G, F, Am over E, then C7 sus 4, F, C, and finally G and E7.", "Holland, Dozier and Holland, “You Keep Me Hangin' On,” sung by the Supremes. Notation and recording are raised a half step, into A major, to make the analysis easier. Lyrics removed.", ["you-keep-me-hangin-on", "You Keep Me Hangin' On, excerpt"])
      + `<ul><li>Diatonic: {sym:A} ({rn:I}), {sym:D} ({rn:IV}), {sym:E7} ({rn:V7}).</li><li>Mixture in the first twelve bars: {sym:Em} ({rn:v}, in two inversions), {sym:F} ({rn:♭VI}), {sym:G} ({rn:♭VII}), {sym:Am/E} ({rn:i64}, almost a stand-in for the dominant) and {sym:C} ({rn:♭III}).</li><li>The next twelve bars can be heard two ways. Keep the same functions, and {sym:C7(sus4)} becomes a dominant of a dominant: {rn:V7/IV} in C, which is ♭III. Or hear a modulation to C major, and every chord from {sym:C7(sus4)} to {sym:G} is diatonic in the new key.</li></ul>`;
    } },
    { title: "The Picardy third", kick: "And its opposite", keyed: "minor", nokeys: true, defKey: "A", render: (H, k, U) => {
      const I = H.chord(k.tonic, "M");
      return `<p>Mixture works the other way too. The <b>Picardy third</b> is a <b>major tonic</b> in a minor key, usually at the very end of a piece or phrase. (Where the name comes from has been lost to history.) Label it <b>I</b>.</p>`
      + U.fig(H.grand({ key: k, chords: [H.diat(k, 1), H.diat(k, 6), H.diat(k, 2, false, 1), H.diat(k, 5), I], labels: ["i", "VI", "ii°6", "V", "I"], syms: [], hl: 4 }), `${k.label}: i – VI – ii°⁶ – V – I`)
      + `<p>Hear one in Heinrich Schütz's “Heu mihi, Domine” (from <i>Cantiones sacrae</i>, 1625): i – VI – ii°⁶ – I, with the major tonic arriving at the end.</p>`
      + `<figure class="lfig"><audio controls preload="none" src="assets/audio/chromatic/schutz-heu-mihi.mp3" aria-label="Schütz, Heu mihi, Domine, excerpt" style="width:100%">This browser can't play this audio clip.</audio><figcaption>Heinrich Schütz, “Heu mihi, Domine,” <i>Cantiones sacrae</i> (1625), excerpt.</figcaption></figure>`
      + `<p>The Beatles play with this in “I'll Be Back,” closing minor-mode phrases on major tonics and sliding between the parallel keys all through the song.</p>`
      + `<figure class="lfig"><audio controls preload="none" src="assets/audio/chromatic/ill-be-back.mp3" aria-label="I'll Be Back, excerpt" style="width:100%">This browser can't play this audio clip.</audio><figcaption>The Beatles, “I'll Be Back” (excerpt).</figcaption></figure>`
      + `<p>The opposite, a <b>minor tonic</b> in a major key, is much rarer. It has a name too: see the next step.</p>`;
    } },
    { title: "The Mercury third", kick: "A term by Adam Silverman", render: (H, _k, U) => {
      // The end of the chorus of "We Are the Champions": Dr. Silverman's lead sheet (lyrics removed) and recording excerpt, used for educational purposes
      const fig = `<figure class="lfig"><audio controls preload="none" src="assets/audio/mixture/we-are-the-champions.mp3" aria-label="We Are the Champions, end of the chorus, excerpt" style="width:100%">This browser can't play this audio clip.</audio><img src="assets/img/mixture/we-are-the-champions.png" width="2248" height="500" alt="Lead sheet, F major: F, E-flat 9 sharp 11 over G, A-flat 6, B-flat 7, C 7 sus 4, then F minor and B-flat over F, twice. The melody's A falls to A-flat in bar 3 and the phrase lands on a long F." loading="lazy" style="width:100%;height:auto;background:#fff"><figcaption>Queen, “We Are the Champions” (Freddie Mercury), end of the chorus. Listen for the major tonic at the start and the minor one at the end. Excerpt used for educational purposes.</figcaption></figure>`;
      return `<p>If a major tonic in a minor key is a Picardy third, what is the opposite called: a <b>minor tonic chord (i) arriving in a major-key context</b>? Dr. Adam Silverman calls it the <b>Mercury third</b>, after Freddie Mercury, Queen's singer and the composer of <i>We Are the Champions</i>, whose chorus ends on one. (Dr. Silverman suggests the name; please pass it on!)</p>
      <p>The chorus is in F major (as in the published version), and every diatonic chord of F major appears in it. Only at the end do borrowed chords take over:</p>`
      + fig
      + `<ul><li>{sym:E♭9(♯11)/G} is {rn:♭VII6}: borrowed from F minor, with color tones (9th and ♯11th) added.</li>
      <li>{sym:A♭6} (an A♭ chord with F added) is {rn:♭III}. The melody's A turns to A♭ right here.</li>
      <li>{sym:B♭7} is {rn:IV7}, but its 7th is A♭, the lowered 3rd of F, borrowed again. Then {sym:C7(sus4)} is the dominant; the E♭ sung over it makes it sound like Cm⁷, which would be mode mixture too ({rn:v7}).</li>
      <li>{sym:Fm} is the <b>Mercury third</b>: {rn:i}, a minor tonic where a major one is expected. Rocking between it and {sym:B♭/F} ({rn:IV64} over an F pedal) keeps the minor color going into the verse that follows.</li></ul>`
      + `<div class="callout"><b>Picardy third vs. Mercury third</b>Picardy third: minor key, ends on a <i>major</i> tonic (I). Mercury third: major key, ends on a <i>minor</i> tonic (i). Both are mode mixture applied to the tonic chord itself.</div>`
      + H.check("A phrase full of F-major chords ends on {sym:Fm}. What is it called?", "a Mercury third", ["a Picardy third", "a Neapolitan", "a secondary dominant"], "A minor tonic in a major key: Adam Silverman's “Mercury third.”");
    } },
    { title: "Quick check", kick: "Before the drills", keyed: "major", nokeys: true, defKey: "E♭", render: (H, k) => {
      const a = bor(H, k, BOR[7]), b = bor(H, k, BOR[4]), c = bor(H, k, BOR[8]);
      return H.check(`In ${k.label}, label {sym:${a.c.sym}}.`, a.rn, wrongRN(a).slice(0, 3), whyB(H, k, a), "rn")
        + H.check(`In ${k.label}, which chord is {rn:${c.rn}}?`, c.c.sym, [H.diat(k, 7).sym, H.chord(H.N(c.c.tones[0].l, c.c.tones[0].a + 1), "M").sym, H.chord(c.c.tones[0], "m").sym], whyB(H, k, c), "sym")
        + H.check(`In ${k.label}, {sym:${b.c.sym}} is…`, KIND.mix, [KIND.dom, KIND.lt, KIND.dia], whyB(H, k, b))
        + H.check(CONCEPT[4][0], CONCEPT[4][1], CONCEPT[4][2], CONCEPT[4][3]);
    } },
  ] };

  return {
    key: "silverapps-mixture-v1", lesson, make, reference,
    modes: [{ id: "label", kicker: "Label it" }, { id: "spell", kicker: "Spell it" }, { id: "kind", kicker: "Borrowed or secondary?" }, { id: "staff", kicker: "On the staff" }],
    topics: [],
  };
})();

(window.FAMS = window.FAMS || {}).nea = (() => {
  // examples from Dr. Silverman's course materials (assets/img|audio/chromatic); lyrics removed, excerpts used for educational purposes
  const CX = (f, w, h, alt, cap, aud, max) => { if (aud && !Array.isArray(aud)) { max = aud; aud = null; } return `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/chromatic/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">This browser can't play this audio clip.</audio>` : ""}<img src="assets/img/chromatic/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`; };
  // ===== Neapolitan Chords: content (lesson + drills). Engine: build/harmony/engine.js =====
  const okSp = c => c.tones.every(n => Math.abs(n.a) < 2);
  const nRoot = (H, k) => H.up(k.tonic, 1, 1);                       // ♭2̂: the letter above the tonic, a half step up
  // In major keys: the progression voiced by hand in C major (Adam, Dec 31 2026): ♭II⁶ F4 A♭4 D♭5 moves to I⁶₄ E4 G4 C5 by step in every voice
  const MAJ_V = [["C3", "E4", "G4", "C5"], ["F3", "F4", "A4", "C5"], ["F3", "F4", "A♭4", "D♭5"], ["G3", "E4", "G4", "C5"], ["G3", "D4", "G4", "B4"], ["C3", "E4", "G4", "C5"]];
  const handVoiced = (H, k, chords) => k.label !== "C major" ? chords : chords.map((c, i) => Object.assign({}, c, { v: { bass: H.parse(MAJ_V[i][0]), upper: MAJ_V[i].slice(1).map(H.parse) } }));
  const N = (H, k, inv = 1) => H.chord(nRoot(H, k), "M", inv, inv === 1 ? { rh: Math.random() < .5 ? [0, 2, 0] : [0, 2, 2] } : {});   // ♭II⁶: 3rd in the bass, right hand root + 5th with one of them doubled
  const usable = (H, k) => okSp(N(H, k));
  const T = k => k.mode === "minor" ? "i" : "I";
  function pickKey(H, modes) {
    const on = H.topicsOn(), ms = modes || [on.includes("maj") && "major", on.includes("min") && "minor"].filter(Boolean);
    for (let i = 0; i < 40; i++) { const k = H.randKey(ms.length ? ms : ["minor"]); if (usable(H, k)) return k; }
    return H.key("A", "minor");
  }
  const kt = k => k.mode === "major" ? "maj" : "min";
  const lt5 = (H, k) => H.chord(H.down(H.deg(k, 5), 1, 1), "o7", 0);   // vii°7/V
  const ivc = (H, k, inv = 0) => H.diat(k, 4, false, inv), iiC = (H, k, inv = 1) => H.diat(k, 2, false, inv);
  const ivRN = k => k.mode === "minor" ? "iv" : "IV", iiRN = k => k.mode === "minor" ? "ii°" : "ii";
  const VI = (H, k) => k.mode === "minor" ? H.diat(k, 6) : H.chord(H.down(H.deg(k, 6), 0, 1), "M");  // VI in minor, ♭VI in major
  const VIRN = k => k.mode === "minor" ? "VI" : "♭VI";
  const VofV = (H, k, inv = 0) => H.chord(H.up(H.deg(k, 5), 4, 7), "M", inv);
  // look-alikes for ♭II⁶: chords with the same bass (4̂) or a near-identical spelling
  function lookAlikes(H, k) {
    return [
      { c: iiC(H, k, 1), rn: iiRN(k) + "6", why: `${iiRN(k)}⁶ has the same bass, but its root is the diatonic 2̂ (${H.nm(H.deg(k, 2))}), not ♭2̂.` },
      { c: ivc(H, k, 0), rn: ivRN(k), why: `${ivRN(k)} has 4̂ in the bass too, but its root is 4̂ itself.` },
      { c: VI(H, k), rn: VIRN(k), why: `${VIRN(k)} is built on ♭6̂.` },
      { c: VofV(H, k, 0), rn: "V/V", why: `A major chord on the diatonic 2̂ is V/V, a secondary dominant.` },
    ].filter(x => okSp(x.c));
  }
  const RN_POOL = k => ["♭II6", "♭II", iiRN(k) + "6", ivRN(k), ivRN(k) + "6", VIRN(k), "V/V", "♭II64"];
  const tonesTxt = (H, c) => c.tones.map(H.nm).join("–");
  const whyN = (H, k, c) => `In ${k.label}, 2̂ is ${H.nm(H.deg(k, 2))}; lowered it is ${H.nm(nRoot(H, k))}. The Neapolitan is the major triad on it: ${tonesTxt(H, c)}${c.bass === 1 ? `, here with its 3rd (${H.nm(c.tones[1])}, which is 4̂) in the bass: {rn:♭II6}` : c.bass === 2 ? ", with its 5th in the bass: {rn:♭II64}" : ", in root position: {rn:♭II}"}.`;

  // progressions: index of the Neapolitan slot in each
  function prog(H, k) {
    const n = N(H, k, 1), i64 = H.diat(k, 1, false, 2), V = H.diat(k, 5), I = H.diat(k, 1);
    const opts = k.mode === "minor" ? [
      { ch: [I, ivc(H, k), n, i64, V, I], lab: ["i", "iv", "♭II6", "i64", "V", "i"], at: 2 },
      { ch: [I, n, lt5(H, k), V, I], lab: ["i", "♭II6", "vii°7/V", "V", "i"], at: 1 },
      { ch: [I, VI(H, k), n, V, I], lab: ["i", "VI", "♭II6", "V", "i"], at: 2 },
    ] : [
      { ch: [I, ivc(H, k), n, V, I], lab: ["I", "IV", "♭II6", "V", "I"], at: 2 },
      { ch: [I, H.diat(k, 6), n, i64, V, I], lab: ["I", "vi", "♭II6", "I64", "V", "I"], at: 2 },
    ];
    return H.rnd(opts);
  }

  const USE = [
    ["In ♭II⁶ voiced in keyboard style, what does the right hand play above the bass?", "the root and 5th, doubling one of them", ["the 3rd three times", "only the 3rd and 5th", "the leading tone and the root"], "The 3rd (4̂) is in the bass; the right hand takes ♭2̂ and ♭6̂, doubling the root or the 5th."],
    ["What chord does ♭II⁶ most often move to?", "V (or V⁷)", ["I", "IV", "vi"], "It is a strong pre-dominant: it leads to the dominant, sometimes through i⁶₄ or vii°⁷/V."],
    ["Which scale degree is in the bass of ♭II⁶?", "4̂ (fa)", ["♭2̂ (ra)", "♭6̂ (le)", "1̂ (do)"], "The 3rd of the chord is 4̂, which is why it sounds so much like iv or ii°⁶ at first."],
    ["Where does ♭2̂ (ra) tend to go?", "down, toward the leading tone (through 1̂)", ["up to 3̂", "up to 2̂", "it stays put"], "♭2̂ falls: ♭2̂–1̂–7̂, often with i⁶₄ or vii°⁷/V between ♭II⁶ and V."],
    ["Why does i⁶₄ or vii°⁷/V often come between ♭II⁶ and V?", "to smooth the melodic diminished 3rd from ♭2̂ down to 7̂", ["to avoid parallel octaves in the bass", "to change key", "to double the leading tone"], "With a chord in between, ♭2̂ steps down to 1̂ and then to 7̂."],
    ["The Neapolitan is a…", "major triad", ["minor triad", "diminished triad", "dominant seventh"], "Always major, built on ♭2̂."],
    ["In which mode is the Neapolitan more common?", "minor", ["major", "Dorian", "it is only used in major"], "It appears in both, but it fits minor best: in major it also borrows ♭6̂."],
    ["What does “Neapolitan sixth” refer to?", "♭II in first inversion", ["a chord built on the 6th degree", "a major 6th interval", "an augmented sixth chord"], "It is most often found in first inversion, so ♭II⁶."],
    ["The Neapolitan chord has which function?", "pre-dominant", ["tonic", "dominant", "it has no function"], "Like ii⁶ and iv, it prepares the dominant."],
    ["Why is the chord called “Neapolitan”?", "it was a favorite of composers in Naples in the 18th century", ["it was invented in Naples in the 20th century", "its root is the Neapolitan scale degree", "it was first used in Neapolitan folk songs only"], "The name points to its use by a group of 18th-century composers in Naples."],
  ];

  function make(mode, H) {
    if (mode === "spell") {
      const k = pickKey(H), inv = 1, c = N(H, k, inv), rn = "♭II6";
      const wrong = new Set();
      wrong.add(H.chord(nRoot(H, k), "M", inv ? 0 : 1).sym);
      wrong.add(H.chord(nRoot(H, k), "M", 2).sym);
      wrong.add(H.chord(nRoot(H, k), "m", inv).sym);
      const d2 = H.deg(k, 2), alt = H.chord(d2, "M", inv); if (okSp(alt)) wrong.add(alt.sym);
      const en = nRoot(H, k).a === -1 ? H.down(nRoot(H, k), 1, 0) : null;
      if (en && okSp(H.chord(en, "M", inv))) wrong.add(H.chord(en, "M", inv).sym);
      wrong.delete(c.sym);
      return H.mc(`In ${k.label}, which chord is {rn:${rn}}?`, c.sym, [...wrong], whyN(H, k, c), { big: rn, bigFmt: "rn", kicker: `Spell it · ${k.label}`, fmt: "sym", topic: kt(k) });
    }
    if (mode === "label") {
      const k = pickKey(H);
      if (Math.random() < .55) {
        const inv = 1, c = N(H, k, inv), rn = "♭II6";
        return H.mc(`In ${k.label}, label {sym:${c.sym}} with a Roman numeral.`, rn, RN_POOL(k), whyN(H, k, c), { big: `{sym:${c.sym}}`, kicker: `Label it · ${k.label}`, fmt: "rn", topic: kt(k) });
      }
      const x = H.rnd(lookAlikes(H, k)), n = N(H, k, 1);
      return H.mc(`In ${k.label}, label {sym:${x.c.sym}} with a Roman numeral.`, x.rn, ["♭II6", "♭II"].concat(RN_POOL(k)), `{sym:${x.c.sym}} is ${tonesTxt(H, x.c)}. ${x.why} The Neapolitan sixth here would be {sym:${n.sym}}.`, { big: `{sym:${x.c.sym}}`, kicker: `Label it · ${k.label}`, fmt: "rn", topic: kt(k) });
    }
    if (mode === "staff") {
      const k = pickKey(H), p = prog(H, k);
      let ans = "♭II6", why = whyN(H, k, p.ch[p.at]);
      if (Math.random() < .35) {
        const x = H.rnd(lookAlikes(H, k).filter(y => y.rn !== "V/V" || p.ch[p.at + 1] !== p.ch[p.at]));
        p.ch = p.ch.slice(); p.ch[p.at] = x.c; p.lab = p.lab.slice(); p.lab[p.at] = x.rn; ans = x.rn;
        why = `{sym:${x.c.sym}} is ${tonesTxt(H, x.c)}. ${x.why} The Neapolitan sixth in ${k.label} would be {sym:${N(H, k, 1).sym}}.`;
      }
      const labels = p.lab.map((l, i) => i === p.at ? "?" : l);
      const staff = H.grand({ key: k, chords: p.ch, labels, hl: p.at });
      const done = H.grand({ key: k, chords: p.ch, labels: p.lab, syms: p.ch.map(c => c.sym), hl: p.at });
      return H.mc(`Key: ${k.label}. Label the highlighted chord.`, ans, RN_POOL(k), why, { kicker: `On the staff · ${k.label}`, fmt: "rn", staff, staffAns: done, playQ: H.playOf(staff), playQLabel: "Play the progression", play: H.playOf(staff), playLabel: "Play again", topic: kt(k) });
    }
    // use
    if (Math.random() < .3) {
      const k = pickKey(H), c = N(H, k, 0);
      const others = H.KEYS[k.mode].filter(n => n !== k.name).map(n => H.key(n, k.mode)).filter(x => usable(H, x)).map(x => x.label);
      return H.mc(`{sym:${c.sym}} is the Neapolitan (♭II) of which key?`, k.label, others, `${H.nm(c.tones[0])} is a half step above ${H.nm(k.tonic)}, so it is ♭2̂ of ${k.label}.`, { kicker: "How it's used", topic: kt(k) });
    }
    const [q, a, w, why] = H.rnd(USE);
    return H.mc(q, a, w, why, { kicker: "How it's used" });
  }

  function reference(H) {
    const rows = H.KEYS.minor.map(n => H.key(n, "minor")).filter(k => usable(H, k)).map(k => `<tr><td>${H.accHTML(k.label)}</td><td>${H.symHTML(N(H, k, 0).sym)}</td><td>${H.symHTML(N(H, k, 1).sym)}</td></tr>`).join("");
    return `<p>♭II = a <b>major</b> triad on the lowered 2nd degree. ♭II⁶ puts its 3rd (4̂) in the bass, with the root and 5th above (one of them doubled); it resolves to V (often via i⁶₄ or vii°⁷/V).</p>
      <div class="ltable-wrap"><table class="ltable"><caption>The Neapolitan in minor keys</caption><thead><tr><th scope="col">Key</th><th scope="col">♭II</th><th scope="col">♭II⁶</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { defMode: "minor", steps: [
    { title: "A major chord on ♭2̂", kick: "What it is", keyed: "both", nokeys: true, defKey: "A", render: (H, k, U) => {
      const n0 = N(H, k, 0), n6 = N(H, k, 1), d2 = H.deg(k, 2);
      return `<p>Build a major triad on the second scale degree <b>lowered by a half step</b> (♭2̂, “ra”) for the <b>Neapolitan</b> chord, labeled <b>♭II</b>. Its name points to a group of composers in Naples who used it often in the 18th century.</p>
      <p>In ${H.esc(k.label)}, 2̂ is ${H.esc(H.nm(d2))}; ♭2̂ is <b>${H.esc(H.nm(nRoot(H, k)))}</b>, so ♭II is {sym:${n0.sym}} (${H.esc(tonesTxt(H, n0))}). It is spelled on the letter above the tonic: it is <i>not</i> a chord on a raised 1̂.</p>`
      + U.fig(H.grand({ key: k, chords: [H.diat(k, 1), n6, H.diat(k, 5, true), H.diat(k, 1)], labels: [T(k), "♭II6", "V7", T(k)], syms: [H.diat(k, 1).sym, n6.sym, H.diat(k, 5, true).sym, H.diat(k, 1).sym], hl: 1 }), `♭II⁶ moving to V⁷. Listen to how dark and “far away” the chord sounds.`)
      + `<div class="callout"><b>Three things to remember</b>Always major. Always on ♭2̂. Most often in first inversion, as ♭II⁶ (the “Neapolitan sixth”).</div>`;
    } },
    { title: "Spell it in any key", kick: "Three steps", keyed: "both", defKey: "E", render: (H, k, U) => {
      if (!usable(H, k)) return `<p>In ${H.esc(k.label)} the Neapolitan would need a double flat. Choose another key above.</p>`;
      const n0 = N(H, k, 0), n6 = N(H, k, 1);
      return `<ol><li>Find 2̂ in the key: <b>${H.esc(H.nm(H.deg(k, 2)))}</b>.</li><li>Lower it a half step, keeping the same letter: <b>${H.esc(H.nm(nRoot(H, k)))}</b>.</li><li>Build a <b>major</b> triad on it: {sym:${n0.sym}} = ${H.esc(tonesTxt(H, n0))}. For ♭II⁶, put its 3rd in the bass: {sym:${n6.sym}}.</li></ol>`
      + U.fig(H.grand({ key: k, chords: [H.diat(k, 1), n6, H.diat(k, 5, true), H.diat(k, 1)], labels: [T(k), "♭II6", "V7", T(k)], syms: [H.diat(k, 1).sym, n6.sym, H.diat(k, 5, true).sym, H.diat(k, 1).sym], hl: 1 }), `${k.label}: ♭II⁶ (${n6.sym}). The 3rd of the chord, ${H.nm(n6.tones[1])}, is 4̂ of the key and is in the bass.`)
      + H.check(`In ${k.label}, which chord is {rn:♭II6}?`, n6.sym, [H.chord(nRoot(H, k), "M", 0).sym, H.chord(nRoot(H, k), "m", 1).sym, okSp(H.chord(H.deg(k, 2), "M", 1)) ? H.chord(H.deg(k, 2), "M", 1).sym : H.chord(nRoot(H, k), "M", 2).sym], "Major triad on ♭2̂, with the 3rd (4̂) in the bass.", "sym");
    } },
    { title: "First inversion: the 3rd in the bass", kick: "♭II⁶", keyed: "both", nokeys: true, defKey: "D", render: (H, k, U) => {
      const n6 = N(H, k, 1), ii6 = iiC(H, k, 1), iv = ivc(H, k);
      return `<p>The Neapolitan is most often in <b>first inversion</b>, ♭II⁶, with 4̂ in the bass, the same bass note as ${k.mode === "minor" ? "iv and ii°⁶" : "IV and ii⁶"}, the other pre-dominants. Put the <b>3rd in the bass</b>; above it, the right hand plays the <b>root and 5th</b>, doubling one of them, as in every example here.</p>`
      + U.fig(H.grand({ key: k, chords: [iv, ii6, n6], labels: [ivRN(k), iiRN(k) + "6", "♭II6"], syms: [iv.sym, ii6.sym, n6.sym], hl: 2 }), `Three pre-dominants over the same bass. Only ♭II⁶ lowers 2̂ (${H.nm(H.deg(k, 2))} → ${H.nm(nRoot(H, k))}).`)
      + H.check("In ♭II⁶, which chord tone is in the bass?", "the 3rd (4̂)", ["the root (♭2̂)", "the 5th (♭6̂)", "the leading tone"], "First inversion: the 3rd of the chord, 4̂ of the key, is in the bass.");
    } },
    { title: "Where it goes", kick: "To the dominant", keyed: "both", nokeys: true, defKey: "A", render: (H, k, U) => {
      const n6 = N(H, k, 1), V = H.diat(k, 5), I = H.diat(k, 1), i64 = H.diat(k, 1, false, 2), lt = lt5(H, k), t = T(k);
      return `<p>♭II⁶ is a strong <b>pre-dominant</b>: it moves to <b>V</b>. Because ♭2̂ falls toward the leading tone, a melodic diminished 3rd (♭2̂ down to 7̂) can appear; composers often put a chord in between to fill it in:</p>
      <ul><li><b>${t}⁶₄</b> (cadential six-four): ♭2̂ → 1̂ → 7̂.</li><li><b>vii°⁷/V</b>: the bass moves up chromatically (4̂ → ♯4̂ → 5̂).</li></ul>
      <div class="lfigs">${U.fig(H.grand({ key: k, chords: [n6, V, I], labels: ["♭II6", "V", t], hl: 0 }), "Straight to V", { small: true })}${U.fig(H.grand({ key: k, chords: [n6, i64, V, I], labels: ["♭II6", t + "64", "V", t], hl: 0 }), `Through ${t}⁶₄`, { small: true })}${U.fig(H.grand({ key: k, chords: [n6, lt, V, I], labels: ["♭II6", "vii°7/V", "V", t], hl: 0 }), "Through vii°⁷/V", { small: true })}</div>`;
    } },
    { title: "In major keys", kick: "Borrowed color", keyed: "major", nokeys: true, defKey: "C", render: (H, k, U) => {
      if (!usable(H, k)) return `<p>In ${H.esc(k.label)} the Neapolitan would need a double flat. Choose another key above.</p>`;
      const n6 = N(H, k, 1), n0 = N(H, k, 0);
      return `<p>The Neapolitan appears in major keys too. There it needs <b>two</b> lowered notes: ♭2̂ and ♭6̂ (borrowed from the parallel minor). In ${H.esc(k.label)}: {sym:${n0.sym}} = ${H.esc(tonesTxt(H, n0))}.</p>`
      + U.fig(H.grand({ key: k, chords: handVoiced(H, k, [H.diat(k, 1), H.diat(k, 4), n6, H.diat(k, 1, false, 2), H.diat(k, 5), H.diat(k, 1)]), labels: ["I", "IV", "♭II6", "I64", "V", "I"], hl: 2 }), `${k.label}: I – IV – ♭II⁶ – I⁶₄ – V – I`)
      + `<p>Chords on other lowered degrees (♭III, ♭VI, ♭VII) are covered in the Mode Mixture part of this lesson. Popular music also uses ♭II in root position, and sometimes resolving straight to I.</p>`;
    } },
    { title: "Look-alike chords", kick: "Is it really ♭II?", keyed: "both", nokeys: true, defKey: "G", render: (H, k, U) => {
      const xs = lookAlikes(H, k), n6 = N(H, k, 1);
      return `<p>Several chords share the Neapolitan's bass note or most of its letters. The test is simple: <b>is the root ♭2̂ and is the chord major?</b></p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Chord</th><th scope="col">Label</th><th scope="col">Why</th></tr></thead><tbody>
      <tr><td>{sym:${n6.sym}}</td><td>{rn:♭II6}</td><td>major triad on ♭2̂, 4̂ in the bass</td></tr>
      ${xs.map(x => `<tr><td>{sym:${x.c.sym}}</td><td>{rn:${x.rn}}</td><td>${H.esc(x.why)}</td></tr>`).join("")}</tbody></table></div>`
      + U.fig(H.grand({ key: k, chords: [xs[0].c, n6], labels: [xs[0].rn, "♭II6"], syms: [xs[0].c.sym, n6.sym] }), "One note different, a different chord.");
    } },
    { title: "Quick check", kick: "Before the drills", keyed: "both", nokeys: true, defKey: "D", render: (H, k) => {
      if (!usable(H, k)) return `<p>Choose another key above (this one would need a double flat).</p>`;
      const n6 = N(H, k, 1), x = lookAlikes(H, k)[0];
      return H.check(`In ${k.label}, which chord is {rn:♭II6}?`, n6.sym, [x.c.sym, H.chord(nRoot(H, k), "M", 0).sym, H.chord(nRoot(H, k), "m", 1).sym], whyN(H, k, n6), "sym")
        + H.check(`In ${k.label}, what is {sym:${x.c.sym}}?`, x.rn, ["♭II6", "♭II", "V/V"].filter(v => v !== x.rn), x.why, "rn")
        + H.check(USE[1][0], USE[1][1], USE[1][2], USE[1][3]) + H.check(USE[0][0], USE[0][1], USE[0][2], USE[0][3]);
    } },
  ] };

  return {
    key: "silverapps-neapolitan-v1", lesson, make, reference,
    modes: [{ id: "spell", kicker: "Spell it" }, { id: "label", kicker: "Label it" }, { id: "staff", kicker: "On the staff" }, { id: "use", kicker: "How it's used" }],
    topics: [{ id: "min", name: "Minor keys", group: "keys" }, { id: "maj", name: "Major keys", group: "keys" }],
  };
})();

(window.FAMS = window.FAMS || {}).aug = (() => {
  // examples from Dr. Silverman's course materials (assets/img|audio/chromatic); lyrics removed, excerpts used for educational purposes
  const CX = (f, w, h, alt, cap, aud, max) => { if (aud && !Array.isArray(aud)) { max = aud; aud = null; } return `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/chromatic/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">This browser can't play this audio clip.</audio>` : ""}<img src="assets/img/chromatic/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`; };
  // ===== Augmented Sixth Chords: content (lesson + drills). Engine: build/harmony/engine.js =====
  const TYPES = ["It", "Fr", "Ger"], RN = { It: "It+6", Fr: "Fr+6", Ger: "Ger+6" }, NAME = { It: "Italian", Fr: "French", Ger: "German" };
  const ADD = { It: "do (1̂)", Fr: "do (1̂) and re (2̂)", Ger: "do (1̂) and me (♭3̂)" };
  const deg = (H, k, which) => ({
    le: k.mode === "minor" ? H.deg(k, 6) : H.down(H.deg(k, 6), 0, 1),
    fi: H.up(H.deg(k, 4), 0, 1), do: H.deg(k, 1), re: H.deg(k, 2),
    me: k.mode === "minor" ? H.deg(k, 3) : H.down(H.deg(k, 3), 0, 1),
    sol: H.deg(k, 5), solb: H.down(H.deg(k, 5), 0, 1),
  })[which];
  // tones listed bass first; rh = which tones the right hand takes
  function A6(H, k, t) {
    const le = deg(H, k, "le"), d = deg(H, k, "do"), fi = deg(H, k, "fi");
    const tones = t === "It" ? [le, d, fi] : [le, d, t === "Fr" ? deg(H, k, "re") : deg(H, k, "me"), fi];
    const rh = t === "It" ? [1, 1, 2] : [1, 2, 3];
    return { tones, q: t, bass: 0, rh, sym: lead(H, k, t) };
  }
  // the bare le–fi frame, voiced over le in the bass
  const frameOf = (H, k) => { const le = deg(H, k, "le"), fi = deg(H, k, "fi");
    return { tones: [le, fi], q: "x", bass: 0, v: { bass: H.N(le.l, le.a, 2 + (H.midi(H.N(le.l, le.a, 2)) < 40 ? 1 : 0)), upper: [H.N(fi.l, fi.a, 4)] } }; };
  const lead = (H, k, t) => H.nm(deg(H, k, "le")) + (t === "Ger" ? "7" : t === "Fr" ? "7(♭5)" : "7(no5)");
  const okSp = c => c.tones.every(n => Math.abs(n.a) < 2);
  const usable = (H, k, solb) => TYPES.every(t => okSp(A6(H, k, t))) && (!solb || Math.abs(deg(H, k, "solb").a) < 2);   // solb: the step that spells the dominant-7th twin (sol♭)
  const spell = (H, c) => c.tones.map(H.nm).join("–");
  const kt = k => k.mode === "major" ? "maj" : "min";
  function pickKey(H) {
    const on = H.topicsOn(), ms = [on.includes("min") && "minor", on.includes("maj") && "major"].filter(Boolean);
    for (let i = 0; i < 40; i++) { const k = H.randKey(ms.length ? ms : ["minor"]); if (usable(H, k, true)) return k; }
    return H.key("C", "minor");
  }
  const pickType = H => { const on = H.topicsOn().filter(t => TYPES.includes(t)); return H.rnd(on.length ? on : TYPES); };
  const T = k => k.mode === "minor" ? "i" : "I";
  // the dominant-7th twin of the German sixth: same sound, sol♭ instead of fi → V7 of ♭II
  const twin = (H, k) => ({ tones: [deg(H, k, "le"), deg(H, k, "do"), deg(H, k, "me"), deg(H, k, "solb")], q: "7", bass: 0, rh: [1, 2, 3], sym: H.nm(deg(H, k, "le")) + "7" });
  const whyType = (H, k, t) => {
    const c = A6(H, k, t);
    return `${spell(H, c)} in ${k.label}: le (${H.nm(c.tones[0])}) in the bass and fi (${H.nm(c.tones[c.tones.length - 1])}) above it make the augmented sixth. Adding ${ADD[t]} makes it ${NAME[t]}: {rn:${RN[t]}}.`;
  };
  function prog(H, k, t) {
    const a = A6(H, k, t), V = H.diat(k, 5), I = H.diat(k, 1), i64 = H.diat(k, 1, false, 2), iv6 = H.diat(k, 4, false, 1), t0 = T(k);
    const opts = k.mode === "minor" ? [
      { ch: [I, iv6, a, V, I], lab: ["i", "iv6", RN[t], "V", "i"], at: 2 },
      { ch: [I, H.diat(k, 6), a, i64, V, I], lab: ["i", "VI", RN[t], "i64", "V", "i"], at: 2 },
      { ch: [I, a, i64, V, I], lab: ["i", RN[t], "i64", "V", "i"], at: 1 },
    ] : [
      { ch: [I, H.diat(k, 4, false, 1), a, i64, V, I], lab: ["I", "IV6", RN[t], "I64", "V", "I"], at: 2 },
      { ch: [I, a, i64, V, I], lab: ["I", RN[t], "I64", "V", "I"], at: 1 },
    ];
    if (t !== "Ger") opts.push({ ch: [I, a, V, I], lab: [t0, RN[t], "V", t0], at: 1 });
    const p = H.rnd(opts);
    // the German sixth goes through the cadential six-four (no parallel fifths)
    if (t === "Ger" && p.lab[p.at + 1] === "V") { p.ch = p.ch.slice(); p.lab = p.lab.slice(); p.ch.splice(p.at + 1, 0, i64); p.lab.splice(p.at + 1, 0, t0 + "64"); }
    return p;
  }
  const POOL = k => ["It+6", "Fr+6", "Ger+6", k.mode === "minor" ? "iv6" : "IV6", "V7/♭II", "vii°7/V"];

  const CONCEPT = [
    ["The augmented sixth in these chords is formed by…", "le (♭6̂) and fi (♯4̂)", ["do (1̂) and le (♭6̂)", "re (2̂) and fi (♯4̂)", "sol (5̂) and me (♭3̂)"], "Le in the bass, fi above: an augmented sixth that expands to an octave on sol."],
    ["How does the augmented sixth resolve?", "outward: both notes move by half step to sol (5̂)", ["inward to a major 3rd", "both notes move down", "both notes stay"], "Le falls to sol and fi rises to sol, an octave apart."],
    ["What function do augmented sixth chords have?", "pre-dominant", ["tonic", "dominant", "subdominant substitute for I"], "They lead to V (or to the cadential six-four, then V)."],
    ["Which note does the German sixth add to the Italian?", "me (♭3̂)", ["re (2̂)", "sol (5̂)", "ti (7̂)"], "Italian: le, do, fi. German: le, do, me, fi."],
    ["Which note does the French sixth add to the Italian?", "re (2̂)", ["me (♭3̂)", "sol (5̂)", "la (6̂)"], "Italian: le, do, fi. French: le, do, re, fi."],
    ["Why does the German sixth often go to i⁶₄ (or I⁶₄) before V?", "to avoid parallel fifths between le–me and sol–re", ["to avoid parallel octaves in the bass", "because it can't reach V by step", "to double the leading tone"], "Ger+6 → V directly makes parallel perfect fifths; the cadential six-four avoids them."],
    ["In which voice is le (♭6̂) usually found?", "the bass", ["the soprano", "the alto", "it is usually left out"], "The chords are almost always built over le in the bass."],
    ["Which augmented sixth chord sounds exactly like a dominant seventh chord?", "German", ["Italian", "French", "none of them"], "Ger+6 on le sounds like a dom7 on ♭6̂; only the spelling (fi vs. sol♭) differs."],
    ["Which augmented sixth chord contains two tritones and sounds like a whole-tone chord?", "French", ["German", "Italian", "none of them"], "Le–re and do–fi are both tritones."],
    ["Augmented sixth chords are tertian (stacked in thirds).", "false: they are built around an interval, not stacked thirds", ["true: they are seventh chords", "true: they are triads", "only the German is tertian"], "They are named for the augmented sixth above the bass."],
    ["In jazz and pop lead sheets, augmented sixth chords are usually written as…", "dominant seventh chords on ♭VI", ["minor seventh chords on IV", "diminished chords on ♯IV", "sus chords on V"], "Ger+6 in C minor is written A♭7: that's how it sounds."],
    ["The tritone substitution resolves a dom7 down a half step. How is it related to the augmented sixth chord?", "it is the same sound used to embellish a tonic instead of V", ["it has no relation", "it is an Italian sixth on 5̂", "it is a French sixth on 2̂"], "Same tritone, same half-step resolutions in both outer voices."],
  ];

  function make(mode, H) {
    const k = pickKey(H);
    if (mode === "type") {
      const t = pickType(H), c = A6(H, k, t);
      if (Math.random() < .35) {
        const syl = { It: "le, do, fi", Fr: "le, do, re, fi", Ger: "le, do, me, fi" }[t];
        return H.mc(`A chord over le contains ${syl}. Which augmented sixth chord is it?`, RN[t], ["It+6", "Fr+6", "Ger+6", "V7/♭II"], `Italian: le, do, fi. French adds re; German adds me. So {rn:${RN[t]}}.`, { kicker: "Which type?", fmt: "rn", topic: t });
      }
      const staff = H.grand({ key: k, chords: [c] });
      return H.mc(`In ${k.label}, which augmented sixth chord is this?`, RN[t], ["It+6", "Fr+6", "Ger+6"], whyType(H, k, t), { kicker: `Which type? · ${k.label}`, fmt: "rn", staff, staffAns: H.grand({ key: k, chords: [c, H.diat(k, 5)], labels: [RN[t], "V"] }), play: H.playOf(H.grand({ key: k, chords: [c, H.diat(k, 5)] })), playLabel: "Play it, then V", playQ: H.playOf(staff), playQLabel: "Play", topic: [kt(k), t] });
    }
    if (mode === "spell") {
      const t = pickType(H), c = A6(H, k, t), others = TYPES.filter(x => x !== t).map(x => spell(H, A6(H, k, x)));
      const w = others.concat([spell(H, twin(H, k))]);
      const nat = H.deg(k, 6); if (k.mode === "major") w.push([nat, deg(H, k, "do"), deg(H, k, "fi")].map(H.nm).join("–"));
      return H.mc(`In ${k.label}, which notes make the {rn:${RN[t]}} (bass first)?`, spell(H, c), w, whyType(H, k, t), { big: RN[t], bigFmt: "rn", kicker: `Spell it · ${k.label}`, topic: [kt(k), t] });
    }
    if (mode === "staff") {
      const t = pickType(H), p = prog(H, k, t);
      const staff = H.grand({ key: k, chords: p.ch, labels: p.lab.map((l, i) => i === p.at ? "?" : l), hl: p.at });
      const done = H.grand({ key: k, chords: p.ch, labels: p.lab, hl: p.at });
      return H.mc(`Key: ${k.label}. Label the highlighted chord.`, RN[t], POOL(k), whyType(H, k, t), { kicker: `On the staff · ${k.label}`, fmt: "rn", staff, staffAns: done, playQ: H.playOf(staff), playQLabel: "Play the progression", play: H.playOf(staff), playLabel: "Play again", topic: [kt(k), t] });
    }
    // twin
    const r = Math.random();
    if (r < .4) {
      const isGer = Math.random() < .5, c = isGer ? A6(H, k, "Ger") : twin(H, k), nb = H.chord(H.up(k.tonic, 1, 1), "M");
      const staff = H.grand({ key: k, chords: [c] });
      const target = isGer ? H.diat(k, 5) : nb;
      return H.mc(`In ${k.label}, this chord is spelled ${spell(H, c)}. What is it?`, isGer ? "Ger+6" : "V7/♭II", ["Ger+6", "V7/♭II", "Fr+6", "V7/V"],
        isGer ? `The top note is fi (${H.nm(c.tones[3])}), a raised 4̂ that rises to sol: an augmented sixth above le. It's a German sixth, heading for V.` : `The top note is spelled ${H.nm(c.tones[3])}, a minor 7th above ${H.nm(c.tones[0])}: a dominant 7th that resolves down a 5th to ${H.nm(nb.tones[0])} (♭II). It sounds exactly like the German sixth; only the spelling shows the difference.`,
        { kicker: `Ger+6 or V⁷? · ${k.label}`, fmt: "rn", staff, staffAns: H.grand({ key: k, chords: [c, target], labels: [isGer ? "Ger+6" : "V7/♭II", isGer ? "V" : "♭II"] }), play: H.playOf(H.grand({ key: k, chords: [c, target] })), playLabel: "Play the resolution", topic: [kt(k), "Ger"] });
    }
    if (r < .65) {
      const t = pickType(H), w = [H.nm(deg(H, k, "fi")) + "7", H.nm(deg(H, k, "le")) + "m7", H.nm(deg(H, k, "re")) + "7", ...TYPES.filter(x => x !== t).map(x => lead(H, k, x))];
      return H.mc(`In a lead sheet in ${k.label}, how might the {rn:${RN[t]}} be written?`, lead(H, k, t), w, `Lead sheets write augmented sixth chords as dominant-type chords on ♭VI (${H.nm(deg(H, k, "le"))}), because that's how they sound: Ger+6 = ${lead(H, k, "Ger")}, Fr+6 = ${lead(H, k, "Fr")}, It+6 = ${lead(H, k, "It")}.`, { kicker: `Lead-sheet symbols · ${k.label}`, fmt: "sym", topic: [kt(k), t] });
    }
    const [q, a, w, why] = H.rnd(CONCEPT);
    return H.mc(q, a, w, why, { kicker: "Augmented sixth facts" });
  }

  function reference(H) {
    const keys = ["C", "A", "D", "G", "E"].map(n => H.key(n, "minor")).filter(k => usable(H, k));
    const rows = keys.map(k => `<tr><td>${H.accHTML(k.label)}</td>${TYPES.map(t => `<td>${H.accHTML(spell(H, A6(H, k, t)))}</td>`).join("")}</tr>`).join("");
    return `<p>Over le (♭6̂) in the bass: <b>Italian</b> = le, do, fi · <b>French</b> = le, do, re, fi · <b>German</b> = le, do, me, fi. Le and fi resolve outward to sol.</p>
      <div class="ltable-wrap"><table class="ltable"><caption>Spellings (bass first)</caption><thead><tr><th scope="col">Key</th><th scope="col">${H.rnHTML("It+6")}</th><th scope="col">${H.rnHTML("Fr+6")}</th><th scope="col">${H.rnHTML("Ger+6")}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { defMode: "minor", steps: [
    { title: "An interval, not a stack of thirds", kick: "The frame", keyed: "both", defKey: "C", render: (H, k, U) => {
      if (!usable(H, k)) return `<p>Choose another key above (this one would need double sharps).</p>`;
      const le = deg(H, k, "le"), fi = deg(H, k, "fi"), so = deg(H, k, "sol");
      const frame = { tones: [le, fi], q: "x", bass: 0, rh: [1, 1, 1], v: { bass: H.N(le.l, le.a, 2 + (H.midi(H.N(le.l, le.a, 2)) < 40 ? 1 : 0)), upper: [H.N(fi.l, fi.a, 4)] } };
      const res = { tones: [so], q: "x", bass: 0, v: { bass: H.down(frame.v.bass, 1, 1), upper: [H.up(frame.v.upper[0], 1, 1)] } };
      return `<p>Augmented sixth chords are named for one interval: the <b>augmented sixth</b> between <b>le</b> (♭6̂) in the bass and <b>fi</b> (♯4̂) above it. Both notes are a half step from <b>sol</b> (5̂), so the interval opens outward to an octave on the dominant.</p>`
      + U.fig({ type: "grand", vf: k.vf, sig: k.sig, cols: [{ t: [H.nmO(frame.v.upper[0])], b: [H.nmO(frame.v.bass)], lab: "+6" }, { t: [H.nmO(res.v.upper[0])], b: [H.nmO(res.v.bass)], lab: "8" }] }, `${k.label}: ${H.nm(le)} and ${H.nm(fi)} (augmented 6th) open out to ${H.nm(so)} and ${H.nm(so)} (octave).`)
      + `<p>Because they're built around an interval and not stacked in thirds, these chords are not really <i>tertian</i>. They come in three kinds, named (for no deep reason) after three nationalities.</p>`;
    } },
    { title: "Italian, French, German", kick: "Three flavors", keyed: "both", defKey: "C", render: (H, k, U) => {
      if (!usable(H, k)) return `<p>Choose another key above (this one would need double sharps).</p>`;
      const cs = TYPES.map(t => A6(H, k, t));
      return `<p>Each adds notes to the le–fi frame. Think in scale degrees and every key works the same way:</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Chord</th><th scope="col">Adds to le + fi</th><th scope="col">Above the bass</th><th scope="col">In ${H.esc(k.label)}</th></tr></thead><tbody>
      <tr><td>{rn:It+6} Italian</td><td>do (1̂)</td><td>M3, +6</td><td>${H.esc(spell(H, cs[0]))}</td></tr>
      <tr><td>{rn:Fr+6} French</td><td>do and re (2̂)</td><td>M3, +4, +6</td><td>${H.esc(spell(H, cs[1]))}</td></tr>
      <tr><td>{rn:Ger+6} German</td><td>do and me (♭3̂)</td><td>M3, P5, +6</td><td>${H.esc(spell(H, cs[2]))}</td></tr></tbody></table></div>`
      + U.fig(H.grand({ key: k, chords: [frameOf(H, k)].concat(cs), labels: ["+6"].concat(TYPES.map(t => RN[t])) }), "Built up from the interval: It+6 adds a M3 to the +6; Fr+6 adds a +4 to the It+6; Ger+6 adds a P5 to the It+6.")
      + `<div class="lfigs">${[["It", "B"], ["Fr", "G"], ["Ger", "C"]].map(([t, tn], i) => { const kk = H.key(tn, "minor"); return U.fig(H.grand({ key: kk, chords: [A6(H, kk, t)], labels: [RN[t]] }), `${i + 1}) ${RN[t].replace("+6", "⁺⁶")} in ${kk.label}`, { small: true }); }).join("")}</div>`
      + H.check("Which chord contains le, do, re and fi?", "Fr+6", ["It+6", "Ger+6", "V7/V"], "French adds re (2̂).", "rn");
    } },
    { title: "Resolving to the dominant", kick: "Pre-dominant", keyed: "both", defKey: "A", render: (H, k, U) => {
      if (!usable(H, k)) return `<p>Choose another key above.</p>`;
      const t0 = T(k), V = H.diat(k, 5), I = H.diat(k, 1), i64 = H.diat(k, 1, false, 2);
      const it = A6(H, k, "It"), fr = A6(H, k, "Fr"), ger = A6(H, k, "Ger");
      return `<p>All three are <b>pre-dominants</b>: think of them as an embellishment of the dominant, with le and fi closing in on sol from both sides. They move to <b>V</b>, or to the cadential six-four (${t0}⁶₄) and then V.</p>
      <div class="lfigs">${U.fig(H.grand({ key: k, chords: [it, V, I], labels: ["It+6", "V", t0], hl: 0 }), "Italian → V", { small: true })}${U.fig(H.grand({ key: k, chords: [fr, V, I], labels: ["Fr+6", "V", t0], hl: 0 }), "French → V", { small: true })}${U.fig(H.grand({ key: k, chords: [ger, i64, V, I], labels: ["Ger+6", t0 + "64", "V", t0], hl: 0 }), `German → ${t0}⁶₄ → V`, { small: true })}${U.fig(H.grand({ key: k, chords: [it, i64, V, I], labels: ["It+6", t0 + "64", "V", t0], hl: 0 }), `Italian → ${t0}⁶₄ → V`, { small: true })}</div>
      <div class="callout"><b>Why the German detours</b>Going straight from Ger+6 to V, le–me moves to sol–re: parallel perfect fifths. Passing through ${H.esc(t0)}⁶₄ (or using the French sixth) avoids them.</div>`;
    } },
    { title: "The German sixth's double identity", kick: "Spelling = function", keyed: "minor", defKey: "C", render: (H, k, U) => {
      if (!usable(H, k, true)) return `<p>Choose another key above.</p>`;
      const ger = A6(H, k, "Ger"), tw = twin(H, k), nb = H.chord(H.up(k.tonic, 1, 1), "M");
      return `<p>Play a German sixth and a dominant 7th on the same root: they sound <b>identical</b>. Only one note is spelled differently: <b>fi</b> (${H.esc(H.nm(ger.tones[3]))}) in the German sixth, <b>sol♭</b> (${H.esc(H.nm(tw.tones[3]))}) in the dominant 7th.</p>`
      + `<div class="lfigs">${U.fig(H.grand({ key: k, chords: [ger, H.diat(k, 1, false, 2), H.diat(k, 5)], labels: ["Ger+6", "i64", "V"], hl: 0 }), `${spell(H, ger)}: fi rises to sol`, { small: true })}${U.fig(H.grand({ key: k, chords: [tw, nb], labels: ["V7/♭II", "♭II"], hl: 0 }), `${spell(H, tw)}: the 7th falls`, { small: true })}</div>`
      + `<p>The spelling shows the direction: a raised note leads up, a lowered 7th leads down. Composers use this double identity to modulate (an <i>enharmonic modulation</i>). In lead sheets, augmented sixth chords are simply written as the dominant 7th they sound like: the German sixth in ${H.esc(k.label)} is {sym:${lead(H, k, "Ger")}}.</p>`;
    } },
    { title: "In major keys, and beyond", kick: "Borrowed le", keyed: "major", defKey: "C", render: (H, k, U) => {
      if (!usable(H, k)) return `<p>Choose another key above.</p>`;
      const cs = TYPES.map(t => A6(H, k, t));
      return `<p>In a major key, le (♭6̂) is borrowed from the parallel minor, and the German sixth borrows me (♭3̂) as well. In ${H.esc(k.label)}: ${cs.map(c => H.esc(spell(H, c))).join(", ")}.</p>`
      + U.fig(H.grand({ key: k, chords: [H.diat(k, 1), H.diat(k, 4, false, 1), cs[2], H.diat(k, 1, false, 2), H.diat(k, 5), H.diat(k, 1)], labels: ["I", "IV6", "Ger+6", "I64", "V", "I"], hl: 2 }), `${k.label}: the bass walks down la – le – sol.`)
      + `<p>Augmented sixth chords don't <i>have</i> to resolve to V. The same sound can embellish any major or minor chord a half step below its bass. A common jazz version is the <b>tritone substitution</b>: a dom7 a half step above the target, whose tritone resolves just like the dominant's.</p>`
      + (() => { const simple = n => n.a > 1 ? H.up(n, 1, 0) : n.a < -1 ? H.up(n, -1, 0) : n;   // no double flats or sharps: B𝄫7 is spelled A7, as in jazz
        const V7 = H.diat(k, 5, true), sub = H.chord(simple(H.up(k.tonic, 1, 1)), "7"), t0 = T(k);
        // SATB by hand in C major, moved to the chosen key: in both, the tritone F–B (B as the enharmonic 7th of D♭7, as jazz spells it) resolves to E–C
        const TS = { V: [["C5", "G4", "E4", "C3"], ["B4", "F4", "D4", "G2"], ["C5", "E4", "C4", "C3"]], sub: [["C5", "E4", "G3", "C3"], ["B4", "F4", "A♭3", "D♭3"], ["C5", "E4", "G3", "C3"]] };
        const dl = k.tonic.l, ds = (H.pc(k.tonic) + 12) % 12, tr = n => ds > 6 ? H.down(n, (7 - dl) % 7, 12 - ds) : H.up(n, dl, ds);
        // the substitute's alto, tenor and bass are spelled as its own chord tones (C♯ and E in A7, not D♭ and F♭); its soprano keeps the spelling of the note the tritone leads from
        const asTone = (n, c) => { const t = c.tones.find(x => H.pc(x) === H.pc(n)); if (!t) return n; for (let o = n.o - 1; o <= n.o + 1; o++) { const y = H.N(t.l, t.a, o); if (H.midi(y) === H.midi(n)) return y; } return n; };
        const fig = (rows, labs, cap, ch) => { const vs = rows.map((r, ri) => { const [S, A, Tn, B] = r.map((x, vi) => { const n = simple(tr(H.parse(x))); return ch && ri === 1 && vi > 0 ? asTone(n, ch) : n; }); return { S, A, T: Tn, B, m: [S, A, Tn, B].map(H.midi) }; });
          return U.fig({ type: "voices", vf: k.vf, sig: k.sig, arrows: true, cols: H.satbCols(vs, labs) }, cap, { small: true, play: H.satbPlay(vs, .9) }); };
        return `<div class="lfigs">${fig(TS.V, [t0, "V7", t0], `V⁷ (${V7.sym})`)}${fig(TS.sub, [t0, "♭II7", t0], `Its tritone substitute, ♭II⁷ (${sub.sym})`, sub)}</div>`
          + `<p class="note">${H.esc(k.label)}: V⁷ (${H.esc(V7.sym)}) and its tritone substitute (${H.esc(sub.sym)}) share the same tritone and resolve it to the same tonic.</p>`; })();
    } },
    { title: "Quick check", kick: "Before the drills", keyed: "both", defKey: "D", render: (H, k) => {
      if (!usable(H, k)) return `<p>Choose another key above.</p>`;
      const t = H.rnd(TYPES), c = A6(H, k, t);
      return H.check(`In ${k.label}, which chord is ${spell(H, c)}?`, RN[t], TYPES.filter(x => x !== t).map(x => RN[x]).concat(["V7/♭II"]), whyType(H, k, t), "rn")
        + H.check(CONCEPT[1][0], CONCEPT[1][1], CONCEPT[1][2], CONCEPT[1][3])
        + H.check(CONCEPT[7][0], CONCEPT[7][1], CONCEPT[7][2], CONCEPT[7][3])
        + H.check(`In ${k.label}, which notes make the {rn:Ger+6}?`, spell(H, A6(H, k, "Ger")), [spell(H, twin(H, k)), spell(H, A6(H, k, "Fr")), spell(H, A6(H, k, "It"))], whyType(H, k, "Ger"));
    } },
  ] };

  return {
    key: "silverapps-aug6-v1", lesson, make, reference,
    modes: [{ id: "type", kicker: "Which type?" }, { id: "spell", kicker: "Spell it" }, { id: "staff", kicker: "On the staff" }, { id: "twin", kicker: "Ger+6 or V⁷?" }],
    topics: [{ id: "min", name: "Minor keys", group: "keys" }, { id: "maj", name: "Major keys", group: "keys" },
      { id: "It", name: "Italian", group: "type" }, { id: "Fr", name: "French", group: "type" }, { id: "Ger", name: "German", group: "type" }],
  };
})();

(window.FAMS = window.FAMS || {}).med = (() => {
  // examples from Dr. Silverman's course materials (assets/img|audio/chromatic); lyrics removed, excerpts used for educational purposes
  const CX = (f, w, h, alt, cap, aud, max) => { if (aud && !Array.isArray(aud)) { max = aud; aud = null; } return `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/chromatic/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">This browser can't play this audio clip.</audio>` : ""}<img src="assets/img/chromatic/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`; };
  // ===== Chromatic Mediants (part of Chromatic Chords). Engine: build/harmony/engine.js =====
  const REL = [[2, 4, "a major 3rd above"], [2, 3, "a minor 3rd above"], [-2, -4, "a major 3rd below"], [-2, -3, "a minor 3rd below"]];
  const sigSize = (H, n, q) => { try { const k = H.key(H.nm(n), q === "m" ? "minor" : "major"); return k.scale.reduce((t, x) => t + Math.abs(x.a), 0) + (k.scale.some(x => Math.abs(x.a) > 1) ? 9 : 0); } catch (e) { return 99; } };
  // the more common spelling of a root (fewest accidentals in its key; ties go to sharps)
  function spell(H, r, q) {
    const alts = [r, H.up(r, 1, 0), H.up(r, -1, 0)].filter(x => Math.abs(x.a) <= 1);
    return alts.sort((a, b) => sigSize(H, a, q) - sigSize(H, b, q) || b.a - a.a)[0];
  }
  const meds = (H, root, q) => REL.map(([st, se, how]) => ({ c: H.chord(spell(H, H.up(root, st, se), q), q), how }));
  const ct = (H, a, b) => a.tones.filter(x => b.tones.some(y => H.pc(x) === H.pc(y)));
  const ROOTS = ["C", "D", "E", "F", "G", "A", "B♭", "E♭", "B", "A♭"];
  const pair = (H, a, b, lab) => H.grand({ key: H.key("C", "major"), chords: [a, b], labels: lab || null, syms: [a.sym, b.sym] });
  const MRN = { "4": "III", "3": "♭III", "-4": "♭VI", "-3": "VI" };

  function make(sub, H) {
    const q = H.rnd(["M", "M", "m"]), root = spell(H, H.parse(H.rnd(ROOTS)), q), X = H.chord(root, q), M = meds(H, root, q);
    const r = Math.random();
    if (r < .3) {
      const pick = H.rnd(M), wrong = [H.chord(H.up(root, 2, q === "M" ? 4 : 3), q === "M" ? "m" : "M"), H.chord(H.up(root, -2, q === "M" ? -3 : -4), q === "M" ? "m" : "M"), H.chord(H.up(root, 1, 2), q), H.chord(H.up(pick.c.tones[0], 0, 0), q === "M" ? "m" : "M")];
      const sp = pair(H, X, pick.c);
      return H.mc(`What is the chromatic mediant ${pick.how} {sym:${X.sym}}?`, pick.c.sym, M.map(m => m.c.sym).concat(wrong.map(w => w.sym)), `Same quality, root ${pick.how}: {sym:${pick.c.sym}}. Common tone: ${ct(H, X, pick.c).map(H.nm).join(", ")}.`, { kicker: "Chromatic mediants", fmt: "sym", staffAns: sp, play: H.playOf(sp), playLabel: "Hear the pair" });
    }
    if (r < .55) {
      const pick = H.rnd(M), dia = [H.chord(H.up(root, 2, q === "M" ? 4 : 3), q === "M" ? "m" : "M"), H.chord(H.up(root, -2, q === "M" ? -3 : -4), q === "M" ? "m" : "M"), H.chord(H.up(pick.c.tones[0], 0, 0), q === "M" ? "m" : "M"), H.chord(H.up(root, 3, 5), q)];
      return H.mc(`Which chord is a chromatic mediant of {sym:${X.sym}}?`, pick.c.sym, dia.map(c => c.sym), `{sym:${pick.c.sym}}: the same quality, with its root ${pick.how}, and not in the same key. The others are diatonic mediants (sharing two tones, opposite quality), a different quality, or not a 3rd away.`, { kicker: "Chromatic mediants", fmt: "sym" });
    }
    if (r < .72) {
      const pick = H.rnd(M), c = ct(H, X, pick.c), sp = pair(H, X, pick.c);
      return H.mc(`What common tone do {sym:${X.sym}} and {sym:${pick.c.sym}} share?`, H.nm(c[0]), X.tones.concat(pick.c.tones).map(H.nm), `{sym:${X.sym}} = ${X.tones.map(H.nm).join("–")}; {sym:${pick.c.sym}} = ${pick.c.tones.map(H.nm).join("–")}. They share ${H.nm(c[0])}${H.nm(c[0]) !== H.nm(pick.c.tones.find(t => H.pc(t) === H.pc(c[0]))) ? ` (spelled ${H.nm(pick.c.tones.find(t => H.pc(t) === H.pc(c[0])))} in the second chord)` : ""}.`, { kicker: "Common tone", staff: sp, playQ: H.playOf(sp), playQLabel: "Play" });
    }
    if (r < .87) {
      const k = H.key(H.rnd(["C", "G", "D", "F", "B♭", "E♭", "A"]), "major"), I = H.diat(k, 1), m = H.rnd(REL), c = H.chord(H.up(k.tonic, m[0], m[1]), "M"), lab = MRN[String(m[1])];
      const sp = H.grand({ key: k, chords: [I, c, I], labels: ["I", "?", "I"], syms: [I.sym, c.sym, I.sym] });
      return H.mc(`In ${k.label}, label the chromatic mediant {sym:${c.sym}}.`, lab, ["III", "♭III", "VI", "♭VI", "iii", "vi"], `{sym:${c.sym}} is a major chord ${m[2]} the tonic: {rn:${lab}}${lab.startsWith("♭") ? " (its root is lowered from the diatonic degree)" : " (major, though the diatonic chord on that degree is minor)"}.`, { kicker: `Label it · ${k.label}`, fmt: "rn", staff: sp, playQ: H.playOf(sp), playQLabel: "Play" });
    }
    const kind = H.rnd(["yes", "dia", "qual"]);
    let Y, why;
    if (kind === "yes") { const pick = H.rnd(M); Y = pick.c; why = `Yes: a 3rd apart, both ${q === "M" ? "major" : "minor"}, not in one key, with a common tone (${ct(H, X, Y).map(H.nm).join(", ")}).`; }
    else if (kind === "dia") { Y = H.chord(H.up(root, 2, q === "M" ? 4 : 3), q === "M" ? "m" : "M"); why = "No: they're diatonic mediants (both fit in one key) and their qualities differ."; }
    else { const oq = q === "M" ? "m" : "M"; Y = H.chord(spell(H, H.rnd(M).c.tones[0], oq), oq); why = "No: a 3rd apart, but one is major and one is minor. Chromatic mediants share the same quality."; }
    const ans = kind === "yes" ? "Yes" : kind === "dia" ? "No: they're diatonically related" : "No: their qualities differ";
    return H.mc(`Are {sym:${X.sym}} and {sym:${Y.sym}} chromatic mediants?`, ans, ["Yes", "No: they're diatonically related", "No: their qualities differ", "No: they're not a 3rd apart"], why, { kicker: "Chromatic mediants?", play: H.playOf(pair(H, X, Y)), playLabel: "Hear the pair" });
  }

  function reference(H) {
    return `<p>Chromatic mediants: two chords (or keys) a <b>major or minor 3rd</b> apart, of the <b>same quality</b>, <b>not diatonically related</b>, sharing a <b>common tone</b>. Every major or minor chord has four: same quality, root a M3 or m3 above or below.</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Chord</th><th scope="col">Chromatic mediants</th></tr></thead><tbody>
      ${[["C", "M"], ["D", "M"], ["E", "m"], ["G", "m"]].map(([r, q]) => `<tr><td>{sym:${H.chord(H.parse(r), q).sym}}</td><td>${meds(H, H.parse(r), q).map(m => `{sym:${m.c.sym}}`).join(", ")}</td></tr>`).join("")}</tbody></table></div>`;
  }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Chromatic mediants", kick: "Thirds apart, same quality", keyed: "major", nokeys: true, render: (H, k, U) => {
      const I = H.diat(k, 1), M = meds(H, k.tonic, "M");
      return `<p>A <b>chromatic mediant relationship</b> joins two chords (or keys) that are:</p>
      <ol><li>a <b>3rd apart</b>, major or minor;</li><li>the <b>same quality</b>, both major or both minor;</li><li><b>not diatonically related</b> (not found together in one key);</li><li>sharing a <b>common tone</b>.</li></ol>
      <p>They're <i>chromatic</i> because they bring in notes outside the home key, and <i>mediants</i> because they relate by 3rds.</p>`
        + `<div class="lfigs">${M.map(m => U.fig(pair(H, I, m.c, ["I", MRN[String(REL.find(r => r[2] === m.how)[1])]]), `{sym:${I.sym}} → {sym:${m.c.sym}}: ${m.how}, common tone ${ct(H, I, m.c).map(H.nm).join("")}`, { small: true })).join("")}</div>`
        + CX("chromatic-mediants.png", 2206, 374, "1. The four chromatic mediants of F major: D-flat, D, A-flat and A, a major or minor 3rd below or above. 2. The four chromatic mediants of F minor: C-sharp minor, D minor, G-sharp minor and A minor. Common tones with F or F minor are color-coded.", "The chromatic mediants of F (1) and F minor (2). Colors mark the notes each one shares with F or Fm. C♯m and G♯m are spelled with sharps because they're more common that way than D♭m and A♭m.");
    } },
    { title: "Finding them", kick: "Four for every chord", render: (H) => `${BIG("chord", `Any major or minor chord has four chromatic mediants: the chords of the same quality with roots a major 3rd and a minor 3rd above and below.`)}<p>Enharmonic spellings are often used to make the chords more common: for F minor, C♯m rather than D♭m, and G♯m rather than A♭m.</p>${reference(H)}`
      + H.check("Which is a chromatic mediant of C major?", "E", ["Em", "Am", "D"], "E major: a major 3rd up, same quality, common tone E. Em and Am are diatonic to C.", "sym") },
    { title: "How they're used", kick: "In real music", keyed: "major", nokeys: true, render: (H, k, U) => {
      const I = H.diat(k, 1), c3 = H.chord(H.up(k.tonic, 2, 3), "M"), c6 = H.chord(H.up(k.tonic, -2, -4), "M");
      return `<p>Chromatic mediants create expressive harmonic shifts: color and contrast, while keeping a connection to the home key through the common tone (often, but not always, present in the melody).</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>Modulation</b><p>Because they share tones with the original key, chromatic mediants can be pivot or destination chords for smooth yet striking key changes.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Substitution</b><p>A chromatic mediant can replace a diatonic chord for a surprising color.</p></div></li></ul>`
        + U.fig(H.grand({ key: k, chords: [I, c6, I, c3, H.diat(k, 4), H.diat(k, 5), I], labels: ["I", "♭VI", "I", "♭III", "IV", "V", "I"], syms: [I, c6, I, c3, H.diat(k, 4), H.diat(k, 5), I].map(c => c.sym) }), "Chromatic mediants as color chords between tonics.")
        + `<p>John Coltrane's <i>Giant Steps</i> is the famous case. Its main chords, Bmaj7 → Gmaj7 → E♭maj7, move by chromatic mediants and split the octave into three major 3rds. Each one is approached by its own dominant 7th (D7 to G, B♭7 to E♭, F♯7 to B), which makes them secondary dominants in the key of the moment.</p>`;
    } },
    { title: "Quick check", kick: "Chromatic mediants", render: (H) => H.check("Are C and A♭ chromatic mediants?", "Yes", ["No: they're diatonically related", "No: their qualities differ"], "A major 3rd apart, both major, not in one key, sharing C.")
      + H.check("Are C and Am chromatic mediants?", "No: they're diatonically related", ["Yes", "No: their qualities differ"], "Am is vi in C major: a diatonic mediant.")
      + H.check("How many chromatic mediants does a major chord have?", "4", ["2", "3", "6"], "M3 and m3, above and below.") },
  ] };

  return { key: "silverapps-mediant-v1", lesson, make, reference, modes: [{ id: "med", kicker: "Chromatic mediants" }], topics: [] };
})();

(window.FAMS = window.FAMS || {}).poly = (() => {
  // ===== Polychords and "improper" slash chords (part of Chromatic Chords; with its own drills). Engine: build/harmony/engine.js =====
  // examples from Dr. Silverman's course materials (assets/img|audio/chromatic), excerpts used for educational purposes
  const CX = (f, w, h, alt, cap, aud, max) => { if (aud && !Array.isArray(aud)) { max = aud; aud = null; } return `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/chromatic/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">This browser can't play this audio clip.</audio>` : ""}<img src="assets/img/chromatic/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`; };
  // a polychord symbol: upper chord over a horizontal line over the lower chord
  const PC = (top, bot) => `<span class="polysym" role="img" aria-label="${top} over ${bot}"><span>${top}</span><span>${bot}</span></span>`;

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Polychords", kick: "Two chords at once", render: (H) => `${BIG("chord", `Stack one whole chord on top of another to make a <b>polychord</b>.`)}<p>Jazz and 20th-century concert music use them for thick, bright sonorities. The symbol puts one chord over the other with a <b>horizontal</b> line: ${PC("D", "B")} means a D triad above a B triad.</p>`
      + CX("polychords.png", 1336, 392, "Three polychords on a treble staff: D over B, F-sharp over C-sharp, and D minor over C minor. Each shows a full triad stacked above another full triad.", "Three polychords: D over B, F♯ over C♯, Dm over Cm.", ["polychords", "Three polychords"], 760)
      + `<p>The lower chord, the one with the bass, usually sounds like the root. So a polychord can also be read as one extended chord. ${PC("Am", "Bm")} gives B–D–F♯ under A–C–E: B, D, F♯, A, C, E, which is {sym:Bm11(♭9)}.</p>`
      + `<div class="callout"><b>Two kinds of slash</b>A horizontal line stacks two whole chords. A diagonal slash, as in {sym:C/E}, names one chord and its bass note.</div>`
      + H.check("What does a D-over-B polychord (D above a horizontal line, B below) tell a player?", "play a D triad above a B triad", ["play a D chord with B in the bass only", "play a D chord, then a B chord", "play D minor"], "A horizontal line stacks two complete chords. With a diagonal slash ({sym:D/B}) only the bass note B would be added.") },
    { title: "“Improper” slash chords", kick: "A bass that isn't in the chord", render: () => `${BIG("stairs", `Normally the note after a slash is a chord tone in the bass: {sym:Cm/E♭} is a first-inversion C minor.`)}<p>Lead sheets also use the slash for a bass note that <i>isn't</i> in the chord at all. Then the bass becomes the root, and the chord above supplies the upper extensions.</p>
      <p><b>Sus chords.</b> Put IV or ii over 5̂. In C major, {sym:F/G} is G–F–A–C and {sym:Dm/G} is G–D–F–A: both work as a G chord with a 7th and 9th, the 3rd replaced by a 4th or left out. They're also called sus9 chords.</p>
      <p><b>Pedal chords.</b> Hold one bass note (often 1̂ or 5̂) and change the chords above it. The Who's “Pinball Wizard” keeps an F♯ pedal going while the chords move over it.</p>`
      + CX("pinball-wizard-intro.png", 2152, 1167, "Guitar introduction in B minor over a repeated F-sharp bass: Bm over F-sharp, Bm add 4 over F-sharp, F-sharp 7 sus 4, F-sharp 7, F-sharp m7, E add 2 over F-sharp, Em over G, F-sharp 7, then B sus 4 resolving to B. Annotations show E resolving to D-sharp, B to A-sharp and F-sharp up to G.", "The Who, “Pinball Wizard,” introduction. Notes above the staff show where the suspended tones resolve. {sym:E(add2)/F♯} is an add2 chord with the 2 in the bass.", ["pinball-wizard-intro", "Pinball Wizard, introduction"]) },
    { title: "A chord over a pedal", kick: "dim7 over the tonic", render: () => `${BIG("stairs", `A very old version of the same idea: a fully diminished 7th built a half step below the pedal note, sounding over it.`)}<p>In the opening of Bach's Toccata in D minor, a C♯°7 (C♯–E–G–B♭) sounds over a low D. Its C♯ and E pull toward D and F, so the chord leans on the tonic it's sitting on.</p>`
      + CX("bach-toccata.png", 819, 202, "Opening bars of Bach's Toccata in D minor for organ, with the long low D in the pedals under a diminished seventh chord in the manuals.", "J. S. Bach, Toccata and Fugue in D minor, BWV 565, opening.", ["bach-toccata", "Bach, Toccata in D minor, opening"], 820) },
    { title: "Try it", kick: "Find the extended chord", render: (H) => `${BIG("chord", `A polychord is one extended chord in disguise: the bottom gives the root, and everything above is a chord tone or extension.`)}<p>Treat the lower chord, or the note after a diagonal slash, as the root. Then name every note above it as a chord tone or extension.</p>`
      + H.check("F over G (polychord): an F triad over a G triad. Which extended chord is it?", "G11", ["F9", "Gm7", "G7(♭9)"], "G–B–D under F–A–C stacks to G–B–D–F–A–C: root, 3rd, 5th, 7th, 9th, 11th.")
      + H.check("{sym:C/D}: a C triad over D. Which chord is it?", "D9(sus4)", ["Dm7", "C(add9)", "D7"], "D–C–E–G: C is the 7th, E the 9th, G the 4th (11th). There's no F♯, so no 3rd: a suspended chord with a 7th and 9th.")
      + H.check("F♯ over D (polychord): an F♯ triad over a D triad. Which chord is it?", "Dmaj7(♭13)", ["D9(♭13)", "F♯m7", "D7(♯9)"], "D–F♯–A plus F♯–A♯–C♯: C♯ is a major 7th and A♯, sitting above the A, is heard as a ♭13. There's no E, so no 9th.")
      + H.check("{sym:A♯°7/B}: an A♯ diminished 7th over B. What does B–A♯–C♯–E–G contain above the root?", "major 7th, 9th, 4th and ♭13", ["3rd, 5th and 7th", "minor 7th, ♭9 and ♯11", "only a 4th and 5th"], "A♯ = major 7th, C♯ = 9th, E = 4th (11th), G = ♭13. One way to write it: B sus△9(♭13).") },
  ] };
  // ---------- drills: is it an inversion or an improper slash chord? and spell a polychord from the bottom up ----------
  const ROOTS = ["C", "D", "E", "F", "G", "A", "B♭", "E♭"];
  const notes = (H, c) => c.tones.map(H.nm).join("–");
  function make(mode, H) {
    const q = H.rnd(["M", "M", "m"]), root = H.parse(H.rnd(ROOTS)), X = H.chord(root, q);
    if (mode === "slash") {
      const inv = Math.random() < .4, bass = inv ? H.rnd(X.tones.slice(1)) : H.rnd([H.up(root, 1, 2), H.up(root, -1, q === "M" ? -2 : -2), H.up(root, 3, 5), H.up(root, 5, q === "M" ? 9 : 8)]);
      const sym = X.sym + "/" + H.nm(bass);
      return H.mc(`Is {sym:${sym}} an inversion or an “improper” slash chord?`, inv ? "an inversion: the bass note is in the chord" : "an improper slash chord: the bass note isn't in the chord",
        [inv ? "an improper slash chord: the bass note isn't in the chord" : "an inversion: the bass note is in the chord", "a polychord: two complete chords stacked"],
        `{sym:${X.sym}} is ${notes(H, X)}. ${inv ? `${H.nm(bass)} is one of its notes, so {sym:${sym}} is simply an inversion.` : `${H.nm(bass)} isn't one of its notes, so the bass adds a new sound under the chord: an improper slash chord.`}`, { kicker: "Slash chords" });
    }
    // polychord: upper triad over lower triad, a step or a 3rd away
    const L = H.chord(root, "M"), U = H.chord(H.rnd([H.up(root, 1, 2), H.up(root, -1, -2), H.up(root, 2, 4), H.up(root, 5, 9)]), H.rnd(["M", "m"]));
    const right = notes(H, L) + " / " + notes(H, U);
    return H.mc(`From the bottom up, which notes make the polychord {sym:${U.sym}} over {sym:${L.sym}}?`, right,
      [notes(H, U) + " / " + notes(H, L), notes(H, L) + " / " + H.nm(U.tones[0]), H.nm(L.tones[0]) + " / " + notes(H, U)],
      `The chord under the line goes on the bottom: {sym:${L.sym}} (${notes(H, L)}), with all of {sym:${U.sym}} (${notes(H, U)}) above it. (A slash chord, {sym:${U.sym}/${H.nm(L.tones[0])}}, would put only the single note ${H.nm(L.tones[0])} in the bass.)`, { kicker: "Polychords" });
  }
  return { key: "silverapps-polychords-v1", lesson, make, reference: () => "", modes: [{ id: "slash", kicker: "Slash chords" }, { id: "poly", kicker: "Polychords" }], topics: [] };
})();

window.FAM = (() => {
  // ===== Chromatic Chords: Mode Mixture + Neapolitan + Augmented Sixth in one app.
  // The content files (mixture.js, neapolitan.js, aug6.js, mediant.js, polychords.js) register themselves in window.FAMS; this file combines them.
  const F = window.FAMS, FAMILY = { mix: "Mode mixture", nea: "Neapolitan", aug: "Augmented sixths", med: "Chromatic mediants" };
  // which sub-app modes feed each combined mode
  const MAP = {
    label: [["mix", "label"], ["nea", "label"], ["aug", "staff"]],
    spell: [["mix", "spell"], ["nea", "spell"], ["aug", "spell"]],
    staff: [["mix", "staff"], ["nea", "staff"], ["aug", "staff"]],
    type: [["aug", "type"]],
    kind: [["mix", "kind"]],
    use: [["nea", "use"], ["aug", "twin"]],
    med: [["med", "med"]],
  };
  const ALL_ON = ["maj", "min", "It", "Fr", "Ger"];
  function make(mode, H) {
    const on = H.topicsOn(), src = MAP[mode], pool = src.filter(([f]) => on.includes(f));
    const [fam, sub] = H.rnd(pool.length ? pool : src);
    const H2 = Object.assign({}, H, { topicsOn: () => ALL_ON });
    const c = F[fam].make(sub, H2);
    if (!c) return null;
    c.topic = src.length > 1 ? fam : undefined;   // single-family modes ignore the family toggles
    if (mode === "label") { c.widget = "rnpick"; c.text = c.text.replace(/\.?$/, "") + ": build the label from the parts below."; }
    return c;
  }
  const part = (k, name, defMode) => F[k].lesson.steps.map(s => Object.assign({}, s, { part: name, defMode: s.keyed === "both" ? defMode : undefined }));
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { intro: { kick: "Color from outside the key", html: "<p>Chromatic chords use notes from outside the key to add color and drama: a sudden dark chord in a happy song, an intense chord just before a cadence, a surprising lurch to a distant key. Film composers, pop songwriters and Romantic composers all rely on them.</p><p>This lesson covers five families of chords, each in its own part. Each part explains how the chords are built, labeled and used, with examples to hear.</p>" }, steps: [...part("mix", "Mode mixture", "major"), ...part("nea", "Neapolitan", "minor"), ...part("aug", "Augmented sixths", "minor"), ...part("med", "Chromatic mediants", "major"), ...part("poly", "Polychords and slash chords", "major")] };
  const reference = H => `<h3>Mode mixture</h3>${F.mix.reference(H)}<h3>Neapolitan</h3>${F.nea.reference(H)}<h3>Augmented sixths</h3>${F.aug.reference(H)}<h3>Chromatic mediants</h3>${F.med.reference(H)}`;
  // ---------- "Label it": build any Roman numeral from parts (accidental, numeral, quality, figure, applied-to), or pick an augmented sixth ----------
  const PARTS = {
    acc: [["", "none"], ["♭", "♭"], ["♯", "♯"]],
    num: ["I", "II", "III", "IV", "V", "VI", "VII", "i", "ii", "iii", "iv", "v", "vi", "vii"],
    qual: [["", "none"], ["°", "°"], ["ø", "ø"], ["+", "+"]],
    fig: [["", "none (root position triad)"], ["6", "6"], ["64", "6 4"], ["7", "7"], ["65", "6 5"], ["43", "4 3"], ["42", "4 2"]],
    app: [["", "none"], ["/ii", "/ii"], ["/iii", "/iii"], ["/IV", "/IV"], ["/iv", "/iv"], ["/V", "/V"], ["/vi", "/vi"], ["/♭II", "/♭II"]],
    six: ["It+6", "Fr+6", "Ger+6"],
  };
  const SPOKEN = { "": "none", "♭": "flat", "♯": "sharp", "°": "diminished", "ø": "half-diminished", "+": "augmented", "6": "six", "64": "six-four", "7": "seven", "65": "six-five", "43": "four-three", "42": "four-two" };
  const rnOf = q => q.six || (q.num ? (q.acc || "") + q.num + (q.qual || "") + (q.fig || "") + (q.app || "") : null);
  const widgets = { rnpick: {
    html(c, q, H) {
      const d = q.done ? " disabled" : "", P = (k, v) => q.six ? false : (q[k] || "") === v;
      const grp = (label, key, items, cls) => `<div class="pick-sec"><span class="pick-lab" aria-hidden="true">${label}</span><div class="pick-row" role="group" aria-label="${label}">${items.map(([v, t]) => `<button type="button" class="pk ${cls || ""}" data-rk="${key}" data-rv="${H.esc(v)}" aria-pressed="${P(key, v)}" ${d}><span>${!v ? "–" : v.length === 2 && /\d\d/.test(v) ? `<span class="pkfig"><span>${v[0]}</span><span>${v[1]}</span></span>` : v}</span><span class="sr-only"> (${H.esc(SPOKEN[v] || t)})</span></button>`).join("")}</div></div>`;
      const nums = (arr) => arr.map(v => [v, v]);
      return `<div class="pick rnpick">
        ${grp("Accidental", "acc", PARTS.acc)}
        <div class="pick-sec"><span class="pick-lab" aria-hidden="true">Numeral</span><div class="pick-row" role="group" aria-label="Numeral">${PARTS.num.map(v => `<button type="button" class="pk rn" data-rk="num" data-rv="${v}" aria-pressed="${!q.six && q.num === v}" aria-label="${v === v.toUpperCase() ? "uppercase " : "lowercase "}${v}"${d}>${v}</button>`).join("")}</div></div>
        ${grp("Quality sign", "qual", PARTS.qual)}
        ${grp("Figure (inversion)", "fig", PARTS.fig)}
        <div class="pick-sec"><span class="pick-lab" aria-hidden="true">Applied to</span><div class="pick-row" role="group" aria-label="Applied to (secondary chords)">${PARTS.app.map(([v, t]) => `<button type="button" class="pk" data-rk="app" data-rv="${v}" aria-pressed="${!q.six && (q.app || "") === v}" aria-label="${v ? "applied to " + v.slice(1) : "not applied"}"${d}>${v || "–"}</button>`).join("")}</div></div>
        <div class="pick-sec"><span class="pick-lab" aria-hidden="true">Augmented sixth</span><div class="pick-row" role="group" aria-label="Augmented sixth chords">${PARTS.six.map(v => `<button type="button" class="pk" data-rk="six" data-rv="${v}" aria-pressed="${q.six === v}"${d}>${H.rnHTML(v)}</button>`).join("")}</div></div>
        <p class="pick-prev" aria-live="polite">Label: <b class="rnprev">${rnOf(q) ? H.rnHTML(rnOf(q)) : "–"}</b></p></div>`;
    },
    wire(root, c, q, H) {
      const box = root.querySelector(".rnpick"), btn = root.querySelector("[data-wcheck]");
      const sync = () => { box.querySelectorAll("[data-rk]").forEach(b => { const k = b.dataset.rk, v = b.dataset.rv; b.setAttribute("aria-pressed", String(k === "six" ? q.six === v : !q.six && (k === "num" ? q.num === v : (q[k] || "") === v))); });
        const r = rnOf(q); box.querySelector(".rnprev").innerHTML = r ? H.rnHTML(r) : "–"; btn.disabled = !r; };
      box.onclick = e => { const b = e.target.closest("[data-rk]"); if (!b || b.disabled) return; const k = b.dataset.rk, v = b.dataset.rv;
        if (k === "six") { q.six = q.six === v ? null : v; } else { q.six = null; q[k] = v; } sync(); };
      sync();
    },
    value(root) { const pr = root.querySelector(".rnprev"); const get = k => { const b = root.querySelector(`[data-rk="${k}"][aria-pressed=true]`); return b ? b.dataset.rv : ""; };
      const six = get("six"); if (six) return six; const num = get("num"); return num ? get("acc") + num + get("qual") + get("fig") + get("app") : null; },
  } };

  return {
    key: "silverapps-chromatic-v1", lesson, make, reference, widgets,
    modes: [{ id: "label", kicker: "Label it" }, { id: "spell", kicker: "Spell it" }, { id: "staff", kicker: "On the staff" },
      { id: "type", kicker: "Which augmented sixth?" }, { id: "kind", kicker: "Borrowed or secondary?" }, { id: "use", kicker: "How they work" }, { id: "med", kicker: "Chromatic mediants" }],
    topics: Object.entries(FAMILY).map(([id, name]) => ({ id, name, group: "fam" })),
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "Mode mixture borrows chords from…", "a": "the parallel key (same tonic)", "w": ["the relative key (same key signature)", "the dominant key", "any key at all"], "hint": "G major borrowing from G minor.", "why": "Mixture uses chords from the key with the same tonic, without modulating."}, {"s": 2, "q": "In D major, how is a B♭ major chord labeled?", "a": "{rn:♭VI}", "w": ["{rn:vi}", "{rn:VI}", "{rn:♭vi}"], "hint": "Different root from the diatonic chord: add ♭ for the lowered root, and a capital for major.", "why": "B is 6 in D major; B♭ is the lowered 6th, and the chord is major: ♭VI."}, {"s": 4, "q": "In D major, G minor replaces G major. What is it?", "a": "mode mixture: {rn:iv}", "w": ["a secondary dominant", "a secondary leading-tone chord", "the Neapolitan"], "hint": "A major chord changed to minor usually reflects mixture.", "why": "IV → iv: borrowed from D minor."}, {"s": 6, "q": "A piece in D minor ends on a D major chord. That's a…", "a": "Picardy third", "w": ["Mercury third", "Neapolitan", "chromatic mediant"], "hint": "Major tonic in a minor key.", "why": "A Picardy third is a major tonic ending a minor-key phrase or piece."}, {"s": 9, "q": "In D minor, what notes make up the Neapolitan chord?", "a": "E♭–G–B♭", "w": ["E–G♯–B", "E–G–B♭", "D♭–F–A♭"], "hint": "Major triad on ♭2, spelled on the letter above the tonic.", "why": "2 is E; lowered, E♭. A major triad on E♭: E♭–G–B♭."}, {"s": 11, "q": "Which note is in the bass of a Neapolitan sixth (♭II⁶)?", "a": "scale degree 4", "w": ["♭2", "the leading tone", "scale degree 5"], "hint": "It's the same bass note as iv and ii⁶.", "why": "The chord's 3rd is in the bass, and that's 4 of the key (G in D minor)."}, {"s": 12, "q": "Where does the Neapolitan usually go?", "a": "to V (sometimes through i⁶₄ or vii°7/V)", "w": ["back to i", "to ♭VI", "to IV"], "hint": "It's a strong pre-dominant.", "why": "♭II⁶ moves to V, often with a chord in between to smooth the melodic diminished 3rd."}, {"s": 16, "q": "Which two scale degrees form the augmented 6th in every augmented sixth chord?", "a": "le (♭6) in the bass and fi (♯4) above", "w": ["do and sol", "ti and do", "re and fa"], "hint": "Both notes are a half step from sol.", "why": "le and fi close in on sol from both sides and open out to an octave on the dominant."}, {"s": 17, "q": "In E minor, what is the Italian sixth?", "a": "C–E–A♯", "w": ["C–E–F♯–A♯", "C–E–G–A♯", "C–E–G–B"], "hint": "Italian adds only do to le and fi.", "why": "le = C, do = E, fi = A♯. French would add F♯ (re); German would add G (me)."}, {"s": 18, "q": "Why does a German sixth often go through i⁶₄ before V?", "a": "to avoid parallel perfect 5ths", "w": ["to avoid a diminished 3rd", "because it's in a major key", "to make it louder"], "hint": "Going straight to V, le–me moves to sol–re.", "why": "Ger+6 → V directly makes parallel 5ths; the cadential ⁶₄ (or a French sixth) avoids them."}, {"s": 19, "q": "A German sixth sounds identical to which other chord?", "a": "a dominant 7th on the same root", "w": ["a diminished 7th", "a minor 7th", "a major 7th"], "hint": "Only one note is spelled differently.", "why": "A♭–C–E♭–F♯ and A♭–C–E♭–G♭ sound the same; the spelling shows where the note goes."}, {"s": 23, "q": "Which chord is a chromatic mediant of G?", "a": "E♭ major", "w": ["E minor", "B minor", "D major"], "hint": "Same quality, a 3rd apart, not in the same key, one common tone.", "why": "E♭ (a major 3rd below) shares G with G major. Em and Bm are diatonic; D is a 5th away."}, {"s": 1, "q": "Using the raised leading tone in a minor key is…", "a": "not mode mixture: that note already belongs to the key", "w": ["mode mixture", "a Neapolitan", "a modulation"], "hint": "Borrowing means taking from the parallel key.", "why": "The raised 7th and melodic minor notes belong to minor already."}, {"s": 2, "q": "In G major, how is E♭ labeled?", "a": "{rn:♭VI}", "w": ["{rn:vi}", "{rn:VI}", "{rn:♭vi}"], "hint": "The root is lowered and the chord is major.", "why": "E♭ is built on lowered 6, and it's major: ♭VI."}, {"s": 3, "q": "Every borrowed chord contains at least one note from the parallel minor. Which notes?", "a": "me (♭3), le (♭6) or te (♭7)", "w": ["di, ri or fi", "ti, do or re", "sol, la or ti"], "hint": "The lowered degrees of minor.", "why": "Borrowed chords bring in me, le or te."}, {"s": 4, "q": "In G major, A major replaces A minor. What is it most likely to be?", "a": "a secondary dominant (V/V)", "w": ["a borrowed chord", "a Neapolitan", "a Picardy third"], "hint": "Minor changed to major.", "why": "A minor chord made major usually makes a secondary dominant."}, {"s": 6, "q": "How is a Picardy third labeled?", "a": "{rn:I}", "w": ["{rn:i}", "{rn:♯i}", "{rn:III}"], "hint": "It's a major tonic.", "why": "A major tonic in a minor key is labeled I."}, {"s": 7, "q": "What is a “Mercury third”?", "a": "a minor tonic arriving in a major-key context", "w": ["a major tonic at the end of a minor piece", "a chord built on ♭3", "a chromatic mediant"], "hint": "The opposite of a Picardy third.", "why": "Named after Freddie Mercury."}, {"s": 10, "q": "What are the three stages of spelling a Neapolitan in any key?", "a": "find 2, lower it a half step keeping its letter, build a major triad on it", "w": ["find 5, raise it, build a minor triad", "find 4, lower it, build a diminished triad", "find 7, lower it, build a dominant 7th"], "hint": "♭II.", "why": "Lowered 2, major triad: in A minor, B♭–D–F."}, {"s": 11, "q": "Which other pre-dominants share the Neapolitan sixth's bass note?", "a": "iv and ii⁶", "w": ["V and vii°", "I and vi", "♭VI and ♭VII"], "hint": "Scale degree 4 in the bass.", "why": "♭II⁶, iv and ii⁶ all have 4 in the bass."}, {"s": 12, "q": "What melodic interval can appear when ♭2 falls to the leading tone?", "a": "a diminished 3rd", "w": ["an augmented 2nd", "a perfect 4th", "a major 2nd"], "hint": "♭2 down to 7.", "why": "Composers often fill it in with i⁶₄ (♭2 → 1 → 7)."}, {"s": 13, "q": "In a major key, the Neapolitan needs which two lowered notes?", "a": "♭2 and ♭6", "w": ["♭3 and ♭7", "♭2 and ♭3", "♭6 and ♭7"], "hint": "In A major: B♭–D–F.", "why": "♭2 is the root; ♭6 (borrowed) is its 5th."}, {"s": 14, "q": "In A minor, Bm/D has the same bass as ♭II⁶. What is it?", "a": "{rn:ii6}", "w": ["{rn:♭II6}", "{rn:V/V}", "{rn:IV}"], "hint": "Is the root ♭2?", "why": "Its root is the diatonic 2 (B), so it's ii⁶, not the Neapolitan."}, {"s": 14, "q": "A major chord on the diatonic 2 is…", "a": "{rn:V/V}", "w": ["{rn:♭II}", "{rn:ii}", "{rn:♭VI}"], "hint": "Not lowered.", "why": "A major triad on 2 (not ♭2) is a secondary dominant."}, {"s": 16, "q": "Why aren't augmented sixth chords really tertian?", "a": "they're built around one interval, not stacked in 3rds", "w": ["they have only two notes", "they're always in second inversion", "they contain no 6th"], "hint": "The le–fi frame.", "why": "They're named for and built around the augmented 6th."}, {"s": 17, "q": "Which augmented sixth contains le, do, re and fi?", "a": "French", "w": ["Italian", "German", "Neapolitan"], "hint": "The one with an augmented 4th above the bass.", "why": "French = le + do + re + fi."}, {"s": 18, "q": "Where do augmented sixth chords usually go?", "a": "to V, or to the cadential six-four and then V", "w": ["to IV", "to ii", "to the Neapolitan"], "hint": "They're pre-dominants.", "why": "le and fi close in on sol from both sides."}, {"s": 19, "q": "What shows whether that sound is a German sixth or a dominant 7th?", "a": "the spelling: fi rises, a lowered 7th falls", "w": ["the tempo", "the bass note", "the dynamics"], "hint": "Spelling = function.", "why": "F♯ (fi) leads up; G♭ (the 7th) leads down."}, {"s": 20, "q": "In C major, where does the German sixth get me (E♭) and le (A♭)?", "a": "they're borrowed from C minor", "w": ["from G major", "from the Neapolitan", "from the Dorian mode"], "hint": "Mode mixture.", "why": "In major keys, the augmented sixth's lowered notes come from the parallel minor."}, {"s": 20, "q": "A common jazz relative of the augmented sixth is…", "a": "the tritone substitution", "w": ["the Picardy third", "the plagal cadence", "the Neapolitan"], "hint": "A dom7 a half step above the target.", "why": "Its tritone resolves just like the augmented sixth's frame."}, {"s": 22, "q": "Which pair is a chromatic mediant relationship?", "a": "C major and A♭ major", "w": ["C major and A minor", "C major and E minor", "C major and G major"], "hint": "Same quality, a 3rd apart, not in one key.", "why": "C and A♭ are both major, a major 3rd apart, sharing C."}, {"s": 23, "q": "How many chromatic mediants does every major or minor chord have?", "a": "four", "w": ["two", "three", "six"], "hint": "Major and minor 3rds, above and below.", "why": "Same quality, roots a M3 or m3 above or below."}, {"s": 24, "q": "How many notes does a chord share with any of its chromatic mediants?", "a": "exactly one", "w": ["none", "two", "all three"], "hint": "C major and A♭ major, or C major and E major.", "why": "C–E–G and A♭–C–E♭ share only C; C–E–G and E–G♯–B share only E. That single common tone is what links the two chords."}, {"s": 26, "q": "In a polychord symbol, what does the horizontal line mean?", "a": "one complete chord is stacked above another", "w": ["the lower note is the bass only", "play the two chords one after the other", "the chord is in second inversion"], "hint": "Compare it with a diagonal slash.", "why": "A horizontal line stacks two whole chords; a diagonal slash names one chord and a bass note."}, {"s": 27, "q": "In C major, F/G puts which notes together?", "a": "G–F–A–C", "w": ["F–A–C–G (an F chord in inversion)", "G–B–D–F", "F–G–A–C–E"], "hint": "G is in the bass and isn't part of an F chord.", "why": "G under F–A–C: a G chord with 7th, 9th and 11th and no 3rd, often called a sus9 chord."}, {"s": 28, "q": "A C♯ diminished 7th sounding over a held D in D minor is…", "a": "a dim7 chord over a tonic pedal", "w": ["a Neapolitan", "an augmented sixth chord", "a Picardy third"], "hint": "The D keeps sounding underneath.", "why": "The dim7 a half step below the pedal note leans on the tonic it sits over."}, {"s": 29, "q": "C/D (a C triad over D) contains D–C–E–G. Which chord is that?", "a": "D9(sus4)", "w": ["Dm7", "D7", "C(add9)"], "hint": "Name C, E and G as intervals above D.", "why": "C is the 7th, E the 9th and G the 4th; with no F♯ there's no 3rd."}];

// ===== The chromatic-chords material is taught as five lessons. A one-line file (chr-mix.js, chr-nea.js…) loaded first sets
// window.CHR_ONLY; this keeps only that part's steps and quiz questions (renumbered) and gives the lesson its own introduction. =====
(() => {
  const k = window.CHR_ONLY; if (!k || !window.FAM || !window.FAM.lesson) return;
  const F = window.FAMS, ORDER = ["mix", "nea", "aug", "med", "poly"], SERIES = [["mix", "chromatic-chords-lesson.html", "Understanding Borrowed Chords", "Borrowed chords"], ["nea", "neapolitan-chord-lesson.html", "Understanding the Neapolitan Chord", "The Neapolitan"], ["aug", "augmented-sixth-chords-lesson.html", "Understanding Augmented Sixth Chords", "Augmented sixths"], ["med", "chromatic-mediants-lesson.html", "Understanding Chromatic Mediants", "Chromatic mediants"], ["poly", "polychords-and-slash-chords-lesson.html", "Understanding Polychords and Slash Chords", "Polychords and slash chords"]];
  let off = 0; for (const x of ORDER) { if (x === k) break; off += F[x].lesson.steps.length; }
  const n = F[k].lesson.steps.length, L = window.FAM.lesson, i = ORDER.indexOf(k);
  L.steps = L.steps.slice(off, off + n);
  window.FAM.quiz = (window.FAM.quiz || []).filter(q => q.s > off && q.s <= off + n).map(q => Object.assign({}, q, { s: q.s - off }));
  const nav = `<p class="lnote"><b>Chromatic chords, part ${i + 1} of 5.</b> ${SERIES.map(([, f, t, nm], j) => j === i ? `<b>${j + 1}. ${nm}</b>` : `<a href="${f}">${j + 1}. ${nm}</a>`).join(" · ")}</p>`;
  const INTRO = {
    mix: ["Color from outside the key", "<p>Chromatic chords use notes from outside the key to add color and drama: a sudden dark chord in a happy song, an intense chord just before a cadence, a surprising lurch to a distant key. Film composers, pop songwriters and Romantic composers all rely on them.</p><p>This lesson starts with the most common kind: <b>borrowed chords</b> (also called <b>mode mixture</b>), chords taken from the parallel key, plus the Picardy and Mercury thirds. The other families each have their own lesson.</p>"],
    nea: ["A major chord on ♭2̂", "<p>The <b>Neapolitan</b> is a major chord built on the lowered 2nd scale degree (♭II), usually in first inversion. It's an intense pre-dominant that pushes toward V, heard in Baroque and Classical minor-key music and in film scores.</p><p>This lesson shows how to spell it in any key, how it's voiced and where it goes. It builds on <a href=\"chromatic-chords-lesson.html\">borrowed chords</a>.</p>"],
    aug: ["Two notes pulling outward", "<p><b>Augmented sixth chords</b> (Italian, French and German) put ♭6̂ in the bass and ♯4̂ above, an augmented sixth apart, so both notes pull outward to the dominant. They're among the most dramatic pre-dominants.</p><p>This lesson builds all three, shows how they resolve, and explains the German sixth's double identity with a dominant 7th.</p>"],
    med: ["Shared tones, surprising roots", "<p><b>Chromatic mediants</b> are chords of the same quality whose roots are a 3rd apart but that don't share a key, like C major to E major. They keep a common tone while everything else shifts, a favorite sound in film and Romantic music.</p><p>This lesson shows how to find them and how they're used.</p>"],
    poly: ["Chords on top of chords", "<p><b>Polychords</b> stack one chord over another, and <b>“improper” slash chords</b> put a chord over a bass note that isn't in it. Both are everyday sounds in jazz, pop and film music.</p><p>This lesson shows how they're written, how they're built and how to hear them.</p>"] };
  L.intro = { kick: INTRO[k][0], html: nav + INTRO[k][1] };
  window.FAM.key += k === "mix" ? "" : "-" + k;   // each lesson keeps its own progress
  // drills: only this part's chord family
  const FM = { mix: ["label", "spell", "staff", "kind"], nea: ["label", "spell", "staff", "use"], aug: ["label", "spell", "staff", "type", "use"], med: ["med"], poly: [] }[k];
  const make0 = window.FAM.make;
  if (FM.length) { window.FAM.make = (mode, H) => make0(mode, Object.assign({}, H, { topicsOn: () => [k] })); window.FAM.modes = window.FAM.modes.filter(m => FM.includes(m.id)); }
  else { window.FAM.make = F[k].make; window.FAM.modes = F[k].modes; }
  window.FAM.topics = [];
})();
