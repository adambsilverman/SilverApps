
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
  // ===== Harmonic Succession (functions, progression, structural vs. embellishing chords). Engine: build/harmony/engine.js =====
  const FN = { T: "Tonic", PD: "Pre-dominant", D: "Dominant" };
  // chord tokens with their function (unambiguous ones only)
  const FUNC = {
    major: [["1", "T"], ["16", "T"], ["2", "PD"], ["26", "PD"], ["27", "PD"], ["265", "PD"], ["4", "PD"], ["46", "PD"], ["5", "D"], ["57", "D"], ["565", "D"], ["543", "D"], ["56", "D"], ["76", "D"], ["765", "D"]],
    minor: [["1", "T"], ["16", "T"], ["26", "PD"], ["265", "PD"], ["27", "PD"], ["4", "PD"], ["46", "PD"], ["5", "D"], ["57", "D"], ["565", "D"], ["542", "D"], ["77", "D"], ["765", "D"], ["76", "D"]],
  };
  // chart positions: I 0, iii 1, vi 2, IV/ii 3, V/vii° 4
  const PROG = [["1", "4"], ["1", "6"], ["1", "5"], ["1", "2"], ["3", "6"], ["6", "2"], ["6", "4"], ["6", "5"], ["4", "2"], ["4", "5"], ["4", "7"], ["2", "5"], ["2", "7"], ["5", "1"], ["7", "1"], ["5", "6"], ["4", "1"], ["1", "3"]];
  const RETRO = [["5", "4"], ["5", "2"], ["2", "6"], ["2", "4"].slice(0, 0), ["4", "6"], ["5", "3"], ["2", "3"], ["4", "3"], ["6", "3"], ["7", "4"], ["7", "2"]].filter(x => x.length);
  const POS = { 1: 0, 3: 1, 6: 2, 4: 3, 2: 3, 5: 4, 7: 4 };
  // phrase-model templates: tokens with areas
  const AREA = {
    major: [
      [["1", "T"], ["16", "T"], ["4", "PD"], ["26", "PD"], ["164", "D"], ["57", "D"], ["1", "T"]],
      [["1", "T"], ["56", "T"], ["46", "T"], ["164", "T"], ["4", "PD"], ["2", "PD"], ["164", "D"], ["57", "D"], ["1", "T"]],
      [["1", "T"], ["6", "T"], ["2", "PD"], ["5", "D"], ["1", "T"]],
      [["1", "T"], ["4", "T"], ["16", "T"], ["543", "T"], ["1", "T"], ["26", "PD"], ["5", "D"]],
      [["1", "T"], ["6", "T"], ["4", "PD"], ["2", "PD"], ["5", "D"], ["57", "D"], ["1", "T"]],
      [["1", "T"], ["4", "PD"], ["765", "D"], ["57", "D"], ["1", "T"]],
    ],
    minor: [
      [["1", "T"], ["16", "T"], ["4", "PD"], ["26", "PD"], ["164", "D"], ["57", "D"], ["1", "T"]],
      [["1", "T"], ["6", "PD"], ["26", "PD"], ["5", "D"], ["1", "T"]],
      [["1", "T"], ["4", "T"], ["16", "T"], ["543", "T"], ["1", "T"], ["46", "PD"], ["5", "D"]],
    ],
  };
  // embellishing chords: [tokens, index of the embellishing chord, type]
  const EMB = [
    [["1", "543", "16"], 1, "passing"], [["16", "543", "1"], 1, "passing"], [["1", "76", "16"], 1, "passing"], [["4", "164", "46"], 1, "passing"],
    [["1", "56", "1"], 1, "neighbor"], [["1", "565", "1"], 1, "neighbor"], [["16", "4", "16"], 1, "neighbor"].slice(0, 0),
    [["1", "464", "1"], 1, "pedal"], [["4", "164", "57", "1"], 1, "pedal"], [["2", "164", "5"], 1, "pedal"],
    [["1", "16", "4"], 1, "arpeggiating"], [["4", "46", "5"], 1, "arpeggiating"], [["5", "56", "1"], 1, "arpeggiating"],
  ].filter(x => x.length);
  const EMBN = { passing: "Passing chord", neighbor: "Neighbor chord", pedal: "Pedal chord", arpeggiating: "Arpeggiating chord" };
  const EMBW = { passing: "its bass passes by step between two structural chords, like a harmonized passing tone", neighbor: "its bass steps away from and back to the same note, like a harmonized neighbor tone", pedal: "its bass holds (or repeats) the bass of a neighboring chord, like a harmonized pedal tone", arpeggiating: "its bass skips between members of the same harmony" };

  // succession types from chord symbols (in a random key)
  const PAT = {
    circle: [[[3, "m"], [6, "m"], [2, "m"], [5, "M"], [1, "M"]], [[1, "M"], [4, "M"], [7, "d"], [3, "m"], [6, "m"], [2, "m"], [5, "M"], [1, "M"]], [[3, "7"], [6, "7"], [2, "7"], [5, "7"], [1, "M"]], [[6, "m7"], [2, "m7"], [5, "7"], [1, "M7"]]],
    practice: [[[1, "M"], [4, "M"], [5, "M"], [1, "M"]], [[1, "M"], [2, "m"], [5, "7"], [1, "M"]], [[1, "M"], [6, "m"], [4, "M"], [5, "M"]], [[1, "M"], [4, "M"], [2, "m"], [5, "7"], [1, "M"]]],
    retro: [[[-7, "M"], [4, "M"], [1, "M"]], [[5, "M"], [4, "M"], [1, "M"]], [[1, "M"], [5, "M"], [2, "M"], [6, "M"], [3, "M"]], [[2, "m"], [6, "m"], [5, "M"], [4, "M"]]],
    stream: [[[6, "m"], [5, "M"], [4, "M"], [3, "M"]], [[1, "M"], [2, "M"], [3, "M"], [-4.5, "M"]], [[6, "M"], [5, "M"], [4, "M"], [3, "M"]], [[1, "M"], [7, "m"], [6, "m"], [5, "M"]].slice(0, 0)].filter(x => x.length),
  };
  const PATN = { circle: "Circle progression", practice: "Common-practice progression", retro: "Retrogression", stream: "Chord stream" };
  const PATW = { circle: "the roots fall by 5ths (rise by 4ths) chord after chord, around the circle of fifths.", practice: "it follows the usual T → PD → D → T pattern.", retro: "the roots move “backwards” (right to left on the progression chart), like V–IV or ♭VII–IV–I.", stream: "the chords simply follow a stepwise bass line, without progression or retrogression." };
  const patChord = (H, k, d, q) => {
    let r;
    if (d === -7) r = H.down(H.deg(k, 1), 1, 2);          // ♭VII
    else if (d === -4.5) r = H.up(H.deg(k, 1), 3, 6);     // ♯IV (whole-tone stream)
    else r = H.deg(k, d);
    return H.chord(r, q).sym;
  };

  const FACTS = [
    ["Which pattern of root motion drives most common-practice progressions?", "roots falling by 5ths (rising by 4ths)", ["roots rising by 5ths", "roots moving by half step", "roots moving by tritone"], "Moving left to right on the progression chart is mostly motion by descending 5ths."],
    ["Which chord can progress to any other chord?", "the tonic", ["the dominant", "the supertonic", "the leading-tone chord"], "The tonic begins and ends harmonic patterns."],
    ["V going to vi instead of I is called…", "a deceptive resolution", ["a retrogression", "a plagal motion", "a chord stream"], "vi is a tonic substitute."],
    ["Why is vii° less common than V?", "diminished chords are weak (no perfect 5th)", ["it has no leading tone", "it's a pre-dominant", "it can't be inverted"], "V and vii° share dominant function."],
    ["Which two pre-dominant chords can substitute for each other?", "IV and ii", ["V and vi", "I and iii", "ii and V"], "They share pre-dominant function."],
    ["The phrase model is…", "T → PD → D → (T)", ["D → PD → T", "T → D → PD", "PD → T → D"], "Tonic area, pre-dominant area, dominant area, (tonic)."],
    ["Which is the most common way to expand the dominant area?", "the cadential ⁶₄", ["the Neapolitan", "a plagal cadence", "a chord stream"], "I⁶₄ decorates V at the cadence."],
    ["The doo-wop progression is…", "I – vi – ii – V (or I – vi – IV – V)", ["I – IV – I – V", "i – ♭VII – ♭VI – V", "I – V – vi – IV"], "I–vi is a tonic prolongation, then around the circle."],
    ["The Andalusian cadence is…", "a chord stream down a tetrachord, such as i – ♭VII – ♭VI – V", ["V – I in minor", "IV – I", "ii – V – I"], "Common in flamenco, rhythm and blues, and jazz."],
    ["In rock music, a common retrogression is…", "♭VII – IV – I", ["ii – V – I", "IV – V – I", "vi – ii – V"], "The reverse path around the circle of fifths."],
    ["Which chords are usually most “structural”?", "diatonic, root-position chords on strong beats, especially at cadences", ["inverted chords on weak beats", "chromatic chords with non-chord tones", "turnaround chords"], "Key, meter, inversion, prolongation and cadence all matter."],
    ["Turnaround chords are…", "not structural", ["always structural", "the strongest chords in the phrase", "always tonic chords"], "Cadence chords are structural; turnaround chords are not."],
  ];

  function make(mode, H) {
    if (mode === "func") {
      const k = H.randKey(["major", "minor"]), [t, f] = H.rnd(FUNC[k.mode]), c = H.tok(k, t);
      return H.mc(`In ${k.label}, what function does {rn:${c.rn}} (${c.sym}) have?`, FN[f], Object.values(FN), `${f === "T" ? "Tonic chords are home: I (and its inversions)." : f === "PD" ? "ii and IV (with their inversions and sevenths) lead to the dominant." : "V and vii° (with their inversions and sevenths) lead to the tonic."}`, { kicker: "Function", topic: "func" });
    }
    if (mode === "prog") {
      const k = H.key(H.rnd(H.KEYS.major), "major"), isP = Math.random() < .5, [a, b] = H.rnd(isP ? PROG : RETRO);
      const A = H.tok(k, a), B = H.tok(k, b), ans = isP ? "Progression" : "Retrogression";
      const w = isP ? (a === "1" ? "I can move to any chord." : a === "4" && b === "1" ? "IV–I is plagal motion, a common exception." : a === "5" && b === "6" ? "V–vi is a deceptive resolution." : a === "6" && b === "5" ? "vi can work as a pre-dominant, so vi–V isn't a retrogression." : "It moves left to right on the progression chart, toward the tonic.")
        : "It moves right to left on the progression chart, away from the tonic.";
      return H.mc(`In ${k.label}: is {rn:${A.rn}} → {rn:${B.rn}} (${A.sym} → ${B.sym}) a progression or a retrogression?`, ans, ["Progression", "Retrogression"], w, { kicker: "Progression?", play: H.satbPlay((H.voiceToks(k, [a, b]) || { vs: [] }).vs), playLabel: "Play it", topic: "func" });
    }
    if (mode === "area") {
      const k = H.randKey(["major", "minor"]), tpl = H.rnd(AREA[k.mode]), i = 1 + Math.floor(Math.random() * (tpl.length - 2));
      const x = H.voiceToks(k, tpl.map(t => t[0]));
      if (!x) return null;
      const a = tpl[i][1], c = x.chords[i];
      const w = c.rn === "I64" ? (a === "D" ? "Here the I⁶₄ resolves to V: it's a cadential ⁶₄, an embellishment of the dominant." : "Here the I⁶₄ is part of a tonic expansion (a passing ⁶₄), not a cadential ⁶₄.") : a === "T" ? "It sits inside the tonic area: the music hasn't left the tonic yet." : a === "PD" ? "It leads toward the dominant." : "It belongs to the dominant area, just before the tonic (or the half cadence).";
      return H.mc(`In ${k.label}: which area of the phrase model does the highlighted chord belong to?`, FN[a] + " area", Object.values(FN).map(v => v + " area"), w + ` Areas: ${tpl.map(t => t[1]).join(" – ")}.`, { kicker: "Phrase model", staff: H.satbSpec(x, { hl: [i] }), playQ: H.satbPlay(x.vs, .85), playQLabel: "Play", topic: "struct" });
    }
    if (mode === "embel") {
      const k = H.randKey(["major", "minor"]), [toks, i, type] = H.rnd(EMB), x = H.voiceToks(k, toks);
      if (!x) return null;
      return H.mc(`In ${k.label}: what kind of embellishing chord is highlighted?`, EMBN[type], Object.values(EMBN), `It's a ${EMBN[type].toLowerCase()}: ${EMBW[type]}.`, { kicker: "Embellishing chords", staff: H.satbSpec(x, { hl: [i] }), playQ: H.satbPlay(x.vs, .85), playQLabel: "Play", topic: "struct" });
    }
    if (mode === "pattern") {
      const type = H.rnd(Object.keys(PAT)), seq = H.rnd(PAT[type]);
      const k = H.key(H.rnd(["C", "G", "D", "F", "B♭", "A", "E"]), "major");
      const syms = seq.map(([d, q]) => patChord(H, k, d, q)).map(s => `{sym:${s}}`).join(" – ");
      return H.mc(`What kind of harmonic succession is this? ${syms}`, PATN[type], Object.values(PATN), `${PATN[type]}: ${PATW[type]}`, { kicker: "Patterns", topic: "func" });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Concepts" });
  }

  function reference(H) {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Area</th><th scope="col">Chords</th><th scope="col">Moves to</th></tr></thead><tbody>
      <tr><td><b>Tonic (T)</b></td><td>I (expanded with I⁶, vi, iii, passing and neighbor chords)</td><td>PD or D</td></tr>
      <tr><td><b>Pre-dominant (PD)</b></td><td>IV, ii (and vi as in vi–V)</td><td>D</td></tr>
      <tr><td><b>Dominant (D)</b></td><td>V, vii° (expanded with the cadential ⁶₄)</td><td>T</td></tr></tbody></table></div>
      <p class="legend">Progression chart (major): iii → vi → IV/ii → V/vii° → I, and I can go anywhere. Exceptions: IV–I (plagal) and vi–V. Moving right to left is retrogression.</p>`;
  }

  const sf = (H, U, k, toks, cap, o) => H.satbFig(U, k, toks, cap, o);
  // Adam's MTC 501 examples: his typeset excerpts (lyrics left out) with short recordings
  // ===== “Will You Love Me Tomorrow”: a play-along chord chart (bar starts found by beat tracking the recording) =====
  const WY_T = [3.13, 6.2, 9.29, 12.33, 15.37, 18.44, 21.5, 24.54, 27.56, 30.6, 33.65, 36.66, 39.71, 42.75, 45.79, 48.85, 51.87, 54.92, 57.93, 60.91, 63.88, 66.87, 69.85, 72.82, 75.77, 78.79, 81.76, 84.73, 87.72, 90.79, 93.81, 96.83];
  const WY_RN = { C: "I", F: "IV", G: "V", G7: "V7", E7: "V7/vi", Am: "vi", Em: "iii", D7: "V7/V", Dm7: "ii7" };   // in C major
  const WY_L = [["1", "C – F G", "T – PD – D"], ["2", "C – G7 –", "T – D"],
    ["3–4", "E7 – Am – F G C –", "a circle progression: E7 ({rn:V7/vi}) is a chromatic variant of iii, F (IV) substitutes for ii, and F–G–C is PD–D–T"],
    ["5–6 (bridge)", "F – Em – F G C –", "IV prolonged (F–Em–F), then PD–D–T"],
    ["7–8", "F – Em – Am D7 Dm7 G7", "the same IV-to-iii chord stream starts again but turns into a circle: iii – vi – V⁷/V – ii⁷ – V⁷, with D7–Dm7 prolonging the pre-dominant"]];
  const wyChart = () => { let n = 0; return `<div class="wy-chart" role="group" aria-label="Chord chart, one box per bar. Click a box to play from that bar.">
    <div class="wy-row"><span class="wy-line">Intro</span><div class="wy-bars"><button type="button" class="wy-bar wy-intro" data-t="0" aria-label="Intro: play from the start">intro</button></div><span class="wy-what"></span></div>
    ${WY_L.map(([ln, ch, what]) => `<div class="wy-row"><span class="wy-line">Line ${ln}</span><div class="wy-bars">${ch.split(" ").map(c => { const t = WY_T[n++]; return `<button type="button" class="wy-bar${c === "–" ? " cont" : ""}" data-t="${t}" aria-label="Bar ${n}: ${c === "–" ? "chord continues" : c + ", " + WY_RN[c].replace(/\//g, " of ")}">${c === "–" ? "–" : `<span class="wy-sym">{sym:${c}}</span><span class="wy-rn">{rn:${WY_RN[c]}}</span>`}</button>`; }).join("")}</div><span class="wy-what">${what}</span></div>`).join("")}</div>`; };
  function wyWire(root) {
    const a = root.querySelector(".hs-fig audio"), bs = [...root.querySelectorAll(".wy-bar")]; if (!a || !bs.length) return;
    const T = bs.map(b => +b.dataset.t); let cur = -1, raf = 0;
    const set = () => { const x = a.currentTime; let i = -1; T.forEach((t, k) => { if (t <= x + .03) i = k; }); if (a.paused && x === 0) i = -1;
      if (i !== cur) { if (cur >= 0) { bs[cur].classList.remove("on"); bs[cur].removeAttribute("aria-current"); } if (i >= 0) { bs[i].classList.add("on"); bs[i].setAttribute("aria-current", "true"); } cur = i; }
      bs.forEach((b, k) => b.classList.toggle("past", i >= 0 && k < i)); };
    const loop = () => { set(); if (!a.paused && root.isConnected) raf = requestAnimationFrame(loop); };
    a.addEventListener("play", () => { cancelAnimationFrame(raf); loop(); }); ["pause", "seeked", "timeupdate", "ended"].forEach(ev => a.addEventListener(ev, set));
    const go = t => { try { a.currentTime = t; } catch (e) {} const p = a.play(); if (p && p.catch) p.catch(() => {}); set(); };
    bs.forEach((b, k) => b.addEventListener("click", () => { if (a.readyState >= 1) return go(T[k]); a.addEventListener("loadedmetadata", () => go(T[k]), { once: true }); a.preload = "auto"; a.load(); }));
  }
  const FU = `<p class="note lcite fair-use" data-fair-use></p>`;
  const AUD = (f, label) => `<audio controls preload="none" src="assets/audio/harmsucc/${f}.mp3" aria-label="${label}" style="width:100%">This browser can't play this audio clip.</audio>`;
  const IMG = (f, w, h, alt) => `<img src="assets/img/harmsucc/${f}.png" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">`;
  const EX = (f, w, h, alt, cap, audLabel) => `<figure class="lfig hs-fig">${audLabel ? AUD(f, audLabel) : ""}${IMG(f, w, h, alt)}<figcaption><p>${cap}</p>${FU}</figcaption></figure>`;
  const YT = (id, label) => `<a href="https://youtu.be/${id}" target="_blank" rel="noopener">${label}</a>`;

  // ===== Progression chart (Adam's layout: build/… PSD "Harmonic prog chart"): boxes, arrows, the V→vi arc and the tonic circle, drawn as SVG.
  // Minor adds a VII box at the left. Slots: c0 (minor only) c1 c2 pdT pdB dT dB t =====
  const CHART = {
    major: { c1: "iii", c2: "vi", pdT: "ii", pdB: "IV", dT: "V", dB: "vii°", t: "I" },
    minor: { c0: "VII", c1: "III", c2: "VI", pdT: "ii°", pdB: "iv", dT: "V", dB: "vii°", t: "i" } };
  const CMIDI = { major: { iii: [64, 67, 71], vi: [57, 60, 64], ii: [62, 65, 69], IV: [65, 69, 72], V: [67, 71, 74], "vii°": [59, 62, 65], I: [60, 64, 67] },
    minor: { VII: [55, 59, 62], III: [60, 64, 67], VI: [65, 69, 72], "ii°": [59, 62, 65], iv: [62, 65, 69], V: [64, 68, 71], "vii°": [56, 59, 62], i: [57, 60, 64] } };
  const CAP = { c0: "a 5th above III", c1: "a 5th above the next box", c2: "a 5th above ii", pd: "Pre-dominant", d: "Dominant", t: "Tonic" };
  const SLOTPOS = { c0: "first box", c1: "box before the pre-dominants (far left)", c2: "box just before the pre-dominants", pdT: "upper middle box", pdB: "lower middle box", dT: "upper box before the tonic", dB: "lower box before the tonic", t: "the circle" };
  function chartSVG(mode, fill, o = {}) {
    const m = mode === "minor", X = m ? 180 : 0, W = 1000 + X, S = 136;
    const box = { c0: [51, 189], c1: [51 + X, 189], c2: [231 + X, 190], pdT: [408 + X, 105], pdB: [408 + X, 273], dT: [591 + X, 106], dB: [591 + X, 274] };
    const lab = (t, x, y, big) => t ? `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Literata, 'Noto Music', serif" font-size="${big ? 60 : 54}" fill="currentColor">${t.replace("°", "<tspan font-size='0.6em' dy='-0.9em'>o</tspan>")}</text>` : "";
    const slot = (id, inner) => o.slots ? `<g class="pc-slot" data-slot="${id}" role="button" tabindex="0" aria-label="${o.aria(id)}">${inner}</g>` : o.play ? `<g class="pc-chord" data-chord="${fill[id]}" role="button" tabindex="0" aria-label="Play ${fill[id]}">${inner}</g>` : inner;
    const st = id => o.state && o.state[id] ? ` class="pc-${o.state[id]}"` : "";
    const sq = id => { const [x, y] = box[id]; return slot(id, `<rect${st(id)} x="${x}" y="${y}" width="${S}" height="${S}" fill="var(--fi-card, #fff)" stroke="currentColor" stroke-width="7"/>${lab(fill[id], x + S / 2, y + S / 2 + 2)}`); };
    const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="4" marker-end="url(#pcA${o.uid})"/>`;
    const ids = (m ? ["c0"] : []).concat(["c1", "c2", "pdT", "pdB", "dT", "dB"]);
    const caps = o.caps ? [m ? ["c0", 51 + S / 2] : null, ["c1", 51 + X + S / 2], ["c2", 231 + X + S / 2], ["pd", 476 + X], ["d", 659 + X], ["t", 860 + X]].filter(Boolean).map(([k, x]) => `<text x="${x}" y="${k === "pd" || k === "d" ? 448 : k === "t" ? 370 : 360}" text-anchor="middle" font-size="19" font-style="italic" fill="currentColor">${k === "c1" && m ? "a 5th above VI" : k === "c1" ? "a 5th above vi" : CAP[k]}</text>`).join("") : "";
    return `<svg class="pc-svg" viewBox="0 0 ${W} 470" role="${o.slots || o.play ? "group" : "img"}" aria-label="${o.label || ""}"><defs><marker id="pcA${o.uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>
      ${m ? arrow(187, 257, 224, 257) : ""}${arrow(187 + X, 257, 224 + X, 257)}${arrow(367 + X, 257, 402 + X, 257)}${arrow(544 + X, 257, 584 + X, 257)}${arrow(727 + X, 257, 768 + X, 257)}
      ${arrow(476 + X, 275, 476 + X, 247)}${arrow(659 + X, 276, 659 + X, 248)}
      <path id="pcArc${o.uid}" d="M${657 + X},${104} C${610 + X},${8} ${380 + X},${-10} ${300 + X},${183}" fill="none" stroke="currentColor" stroke-width="5" marker-end="url(#pcA${o.uid})"/>
      ${o.labels ? `<path id="pcArcT${o.uid}" d="M${300 + X},${183} C${380 + X},${-10} ${610 + X},${8} ${657 + X},${104}" fill="none"/><text font-size="22" font-style="italic" fill="currentColor" dy="-12"><textPath href="#pcArcT${o.uid}" startOffset="50%" text-anchor="middle">deceptive resolution</textPath></text>
      <text x="${476 + X}" y="445" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="1" fill="currentColor">PRE-DOMINANTS</text><text x="${659 + X}" y="445" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="1" fill="currentColor">DOMINANTS</text><text x="${860 + X}" y="375" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="1" fill="currentColor">TONIC</text>` : ""}
      ${ids.map(sq).join("")}
      ${slot("t", `<circle${st("t")} cx="${860 + X}" cy="258" r="81" fill="var(--fi-card, #fff)" stroke="currentColor" stroke-width="7"/>${lab(fill.t, 860 + X, 260, true)}`)}${caps}</svg>`;
  }
  const PC = { mode: "major", place: {}, sel: null, hints: 0, checked: false };
  const pcHTML = () => `<div class="toy pc-act" id="pcAct"><div class="toy-row" role="group" aria-label="Key"><button type="button" class="play" data-pcm="major" aria-pressed="${PC.mode === "major"}">Major</button><button type="button" class="play" data-pcm="minor" aria-pressed="${PC.mode === "minor"}">Minor</button></div>
      <div class="pc-wrap" id="pcBlank"></div>
      <div class="pc-tiles" id="pcTiles" role="group" aria-label="Chords to place"></div>
      <div class="toy-row"><button type="button" class="play" id="pcCheck">Check</button><button type="button" class="play" id="pcHint">Hint</button><button type="button" class="play" id="pcReset">Start over</button></div>
      <p class="pc-say" id="pcSay" aria-live="polite">Drag each chord into a box, or tap a chord and then tap a box.</p></div>`;
  // ---------- phrase-model builder (Dec 22 2026): drag chords into the T, PD and D areas; only moves the phrase model allows are offered ----------
  // Each chord: the area(s) it can sit in, what may follow it inside its area, and (req) chords it must be followed by (a passing or neighbor chord inside the tonic area).
  const PM_AREAS = [["T", "Tonic", "#CFE0F3"], ["PD", "Pre-dominant", "#F3E3B5"], ["D", "Dominant", "#F4D3CC"], ["C", "Tonic (cadence)", "#CFE0F3"]];
  const PM = {
    major: {
      T: { "1": ["16", "6", "543", "76", "56", "4"], "16": ["1", "6", "543", "76"], "6": ["16", "1"], "543": [], "76": [], "56": [], "4": [] },
      req: { "543": ["1", "16"], "76": ["1", "16"], "56": ["1"], "4": ["1", "16"] },
      // from the last tonic-area chord into PD or straight to D
      toPD: { "1": ["4", "2", "26", "27"], "16": ["4", "2", "26", "27"], "6": ["4", "2", "26", "27"] },
      toD: { "1": ["5", "57"], "16": ["5", "57"], "6": ["5"] },
      PD: { "4": ["2", "26", "27", "265"], "2": ["26"], "26": [], "27": [], "265": [] },
      PDtoD: { "4": ["5", "57", "164", "76"], "2": ["5", "57", "164"], "26": ["5", "57", "164", "76"], "27": ["5", "57"], "265": ["5", "57"] },
      D: { "164": ["5", "57"], "5": ["57"], "57": [], "76": [] },
      dreq: { "164": ["5", "57"] },
      toC: { "5": ["1"], "57": ["1"], "76": ["1"] },
      chips: ["1", "16", "6", "543", "56", "76", "4", "2", "26", "27", "265", "164", "5", "57"],
    },
    minor: {
      T: { "1": ["16", "6", "543", "76", "56", "4"], "16": ["1", "6", "543", "76"], "6": ["16", "1"], "543": [], "76": [], "56": [], "4": [] },
      req: { "543": ["1", "16"], "76": ["1", "16"], "56": ["1"], "4": ["1", "16"] },
      toPD: { "1": ["4", "26", "27"], "16": ["4", "26", "27"], "6": ["4", "26", "27"] },
      toD: { "1": ["5", "57"], "16": ["5", "57"], "6": ["5"] },
      PD: { "4": ["26", "27", "265"], "26": [], "27": [], "265": [] },
      PDtoD: { "4": ["5", "57", "164", "76"], "26": ["5", "57", "164", "76"], "27": ["5", "57"], "265": ["5", "57"] },
      D: { "164": ["5", "57"], "5": ["57"], "57": [], "76": [] },
      dreq: { "164": ["5", "57"] },
      toC: { "5": ["1"], "57": ["1"], "76": ["1"] },
      chips: ["1", "16", "6", "543", "56", "76", "4", "26", "27", "265", "164", "5", "57"],
    },
  };
  const PM_ORDER = { T: 0, PD: 1, D: 2, C: 3 };
  // legal next moves from the phrase so far: [{ tok, area, why? }]
  function pmMoves(mode, seq) {
    const R = PM[mode], out = [], add = (toks, area) => (toks || []).forEach(t => out.push({ tok: t, area }));
    if (!seq.length) { add(["1"], "T"); return out; }
    const last = seq[seq.length - 1];
    if (last.area === "C") return out;
    if (last.area === "T") {
      if (R.req[last.tok]) { add(R.req[last.tok], "T"); return out; }
      add(R.T[last.tok], "T"); add(R.toPD[last.tok], "PD"); add(R.toD[last.tok], "D");
    } else if (last.area === "PD") { add(R.PD[last.tok], "PD"); add(R.PDtoD[last.tok], "D"); }
    else if (last.area === "D") {
      if (R.dreq[last.tok]) { add(R.dreq[last.tok], "D"); return out; }
      add(R.D[last.tok], "D"); add(R.toC[last.tok], "C");
    }
    return out;
  }
  const PM_WHY = {
    T: "Tonic area: the tonic in another position, vi (shares two tones with I), or a chord that passes or neighbors between two tonic chords.",
    PD: "Pre-dominant area: IV, ii and their inversions lead toward the dominant. IV often moves up to ii.",
    D: "Dominant area: V, V⁷, vii°⁶, or the cadential ⁶₄ that resolves to V.",
    C: "The phrase closes on the tonic: an authentic cadence.",
  };
  // brackets under the Roman numerals, one per run of chords in the same area (T, PD, D; the cadence tonic gets its own T)
  function pmBrackets(svg, seq) {
    if (!svg || !seq.length) return;
    const NS = "http://www.w3.org/2000/svg", labs = [...svg.querySelectorAll("text")].slice(-seq.length);
    if (labs.length !== seq.length) return;
    const xs = labs.map(t => +t.getAttribute("x")), y0 = Math.max(...labs.map(t => +t.getAttribute("y"))) + 12;
    const runs = []; seq.forEach((s, i) => { const r = runs[runs.length - 1]; if (r && r.a === s.area) r.e = i; else runs.push({ a: s.area, b: i, e: i }); });
    const step = xs.length > 1 ? (xs[xs.length - 1] - xs[0]) / (xs.length - 1) : 60;
    const g = document.createElementNS(NS, "g"); g.setAttribute("class", "pm-brk"); g.setAttribute("aria-hidden", "true");
    runs.forEach(r => {
      const x1 = xs[r.b] - step / 2 + 5, x2 = xs[r.e] + step / 2 - 5;
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", `M${x1} ${y0}v8H${x2}v-8`); path.setAttribute("fill", "none"); path.setAttribute("stroke", "#231D19"); path.setAttribute("stroke-width", "1.4");
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", (x1 + x2) / 2); t.setAttribute("y", y0 + 26); t.setAttribute("text-anchor", "middle"); t.setAttribute("font-size", "15");
      t.setAttribute("font-family", "'Libre Franklin', Arial, sans-serif"); t.setAttribute("font-weight", "700"); t.setAttribute("fill", "#231D19");
      t.textContent = r.a === "C" ? "T" : r.a;
      g.append(path, t);
    });
    svg.appendChild(g);
    const vb = (svg.getAttribute("viewBox") || "").split(/[ ,]+/).map(Number);
    if (vb.length === 4) { const need = y0 + 34 - vb[1]; if (need > vb[3]) { const h = svg.getAttribute("height"); if (h && !/%/.test(h)) svg.setAttribute("height", +h * need / vb[3]); vb[3] = need; svg.setAttribute("viewBox", vb.join(" ")); } }
    svg.setAttribute("aria-label", (svg.getAttribute("aria-label") || "Phrase") + ". Areas: " + runs.map(r => ({ T: "tonic", PD: "pre-dominant", D: "dominant", C: "tonic" })[r.a]).join(", ") + ".");
  }
  function pmWire(root, H, k0, tools) {
    const box = root.querySelector(".pm-act"); if (!box) return;
    const $ = s => box.querySelector(s), R = t => H.rich(t);
    let mode = k0 && k0.mode === "minor" ? "minor" : "major", seq = [], sel = null, x = null;
    const key = () => H.key("C", mode);
    const rnOf = t => { const v = H.voiceToks(key(), [t]); return v ? v.chords[0].rn : t; };
    const say = t => { $(".pm-say").innerHTML = t; };
    const voiced = () => seq.length ? H.voiceToks(key(), seq.map(s => s.tok)) : null;
    function draw() {
      const moves = pmMoves(mode, seq), ok = new Set(moves.map(m => m.tok));
      x = voiced();
      // areas with the chords placed in them
      $(".pm-zones").innerHTML = PM_AREAS.map(([a, nm, col]) => {
        const here = seq.map((s, i) => [s, i]).filter(([s]) => s.area === a), open = moves.some(m => m.area === a);
        return `<div class="pm-zone${open ? " open" : ""}" data-zone="${a}" style="--pm:${col}" role="button" tabindex="0" aria-label="${nm} area${open ? ", accepts the selected chord" : ""}">
          <b class="pm-zh">${nm}</b><span class="pm-in">${here.map(([s, i]) => `<span class="pm-ch">${R(`{rn:${x ? x.chords[i].rn : rnOf(s.tok)}}`)}</span>`).join(" ") || (open ? '<span class="pm-hint">drop here</span>' : "")}</span></div>`; }).join("");
      $(".pm-chips").innerHTML = PM[mode].chips.map(t => { const on = ok.has(t);
        return `<button type="button" class="pc-tile pm-chip" data-pm="${t}" draggable="${on}" ${on ? "" : "disabled"} aria-pressed="${sel === t}">${R(`{rn:${rnOf(t)}}`)}</button>`; }).join("");
      if (x) { tools.drawStaff($(".pm-staff"), H.satbSpec(x)); pmBrackets($(".pm-staff svg"), seq); } else $(".pm-staff").innerHTML = seq.length ? "" : '<p class="small pm-empty">Your phrase appears here.</p>';
      const done = seq.length && seq[seq.length - 1].area === "C";
      const hc = seq.length && seq[seq.length - 1].area === "D" && !PM[mode].dreq[seq[seq.length - 1].tok];
      $('[data-pmb="play"]').disabled = !seq.length; $('[data-pmb="undo"]').disabled = !seq.length;
      $(".pm-status").innerHTML = done ? "✓ A complete phrase: T → " + (seq.some(s => s.area === "PD") ? "PD → " : "") + "D → T. Play it, or start another."
        : hc ? "You could stop here: ending on the dominant makes a <b>half cadence</b>. Or add the tonic for an authentic cadence."
        : moves.length ? `Lit chords can come next. ${seq.length ? "" : "Every phrase starts on the tonic."}` : "";
    }
    const playAll = () => { if (x) tools.play(H.satbPlay(x.vs, .9)); };
    function place(t, area) {
      const m = pmMoves(mode, seq).find(m => m.tok === t && (!area || m.area === area));
      if (!m) { const any = pmMoves(mode, seq).find(m => m.tok === t); say(any ? `That chord belongs in the ${PM_AREAS.find(a => a[0] === any.area)[1].toLowerCase()} area here.` : "That chord can't come next."); return; }
      seq.push({ tok: t, area: m.area }); sel = null; draw();
      if (x) tools.play(H.satbPlay(x.vs.slice(-2), .9));
      const prev = seq[seq.length - 2], req = PM[mode].req[t] || (m.area === "D" && PM[mode].dreq[t]);
      say(`${R(`{rn:${x ? x.chords[seq.length - 1].rn : rnOf(t)}}`)} in the ${PM_AREAS.find(a => a[0] === m.area)[1].toLowerCase()} area. ` +
        (req ? (m.area === "D" ? "A cadential ⁶₄ must resolve to V." : `It only decorates the tonic, so the tonic has to come back next.`) : PM_WHY[m.area]) +
        (prev && PM_ORDER[m.area] > PM_ORDER[prev.area] ? "" : ""));
    }
    box.addEventListener("click", e => {
      const md = e.target.closest("[data-pmm]"); if (md) { mode = md.dataset.pmm; seq = []; sel = null; box.querySelectorAll("[data-pmm]").forEach(b => b.setAttribute("aria-pressed", b === md)); draw(); say(""); return; }
      const c = e.target.closest("[data-pm]"); if (c && !c.disabled) {
        const t = c.dataset.pm, areas = [...new Set(pmMoves(mode, seq).filter(m => m.tok === t).map(m => m.area))];
        if (areas.length === 1) { place(t, areas[0]); return; }   // only one place it can go: put it there
        sel = sel === t ? null : t; draw(); if (sel) say("Now tap the area it belongs in."); return; }
      const z = e.target.closest("[data-zone]"); if (z && sel) { place(sel, z.dataset.zone); return; }
      const b = e.target.closest("[data-pmb]"); if (!b) return;
      if (b.dataset.pmb === "play") playAll();
      if (b.dataset.pmb === "undo") { seq.pop(); draw(); say(""); }
      if (b.dataset.pmb === "clear") { seq = []; draw(); say(""); }
    });
    box.addEventListener("keydown", e => { const z = e.target.closest("[data-zone]"); if (z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); z.click(); } });
    box.addEventListener("dragstart", e => { const c = e.target.closest("[data-pm]"); if (c) { e.dataTransfer.setData("text/plain", c.dataset.pm); e.dataTransfer.effectAllowed = "move";
      const zs = new Set(pmMoves(mode, seq).filter(m => m.tok === c.dataset.pm).map(m => m.area)); box.querySelectorAll("[data-zone]").forEach(z => z.classList.toggle("target", zs.has(z.dataset.zone))); } });
    box.addEventListener("dragend", () => box.querySelectorAll("[data-zone]").forEach(z => z.classList.remove("target", "over")));
    box.addEventListener("dragover", e => { const z = e.target.closest("[data-zone]"); if (z && z.classList.contains("target")) { e.preventDefault(); z.classList.add("over"); } });
    box.addEventListener("dragleave", e => { const z = e.target.closest("[data-zone]"); if (z) z.classList.remove("over"); });
    box.addEventListener("drop", e => { const z = e.target.closest("[data-zone]"); if (!z) return; e.preventDefault(); const t = e.dataTransfer.getData("text/plain"); if (t) place(t, z.dataset.zone); });
    draw();
  }
  const PM_HTML = () => `<h3>Build a phrase</h3><div class="pm-act">
      <p>Drag a chord into an area (or tap it). Only chords that can come next are lit, so every phrase you build follows the model. You hear each new chord with the one before it.</p>
      <div class="sw-tog" role="group" aria-label="Mode"><button class="lk" data-pmm="major" aria-pressed="true">C major</button><button class="lk" data-pmm="minor" aria-pressed="false">C minor</button></div>
      <div class="pm-zones"></div>
      <div class="pm-chips" role="group" aria-label="Chords"></div>
      <p class="pm-status small" aria-live="polite"></p>
      <div class="pm-staff staff"></div>
      <p class="pm-say" aria-live="polite"></p>
      <div class="sw-tog"><button class="lk" data-pmb="play">Play the phrase</button><button class="lk" data-pmb="undo">Undo</button><button class="lk" data-pmb="clear">Start over</button></div></div>`;
  function pcWire(root, tools) {
    const act = root.querySelector("#pcAct"); if (!act) return;
    const ans = () => CHART[PC.mode], say = t => { act.querySelector("#pcSay").textContent = t; };
    const draw = () => {
      const a = ans(), state = {};
      if (PC.checked) Object.keys(a).forEach(id => { if (PC.place[id]) state[id] = PC.place[id] === a[id] ? "ok" : "no"; });
      act.querySelector("#pcBlank").innerHTML = chartSVG(PC.mode, PC.place, { slots: true, uid: "b", caps: PC.hints > 0, state, label: `Blank progression chart, ${PC.mode}`, aria: id => `${SLOTPOS[id]}: ${PC.place[id] ? PC.place[id] + (state[id] === "ok" ? ", correct" : state[id] === "no" ? ", not right" : "") : "empty"}` });
      const used = new Set(Object.values(PC.place));
      if (!PC.order || PC.order.length !== Object.keys(a).length || PC.order.some(c => !Object.values(a).includes(c))) { PC.order = Object.values(a); for (let i = PC.order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [PC.order[i], PC.order[j]] = [PC.order[j], PC.order[i]]; } }
      act.querySelector("#pcTiles").innerHTML = PC.order.filter(c => !used.has(c)).map(c => `<button type="button" class="pc-tile" draggable="true" data-tile="${c}" aria-pressed="${PC.sel === c}">${c.replace("°", "<sup>o</sup>")}</button>`).join("") || `<span class="small">All placed. Press Check.</span>`;
    };
    const put = (id, c) => { Object.keys(PC.place).forEach(k => { if (PC.place[k] === c) delete PC.place[k]; }); PC.place[id] = c; PC.sel = null; PC.checked = false; draw(); say(`${c} placed in the ${SLOTPOS[id]}.`); };
    act.addEventListener("click", e => {
      const m = e.target.closest("[data-pcm]"); if (m) { PC.mode = m.dataset.pcm; PC.place = {}; PC.sel = null; PC.hints = 0; PC.checked = false; act.querySelectorAll("[data-pcm]").forEach(x => x.setAttribute("aria-pressed", String(x === m))); draw(); say(`${PC.mode === "minor" ? "Minor" : "Major"}: ${Object.keys(ans()).length} chords to place.`); return; }
      const t = e.target.closest("[data-tile]"); if (t) { PC.sel = PC.sel === t.dataset.tile ? null : t.dataset.tile; draw(); if (PC.sel) say(`${PC.sel} selected. Now tap a box.`); return; }
      const sl = e.target.closest("[data-slot]"); if (sl) { const id = sl.dataset.slot; if (PC.sel) put(id, PC.sel); else if (PC.place[id]) { const c = PC.place[id]; delete PC.place[id]; PC.checked = false; draw(); say(`${c} taken out.`); } return; }
      if (e.target.closest("#pcCheck")) { const a = ans(), ids = Object.keys(a), right = ids.filter(id => PC.place[id] === a[id]).length; PC.checked = true; draw();
        say(right === ids.length ? "All correct. That's the chart." : `${right} of ${ids.length} correct${Object.keys(PC.place).length < ids.length ? ", and some boxes are still empty" : ""}. Boxes in red need another look.`); return; }
      if (e.target.closest("#pcHint")) { const a = ans();
        if (PC.hints === 0) { PC.hints = 1; draw(); say("Hint: the labels under the chart name each column. Start from the tonic and work right to left: each box to the left has a root a 5th higher."); return; }
        const miss = Object.keys(a).find(id => PC.place[id] !== a[id]); if (!miss) { say("Everything is already in place."); return; }
        PC.hints++; put(miss, a[miss]); say(`Hint: ${a[miss]} goes in the ${SLOTPOS[miss]}.`); return; }
      if (e.target.closest("#pcReset")) { PC.order = null; PC.place = {}; PC.sel = null; PC.hints = 0; PC.checked = false; draw(); say("Cleared."); }
    });
    act.addEventListener("keydown", e => { const sl = e.target.closest("[data-slot]"); if (sl && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); sl.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
    act.addEventListener("dragstart", e => { const t = e.target.closest("[data-tile]"); if (t) { e.dataTransfer.setData("text/plain", t.dataset.tile); e.dataTransfer.effectAllowed = "move"; } });
    act.addEventListener("dragover", e => { if (e.target.closest("[data-slot]")) e.preventDefault(); });
    act.addEventListener("drop", e => { const sl = e.target.closest("[data-slot]"); if (!sl) return; e.preventDefault(); const c = e.dataTransfer.getData("text/plain"); if (c) put(sl.dataset.slot, c); });
    draw();
  }
  const PCREF = { mode: "major" };
  const refHTML = () => `<div class="toy pc-ref" id="pcRef"><div class="toy-row" role="group" aria-label="Key"><button type="button" class="play" data-pcr="major" aria-pressed="${PCREF.mode === "major"}">Major</button><button type="button" class="play" data-pcr="minor" aria-pressed="${PCREF.mode === "minor"}">Minor</button><span class="small">Tap a chord to hear it (in C major or A minor).</span></div><div class="pc-wrap" id="pcRefChart"></div></div>`;
  function refWire(root, tools) {
    const box = root.querySelector("#pcRef"); if (!box) return;
    const draw = () => { const f = CHART[PCREF.mode]; box.querySelector("#pcRefChart").innerHTML = chartSVG(PCREF.mode, f, { play: true, labels: true, uid: "r", label: PCREF.mode === "major" ? "Progression chart in major: iii to vi to ii or IV (IV can move up to ii) to V or vii diminished (vii diminished can move up to V) to I. An arc from V back to vi." : "Progression chart in minor: VII to III to VI to ii diminished or iv (iv can move up to ii diminished) to V or vii diminished (vii diminished can move up to V) to i. An arc from V back to VI." }); };
    box.addEventListener("click", e => { const b = e.target.closest("[data-pcr]"); if (b) { PCREF.mode = b.dataset.pcr; box.querySelectorAll("[data-pcr]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); draw(); return; }
      const c = e.target.closest("[data-chord]"); if (c) tools.play({ chords: [CMIDI[PCREF.mode][c.dataset.chord]], gap: 1.2 }); });
    box.addEventListener("keydown", e => { const c = e.target.closest("[data-chord]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); c.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
    draw();
  }
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { intro: { kick: "Why chords go where they go", html: "<p>The chords in a key don't follow each other at random. In most tonal music, from Bach to pop, chords take on a few roles (tonic, pre-dominant and dominant), and progressions usually move through those roles in a predictable order, building tension and releasing it.</p><p>This lesson introduces those functions and shows them on a progression chart and in the phrase model, then looks at circle progressions, progressions that move “backwards,” and chords that only decorate other chords.</p>" }, defMode: "major", steps: [
    { title: "Chord functions", kick: "Tonic, pre-dominant, dominant", keyed: "both", nokeys: true, render: (H, k, U) => `${BIG("chord", `Chord <b>progression</b> (the succession from one harmony to the next) follows patterns typical of a style.`)}<p>In common-practice music, diatonic chords group into three <b>functions</b>:</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Function</th><th scope="col">In ${k.label}</th></tr></thead><tbody>
      <tr><td><b>Tonic (T)</b></td><td>{rn:${H.rnOf(k, 1)}} (home)</td></tr><tr><td><b>Pre-dominant (PD)</b></td><td>{rn:${H.rnOf(k, 4)}}, {rn:${H.rnOf(k, 2)}} (and {rn:${H.rnOf(k, 6)}} in {rn:${H.rnOf(k, 6)}}–{rn:V})</td></tr><tr><td><b>Dominant (D)</b></td><td>{rn:V}, {rn:vii°}</td></tr></tbody></table></div>
      <p>Chords that share two tones with the tonic ({rn:${H.rnOf(k, 6)}}, {rn:${H.rnOf(k, 3)}}) can extend the tonic area. In minor, chord qualities change to fit the mode, including the raised 6th and 7th degrees.</p>`
      + H.check(`In ${k.label}, what function does {rn:${H.rnOf(k, 2)}} have?`, "Pre-dominant", ["Tonic", "Dominant"], "ii (like IV) leads to the dominant.") },
    { title: "The progression chart", kick: "Which chord goes where", render: (H) => `<p>Common progressions in major move left to right across this chart, toward the tonic:</p>
      ${refHTML()}
      <p>The tonic is the star, and the other chords are planets whose pull toward it depends on how close they are. The farther right a chord sits, the stronger its pull to keep moving right. The tonic can go anywhere.</p>
      <p>Each box to the left has a root a 5th above the one it leads to: {rn:vi} is a 5th above {rn:ii}, {rn:iii} a 5th above {rn:vi}. {rn:IV} and {rn:ii} share pre-dominant function, and {rn:IV} often moves up to {rn:ii}. {rn:V} and {rn:vii°} share dominant function. Diminished chords have no perfect 5th, so {rn:vii°} is much less common than {rn:V}. The arc is the <b>deceptive resolution</b>: {rn:V} going to {rn:vi} instead of {rn:I}.</p>
      <p>In minor the chart grows a box at the left. {rn:VII}, built on the lowered 7th degree, is a 5th above {rn:III} and leads to it the way {rn:V} leads to {rn:I}. The dominants still use the raised leading tone, so {rn:V} is major and {rn:vii°} diminished.</p>
      <p>Two common exceptions: <b>plagal motion</b> {rn:IV}–{rn:I}, and {rn:vi} as a pre-dominant in {rn:vi}–{rn:V} (even more common: {rn:VI}–{rn:V} in minor).</p>
`
      + H.check("Is V → IV a progression or a retrogression?", "Retrogression", ["Progression"], "It moves right to left on the chart."),
      after: (root, H, k, tools) => refWire(root, tools) },
    { title: "Fill in the chart", kick: "Drag the chords into place", render: () => `${BIG("chord", `Every chord has a home on the chart, and common-practice progressions move from left to right, toward the tonic.`)}<p>Put each chord in its box. Drag it, or tap a chord and then tap a box; tap a placed chord to take it back out. Switch to Minor for the longer chart. Hint shows labels under the columns first, then fills in one box at a time.</p>${pcHTML()}<p>For class: <a href="chord-progressions-in-real-songs.html">Chord Progressions in Real Songs</a> puts the chart to work on five songs.</p>`,
      after: (root, H, k, tools) => pcWire(root, tools) },
    { title: "The phrase model", kick: "T → PD → D → (T)", render: (H, k, U) => {
      const kk = k && k.vf ? k : H.key("C", "major"), FNC = { T: ["Tonic", "#CFE0F3"], PD: ["Pre-dominant", "#F3E3B5"], D: ["Dominant", "#F4D3CC"] };
      // a row of chords with a colored band for each area; toks: [[token, area], …]
      const band = (toks, cap) => { const x = H.voiceToks(kk, toks.map(t => t[0])); if (!x) return "";
        const runs = []; toks.forEach((t, i) => { if (runs.length && runs[runs.length - 1].a === t[1]) runs[runs.length - 1].c.push(x.chords[i].rn); else runs.push({ a: t[1], c: [x.chords[i].rn] }); });
        return `<div class="hs-band">${U.fig(H.satbSpec(x), cap, { small: true, play: H.satbPlay(x.vs, .9) })}
          <ol class="hs-areas" aria-label="Areas of the phrase">${runs.map(r => `<li style="flex:${r.c.length} 1 0;background:${FNC[r.a][1]}"><b>${FNC[r.a][0]}</b> ${r.c.map(c => `{rn:${c}}`).join(" ")}</li>`).join("")}</ol></div>`; };
      return `${BIG("route", `Common-practice phrases move through three <b>areas</b>: <b>tonic (T) → pre-dominant (PD) → dominant (D) → (T)</b>. An area can hold many chords, so a chord's area depends on <b>where it sits in the phrase</b>, not only on its Roman numeral.`)}
      <p>T can move to PD or D; PD only to D; D only to T. Each area can be <b>expanded</b> with several chords: the tonic as in {rn:I}–{rn:IV}–{rn:I6}–{rn:V43}–{rn:I}, the pre-dominant as {rn:IV}–{rn:ii} before {rn:V}, the dominant with the cadential six-four, {rn:I64}–{rn:V7}.</p>
      <h3>Finding the areas in a long progression</h3>
      <ol class="hs-find"><li><b>Start at the cadence.</b> The <b>dominant area</b> is the V (or V⁷, vii°) that leads to the cadence, plus anything that prolongs it right before: a cadential {rn:I64} on the strong beat, or V moving to V⁷.</li>
      <li><b>Step back once.</b> The chords that lead into that dominant, usually {rn:IV}, {rn:ii}, {rn:ii6} (and {rn:vi} when it goes straight to V), are the <b>pre-dominant area</b>.</li>
      <li><b>Everything before that is the tonic area</b>, as long as the tonic keeps coming back. A chord that sits <b>between two tonic chords</b> only decorates the tonic, even if it is usually a pre-dominant or dominant chord: the {rn:IV} in {rn:I}–{rn:IV}–{rn:I}, or the {rn:V43} in {rn:I}–{rn:V43}–{rn:I6}. Ask: does I return before the cadence? Then the chord in between is part of a <b>tonic prolongation</b>.</li>
      <li><b>Check the six-fours.</b> A {rn:I64} on a strong beat that moves to V belongs to the dominant (cadential ⁶₄). A {rn:I64} or {rn:V64} passing between two tonic chords belongs to the tonic area.</li></ol>
      <div class="lfigs one">${band([["1", "T"], ["4", "T"], ["16", "T"], ["543", "T"], ["1", "T"], ["26", "PD"], ["5", "D"]], "IV and V⁴₃ appear early, but each sits between tonic chords: the whole first half is one tonic prolongation. ii⁶ starts the drive to the cadence.")}
      ${band([["1", "T"], ["56", "T"], ["46", "T"], ["164", "T"], ["4", "PD"], ["2", "PD"], ["164", "D"], ["57", "D"], ["1", "T"]], "Two I⁶₄ chords with different jobs: the first passes inside the tonic area; the second, on the way to V⁷, is cadential. V⁶ and IV⁶ in the opening are passing chords in the tonic area.")}</div>
      <p class="small">Areas: <span class="hs-key" style="background:#CFE0F3">T tonic</span> <span class="hs-key" style="background:#F3E3B5">PD pre-dominant</span> <span class="hs-key" style="background:#F4D3CC">D dominant</span></p>
      ${PM_HTML()}
      <p>The tonic area can change position ({rn:I}–{rn:I6}), move to a chord sharing two tones ({rn:vi} or {rn:iii}), or insert ornamental chords between tonics. The pre-dominant area can include {rn:IV}, {rn:ii} and {rn:iii}, and substitutes for them (secondary chords, augmented sixths, the Neapolitan). The dominant area most often uses the cadential ⁶₄, or {rn:V}–{rn:V7}, or {rn:vii°6}–{rn:V7}.</p>`
      + H.check("In I – IV – I⁶ – ii⁶ – V – I, which area is the IV in?", "the tonic area: it sits between two tonic chords", ["the pre-dominant area: IV is always a pre-dominant", "the dominant area", "no area: it's a non-chord tone"], "I returns (as I⁶) after the IV, so the IV decorates the tonic. The pre-dominant area starts with ii⁶.")
      + H.check("A I⁶₄ on a strong beat, followed by V⁷ at the cadence, belongs to…", "the dominant area (a cadential ⁶₄)", ["the tonic area", "the pre-dominant area", "no area"], "The cadential ⁶₄ embellishes V: its 6th and 4th resolve to V's 5th and 3rd."); },
      after: (root, H, k, tools) => pmWire(root, H, k, tools) },
    { title: "Circle progressions", kick: "Down by 5ths", render: (H) => {
      const k = H.key("C", "major");
      const circ = [1, 4, 7, 3, 6, 2, 5, 1].map(d => H.diat(k, d).sym).map(s => `{sym:${s}}`).join(" – ");
      const chrom = [3, 6, 2, 5].map(d => H.chord(H.deg(k, d), "7").sym).concat([H.diat(k, 1).sym]).map(s => `{sym:${s}}`).join(" – ");
      return `<p>A <b>circle progression</b> moves counterclockwise around the circle of fifths for an extended passage: each root falls a 5th (or rises a 4th).</p>
      <p>The <b>diatonic circle</b> uses only notes of the key; a complete one passes through the diminished chord: ${circ}</p>`
      + `<p>Run the whole diatonic circle and it seems to drift from a major key to its relative minor. “Autumn Leaves” does exactly that: ii⁷–V⁷–I–IV in F major, then the same falling 5ths land in D minor, where F's IV is D minor's VI.</p>`
      + EX("autumn-leaves", 2096, 506, "Autumn Leaves, eight bars on a grand staff in F major with chord symbols Gm7, C7, Fmaj7, Bbmaj7, Em7(b5), A7, Dm7. Analysis under the bass: F major ii7, V7, I, IV, overlapping with D minor VI, ii half-diminished 7, V7, i.", "Joseph Kosma, “Autumn Leaves,” sung by Nat King Cole. Roots fall by 5ths the whole way: G–C–F–B♭–E–A–D.", "Autumn Leaves, Nat King Cole, excerpt")
      + `<p>A <b>chromatic circle</b> keeps root motion by perfect 4ths/5ths regardless of key, usually as a stream of major or dominant 7th chords: ${chrom}. Jazz bridges often run through an extended chromatic circle.</p>
      <p>The bridge of Duke Jordan's “Jordu” is two of them. The tune is in C minor; the first half of the bridge starts on the dominant and falls by 5ths, all dominant 7ths, until it cadences on D♭⁷. Then the whole phrase is moved down a whole step before the tune comes back to C minor.</p>`
      + EX("jordu", 2200, 668, "Jordu, bridge, two lines of melody in C minor with chord symbols G7, C7, F7, Bb7, Eb7, Ab7, Db7, then F7, Bb7, Eb7, Ab7, Db7, Gb7, N.C.", "Duke Jordan, “Jordu,” bridge (bar 11 on).", "Jordu, excerpt")
      + `<p>The <b>doo-wop progression</b> moves along the circle too: {rn:I}–{rn:vi}–{rn:ii}–{rn:V}, as in ${YT("2sAHiR0rkJg", "“Why Do Fools Fall in Love”")} (Frankie Lymon and the Teenagers), or {rn:I}–{rn:vi}–{rn:IV}–{rn:V}, as in ${YT("425GpjTSlS4", "“Please Mr. Postman”")} (the Marvelettes). In both, I–vi is a tonic prolongation.</p>`;
    } },
    { title: "An analysis", kick: "Common practice in a pop song", render: (H) => `${BIG("flag", `Common-practice harmony isn't only for classical music: many pop songs follow the same chart, chord for chord.`)}<p>Gerry Goffin and Carole King's “Will You Love Me Tomorrow” runs on common-practice principles from start to finish. Press play: each box lights up as its bar goes by, one box per bar (– means the chord continues). Each box shows the chord symbol and its Roman numeral in C major. Click a box to hear the recording from there.</p>
      <figure class="lfig hs-fig">${AUD("will-you-love-me-tomorrow", "Carole King, Will You Love Me Tomorrow, excerpt")}<figcaption><p>Gerry Goffin and Carole King, “Will You Love Me Tomorrow,” recorded by Carole King on <i>Tapestry</i> (1971).</p>${FU}</figcaption></figure>
      ${wyChart()}
      <p>Line 1 is the whole phrase model in four bars. Line 2 skips the pre-dominant. Lines 3 and 4 stretch the model out with a circle that starts far from home, on E7, and walks back by 5ths.</p>`, after: root => wyWire(root) },
    { title: "Retrogression", kick: "Backwards around the circle", render: (H) => `${BIG("repeat", `A <b>retrogression</b> reverses common-practice motion, moving right to left on the chart: {rn:V}–{rn:IV}, {rn:iii}–{rn:ii}, {rn:ii}–{rn:vi}.`)}<p>(I–V isn't one, since I can go anywhere; neither is vi–V.)</p>
      <p>In rock, retrogressions often follow the reverse path around the circle of fifths, especially {rn:♭VII}–{rn:IV}–{rn:I}. Jimi Hendrix's “Hey Joe” pushes that path out five stops, C – G – D – A – E, and implies two keys on the way.</p>`
      + EX("hey-joe", 2168, 520, "Hey Joe, four bars of melody with chord symbols C, G, D, A, E. Analysis below in E: flat VI, flat III, flat VII, IV, I; or in G: IV, I, then in E: IV of IV, IV, I.", "Jimi Hendrix, “Hey Joe.” Heard in E, it's ♭VI–♭III–♭VII–IV–I; heard as starting in G, it's IV–I, then IV/IV–IV–I in E.", "Hey Joe, Jimi Hendrix, excerpt")
      + `<p>Bruce Hornsby's “The Way It Is” uses two kinds of diatonic retrogression: roots falling by 4ths (ii–vi) and roots falling by step (V–IV). Look only at the strong beats, though, and the phrase is common practice, ii – V – I, until it ends on IV: a plagal half cadence.</p>`
      + EX("the-way-it-is", 2168, 531, "The Way It Is, four bars in G with chord symbols Am7, Em, D, C, G, D, C(add2). Brackets mark three retrogressions, ii to vi, V to IV, V to IV, and a longer bracket marks the common-practice line ii, V, I, IV.", "Bruce Hornsby and the Range, “The Way It Is” (1986).", "The Way It Is, excerpt")
      + `<p>Pachelbel's Canon works the same way. The bass alternates retrogressive falling 4ths with progressive rising steps, but the main chords on each downbeat make a progression, I – vi – IV – IV – V. The second chord in each of the first three bars embellishes.</p>`
      + EX("canon-in-d", 2160, 317, "Canon in D bass line in D major, half notes D, A, B, F sharp, G, D, G, A. Main progression chords below: I, vi, IV, IV, V; embellishing chords: V, iii, I.", "Johann Pachelbel, Canon in D, the ground bass with its main and embellishing chords.", "Canon in D, excerpt") },
    { title: "Chord streams", kick: "Following the bass", keyed: "minor", nokeys: true, render: (H, k, U) => {
      const and = [[1, "m"], [7, "M"], [6, "M"], [5, "M"]].map(([d, q]) => { const r = d === 5 ? H.deg(k, 5) : H.deg(k, d); return H.chord(r, q).sym; }).map(s => `{sym:${s}}`).join(" – ");
      return `<p>In some music, root-position chords simply harmonize a stepwise bass line, following neither progression nor retrogression: a <b>chord stream</b>. Harmonizations can be diatonic or chromatic (often major chords over every bass note). A rock favorite puts major chords over the notes of the natural minor scale.</p>
      <p>The <b>Andalusian cadence</b> is a chord stream down a tetrachord, such as {rn:i}–{rn:♭VII}–{rn:♭VI}–{rn:V}: ${and}. It's common in flamenco, rhythm and blues, and jazz.</p>`
        + `<p>Lennon and McCartney's “Here, There and Everywhere” harmonizes a rising bass with diatonic chords, G – Am – Bm – C, each a step above the last.</p>`
        + EX("here-there-everywhere", 2160, 210, "Here, There and Everywhere, two bars in G with chord symbols G, Am, Bm, C over a rising line.", "The Beatles, “Here, There and Everywhere” (1966), opening of the verse.", "Here, There and Everywhere, excerpt")
        + `<p>“(I'm Not Your) Steppin' Stone,” by Tommy Boyce and Bobby Hart for the Monkees, is the rock favorite: major chords on E, G, A and C, the roots of E natural minor's scale steps 1, 3, 4 and 6, every one of them major.</p>`
        + EX("stepping-stone", 2160, 197, "Steppin' Stone, four bars in E with chord symbols E, G, A, C, then E, G, A, C again.", "Tommy Boyce and Bobby Hart, “(I'm Not Your) Steppin' Stone,” recorded by the Monkees (1966).", "Steppin' Stone, the Monkees, excerpt")
        + `<p>${YT("ySA_QYVWj9k", "Flamenco")} uses the Andalusian cadence constantly, and so does Ray Charles' “Hit the Road Jack.” Ann Ronnell's “Willow Weep for Me” has it in bars 3 and 4, where the chords step down under a sequence in the melody. In bars 7 and 8 the descent comes back with chords slipped in between to make a circle progression.</p>`
        + EX("willow-weep-for-me", 2168, 616, "Willow Weep for Me, two lines in F with chord symbols B flat minor 7, G minor 7 flat 5, C7 flat 9, F minor, F7, B flat minor, A flat 9, G flat 7, F7; the second line adds E flat 9, A flat minor 7, D flat 9, G flat 7, C7 sharp 5.", "Ann Ronnell, “Willow Weep for Me” (1932), recorded by Louis Armstrong.", "Willow Weep for Me, Louis Armstrong, excerpt")
        + `<p>Impressionist music can keep one chord type (say, major) over roots moving along the whole-tone scale. Ben Folds Five do it in a rock song: G – F – E♭ – D♭, then E♭ – C♭ – D♭ – E♭ – F, all major chords.</p>`
        + EX("battle-of-who-could-care-less", 2176, 595, "Battle of Who Could Care Less, block chords with symbols G, F, E flat, D flat, then E flat, C flat, D flat, E flat, F.", "Ben Folds Five, “Battle of Who Could Care Less” (1997).", "Battle of Who Could Care Less, excerpt");
    } },
    { title: "Structural or embellishing?", kick: "The harmonic skeleton", render: () => `${BIG("chord", `Some chords are <b>structural</b>; others <b>embellish</b> (ornament) them.`)}<p>Skipping over embellishing chords reveals relationships between non-consecutive chords. What makes a chord more structural:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>The prevailing key</b><p>Diatonic chords are more structural than chromatic ones; chords with non-chord tones are weaker.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Meter</b><p>Chords on strong beats (and strong bars) are more structural. Watch for syncopation and agogic accents.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Inversion</b><p>Inverted chords tend to be weaker than root-position ones.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Prolongation</b><p>Chords inside a larger pattern that extends one area (tonic area, dominant area) form a region bordered by a harmony. In I – V⁶ – IV⁶ – I⁶₄ – IV – ii – I⁶₄ – V⁷, the first four chords are a tonic area, the next two pre-dominant, the last two dominant: the first I⁶₄ is a tonic, the second a cadential ⁶₄.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Cadences</b><p>Cadence chords are always structural; turnaround chords are not.</p></div></li></ul>` },
    { title: "Embellishing chords", kick: "Harmonized non-chord tones", render: (H) => `${BIG("stairs", `Embellishing chords share names with non-chord tones: you can think of them as non-chord tones harmonized, with a whole chord made to fit the bass.`)}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Passing chord</b><p>{rn:V43} between {rn:I} and {rn:I6}, carrying the bass up by step.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Neighbor chord</b><p>{rn:V6} between two tonics; the bass steps down and back.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Arpeggiating chord</b><p>{rn:I}–{rn:I6}, the bass skipping within one harmony.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Pedal chord</b><p>{rn:IV64} over a held tonic bass, between two tonics.</p></div></li></ul>
      <figure class="lfig hs-fig"><img src="assets/img/harmsucc/embellishing-chords.png" width="2042" height="460" alt="Four embellishing chords in G minor on a grand staff. Gm/Bb to F/A to Gm is labeled passing chord, with an arrow along the stepwise bass B flat, A, G. Gm to Gm/Bb is labeled arpeggiating chord, with an arc over the bass skip G to B flat. A half-diminished 7/C to A7 is labeled root position secondary chord. Gm/D to D over a held D is labeled pedal chord. Analysis: i6, V6, i, i6, ii half-diminished 6-5, V7, i 6-4 to 5-3." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px"><figcaption><p>Embellishing chords in G minor: passing (V⁶ between i⁶ and i), arpeggiating (i to i⁶), a root-position secondary chord, and a pedal chord (the cadential ⁶₄ over a held D).</p></figcaption></figure>
      <h3>Video: real emotional chords</h3>
      <p>Before the video, listen to ${YT("S2I51Fa8uAs", "Randy Newman's recording of “Real Emotional Girl”")} with the sheet music (<a href="https://www.sheetmusicplus.com/en/product/real-emotional-girl-19324266.html" target="_blank" rel="noopener">available from Sheet Music Plus</a>), then come back and watch the walkthrough.</p>
      <figure class="lfig"><video controls preload="metadata" playsinline src="assets/video/Real%20Emotional%20Chords%20-%20audio%20improved.mp4" style="width:100%;height:auto;border-radius:8px;background:#000"><track kind="captions" srclang="en" label="English" src="assets/video/real-emotional-chords.vtt">This browser can't play this video.</video><figcaption><p>Adam Silverman, “Real Emotional Chords” (5:37): structural and embellishing chords in Randy Newman's “Real Emotional Girl.” Captions available (CC).</p></figcaption></figure>
      <p>The <b>cadential ⁶₄</b> is a special pedal chord that decorates the dominant at a cadence. Root-position <b>secondary chords</b> (like V⁷/V) can also embellish the diatonic chords they lead to.</p>` },
    { title: "In context", kick: "A hymn phrase", render: () => `<p>Take the hymn “Nearer, My God, to Thee” in F. In the first phrase each harmony mostly lasts a whole bar: B♭ through bar 2, F through bar 3 (changing inversion), C in bar 4. Bar 1 has three chords, but F is the strongest: on the downbeat and twice as long as the other two.</p>
      <figure class="lfig hs-fig"><img src="assets/img/harmsucc/nearer-phrase-1.png" width="2104" height="511" alt="Nearer, My God, to Thee, phrase 1, four bars in F for four voices with chord symbols F, C7, Dm, B flat, F, F/A, F, C." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px"><figcaption><p>Phrase 1: a three-bar tonic prolongation, then the dominant.</p></figcaption></figure>
      <ul><li>All the chords are diatonic, so their strength depends on how close they sit to the tonic on the progression chart: mostly F and C (C7), with some B♭ and a little Dm.</li>
      <li>The only inversion, F/A in bar 3, is an <b>arpeggiating chord</b>: its bass moves between members of the same chord.</li>
      <li>The weak C7 and Dm in bar 1 form a <b>tonic prolongation</b> leading to the B♭ (IV) of bar 2, which itself connects the tonics of bars 1 and 3.</li>
      <li>So the first phrase is a three-bar tonic prolongation and a cadence on the dominant: a I–V structure.</li></ul>
      <p>The second phrase starts the same way but cadences differently. Its structure is I–IV–V–I, with the dominant expanded by a cadential ⁶₄ (F/C to C7).</p>
      <figure class="lfig hs-fig"><img src="assets/img/harmsucc/nearer-phrase-2.png" width="2104" height="523" alt="Nearer, My God, to Thee, phrase 2, four bars in F with chord symbols F, C7, Dm, B flat, F/C, C7, F." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px"><figcaption><p>Phrase 2: I–IV–V–I, the V⁷ prolonged by the cadential ⁶₄.</p></figcaption></figure>
      <p>The third phrase adds a <b>pedal chord</b>, B♭/F, inside a long tonic prolongation that runs from its first bar to the middle of its last.</p>
      <figure class="lfig hs-fig"><img src="assets/img/harmsucc/nearer-phrase-3.png" width="2104" height="508" alt="Nearer, My God, to Thee, phrase 3, four bars in F with chord symbols F, B flat/F, F, then B flat, F, C." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px"><figcaption><p>Phrase 3: B♭/F over a held F is a pedal chord.</p></figcaption></figure>` },
    { title: "Quick check", kick: "Before the drills", render: (H) => [FACTS[1], FACTS[5], FACTS[9], FACTS[11]].map(([q, a, w, y]) => H.check(q, a, w, y)).join("") },
  ] };

  return {
    key: "silverapps-harmsucc-v1", lesson, make, reference,
    modes: [{ id: "func", kicker: "Function" }, { id: "prog", kicker: "Progression?" }, { id: "area", kicker: "Phrase model" }, { id: "embel", kicker: "Embellishing chords" }, { id: "pattern", kicker: "Patterns" }, { id: "concepts", kicker: "Concepts" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "Which two chords share pre-dominant function in major?", "a": "{rn:IV} and {rn:ii}", "w": ["{rn:V} and {rn:vii°}", "{rn:I} and {rn:vi}", "{rn:iii} and {rn:V}"], "hint": "Check the function table.", "why": "IV and ii are pre-dominants. V and vii° are dominants."}, {"s": 2, "q": "On the progression chart, each box leads to the box to its right. How are their roots related?", "a": "each root is a 5th above the next one along", "w": ["each root is a step below", "each root is a 3rd above", "the roots are the same"], "hint": "vi leads to ii, iii leads to vi.", "why": "Moving right, roots fall by 5ths: iii → vi → ii → V → I."}, {"s": 2, "q": "What does the arc on the chart, V going to vi, represent?", "a": "the deceptive resolution", "w": ["a plagal cadence", "a retrogression", "a modulation"], "hint": "V is expected to go to I.", "why": "V → vi instead of I is the deceptive resolution."}, {"s": 2, "q": "Is ii → V a progression or a retrogression?", "a": "a progression", "w": ["a retrogression", "neither", "only in minor"], "hint": "Progressions move left to right on the chart.", "why": "ii sits left of V, so ii → V moves toward the tonic: a progression."}, {"s": 4, "q": "In the phrase model, where can the pre-dominant area go?", "a": "only to the dominant", "w": ["only to the tonic", "anywhere", "back to the tonic or to the dominant"], "hint": "T can go to PD or D; D only to T.", "why": "T → PD → D → (T). PD leads only to D."}, {"s": 5, "q": "A circle progression's roots…", "a": "fall by 5ths (or rise by 4ths)", "w": ["rise by step", "fall by 3rds", "stay the same"], "hint": "It moves counterclockwise around the circle of fifths.", "why": "iii – vi – ii – V – I: each root falls a 5th."}, {"s": 7, "q": "Which of these is a retrogression?", "a": "{rn:V} – {rn:IV}", "w": ["{rn:IV} – {rn:V}", "{rn:I} – {rn:V}", "{rn:vi} – {rn:V}"], "hint": "I can go anywhere, and vi–V is a common exception.", "why": "V → IV moves right to left on the chart."}, {"s": 8, "q": "The Andalusian cadence, i – ♭VII – ♭VI – V, is an example of a…", "a": "chord stream down a tetrachord", "w": ["circle progression", "plagal cadence", "tonic prolongation"], "hint": "Root-position chords over a stepwise bass.", "why": "Cm – B♭ – A♭ – G harmonizes a falling bass line, one chord per step."}, {"s": 9, "q": "Which chord is likely to be more structural?", "a": "a root-position diatonic chord on a strong beat", "w": ["an inverted chord on a weak beat", "a chromatic chord inside a turnaround", "a chord full of non-chord tones"], "hint": "Key, meter, inversion and cadences all count.", "why": "Diatonic, root position and strong beats all make a chord more structural."}, {"s": 10, "q": "V⁴₃ between I and I⁶, with the bass walking up by step, is a…", "a": "passing chord", "w": ["neighbor chord", "pedal chord", "cadential ⁶₄"], "hint": "Embellishing chords share names with non-chord tones.", "why": "The bass passes from 1 to 3 through 2: a passing chord."}];
