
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
  // ===== More About Intervals: lesson only (practice: the Interval drills). Follows "Intervals: What, Why and How".
  // Consonance, melodic/harmonic, half step vs. 2nd, non-adjacent intervals (Over the Rainbow), compound intervals and extensions,
  // intervals above the tonic in major and minor scales, interval inversion (the rule of nine). Engine: build/harmony/engine.js =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const FU = `<p class="note lcite fair-use" data-fair-use></p>`;
  // interval name from two spelled notes: number from letters, quality from half steps
  const BASE = [0, 2, 4, 5, 7, 9, 11], PERF = new Set([0, 3, 4]);
  function ivName(H, lo, hi) {
    const [st, se] = H.ivl(lo, hi), d = se - (BASE[st % 7] + 12 * Math.floor(st / 7)), num = st + 1;
    const q = PERF.has(st % 7) ? ({ "-2": "dd", "-1": "d", 0: "P", 1: "A", 2: "AA" })[d] : ({ "-2": "d", "-1": "m", 0: "M", 1: "A" })[d];
    return { q: q || "?", num, short: (q || "?") + num };
  }
  const QW = { P: "perfect", M: "major", m: "minor", A: "augmented", d: "diminished" };
  const ord = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
  const longName = iv => iv.num === 1 ? `${QW[iv.q]} unison` : iv.num === 8 && iv.q === "P" ? "octave" : `${QW[iv.q]} ${ord(iv.num)}`;
  const score = (bars, o = {}) => ({ type: "score", clefs: [o.clef || "treble"], time: o.time || null, vf: o.vf || "C", sig: o.sig || {}, bpm: o.bpm || 90, final: !!o.final, minBar: o.minBar || 70, scale: o.scale, bars: bars.map(v => ({ t: [v] })) });
  const N = (k, d = "w", x = {}) => Object.assign({ k: Array.isArray(k) ? k : [k], d }, x);

  // step 1: consonant and dissonant intervals above C4, harmonic
  const CONS = [["Perfect consonances", [["C5", "P8"], ["G4", "P5"], ["C4", "P1"]]], ["Imperfect consonances", [["E4", "M3"], ["E♭4", "m3"], ["A4", "M6"], ["A♭4", "m6"]]],
    ["Dissonances", [["D♭4", "m2"], ["D4", "M2"], ["B♭4", "m7"], ["B4", "M7"], ["F♯4", "A4 (tritone)"]]]];
  const consSpec = () => score(CONS.map(([, ivs]) => ivs.map(([t, lab]) => N(["C4", t], "w", { ly: lab }))), { minBar: 60 });

  // step 4: Over the Rainbow, first phrase, in C (Harold Arlen and E. Y. Harburg, 1939); the hidden stepwise line is circled
  const HL = { hl: true, color: "#B3261E" };
  const RAIN = [[N("C4", "h"), N("C5", "h", HL)], [N("B4", "q", HL), N("G4", "8"), N("A4", "8"), N("B4", "q"), N("C5", "q")], [N("C4", "h"), N("A4", "h", HL)], [N("G4", "w", HL)]];
  const rainSpec = () => score(RAIN, { time: "4/4", bpm: 80, final: false, minBar: 90 });

  // step 5: simple vs compound, and a C9 chord voiced two ways
  const compSpec = () => score([[N(["C4", "D4"], "w", { ly: "M2" })], [N(["C4", "D5"], "w", { ly: "M9" })], [N(["C4", "E5"], "w", { ly: "M10" })], [N(["C4", "G5"], "w", { ly: "P12" })]], { minBar: 70 });
  const ninthSpec = () => score([[N(["C4", "E4", "G4", "B♭4", "D5"], "w", { ly: "stacked" })], [N(["C4", "D4", "E4", "B♭4"], "w", { ly: "close" })]], { minBar: 90 });

  // step 6: intervals above the tonic in each scale
  const SC = { tonic: "C", type: "major" }, TONICS = ["C", "G", "D", "A", "E", "F", "B♭", "E♭", "A♭"];
  function scaleNotes(H) {
    const k = H.key(SC.tonic, SC.type === "major" ? "major" : "minor"), s = k.scale.slice();
    if (SC.type === "harmonic" || SC.type === "melodic") s[6] = H.up(s[6], 0, 1);
    if (SC.type === "melodic") s[5] = H.up(s[5], 0, 1);
    const t = s[0], base = H.midi(t) >= 72 ? -1 : 0, out = s.map(n => H.N(n.l, n.a, n.o + base)); out.push(H.N(t.l, t.a, t.o + base + 1));
    return out;
  }
  const scSpec = H => { const ns = scaleNotes(H); return score([ns.map((n, i) => N(H.nmO(n), "w", { ly: i ? ivName(H, ns[0], n).short : "1", color: [1, 3, 4].includes(i) ? "#2E7D32" : [2, 5, 6].includes(i) ? "#B3261E" : undefined }))], { minBar: 480 }); };
  const SCN = { major: "major", natural: "natural minor", harmonic: "harmonic minor", melodic: "melodic minor (ascending)" };
  const scHTML = () => `<div class="toy" id="i2Sc"><div class="toy-row"><label>Tonic <select id="i2Ton">${TONICS.map(t => `<option ${t === SC.tonic ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      <div class="toy-row" role="group" aria-label="Scale">${Object.entries(SCN).map(([v, l]) => `<button type="button" class="play" data-i2s="${v}" aria-pressed="${SC.type === v}">${l}</button>`).join("")}</div>
      <button type="button" class="play" id="i2ScPlay">▶ Play</button></div>
    <div class="staff" id="i2ScStaff" style="width:100%"></div><p class="small" id="i2ScSay" aria-live="polite" style="margin:0"></p></div>`;

  // step 7: inversion explorer, intervals above F4
  const INV = [["G4", "M2"], ["A♭4", "m3"], ["A4", "M3"], ["B♭4", "P4"], ["B4", "A4"], ["C5", "P5"], ["D♭5", "m6"], ["D5", "M6"], ["E♭5", "m7"], ["E5", "M7"]];   // above F4, so both inversions sit on the staff
  const IV = { i: 2 };
  const invHTML = () => `<div class="toy" id="i2Inv"><div class="toy-row"><label>Interval above F <select id="i2InvSel">${INV.map(([t, l], i) => `<option value="${i}" ${i === IV.i ? "selected" : ""}>${l} (F–${t.slice(0, -1)})</option>`).join("")}</select></label>
      <button type="button" class="play" id="i2InvPlay">▶ Play</button></div>
    <p class="small" style="margin:6px 0 0">Drag either note into the empty bar. The lower note goes up an octave; the upper note goes down one.</p>
    <div class="staff i2-drag" id="i2InvStaff" style="width:100%"></div>
    <div class="toy-row"><button type="button" class="play" id="i2InvLo"></button><button type="button" class="play" id="i2InvHi"></button><button type="button" class="play" id="i2InvReset">Start over</button></div>
    <p id="i2InvSay" aria-live="polite" style="margin:0"></p></div>`;

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Consonant and dissonant", kick: "How an interval sounds", render: (H, k, U) => `<p>Play C and G together and the sound sits still. Play C and D♭ together and it rubs. That difference has a name: <b>consonance</b> (stable, at rest) and <b>dissonance</b> (tense, wanting to move).</p>
      <p>The <b>perfect consonances</b> are the unison, the octave and the 5th. They blend so completely that they can sound almost like one note. The <b>imperfect consonances</b>, 3rds and 6ths, are stable too, but sweeter and fuller, which is why so much harmony is built from them. Everything else is <b>dissonant</b>: 2nds, 7ths, and the tritone (the augmented 4th or diminished 5th).</p>`
      + U.fig(consSpec(), "Above C: perfect consonances, imperfect consonances, dissonances.", { play: { chords: CONS.flatMap(([, ivs]) => ivs.map(([t]) => t === "C4" ? [60] : [60, H.midi(H.parse(t))])), gap: 1.1 } })
      + `<p>The perfect 4th is the odd one out. On its own it sounds open and consonant, but in common-practice harmony a 4th above the bass is treated as a dissonance. That's why a ⁶₄ chord usually resolves.</p>
      <p>Dissonant doesn't mean wrong. It means unstable. A dominant 7th chord is full of dissonance, and that's exactly what pushes it toward home.</p>`
      + H.check("Which of these is a dissonance?", "a major 7th", ["a perfect 5th", "a minor 6th", "a major 3rd"], "2nds, 7ths and the tritone are dissonant; 3rds and 6ths are imperfect consonances.")
      + H.check("Which pair are both imperfect consonances?", "a minor 3rd and a major 6th", ["a perfect 5th and an octave", "a major 2nd and a minor 7th", "a perfect 4th and a tritone"], "3rds and 6ths, major or minor.") },

    { title: "Melodic and harmonic", kick: "One after the other, or together", render: (H, k, U) => `${BIG("note", `The same two notes can be heard two ways.`)}<p>Sung one after the other, C then E is a <b>melodic</b> interval. Played at once, it's a <b>harmonic</b> interval. The name doesn't change: it's a major 3rd either way.</p>`
      + U.fig(score([[N("C4", "h", { ly: "melodic" }), N("E4", "h")], [N(["C4", "E4"], "w", { ly: "harmonic" })]], { minBar: 90 }), "A major 3rd, melodic (one note at a time), then harmonic (together).", { play: { chords: [[60], [64], [60, 64]], gap: .8 } })
      + `<p>What changes is how strongly you feel consonance and dissonance. A melodic 2nd is just a step, the most ordinary move a tune can make. A harmonic 2nd is a clash. Melody uses intervals as motion; harmony uses them as color.</p>`
      + H.check("A singer moves from G up to B. That's…", "a melodic interval", ["a harmonic interval", "a compound interval", "an inversion"], "One note after the other.") },

    { title: "Half steps, whole steps and 2nds", kick: "Two ways of naming a step", render: (H, k, U) => `${BIG("stairs", `“Half step” and “whole step” measure distance on the keyboard: 1 key and 2 keys.`)}<p>“Minor 2nd” and “major 2nd” name spelled intervals, so they also count letters.</p>
      <p>Most of the time they match. E up to F is a half step and a minor 2nd; C up to D is a whole step and a major 2nd. But a half step can also be spelled with one letter: C to C♯ is an <b>augmented unison</b>.</p>`
      + U.fig(score([[N("E4", "h", { ly: "m2" }), N("F4", "h")], [N("C4", "h", { ly: "A1" }), N("C♯4", "h")], [N("C4", "h", { ly: "M2" }), N("D4", "h")]], { minBar: 80 }), "Two half steps, a minor 2nd and an augmented unison, then a whole step, a major 2nd.", { play: { chords: [[64], [65], [60], [61], [60], [62]], gap: .55 } })
      + `<p>So every minor 2nd is a half step, but not every half step is a minor 2nd. In a scale, where each letter is used once, the steps are always 2nds, so “half step” and “minor 2nd” can be used interchangeably there.</p>`
      + H.check("C up to C♯ is a half step. What is the interval called?", "an augmented unison", ["a minor 2nd", "a diminished 2nd", "a major 2nd"], "Same letter, one half step apart: an augmented unison. A minor 2nd needs two letters (C–D♭).") },

    { title: "Intervals across a melody", kick: "Notes that aren't next to each other", render: (H, k, U) => `${BIG("spark", `“Somewhere over the rainbow” opens with an octave leap, from C up to C (shown here in C).`)}<p>Then the tune drifts down to G and climbs back up to C before leaping from the same low C to A.</p>`
      + U.fig(rainSpec(), "Harold Arlen and E. Y. Harburg, “Over the Rainbow” (1939), the opening phrase, shown in C. Circled: the notes that make a hidden stepwise line.")
      + `<figure class="lfig"><audio controls preload="none" src="assets/audio/over-the-rainbow-garland.mp3" style="width:100%"></audio><figcaption>Judy Garland, “Over the Rainbow,” from <i>The Wizard of Oz</i> (1939), the first phrase. The recording is in A♭ major; the example above is shown in C.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>`
      + `<p>The ear doesn't only connect notes that sit side by side. It hears intervals across a gap, too.</p>
      <p>Compare the two leaps. Both start on the same low C: the first goes up an octave, the second only a 6th. The second reach falls short of the first, and that's part of why the phrase sounds like it's settling.</p>
      <p>Now follow the high points: C, then B, then A, then G at the end. Spread across four bars, the peaks walk down a scale, step by step. Nobody sings that line as a line, but you hear it. It gives the phrase its direction under all the leaping.</p>`
      + FU },

    { title: "Simple and compound intervals", kick: "Bigger than an octave", render: (H, k, U) => `${BIG("ruler", `An interval an octave or smaller is <b>simple</b>.`)}<p>Anything larger is <b>compound</b>: a 9th is a 2nd plus an octave, a 10th a 3rd plus an octave. To find the simple interval inside a compound one, subtract 7. Not 8: the octave's two notes share one count.</p>`
      + U.fig(compSpec(), "A major 2nd, then the same notes an octave apart (a major 9th); a major 10th; a perfect 12th.", { play: { chords: [[60, 62], [60, 74], [60, 76], [60, 79]], gap: 1.1 } })
      + tbl("Compound intervals and their simple equivalents", ["Compound", "Simple", "In chord symbols"], [["9th", "2nd", "9 (C9, Cadd9)"], ["10th", "3rd", "(the 3rd itself)"], ["11th", "4th", "11 (C11, Cm11)"], ["12th", "5th", "(the 5th itself)"], ["13th", "6th", "13 (C13)"]])
      + `<p>Chord extensions are named this way. Stack 3rds above a 7th chord and the next notes are the 9th, 11th and 13th. In a C9 chord the D is the 9th, and it stays the 9th wherever the pianist puts it. Played right next to the C, it's a 2nd on the page and still a 9th in the chord.</p>`
      + U.fig(ninthSpec(), "C9 two ways: stacked in 3rds (C E G B♭ D), and in close position with the D just above the C (and no G).", { play: { chords: [[60, 64, 67, 70, 74], [60, 62, 64, 70]], gap: 1.6 } })
      + H.check("What is the simple form of a compound 11th?", "a 4th", ["a 3rd", "a 5th", "a 2nd"], "11 − 7 = 4.")
      + H.check("In a C9 chord the D is played just above the C. What is it called in the chord?", "the 9th", ["the 2nd", "the 11th", "an added tone"], "Extensions keep their names in any octave.") },

    { title: "Intervals in scales", kick: "Measured from the tonic", render: () => `${BIG("stairs", `A major or minor scale has seven notes, one on each letter, starting from the tonic.`)}<p>Measure each note against the tonic and a pattern shows up. Three intervals never change: every major and minor scale has a <b>major 2nd</b>, a <b>perfect 4th</b> and a <b>perfect 5th</b> above the tonic (green below). The 3rd, 6th and 7th (red) are where the scales differ.</p>
      ${scHTML()}
      ${tbl("Intervals above the tonic", ["Scale", "3rd", "6th", "7th"], [["Major", "M3", "M6", "M7"], ["Natural minor", "m3", "m6", "m7"], ["Harmonic minor", "m3", "m6", "M7"], ["Melodic minor, ascending", "m3", "M6", "M7"]])}
      <p>The 3rd decides major or minor. The 6th and 7th move around inside minor, depending on which form is used. Scales get a unit of their own later, where the <a href="major-and-minor-scales-lesson.html">Major and Minor Scales</a> lesson builds each one step by step.</p>`,
      after: (root, H, k, tools) => {
        const box = root.querySelector("#i2Sc"); if (!box) return;
        const draw = () => { tools.drawStaff(box.querySelector("#i2ScStaff"), scSpec(H)); const ns = scaleNotes(H);
          box.querySelector("#i2ScSay").textContent = `${SC.tonic} ${SCN[SC.type]}: ` + ns.slice(1, 7).map(n => `${H.nm(n)} ${ivName(H, ns[0], n).short}`).join(", ") + "."; };
        box.addEventListener("click", e => { const b = e.target.closest("[data-i2s]"); if (b) { SC.type = b.dataset.i2s; box.querySelectorAll("[data-i2s]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); draw(); }
          if (e.target.closest("#i2ScPlay")) tools.play({ chords: scaleNotes(H).map(n => [H.midi(n)]), gap: .4 }); });
        box.querySelector("#i2Ton").onchange = e => { SC.tonic = e.target.value; draw(); };
        draw();
      } },

    { title: "Inverting intervals", kick: "The rule of nine", render: H => `<p>Take C up to E, a 3rd, and move the C up an octave. Now it's E up to C: a 6th. That's <b>inversion</b>: the lower note goes above the upper one (or the upper below the lower).</p>
      <div class="i2-invchart">${tbl("Numbers", ["Interval", "Inverts to"], [["unison", "octave"], ["2nd", "7th"], ["3rd", "6th"], ["4th", "5th"], ["5th", "4th"], ["6th", "3rd"], ["7th", "2nd"], ["octave", "unison"]])}
      ${tbl("Qualities", ["Interval", "Inverts to"], [["major", "minor"], ["minor", "major"], ["perfect", "perfect"], ["augmented", "diminished"], ["diminished", "augmented"]])}</div>
      ${invHTML()}
      <h3>The rule of nine</h3>
      <p>The two numbers always add up to <b>nine</b>. A 2nd inverts to a 7th, a 3rd to a 6th, a 4th to a 5th, a unison to an octave. The quality flips too: major becomes minor, augmented becomes diminished, and perfect stays perfect. The half steps add up to 12, since the two intervals together fill one octave.</p>
      ${tbl("Inversion", ["Interval", "Inverts to", "Check"], [["M3 (4 half steps)", "m6 (8)", "3 + 6 = 9"], ["m7 (10)", "M2 (2)", "7 + 2 = 9"], ["P4 (5)", "P5 (7)", "4 + 5 = 9"], ["A4 (6)", "d5 (6)", "4 + 5 = 9"]])}
      <p>This saves work. A 6th or a 7th is hard to count; its inversion, a 3rd or a 2nd, is easy. Name the small one, then flip it: C up to B♭? B♭ up to C is a major 2nd, so C up to B♭ is a minor 7th.</p>`
      + H.check("What does a minor 3rd invert to?", "a major 6th", ["a minor 6th", "a major 7th", "a perfect 5th"], "3 + 6 = 9, and minor becomes major.")
      + H.check("What does an augmented 4th invert to?", "a diminished 5th", ["an augmented 5th", "a perfect 5th", "a diminished 4th"], "4 + 5 = 9, and augmented becomes diminished. Both are tritones.")
      + H.check("A perfect 5th inverts to…", "a perfect 4th", ["a perfect 5th", "a major 4th", "a diminished 4th"], "Perfect stays perfect; 5 + 4 = 9."),
      after: (root, H, k, tools) => {
        const box = root.querySelector("#i2Inv"); if (!box) return;
        const staff = box.querySelector("#i2InvStaff");
        const an = iv => (/^[aeiou]/.test(longName(iv)) ? "an " : "a ") + longName(iv);
        // IV.mv: null (nothing moved yet), "lo" (C taken up an octave) or "hi" (the upper note taken down an octave)
        const cur = () => { const lo = H.parse("F4"), hi = H.parse(INV[IV.i][0]);
          const inv = IV.mv === "lo" ? [hi, H.N(lo.l, lo.a, lo.o + 1)] : IV.mv === "hi" ? [H.N(hi.l, hi.a, hi.o - 1), lo] : null;
          return { lo, hi, a: ivName(H, lo, hi), inv, b: inv && ivName(H, inv[0], inv[1]) }; };
        const draw = () => { const c = cur();
          tools.drawStaff(staff, score([[N(["F4", H.nmO(c.hi)], "w", { sym: c.a.short })], [c.inv ? N(c.inv.map(H.nmO), "w", { sym: c.b.short, color: "#B3261E" }) : N([], "w")]], { minBar: 130 }));
          const hn = H.nm(c.hi);
          box.querySelector("#i2InvLo").textContent = `Move F up an octave`; box.querySelector("#i2InvHi").textContent = `Move ${hn} down an octave`;
          box.querySelector("#i2InvSay").innerHTML = !c.inv ? `F up to ${hn} is <b>${an(c.a)}</b>. Move one of the notes to invert it.`
            : `F up to ${hn} is <b>${an(c.a)}</b>. ${H.nm(c.inv[0])} up to ${H.nm(c.inv[1])} is <b>${an(c.b)}</b>. ${c.a.num} + ${c.b.num} = 9.`;
          const f1 = staff.querySelector(".vf-stavenote"); if (f1) f1.querySelectorAll(".vf-notehead").forEach(h => h.style.cursor = "grab"); if (c.inv) arrows(); };
        // arrows from bar 1 to bar 2: grey for the note that stays, red for the note that jumps an octave
        const arrows = () => {
          const svg = staff.querySelector("svg"), sn = staff.querySelectorAll(".vf-stavenote"); if (!svg || sn.length < 2) return;
          const heads = el => [...el.querySelectorAll(".vf-notehead")].map(h => h.getBBox()).sort((p, q) => q.y - p.y);   // bottom first
          const [a, b] = [heads(sn[0]), heads(sn[1])]; if (a.length < 2 || b.length < 2) return;
          const NS = "http://www.w3.org/2000/svg", mk = (t, at, par) => { const e = document.createElementNS(NS, t); for (const k in at) e.setAttribute(k, at[k]); (par || svg).appendChild(e); return e; };
          const g = mk("g", { "pointer-events": "none", "aria-hidden": "true" }), defs = mk("defs", {}, g);
          const col = { stay: "#6B6B6B", jump: "#B3261E" };
          Object.entries(col).forEach(([k, v]) => { const m = mk("marker", { id: "i2ah-" + k, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto-start-reverse" }, defs); mk("path", { d: "M0 0 L10 5 L0 10 z", fill: v }, m); });
          const cy = r => r.y + r.height / 2;
          // IV.mv "lo": bottom note of bar 1 jumps to the top of bar 2; top note stays (bottom of bar 2). "hi": the reverse.
          const [jFrom, jTo, sFrom, sTo] = IV.mv === "lo" ? [a[0], b[1], a[1], b[0]] : [a[1], b[0], a[0], b[1]];
          const nb = [sn[0].getBBox(), sn[1].getBBox()], x1 = () => nb[0].x + nb[0].width + 6, x2 = () => nb[1].x - 6;   // whole chord boxes, so arrows clear accidentals and offset 2nds
          mk("path", { d: `M${x1(sFrom)} ${cy(sFrom)} L${x2(sTo)} ${cy(sTo)}`, stroke: col.stay, "stroke-width": 1.6, "stroke-dasharray": "5 4", fill: "none", "marker-end": "url(#i2ah-stay)" }, g);
          const mx = (x1(jFrom) + x2(jTo)) / 2, bend = IV.mv === "lo" ? Math.min(cy(jFrom), cy(jTo)) - 14 : Math.max(cy(jFrom), cy(jTo)) + 14;
          mk("path", { d: `M${x1(jFrom)} ${cy(jFrom)} Q${mx} ${bend} ${x2(jTo)} ${cy(jTo)}`, stroke: col.jump, "stroke-width": 2, fill: "none", "marker-end": "url(#i2ah-jump)" }, g);
          const lab = (x, y, t, c, anchor) => { const e = mk("text", { x, y, "text-anchor": anchor || "middle", "font-size": 12, "font-family": "'Barlow Condensed', sans-serif", "font-weight": 700, fill: c }, g); e.textContent = t; };
          lab(mx, IV.mv === "lo" ? bend - 2 : bend + 12, IV.mv === "lo" ? "up an octave" : "down an octave", col.jump);
          lab(x2() - 24, cy(sFrom) + (IV.mv === "lo" ? 15 : -6), "stays", col.stay, "end");
          try { const bb = svg.getBBox(); svg.setAttribute("viewBox", `${bb.x - 4} ${bb.y - 6} ${bb.width + 8} ${bb.height + 12}`); } catch (e) {}
        };
        const playIt = () => { const c = cur(), ch = [[65, H.midi(c.hi)]]; if (c.inv) ch.push(c.inv.map(n => H.midi(n))); tools.play({ chords: ch, gap: 1.2 }); };
        const move = w => { IV.mv = w; draw(); playIt(); };
        box.querySelector("#i2InvSel").onchange = e => { IV.i = +e.target.value; IV.mv = null; draw(); };
        box.querySelector("#i2InvPlay").onclick = playIt;
        box.querySelector("#i2InvLo").onclick = () => move("lo");
        box.querySelector("#i2InvHi").onclick = () => move("hi");
        box.querySelector("#i2InvReset").onclick = () => { IV.mv = null; draw(); };
        // drag: grab a notehead in the first bar, drop it anywhere right of that chord
        let drag = null;
        staff.addEventListener("pointerdown", e => {
          const svg = staff.querySelector("svg"), first = staff.querySelector(".vf-stavenote"); if (!svg || !first) return;
          const heads = [...first.querySelectorAll(".vf-notehead")].map(h => ({ h, r: h.getBoundingClientRect() }));
          const hit = heads.map(o => ({ ...o, d: Math.hypot(e.clientX - (o.r.left + o.r.width / 2), e.clientY - (o.r.top + o.r.height / 2)) })).sort((a, b) => a.d - b.d)[0];
          if (!hit || hit.d > 22) return;
          const top = heads.reduce((m, o) => o.r.top < m.r.top ? o : m, heads[0]);
          const ghost = hit.h.cloneNode(true); ghost.setAttribute("opacity", ".6"); ghost.style.pointerEvents = "none"; svg.appendChild(ghost);
          const k = svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal.width / svg.getBoundingClientRect().width : 1;
          drag = { which: hit === top ? "hi" : "lo", x0: e.clientX, y0: e.clientY, k, ghost, edge: first.getBoundingClientRect().right + 12 };
          staff.setPointerCapture(e.pointerId); e.preventDefault(); });
        staff.addEventListener("pointermove", e => { if (!drag) return; drag.ghost.setAttribute("transform", `translate(${(e.clientX - drag.x0) * drag.k} ${(e.clientY - drag.y0) * drag.k})`); });
        const end = e => { if (!drag) return; const d = drag; drag = null; d.ghost.remove(); if (e.type === "pointerup" && e.clientX > d.edge) move(d.which); };
        staff.addEventListener("pointerup", end); staff.addEventListener("pointercancel", end);
        draw();
      } },

    { title: "Practice", kick: "Naming and writing intervals", render: () => `<p>The <a href="intervals.html"><b>Interval drills</b></a> practice naming intervals, writing a note a given interval above or below, and counting half steps. For the basics of size and quality, go back to <a href="intervals-what-why-how.html">Intervals: What, Why and How</a>.</p>` },
  ] };
  return { key: "silverapps-intervals2-v1", lesson, make: () => null, reference: () => "", modes: [], topics: [] };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "Which group lists only perfect consonances?", "a": "unisons, octaves and 5ths", "w": ["3rds and 6ths", "2nds and 7ths", "4ths and tritones"], "hint": "These blend so completely they can almost sound like one note.", "why": "Unison, octave and 5th are the perfect consonances. 3rds and 6ths are imperfect consonances."}, {"s": 1, "q": "Why does a ⁶₄ chord usually resolve?", "a": "A 4th above the bass is treated as a dissonance", "w": ["It has no 3rd", "It contains a tritone", "It's always out of tune"], "hint": "The perfect 4th is the odd one out.", "why": "On its own a 4th sounds open, but in common-practice harmony a 4th above the bass counts as dissonant."}, {"s": 2, "q": "A pianist plays C and D at the same time. That's a…", "a": "harmonic 2nd, heard as a clash", "w": ["melodic 2nd, heard as a step", "harmonic 3rd", "melodic 9th"], "hint": "At the same time means harmonic.", "why": "Played together, the 2nd is harmonic, and a harmonic 2nd sounds like a clash. One after the other, it would just be a step."}, {"s": 3, "q": "E up to F is…", "a": "a half step and a minor 2nd", "w": ["a whole step and a major 2nd", "a half step and an augmented unison", "a whole step and a minor 2nd"], "hint": "There's no black key between E and F, and the letters are next to each other.", "why": "One key apart (half step), with two different letter names (a 2nd)."}, {"s": 4, "q": "A melody's high points, spread over four bars, are C, B, A and G. What do they form?", "a": "a hidden line descending by step", "w": ["an octave leap", "a chord", "a repeated note"], "hint": "Follow the peaks from bar to bar.", "why": "Spread across four bars, the peaks walk down a scale."}, {"s": 5, "q": "What simple interval is inside a 10th?", "a": "a 3rd", "w": ["a 2nd", "a 4th", "a 5th"], "hint": "Subtract 7, not 8.", "why": "10 − 7 = 3. The octave's two notes share one count."}, {"s": 5, "q": "In a C9 chord, the D is the 9th. If the pianist plays it right next to C, what is it called in the chord symbol?", "a": "still the 9th", "w": ["the 2nd", "the 3rd", "the 11th"], "hint": "Chord extensions keep their names wherever they're placed.", "why": "It stays the 9th wherever the pianist puts it."}, {"s": 6, "q": "Which intervals above the tonic are the same in every major and minor scale?", "a": "major 2nd, perfect 4th, perfect 5th", "w": ["major 3rd, major 6th, major 7th", "minor 3rd, perfect 5th, minor 7th", "perfect 4th, minor 6th, major 7th"], "hint": "They're colored green in the table.", "why": "Every major and minor scale has M2, P4 and P5 above its tonic. The 3rd, 6th and 7th vary."}, {"s": 6, "q": "Which interval above the tonic decides whether a scale is major or minor?", "a": "the 3rd", "w": ["the 2nd", "the 5th", "the octave"], "hint": "The 6th and 7th move around inside minor; this one doesn't.", "why": "Major scales have a major 3rd above the tonic; minor scales have a minor 3rd."}, {"s": 7, "q": "A minor 6th inverts to a…", "a": "major 3rd", "w": ["minor 3rd", "major 6th", "perfect 4th"], "hint": "The numbers add up to nine, and the quality flips.", "why": "6 + 3 = 9, and minor becomes major."}, {"s": 7, "q": "An augmented 4th inverts to a…", "a": "diminished 5th", "w": ["augmented 5th", "perfect 5th", "diminished 4th"], "hint": "Augmented and diminished swap.", "why": "4 + 5 = 9, and augmented becomes diminished. Both are 6 half steps."}, {"s": 7, "q": "C up to B♭ is hard to count. Use inversion: B♭ up to C is a major 2nd. So C up to B♭ is a…", "a": "minor 7th", "w": ["major 7th", "minor 2nd", "diminished 7th"], "hint": "Flip the number (2 → 7) and the quality (major → minor).", "why": "The inversion of a major 2nd is a minor 7th."}, {"s": 1, "q": "Which intervals are the imperfect consonances?", "a": "3rds and 6ths", "w": ["4ths and 5ths", "2nds and 7ths", "unisons and octaves"], "hint": "Sweeter and fuller.", "why": "3rds and 6ths are stable but warmer than the perfect consonances."}, {"s": 1, "q": "Which interval is a dissonance?", "a": "the tritone", "w": ["the octave", "the major 6th", "the perfect 5th"], "hint": "Augmented 4th or diminished 5th.", "why": "2nds, 7ths and the tritone are the dissonances."}, {"s": 1, "q": "How is the perfect 4th treated in common-practice harmony?", "a": "as a dissonance when it's above the bass", "w": ["always as a perfect consonance", "always as an imperfect consonance", "as an octave"], "hint": "The odd one out.", "why": "On its own it sounds open, but a 4th above the bass is treated as dissonant."}, {"s": 2, "q": "A singer moves from G up to B. That's…", "a": "a melodic major 3rd", "w": ["a harmonic major 3rd", "a melodic minor 3rd", "a harmonic minor 3rd"], "hint": "One note after the other.", "why": "Sung in turn, it's a melodic interval; G–B is a major 3rd."}, {"s": 2, "q": "Does an interval's name change between melodic and harmonic?", "a": "no: C–E is a major 3rd either way", "w": ["yes: harmonic intervals are one size larger", "yes: melodic intervals are always minor", "only for 2nds"], "hint": "Only the effect changes.", "why": "The name stays; consonance and dissonance are felt more strongly in harmony."}, {"s": 3, "q": "C up to C♯ is a half step. What is the interval called?", "a": "an augmented unison", "w": ["a minor 2nd", "a diminished 2nd", "a major 2nd"], "hint": "Count the letters: just one.", "why": "Same letter, a half step apart: an augmented unison."}, {"s": 3, "q": "Is every half step a minor 2nd?", "a": "no: C to C♯, on a single letter, is an augmented unison", "w": ["yes, always", "only in minor keys", "only on black keys"], "hint": "Spelling counts letters.", "why": "Every minor 2nd is a half step, but not every half step is a minor 2nd."}, {"s": 4, "q": "A melody leaps up an octave from low C, and later leaps up from the same C by a 6th. How does the second reach compare with the first?", "a": "it falls a 3rd short of the first", "w": ["it lands on the same high note", "it goes higher", "it moves in the opposite direction"], "hint": "An octave is an 8th.", "why": "A 6th is a 3rd smaller than an octave, so the second high note is lower."}, {"s": 5, "q": "To find the simple interval inside a compound one, you subtract…", "a": "7", "w": ["8", "12", "2"], "hint": "The octave's two notes share one count.", "why": "A 10th minus 7 is a 3rd; a 9th minus 7 is a 2nd."}, {"s": 5, "q": "An 11th is a compound…", "a": "4th", "w": ["3rd", "5th", "6th"], "hint": "Subtract 7.", "why": "11 − 7 = 4: the 11th is a 4th plus an octave."}, {"s": 6, "q": "In a scale like C–D–E–F–G–A–B, what intervals above the tonic do the 3rd, 6th and 7th make?", "a": "major 3rd, major 6th, major 7th", "w": ["minor 3rd, minor 6th, minor 7th", "major 3rd, minor 6th, minor 7th", "perfect 3rd, perfect 6th, perfect 7th"], "hint": "Major has all major intervals.", "why": "C major: E is M3, A is M6, B is M7."}, {"s": 7, "q": "Inverted interval numbers always add up to…", "a": "nine", "w": ["eight", "seven", "twelve"], "hint": "The rule of nine.", "why": "A 2nd inverts to a 7th, a 3rd to a 6th: 2 + 7 = 3 + 6 = 9."}, {"s": 7, "q": "A perfect 5th inverts to a…", "a": "perfect 4th", "w": ["perfect 5th", "diminished 4th", "major 4th"], "hint": "Perfect stays perfect.", "why": "5 inverts to 4 (rule of nine), and perfect stays perfect."}, {"s": 7, "q": "A major 2nd inverts to a…", "a": "minor 7th", "w": ["major 7th", "minor 6th", "major 6th"], "hint": "Major becomes minor.", "why": "2 + 7 = 9, and major becomes minor."}];
