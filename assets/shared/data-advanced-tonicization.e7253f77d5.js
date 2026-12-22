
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
  // ===== Secondary Function Chords: content (lesson + drills). Engine: build/harmony/engine.js =====
  const TGT_RN = { major: ["I", "ii", "iii", "IV", "V", "vi", "vii°"], minor: ["i", "ii°", "III", "iv", "V", "VI", "VII"] };
  const TARGETS = { major: [2, 3, 4, 5, 6], minor: [3, 4, 5, 6, 7] };
  const FN = { dom: "Secondary dominant", lt: "Secondary leading-tone chord", pd: "Secondary pre-dominant", dia: "Diatonic (not secondary)" };
  const FNSHORT = { dom: "secondary dominant", lt: "secondary leading-tone chord", pd: "secondary pre-dominant" };
  const FIG3 = ["", "6", "64"], FIG7 = ["7", "65", "43", "42"];
  const tMajor = (k, d) => /^[A-Z]/.test(TGT_RN[k.mode][d - 1]) && !/°/.test(TGT_RN[k.mode][d - 1]);

  // Build a secondary chord. fn: dom | lt | pd; d: target degree; inv: bass index; q: chord quality
  function sec(H, k, fn, d, inv, q) {
    const T = H.deg(k, d);
    const root = fn === "dom" ? H.up(T, 4, 7) : fn === "lt" ? H.down(T, 1, 1) : H.up(T, 1, 2);
    const c = H.chord(root, q, inv);
    const sev = c.tones.length === 4;
    const base = fn === "dom" ? "V" : fn === "lt" ? "vii°" : q === "h7" ? "iiø" : q === "d" ? "ii°" : "ii";
    let f = sev ? FIG7[inv] : FIG3[inv];
    if (fn === "lt" && sev && inv === 0) f = "7";
    const rn = base + f + "/" + TGT_RN[k.mode][d - 1];
    return { c, rn, fn, d, T, target: TGT_RN[k.mode][d - 1] };
  }
  // No diminished triads: a °-triad is both vii°/x and ii°/y (e.g. vii°/IV = ii°/ii), so it can't be labeled without more context.
  // Secondary leading-tone chords are always fully diminished 7ths. Secondary pre-dominants: ii or ii7 (minor, m7) when the target is major; iiø7 only when the target is minor.
  const QUALS = { dom: ["7", "7", "M"], lt: ["o7"], pd: ["m", "m7"] };
  // Same notes as a chord that has another common explanation? (borrowed from the parallel mode, melodic-minor IV / ii,
  // Picardy I in minor): then a chord-symbol question without context would have two right answers, so skip it.
  function otherReading(H, k, c) {
    const par = H.key(k.name, k.mode === "major" ? "minor" : "major"), set = x => x.tones.map(H.nm).sort().join(",");
    const mine = set(c), alt = [];
    for (let d = 1; d <= 7; d++) [false, true].forEach(sev => { const x = par.mode === "minor" && d === 7 ? H.chord(H.deg(par, 7), sev ? "7" : "M") : par.mode === "minor" && d === 5 ? H.chord(H.deg(par, 5), sev ? "m7" : "m") : H.diat(par, d, sev); if (H.QUAL[x.q]) alt.push(x); });
    return alt.some(x => set(x) === mine);
  }
  function okSpell(c) { return c.tones.every(n => Math.abs(n.a) < 2); }
  function pickKey(H) {
    const on = H.topicsOn(), modes = [on.includes("maj") && "major", on.includes("min") && "minor"].filter(Boolean);
    return H.randKey(modes.length ? modes : ["major"]);
  }
  function pickFn(H) { const on = H.topicsOn().filter(t => ["dom", "lt", "pd"].includes(t)); return H.rnd(on.length ? on : ["dom", "lt", "pd"]); }
  function randomSec(H, k, fn) {
    for (let i = 0; i < 80; i++) {
      const f = fn || pickFn(H), d = H.rnd(TARGETS[k.mode]);
      let qs = QUALS[f];
      if (f === "pd") qs = tMajor(k, d) ? ["m", "m7"] : ["h7"];
      const q = H.rnd(qs), sev = H.QUAL[q].length === 4, inv = Math.random() < .45 ? 0 : Math.floor(Math.random() * (sev ? 4 : 2));
      const s = sec(H, k, f, d, inv, q);
      if (!okSpell(s.c) || !H.isChromatic(k, s.c) || otherReading(H, k, s.c)) continue;
      return s;
    }
    return sec(H, H.key("C", "major"), "dom", 5, 0, "7");
  }
  const tonesTxt = (H, c) => c.tones.map(H.nm).join("–");
  // the key's own chord on a degree (in minor, VII is the major chord on the natural 7th)
  const diatChord = (H, k, d, sev = false, bass = 0) => k.mode === "minor" && d === 7 ? H.chord(H.deg(k, 7), sev ? "7" : "M", bass) : H.diat(k, d, sev, bass);
  const diatOn = (H, k, root) => { for (let d = 1; d <= 7; d++) { const n = H.deg(k, d); if (H.samePC(n, root)) return d; } return 0; };
  function why(H, k, s) {
    const c = s.c, root = c.tones[0], d0 = diatOn(H, k, root);
    const dc = d0 ? diatChord(H, k, d0, c.tones.length === 4) : null;
    const dist = s.fn === "dom" ? "a P4 above" : s.fn === "lt" ? "a m2 above" : "a M2 below";
    const inv = c.bass ? ` With the ${["root", "3rd", "5th", "7th"][c.bass]} (${H.nm(c.tones[c.bass])}) in the bass, it takes the figure ${(c.tones.length === 4 ? FIG7[c.bass] : FIG3[c.bass]).split("").join("/")}.` : "";
    return `{sym:${c.sym}} is ${tonesTxt(H, c)}, a ${H.QNAME[c.q]} chord.${dc ? ` In ${k.label} the chord on ${H.nm(root)} would be {sym:${dc.sym}}, so this one is chromatic.` : ` ${H.nm(root)} isn't in ${k.label}, so it's chromatic.`} Its quality makes it a ${FNSHORT[s.fn]}; the target is ${dist} the root: ${H.nm(s.T)} ({rn:${s.target}}).${inv} Label: {rn:${s.rn}}.`;
  }
  // A short progression around the chord: tonic, a diatonic chord, the secondary chord, its target (and the tonic again after V)
  function prog(H, k, s) {
    const fill = H.rnd([4, 6, 2, 3].filter(d => d !== s.d && !(k.mode === "minor" && d === 2)));
    const tgt = diatChord(H, k, s.d);
    const chords = [H.diat(k, 1), diatChord(H, k, fill), s.c], labels = [TGT_RN[k.mode][0], TGT_RN[k.mode][fill - 1], "?"];
    // a secondary leading-tone chord or pre-dominant is always followed by the secondary dominant of the same target
    if (s.fn !== "dom") { const v = domOf(H, k, s.d); chords.push(v.c); labels.push(v.rn); }
    // every pattern ends with a cadence: authentic (V7–I) or a half cadence on V7 (never on a plain V)
    const V7 = H.diat(k, 5, true);
    if (s.d === 5) { chords.push(V7); labels.push("V7"); } else { chords.push(tgt, V7); labels.push(s.target, "V7"); }
    if (Math.random() < .65) { chords.push(H.diat(k, 1)); labels.push(TGT_RN[k.mode][0]); }
    return { chords, labels };
  }
  const domOf = (H, k, d) => sec(H, k, "dom", d, 0, "7");
  function wrongLabels(H, k, s) {
    const out = new Set(), c = s.c, sev = c.tones.length === 4, inv = c.bass;
    const t = s.target, others = TARGETS[k.mode].filter(d => d !== s.d).map(d => TGT_RN[k.mode][d - 1]);
    const base = s.rn.split("/")[0];
    others.forEach(o => out.add(base + "/" + o));
    const figs = sev ? FIG7 : FIG3, b = base.replace(/(\d+)$/, "");
    figs.forEach((f, i) => { if (i !== inv) out.add((s.fn === "lt" && sev && i === 0 ? b + "7" : b + f) + "/" + t); });
    const fsev = sev ? FIG7[inv] : FIG3[inv];
    ["V", "vii°", "ii", "iiø"].forEach(x => { if (!base.startsWith(x === "ii" ? "ii" : x) || x === "iiø") out.add(x + (x === "iiø" ? FIG7[inv] : (x === "vii°" && sev && inv === 0 ? "7" : fsev)) + "/" + t); });
    out.delete(s.rn);
    const arr = H.shuffle([...out]);
    // one of each kind if possible: other target, other figure, other function
    const pick = [arr.find(x => x.startsWith(base + "/")), arr.find(x => x.split("/")[1] === t && x.startsWith(b) && x !== s.rn), arr.find(x => x.split("/")[1] === t && !x.startsWith(b))].filter(Boolean);
    return [...new Set(pick.concat(arr))].slice(0, 3);
  }
  const enh = (H, n) => n.a === 1 ? H.up(n, 1, 0) : n.a === -1 ? H.down(n, 1, 0) : null;
  function wrongSyms(H, k, s) {
    const c = s.c, out = new Set();
    const r = c.tones[0], e = enh(H, r);
    if (e && Math.abs(e.a) < 2) { const be = enh(H, c.tones[c.bass]); const bs = c.bass ? (be && Math.abs(be.a) < 2 ? H.nm(be) : H.nm(c.tones[c.bass])) : ""; out.add(H.nm(e) + H.QSYM[c.q] + (c.bass ? "/" + bs : "")); }
    // the other functions built for the same target, same inversion
    ["dom", "lt", "pd"].filter(f => f !== s.fn).forEach(f => { const q = f === "dom" ? (c.tones.length === 4 ? "7" : "M") : f === "lt" ? (c.tones.length === 4 ? "o7" : "d") : (c.tones.length === 4 ? "h7" : "m"); const o = sec(H, k, f, s.d, c.bass, q); if (okSpell(o.c)) out.add(o.c.sym); });
    // wrong inversion
    const ib = (c.bass + 1) % c.tones.length; out.add(H.chord(r, c.q, ib).sym);
    // the diatonic chord on the same root
    const d0 = diatOn(H, k, r); if (d0) out.add(diatChord(H, k, d0, c.tones.length === 4, c.bass).sym);
    out.delete(c.sym);
    return [...out];
  }

  function make(mode, H) {
    const k = pickKey(H), kt = k.mode === "major" ? "maj" : "min";
    if (mode === "func") {
      if (Math.random() < .2) {
        const d = H.rnd([2, 3, 4, 5, 6, 7].filter(x => !(k.mode === "minor" && x === 2))), sev = Math.random() < .5, c = H.diat(k, d, sev, 0);
        if (!H.QUAL[c.q]) return null;
        return H.mc(`In ${k.label}, what kind of chord is {sym:${c.sym}}?`, FN.dia, [FN.dom, FN.lt, FN.pd], `{sym:${c.sym}} is ${tonesTxt(H, c)}: every note belongs to ${k.label}${k.mode === "minor" ? " (with the raised leading tone)" : ""}, so it is a diatonic chord, ${H.rnOf(k, d)}${sev ? "7" : ""}, not a secondary one.`, { big: `{sym:${c.sym}}`, kicker: `Function · ${k.label}`, topic: [kt] });
      }
      const s = randomSec(H, k);
      return H.mc(`In ${k.label}, what kind of chord is {sym:${s.c.sym}}?`, FN[s.fn], [FN.dom, FN.lt, FN.pd, FN.dia], why(H, k, s), { big: `{sym:${s.c.sym}}`, kicker: `Function · ${k.label}`, topic: [kt, s.fn] });
    }
    if (mode === "label") {
      const s = randomSec(H, k);
      return H.mc(`In ${k.label}, label {sym:${s.c.sym}} with a Roman numeral.`, s.rn, wrongLabels(H, k, s), why(H, k, s), { big: `{sym:${s.c.sym}}`, kicker: `Label it · ${k.label}`, fmt: "rn", topic: [kt, s.fn] });
    }
    if (mode === "staff") {
      const s = randomSec(H, k), p = prog(H, k, s);
      const staff = H.grand({ key: k, chords: p.chords, labels: p.labels, hl: 2 });
      const ans = H.grand({ key: k, chords: p.chords, labels: p.labels.map(x => x === "?" ? s.rn : x), syms: p.chords.map(c => c.sym), hl: 2 });
      return H.mc(`Key: ${k.label}. Label the highlighted chord.`, s.rn, wrongLabels(H, k, s), why(H, k, s), { kicker: `On the staff · ${k.label}`, fmt: "rn", staff, staffAns: ans, playQ: H.playOf(staff), playQLabel: "Play the progression", play: H.playOf(staff), playLabel: "Play again", topic: [kt, s.fn] });
    }
    // spell
    const s = randomSec(H, k);
    return H.mc(`In ${k.label}, which chord is {rn:${s.rn}}?`, s.c.sym, wrongSyms(H, k, s), why(H, k, s), { big: s.rn, bigFmt: "rn", kicker: `Spell it · ${k.label}`, fmt: "sym", topic: [kt, s.fn] });
  }

  // ---------- reference ----------
  function reference(H) {
    return `<div class="ltable-wrap"><table class="ltable"><caption class="sr">Chord quality and secondary function</caption><thead><tr><th scope="col">Quality</th><th scope="col">Function</th><th scope="col">Label</th><th scope="col">Target root</th></tr></thead><tbody>
      <tr><td>major, or any dom7 (other than V⁷)</td><td>secondary dominant</td><td>${H.rnHTML("V/x")}, ${H.rnHTML("V7/x")}</td><td>P4 above the root</td></tr>
      <tr><td>fully diminished 7th (°7)</td><td>secondary leading-tone</td><td>${H.rnHTML("vii°7/x")}</td><td>m2 above the root</td></tr>
      <tr><td>minor or m7 (target is a major chord); half-diminished ø7 (target is a minor chord)</td><td>secondary pre-dominant</td><td>${H.rnHTML("ii/x")}, ${H.rnHTML("ii7/x")}; ${H.rnHTML("iiø7/x")}</td><td>M2 below the root</td></tr></tbody></table></div>
      <div class="ltable-wrap"><table class="ltable"><caption class="sr">Inversion figures</caption><thead><tr><th scope="col">Bass</th><th scope="col">Triad</th><th scope="col">Seventh chord</th></tr></thead><tbody>
      <tr><td>root</td><td>(none)</td><td>7</td></tr><tr><td>3rd</td><td>6</td><td>6/5</td></tr><tr><td>5th</td><td>6/4</td><td>4/3</td></tr><tr><td>7th</td><td>—</td><td>4/2</td></tr></tbody></table></div>
      <p class="legend">Spelling counts: the secondary leading tone is a half step <i>below</i> the target's root, spelled as its lower neighbor (D♯ to E, never E♭).</p>`;
  }

  // examples from Dr. Silverman's course materials (assets/img|audio/secondary); lyrics removed, excerpts used for educational purposes
  const SX = (f, w, h, alt, cap, aud, max) => { if (aud && !Array.isArray(aud)) { max = aud; aud = null; } return `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/secondary/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">Your browser can't play this audio clip.</audio>` : ""}<img src="assets/img/secondary/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`; };
  // step 1's switchable circle progression: [diatonic degree, its label, the secondary dominant that replaces it]
  const SWAP = [[3, "iii7", "V7/vi"], [6, "vi7", "V7/ii"], [2, "ii7", "V7/V"]], DEG_AFTER = { 3: 6, 6: 2, 2: 5 }, SWON = [false, false, false];
  // ---------- alteration toys (used by the "Build them yourself" steps) ----------
  const SRC_RN = { major: ["I", "ii", "iii", "IV", "V", "vi", "vii°"], minor: ["i", "ii°", "III", "iv", "v", "VI", "VII"] };
  const MEM = ["root", "3rd", "5th", "7th"];
  const IVQ = { "0,4,7": "M", "0,3,7": "m", "0,3,6": "d", "0,4,8": "A", "0,4,7,10": "7", "0,4,7,11": "M7", "0,3,7,10": "m7", "0,3,6,10": "h7", "0,3,6,9": "o7", "0,3,7,11": "mM7" };
  // chord from spelled tones (root, 3rd, 5th[, 7th]); q is null when the stack isn't a triad or seventh chord the toy knows
  function triadOf(H, t) {
    const iv = t.map(n => H.mod(H.pc(n) - H.pc(t[0]), 12)).join(","), q = IVQ[iv] || null;
    const c = { tones: t.map(n => H.N(n.l, n.a, 4)), q: q || "M", bass: 0 };
    c.sym = q ? H.symOf(c) : ""; c.real = q; return c;
  }
  // diatonic triad or seventh chord (n = 3 or 4) on degree d (minor: natural minor, so v and VII; raising the leading tone is itself a chromatic step here)
  const srcChord = (H, k, d, n) => triadOf(H, [0, 2, 4, 6].slice(0, n || 3).map(s => H.deg(k, d + s)));
  const SRC7_RN = { major: ["I7", "ii7", "iii7", "IV7", "V7", "vi7", "viiø7"], minor: ["i7", "iiø7", "III7", "iv7", "v7", "VI7", "VII7"] };
  const srcRN = (k, sd, n) => (n === 4 ? SRC7_RN : SRC_RN)[k.mode][sd - 1];
  const same = (a, b) => a.l === b.l && a.a === b.a;
  // the secondary chords the toy asks for: V/x (raise the 3rd, usually), V7/x (from the diatonic 7th chord: raise the 3rd, lower the 7th,
  // or change two notes), vii°/x (raise the root). Each prompt starts from the diatonic chord with the same letters.
  const ALT_KINDS = [["dom", "M"], ["dom", "7"], ["lt", "d"]];
  function altTasks(H, k) {
    const out = [];
    ALT_KINDS.forEach(([fn, q]) => TARGETS[k.mode].forEach(d => {
      const S = sec(H, k, fn, d, 0, q), n = S.c.tones.length;
      for (let sd = 1; sd <= 7; sd++) {
        const D = srcChord(H, k, sd, n);
        if (D.tones[0].l !== S.c.tones[0].l) continue;
        const ch = S.c.tones.map((t, i) => i).filter(i => !same(D.tones[i], S.c.tones[i]));
        if (!ch.length || S.c.tones.some(t => Math.abs(t.a) > 1)) continue;   // already diatonic, or would need a double sharp
        if (fn === "lt" && !(ch.length === 1 && ch[0] === 0)) continue;       // leading-tone prompts: the one-note root move only
        out.push({ fn, q, d, sd, S, D, ch, src: srcRN(k, sd, n) });
      }
    }));
    return out;
  }
  // what is this chord in key k? → { rn, kind } (kind: dia | dom | lt | other | none)
  function altName(H, k, c) {
    if (!c.real) return { rn: null, kind: "none" };
    const n = c.tones.length, eq = X => X.tones.length === n && X.tones.every((t, i) => same(t, c.tones[i]));
    for (let sd = 1; sd <= 7; sd++) if (eq(srcChord(H, k, sd, n))) return { rn: srcRN(k, sd, n), kind: "dia" };
    if (k.mode === "minor") {   // harmonic-minor V, V7, vii°, vii°7
      const V = H.chord(H.deg(k, 5), n === 4 ? "7" : "M", 0), vii = H.chord(H.up(H.deg(k, 1), -1, -1), n === 4 ? "o7" : "d", 0);
      if (eq(V)) return { rn: n === 4 ? "V7" : "V", kind: "dia" };
      if (eq(vii)) return { rn: n === 4 ? "vii°7" : "vii°", kind: "dia" };
    }
    for (const [fn, q] of [["dom", "M"], ["dom", "7"], ["lt", "d"], ["lt", "o7"]]) for (const d of TARGETS[k.mode]) {
      const S = sec(H, k, fn, d, 0, q); if (eq(S.c)) return { rn: S.rn, kind: fn, S }; }
    return { rn: null, kind: "other" };
  }
  const tgtChord = (H, k, d) => k.mode === "minor" && d === 7 ? srcChord(H, k, 7) : H.diat(k, d);
  // One toy for all three moves (Dec 22 2026; it replaces the separate raise-the-3rd / raise-the-root / mixed toys)
  function altToy(box, H, k, tools) {
    if (!box) return;
    const $ = s => box.querySelector(s);
    // deal the prompts so the kinds alternate: triad V/x, V7/x, vii°/x, ... (each kind shuffled), with every V7 that needs two changes or a lowered 7th kept in
    const all = altTasks(H, k), pile = ALT_KINDS.map(([fn, q]) => H.shuffle(all.filter(T => T.fn === fn && T.q === q)));
    const tasks = []; for (let r = 0; pile.some(p => p.length); r++) pile.forEach(p => { if (p.length) tasks.push(p.shift()); });
    let ti = 0, off = [], done = false, spec = null;
    const R = t => H.rich(t);
    const how = T => {
      const moves = T.ch.map(i => (H.midi(T.S.c.tones[i]) - H.midi(T.D.tones[i]) + 18) % 12 - 6 > 0 ? "up" : "down");
      if (T.ch.length > 1) return `: this one takes <b>${T.ch.length === 2 ? "two" : "three"}</b> notes.`;
      if (moves[0] === "down") return ": one note goes <b>down</b> this time.";
      return ": which note do you change, and which way?";
    };
    const prompt = () => {
      const T = tasks[ti];
      return `<b>${ti + 1} of ${tasks.length}.</b> In ${H.esc(k.label)}, make ` + R(`{rn:${T.S.rn}}`) + ` (it leads to ` + R(`{rn:${T.S.target}}`) + `). Start from ` + R(`{rn:${T.src}}`) + ` (` + R(`{sym:${T.D.sym}}`) + `)` + how(T);
    };
    const tones = () => tasks[ti].D.tones.map((n, i) => H.up(n, 0, off[i]));
    const draw = (andPlay) => {
      const T = tasks[ti], c = triadOf(H, tones()), who = altName(H, k, c), win = T.S.c.tones.every((n, i) => same(n, c.tones[i]));
      const lab = who.rn || "?";
      const chords = win ? [c, tgtChord(H, k, T.d)] : [c], labels = win ? [T.S.rn, T.S.target] : [lab];
      spec = H.grand({ key: k, chords, labels, syms: chords.map(x => x.sym || ""), hl: off.some(x => x) ? 0 : -1 });
      tools.drawStaff($('[data-alt="fig"]'), spec);
      const name = c.tones.map(H.nm).join("–"), root = H.nm(H.deg(k, T.d)), tgt = R(`{rn:${T.S.target}}`);
      let cap;
      if (win) {
        cap = `✓ <b>${name}</b> = ` + R(`{sym:${c.sym}}`) + `, ` + R(`{rn:${T.S.rn}}`) + `. ` +
          (T.fn === "dom" ? `Its 3rd, ${H.nm(c.tones[1])}, is the secondary leading tone: a half step below ${root}, the root of ${tgt}.` +
              (T.q === "7" ? ` Its 7th, ${H.nm(c.tones[3])}, is a minor 7th above the root, and it falls by step as the chord resolves.` : "")
            : `Its new root, ${H.nm(c.tones[0])}, is the secondary leading tone: a half step below ${root}, the root of ${tgt}.`) + ` Hear it resolve.`;
        done = true;
      } else if (!off.some(x => x)) cap = `<b>${name}</b> = ` + R(`{sym:${c.sym}}`) + `, diatonic ` + R(`{rn:${lab}}`) + ` in ${H.esc(k.label)}.`;
      else if (!c.real) cap = `<b>${name}</b> doesn't stack into a triad or seventh chord. Try another note.`;
      else if (who.kind === "dom" || who.kind === "lt") cap = `<b>${name}</b> = ` + R(`{sym:${c.sym}}`) + `, that's ` + R(`{rn:${who.rn}}`) + `, a secondary chord, but not the one asked for.`;
      else if (who.kind === "dia") cap = `<b>${name}</b> = ` + R(`{sym:${c.sym}}`) + `, still diatonic (` + R(`{rn:${lab}}`) + `).`;
      else if (T.q === "7" && c.q === "M7" && T.D.q === "M7") cap = `<b>${name}</b> = ` + R(`{sym:${c.sym}}`) + `: a major 7th chord. A dominant 7th needs a <b>minor</b> 7th above the root.`;
      else cap = `<b>${name}</b> = ` + R(`{sym:${c.sym}}`) + ` (${H.QNAME[c.q] || "chromatic"}), but it isn't a secondary dominant or leading-tone chord in ${H.esc(k.label)}. Try another note.`;
      if (!win && T.q === "7" && c.real && c.q === "M" ) cap += "";
      $('[data-alt="cap"]').innerHTML = cap;
      const ns = tones();
      $(".alt-notes").innerHTML = ns.map((n, i) => `<div class="alt-note${off[i] ? " moved" : ""}"><span class="alt-mem">${MEM[i]}</span><button class="lk" data-dn="${i}" aria-label="Lower the ${MEM[i]}, ${H.esc(H.nmSpoken(n))}"${off[i] < 0 || done ? " disabled" : ""}>♭</button><b class="alt-nm">${H.esc(H.nm(n))}</b><button class="lk" data-upn="${i}" aria-label="Raise the ${MEM[i]}, ${H.esc(H.nmSpoken(n))}"${off[i] > 0 || done ? " disabled" : ""}>♯</button></div>`).join("");
      box.querySelectorAll("[data-upn]").forEach(b => b.onclick = () => { off[+b.dataset.upn]++; draw(true); });
      box.querySelectorAll("[data-dn]").forEach(b => b.onclick = () => { off[+b.dataset.dn]--; draw(true); });
      $('[data-alt="next"]').hidden = !done;
      $('[data-alt="show"]').hidden = done;
      if (andPlay) tools.play(H.playOf(spec));
    };
    const load = () => { off = tasks.length ? tasks[ti].D.tones.map(() => 0) : []; done = false; $(".alt-prompt").innerHTML = tasks.length ? prompt() : "No prompts in this key."; if (tasks.length) draw(false); };
    $('[data-alt="play"]').onclick = () => spec && tools.play(H.playOf(spec));
    $('[data-alt="reset"]').onclick = () => { off = off.map(() => 0); done = false; draw(true); };
    $('[data-alt="next"]').onclick = () => { ti = (ti + 1) % tasks.length; load(); };
    $('[data-alt="show"]').onclick = () => { const T = tasks[ti]; off = T.S.c.tones.map((t, i) => ((H.midi(t) - H.midi(T.D.tones[i])) + 18) % 12 - 6); draw(true); };
    $('[data-alt="hint"]').onclick = () => { const T = tasks[ti], lt = H.nm(H.up(H.deg(k, T.d), -1, -1));
      $('[data-alt="cap"]').innerHTML = `Hint: ` + R(`{rn:${T.S.target}}`) + ` has its root on ${H.nm(H.deg(k, T.d))}, so the secondary leading tone is a half step below it: <b>${lt}</b>. ` +
        (T.fn === "dom" ? `In a secondary dominant that note is the <b>3rd</b>` + (T.q === "7" ? `, the 5th is a perfect 5th above the root, and the 7th is a <b>minor</b> 7th above the root (${H.nm(T.S.c.tones[3])}).` : `, and the 5th is a perfect 5th above the root.`)
                        : `In a secondary leading-tone chord that note is the <b>root</b>.`) + ` Which notes of ` + R(`{sym:${T.D.sym}}`) + ` have to change?`; };
    load();
  }
  // ---------- progression toy (Dec 19 2026): turn diatonic chords of a whole progression into secondary dominants, Rhodes sound ----------
  const PROGS = { major: [[1, 6, 2, 5, 1], [1, 3, 6, 2, 5, 1], [1, 1, 4, 2, 5, 1]], minor: [[1, 1, 4, 2, 5, 1], [1, 3, 6, 4, 5, 1], [1, 6, 2, 5, 1]] };
  const Q7 = { "0,4,7": "M", "0,3,7": "m", "0,3,6": "d", "0,4,8": "A", "0,4,7,10": "7", "0,4,7,11": "M7", "0,3,7,10": "m7", "0,3,6,10": "h7", "0,3,6,9": "o7" };
  let RH = null;   // { ctx, ready } for the Rhodes samples (assets/samplers.js, loaded on first use)
  function rhodes() {
    if (RH) return RH.p;
    const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return Promise.reject();
    RH = { ctx: new Ctx({ latencyHint: "interactive" }) };
    const script = () => window.SAMP ? Promise.resolve() : new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "assets/samplers.js"; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
    RH.p = script().then(() => window.SAMP.load(RH.ctx, "rhodes")).then(() => RH.ctx);
    return RH.p;
  }
  function rhodesPlay(chords, gap) {   // chords: arrays of MIDI numbers
    return rhodes().then(C => {
      if (C.state !== "running") C.resume();
      const out = C.createGain(); out.gain.value = .9; out.connect(C.destination);
      const t0 = C.currentTime + .06;
      chords.forEach((ch, i) => ch.forEach((m, j) => window.SAMP.note(C, "rhodes", m, t0 + i * gap + j * .012, j ? .55 : .62, out, gap * (i === chords.length - 1 ? 1.8 : .96))));
    });
  }
  function progToy(box, H, k, tools) {
    if (!box) return;
    const $ = s => box.querySelector(s), R = t => H.rich(t), list = PROGS[k.mode];
    let pi = 0, prog, off, sev, spec = null;
    const base = d => H.diat(k, d).tones.concat([H.deg(k, d + 6)]);   // root, 3rd, 5th + the diatonic 7th (used only when "+7th" is on)
    const load = () => { prog = list[pi]; off = prog.map(() => [0, 0, 0, 0]); sev = prog.map(() => false); draw(); };
    const tonesOf = i => base(prog[i]).map((n, j) => H.up(n, 0, off[i][j])).slice(0, sev[i] ? 4 : 3);
    function name(i) {
      const t = tonesOf(i), d = prog[i], iv = t.map(n => H.mod(H.pc(n) - H.pc(t[0]), 12)).join(","), q = Q7[iv] || null;
      const moved = off[i].some((x, j) => x && (j < 3 || sev[i]));
      const c = { tones: t.map(n => H.N(n.l, n.a, 4)), q: q || "M", bass: 0 };
      c.sym = q ? H.symOf(c) : t.map(H.nm).join("–");
      const nd = prog[i + 1], last = i === prog.length - 1;
      if (q && (q === "M" || q === "7") && !last && H.mod(H.pc(t[0]) - H.pc(H.deg(k, nd)), 12) === 7 && (moved || sev[i])) {
        const tgt = H.rnOf(k, nd), rn = nd === 1 ? (q === "7" ? "V7" : "V") : (q === "7" ? "V7/" : "V/") + tgt;
        const isDia = !c.tones.some(n => !H.inKey(k, n));
        return { c, rn, kind: isDia && nd === 1 ? "dia" : "sec", tgt, nd };
      }
      if (q && !c.tones.some(n => !H.inKey(k, n))) return { c, rn: H.rnOf(k, d).replace(/°$/, sev[i] ? (q === "h7" ? "ø" : "°") : "°") + (sev[i] ? "7" : ""), kind: "dia" };
      return { c, rn: "?", kind: q ? "chrom" : "none" };
    }
    function draw(playIdx) {
      const names = prog.map((_, i) => name(i));
      spec = H.grand({ key: k, chords: names.map(x => x.c), labels: names.map(x => x.rn), syms: names.map(x => x.kind !== "none" ? x.c.sym : ""), hl: names.map((x, i) => x.kind === "sec" ? i : -1).filter(i => i >= 0) });
      tools.drawStaff($('[data-pt="fig"]'), spec);
      const nSec = names.filter(x => x.kind === "sec").length;
      $('[data-pt="sum"]').innerHTML = nSec ? `<b>${nSec}</b> secondary dominant${nSec > 1 ? "s" : ""} so far. Play the progression to hear each one pull toward the chord after it.` : `All diatonic so far. Raise or lower a note (or add a 7th) to aim a chord at the one after it.`;
      $(".pt-cards").innerHTML = names.map((x, i) => {
        const t = tonesOf(i), last = i === prog.length - 1;
        const notes = t.map((n, j) => `<div class="alt-note${off[i][j] ? " moved" : ""}"><span class="alt-mem">${["root", "3rd", "5th", "7th"][j]}</span><button class="lk" data-c="${i}" data-j="${j}" data-d="-1" aria-label="Lower the ${["root", "3rd", "5th", "7th"][j]} of chord ${i + 1}, ${H.esc(H.nmSpoken(n))}"${off[i][j] < 0 || last ? " disabled" : ""}><span aria-hidden="true">♭</span></button><b class="alt-nm">${H.esc(H.nm(n))}</b><button class="lk" data-c="${i}" data-j="${j}" data-d="1" aria-label="Raise the ${["root", "3rd", "5th", "7th"][j]} of chord ${i + 1}, ${H.esc(H.nmSpoken(n))}"${off[i][j] > 0 || last ? " disabled" : ""}><span aria-hidden="true">♯</span></button></div>`).join("");
        const msg = x.kind === "sec" ? `${R(`{rn:${x.rn}}`)}: its 3rd, ${H.esc(H.nm(t[1]))}, leads up to ${H.esc(H.nm(H.deg(k, x.nd)))}, the root of ${R(`{rn:${x.tgt}}`)}.`
          : x.kind === "chrom" ? `${R(`{sym:${x.c.sym}}`)} is chromatic here, but it isn't the dominant of the next chord.`
          : x.kind === "none" ? `These notes don't stack into a triad or seventh chord.`
          : `Diatonic ${R(`{rn:${x.rn}}`)}${last ? ", where the phrase ends." : "."}`;
        return `<div class="pt-card${x.kind === "sec" ? " sec" : ""}" role="group" aria-label="Chord ${i + 1}"><div class="pt-head"><span class="pt-n">${i + 1}</span> ${x.kind !== "none" ? R(`{sym:${x.c.sym}}`) : ""}</div>
          <div class="alt-notes">${notes}</div>
          ${last ? "" : `<button class="lk pt-7" data-s7="${i}" aria-pressed="${sev[i]}">${sev[i] ? "− 7th" : "+ 7th"}</button>`}
          <button class="lk" data-pl="${i}">Play ${last ? "" : "with the next chord"}</button>
          <p class="pt-msg" aria-live="polite">${msg}</p></div>`;
      }).join("");
      box.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const i = +b.dataset.c; off[i][+b.dataset.j] += +b.dataset.d; draw(i); });
      box.querySelectorAll("[data-s7]").forEach(b => b.onclick = () => { const i = +b.dataset.s7; sev[i] = !sev[i]; if (!sev[i]) off[i][3] = 0; draw(i); });
      box.querySelectorAll("[data-pl]").forEach(b => b.onclick = () => play(+b.dataset.pl));
      if (playIdx != null) play(playIdx);
    }
    const midis = () => { const P = H.playOf(spec); return (P.chords || []).map(ch => ch.slice().sort((a, b) => a - b)); };
    const fail = () => { if (spec) tools.play(H.playOf(spec)); };
    function play(i) { const all = midis(); rhodesPlay(i == null ? all : all.slice(i, i + 2), i == null ? 1.1 : .95).catch(fail); }
    $('[data-pt="play"]').onclick = () => play(null);
    $('[data-pt="reset"]').onclick = () => load();
    $('[data-pt="next"]').onclick = () => { pi = (pi + 1) % list.length; load(); };
    load();
  }
  // ---------- lesson ----------
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { part: "Reading secondary chords", title: "What makes a chord “secondary”?", kick: "Tonicization", keyed: "major", nokeys: true, render: (H, k, U) => `${BIG("chord", `A <b>secondary</b> chord is a chromatic chord that briefly treats some chord other than the tonic as if it were a tonic.`)}<p>That is called <b>tonicization</b>. It doesn't change the key: only a cadence can confirm a new key.</p>
      <p>The three common kinds are <b>secondary dominants</b> ({rn:V/x}, {rn:V7/x}), <b>secondary leading-tone chords</b> ({rn:vii°7/x}) and <b>secondary pre-dominants</b> ({rn:ii/x} or {rn:ii7/x} for a major target, {rn:iiø7/x} for a minor target). The “x” is the <b>target</b>: the chord being tonicized.</p>
      <p>Hear it in a circle progression with 5̂–5̂–5̂–4̂–4̂–3̂ on top. Each switch turns a diatonic minor 7th chord into the dom7 that leads to the next chord: its 3rd goes up a half step and becomes a secondary leading tone. When that note is in the melody, you'll hear 5̂ or 4̂ raised.</p>
      <div class="sw-tog" role="group" aria-label="Swap in secondary dominants">${SWAP.map((w, i) => `<button class="lk" data-swap="${i}" aria-pressed="${!!SWON[i]}">${U.rn(w[1])} → ${U.rn(w[2])}</button>`).join("")}</div>
      <figure class="lfig"><div class="staff wide" id="swFig"></div><figcaption id="swCap"></figcaption><button class="play" id="swPlay"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 4v16l13-8z" fill="currentColor"/></svg>Play</button></figure>`.replace(/\{rn:([^}]+)\}/g, (_, t) => U.rn(t))
      + `<div class="callout"><b>The short version</b>Major or 7 (dom7) where the key would give a different chord → secondary dominant. °7 (dim7) → secondary leading-tone chord. Minor or m7 where the key would give a different chord → secondary pre-dominant of a <i>major</i> chord; ø7 (half-dim7) → secondary pre-dominant of a <i>minor</i> chord.</div>`,
      after: (root, H, k, tools) => {
        // I – iii7 – vi7 – ii7 – V7 – I, with each minor 7th swappable for the secondary dominant of the chord after it
        let spec = null;
        const draw = () => {
          const ch = [H.diat(k, 1)], lb = ["I"], chromatic = [];
          SWAP.forEach(([d, rn], i) => { if (SWON[i]) { const s = sec(H, k, "dom", DEG_AFTER[d], 0, "7"); ch.push(s.c); lb.push(s.rn); chromatic.push(`{sym:${s.c.sym}} = ${H.nm(s.c.tones[1])} leads up to ${H.nm(H.deg(k, DEG_AFTER[d]))}`); } else { ch.push(H.diat(k, d, true)); lb.push(rn); } });
          ch.push(H.diat(k, 5, true), H.diat(k, 1)); lb.push("V7", "I");
          // hand voicing: the melody is 5̂–5̂–5̂–4̂–4̂–3̂ (raised to ♯5̂ or ♯4̂ when a secondary dominant needs it), two inner notes just below it, the root in the bass
          const top = [5, 5, 5, 4, 4, 3]; let prevS = null;
          ch.forEach((c, i) => {
            const L = H.deg(k, top[i]).l, st = c.tones.find(t => t.l === L), rest = c.tones.filter(t => t !== st);
            const inner = (rest.length > 2 ? rest.filter(t => t !== c.tones[0]) : rest).slice(0, 2);
            const at = (t, lo, hi) => { for (let o = 1; o < 7; o++) { const n = H.N(t.l, t.a, o), m = H.midi(n); if (m >= lo && m <= hi) return n; } return H.N(t.l, t.a, 4); };
            const sop = prevS == null ? at(st, 65, 76) : at(st, H.midi(prevS) - 6, H.midi(prevS) + 5); prevS = sop;
            const upper = inner.map(t => at(t, H.midi(sop) - 12, H.midi(sop) - 1)).concat(sop).sort((x, y) => H.midi(x) - H.midi(y));
            c.v = { bass: at(c.tones[0], 41, 52), upper };
          });
          spec = H.grand({ key: k, chords: ch, labels: lb, syms: ch.map(c => c.sym), hl: SWAP.map((_, i) => SWON[i] ? i + 1 : -1).filter(x => x > 0) });
          tools.drawStaff(root.querySelector("#swFig"), spec);
          root.querySelector("#swCap").innerHTML = H.rich(`In ${k.label}: ${lb.map(l => "{rn:" + l + "}").join(" – ")}. ` + (chromatic.length ? `Highlighted: ${chromatic.join("; ")}.` : "All six chords are diatonic. Switch one on to hear a secondary dominant."));
        };
        root.querySelectorAll("[data-swap]").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.swap; SWON[i] = !SWON[i]; b.setAttribute("aria-pressed", SWON[i]); draw(); tools.play(H.playOf(spec)); }));
        root.querySelector("#swPlay").addEventListener("click", () => tools.play(H.playOf(spec)));
        draw();
      } },
    { part: "Reading secondary chords", title: "Step 1: Name the chord", kick: "Stack it in thirds", keyed: "both", nokeys: true, render: (H, k, U) => {
      const ex = [sec(H, k, "dom", k.mode === "major" ? 6 : 4, 2, "7"), sec(H, k, "lt", 5, 1, "o7"), sec(H, k, "pd", k.mode === "major" ? 2 : 4, 0, "h7")].filter(s => s.c.tones.every(n => Math.abs(n.a) < 2));
      const row = s => { const c = s.c, bass = c.tones[c.bass], rest = H.shuffle(c.tones.filter((_, i) => i !== c.bass)); return `<tr><td>${[bass, ...rest].map(H.nm).map(H.accHTML).join(", ")}</td><td>${H.accHTML(c.tones.map(H.nm).join("–"))}</td><td>${H.accHTML(H.nm(c.tones[0]))}</td><td>${H.QNAME[c.q]}</td><td>${U.sym(c.sym)}</td></tr>`; };
      return `<p>Before you can tell what a chord <i>does</i>, you need to know what it <i>is</i>. Gather every note sounding (in all staves), then:</p>
      <ol><li><b>Stack the notes in thirds.</b> Rearrange the letters so each is a third above the last. The bottom note of the stack is the <b>root</b>.</li>
      <li><b>Identify the quality</b> from the intervals above the root: major, minor, diminished, dominant 7th, fully diminished 7th, half-diminished 7th…</li>
      <li><b>Check the bass.</b> If the lowest note isn't the root, add a slash and the bass note: the chord is inverted.</li></ol>
      <div class="ltable-wrap"><table class="ltable"><caption class="sr">Naming three chords in ${H.esc(k.label)}</caption><thead><tr><th scope="col">Notes (bass first)</th><th scope="col">In thirds</th><th scope="col">Root</th><th scope="col">Quality</th><th scope="col">Name</th></tr></thead><tbody>${ex.map(row).join("")}</tbody></table></div>
      <p class="note">Tip: if you're not sure how to stack the notes, try each note as the root until the others fall into thirds above it.</p>`;
    } },
    { part: "Reading secondary chords", title: "Step 2: Read the quality", kick: "Quality → function", keyed: "both", nokeys: true, render: (H, k, U) => {
      const v2 = sec(H, k, k.mode === "major" ? "dom" : "dom", k.mode === "major" ? 5 : 4, 0, k.mode === "major" ? "M" : "M");
      const d0 = diatOn(H, k, v2.c.tones[0]), dia = H.diat(k, d0);
      const g = H.grand({ key: k, chords: [dia, v2.c], labels: [H.rnOf(k, d0), v2.rn], syms: [dia.sym, v2.c.sym] });
      return `<p>Compare the chord with the chord the key would normally give you on that root. If the quality doesn't match the key, the chord is chromatic, and its quality points to its function:</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">If the chord is…</th><th scope="col">Function</th><th scope="col">Label</th></tr></thead><tbody>
      <tr><td>a <b>major</b> triad where the key has a different quality, or any <b>dominant 7th</b></td><td>Secondary dominant</td><td>${U.rn("V/x")} or ${U.rn("V7/x")}</td></tr>
      <tr><td>a <b>fully diminished 7th</b> (°7)</td><td>Secondary leading-tone chord</td><td>${U.rn("vii°7/x")}</td></tr>
      <tr><td>a <b>minor</b> triad or <b>m7</b> chord where the key has a different quality (the target is major)</td><td>Secondary pre-dominant</td><td>${U.rn("ii/x")} or ${U.rn("ii7/x")}</td></tr><tr><td>a <b>half-diminished 7th</b> (ø7) (the target is minor)</td><td>Secondary pre-dominant</td><td>${U.rn("iiø7/x")}</td></tr></tbody></table></div>`
      + U.fig(g, `Same root, different quality: in ${k.label}, ${dia.sym} is diatonic (${H.rnOf(k, d0)}); ${v2.c.sym} is chromatic, a major chord where the key has a ${H.QNAME[dia.q]} one.`)
      + `<p><b>Why “any dominant 7th”?</b> A dom7 is so strongly tied to dominant function that it signals a secondary dominant even on a root that is already major: in a major key the I chord with a minor 7th added is ${U.rn("V7/IV")}. The only dom7 that is <i>not</i> secondary is the key's own ${U.rn("V7")}.</p>`
      + H.check(`In ${k.label}, a fully diminished seventh chord appears. What is it most likely to be?`, "a secondary leading-tone chord", ["a secondary dominant", "a secondary pre-dominant", "a borrowed tonic"], "°7 quality → vii°7/x.");
    } },
    { part: "Reading secondary chords", title: "Step 3: Find the target", kick: "Write the label", keyed: "both", nokeys: true, render: (H, k, U) => {
      const t = k.mode === "major" ? 4 : 6, TR = TGT_RN[k.mode][t - 1], ss = [sec(H, k, "dom", t, 0, "7"), sec(H, k, "lt", t, 0, "o7"), sec(H, k, "pd", t, 0, "m7")];
      const v7 = domOf(H, k, t), V = diatChord(H, k, t);
      const figs = ss.map(s => { const I0 = H.diat(k, 1), T0 = TGT_RN[k.mode][0], V7c = H.diat(k, 5, true), ch = (s.fn === "dom" ? [I0, s.c, V] : [I0, s.c, v7.c, V]).concat([V7c, I0]), lb = (s.fn === "dom" ? [T0, s.rn, TR] : [T0, s.rn, v7.rn, TR]).concat(["V7", T0]); return U.fig(H.grand({ key: k, chords: ch, labels: lb, syms: ch.map(c => c.sym), hl: 1 }), `${s.c.sym} → ${H.nm(s.T)}: ${FNSHORT[s.fn]}${s.fn === "dom" ? "" : `, followed by the secondary dominant of the same target (${v7.c.sym})`}`, { small: true }); }).join("");
      return `<p>Every secondary chord points to a <b>target</b> chord (the “x” in V/x). Each function has its own distance from its root to the target's root:</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Function</th><th scope="col">Target's root is…</th><th scope="col">In ${H.esc(k.label)} (target ${H.esc(H.nm(H.deg(k, t)))}, ${TR})</th></tr></thead><tbody>
      <tr><td>Secondary dominant</td><td>a P4 <b>above</b> (P5 below) the chord root</td><td>${U.sym(ss[0].c.sym)} → ${U.rn(ss[0].rn)}</td></tr>
      <tr><td>Secondary leading-tone</td><td>a m2 <b>above</b> the chord root</td><td>${U.sym(ss[1].c.sym)} → ${U.rn(ss[1].rn)}</td></tr>
      <tr><td>Secondary pre-dominant</td><td>a M2 <b>below</b> the chord root</td><td>${U.sym(ss[2].c.sym)} → ${U.rn(ss[2].rn)}</td></tr></tbody></table></div>
      <p class="note">The target here is major, so the pre-dominant is minor (ii or ii⁷). When the target is a minor chord, it is half-diminished: iiø⁷/x.</p>
      <div class="lfigs">${figs}</div>`;
    } },
    { part: "Reading secondary chords", title: "Inversions: the figures", kick: "Slash chords", keyed: "both", nokeys: true, render: (H, k, U) => {
      const d = k.mode === "major" ? 5 : 4, inv = [0, 1, 2, 3].map(i => sec(H, k, "dom", d, i, "7"));
      const g = H.grand({ key: k, chords: inv.map(s => s.c), labels: inv.map(s => s.rn), syms: inv.map(s => s.c.sym) });
      return `<p>If the chord is inverted (it has a slash bass), add the inversion figure to the Roman numeral, before the slash:</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Bass note</th><th scope="col">Triad</th><th scope="col">Seventh chord</th></tr></thead><tbody>
      <tr><td>Root</td><td>(none)</td><td>7</td></tr><tr><td>3rd</td><td>6</td><td>6/5</td></tr><tr><td>5th</td><td>6/4</td><td>4/3</td></tr><tr><td>7th</td><td>—</td><td>4/2</td></tr></tbody></table></div>`
      + U.fig(g, `${inv[0].rn.split("/")[0]} of ${inv[0].target} in all four positions.`)
      + H.check(`In ${k.label}, which label fits {sym:${inv[2].c.sym}}?`, inv[2].rn, [inv[1].rn, inv[3].rn, inv[0].rn], `The 5th (${H.nm(inv[2].c.tones[2])}) is in the bass: 4/3.`, "rn");
    } },
    { part: "Reading secondary chords", title: "Examples", kick: "Hear them resolve", keyed: "both", nokeys: true, render: (H, k, U) => {
      // Each example starts on the tonic (so the key is heard and seen), tonicizes the target, then returns home with V–I.
      const I = H.diat(k, 1), V7 = H.diat(k, 5, true), T0 = TGT_RN[k.mode][0];
      const fam = (fn, list) => list.map(([d, inv, q]) => { const s = sec(H, k, fn, d, inv, q); if (!okSpell(s.c) || !H.isChromatic(k, s.c)) return ""; const tg = diatChord(H, k, d), v = domOf(H, k, d);
        const ch = [I, s.c], lb = [T0, s.rn]; if (fn !== "dom") { ch.push(v.c); lb.push(v.rn); } ch.push(tg); lb.push(s.target);
        if (d === 5) { ch[ch.length - 1] = V7; lb[lb.length - 1] = "V7"; } else { ch.push(V7); lb.push("V7"); } ch.push(I); lb.push(T0);
        return U.fig(H.grand({ key: k, chords: ch, labels: lb, syms: ch.map(c => c.sym), hl: 1 }), `${k.label}. The highlighted chord: ${s.c.sym} = ${s.c.tones.map(H.nm).join("–")}.`); }).join("");
      const M = k.mode === "major";
      return `<p>Each example is in a simple keyboard texture (three notes in the right hand, one in the left) and is heard in its key: it starts on the tonic, tonicizes the target, and comes home with an authentic cadence (V⁷–I). Play each one and listen for the chromatic note leading into the target, and for the return to the home key. Secondary leading-tone chords and secondary pre-dominants are shown as they usually appear: followed by the secondary dominant of the same target, then the target itself.</p>
      <h3>Secondary dominants</h3><div class="lfigs one">${fam("dom", M ? [[5, 0, "7"], [6, 2, "7"], [2, 0, "M"]] : [[4, 0, "7"], [6, 1, "7"], [5, 3, "7"]])}</div>
      <h3>Secondary leading-tone chords</h3><div class="lfigs one">${fam("lt", M ? [[5, 1, "o7"], [2, 0, "o7"], [6, 0, "o7"]] : [[5, 1, "o7"], [4, 0, "o7"], [6, 0, "o7"]])}</div>
      <h3>Secondary pre-dominants</h3><div class="lfigs one">${fam("pd", M ? [[4, 0, "m7"], [2, 1, "h7"], [3, 0, "h7"]] : [[6, 0, "m"], [4, 0, "h7"], [6, 1, "m7"]])}</div>`;
    } },
    { part: "Reading secondary chords", title: "Spelling counts", kick: "Lower neighbor", keyed: "both", render: (H, k, U) => {
      const d = 5, T = H.deg(k, d), lt = H.down(T, 1, 1), sd = sec(H, k, "dom", d, 0, "7"), sl = sec(H, k, "lt", d, 0, "o7"), sp = sec(H, k, "pd", k.mode === "major" ? 4 : 6, 0, "m");   // ii/x needs a major target (V would give a diatonic chord)
      const e = enh(H, lt);
      return `<p>Secondary dominants and secondary leading-tone chords both contain a <b>secondary leading tone</b>, a half step <i>below</i> the target's root. It is always spelled as the target's lower neighbor.</p>
      <ol><li>Find the target's root. For ${U.rn("V")} in ${H.esc(k.label)}: <b>${H.accHTML(H.nm(T))}</b>.</li>
      <li>Find the note a half step below it, spelled with the letter below: <b>${H.accHTML(H.nm(lt))}</b>${e && Math.abs(e.a) < 2 ? ` (not ${H.accHTML(H.nm(e))})` : ""}.</li>
      <li>Build the chord. As the <b>3rd</b> of a dom7: ${U.sym(sd.c.sym)} = ${U.rn(sd.rn)}. As the <b>root</b> of a dim7: ${U.sym(sl.c.sym)} = ${U.rn(sl.rn)}.</li></ol>
      <p>For a <b>secondary pre-dominant</b>, start a whole step <i>above</i> the target's root: ${U.sym(sp.c.sym)} = ${U.rn(sp.rn)} (minor for a major target; ø7 for a minor target).</p>
      <div class="callout"><b>Why not respell?</b>Each note shows where it is going. The raised note leads <i>up</i> to the target's root and a lowered 7th leads <i>down</i>. An enharmonic respelling hides that.</div>`
      + H.check(`Which chord is ${"{rn:vii°7/V}"} in ${k.label}?`, sl.c.sym, [e && Math.abs(e.a) < 2 ? H.nm(e) + "°7" : sd.c.sym, sd.c.sym, H.chord(T, "o7").sym].filter((x, i, a) => x !== sl.c.sym && a.indexOf(x) === i), "Its root is the secondary leading tone, spelled as the lower neighbor.", "sym");
    } },
    { part: "Reading secondary chords", title: "Quick check", kick: "Before the drills", keyed: "both", nokeys: true, render: (H, k) => {
      const qs = [];
      const s1 = randomSec(H, k, "dom"), s2 = randomSec(H, k, "lt"), s3 = randomSec(H, k, "pd");
      qs.push(H.check(`In ${k.label}, what is {sym:${s1.c.sym}}?`, s1.rn, wrongLabels(H, k, s1), why(H, k, s1), "rn"));
      qs.push(H.check(`In ${k.label}, what is {sym:${s2.c.sym}}?`, s2.rn, wrongLabels(H, k, s2), why(H, k, s2), "rn"));
      qs.push(H.check(`What kind of chord is {sym:${s3.c.sym}} in ${k.label}?`, FN.pd, [FN.dom, FN.lt, FN.dia], why(H, k, s3)));
      return `<p>Three questions in ${H.esc(k.label)}.</p>${qs.join("")}`;
    } },
    // ---------- one part per kind of secondary chord, with examples from Dr. Silverman's course (assets/img|audio/secondary) ----------
    { part: "Secondary dominants", title: "The dominant of another chord", kick: "V/x and V⁷/x", render: () => `${BIG("chord", `A <b>secondary dominant</b> is the V or V⁷ of a diatonic chord other than the tonic.`)}<p>It's always major or dom7 in quality, and it usually comes from a diatonic minor or diminished chord whose 3rd has been raised: ii, iii or vi in a major key, ii° or iv in a minor key.</p>`
      + SX("secondary-doms.png", 1936, 536, "Two progressions in C major. 1: Dm (ii), D (V of V), G (V). 2: Dm (ii), D7 (V7 of V), G (V). The F of D minor becomes F-sharp.", "In C major, ii becomes V/V (1) or V⁷/V (2) when F rises to F♯.")
      + `<p>Label it V/x or V⁷/x, where x is the Roman numeral of the chord being tonicized. In C major, A7 isn't in the key, but it is V⁷ of D minor (ii): A7 → Dm is {rn:V7/ii} → {rn:ii}.</p>`
      + SX("secondary-doms-2.png", 1640, 546, "A7 to D in D major, labeled V7 to I. The same A7 and D in G major, followed by G, labeled V7 of V, V7, I.", "The same A7 → D: V⁷ → I in D major, but {rn:V7/V} → V⁷ in G major.")
      + `<div class="callout"><b>Two different slashes</b>In a chord symbol, the slash adds a bass note: {sym:C/E} is a C chord in first inversion. In a Roman numeral, it names the target: {rn:V65/IV} in C major is a C7 chord in first inversion, aimed at F.</div>`
      + SX("dom7-resolution.png", 1285, 466, "B7 resolving to E in A major, labeled V7 of V to V. The root B rises a perfect 4th to E; the third, D-sharp, rises a half step to E.", "{rn:V7/V} → V in A major: the root rises a 4th and the 3rd (the secondary leading tone, D♯) rises a half step.", 640) },
    { part: "Secondary dominants", title: "Which chords can be tonicized?", kick: "Diatonic chords, intensified", render: () => `<p>Here is a secondary dominant for each diatonic chord. Minor chords such as Dm, Em and Am get a raised 3rd; that's the chromatic note.</p>`
      + SX("secondary-doms-of-diatonic.png", 2896, 1119, "Two rows of chord pairs. In major (C major): G7 to C, A7 to Dm, B7 to Em, C7 to F, D7 to G, E7 to Am, and B diminished with no secondary dominant. In minor (A minor): E7 to Am, B diminished with none, G7 to C, A7 to Dm, B7 to Em, C7 to F, D7 to G. Circled numbers mark the special cases.", "Secondary dominants of the diatonic chords in C major and A minor. Boxed chords are secondary dominants; circled numbers mark the special cases below.")
      + `<ul class="ex-notes"><li><b>1a.</b> No accidental needed. V⁷ is a primary (diatonic) chord, of course. In minor, {rn:V7/III} (G7 → C in A minor) can still count as a secondary dominant even though it isn't chromatic.</li>
      <li><b>1b.</b> Raising the leading tone in minor isn't chromatic the way other alterations are, so E7 in A minor is just V⁷.</li>
      <li><b>2.</b> Most secondary dominants need one raised note (the 3rd). These need two to make the dom7 quality: B7 in C major has D♯ and F♯.</li>
      <li><b>3.</b> {rn:V7/IV} in major and {rn:V7/VI} in minor are built on a diatonic major triad. There's no V/IV in major (it's just I) or V/VI in minor (it's just III), but adding a minor 7th makes a secondary dominant.</li>
      <li><b>4.</b> Diminished chords (vii° in major, ii° in minor) aren't tonicized: a diminished chord can't sound like a temporary tonic.</li></ul>` },
    { part: "Secondary dominants", title: "Three ways to resolve", kick: "Expected, sort of, or not", render: () => `<p>A secondary dominant can go:</p>
      <ol><li>to the <b>expected chord</b>, whose root is a 4th above, the way V⁷ goes to I. {rn:V7/vi} goes to vi.</li>
      <li>to an <b>expected tone</b> harmonized some other way. In C major, D7 ({rn:V7/V}) can move to an E♭ chord: the F♯ still rises to G, but G isn't the root.</li>
      <li>somewhere <b>unexpected</b>, which is common in pop and jazz.</li></ol>
      <p>Otis Redding uses the second kind twice in four bars.</p>`
      + SX("dock-of-the-bay.png", 2912, 677, "Melody in G major with chords G, B, C, A, G, labeled I, V of vi, IV, V of V, I. A second staff shows the chord pitches: the D-sharp of the B chord moves to E, and the C-sharp of the A chord moves to D.", "Otis Redding and Steve Cropper, “(Sittin' On) The Dock of the Bay” (lyrics removed). B (V/vi) goes to C, not Em: its D♯ rises to E, the 3rd of C. A (V/V) goes to G, not D: its C♯ rises to D, the 5th of G.", ["dock-of-the-bay", "Dock of the Bay, excerpt"]) },
    { part: "Secondary leading-tone chords", title: "The leading-tone chord of another chord", kick: "vii°/x and vii°⁷/x", render: () => `${BIG("chord", `A <b>secondary leading-tone chord</b> is the vii° or vii°⁷ of a diatonic chord other than the tonic.`)}<p>It's diminished or fully diminished (almost never half-diminished). Raise a note to a half step below the target's root, spelled as its lower neighbor (F♯ to G, not G♭), and build the dim7 chord on it.</p>`
      + SX("secondary-lt-chords.png", 2032, 1051, "A chain in C major: C, C-sharp dim7, Dm, D-sharp dim7, C over E, E dim7, Dm over F, F-sharp dim7, C over G, G-sharp dim7, Am, B dim7, C, labeled I, vii°7 of ii, ii, vii°7 of iii, I6, vii°7 of IV, ii6, vii°7 of V, I 6 4, vii°7 of vi, vi, vii° 6 5, I.", "Secondary leading-tone chords in C major. Some go to the expected chord (C♯°7 → Dm); others go to an expected tone in a different chord (D♯°7 → C/E).", ["secondary-lt-chords", "Secondary leading-tone chords in C major"])
      + `<p>They have a lot in common with secondary dominants: the raised note does the same job. For each target, the root, 3rd and 5th of vii°⁷/x are the 3rd, 5th and 7th of V⁷/x.</p>`
      + SX("v7-vs-viio7.png", 2880, 450, "Three pairs in C major: G-sharp dim7 to Am beside E7 to Am; C-sharp dim7 to Dm beside A7 to Dm; E dim7 to F beside C7 to F. The shared notes are shown in red.", "vii°⁷/x beside V⁷/x for the same targets (vi, ii, IV). The shared notes are in red.")
      + SX("dim7-resolution.png", 1304, 419, "D-sharp dim7 resolving to E in A major, labeled vii7 of V to V. The root D-sharp rises a half step to E.", "{rn:vii°7/V} → V in A major: the root (the secondary leading tone) rises a half step.", 640) },
    { part: "Secondary leading-tone chords", title: "How they resolve", kick: "Collapsing inward", render: () => `${BIG("chord", `Like secondary dominants, these can go to the expected chord (root a minor 2nd above), to an expected tone in another chord, or somewhere unexpected.`)}<p>In C minor, F♯°7 ({rn:vii°7/V}) might go to an E♭ chord: F♯ still rises to G. Because a dim7 chord is built from stacked minor 3rds, its notes tend to close inward when they resolve.</p>`
      + SX("dim7-resolutions.png", 1870, 295, "Three dim7 resolutions with arrows: G-sharp dim7 to A minor (vii°7 to i), C-sharp dim7 to D minor (vii°7 of iv to iv), D-sharp dim7 to E major (vii°7 of V to V).", "vii°⁷ → i, {rn:vii°7/iv} → iv and {rn:vii°7/V} → V, in A minor.") },
    // ---------- Build them yourself: alteration toys (z-toys). A diatonic triad is shown; the student raises or lowers
    // its notes a half step until it becomes the asked-for secondary chord. dom = raise the 3rd (quality change),
    // lt = raise the root (new root a half step below the target's root), mix = either; the student decides which note. ----------
    { part: "Build them yourself", keyed: "both", title: "Build secondary chords", kick: "Toy · raise, lower, listen",
      render: (H, k, U) => `${BIG("chord", `Turn a diatonic chord into a secondary chord by changing its notes. Usually one note does it: raise the <b>3rd</b> of a minor triad and it becomes a secondary dominant; raise the <b>root</b> and it can become a secondary leading-tone chord. Seventh chords can take more: ${H.rich("{rn:V7/IV}")} <b>lowers</b> the 7th of ${H.rich("{rn:I7}")}, and ${H.rich("{rn:V7/iii}")} changes two notes of ${H.rich("{rn:viiø7}")}.`)}
        <p>Each prompt names the secondary chord to make and the diatonic chord to start from. Use the ♯ (raise) and ♭ (lower) buttons on its notes: the label under the staff tells you what you've made, and you hear each change. Pick a key above to try it everywhere.</p>
        <div class="alt-toy">
          <p class="alt-prompt" aria-live="polite"></p>
          <figure class="lfig"><div class="staff" data-alt="fig"></div><figcaption data-alt="cap" aria-live="polite"></figcaption></figure>
          <div class="alt-notes" role="group" aria-label="Raise or lower the chord's notes"></div>
          <div class="sw-tog"><button class="lk" data-alt="play">Play</button><button class="lk" data-alt="hint">Hint</button><button class="lk" data-alt="reset">Start over</button><button class="lk" data-alt="show">Show me</button><button class="lk" data-alt="next">Next prompt →</button></div>
        </div>`,
      after: (root, H, k, tools) => altToy(root.querySelector(".alt-toy"), H, k, tools) },
    { part: "Build them yourself", keyed: "both", title: "Secondary dominants in a progression", kick: "Toy · raise and lower, then listen",
      render: (H, k, U) => `${BIG("chord", `In a real progression, almost any diatonic chord can become the <b>dominant of the chord that follows it</b>: change its quality (usually by raising the 3rd) or add a minor 7th, and it pulls toward the next chord like V pulls toward I.`)}
        <p>Each card is one chord of the progression. Use ♯ and ♭ on its notes, or <b>+ 7th</b>, and watch the label: when a chord becomes major (or a dominant 7th) a perfect 5th above the next chord's root, it's a secondary dominant. Play the whole progression after each change and listen for the pull. The sound is an electric piano (Rhodes).</p>
        <div class="pt-toy">
          <figure class="lfig"><div class="staff" data-pt="fig"></div><figcaption data-pt="sum" aria-live="polite"></figcaption></figure>
          <div class="sw-tog"><button class="lk" data-pt="play">Play the progression</button><button class="lk" data-pt="reset">Start over</button><button class="lk" data-pt="next">Another progression →</button></div>
          <div class="pt-cards"></div>
        </div>
        <p class="small">Try: in a major key, raise the 3rd of vi, ii or iii; add a 7th to I and lower it. In minor, raise the 3rd of i before iv, or the 3rd and 5th of ii°.</p>`,
      after: (root, H, k, tools) => progToy(root.querySelector(".pt-toy"), H, k, tools) },
  ] };

  window.SECH = { SX, sec, TGT_RN, diatChord, domOf, okSpell };
  return {
    key: "silverapps-secondary-v1", lesson, make, reference,
    modes: [{ id: "func", kicker: "Function" }, { id: "label", kicker: "Label it" }, { id: "staff", kicker: "On the staff" }, { id: "spell", kicker: "Spell it" }],
    topics: [{ id: "maj", name: "Major keys", group: "keys" }, { id: "min", name: "Minor keys", group: "keys" },
      { id: "dom", name: "Secondary dominants", group: "fn" }, { id: "lt", name: "Leading-tone chords", group: "fn" }, { id: "pd", name: "Pre-dominants", group: "fn" }],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "What is tonicization?", "a": "briefly treating a chord other than the tonic as if it were the tonic", "w": ["changing to a new key with a cadence", "playing the tonic chord twice", "raising every note a half step"], "hint": "It doesn't change the key.", "why": "Tonicization is brief; only a cadence confirms a new key."}, {"s": 2, "q": "Stack B, D, E, G♯ in 3rds. What chord is it?", "a": "E7 with B in the bass (E7/B)", "w": ["B minor 7th", "G♯ diminished", "E minor"], "hint": "Try each note as the root until the others fall into 3rds above it.", "why": "E–G♯–B–D is a dominant 7th on E; B is the bass, so E7/B."}, {"s": 3, "q": "A fully diminished 7th chord turns up outside the key. What is it most likely?", "a": "a secondary leading-tone chord", "w": ["a secondary dominant", "a secondary pre-dominant", "the key's own V⁷"], "hint": "Check the quality → function table.", "why": "dim7 → secondary leading-tone chord (vii°7/x)."}, {"s": 3, "q": "In G major, the chord G7 appears. What is it?", "a": "{rn:V7/IV}", "w": ["{rn:I7}", "{rn:V7}", "{rn:V7/V}"], "hint": "Any dominant 7th other than the key's own V7 is a secondary dominant.", "why": "G7 is the dominant 7th of C, which is IV in G major."}, {"s": 4, "q": "For a secondary dominant, where is the target's root?", "a": "a perfect 4th above (5th below) it", "w": ["a minor 2nd above", "a major 2nd below", "a major 3rd above"], "hint": "Think of V going to I.", "why": "V's root is a 5th above I's, so the target sits a P4 above the secondary dominant's root."}, {"s": 4, "q": "In G major, A7 is…", "a": "{rn:V7/V}", "w": ["{rn:V7/ii}", "{rn:ii7}", "{rn:V7/vi}"], "hint": "A is a 5th above which chord root in G major?", "why": "A7 resolves to D, the V chord of G major: V7/V."}, {"s": 5, "q": "In G major, A7 with C♯ in the bass is labeled…", "a": "{rn:V65/V}", "w": ["{rn:V43/V}", "{rn:V42/V}", "{rn:V7/V}"], "hint": "C♯ is the chord's 3rd. Seventh chords: root 7, 3rd 6/5, 5th 4/3, 7th 4/2.", "why": "3rd in the bass is first inversion: V65/V."}, {"s": 7, "q": "In G major, which chord is {rn:vii°7/V}?", "a": "C♯°7", "w": ["D♭°7", "F♯°7", "A7"], "hint": "Find V's root, then the note a half step below it, spelled with the letter below.", "why": "V is D. A half step below, spelled as its lower neighbor: C♯. C♯–E–G–B♭."}, {"s": 7, "q": "Why spell the secondary leading tone as a lower neighbor (F♯, not G♭, below G)?", "a": "It shows the note rises by half step to the target's root", "w": ["Sharps are easier to read", "G♭ is not a real note", "It makes the chord minor"], "hint": "Each note's spelling shows where it's going.", "why": "F♯ rises to G; an enharmonic G♭ would hide that."}, {"s": 1, "q": "Does a secondary chord change the key?", "a": "no: only a cadence can confirm a new key", "w": ["yes, always", "only if it's a seventh chord", "only in minor"], "hint": "Tonicization is brief.", "why": "A secondary chord treats a chord as a temporary tonic without modulating."}, {"s": 1, "q": "In V/x, what is x?", "a": "the target: the chord being tonicized", "w": ["the bass note", "the key", "the inversion"], "hint": "V of what?", "why": "x is the chord the secondary chord points to."}, {"s": 2, "q": "Stack A, C, F♯, E♭ in 3rds. What chord is it?", "a": "F♯°7 (fully diminished seventh) over A", "w": ["Am6", "A7", "Cm7"], "hint": "Start from F♯.", "why": "F♯–A–C–E♭ is a fully diminished seventh on F♯; A in the bass makes it inverted."}, {"s": 2, "q": "After stacking a chord in 3rds, how do you show that it's inverted?", "a": "add a slash and the bass note", "w": ["circle it", "write it in lowercase", "add a ♯"], "hint": "Check the bass.", "why": "If the lowest note isn't the root, write a slash chord."}, {"s": 3, "q": "In C major, what does a D major chord (instead of D minor) suggest?", "a": "a secondary dominant", "w": ["a borrowed chord", "a secondary pre-dominant", "a Picardy third"], "hint": "Major where the key gives minor.", "why": "A major triad where the key has another quality points to a secondary dominant."}, {"s": 3, "q": "A half-diminished 7th outside the key usually signals…", "a": "a secondary pre-dominant with a minor target (iiø7/x)", "w": ["a secondary dominant", "a secondary leading-tone chord", "a Neapolitan"], "hint": "ø7 points to a minor target.", "why": "Half-diminished secondary chords are pre-dominants of minor chords."}, {"s": 4, "q": "For a secondary leading-tone chord, where is the target's root?", "a": "a minor 2nd above it", "w": ["a perfect 4th above", "a major 2nd below", "a perfect 5th below"], "hint": "Leading tone to tonic.", "why": "The chord's root is the target's leading tone, a half step below it."}, {"s": 4, "q": "In C major, Gm7 going to F is…", "a": "{rn:ii7/IV}", "w": ["{rn:V7/IV}", "{rn:vii°7/IV}", "{rn:iv7}"], "hint": "A major 2nd below the target's root.", "why": "Gm7 is the pre-dominant of F: ii7/IV."}, {"s": 5, "q": "In C major, which label fits D7/A?", "a": "{rn:V43/V}", "w": ["{rn:V65/V}", "{rn:V42/V}", "{rn:V7/V}"], "hint": "A is the 5th of D7.", "why": "Second-inversion seventh chords take 4/3."}, {"s": 5, "q": "Where does the inversion figure go in a secondary label?", "a": "after the numeral, before the slash", "w": ["after the slash", "before the numeral", "under the bass note only"], "hint": "V6/5/V.", "why": "Figures attach to the first numeral: V⁶₅/V."}, {"s": 6, "q": "A secondary leading-tone chord or pre-dominant usually leads next to…", "a": "V⁷ of that same target, and then the target", "w": ["the home tonic", "nothing: it ends the piece", "a chord a tritone away"], "hint": "A chain toward the target.", "why": "E7 → C7 → F, or Gm7 → C7 → F."}, {"s": 7, "q": "In C major, the leading tone of V (G) is spelled…", "a": "F♯, not G♭", "w": ["G♭, not F♯", "either way", "E♯"], "hint": "The target's lower neighbor.", "why": "The secondary leading tone uses the letter below the target's root."}, {"s": 7, "q": "How do you start spelling a secondary pre-dominant?", "a": "a whole step above the target's root", "w": ["a half step below the target's root", "a 5th above the target's root", "on the tonic"], "hint": "Gm = ii/IV.", "why": "Pre-dominants sit a step above the target's root."}, {"s": 9, "q": "In C major, which chord is V⁷/ii?", "a": "A7", "w": ["D7", "Am7", "G7"], "hint": "ii is D minor. What is the V⁷ of D?", "why": "The dominant of D is A; A7 (A–C♯–E–G) is V⁷/ii. The C♯ is the chromatic note."}, {"s": 10, "q": "Why is there no secondary dominant of vii° in a major key?", "a": "a diminished chord can't act as a temporary tonic", "w": ["its root is already chromatic", "it has no 5th", "it's always in first inversion"], "hint": "Could you end a phrase on it as if it were home?", "why": "Only major and minor chords are tonicized; diminished chords (vii° in major, ii° in minor) aren't."}, {"s": 11, "q": "In G major, V/vi (B) moves to C instead of Em. What still resolves as expected?", "a": "D♯ rises to E, the 3rd of C", "w": ["B falls to E", "nothing: it's a mistake", "F♯ rises to G"], "hint": "Follow the secondary leading tone.", "why": "V/vi's leading tone D♯ goes up to E; E just belongs to a C chord instead of Em."}, {"s": 12, "q": "Which quality does a secondary leading-tone chord almost always have?", "a": "diminished or fully diminished", "w": ["half-diminished", "major", "dominant 7th"], "hint": "Like vii° in the home key, often with a diminished 7th.", "why": "vii°/x or vii°⁷/x: the root is the raised note a half step below the target."}, {"s": 12, "q": "In C major, what is vii°⁷/V?", "a": "F♯°7 (F♯–A–C–E♭)", "w": ["G♭°7 (G♭–B𝄫–D𝄫–F𝄫)", "D7 (D–F♯–A–C)", "F°7 (F–A♭–C♭–E♭♭)"], "hint": "Start a half step below G, spelled as its lower neighbor.", "why": "The secondary leading tone is F♯, not G♭; stack minor 3rds above it."}];

// ===== Advanced Tonicization: continues Secondary Function Chords (loaded after secondary.js, which provides window.SECH) =====
window.FAM = (() => {
  const base = window.FAM, { SX, okSpell } = window.SECH;
  const { icon, BIG, CARDS, TIP } = window.LV;
  // a chromatic target in a major key: [numeral, letter steps above the tonic, semitones above the tonic]
  const CT = { "♭VI": [5, 8], "♭VII": [6, 10], "♭III": [2, 3], "♭II": [1, 1] };
  const tRoot = (H, k, rn) => H.up(H.deg(k, 1), CT[rn][0], CT[rn][1]);
  const V7of = (H, root) => H.chord(H.up(root, 4, 7), "7");
  const ii7of = (H, root) => H.chord(H.up(root, 1, 2), "m7");
  const vii7of = (H, root) => H.chord(H.down(root, 1, 1), "o7");
  const TBL = (H, k, U) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="Tonicizing chromatic chords in ${H.esc(k.label)}"><table class="ltable"><caption>Tonicizing chromatic chords in ${H.esc(k.label)}</caption><thead><tr><th scope="col">Target</th><th scope="col">Its V⁷</th><th scope="col">Its ii⁷</th><th scope="col">Its vii°⁷</th></tr></thead><tbody>${Object.keys(CT).map(rn => {
      const r = tRoot(H, k, rn), T = H.chord(r, "M"), cells = [V7of(H, r), ii7of(H, r), vii7of(H, r)].map(c => okSpell(c) ? U.sym(c.sym) : "—");
      return `<tr><td>${U.rn(rn)} = ${okSpell(T) ? U.sym(T.sym) : "—"}</td>${cells.map(c => `<td>${c}</td>`).join("")}</tr>`; }).join("")}</tbody></table></div>`;
  const lesson = { intro: { kick: "Continuing Secondary Function Chords", html: "<p>The <a href=\"secondary-function-chords-lesson.html\">Secondary Function Chords</a> lesson showed how to read a secondary chord and how secondary dominants and secondary leading-tone chords work. This lesson goes further: diminished 7ths that aren't leading-tone chords at all, secondary pre-dominants (a whole ii–V aimed at another chord), chains of tonicizations, and tonicizing chords that aren't in the key in the first place, like ♭VI, ♭VII, ♭III and the Neapolitan ♭II.</p>" }, steps: [
    { part: "Common-tone diminished 7ths", title: "Common-tone diminished 7ths", kick: "Same chord, different job", render: () => `<p>Not every chromatic dim7 is a leading-tone chord. A <b>common-tone dim7</b> (CT°⁷) shares a note with the chord it goes to, and that shared note ties them together. A secondary leading-tone chord shares no notes with its target. Romantic music and jazz use both.</p>`
      + SX("common-tone-dim7.png", 1336, 396, "F-sharp dim7 over C going to C major, with C circled as a common tone; then the same F-sharp dim7 over C resolving to G, with arrows showing each note's resolution.", "The same F♯°7/C: a common-tone dim7 when it goes to C, a secondary leading-tone chord when it goes to G.", 720)
      + `<p>Randy Newman puts both in the first bars of “Almost There” from <i>The Princess and the Frog</i>.</p>`
      + SX("almost-there.png", 2312, 997, "Voice and piano in C major: C, F-sharp dim7 over C, C, then F-sharp dim7 over A, G7 sus, C. Labels: I, vii° 4 3 of V marked common-tone dim7, I, vii° 6 5 of V marked secondary leading-tone, V7, I.", "Randy Newman, “Almost There” (lyrics removed). F♯°7/C between two C chords is a common-tone dim7; F♯°7/A going to G7 is a secondary leading-tone chord.", ["almost-there", "Almost There, excerpt"]) },
    { part: "Secondary pre-dominants", title: "ii–V of another chord", kick: "ii/x and iiø⁷/x", render: () => `<p>A <b>secondary pre-dominant</b> prepares a secondary dominant, the way ii or IV prepares V. Together they make a ii–V–I (or iiø–V–i) aimed at a chord other than the tonic. To spell one, go a whole step <i>above</i> the target's root: minor (or m7) for a major target, half-diminished for a minor target.</p>
      <p>Look at bar 5 of this middle section from “Have Yourself a Merry Little Christmas.” A half-diminished 7th usually means the supertonic of a minor key. Cø7 is iiø⁷ of B♭ minor, F7 is its V⁷, and B♭ minor is iii in G♭ major: a two-chord tonicization of iii. The bracket shows the same thing as {rn:iiø7/iii} – {rn:V7/iii}.</p>`
      + SX("have-yourself.png", 2112, 755, "Lead sheet in G-flat major with Roman numerals. First line: C-flat (IV), B-flat minor (iii), A-flat minor (ii), D-flat 7 (V7), G-flat (I). Second line: C half-diminished 7, F7, bracketed as ii°7 V7 of iii; B-flat minor (iii), E-flat 7 (V7 of ii); D-flat over A-flat and A-flat 7, bracketed as I 6 4, V7 of V; A-flat minor (ii), D-flat 7 (V7).", "Hugh Martin and Ralph Blane, “Have Yourself a Merry Little Christmas,” middle eight (lyrics removed). D♭/A♭ isn't chromatic, but the bracket shows it working as I⁶₄ of D♭, setting up A♭7 (V⁷/V).", ["have-yourself", "Have Yourself a Merry Little Christmas, middle eight"]) },
    { part: "Secondary pre-dominants", title: "Following a chain", kick: "One tonicization after another", render: () => `<p>“Where Is Love?” from Lionel Bart's <i>Oliver!</i> sets up C major with I, ii⁷ and V⁷ in bars 1–4. Then, in the middle of bar 5, Cm7 appears. It isn't diatonic in C, so ask two questions. Could it be the ii of some other key? And do the next two chords finish a ii–V–I there? Cm7 – F7 – B♭maj7 is ii⁷ – V⁷ – I in B♭, and B♭ is ♭VII in C (mode mixture): {rn:ii7/♭VII} – {rn:V7/♭VII} – {rn:♭VII}. Then B♭maj7 turns into B♭m7, and the same question gets the same answer. B♭m7 – E♭7 – A♭ is {rn:ii7/♭VI} – {rn:V7/♭VI} – {rn:♭VI}.</p>`
      + SX("where-is-love.png", 2224, 691, "Lead sheet in C major: C, Dm7, G7, C twice; then Dm7, G7, Cm7, F7, B-flat major 7, B-flat minor 7, E-flat 7, A-flat, Dm7, G7.", "Lionel Bart, “Where Is Love?” from <i>Oliver!</i> (lyrics removed).", ["where-is-love", "Where Is Love?, excerpt"])
      + `<p>A tonicization can also use a secondary subdominant: IV/x or IV⁷/x for a major target, iv/x or iv⁷/x for a minor one. Or it can stretch over several chords. In the Beach Boys' “God Only Knows,” bars 6–7 spend a long time on ii, vii°⁷ turns up in a major key, and II ({rn:V7/V}) moves to IV instead of V in bars 13–14.</p>`
      + SX("god-only-knows.png", 2920, 1247, "Lead sheet in E major, bars 6 to 17, with Roman numerals: D over A (VI 6 4 of ii), B minor 6 (iv of ii), F-sharp minor (ii), B7 over A (V 4 2), E over B (I 6 4), D-sharp dim7 over C (vii° 4 2), E over B (I 6 4), F-sharp 9 (V7 of V), A (IV), E over G-sharp (I6), F-sharp minor 7 (ii7), E (I).", "Brian Wilson and Tony Asher, “God Only Knows” (lyrics removed).", ["god-only-knows", "God Only Knows, excerpt"]) },
    { part: "Tonicizing chromatic chords", title: "Tonicizing chromatic chords", kick: "♭VI, ♭VII, ♭III and ♭II", keyed: "major", render: (H, k, U) => {
      const r = tRoot(H, k, "♭VI"), V = V7of(H, r), T = H.chord(r, "M");
      return `${BIG("target", "Any <b>major or minor chord</b> can be a temporary tonic, including chords that aren't in the key: borrowed chords like ♭VI, ♭VII and ♭III, and the Neapolitan ♭II.")}
      <p>“Where Is Love?” already did this: its chains landed on ♭VII and ♭VI, chords borrowed from the parallel minor. Because these chords are major triads, they can sound like a tonic for a moment, so they can have their own V⁷, ii⁷ and vii°⁷.</p>
      ${CARDS([["tag", "Label the target as it is", `Name the target with its own numeral, flat and all: ${U.rn("V7/♭VI")}, ${U.rn("ii7/♭VII")}, ${U.rn("V7/♭II")}.`], ["search", "Find the target first", "A dom7 chord that isn't V⁷ or a diatonic secondary dominant: go up a P4 from its root. If that note is a lowered scale degree, the target is chromatic."], ["stairs", "Flats lead down", `The half-step pull usually comes from a <i>diatonic</i> note: in ${H.esc(k.label)}, ${U.sym(V.sym)} → ${U.sym(T.sym)}. The chromatic notes are the flats, and they tend to fall.`]])}
      ${TBL(H, k, U)}
      ${TIP("bulb", "<b>In minor keys,</b> ♭III, ♭VI and ♭VII are the key's own III, VI and VII, so their secondary dominants are ordinary ones. The Neapolitan is still chromatic in minor, and it can be tonicized there too: in C minor, A♭7 → D♭ is " + U.rn("V7/♭II") + " → " + U.rn("♭II") + ".")}`
      + H.check(`In ${k.label}, which chord is ${"{rn:V7/♭VI}"}?`, V.sym, [V7of(H, H.deg(k, 6)).sym, H.chord(r, "7").sym, V7of(H, H.deg(k, 4)).sym].filter((x, i, a) => x !== V.sym && a.indexOf(x) === i), `♭VI in ${k.label} is ${T.sym}; its dominant is a P5 above: ${V.sym}.`, "sym");
    } },
    { part: "Tonicizing chromatic chords", title: "Hear them in any key", kick: "Examples to play", keyed: "major", render: (H, k, U) => {
      const I = H.diat(k, 1), IV = H.diat(k, 4), V7 = H.diat(k, 5, true);
      const ex = (rn, kind) => { const r = tRoot(H, k, rn), T = H.chord(r, "M"), V = V7of(H, r), ii = ii7of(H, r), vii = vii7of(H, r);
        let ch, lb, d;
        if (kind === "V") { ch = [I, V, T]; lb = ["I", `V7/${rn}`, rn]; d = `${V.sym} → ${T.sym}`; }
        else if (kind === "iiV") { ch = [I, ii, V, T]; lb = ["I", `ii7/${rn}`, `V7/${rn}`, rn]; d = `${ii.sym} – ${V.sym} → ${T.sym}`; }
        else { ch = [I, vii, T]; lb = ["I", `vii°7/${rn}`, rn]; d = `${vii.sym} → ${T.sym}`; }
        if (!ch.every(okSpell)) return null;
        if (rn === "♭VII" || rn === "♭III") { ch.push(IV); lb.push("IV"); }
        ch.push(V7, I); lb.push("V7", "I");
        return U.fig(H.grand({ key: k, chords: ch, labels: lb, syms: ch.map(c => c.sym), hl: 1 }), `${H.esc(k.label)}: ${d}, then home with V⁷–I.`); };
      const list = [["♭VI", "V"], ["♭VI", "iiV"], ["♭VII", "V"], ["♭III", "V"], ["♭II", "V"], ["♭VI", "vii"]].map(([rn, kind]) => ex(rn, kind));
      const shown = list.filter(Boolean), skipped = list.length - shown.length;
      return `${BIG("headphones", "A chromatic chord can be tonicized just like a diatonic one, and the music still finds its way home.")}<p>Each example starts on the tonic, tonicizes a chromatic chord, and comes home with V⁷–I. Listen for the music tipping toward a flat-side chord and finding its way back.</p>
      <div class="lfigs one">${shown.join("")}</div>${skipped ? `<p class="note">In ${H.esc(k.label)}, ${skipped === 1 ? "one example would need" : skipped + " examples would need"} double flats, so ${skipped === 1 ? "it's" : "they're"} left out. Try another key.</p>` : ""}`;
    } },
  ] };
  const F = Object.assign({}, base, { key: "silverapps-advtonic-v1", lesson });
  F.quiz = [{"s": 2, "q": "What separates a common-tone dim7 from a secondary leading-tone chord?", "a": "it shares a note with its resolution", "w": ["it's half-diminished", "it's always in root position", "it only appears in minor keys"], "hint": "Look at F♯°7/C going to C.", "why": "A CT°⁷ shares a note with its resolution; a secondary leading-tone chord shares none with its target."}, {"s": 3, "q": "To spell ii/V in A major, where do you start?", "a": "a whole step above E (F♯), building a minor chord: F♯–A–C♯", "w": ["a half step below E (D♯)", "a 5th above E (B)", "on A itself"], "hint": "Secondary pre-dominants sit a whole step above the target's root.", "why": "V in A is E. A whole step above is F♯; for a major target the chord is minor: F♯m."}, {"s": 4, "q": "In C major, Cm7 – F7 – B♭maj7 is best labeled…", "a": "ii⁷/♭VII – V⁷/♭VII – ♭VII", "w": ["i⁷ – IV⁷ – ♭VII", "ii⁷/V – V⁷/V – V", "iv⁷ – ♭VII⁷ – ♭III"], "hint": "Is it a ii–V–I in some other key?", "why": "Cm7–F7–B♭ is ii⁷–V⁷–I in B♭, and B♭ is ♭VII (mode mixture) in C."}, {"s": 4, "q": "In C major, E♭7 going to A♭ is labeled…", "a": "{rn:V7/♭VI} → {rn:♭VI}", "w": ["{rn:V7/vi} → {rn:vi}", "{rn:♭III7} → {rn:♭VI}", "{rn:V7/IV} → {rn:IV}"], "hint": "Find the target first: E♭7 resolves to A♭.", "why": "A♭ is ♭VI in C major (borrowed from C minor), and E♭7 is its dominant 7th."}, {"s": 4, "q": "Which chord could be tonicized in a major key?", "a": "♭VI, a major triad borrowed from the parallel minor", "w": ["vii°, a diminished triad", "no chord outside the key", "only V"], "hint": "A temporary tonic has to sound stable: major or minor.", "why": "Any major or minor triad can sound like a tonic for a moment, including borrowed chords such as ♭VI, ♭VII and ♭III and the Neapolitan ♭II."}, {"s": 4, "q": "In C major, which chord is {rn:V7/♭II}?", "a": "A♭7", "w": ["D♭7", "G7", "E♭7"], "hint": "♭II is D♭. Its dominant is a 5th above.", "why": "♭II in C is D♭ (the Neapolitan). A perfect 5th above D♭ is A♭, so V⁷/♭II is A♭7."}, {"s": 4, "q": "In C major, F7 → B♭ is…", "a": "{rn:V7/♭VII} → {rn:♭VII}", "w": ["{rn:V7/IV} → {rn:IV}", "{rn:IV7} → {rn:♭VII}", "{rn:V7/vii} → {rn:vii°}"], "hint": "B♭ is a lowered 7th degree in C.", "why": "B♭ is ♭VII, borrowed from C minor, and F7 is its V⁷."}, {"s": 5, "q": "In E♭7 → A♭ (V⁷/♭VI → ♭VI in C major), which note rises a half step to the target's root?", "a": "G", "w": ["E♭", "B♭", "D♭"], "hint": "Look for the 3rd of E♭7.", "why": "G, the 3rd of E♭7, rises to A♭. G is diatonic in C; the chromatic notes of E♭7 are E♭, B♭ and D♭."}];
  return F;
})();
