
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
  // ===== Part-Writing: principles and techniques in four voices. Engine: build/harmony/engine.js =====
  const ERR = { par5: "Parallel 5ths", par8: "Parallel octaves", dir: "Direct (hidden) 5th or octave", lt: "Unresolved leading tone", sev: "Unresolved chordal 7th", dbl: "Doubled leading tone", cross: "Voice crossing", space: "Spacing: upper voices too far apart", no3: "Missing 3rd", ok: "Nothing: it's well written" };
  const ISS = { par5: "par5", par8: "par8", dir5: "dir", dir8: "dir", lt: "lt", sev: "sev" };
  const FLAG = { dblLT: "dbl", cross: "cross", space: "space", no3: "no3" };
  const PAIRS = [["1", "4"], ["1", "5"], ["4", "5"], ["5", "1"], ["57", "1"], ["2", "5"], ["27", "5"], ["6", "4"], ["4", "1"], ["1", "6"], ["5", "6"], ["6", "2"], ["2", "57"], ["4", "2"]];
  const PAIRS_FOR = { lt: [["5", "1"], ["57", "1"], ["5", "6"]], sev: [["57", "1"], ["27", "5"], ["57", "6"]], dbl: [["5", "1"], ["4", "5"], ["1", "5"], ["2", "5"]] };
  const errsOf = (H, k, c1, v1, c2, v2) => {
    const iss = H.pwIssues(k, c1, v1, c2, v2), out = new Set(), bad = [];
    iss.forEach(x => ISS[x.code] ? out.add(ISS[x.code]) : bad.push(x.code));
    [v1, v2].forEach(v => v.flags.forEach(f => FLAG[f] ? out.add(FLAG[f]) : bad.push(f)));
    return { set: out, bad, iss };
  };
  function errorQ(H, want) {
    for (let g = 0; g < 40; g++) {
      const k = H.randKey(["major", "major", "minor"]), [a, b] = H.rnd(PAIRS_FOR[want] || PAIRS);
      const c1 = H.tok(k, a), c2 = H.tok(k, b);
      const flagT = ["dbl", "cross", "space", "no3"].includes(want);
      const okV = v => !v.flags.length && v.dcost <= 2;
      let L1 = H.satbCands(k, c1, { loose: true }), L2 = H.satbCands(k, c2, { loose: true });
      const want1 = v => v.flags.length === 1 && FLAG[v.flags[0]] === want;
      if (flagT) { if (Math.random() < .5) { L1 = L1.filter(want1); L2 = L2.filter(okV); } else { L1 = L1.filter(okV); L2 = L2.filter(want1); } }
      else { L1 = L1.filter(okV); L2 = L2.filter(okV); }
      if (!L1.length || !L2.length) continue;
      for (let t = 0; t < 2500; t++) {
        const v1 = H.rnd(L1), v2 = H.rnd(L2);
        if (t < 1500 && !(v1.m[0] >= 65 && v1.m[0] <= 77)) continue;
        if ([0, 1, 2].some(i => Math.abs(v1.m[i] - v2.m[i]) > 7) || Math.abs(v1.m[3] - v2.m[3]) > 12) continue;
        const e = errsOf(H, k, c1, v1, c2, v2);
        if (e.bad.length) continue;
        if (want === "ok" ? e.set.size === 0 : e.set.size === 1 && e.set.has(want)) return { k, c1, c2, v1, v2, e };
      }
    }
    return null;
  }
  const FLAGTXT = (H, k, c, v, f) => ({
    dblLT: () => `the leading tone (${H.nm(c.tones.find(t => H.pc(t) === H.ltPC(k)))}) is doubled in {rn:${c.rn}}; it would make parallel octaves when it resolves`,
    cross: () => `voices cross in {rn:${c.rn}} (${v.m[0] < v.m[1] ? "the alto is above the soprano" : "the tenor is above the alto"})`,
    space: () => `in {rn:${c.rn}}, ${v.m[0] - v.m[1] > 12 ? "soprano and alto" : "alto and tenor"} are more than an octave apart`,
    no3: () => `{rn:${c.rn}} has no 3rd: never omit the root or 3rd`,
  })[f]();

  // V7–I solutions
  const V7CAT = { inc: "Incomplete V⁷ (no 5th)", frus: "Frustrated leading tone", trip: "Tripled root in I", dbl: "Doubled root and 3rd in I", par: "Parallel 5ths (avoid)" };
  function v7cat(H, k, c1, v1, c2, v2) {
    const lt = H.ltPC(k), VN = ["S", "A", "T", "B"];
    const sevOK = VN.every(x => H.pc(v1[x]) !== H.pc(c1.tones[3]) || H.midi(v2[x]) - H.midi(v1[x]) < 0 && H.midi(v2[x]) - H.midi(v1[x]) >= -2);
    if (!sevOK) return null;
    if (H.pc(v1.S) === lt && H.midi(v2.S) - H.midi(v1.S) !== 1) return null;
    const iss = H.pwIssues(k, c1, v1, c2, v2).map(x => x.code).filter(c => !["sev", "lt"].includes(c));
    const par = iss.includes("par5");
    if (iss.some(c => c !== "par5")) return null;
    const cnt1 = i => v1.idx.filter(x => x === i).length, cnt2 = i => v2.idx.filter(x => x === i).length;
    const frus = VN.some(x => x !== "S" && H.pc(v1[x]) === lt && H.midi(v2[x]) < H.midi(v1[x]));
    const cats = [];
    if (par) return cnt1(2) && cnt2(2) ? "par" : null;
    if (!cnt1(2)) cats.push("inc");
    if (frus) cats.push("frus");
    if (cnt2(0) === 3) cats.push("trip");
    if (cnt2(0) === 2 && cnt2(1) === 2) cats.push("dbl");
    return cats.length === 1 ? cats[0] : null;
  }
  function v7ex(H, k, want) {
    const c1 = H.tok(k, "57"), c2 = H.tok(k, "1");
    const L1 = H.satbCands(k, c1, { loose: true }).filter(v => !v.flags.length), L2 = H.satbCands(k, c2, { loose: true }).filter(v => !v.flags.length);
    const mid = v => v.m[0] >= 67 && v.m[0] <= 77 && v.m[1] >= 59;
    for (let t = 0; t < 6000; t++) {
      const v1 = H.rnd(L1), v2 = H.rnd(L2);
      if (t < 4000 && !mid(v1)) continue;
      if ([0, 1, 2].some(i => Math.abs(v1.m[i] - v2.m[i]) > (want === "par" ? 5 : 4)) || ![5, -7].includes(v2.m[3] - v1.m[3])) continue;
      if (v7cat(H, k, c1, v1, c2, v2) === want) return { k, chords: [c1, c2], vs: [v1, v2] };
    }
    return null;
  }


  // a well-written chord before or after a given one (for three-chord drill examples)
  const NEXT = { "1": ["4", "5", "2", "6"], "4": ["5", "1", "2"], "5": ["1", "6"], "57": ["1", "6"], "2": ["5", "57"], "27": ["5", "57"], "6": ["4", "2"], "57x": ["1"] };
  const PREV = ["4", "2", "6", "1"];
  function addChord(H, k, cA, vA, after) {
    const opts = after ? (NEXT[cA.tok || ""] || NEXT[String(cA.deg || "")] || ["1", "4", "5"]) : PREV;
    for (const tok of H.shuffle(opts.slice())) {
      const c = H.tok(k, tok); if (!c) continue;
      const L = H.shuffle(H.satbCands(k, c, { loose: true }).filter(v => !v.flags.length && v.dcost <= 2));
      for (const v of L) {
        if ([0, 1, 2].some(i => Math.abs(v.m[i] - vA.m[i]) > 5) || Math.abs(v.m[3] - vA.m[3]) > 12) continue;
        const iss = after ? H.pwIssues(k, cA, vA, c, v) : H.pwIssues(k, c, v, cA, vA);
        if (!iss.length) return { c, v };
      }
    }
    return null;
  }
  // voice overlap ("hidden" crossing): a voice moves past where its neighbor just was, though the voices never cross within a chord
  function overlapEx(H, k) {
    const pairs = H.shuffle([["1", "4"], ["1", "2"], ["1", "6"], ["4", "5"], ["6", "4"], ["1", "5"]]);
    for (const [a, b] of pairs) {
      const c1 = H.tok(k, a), c2 = H.tok(k, b), L1 = H.shuffle(H.satbCands(k, c1).filter(v => !v.flags.length && v.dcost <= 1 && v.m[0] >= 67 && v.m[0] <= 76)), L2 = H.satbCands(k, c2).filter(v => !v.flags.length && v.dcost <= 1);
      for (const v1 of L1.slice(0, 60)) for (const v2 of H.shuffle(L2.slice())) {
        if ([0, 1, 2].some(i => Math.abs(v1.m[i] - v2.m[i]) > 5) || Math.abs(v1.m[3] - v2.m[3]) > 12) continue;
        const up = v2.m[2] > v1.m[1], down = v2.m[1] < v1.m[2];   // tenor above the old alto, or alto below the old tenor
        const iss = (up || down) ? H.pwIssues(k, c1, v1, c2, v2) : [];
        if (iss.length && iss.every(x => x.code === "overlap" && /alto and tenor/.test(x.text))) return { k, chords: [c1, c2], vs: [v1, v2], up };
      }
    }
    return null;
  }
  const FACTS = [
    ["Part-writing rhythm should be…", "simple, with durations equal to or longer than the beat", ["full of syncopation", "mostly sixteenth notes", "different in every voice"], "Keep it simple."],
    ["Each part's melodic contour should be…", "mostly conjunct (stepwise), with a single climax", ["mostly leaps", "always rising", "a series of octave leaps"], "Steps, with one high point."],
    ["Which melodic intervals should be avoided?", "augmented intervals, 7ths, and anything larger than an octave", ["major and minor 2nds", "perfect 4ths and 5ths", "3rds and 6ths"], "Diminished intervals are OK if the line then turns back by step."],
    ["A leap larger than a P4 is best…", "approached and left in the direction opposite to the leap", ["followed by another leap the same way", "avoided in the bass", "held for two beats"], "Recover from big leaps by moving the other way."],
    ["Smaller leaps in the same direction should…", "outline a triad", ["form a 7th", "be avoided entirely", "only appear in the alto"], "Like an arpeggio."],
    ["Which tones should never be omitted from a chord?", "the root and the 3rd", ["the 5th", "the 7th", "the bass note"], "The 5th can be left out."],
    ["Why never double scale degree 7̂?", "it creates parallel octaves when both resolve to 1̂", ["it's too high to sing", "it makes the chord minor", "it hides the bass"], "The leading tone has only one good resolution."],
    ["In a root-position triad, double…", "the root (or the 5th if the root can't be doubled)", ["the 3rd", "the leading tone", "nothing"], "Root doubling is the default."],
    ["In a first-inversion triad, never double…", "the leading tone (7̂)", ["the root", "the 5th", "the soprano"], "Any tone can be doubled except the leading tone; the root or 5th is usually best."],
    ["In a second-inversion triad, usually double…", "the bass (the 5th of the chord)", ["the 3rd", "the root", "the soprano"], "As in the cadential ⁶₄."],
    ["Chordal 7ths should resolve…", "down by step", ["up by step", "by leap", "to the root"], "Especially in an upper voice."],
    ["Parallel 4ths are acceptable…", "between inner voices, but not between the outer voices", ["between the outer voices only", "never", "only in the bass"], "Parallel P4s in the outer voices make parallel ⁶₄ chords."],
    ["Consecutive 5ths or octaves by contrary motion are…", "avoided too (though sometimes allowed at cadences)", ["always fine", "required at cadences", "the same as direct 5ths"], "Moving from one octave to another in contrary motion still counts."],
    ["Direct (hidden) 5ths and octaves happen when…", "the outer voices move the same way into a P5 or P8 with a leap in the soprano", ["any voice leaps a 5th", "the bass holds a note", "two voices cross"], "The effect is like parallels."],
    ["The main principle of part-writing technique is…", "move each voice to the nearest chord tone, favoring contrary motion", ["keep every voice moving by leap", "move all voices in parallel", "always double the 3rd"], "Smallest interval possible."],
    ["Roots a 4th or 5th apart: what happens?", "keep the common tone in the same voice; move the others to the nearest chord tones", ["move all upper voices in contrary motion to the bass", "keep two common tones", "move everything in parallel"], "One tone is shared."],
    ["Roots a 2nd apart: what happens?", "move the upper voices in contrary motion to the bass", ["keep the common tone", "keep two common tones", "double the 3rd in both chords"], "There's no common tone."],
    ["Roots a 3rd apart: what happens?", "keep the two common tones; move the remaining voice to the nearest chord tone", ["move everything contrary to the bass", "leap every voice", "keep one common tone"], "Two tones are shared."],
    ["V⁴₂ is almost always followed by…", "I⁶", ["I", "IV", "vi"], "The 7th in the bass resolves down to the 3rd of I."],
    ["The only way to resolve a complete V⁷ to a complete I is…", "with parallel 5ths (so it's avoided)", ["with a frustrated leading tone", "with a tripled root", "with the 7th going up"], "Something has to give: leave out a 5th, triple the root, or frustrate the leading tone."],
    ["A “frustrated” leading tone…", "goes down a 3rd to the 5th of I, in an inner voice", ["goes up to the tonic", "is doubled", "is left out"], "Only in an inner voice, where it's less audible."],
    ["Why is vii°⁷–i easy to write?", "the vii°⁷ has no perfect 5th, so there are no parallel 5ths to worry about", ["it has no leading tone", "it never resolves", "it's always in root position"], "Just resolve each tendency tone to the nearest chord tone."],
    ["Two second-inversion (⁶₄) chords in a row are…", "avoided: each ⁶₄ chord belongs between stable chords", ["the usual way to write a cadence", "fine if the bass moves by step", "required before a half cadence"], "A ⁶₄ chord is unstable; it appears only as a cadential, passing or pedal ⁶₄, never next to another one."]
    ["In a deceptive cadence (V–vi), which tone of vi is usually doubled?", "the 3rd (scale degree 1̂)", ["the root", "the 5th", "the leading tone"], "7̂ rises to 1̂ and 2̂ falls to 1̂, while the bass steps up 5̂–6̂."],
  ];

  function make(mode, H) {
    if (mode === "dtend") mode = Math.random() < .5 ? "double" : "tend";   // one drill: doubling and tendency tones
    if (mode === "error") {
      const want = H.rnd(Object.keys(ERR).concat(["ok"])), x = errorQ(H, want);
      if (!x) return null;
      // three chords: add a well-written chord after (or before) the pair that holds the error
      let list = [[x.c1, x.v1], [x.c2, x.v2]];
      const aft = addChord(H, x.k, x.c2, x.v2, true), bef = aft ? null : addChord(H, x.k, x.c1, x.v1, false);
      if (aft) list.push([aft.c, aft.v]); else if (bef) list.unshift([bef.c, bef.v]);
      const spec = { type: "voices", vf: x.k.vf, sig: x.k.sig, cols: H.satbCols(list.map(y => y[1]), list.map(y => y[0].rn)) };
      const flags = [[x.c1, x.v1], [x.c2, x.v2]].flatMap(([c, v]) => v.flags.map(f => FLAGTXT(H, x.k, c, v, f)));
      const iss = x.e.iss.filter(i => ISS[i.code]).map(i => i.text);
      const all = flags.concat(iss);
      return H.mc(`In ${x.k.label}: what's wrong with this part-writing?`, ERR[want], Object.values(ERR), all.length ? all[0].charAt(0).toUpperCase() + all[0].slice(1) + "." : "Complete chords with good doubling, every voice in range, no parallels, and tendency tones resolved.", { kicker: "Find the error", staff: spec, playQ: H.satbPlay(list.map(y => y[1]), 1.1), playQLabel: "Play", topic: "err" });
    }
    if (mode === "v7") {
      const want = H.rnd(Object.keys(V7CAT)), k = H.randKey(["major", "minor"]), x = v7ex(H, k, want);
      if (!x) return null;
      const pre = addChord(H, k, x.chords[0], x.vs[0], false);   // three chords: a predominant (or tonic) before the V⁷
      if (pre) { x.chords.unshift(pre.c); x.vs.unshift(pre.v); }
      const W = { inc: "The V⁷ has no 5th, so the I can be complete without parallels.", frus: "The leading tone is in an inner voice and drops to the 5th of I, so I stays complete.", trip: "The I has three roots and no 5th.", dbl: "The I doubles both its root and its 3rd, with no 5th.", par: "Complete V⁷ to complete I: two voices move in parallel 5ths. This is the one to avoid." };
      return H.mc(`In ${k.label}: which solution does the V⁷–I resolution ${pre ? "(the last two chords) " : ""}use?`, V7CAT[want], Object.values(V7CAT), W[want] + " In every case the 7th steps down and the leading tone (when it's in the soprano) steps up.", { kicker: "Resolving V⁷", staff: H.satbSpec(x), playQ: H.satbPlay(x.vs, 1.1), playQLabel: "Play", topic: "tech" });
    }
    if (mode === "double") {
      const k = H.randKey(["major", "minor"]), form = H.rnd(["root", "root", "first", "second", "never"]);
      if (form === "never") {
        const c = H.tok(k, H.rnd(["5", "57", "76"]));
        const lt = c.tones.find(t => H.pc(t) === H.ltPC(k));
        return H.mc(`In ${k.label}, which tone of {rn:${c.rn}} (${c.sym}) should never be doubled?`, H.nm(lt), c.tones.map(H.nm), `${H.nm(lt)} is the leading tone (7̂). Doubled, both would resolve to 1̂: parallel octaves.`, { kicker: "Doubling and tendency tones", topic: "princ", order: c.tones.map(H.nm) });
      }
      // chord symbol and inversion only (no key or Roman numeral): the doubling rules depend on the inversion alone
      const d = H.rnd(k.mode === "major" ? [1, 2, 4, 5, 6] : [1, 4, 5, 6]), c = H.tok(k, String(d) + (form === "first" ? "6" : form === "second" ? "64" : "")), names = c.tones.map(H.nm);
      if (form === "root") return H.mc(`{sym:${c.sym}}: which note is best doubled in a four-voice root-position chord?`, names[0], names, `Root position: double the root, ${names[0]} (the 5th is the next choice).`, { kicker: "Doubling and tendency tones", topic: "princ", order: names });
      if (form === "second") return H.mc(`{sym:${c.sym}}: which note is usually doubled in a four-voice second-inversion chord?`, names[2], names, `Second inversion: double the bass, ${names[2]} (the chord's 5th).`, { kicker: "Doubling and tendency tones", topic: "princ", order: names });
      // first inversion: any tone may be doubled except the leading tone, so the question needs V⁶ and its key
      const v6 = H.tok(k, "56"), vn = v6.tones.map(H.nm);
      return H.mc(`In ${k.label}, {sym:${v6.sym}}: which note should not be doubled in a four-voice first-inversion chord?`, vn[1], vn, `First inversion: double any tone except the leading tone. ${vn[1]} is 7̂ in ${k.label}; double ${vn[0]} or ${vn[2]}.`, { kicker: "Doubling and tendency tones", topic: "princ", order: vn });
    }
    if (mode === "tend") {
      const k = H.randKey(["major", "minor"]), v = H.tok(k, "57"), lt = v.tones[1], sev = v.tones[3], s4 = H.deg(k, 4), s3 = H.deg(k, 3), s1 = H.deg(k, 1);
      const qs = [
        [`In ${k.label}, V⁷ (${v.sym}) goes to I. Where does its 7th, ${H.nm(sev)}, go?`, H.nm(s3), [H.nm(H.deg(k, 5)), H.nm(s1), H.nm(H.deg(k, 2))], `Chordal 7ths resolve down by step: ${H.nm(sev)} → ${H.nm(s3)}.`],
        [`In ${k.label}, where does the leading tone ${H.nm(lt)} resolve?`, H.nm(s1), [H.nm(H.deg(k, 5)), H.nm(s3), H.nm(H.deg(k, 6))], `7̂ goes up to 8̂: ${H.nm(lt)} → ${H.nm(s1)}.`],
        [`In ${k.label}, where does scale degree 4̂ (${H.nm(s4)}) tend to resolve?`, H.nm(s3), [H.nm(H.deg(k, 5)), H.nm(s1), H.nm(H.deg(k, 2))], `4̂ goes down to 3̂.`],
        // a Roman-numeral answer is the same in every key, so this one names no key
        [`V⁴₂ almost always resolves to…`, `{rn:I6}`, [`{rn:I}`, `{rn:IV}`, `{rn:vi}`], `The 7th of V⁴₂ is in the bass and must step down to 3̂, the 3rd of I: so I⁶ (i⁶ in minor).`, [`{rn:I}`, `{rn:I6}`, `{rn:IV}`, `{rn:vi}`]],
      ];
      const [q, a, w, y, ord] = H.rnd(qs);
      // note answers in scale-degree order (1̂ up to 7̂)
      const sdOrder = ord || [1, 2, 3, 4, 5, 6, 7].map(d => H.nm(H.deg(k, d)));
      return H.mc(q, a, w, y, { kicker: "Doubling and tendency tones", topic: "tech", order: sdOrder });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Principles", topic: "princ" });
  }

  function reference() {
    return `<ul class="rules"><li><b>Never</b> omit the root or 3rd; never double 7̂ (or a chordal 7th).</li>
      <li><b>Doubling:</b> root position → root (or 5th); first inversion → any tone but the leading tone (root or 5th usually best); second inversion → the bass.</li>
      <li><b>Spacing:</b> adjacent upper voices within an octave; no voice crosses above the soprano or below the bass.</li>
      <li><b>Tendency tones:</b> 7̂ up to 8̂, 4̂ down to 3̂, chordal 7ths down by step.</li>
      <li><b>Avoid</b> parallel (and consecutive) P1, P5, P8; direct 5ths/8ves in the outer voices with a soprano leap.</li>
      <li><b>Technique:</b> roots a 4th/5th apart → keep the common tone; a 2nd apart → upper voices contrary to the bass; a 3rd apart → keep two common tones.</li></ul>`;
  }

  const sf = (H, U, k, toks, cap, o) => H.satbFig(U, k, toks, cap, Object.assign({ arrows: true }, o || {}));   // part-writing examples show each voice's motion
  const errFig = (H, U, k, want, cap) => { let x = null; for (let i = 0; i < 40; i++) { x = errorQ(H, want); if (x && x.k && Object.values(x.k.sig).filter(Boolean).length <= 3) break; }   /* lesson examples stay in keys of 3 sharps or flats or fewer */ return x && x.k ? U.fig({ type: "voices", vf: x.k.vf, sig: x.k.sig, arrows: true, cols: H.satbCols([x.v1, x.v2], [x.c1.rn, x.c2.rn]).map(c => Object.assign(c, { hl: true })) }, cap + ` <i>(in ${x.k.label})</i>`, { small: true, play: H.satbPlay([x.v1, x.v2], 1.1) }) : ""; };
  const v7fig = (H, U, k, want, cap) => { const x = v7ex(H, k, want); return x ? U.fig(H.satbSpec(x, { arrows: true }), cap, { small: true, play: H.satbPlay(x.vs, 1.1) }) : ""; };
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { intro: { kick: "Chords made of good lines", html: "<p>Part-writing is the craft of writing chords for several voices, traditionally soprano, alto, tenor and bass (SATB), so that each voice sings a good line of its own while the chords sound full and balanced. The same skills apply to arranging for a band, a string quartet or a vocal group.</p><p>This lesson covers the guidelines (smooth lines, spacing and doubling, tendency tones, parallels to avoid), then how to connect root-position triads and resolve dominant seventh chords.</p>" }, defMode: "major", steps: [
    { title: "Voice-leading and part-writing", kick: "SATB", render: () => `${BIG("note", `<b>Voice-leading</b> and <b>part-writing</b> focus on how individual lines move and interact: each voice should move smoothly from one note or chord to the next, keeping both melodic interest and harmonic clarity.`)}
      <p>The usual framework is four-part <b>SATB</b> writing (soprano, alto, tenor, bass), familiar from hymns and chorales. The soprano and bass define the outer structure; alto and tenor support from inside. It makes abstract harmonic ideas concrete.</p>
      <p>This lesson covers progressions between root-position triads, seventh chords resolving by a 4th or 5th (including V⁷ in inversion), and vii°⁷.</p>` },
    { title: "Each line is a melody", kick: "Rhythm, contour, leaps", render: (H, k, U) => `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("pulse")}</span><div><b>Rhythm</b><p>①: keep it simple, with durations equal to or longer than the beat.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Non-chord tones</b><p>②: use them carefully (if at all), favoring passing tones, neighbor tones and suspensions, and resolve them properly.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Contour</b><p>③: mostly conjunct (stepwise) motion, with a single climax.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Leaps</b><p>④ ⑤: avoid augmented intervals, 7ths and anything larger than an octave. Diminished intervals are OK if the line changes direction by step right after. Approach and leave a leap larger than a P4 in the opposite direction. Smaller leaps in the same direction should outline a triad.</p></div></li></ul>`
      + U.fig({ type: "score", clefs: ["treble"], ids: ["s"], names: ["melody"], time: "4/4", vf: "C", sig: {}, bpm: 92, tagSide: true, evenBars: true, rowW: 820, symSize: 18, bars: H.toBars({ s: [[
        { k: ["E4"], q: 1, sym: "C", tag: "①" }, { k: ["D4"], q: 1, tag: "②", hl: true }, { k: ["C4"], q: 1, tag: "④" }, { k: ["A4"], q: 1, sym: "F", hl: true },
        { k: ["G4"], q: 1, sym: "C" }, { k: ["F4"], q: 1, tag: "②", hl: true }, { k: ["E4"], q: 1 }, { k: ["G4"], q: 1 },
        { k: ["C5"], q: 2, sym: "F", tag: "③", hl: true }, { k: ["B4"], q: 1, sym: "G" }, { k: ["G4"], q: 1, tag: "⑤" },
        { k: ["E4"], q: 1, sym: "C" }, { k: ["C4"], q: 1 }, { k: ["D4"], q: 1, sym: "G" }, { k: ["B3"], q: 1 },
        { k: ["C4"], q: 4, sym: "C" }]] }) },
        `① Simple rhythm: quarters, a half note and a whole note, nothing shorter than the beat. ② Passing tones (D between E and C; F between G and E), each resolved by step. ③ One climax, the high C. ④ A leap larger than a P4 (C up to A, a 6th) approached from above and left by step down: both in the opposite direction. ⑤ Smaller leaps in one direction (G–E–C) outline a C major triad.`) },
    { title: "Spacing and doubling", kick: "Building each chord", keyed: "both", nokeys: true, render: (H, k, U) => `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Spacing and crossing</b><p>No voice crosses above the soprano or below the bass; keep adjacent upper voices (S–A, A–T) within an octave.</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Never omit</b><p>The root or 3rd. <b>Never double</b> 7̂: it makes parallel octaves when it resolves to 1̂.</p></div></li><li><span class="pp-cic">${icon("mic")}</span><div><b>Root position</b><p>Double the root, unless that causes poor voice-leading; then the 5th.</p><p>IV in F major = B♭–D–F: double B♭.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>First inversion</b><p>Double any tone except the leading tone; the root or 5th is usually best.</p><p>V⁶ in C major = G–B–D with B in the bass: B is the leading tone, so double G or D.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Second inversion</b><p>Double the bass (the 5th). Use a ⁶₄ chord only in its standard patterns (cadential, passing, pedal), and <b>never write two second-inversion chords in a row</b>: each needs a stable chord on one side.</p><p>I⁶₄ in C major = C–E–G with G in the bass: double G.</p></div></li></ul>
      <p class="note">In the examples, arrows show where each voice moves from one chord to the next; a dashed line marks a common tone held in the same voice.</p>
      <div class="lfigs">${errFig(H, U, k, "dbl", "Doubled leading tone")}${errFig(H, U, k, "space", "Upper voices too far apart")}${errFig(H, U, k, "cross", "Voice crossing")}</div>
      <h3>Hidden crossing: voice overlap</h3>
      <p>Voices can also cross <i>between</i> chords without ever crossing inside one. When the tenor moves above the note the alto just sang (or the alto moves below the tenor's last note), the two lines overlap: listeners may follow the wrong voice. This <b>voice overlap</b> is a hidden form of crossing; avoid it, especially between alto and tenor, where the voices are closest.</p>
      ${(() => { const x = overlapEx(H, k); if (!x) return "";
        const [v1, v2] = x.vs, nm = m => H.nm(m);
        const cap = x.up ? `The tenor moves up to ${H.nm(v2.T)}, above the alto's previous note (${H.nm(v1.A)}). No chord has crossed voices, but the lines overlap.` : `The alto moves down to ${H.nm(v2.A)}, below the tenor's previous note (${H.nm(v1.T)}). No chord has crossed voices, but the lines overlap.`;
        return U.fig(H.satbSpec(x, { hl: [0, 1], arrows: true }), cap + ` <i>(in ${k.label})</i>`, { play: H.satbPlay(x.vs, 1.1) }); })()}` },
    { title: "Tendency tones", kick: "Where notes want to go", keyed: "both", nokeys: true, render: (H, k, U) => `${BIG("stairs", `Resolve tendency tones by step whenever possible, especially in the soprano: <b>7̂ up to 8̂</b> and <b>4̂ down to 3̂</b>.`)}<p><b>Chordal 7ths resolve down</b>, especially in an upper voice.</p>
      <div class="lfigs">${errFig(H, U, k, "lt", "The leading tone in the soprano doesn't resolve")}${errFig(H, U, k, "sev", "The chordal 7th doesn't resolve down")}</div>` },
    { title: "Parallels and direct intervals", kick: "Keeping voices independent", keyed: "both", nokeys: true, render: (H, k, U) => `<ul><li>Avoid <b>parallel perfect unisons, octaves and 5ths</b>. Parallel 4ths between inner voices are fine, but not between the outer voices (they make parallel ⁶₄ chords).</li>
      <li><b>Consecutive 5ths and octaves</b> by contrary motion are avoided too (though often allowed at cadences).</li>
      <li>Avoid <b>direct</b> (hidden) 5ths and octaves: the outer voices move the same way into a P5 or P8 with a leap in the soprano. It sounds like parallels.</li></ul>
      <div class="lfigs">${errFig(H, U, k, "par5", "Parallel 5ths")}${errFig(H, U, k, "par8", "Parallel octaves")}${errFig(H, U, k, "dir", "Direct 5th or octave")}</div>` },
    { title: "Root-position triads", kick: "Easy steps", keyed: "both", nokeys: true, render: (H, k, U) => `<p>The main principle: <b>move each voice to the next chord tone by the smallest interval possible, favoring contrary motion.</b></p>
      <p class="note">In these examples, arrows show where each voice moves; a dashed line marks a common tone held in the same voice.</p>
      <div class="lfigs one">${sf(H, U, k, ["1", "4", "1", "5", "1"], "<b>Roots a 4th or 5th apart:</b> keep the common tone in the same voice; move the others to the nearest chord tones (keep chords complete).")}${sf(H, U, k, ["4", "5", "6"], "<b>Roots a 2nd apart:</b> move the upper voices in contrary motion to the bass. When the bass moves up a step, one voice may move in parallel 3rds (10ths) with it, doubling the 3rd of the second chord.")}${sf(H, U, k, ["1", "6", "4"], "<b>Roots a 3rd apart:</b> keep the two common tones; move the remaining voice to the nearest chord tone.")}</div>
      <p><b>The deceptive cadence (V–vi; V–VI in minor)</b> is the most common case of roots a 2nd apart, and it has its own doubling: <b>double the 3rd of vi</b> (scale degree 1̂). The leading tone rises to 1̂ as usual and 2̂ falls to 1̂, while the other upper voice moves down against the bass's step up from 5̂ to 6̂. Doubling the root of vi instead usually leads to parallel 5ths or octaves with the bass. In minor, the doubled 3rd of VI is required: it also keeps the leading tone from leaping an augmented 2nd down to ♭6̂.</p>` },
    { title: "Resolving V⁷", kick: "Five possibilities", keyed: "both", nokeys: true, render: (H, k, U) => `${BIG("chord", `A 7th chord resolving by root motion down a 5th (V⁷–I, ii⁷–V, V⁷/V–V) is the hardest progression to write without parallels.`)}<p>Its two tendency tones: the <b>7th</b> (resolve down by step) and the <b>3rd</b> (resolve up by step, always when it's in the soprano). Following them leads to five possibilities:</p>
      <div class="lfigs">${v7fig(H, U, k, "inc", "<b>Incomplete V⁷</b> (no 5th)")}${v7fig(H, U, k, "frus", "<b>Frustrated 3rd</b>: the leading tone, in an inner voice, drops to the 5th of I")}${v7fig(H, U, k, "trip", "<b>Tripled root</b> in I (no 5th)")}${v7fig(H, U, k, "dbl", "<b>Doubled root and 3rd</b> in I (no 5th)")}${v7fig(H, U, k, "par", "<b>Parallel 5ths</b>: the only way from complete V⁷ to complete I, so it's avoided")}</div>` },
    { title: "V⁷ in inversion, and vii°⁷", kick: "Follow the tendency tones", keyed: "both", nokeys: true, render: (H, k, U) => `${BIG("stairs", `<b>V⁶₅</b> and <b>V⁴₃</b> are easy to resolve by following the tendency tones.`)}<p><b>V⁴₂</b> is almost always followed by <b>I⁶</b>, because its 7th (in the bass) resolves down.</p>
      <div class="lfigs one">${sf(H, U, k, ["1", "565", "1"], "V⁶₅ – I")}${sf(H, U, k, ["1", "543", "1"], "V⁴₃ – I")}${sf(H, U, k, ["1", "542", "16"], "V⁴₂ – I⁶")}</div>
      ${k.mode === "minor" ? `<p>The <b>vii°⁷–i</b> progression has no complications in any position, since vii°⁷ has no perfect 5th. Resolve each tendency tone to the nearest chord tone, minding 7̂ and 4̂.</p><div class="lfigs">${sf(H, U, k, ["1", "77", "1"], "vii°⁷ – i")}${sf(H, U, k, ["16", "765", "1"], "vii°⁶₅ – i")}</div>` : `<p>Switch to a minor key to see <b>vii°⁷–i</b>: with no perfect 5th in vii°⁷, it resolves without complications in any position.</p>`}` },
    { title: "Quick check", kick: "Before the drills", render: (H) => [FACTS[6], FACTS[8], FACTS[16], FACTS[19]].map(([q, a, w, y]) => H.check(q, a, w, y)).join("") },
  ] };

  return {
    key: "silverapps-partwriting-v1", lesson, make, reference,
    modes: [{ id: "error", kicker: "Find the error" }, { id: "dtend", kicker: "Doubling and tendency tones" }, { id: "v7", kicker: "Resolving V⁷" }, { id: "princ", kicker: "Principles" }],
    topics: [],
  };
})();
window.FAM.quiz = [
  {"s": 1, "q": "In SATB writing, which two voices define the outer structure?", "a": "soprano and bass", "w": ["alto and tenor", "soprano and alto", "tenor and bass"], "hint": "Top and bottom.", "why": "Alto and tenor support from inside."},
  {"s": 2, "q": "Rhythm in a part-writing line should be…", "a": "simple, with durations equal to or longer than the beat", "w": ["as busy as possible", "all sixteenth notes", "syncopated throughout"], "hint": "Keep it plain.", "why": "The focus is on how lines move between chords."},
  {"s": 2, "q": "A part-writing melody should have…", "a": "mostly stepwise motion with a single climax", "w": ["many leaps and several peaks", "no high point", "only repeated notes"], "hint": "Conjunct contour.", "why": "One clear high point gives the line shape."},
  {"s": 2, "q": "Which leap should a voice avoid?", "a": "an augmented interval", "w": ["a minor 3rd", "a perfect 4th", "a major 2nd"], "hint": "Hard to sing.", "why": "7ths and leaps larger than an octave are avoided too."},
  {"s": 2, "q": "A leap larger than a perfect 4th should be approached and left…", "a": "in the opposite direction", "w": ["in the same direction", "by another leap", "by a repeated note"], "hint": "Balance the leap.", "why": "Change direction around a big leap."},
  {"s": 2, "q": "Smaller leaps in one direction should…", "a": "outline a triad", "w": ["form a 7th", "cover more than an octave", "include an augmented interval"], "hint": "G–E–C.", "why": "Consecutive leaps that spell a chord sound natural."},
  {"s": 3, "q": "Which chord member should never be doubled?", "a": "scale degree 7 (the leading tone)", "w": ["the root of I", "the 5th of IV", "the bass of a ⁶₄ chord"], "hint": "Both copies would want to resolve the same way.", "why": "Doubled leading tones resolve to parallel octaves."},
  {"s": 3, "q": "Which chord members must never be omitted?", "a": "the root and the 3rd", "w": ["the 5th and the 7th", "the soprano and alto", "only the 5th"], "hint": "They define the chord.", "why": "The 5th can sometimes be left out."},
  {"s": 3, "q": "Which of these should never happen in four-part writing?", "a": "two second-inversion (⁶₄) chords in a row", "w": ["a root-position chord after a ⁶₄", "a doubled bass in a ⁶₄ chord", "a passing ⁶₄ between two forms of the same chord"], "hint": "⁶₄ chords are unstable.", "why": "Each ⁶₄ needs a stable chord on either side (cadential, passing or pedal); two in a row are avoided."},
  {"s": 3, "q": "In a second-inversion triad, double…", "a": "the bass (the 5th)", "w": ["the 3rd", "the root", "nothing"], "hint": "⁶₄ chords.", "why": "The bass note of a ⁶₄ is doubled."},
  {"s": 3, "q": "Voice overlap happens when…", "a": "a voice moves past the note the neighboring voice just sang", "w": ["two voices sing the same note", "the bass leaps an octave", "a chord has no 5th"], "hint": "Hidden crossing between chords.", "why": "Listeners may follow the wrong line, especially between alto and tenor."},
  {"s": 4, "q": "Scale degree 7 in the soprano should resolve…", "a": "up by step to 1", "w": ["down by step to 6", "down a 3rd to 5", "up a 4th"], "hint": "The leading tone leads.", "why": "7 to 8 is the strongest tendency."},
  {"s": 4, "q": "A chordal 7th usually resolves…", "a": "down by step", "w": ["up by step", "by leap", "to the bass"], "hint": "It falls.", "why": "Especially in an upper voice."},
  {"s": 4, "q": "Scale degree 4 in a V⁷ chord tends to move…", "a": "down to 3", "w": ["up to 5", "up to 7", "down to 1"], "hint": "The chordal 7th of V⁷.", "why": "4 down to 3 resolves the dissonance."},
  {"s": 5, "q": "Parallel 4ths between the outer voices are avoided because they…", "a": "produce a string of ⁶₄ chords", "w": ["are augmented", "cross the voices", "double the leading tone"], "hint": "Fine between inner voices.", "why": "Between the outer voices they create unstable ⁶₄ sonorities."},
  {"s": 5, "q": "Direct (hidden) 5ths and octaves occur when…", "a": "the outer voices move the same way into a P5 or P8 with a leap in the soprano", "w": ["two voices sing in unison", "the bass holds a note", "the voices move in contrary motion"], "hint": "It sounds like parallels.", "why": "Similar motion into a perfect interval, with a soprano leap."},
  {"s": 5, "q": "Consecutive 5ths by contrary motion are…", "a": "avoided too, though often allowed at cadences", "w": ["always encouraged", "the same as parallel 3rds", "impossible"], "hint": "Opposite directions, still 5ths.", "why": "They still weaken independence."},
  {"s": 6, "q": "With roots a 4th or 5th apart, the main approach is to…", "a": "keep the common tone in the same voice and move the others to the nearest chord tones", "w": ["move every voice in parallel", "leap every voice", "drop the 3rd"], "hint": "One shared note.", "why": "Keep chords complete."},
  {"s": 6, "q": "With roots a 2nd apart, the upper voices should move…", "a": "in contrary motion to the bass", "w": ["in parallel with the bass", "by leaps of an octave", "nowhere"], "hint": "No common tones.", "why": "This avoids parallel 5ths and octaves."},
  {"s": 6, "q": "With roots a 3rd apart, the chords share…", "a": "two common tones", "w": ["no notes", "only the bass", "all three notes"], "hint": "I and vi share two notes.", "why": "Keep both common tones and move the third voice."},
  {"s": 7, "q": "Resolving a complete V⁷ to a complete I is only possible with…", "a": "parallel 5ths, so it's avoided", "w": ["a frustrated leading tone", "the 7th going up", "a tripled root"], "hint": "Something has to give.", "why": "The other four options drop a 5th or let a tendency tone move elsewhere."},
  {"s": 7, "q": "A frustrated leading tone is…", "a": "scale degree 7 in an inner voice dropping to the 5th of I", "w": ["scale degree 7 in the soprano rising to 1", "a doubled 7th", "scale degree 7 in the bass"], "hint": "Allowed only in an inner voice.", "why": "It lets the I chord stay complete."},
  {"s": 7, "q": "When V⁷ resolves to I, the 3rd of V⁷ resolves…", "a": "up by step", "w": ["down by step", "by leap", "to the 7th"], "hint": "It's the leading tone.", "why": "Always when it's in the soprano."},
  {"s": 8, "q": "V⁴₂ is almost always followed by…", "a": "I⁶", "w": ["I in root position", "V", "IV"], "hint": "The 7th is in the bass.", "why": "The bass falls by step, giving I⁶."},
  {"s": 8, "q": "vii⁷ resolves without complications because it has…", "a": "no perfect 5th", "w": ["no 3rd", "a doubled root", "no leading tone"], "hint": "Nothing to move in parallel 5ths.", "why": "It can resolve in any position."}
];
