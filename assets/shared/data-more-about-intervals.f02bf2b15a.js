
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
  // ===== Intervals: lesson only (practice: the Interval drills). Follows "Intervals: Introduction".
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

    { title: "Intervals across a melody", kick: "Notes that aren't next to each other", render: (H, k, U) => `${BIG("spark", `Melodies leap as well as step, and every leap is measured the same way: count the letters from one note to the next, however far apart they are.`)}<p>“Somewhere over the rainbow” opens with an octave leap, from C up to C (shown here in C). Then the tune drifts down to G and climbs back up to C before leaping from the same low C to A.</p>`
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

    { title: "Intervals in scales", kick: "Measured from the tonic", render: () => `${BIG("stairs", `The intervals above the tonic give a scale its character: major and minor share the same 2nd, 4th and 5th, and differ in their 3rd, 6th and 7th.`)}<p>A major or minor scale has seven notes, one on each letter, starting from the tonic. Measure each note against the tonic and a pattern shows up. Three intervals never change: every major and minor scale has a <b>major 2nd</b>, a <b>perfect 4th</b> and a <b>perfect 5th</b> above the tonic (green below). The 3rd, 6th and 7th (red) are where the scales differ.</p>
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

    { title: "Practice", kick: "Naming and writing intervals", render: () => `<p>The <a href="intervals.html"><b>Interval drills</b></a> practice naming intervals, writing a note a given interval above or below, and counting half steps. For the basics of size and quality, go back to <a href="intervals-what-why-how.html">Intervals: Introduction</a>.</p>` },
  ] };
  return { key: "silverapps-intervals2-v1", lesson, make: () => null, reference: () => "", modes: [], topics: [] };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "Which group lists only perfect consonances?", "a": "unisons, octaves and 5ths", "w": ["3rds and 6ths", "2nds and 7ths", "4ths and tritones"], "hint": "These blend so completely they can almost sound like one note.", "why": "Unison, octave and 5th are the perfect consonances. 3rds and 6ths are imperfect consonances."}, {"s": 1, "q": "Why does a ⁶₄ chord usually resolve?", "a": "A 4th above the bass is treated as a dissonance", "w": ["It has no 3rd", "It contains a tritone", "It's always out of tune"], "hint": "The perfect 4th is the odd one out.", "why": "On its own a 4th sounds open, but in common-practice harmony a 4th above the bass counts as dissonant."}, {"s": 2, "q": "A pianist plays C and D at the same time. That's a…", "a": "harmonic 2nd, heard as a clash", "w": ["melodic 2nd, heard as a step", "harmonic 3rd", "melodic 9th"], "hint": "At the same time means harmonic.", "why": "Played together, the 2nd is harmonic, and a harmonic 2nd sounds like a clash. One after the other, it would just be a step."}, {"s": 3, "q": "E up to F is…", "a": "a half step and a minor 2nd", "w": ["a whole step and a major 2nd", "a half step and an augmented unison", "a whole step and a minor 2nd"], "hint": "There's no black key between E and F, and the letters are next to each other.", "why": "One key apart (half step), with two different letter names (a 2nd)."}, {"s": 4, "q": "A melody's high points, spread over four bars, are C, B, A and G. What do they form?", "a": "a hidden line descending by step", "w": ["an octave leap", "a chord", "a repeated note"], "hint": "Follow the peaks from bar to bar.", "why": "Spread across four bars, the peaks walk down a scale."}, {"s": 5, "q": "What simple interval is inside a 10th?", "a": "a 3rd", "w": ["a 2nd", "a 4th", "a 5th"], "hint": "Subtract 7, not 8.", "why": "10 − 7 = 3. The octave's two notes share one count."}, {"s": 5, "q": "In a C9 chord, the D is the 9th. If the pianist plays it right next to C, what is it called in the chord symbol?", "a": "still the 9th", "w": ["the 2nd", "the 3rd", "the 11th"], "hint": "Chord extensions keep their names wherever they're placed.", "why": "It stays the 9th wherever the pianist puts it."}, {"s": 6, "q": "Which intervals above the tonic are the same in every major and minor scale?", "a": "major 2nd, perfect 4th, perfect 5th", "w": ["major 3rd, major 6th, major 7th", "minor 3rd, perfect 5th, minor 7th", "perfect 4th, minor 6th, major 7th"], "hint": "They're colored green in the table.", "why": "Every major and minor scale has M2, P4 and P5 above its tonic. The 3rd, 6th and 7th vary."}, {"s": 6, "q": "Which interval above the tonic decides whether a scale is major or minor?", "a": "the 3rd", "w": ["the 2nd", "the 5th", "the octave"], "hint": "The 6th and 7th move around inside minor; this one doesn't.", "why": "Major scales have a major 3rd above the tonic; minor scales have a minor 3rd."}, {"s": 7, "q": "A minor 6th inverts to a…", "a": "major 3rd", "w": ["minor 3rd", "major 6th", "perfect 4th"], "hint": "The numbers add up to nine, and the quality flips.", "why": "6 + 3 = 9, and minor becomes major."}, {"s": 7, "q": "An augmented 4th inverts to a…", "a": "diminished 5th", "w": ["augmented 5th", "perfect 5th", "diminished 4th"], "hint": "Augmented and diminished swap.", "why": "4 + 5 = 9, and augmented becomes diminished. Both are 6 half steps."}, {"s": 7, "q": "C up to B♭ is hard to count. Use inversion: B♭ up to C is a major 2nd. So C up to B♭ is a…", "a": "minor 7th", "w": ["major 7th", "minor 2nd", "diminished 7th"], "hint": "Flip the number (2 → 7) and the quality (major → minor).", "why": "The inversion of a major 2nd is a minor 7th."}, {"s": 1, "q": "Which intervals are the imperfect consonances?", "a": "3rds and 6ths", "w": ["4ths and 5ths", "2nds and 7ths", "unisons and octaves"], "hint": "Sweeter and fuller.", "why": "3rds and 6ths are stable but warmer than the perfect consonances."}, {"s": 1, "q": "Which interval is a dissonance?", "a": "the tritone", "w": ["the octave", "the major 6th", "the perfect 5th"], "hint": "Augmented 4th or diminished 5th.", "why": "2nds, 7ths and the tritone are the dissonances."}, {"s": 1, "q": "How is the perfect 4th treated in common-practice harmony?", "a": "as a dissonance when it's above the bass", "w": ["always as a perfect consonance", "always as an imperfect consonance", "as an octave"], "hint": "The odd one out.", "why": "On its own it sounds open, but a 4th above the bass is treated as dissonant."}, {"s": 2, "q": "A singer moves from G up to B. That's…", "a": "a melodic major 3rd", "w": ["a harmonic major 3rd", "a melodic minor 3rd", "a harmonic minor 3rd"], "hint": "One note after the other.", "why": "Sung in turn, it's a melodic interval; G–B is a major 3rd."}, {"s": 2, "q": "Does an interval's name change between melodic and harmonic?", "a": "no: C–E is a major 3rd either way", "w": ["yes: harmonic intervals are one size larger", "yes: melodic intervals are always minor", "only for 2nds"], "hint": "Only the effect changes.", "why": "The name stays; consonance and dissonance are felt more strongly in harmony."}, {"s": 3, "q": "C up to C♯ is a half step. What is the interval called?", "a": "an augmented unison", "w": ["a minor 2nd", "a diminished 2nd", "a major 2nd"], "hint": "Count the letters: just one.", "why": "Same letter, a half step apart: an augmented unison."}, {"s": 3, "q": "Is every half step a minor 2nd?", "a": "no: C to C♯, on a single letter, is an augmented unison", "w": ["yes, always", "only in minor keys", "only on black keys"], "hint": "Spelling counts letters.", "why": "Every minor 2nd is a half step, but not every half step is a minor 2nd."}, {"s": 4, "q": "A melody leaps up an octave from low C, and later leaps up from the same C by a 6th. How does the second reach compare with the first?", "a": "it falls a 3rd short of the first", "w": ["it lands on the same high note", "it goes higher", "it moves in the opposite direction"], "hint": "An octave is an 8th.", "why": "A 6th is a 3rd smaller than an octave, so the second high note is lower."}, {"s": 5, "q": "To find the simple interval inside a compound one, you subtract…", "a": "7", "w": ["8", "12", "2"], "hint": "The octave's two notes share one count.", "why": "A 10th minus 7 is a 3rd; a 9th minus 7 is a 2nd."}, {"s": 5, "q": "An 11th is a compound…", "a": "4th", "w": ["3rd", "5th", "6th"], "hint": "Subtract 7.", "why": "11 − 7 = 4: the 11th is a 4th plus an octave."}, {"s": 6, "q": "In a scale like C–D–E–F–G–A–B, what intervals above the tonic do the 3rd, 6th and 7th make?", "a": "major 3rd, major 6th, major 7th", "w": ["minor 3rd, minor 6th, minor 7th", "major 3rd, minor 6th, minor 7th", "perfect 3rd, perfect 6th, perfect 7th"], "hint": "Major has all major intervals.", "why": "C major: E is M3, A is M6, B is M7."}, {"s": 7, "q": "Inverted interval numbers always add up to…", "a": "nine", "w": ["eight", "seven", "twelve"], "hint": "The rule of nine.", "why": "A 2nd inverts to a 7th, a 3rd to a 6th: 2 + 7 = 3 + 6 = 9."}, {"s": 7, "q": "A perfect 5th inverts to a…", "a": "perfect 4th", "w": ["perfect 5th", "diminished 4th", "major 4th"], "hint": "Perfect stays perfect.", "why": "5 inverts to 4 (rule of nine), and perfect stays perfect."}, {"s": 7, "q": "A major 2nd inverts to a…", "a": "minor 7th", "w": ["major 7th", "minor 6th", "major 6th"], "hint": "Major becomes minor.", "why": "2 + 7 = 9, and major becomes minor."}];

// ===== Interval Lab: interactive steps added to the Intervals lesson (loaded after intervals2.js) =====
// An interval explorer on a clickable staff (size, quality, half steps, a keyboard you can switch on, sound),
// quick rules for 3rds, 4ths and 5ths, big intervals measured from the octave or the 5th, writing intervals on the staff,
// and singing intervals into the microphone with a live pitch meter and advice.
(() => {
  const F = window.FAM; if (!F || !F.lesson) return;
  const { BIG, TIP, CARDS } = window.LV || {};
  const LET = "CDEFGAB", NAT = [0, 2, 4, 5, 7, 9, 11], BASE = [0, 2, 4, 5, 7, 9, 11], PERF = new Set([0, 3, 4]);
  const ACC = { "-2": "𝄫", "-1": "♭", 0: "", 1: "♯", 2: "𝄪" }, NUM = ["unison", "2nd", "3rd", "4th", "5th", "6th", "7th", "octave"];
  const QN = { P: "perfect", M: "major", m: "minor", A: "augmented", d: "diminished", AA: "doubly augmented", dd: "doubly diminished" };
  const mod = (a, n) => ((a % n) + n) % n;
  // a note: p = staff step from C4 (C4 0, D4 1 … C5 7), a = accidental (-2 … 2)
  const midi = n => 60 + 12 * Math.floor(n.p / 7) + NAT[mod(n.p, 7)] + n.a;
  const nm = n => LET[mod(n.p, 7)] + ACC[n.a], nmO = n => nm(n) + (4 + Math.floor(n.p / 7));
  function iv(lo, hi) { const st = hi.p - lo.p, se = midi(hi) - midi(lo), d = se - (BASE[mod(st, 7)] + 12 * Math.floor(st / 7)), k = mod(st, 7);
    const q = PERF.has(k) ? ({ "-2": "dd", "-1": "d", 0: "P", 1: "A", 2: "AA" })[d] : ({ "-2": "d", "-1": "m", 0: "M", 1: "A" })[d];
    return { st, se, num: st + 1, q: q || "?", name: (q ? QN[q] + " " : "") + (st === 7 ? "octave" : st > 7 ? (st + 1) + "th" : NUM[st]), short: (q || "?") + (st + 1) }; }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rnd = a => a[Math.random() * a.length | 0];
  const odd = n => (n.a === 1 && "EB".includes(LET[mod(n.p, 7)])) || (n.a === -1 && "FC".includes(LET[mod(n.p, 7)]));   // E♯, B♯, F♭, C♭: avoided in random questions
  const sz = st => st === 7 ? "octave" : st > 7 ? (st + 1) + (st + 1 === 9 ? "th" : "th") : NUM[st];
  const aN = w => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;

  // ---------- sound: a soft piano-ish tone (the sampled piano when the page has it) ----------
  let AC = null; const ac = () => { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); if (window.SAMP) SAMP.load(AC, "piano"); } if (AC.state !== "running") AC.resume(); return AC; };
  function tone(m, t, dur) { const C = ac(); if (!C) return; t = t || C.currentTime + .02; dur = dur || 1.2;
    if (window.SAMP && SAMP.ready(C, "piano")) { SAMP.note(C, "piano", m, t, .8, C.destination, dur); return; }
    const f = 440 * Math.pow(2, (m - 69) / 12), g = C.createGain(), o = C.createOscillator(), o2 = C.createOscillator(), lp = C.createBiquadFilter();
    o.type = "triangle"; o2.type = "sine"; o.frequency.value = f; o2.frequency.value = f * 2; lp.type = "lowpass"; lp.frequency.value = 2400;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .01); g.gain.exponentialRampToValueAtTime(.06, t + .4); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    const g2 = C.createGain(); g2.gain.value = .25; o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(C.destination); o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05); }
  const playPair = (a, b, together) => { const C = ac(); if (!C) return; const t = C.currentTime + .05; tone(midi(a), t); tone(midi(b), together ? t : t + .6); };

  // ---------- drawing: a treble staff (SVG) with up to two notes, plus a keyboard ----------
  const W = 360, Y0 = 92;   // E4 (the bottom line, p = 2) sits at y = Y0; one staff step = 5px
  const yOf = p => Y0 - (p - 2) * 5;
  function staffSVG(notes, opt) { opt = opt || {};
    let s = `<svg class="il-staff" viewBox="0 0 ${W} 150" role="img" aria-label="${esc(opt.label || "Staff")}">`;
    for (let p = 2; p <= 10; p += 2) s += `<line x1="8" x2="${W - 8}" y1="${yOf(p)}" y2="${yOf(p)}" class="il-line${opt.hl && opt.hl.includes(p) ? " hl" : ""}"/>`;
    s += `<text x="12" y="${yOf(2) + 6}" class="il-clef">𝄞</text>`;
    if (opt.ghost) opt.ghost.forEach(g => { s += noteSVG(g.n, g.x, "ghost", g.lab); });
    notes.forEach((n, i) => { if (n) s += noteSVG(n, opt.harm ? 200 : (i ? 240 : 150), (opt.sel === i ? "sel " : "") + (opt.cls && opt.cls[i] || ""), opt.labs && opt.labs[i]); });
    if (opt.pick) s += `<rect x="0" y="0" width="${W}" height="150" fill="transparent" class="il-hit"/>`;
    return s + `</svg>`; }
  // accidentals drawn as shapes, sized to the staff (a space = 10 units), so they never depend on a font
  function accSVG(a, x, y) {
    if (a === 1) return `<g class="il-accg" transform="translate(${x} ${y})"><path d="M-2.6 -13V12M2.6 -14.5V10.5" stroke-width="1.3"/><path d="M-5.5 -2.2L5.5 -5.6V-2.6L-5.5 0.8ZM-5.5 5.6L5.5 2.2V5.2L-5.5 8.6Z" stroke="none"/></g>`;
    if (a === -1) return `<g class="il-accg" transform="translate(${x} ${y})"><path d="M-3.5 -17V5" stroke-width="1.4"/><path d="M-3.5 5C1 2.6 6.2 -0.6 5.4 -4.1C4.7 -7 0 -5.6 -3.5 -1.6V0.8C-0.5 -2.6 2.6 -4 3.2 -2.6C3.8 -1 0.6 1.8 -3.5 4Z" stroke="none"/></g>`;
    return `<g class="il-accg" transform="translate(${x} ${y})"><path d="M-3.2 -14V6M3.2 -6V14" stroke-width="1.3"/><path d="M-3.2 -1.6L3.2 -3.8V-0.8L-3.2 1.4ZM-3.2 5.4L3.2 3.2V6.2L-3.2 8.4Z" stroke="none"/></g>`; }
  function noteSVG(n, x, cls, lab) { const y = yOf(n.p); let s = "";
    for (let p = 0; p >= n.p; p -= 2) if (p < 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${yOf(p)}" y2="${yOf(p)}" class="il-line"/>`;   // ledger lines below
    for (let p = 12; p <= n.p; p += 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${yOf(p)}" y2="${yOf(p)}" class="il-line"/>`;   // and above
    if (n.a) s += /ghost/.test(cls || "") ? `<g opacity=".5">${accSVG(n.a, x - 17, y)}</g>` : accSVG(n.a, x - 17, y);
    s += `<ellipse cx="${x}" cy="${y}" rx="6.6" ry="4.8" transform="rotate(-20 ${x} ${y})" class="il-note ${cls || ""}"/>`;
    if (lab) s += `<text x="${x}" y="${Math.max(130, y + 20)}" class="il-lab${/ghost/.test(cls || "") ? " ghost" : ""}">${esc(lab)}</text>`;   // letter names sit under the staff, clear of the lines
    return s; }
  // 2 octaves of keyboard from C4: both notes marked, the half steps between them numbered
  function keysSVG(a, b) { const lo = Math.min(midi(a), midi(b)), hi = Math.max(midi(a), midi(b)), start = 48 + 12 * Math.floor((lo - 48) / 12) - (lo % 12 < 3 ? 0 : 0);
    const from = Math.max(36, Math.min(start, 60)), to = Math.max(from + 23, hi + 1), whites = []; for (let m = from; m <= to; m++) if (![1, 3, 6, 8, 10].includes(m % 12)) whites.push(m);
    const ww = Math.min(26, 680 / whites.length), H = 92; let s = `<svg class="il-keys" viewBox="0 0 ${whites.length * ww + 2} ${H + 18}" role="img" aria-label="Keyboard: ${hi - lo} half steps between the two notes">`;
    const xOf = m => { const wi = whites.indexOf(m); return wi >= 0 ? wi * ww : whites.indexOf(m - 1) * ww + ww * .68; };
    whites.forEach((m, i) => { const on = m === lo || m === hi, mid = m > lo && m < hi; s += `<rect x="${i * ww + 1}" y="1" width="${ww - 1.5}" height="${H}" rx="3" class="il-wk${on ? " on" : mid ? " mid" : ""}"/>`; });
    for (let m = from; m <= to; m++) if ([1, 3, 6, 8, 10].includes(m % 12)) { const on = m === lo || m === hi, mid = m > lo && m < hi; s += `<rect x="${xOf(m) + 1}" y="1" width="${ww * .62}" height="${H * .6}" rx="2" class="il-bk${on ? " on" : mid ? " mid" : ""}"/>`; }
    for (let m = lo + 1, k = 1; m <= hi; m++, k++) { const blk = [1, 3, 6, 8, 10].includes(m % 12), x = xOf(m) + (blk ? ww * .31 + 1 : ww / 2); s += `<text x="${x}" y="${blk ? H * .6 - 6 : H - 8}" class="il-k${blk ? " b" : ""}">${k}</text>`; }
    return s + `</svg>`; }

  // ---------- explanations ----------
  const lettersBetween = (a, b) => { const out = []; for (let p = a.p; p <= b.p; p++) out.push(LET[mod(p, 7)]); return out; };
  function lineSpaceHint(a, b) { const st = b.p - a.p, line = n => n.p % 2 === 0, both = line(a) === line(b);
    if (st === 2) return `Both notes are on ${line(a) ? "lines" : "spaces"} right next to each other: that's always a <b>3rd</b>.`;
    if (st === 4) return `Both are on ${line(a) ? "lines" : "spaces"}, skipping one ${line(a) ? "line" : "space"} between: that's always a <b>5th</b>.`;
    if (st === 6) return `Both on ${line(a) ? "lines" : "spaces"}, skipping two: a <b>7th</b>.`;
    if (st === 1) return `One on a line and the next on a space: a step, a <b>2nd</b>.`;
    if (st === 3) return `Line to space (or space to line) with one step skipped: a <b>4th</b>.`;
    if (st === 5) return `Line to space (or space to line), a 5th plus a step: a <b>6th</b>.`;
    if (st === 7) return `One on a line, one on a space, same letter: an <b>octave</b>.`;
    return both ? "Both notes are on the same kind of spot." : ""; }
  function qualityHint(a, b) { const i = iv(a, b), k = i.st, la = LET[mod(a.p, 7)], lb = LET[mod(b.p, 7)], same = a.a === b.a;
    if (k === 4) return same ? (la === "B" ? `With matching accidentals a 5th is perfect, <b>except B up to F</b>: that one is diminished. Here the bottom note is B, so it's ${i.name}.` : `Matching accidentals (${a.a ? "both " + ACC[a.a] : "none"}) and the bottom note isn't B, so the 5th is <b>perfect</b>.`)
      : `The accidentals don't match. Start from the plain-letter 5th (${la}–${lb} is ${la === "B" ? "diminished" : "perfect"}), then adjust: raising the top or lowering the bottom makes it bigger; the other way makes it smaller.`;
    if (k === 3) return same ? (la === "F" ? `With matching accidentals a 4th is perfect, <b>except F up to B</b>: that one is augmented. Here the bottom note is F, so it's ${i.name}.` : `Matching accidentals and the bottom note isn't F, so the 4th is <b>perfect</b>.`)
      : `The accidentals don't match. The plain-letter 4th ${la}–${lb} is ${la === "F" ? "augmented" : "perfect"}; now adjust for the accidentals.`;
    if (k === 2) return `On white keys, only three 3rds are major: <b>C–E, F–A and G–B</b> (4 half steps). The others are minor (3). ${same ? "The accidentals match, so it's the same as the plain-letter 3rd: " : "The accidentals don't match, so adjust from the plain-letter 3rd: "}<b>${i.name}</b>.`;
    if (k === 5) return `Big intervals are easier from a landmark: a 6th is <b>a perfect 5th plus a step</b>. ${la}–${lb} measured that way gives ${i.name}. Or invert it: a 6th turned upside down is a 3rd (6 + 3 = 9).`;
    if (k === 6) return `Count <b>down from the octave</b>: a 7th is an octave minus a step. If the top note is a whole step under the octave it's a minor 7th; a half step under, a major 7th. This one is ${i.name}.`;
    if (k === 1) return `A 2nd is a half step (minor) or a whole step (major). E–F and B–C are the white-key half steps.`;
    if (k === 7) return `Same letter, an octave apart: perfect if the accidentals match.`;
    return ""; }

  const STY = `<style>
.il{display:grid;gap:10px;margin:8px 0}.il-box{border:1.5px solid var(--fi-line,#d8cfc4);border-radius:14px;background:var(--fi-card,#fff);padding:12px 14px;display:grid;gap:10px}
.il-staff{width:100%;max-width:520px;height:auto;justify-self:center;cursor:pointer;touch-action:manipulation}.il-line{stroke:#3a3532;stroke-width:1.1}.il-line.hl{stroke:#c2452d;stroke-width:2.2}
.il-clef{font:56px "Noto Music","Bravura Text","Segoe UI Symbol",serif;fill:#3a3532}.il-accg{fill:#231d19;stroke:#231d19}.il-acc{font:22px "Noto Music","Segoe UI Symbol",serif;fill:#231d19;text-anchor:middle}
.il-note{fill:#231d19}.il-note.sel{fill:#c2452d}.il-note.ghost{fill:rgba(107,98,90,.12);stroke:#6b625a;stroke-width:1.6;stroke-dasharray:3 2}.il-lab.ghost{fill:#6b625a;font-style:italic;font-weight:600}.il-note.good{fill:#1d6b2f}.il-note.bad{fill:#b3261e}
.il-lab{font:700 15px var(--fi-ui,system-ui);fill:#231d19;text-anchor:middle;paint-order:stroke;stroke:#fffdf9;stroke-width:4px;stroke-linejoin:round}
.il-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.il-row b.lab{font:600 15px var(--fi-ui,system-ui);margin-right:2px}
.il .pk{min-height:38px;padding:0 12px;border-radius:10px;border:1.5px solid var(--fi-line,#d8cfc4);background:#fff;font:600 15px var(--fi-ui,system-ui);cursor:pointer}
.il .pk[aria-pressed="true"]{background:#231d19;color:#fff;border-color:#231d19}.il .pk.acc{font-family:"Noto Music","Bravura Text","Segoe UI Symbol",serif;font-size:24px;line-height:1;min-width:46px}
.il-out{display:grid;gap:6px;font:16px/1.45 var(--fi-serif,Georgia,serif)}.il-big{font:700 24px var(--fi-ui,system-ui)}.il-big small{font-weight:500;font-size:15px;color:#6b625a;margin-left:8px}
.il-chips{display:flex;flex-wrap:wrap;gap:4px}.il-chips span{display:inline-grid;place-items:center;min-width:28px;height:28px;border-radius:8px;background:#f1ebe3;font:700 14px var(--fi-ui,system-ui);animation:ilpop .25s both}
.il-chips span:first-child,.il-chips span:last-child{background:#231d19;color:#fff}@keyframes ilpop{from{transform:scale(.6);opacity:0}}@media (prefers-reduced-motion:reduce){.il-chips span{animation:none}}
.il-keys{width:100%;height:auto}.il-wk{fill:#fff;stroke:#8b8177}.il-wk.mid{fill:#fde8d8}.il-wk.on{fill:#f0a36d}.il-bk{fill:#231d19}.il-bk.mid{fill:#b0633a}.il-bk.on{fill:#e0702e}
.il-k{font:700 12px var(--fi-ui,system-ui);fill:#7a3a14;text-anchor:middle}.il-k.b{fill:#fff}
.il-tip{border-left:4px solid #c2452d;background:#fff6ee;padding:8px 12px;border-radius:0 10px 10px 0;font:15px/1.45 var(--fi-serif,Georgia,serif)}
.il-score{font:700 14px var(--fi-ui,system-ui);color:#6b625a}.il-msg{min-height:1.4em;font:600 15px var(--fi-ui,system-ui)}.il-msg.ok{color:#1d6b2f}.il-msg.no{color:#b3261e}
.il-meter{position:relative;height:120px;border-radius:12px;background:linear-gradient(#e9f4e6 0 0) center/100% 36% no-repeat,#f6f1ea;overflow:hidden}
.il-yay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:rgba(29,107,47,.92);color:#fff;text-align:center;font:800 24px/1.15 var(--fi-ui,system-ui);animation:ilPop .45s cubic-bezier(.2,1.6,.4,1) both;z-index:2}.il-yay small{font:600 15px var(--fi-ui,system-ui);opacity:.92}.il-conf{position:absolute;left:50%;top:50%;width:9px;height:14px;border-radius:2px;z-index:3;animation:ilConf 1.3s ease-out forwards;pointer-events:none}@keyframes ilPop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}@keyframes ilConf{0%{transform:translate(-50%,-50%) rotate(0);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--r));opacity:0}}.il-streak{font:700 14px var(--fi-ui,system-ui);color:#1d6b2f}@media (prefers-reduced-motion:reduce){.il-yay,.il-conf{animation:none}.il-conf{display:none}}
.il-meter i{position:absolute;left:0;right:0;top:50%;border-top:2px dashed #1d6b2f}.il-meter b{position:absolute;left:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#c2452d;top:50%;transition:top .08s}
.il-meter b.lock{background:#1d6b2f;box-shadow:0 0 0 6px rgba(29,107,47,.2)}.il-meter span{position:absolute;right:10px;top:8px;font:700 15px var(--fi-ui,system-ui);color:#5a524b}
.il-hold{height:8px;border-radius:99px;background:#eee4d8;overflow:hidden}.il-hold i{display:block;height:100%;width:0;background:#1d6b2f;transition:width .1s}
.il-tip3{display:flex;gap:12px;align-items:flex-start;flex-wrap:nowrap;margin:6px 0 14px;padding:12px 14px;border:2px solid #F0A35E;border-radius:14px;background:#FFF8EF;color:#231d19}
.il-tip3 .il-cat{width:44px;height:44px;flex:none;color:#a8361f;align-self:flex-start;margin-top:2px}.il-tip3>div{flex:1 1 auto;min-width:0}.il-tip3 p{margin:0 0 6px;font:16px/1.45 var(--fi-ui,system-ui)}
.il-tip3 .il-tip3h{font-weight:800;font-size:17px;color:#a8361f}.il-tip3 .il-tip3s{font-size:15px;color:#4f4842}
.il-tip3 .il-tip3b{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 0}.il .il-tip3 .il-tip3b button{border-radius:999px!important;border:2px solid #C97B3A;background:#fff;color:#231d19;font:700 15px var(--fi-ui,system-ui);padding:5px 12px;min-height:36px;cursor:pointer;text-transform:none;letter-spacing:0;width:auto;height:auto}
.il .il-tip3 .il-tip3b button:hover{background:#F0A35E;color:#fff}
.il-ex{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:4px 0 12px}.il-eh{margin:14px 0 4px;font:700 15px var(--fi-ui,system-ui)}
.il .il-exc{border-radius:12px!important;min-height:0;width:auto;height:auto;line-height:1.3;white-space:normal;text-transform:none;letter-spacing:0}.il-exc{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 8px 8px;border:1.5px solid #d8cfc4;border-radius:12px;background:#fffdf9;cursor:pointer;font:15px/1.3 var(--fi-ui,system-ui);color:#231d19;text-align:center}
.il-exc:hover,.il-exc.on{border-color:#c2452d;box-shadow:0 2px 10px rgba(0,0,0,.08)}.il-exc.warn{background:#fff6ee}.il-exc .how{color:#5a524b;font-size:14px}.il-exc .pl{color:#a8361f;font-weight:700;font-size:14px}
.il-mini{width:100%;max-width:170px;height:auto}.il-sp{fill:#f3c6b5;opacity:.55}.pk.go{background:#c2452d;color:#fff;border-color:#c2452d}
</style>`;

  // ================= step 1: the interval explorer =================
  function explorer() { return `${STY}<div class="il" id="ilX">
    <div class="il-box"><div class="il-row" role="group" aria-label="Which note to change"><b class="lab">Click the staff to place:</b><button type="button" class="pk" data-w="0" aria-pressed="true">Lower note</button><button type="button" class="pk" data-w="1" aria-pressed="false">Upper note</button>
      <span style="flex:1"></span><button type="button" class="pk acc" data-a="-1" aria-label="Flat">♭</button><button type="button" class="pk acc" data-a="0" aria-label="Natural">♮</button><button type="button" class="pk acc" data-a="1" aria-label="Sharp">♯</button></div>
      <div class="ilS"></div>
      <div class="il-row"><button type="button" class="pk" data-play="m">▶ One after the other</button><button type="button" class="pk" data-play="h">▶ Together</button><button type="button" class="pk" data-kb aria-pressed="false">Show keyboard</button><button type="button" class="pk" data-rand>🎲 Random interval</button></div>
      <div class="ilK" hidden></div>
      <div class="il-out" aria-live="polite"></div>
      <p class="note" style="margin:0">Tip: you can also use the ↑ and ↓ arrow keys to move the selected note, and ♭ ♮ ♯ to change it.</p></div></div>`; }
  function wireExplorer(root) {
    const box = root.querySelector("#ilX"); if (!box || box.dataset.wired) return; box.dataset.wired = 1;
    const N = [{ p: 2, a: 0 }, { p: 6, a: 0 }]; let sel = 0, kb = false;
    const draw = () => { if (N[1].p < N[0].p || (N[1].p === N[0].p && midi(N[1]) < midi(N[0]))) { const t = N[0]; N[0] = N[1]; N[1] = t; sel = 1 - sel; }
      const i = iv(N[0], N[1]), L = lettersBetween(N[0], N[1]), hl = N[0].p % 2 === 0 && N[1].p % 2 === 0 ? (() => { const h = []; for (let p = N[0].p; p <= N[1].p; p += 2) if (p >= 2 && p <= 10) h.push(p); return h; })() : [];
      box.querySelector(".ilS").innerHTML = staffSVG(N, { sel, pick: true, hl, labs: [nm(N[0]), nm(N[1])], label: `Staff: ${nmO(N[0])} and ${nmO(N[1])}, ${aN(i.name)}. Click to move the ${sel ? "upper" : "lower"} note.` });
      box.querySelectorAll("[data-w]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.w === sel)));
      box.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.a === N[sel].a)));
      box.querySelector(".il-out").innerHTML = `<div class="il-big">${i.st > 7 ? i.short : i.name}<small>${i.se} half step${i.se === 1 ? "" : "s"}</small></div>
        <div><b>Size:</b> count the letters, both ends included:</div><div class="il-chips" aria-label="${L.join(", ")}">${L.map((c, k) => `<span style="animation-delay:${k * 40}ms">${c}</span>`).join("")}</div>
        <div>${L.length} letters = a <b>${i.st > 7 ? (i.st + 1) + "th" : NUM[i.st]}</b>. ${lineSpaceHint(N[0], N[1])}</div>${qualityHint(N[0], N[1]) ? `<div class="il-tip">${qualityHint(N[0], N[1])}</div>` : ""}`;
      const k = box.querySelector(".ilK"); k.hidden = !kb; if (kb) k.innerHTML = keysSVG(N[0], N[1]); box.querySelector("[data-kb]").setAttribute("aria-pressed", String(kb)); };
    box.addEventListener("click", e => { const t = e.target;
      const w = t.closest("[data-w]"); if (w) { sel = +w.dataset.w; draw(); return; }
      const a = t.closest("[data-a]"); if (a) { N[sel].a = +a.dataset.a; draw(); tone(midi(N[sel])); return; }
      const pl = t.closest("[data-play]"); if (pl) { playPair(N[0], N[1], pl.dataset.play === "h"); return; }
      if (t.closest("[data-kb]")) { kb = !kb; draw(); return; }
      if (t.closest("[data-rand]")) { const p0 = rnd([0, 1, 2, 3, 4, 5, 6]), st = rnd([1, 2, 2, 3, 4, 4, 5, 6, 7]); do { N[0] = { p: p0, a: rnd([0, 0, 0, -1, 1]) }; N[1] = { p: p0 + st, a: rnd([0, 0, 0, -1, 1]) }; } while (N.some(odd) || iv(N[0], N[1]).q === "?"); draw(); playPair(N[0], N[1]); return; }
      const svg = t.closest(".il-staff"); if (svg) { const r = svg.getBoundingClientRect(), y = (e.clientY - r.top) * 150 / r.height, p = Math.max(-2, Math.min(14, Math.round((Y0 - y) / 5 + 2))); N[sel].p = p; draw(); tone(midi(N[sel])); } });
    box.addEventListener("keydown", e => { if (!e.target.closest(".il-staff") && !e.target.closest("[data-w]")) return; if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); N[sel].p = Math.max(-2, Math.min(14, N[sel].p + (e.key === "ArrowUp" ? 1 : -1))); draw(); tone(midi(N[sel])); } });
    draw(); box.querySelector(".ilS").setAttribute("tabindex", "0"); box.querySelector(".ilS").addEventListener("keydown", e => { if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); N[sel].p = Math.max(-2, Math.min(14, N[sel].p + (e.key === "ArrowUp" ? 1 : -1))); draw(); tone(midi(N[sel])); } });
  }

  // ================= step 2 examples: small staves that show each shortcut (click one to hear it) =================
  const EXS = [
    ["3rds", [[{ p: 2, a: 0 }, { p: 4, a: 0 }, "line → next line", "E–G: minor 3rd"], [{ p: 3, a: 0 }, { p: 5, a: 0 }, "space → next space", "F–A: major 3rd"]]],
    ["5ths", [[{ p: 2, a: 0 }, { p: 6, a: 0 }, "line, skip a line, line", "E–B: perfect 5th"], [{ p: 3, a: 0 }, { p: 7, a: 0 }, "space, skip a space, space", "F–C: perfect 5th"],
      [{ p: 6, a: 0 }, { p: 10, a: 0 }, "the exception: B on the bottom", "B–F: diminished 5th", 1], [{ p: 6, a: -1 }, { p: 10, a: 0 }, "fix it: flat the B", "B♭–F: perfect 5th"]]],
    ["4ths", [[{ p: 4, a: 0 }, { p: 7, a: 0 }, "line → space (or space → line)", "G–C: perfect 4th"], [{ p: 2, a: 0 }, { p: 5, a: 0 }, "line → space", "E–A: perfect 4th"],
      [{ p: 3, a: 0 }, { p: 6, a: 0 }, "the exception: B on the top", "F–B: augmented 4th", 1], [{ p: 3, a: 0 }, { p: 6, a: -1 }, "fix it: flat the B", "F–B♭: perfect 4th"]]]];
  function miniSVG(a, b, warn) { const w = 150, X = [62, 108];
    let s = `<svg class="il-mini" viewBox="0 22 ${w} 120" role="img" aria-label="${nm(a)} up to ${nm(b)}">`;
    for (let p = 2; p <= 10; p += 2) { const on = p >= a.p && p <= b.p && a.p % 2 === 0 && b.p % 2 === 0; s += `<line x1="6" x2="${w - 6}" y1="${yOf(p)}" y2="${yOf(p)}" class="il-line${on ? " hl" : ""}"/>`; }
    if (a.p % 2 && b.p % 2) for (let p = a.p; p <= b.p; p += 2) s += `<rect x="6" y="${yOf(p) - 4}" width="${w - 12}" height="8" class="il-sp"/>`;   // spaces in play
    s += `<text x="8" y="${yOf(2) + 6}" class="il-clef" style="font-size:44px">𝄞</text>`;
    [a, b].forEach((n, i) => { const x = X[i], y = yOf(n.p); if (n.a) s += accSVG(n.a, x - 17, y);
      s += `<ellipse cx="${x}" cy="${y}" rx="6.6" ry="4.8" transform="rotate(-20 ${x} ${y})" class="il-note${warn && LET[mod(n.p, 7)] === "B" ? " sel" : ""}"/>`;
      s += `<text x="${x}" y="134" class="il-lab">${esc(nm(n)).replace("♭", "&#9837;").replace("♯", "&#9839;")}</text>`; });
    return s + `</svg>`; }
  // a little cat icon, for "Cats Eat Fish And Get Big" (the three white-key major 3rds: C–E, F–A, G–B)
  const CAT = `<svg class="il-cat" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4l3 4.5M19 4l-3 4.5M5 4c-.6 3-.8 5.5-.5 7.5M19 4c.6 3 .8 5.5.5 7.5"/><path d="M4.5 11.5C4.5 16.5 8 20 12 20s7.5-3.5 7.5-8.5c0-1.9-1.6-3.5-3.5-3.5H8c-1.9 0-3.5 1.6-3.5 3.5z"/><path d="M9 12.5v.5M15 12.5v.5"/><path d="M11 15.5h2l-1 1z"/><path d="M12 16.5v1M2.5 14.5l3.5.5M2.5 17l3.5-.8M21.5 14.5l-3.5.5M21.5 17l-3.5-.8"/></svg>`;
  const CATTIP = `<div class="il-tip3">${CAT}<div><p class="il-tip3h">Remember the major 3rds</p>
    <p>The three white-key <b>major 3rds</b> on a piano are <b>C–E</b>, <b>F–A</b> and <b>G–B</b>. Remember them with the phrase <b>“CE&#8209;FA&#8209;GB”</b>, or the acrostic <b>“<u>C</u>ats <u>E</u>at <u>F</u>ish <u>A</u>nd <u>G</u>et <u>B</u>ig.”</b></p>
    <p class="il-tip3s">Every other white-key 3rd (D–F, E–G, A–C, B–D) is <b>minor</b>.</p>
    <p class="il-tip3b"><button type="button" data-cefagb="0">▶ C–E</button><button type="button" data-cefagb="1">▶ F–A</button><button type="button" data-cefagb="2">▶ G–B</button></p></div></div>`;
  function examples() { return `<div class="il" id="ilE">${EXS.map(([h, xs], g) => `<h3 class="il-eh">${h}</h3><div class="il-ex">${xs.map(([a, b, how, what, warn], i) =>
    `<button type="button" class="il-exc${warn ? " warn" : ""}" data-ex="${g}-${i}">${miniSVG(a, b, warn)}<span class="how">${how}</span><b>${what}</b><span class="pl">▶ hear it</span></button>`).join("")}</div>${g === 0 ? CATTIP : ""}`).join("")}</div>`; }
  function wireExamples(root) { const box = root.querySelector("#ilE"); if (!box || box.dataset.wired) return; box.dataset.wired = 1;
    box.addEventListener("click", e => { const q = e.target.closest("[data-cefagb]"); if (q) { const P = [[{ p: 0, a: 0 }, { p: 2, a: 0 }], [{ p: 3, a: 0 }, { p: 5, a: 0 }], [{ p: 4, a: 0 }, { p: 6, a: 0 }]][+q.dataset.cefagb]; playPair(P[0], P[1]); return; } const c = e.target.closest("[data-ex]"); if (!c) return; const [g, i] = c.dataset.ex.split("-").map(Number), x = EXS[g][1][i]; playPair(x[0], x[1]);
      box.querySelectorAll(".il-exc").forEach(b => b.classList.toggle("on", b === c)); }); }

  // ================= step 2: quick-fire shortcuts (5ths and 4ths, then 3rds) =================
  function quick() { return `${STY}<div class="il" id="ilQ"><div class="il-box">
    <div class="il-row" role="group" aria-label="Which shortcut to practice"><button type="button" class="pk" data-set="54" aria-pressed="true">4ths and 5ths</button><button type="button" class="pk" data-set="3" aria-pressed="false">3rds</button><span style="flex:1"></span><span class="il-score" aria-live="polite"></span></div>
    <div class="ilS"></div><div class="il-row ilA" role="group" aria-label="Your answer"></div><div class="il-msg" aria-live="polite"></div>
    <div class="il-row"><button type="button" class="pk" data-play="h">▶ Hear it</button><button type="button" class="pk" data-next>Next ›</button></div></div></div>`; }
  function wireQuick(root) {
    const box = root.querySelector("#ilQ"); if (!box || box.dataset.wired) return; box.dataset.wired = 1;
    let set = "54", cur = null, done = false, right = 0, tries = 0, streak = 0;
    const OPT = { "54": [["P", "perfect"], ["A", "augmented"], ["d", "diminished"]], "3": [["M", "major"], ["m", "minor"], ["A", "augmented"], ["d", "diminished"]] };
    function next() { done = false; const st = set === "3" ? 2 : rnd([3, 4]), p0 = rnd([0, 1, 2, 3, 4, 5, 6]), a0 = rnd([0, 0, 0, -1, 1]), same = Math.random() < .75, a1 = same ? a0 : rnd([-1, 0, 1].filter(x => x !== a0));
      cur = [{ p: p0, a: a0 }, { p: p0 + st, a: a1 }]; const i = iv(cur[0], cur[1]); if (i.q === "?" || i.q.length > 1 || cur.some(odd)) return next();
      box.querySelector(".ilS").innerHTML = staffSVG(cur, { harm: false, label: `${nmO(cur[0])} up to ${nmO(cur[1])}` });
      box.querySelector(".ilA").innerHTML = OPT[set].map(([q, l]) => `<button type="button" class="pk" data-q="${q}">${l} ${i.st === 2 ? "3rd" : i.st === 3 ? "4th" : "5th"}</button>`).join("");
      box.querySelector(".il-msg").textContent = ""; box.querySelector(".il-msg").className = "il-msg"; box.querySelector("[data-next]").classList.remove("go"); score(); }
    const score = () => { box.querySelector(".il-score").textContent = tries ? `${right} of ${tries}${streak > 2 ? ` · streak ${streak} 🔥` : ""}` : "Spot it fast"; };
    box.addEventListener("click", e => { const t = e.target;
      const s = t.closest("[data-set]"); if (s) { set = s.dataset.set; box.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-pressed", String(b === s))); next(); return; }
      if (t.closest("[data-play]")) { playPair(cur[0], cur[1], true); return; }
      if (t.closest("[data-next]")) { next(); return; }
      const q = t.closest("[data-q]"); if (q && !done) { done = true; tries++; const i = iv(cur[0], cur[1]), ok = q.dataset.q === i.q; if (ok) { right++; streak++; } else streak = 0;
        const m = box.querySelector(".il-msg"); m.className = "il-msg " + (ok ? "ok" : "no"); m.innerHTML = (ok ? "✓ Yes: " : "✗ Not quite: ") + `${nm(cur[0])} up to ${nm(cur[1])} is <b>${aN(i.name)}</b>. ` + qualityHint(cur[0], cur[1]).replace(/<\/?b>/g, "");
        q.classList.add(ok ? "ok" : "no"); playPair(cur[0], cur[1], true); score(); const nx = box.querySelector("[data-next]"); nx.classList.add("go"); nx.focus({ preventScroll: true }); } });
    next(); }

  // ================= step 3: big intervals from a landmark =================
  function landmark() { return `${STY}<div class="il" id="ilL"><div class="il-box">
    <p style="margin:0">Name the interval. Press <b>Show the landmark</b> to see the octave (for 7ths) or the perfect 5th (for 6ths) drawn in, then measure the short distance from there.</p>
    <div class="ilS"></div><div class="il-row ilA" role="group" aria-label="Your answer"></div><div class="il-msg" aria-live="polite"></div>
    <div class="il-row"><button type="button" class="pk" data-land>Show the landmark</button><button type="button" class="pk" data-play>▶ Hear it</button><button type="button" class="pk" data-next>Next ›</button><span style="flex:1"></span><span class="il-score"></span></div></div></div>`; }
  function wireLandmark(root) {
    const box = root.querySelector("#ilL"); if (!box || box.dataset.wired) return; box.dataset.wired = 1;
    let cur, land = false, done = false, right = 0, tries = 0;
    function draw() { const i = iv(cur[0], cur[1]), k = i.st, g = [];
      if (land) { const ref = k === 6 ? { p: cur[0].p + 7, a: cur[0].a } : { p: cur[0].p + 4, a: cur[0].a + (LET[mod(cur[0].p, 7)] === "B" ? 1 : 0) }; g.push({ n: ref, x: 318, lab: k === 6 ? "octave" : "P5" }); }   // drawn to the right of the pair, so it never covers the upper note
      box.querySelector(".ilS").innerHTML = staffSVG([cur[0], cur[1]], { ghost: g, labs: [nm(cur[0]), nm(cur[1])], label: `${nmO(cur[0])} up to ${nmO(cur[1])}` }); }
    function next() { done = false; land = false; const k = rnd([5, 6]), p0 = rnd([-1, 0, 1, 2, 3, 4]), a0 = rnd([0, 0, -1, 1]);
      cur = [{ p: p0, a: a0 }, { p: p0 + k, a: rnd([0, 0, -1, 1]) }]; const i = iv(cur[0], cur[1]); if (!["M", "m"].includes(i.q) || cur.some(odd)) return next();
      draw(); box.querySelector(".ilA").innerHTML = ["M", "m"].map(q => `<button type="button" class="pk" data-q="${q}">${QN[q]} ${NUM[k]}</button>`).join("");
      box.querySelector(".il-msg").textContent = ""; box.querySelector(".il-score").textContent = tries ? `${right} of ${tries}` : ""; }
    box.addEventListener("click", e => { const t = e.target;
      if (t.closest("[data-land]")) { land = true; draw(); return; }
      if (t.closest("[data-play]")) { playPair(cur[0], cur[1]); return; }
      if (t.closest("[data-next]")) { next(); return; }
      const q = t.closest("[data-q]"); if (q && !done) { done = true; tries++; land = true; draw(); const i = iv(cur[0], cur[1]), ok = q.dataset.q === i.q; if (ok) right++;
        const m = box.querySelector(".il-msg"), gap = i.st === 6 ? (12 + (i.q === "M" ? -1 : -2)) : 0;
        m.className = "il-msg " + (ok ? "ok" : "no");
        m.innerHTML = (ok ? "✓ " : "✗ ") + (i.st === 6 ? `${nm(cur[1])} is a ${i.q === "M" ? "half step" : "whole step"} below the octave ${nm({ p: cur[0].p + 7, a: cur[0].a })}, so it's <b>${aN(i.name)}</b>.` : `${nm(cur[1])} is a ${i.se - 7 === 2 ? "whole step" : "half step"} above the perfect 5th, so it's <b>${aN(i.name)}</b> (P5 + whole step = major 6th; P5 + half step = minor 6th).`);
        playPair(cur[0], cur[1]); box.querySelector(".il-score").textContent = `${right} of ${tries}`; } });
    next(); }

  // ================= step 4: write intervals on the staff =================
  const TARGETS = ["m2", "M2", "m3", "M3", "P4", "A4", "d5", "P5", "m6", "M6", "m7", "M7", "P8"];
  function writer() { return `${STY}<div class="il" id="ilW"><div class="il-box">
    <div class="il-big ilP" aria-live="polite"></div>
    <div class="il-row"><b class="lab">Your note:</b><button type="button" class="pk acc" data-a="-1" aria-label="Flat">♭</button><button type="button" class="pk acc" data-a="0" aria-label="Natural">♮</button><button type="button" class="pk acc" data-a="1" aria-label="Sharp">♯</button><span style="flex:1"></span><span class="il-score"></span></div>
    <div class="ilS"></div><div class="il-msg" aria-live="polite"></div>
    <div class="il-row"><button type="button" class="pk" data-check style="background:#231d19;color:#fff">Check</button><button type="button" class="pk" data-hint>Hint</button><button type="button" class="pk" data-play>▶ Hear it</button><button type="button" class="pk" data-kb aria-pressed="false">Keyboard</button><button type="button" class="pk" data-next>New one ›</button></div><div class="ilK" hidden></div>
    <p class="note" style="margin:0">Click the staff to place the upper note (↑ ↓ keys work too), add an accidental, then Check. Two steps every time: <b>size first</b> (count letters), <b>then quality</b> (fix with an accidental).</p></div></div>`; }
  function wireWriter(root) {
    const box = root.querySelector("#ilW"); if (!box || box.dataset.wired) return; box.dataset.wired = 1;
    let lo, tgt, up = null, done = false, right = 0, tries = 0, kb = false;
    function draw(cls) { box.querySelector(".ilS").innerHTML = staffSVG([lo, up], { sel: 1, pick: true, cls: [null, cls], labs: [nm(lo), up ? nm(up) : ""], label: `Lower note ${nmO(lo)}. Place the upper note.` });
      box.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", String(!!up && +b.dataset.a === up.a)));
      const k = box.querySelector(".ilK"); k.hidden = !kb || !up; if (kb && up) k.innerHTML = keysSVG(lo, up); }
    function next() { done = false; up = null; tgt = rnd(TARGETS); lo = { p: rnd([-1, 0, 1, 2, 3, 4, 5]), a: rnd([0, 0, 0, -1, 1]) };
      if (odd(lo)) return next(); const want = need(); if (!want || Math.abs(want.a) > 1 || odd(want)) return next();
      box.querySelector(".ilP").innerHTML = `Write a <b>${tgt}</b> above ${nm(lo)} <small>${QN[tgt.replace(/\d+/, "")]} ${+tgt.slice(-1) === 8 ? "octave" : NUM[+tgt.replace(/\D/g, "") - 1]}</small>`;
      box.querySelector(".il-msg").textContent = ""; box.querySelector(".il-msg").className = "il-msg"; draw(); score(); }
    function need() { const n = +tgt.replace(/\D/g, ""), q = tgt.replace(/\d+/, ""), p = lo.p + n - 1, base = BASE[mod(n - 1, 7)] + (n === 8 ? 12 : 0), dq = PERF.has(mod(n - 1, 7)) ? { P: 0, A: 1, d: -1 }[q] : { M: 0, m: -1, A: 1, d: -2 }[q], se = base + dq;
      const plain = { p, a: 0 }, a = midi(lo) + se - midi(plain); return { p, a }; }
    const score = () => { box.querySelector(".il-score").textContent = tries ? `${right} of ${tries}` : ""; };
    box.addEventListener("click", e => { const t = e.target;
      const a = t.closest("[data-a]"); if (a) { if (!up) up = { p: lo.p + 2, a: 0 }; up.a = +a.dataset.a; done = false; draw(); tone(midi(up)); return; }
      if (t.closest("[data-play]")) { if (up) playPair(lo, up); else tone(midi(lo)); return; }
      if (t.closest("[data-kb]")) { kb = !kb; t.closest("[data-kb]").setAttribute("aria-pressed", String(kb)); draw(); return; }
      if (t.closest("[data-next]")) { next(); return; }
      if (t.closest("[data-hint]")) { const w = need(), n = +tgt.replace(/\D/g, ""), L = lettersBetween(lo, { p: w.p });
        const m = box.querySelector(".il-msg"); m.className = "il-msg"; m.innerHTML = `Size: count ${n} letters from ${LET[mod(lo.p, 7)]}: ${L.join(" ")} → the note is some kind of <b>${L[L.length - 1]}</b>. ${n >= 6 && n <= 7 ? (n === 7 ? "Then think down from the octave " + nm({ p: lo.p + 7, a: lo.a }) + "." : "Then think up from the perfect 5th.") : n === 5 || n === 4 ? "Matching accidentals give a perfect " + NUM[n - 1] + " (watch out for B–F and F–B)." : "Then count half steps for the quality."}`; return; }
      if (t.closest("[data-check]")) { if (!up) { const m = box.querySelector(".il-msg"); m.className = "il-msg no"; m.textContent = "Place a note on the staff first."; return; }
        const w = need(), ok = up.p === w.p && up.a === w.a, i = iv(lo, up); if (!done) { tries++; if (ok) right++; } done = true;
        const m = box.querySelector(".il-msg"); m.className = "il-msg " + (ok ? "ok" : "no");
        m.innerHTML = ok ? `✓ ${nm(lo)} up to ${nm(up)} is ${aN(i.name)}. 🎉` : up.p !== w.p ? `✗ Size first: that's ${aN(sz(up.p - lo.p))}. A ${NUM[+tgt.replace(/\D/g, "") - 1]} above ${nm(lo)} needs the letter <b>${LET[mod(w.p, 7)]}</b>.` : `✗ Right letter! Now the quality: ${nm(up)} makes ${aN(i.name)}. Try ${w.a > up.a ? "raising" : "lowering"} it.`;
        draw(ok ? "good" : "bad"); playPair(lo, up); score(); if (ok) setTimeout(() => { if (done) next(); }, 2200); return; }
      const svg = t.closest(".il-staff"); if (svg) { const r = svg.getBoundingClientRect(), y = (e.clientY - r.top) * 150 / r.height, p = Math.max(-2, Math.min(15, Math.round((Y0 - y) / 5 + 2)));
        if (p <= lo.p) return; up = { p, a: up ? up.a : 0 }; done = false; draw(); tone(midi(up)); } });
    box.querySelector(".ilS").setAttribute("tabindex", "0");
    box.querySelector(".ilS").addEventListener("keydown", e => { if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return; e.preventDefault(); if (!up) up = { p: lo.p + 1, a: 0 }; up.p = Math.max(lo.p + 1, Math.min(15, up.p + (e.key === "ArrowUp" ? 1 : -1))); done = false; draw(); tone(midi(up)); });
    next(); }

  // ================= step 5: sing intervals (microphone) =================
  const SING = [["m2", 1, "A half step: barely move. Think ti–do or mi–fa: lean up just a little."], ["M2", 2, "A whole step: do–re. The first two notes of a major scale."],
    ["m3", 3, "la–do, or sol–me: the sound of a minor chord's bottom. Darker than a major 3rd."], ["M3", 4, "do–mi: the bottom of a major chord. Bright; resist going too high."],
    ["P4", 5, "sol up to do: an 'arrival' sound. Many anthems start this way."], ["A4", 6, "The tritone, fa–ti: tense and unsettled. Aim a half step below the 5th."],
    ["P5", 7, "do–sol: open and hollow, like tuning strings."], ["m6", 8, "mi up to do: a 5th plus a half step. Find sol first in your head, then lean up."],
    ["M6", 9, "sol up to mi, or do–la: a 5th plus a whole step."], ["m7", 10, "sol up to fa: find the octave in your head, then come down a whole step."],
    ["M7", 11, "do–ti: think the octave, then come down just a half step. It wants to resolve up."], ["P8", 12, "do to high do: the same note, higher. Easy to sing a bit flat, so keep the energy up."]];
  function singer() { return `${STY}<div class="il" id="ilV"><div class="il-box">
    <div class="il-row"><b class="lab">Your voice:</b><button type="button" class="pk" data-vr="hi" aria-pressed="true">Higher voice</button><button type="button" class="pk" data-vr="lo" aria-pressed="false">Lower voice</button>
      <span style="flex:1"></span><label class="il-row"><b class="lab">Interval</b> <select class="ilSel">${SING.map(([n], k) => `<option value="${k}"${k === 4 ? " selected" : ""}>${n}</option>`).join("")}</select></label><button type="button" class="pk" data-rand>🎲</button></div>
    <div class="il-tip ilAdv"></div>
    <div class="il-row"><button type="button" class="pk" data-ref>▶ Hear the bottom note</button><button type="button" class="pk" data-both>▶ Hear the interval</button><button type="button" class="pk" data-mic style="background:#231d19;color:#fff">🎤 Start singing</button></div>
    <div class="il-meter" aria-hidden="true"><i></i><b></b><span class="ilNote">—</span></div>
    <div class="il-hold" aria-hidden="true"><i></i></div>
    <div class="il-msg" aria-live="polite">Press <b>Hear the bottom note</b>, hum it, then start the mic and sing the upper note. Hold it steady in the green band.</div>
    <p class="note" style="margin:0">The microphone is only used in your browser to measure pitch; nothing is recorded or sent anywhere. Headphones help, so the mic doesn't hear the piano.</p></div></div>`; }
  function wireSinger(root) {
    const box = root.querySelector("#ilV"); if (!box || box.dataset.wired) return; box.dataset.wired = 1;
    let vr = "hi", k = 4, stream = null, an = null, buf = null, raf = 0, hold = 0, lastT = 0, wins = 0, party = 0;
    const lowNote = () => vr === "hi" ? 60 : 48, target = () => lowNote() + SING[k][1];
    const NN = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
    const adv = () => { box.querySelector(".ilAdv").innerHTML = `<b>${SING[k][0]}</b> (${SING[k][1]} half steps) from ${NN[lowNote() % 12]} up to ${NN[target() % 12]}: ${SING[k][2]}`; };
    function detect(b, sr) {   // autocorrelation pitch detector (returns Hz or 0)
      let rms = 0; for (let i = 0; i < b.length; i++) rms += b[i] * b[i]; rms = Math.sqrt(rms / b.length); if (rms < .012) return 0;
      const n = b.length, minL = Math.floor(sr / 1000), maxL = Math.floor(sr / 70); let best = 0, bl = 0;
      for (let l = minL; l < maxL; l++) { let c = 0; for (let i = 0; i < n - l; i += 2) c += b[i] * b[i + l]; if (c > best) { best = c; bl = l; } }
      if (!bl) return 0; const c0 = (l) => { let c = 0; for (let i = 0; i < n - l; i += 2) c += b[i] * b[i + l]; return c; }, y1 = c0(bl - 1), y3 = c0(bl + 1), sh = (y3 - y1) / (2 * (2 * best - y1 - y3) || 1);
      return sr / (bl + (isFinite(sh) ? sh : 0)); }
    const NEED = .6;   // seconds in the band
    const PRAISE = ["Nailed it!", "Beautiful!", "Bravo!", "Right on!", "Lovely singing!", "Spot on!", "Yes! That's it!", "Fantastic!"];
    function celebrate(octOff) {
      party = 1; hold = 0; wins++;
      const meter = box.querySelector(".il-meter"), msg = box.querySelector(".il-msg"), bar = box.querySelector(".il-hold i"), name = SING[k][0];
      bar.style.width = "100%"; box.querySelector(".il-meter b").classList.remove("lock");
      const yay = document.createElement("div"); yay.className = "il-yay";
      yay.innerHTML = `<div>🎉 ${PRAISE[(Math.random() * PRAISE.length) | 0]}</div><small>That's a ${name}${octOff ? " (an octave away, which counts)" : ""}</small>`; meter.appendChild(yay);
      const COL = ["#F0A35E", "#ffd23f", "#ffffff", "#c2452d", "#7fd1ae", "#9ec5ff"];
      for (let i = 0; i < 26; i++) { const c = document.createElement("i"); c.className = "il-conf"; const a = Math.random() * 6.283, d = 70 + Math.random() * 160;
        c.style.cssText = `background:${COL[i % COL.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d * .55}px;--r:${(Math.random() * 720 - 360) | 0}deg;animation-delay:${Math.random() * .12}s`; meter.appendChild(c); }
      try { const C = ac(), s0 = C.currentTime + .03, lo = lowNote(), tg = target(); [lo, tg, tg + 12].forEach((n, j) => tone(n, s0 + j * .11, j === 2 ? .7 : .35)); } catch (e) {}
      msg.className = "il-msg ok"; msg.innerHTML = `✓ ${name} sung! <span class="il-streak">${wins} so far.</span> Get ready for the next one…`;
      setTimeout(() => {
        meter.querySelectorAll(".il-yay,.il-conf").forEach(x => x.remove()); bar.style.width = "0%";
        let n = k; while (SING.length > 1 && n === k) n = (Math.random() * SING.length) | 0; k = n; box.querySelector(".ilSel").value = k; adv();
        msg.className = "il-msg"; msg.innerHTML = `Next: <b>${SING[k][0]}</b>. Here's the bottom note; now sing the upper one.`;
        try { tone(lowNote(), 0, 1.2); } catch (e) {}
        setTimeout(() => { party = 0; lastT = 0; }, 1300);   // let the bottom note fade so the mic doesn't hear it
      }, 2200);
    }
    function loop(ts) { raf = requestAnimationFrame(loop); if (!an) return; an.getFloatTimeDomainData(buf); const f = detect(buf, (MC || AC).sampleRate), dot = box.querySelector(".il-meter b"), lab = box.querySelector(".ilNote"), bar = box.querySelector(".il-hold i"), msg = box.querySelector(".il-msg");
      const dt = lastT ? Math.min(.1, (ts - lastT) / 1000) : 0; lastT = ts;
      if (party) return;   // celebrating: ignore the mic for a moment
      if (!f) { lab.textContent = "…"; hold = Math.max(0, hold - dt * .3); bar.style.width = Math.min(100, hold / NEED * 100) + "%"; return; }   // brief breaths or dropouts barely cost anything
      const m = 69 + 12 * Math.log2(f / 440), t = target(); let cents = (m - t) * 100;
      const octOff = Math.round(cents / 1200); cents -= octOff * 1200;   // an octave higher or lower still counts
      lab.textContent = NN[Math.round(m) % 12] + (octOff ? ` (${octOff > 0 ? "+" : ""}${octOff} oct.)` : "");
      const y = 50 - Math.max(-48, Math.min(48, cents / 4)); dot.style.top = y + "%";
      const inBand = Math.abs(cents) <= 70;   // very forgiving: anywhere within about three-quarters of a half step dot.classList.toggle("lock", inBand);
      if (inBand) hold += dt; else hold = Math.max(0, hold - dt * .5); bar.style.width = Math.min(100, hold / NEED * 100) + "%";
      if (hold >= NEED) celebrate(octOff);
      else if (!inBand && Math.abs(cents) > 90) { msg.className = "il-msg"; msg.innerHTML = cents < 0 ? (cents < -150 ? "Too low: you may be singing a smaller interval. Hear the interval again, then try." : "A little <b>higher</b>…") : (cents > 150 ? "Too high: you may be singing a bigger interval. Hear it again." : "A little <b>lower</b>…"); } }
    let MC = null;   // the mic gets its own audio context, made after permission: iPhones won't feed a mic into a playback-only context
    async function mic() { const btn = box.querySelector("[data-mic]"), say = (cls, html) => { const m = box.querySelector(".il-msg"); m.className = "il-msg" + (cls ? " " + cls : ""); m.innerHTML = html; };
      if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; an = null; cancelAnimationFrame(raf); if (MC) { try { MC.close(); } catch (e) {} MC = null; } btn.textContent = "🎤 Start singing"; return; }
      if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { say("no", "This browser doesn't let web pages use the microphone. Try an up-to-date Safari or Chrome."); return; }
      btn.disabled = true; say("", "Starting the microphone… If your browser asks, choose <b>Allow</b>.");
      try {
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
        catch (e) { if (e && (e.name === "NotAllowedError" || e.name === "SecurityError")) throw e; stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }   // some phones refuse the raw-mic settings: retry plain
        const C = window.AudioContext || window.webkitAudioContext; MC = new C(); if (MC.state !== "running") { try { await MC.resume(); } catch (e) {} }
        const src = MC.createMediaStreamSource(stream); an = MC.createAnalyser(); an.fftSize = 2048; buf = new Float32Array(an.fftSize); src.connect(an);
        btn.textContent = "■ Stop the mic"; lastT = 0; raf = requestAnimationFrame(loop); say("", "Listening… sing the upper note and hold it."); }
      catch (e) { const n = (e && e.name) || "Error";
        if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } an = null; if (MC) { try { MC.close(); } catch (x) {} MC = null; }
        if (n === "NotAllowedError" || n === "SecurityError") say("no", "The browser blocked the microphone for this site. Allow it in the site settings (the icon next to the web address), then try again. On an iPhone, also check <b>Settings › Chrome</b> (or Safari) <b>› Microphone</b>.");
        else if (n === "NotFoundError" || n === "OverconstrainedError") say("no", "No microphone was found. Plug one in, or try a phone or laptop with a built-in mic.");
        else if (n === "NotReadableError" || n === "AbortError") say("no", "Another app is using the microphone (a call, a recording or another tab). Close it and try again.");
        else say("no", `The microphone couldn't start (${esc(n)}${e && e.message ? ": " + esc(e.message) : ""}). Reload the page and try again.`); }
      finally { btn.disabled = false; } }
    box.addEventListener("click", e => { const t = e.target;
      const v = t.closest("[data-vr]"); if (v) { vr = v.dataset.vr; box.querySelectorAll("[data-vr]").forEach(b => b.setAttribute("aria-pressed", String(b === v))); adv(); return; }
      if (t.closest("[data-ref]")) { tone(lowNote(), 0, 1.6); return; }
      if (t.closest("[data-both]")) { const C = ac(); const s = C.currentTime + .05; tone(lowNote(), s, 1); tone(target(), s + .7, 1.2); return; }
      if (t.closest("[data-rand]")) { let n = k; while (n === k) n = Math.random() * SING.length | 0; k = n; box.querySelector(".ilSel").value = k; adv(); hold = 0; return; }
      if (t.closest("[data-mic]")) mic(); });
    box.querySelector(".ilSel").addEventListener("change", e => { k = +e.target.value; adv(); hold = 0; });
    adv();
    const stopAll = () => { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; an = null; cancelAnimationFrame(raf); } };
    window.addEventListener("pagehide", stopAll); }

  // ---------- the new steps, placed before "Practice" ----------
  const T = (k, t) => TIP ? TIP(k, t) : `<div class="il-tip">${t}</div>`, B = (k, t) => BIG ? BIG(k, t) : `<p>${t}</p>`;
  const STEPS = [
    { title: "Interval Lab: size and quality", kick: "Explore on the staff", render: () => `${B("ruler", "Every interval has a <b>size</b> (count the letters) and a <b>quality</b> (count the half steps, or use a shortcut).")}
      <p>Click the staff to move the lower or upper note, and add accidentals. The lab counts the letters for you, shows the half steps on a keyboard (switch it on), and explains the quickest way to get the quality.</p>${explorer()}`, after: root => wireExplorer(root) },
    { title: "Shortcuts: 3rds, 4ths and 5ths", kick: "Lines, spaces and one exception", render: () => `${B("spark", "You rarely need to count half steps. A few patterns name most intervals at a glance.")}
      ${CARDS ? CARDS([["note", "3rds", "Both notes on <b>neighboring lines</b> or <b>neighboring spaces</b>. On white keys only C–E, F–A and G–B are major; the rest are minor."], ["note", "5ths", "Both on lines (or both on spaces) with <b>one line or space skipped</b>. With matching accidentals they're all perfect, <b>except B up to F</b> (diminished)."], ["note", "4ths", "One on a line, one on a space. With matching accidentals they're all perfect, <b>except F up to B</b> (augmented): the reverse of the 5th rule."]]) : ""}
      ${T("hand", "<b>Matching accidentals</b> means both notes have the same one: both natural, both flat or both sharp. Then the interval has the same quality as the plain white-key version. If they don't match, start from the white-key version and adjust.")}
      <p>Click any example to hear it. Highlighted lines and spaces show the pattern.</p>${examples()}
      <p>Quick-fire: name each one as fast as you can. Read the explanation, then press <b>Next ›</b> (or Enter) for another.</p>${quick()}`, after: root => { wireExamples(root); wireQuick(root); } },
    { title: "Big intervals: think from a landmark", kick: "6ths and 7ths without counting", render: () => `${B("flag", "Counting 9 or 10 half steps is slow and easy to get wrong. Measure from a landmark you know instead.")}
      ${CARDS ? CARDS([["stairs", "7ths: down from the octave", "Picture the octave above the bottom note. A whole step under it is a <b>minor 7th</b>; a half step under, a <b>major 7th</b>."], ["stairs", "6ths: up from the 5th", "Find the perfect 5th first. A whole step above it is a <b>major 6th</b>; a half step above, a <b>minor 6th</b>."], ["repeat", "Or invert", "Flip a big interval into a small one: a 6th becomes a 3rd and a 7th becomes a 2nd (they add up to 9), and major ↔ minor."]]) : ""}
      ${landmark()}`, after: root => wireLandmark(root) },
    { title: "Writing intervals on the staff", kick: "Size first, then quality", render: () => `${B("pencil", "To write an interval above a note: <b>1.</b> count letters to find the line or space, <b>2.</b> add an accidental to fix the quality.")}
      ${T("bulb", "Don't change the letter to fix the quality. A major 3rd above E is G♯, not A♭: A would make it a 4th, even though it's the same key.")}${writer()}`, after: root => wireWriter(root) },
    { title: "Sing the intervals", kick: "Use your microphone", render: () => `${B("mic", "Singing intervals locks them into your ear, and it's the fastest way to hear them in music.")}
      <p>Pick an interval, hear the bottom note, then sing the upper one. The dot shows your pitch: get it into the green band and hold it for a moment. You don't have to be exact: close is good enough. Each time you get one, you'll get a little celebration and a new interval to sing. Singing an octave higher or lower than the target is fine.</p>
      ${T("hand", "<b>Advice:</b> hum the bottom note first and imagine the top one before you sing. For big intervals, think through a landmark: sing up to sol (the 5th) or high do (the octave) in your head, then step to the target. If you're off, slide slowly toward the green band instead of jumping.")}${singer()}`, after: root => wireSinger(root) },
  ];
  const L = F.lesson.steps, at = L.findIndex(s => s.title === "Practice");
  L.splice(at < 0 ? L.length : at, 0, ...STEPS);
})();
