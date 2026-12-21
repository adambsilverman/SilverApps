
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

// ===== "Brother, Can You Spare a Dime?" (Jay Gorney / E. Y. Harburg, 1932), bars 1–8: Adam's lead sheet and six piano settings (images in assets/img/dime/),
// the melody and chords as data, and a figure that hides an arrangement's chord symbols until "Show the chords" reveals them with their regions shaded.
// Shared by the Lead Sheets lesson (leadsheets.js) and the Piano Accompaniment lesson (accomp.js). Time in quarter-note beats; bar 1 starts at 0.
window.DIME = (() => {
  const NM = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"];
  const name = m => NM[((m % 12) + 12) % 12];
  // melody: [start, length, midi, syllable]
  const MEL = [[0, .75, 60, "Once"], [.75, .25, 62, "I"], [1, .75, 63, "built"], [1.75, .25, 65, "a"], [2, .5, 67, "rail-"], [2.5, 1.5, 72, "-road"],
    [4, 1, 71, "made"], [5, .5, 67, "it"], [5.5, 2.5, 70, "run"], [8, 1, 69, "Made"], [9, .5, 65, "it"], [9.5, 1, 68, "race"], [10.5, .5, 70, "a-"], [11, 1, 68, "-gainst"], [12, 4, 67, "time"],
    [16, .75, 65, "Once"], [16.75, .25, 63, "I"], [17, .75, 62, "built"], [17.75, .25, 63, "a"], [18, .5, 65, "rail-"], [18.5, 1.5, 67, "-road"],
    [20, 1, 63, "now"], [21, .5, 60, "it's"], [21.5, 2.5, 63, "done"], [24, .75, 62, "Bro-"], [24.75, .25, 60, "-ther"], [25, .75, 59, "can"], [25.75, .25, 60, "you"], [26, .5, 62, "spare"], [26.5, 1, 63, "a"], [27.5, 3.5, 60, "dime"]];
  const CHORD = { "Cm": [[0, 3, 7], 0, "C–E♭–G"], "G7/D": [[7, 11, 2, 5], 2, "G–B–D–F, D in the bass"], "C7/E": [[0, 4, 7, 10], 4, "C–E–G–B♭, E in the bass"], "F": [[5, 9, 0], 5, "F–A–C"],
    "B♭/D": [[10, 2, 5], 2, "B♭–D–F, D in the bass"], "E♭": [[3, 7, 10], 3, "E♭–G–B♭"], "G7": [[7, 11, 2, 5], 7, "G–B–D–F"], "Dm7(♭5)": [[2, 5, 8, 0], 2, "D–F–A♭–C"],
    "A♭7": [[8, 0, 3, 6], 8, "A♭–C–E♭–G♭"], "Fm6": [[5, 8, 0, 2], 5, "F–A♭–C–D"] };
  const CH = [[0, "Cm"], [4, "G7/D"], [6, "C7/E"], [8, "F"], [10, "B♭/D"], [12, "E♭"], [14, "G7"], [16, "Dm7(♭5)"], [18, "G7"], [20, "Cm"], [22, "A♭7"], [24, "Fm6"], [26, "G7"], [28, "Cm"], [30, "G7"]];
  const END = 32;
  const inChord = (sym, m) => CHORD[sym][0].includes(((m % 12) + 12) % 12);
  // non-chord tones: by start beat ("h" + region start for a note held over into a region)
  const NCT = { .75: "a passing tone (C–D–E♭)", 1.75: "a passing tone (E♭–F–G)", 5.5: "an anticipation: B♭ arrives before C7/E, where it's the 7th",
    9.5: "a chromatic step down from A (the 3rd of F), held over into the next chord", h10: "held over: A♭ against B♭ adds a 7th (it sounds like B♭7), pulling toward E♭",
    11: "the 7th of B♭ again (B♭7), resolving down to G over E♭", 16.75: "a passing tone (F–E♭–D)", 17.75: "a passing tone (D–E♭–F)", 25: "a neighbor tone (C–B–C)",
    26.5: "an escape tone: a step up from D, then a leap down to C", h30: "held over from C minor: the singer is still on C when the G7 arrives", 27.5: "an anticipation: C arrives just before the C minor chord" };
  // images: chord-symbol boxes [system, x0, x1, y0, y1] and system bands [y0, y1], in pixels of the original scans
  const IMG = {"leadsheet":{"w":2248,"h":777,"sys":[[50,370],[405,770]],"ch":[[0,251,356,81,142],[0,852,1001,72,149],[0,1126,1268,72,173],[0,1348,1410,80,141],[0,1623,1759,72,149],[0,1941,2020,81,139],[0,2071,2169,75,141],[1,197,394,429,500],[1,490,588,435,501],[1,745,849,441,502],[1,976,1089,435,500],[1,1170,1297,434,501],[1,1540,1637,435,501],[1,1840,1969,415,502],[1,1991,2089,435,501]]},"alberti":{"w":2240,"h":960,"sys":[[0,430],[465,935]],"ch":[[0,298,403,11,72],[0,791,940,2,79],[0,1014,1156,2,103],[0,1264,1326,10,71],[0,1493,1630,2,79],[0,1742,1821,11,69],[0,1960,2058,5,71],[1,244,441,485,556],[1,491,640,488,565],[1,733,838,497,558],[1,939,1053,491,556],[1,1181,1307,490,557],[1,1442,1540,491,557],[1,1713,1818,471,558],[1,1918,2016,491,557]]},"block":{"w":2232,"h":973,"sys":[[0,435],[470,945]],"ch":[[0,290,395,14,75],[0,844,993,5,82],[0,1092,1235,5,106],[0,1301,1363,13,74],[0,1550,1687,5,82],[0,1827,1906,14,72],[0,2000,2097,8,74],[1,236,433,493,564],[1,513,662,496,573],[1,748,853,505,566],[1,987,1101,499,564],[1,1188,1314,498,565],[1,1479,1576,499,565],[1,1756,1861,478,566],[1,1923,2020,499,565]]},"stride":{"w":2200,"h":981,"sys":[[0,445],[475,965]],"ch":[[0,267,372,14,75],[0,785,934,5,82],[0,1024,1166,5,105],[0,1251,1313,13,74],[0,1490,1627,5,82],[0,1758,1837,14,72],[0,1953,2051,8,74],[1,213,410,498,569],[1,479,576,504,570],[1,714,819,510,571],[1,944,1058,504,569],[1,1166,1293,503,570],[1,1448,1546,504,570],[1,1710,1824,483,571],[1,1907,2005,504,570]]},"singer":{"w":2248,"h":1622,"sys":[[0,795],[820,1600]],"ch":[[0,303,408,28,89],[0,851,1000,19,96],[0,1079,1221,19,119],[0,1297,1359,27,88],[0,1526,1663,19,96],[0,1812,1891,28,86],[0,1998,2095,22,88],[1,249,446,843,914],[1,528,625,849,915],[1,765,870,855,916],[1,963,1077,849,914],[1,1149,1275,848,915],[1,1519,1616,849,915],[1,1801,1930,829,916],[1,1978,2075,849,915]]},"pulse":{"w":2216,"h":973,"sys":[[0,440],[478,950]],"ch":[[0,277,382,22,83],[0,814,963,13,90],[0,1048,1191,13,114],[0,1276,1338,21,82],[0,1512,1649,13,90],[0,1775,1854,22,80],[0,1967,2064,16,82],[1,223,420,500,571],[1,489,638,503,580],[1,725,829,512,573],[1,954,1068,506,571],[1,1177,1303,505,572],[1,1459,1556,506,572],[1,1717,1834,486,573],[1,1918,2015,506,572]]},"bassline":{"w":2224,"h":1149,"sys":[[0,505],[535,1140]],"ch":[[0,283,388,17,78],[0,769,918,8,108],[0,1012,1155,8,108],[0,1226,1288,16,77],[0,1460,1597,8,85],[0,1712,1791,17,75],[0,1976,2073,11,77],[1,229,426,559,630],[1,510,659,562,639],[1,716,820,571,632],[1,928,1042,565,630],[1,1195,1321,564,631],[1,1470,1568,565,631],[1,1710,1822,544,632],[1,1950,2047,565,631]]},"rhythm":{"w":2248,"h":1627,"sys":[[0,800],[815,1610]],"ch":[[0,299,368,34,78],[0,845,958,26,85],[0,1075,1183,26,99],[0,1296,1340,34,99],[0,1515,1616,26,85],[0,1787,1832,34,75],[0,1991,2054,29,77],[1,247,404,829,882],[1,505,568,835,883],[1,752,821,840,884],[1,949,1028,835,882],[1,1177,1267,834,883],[1,1533,1596,835,883],[1,1836,1906,840,884],[1,2018,2081,835,883]]}};
  const ALT = { leadsheet: "Lead sheet of the first eight bars of Brother, Can You Spare a Dime? in C minor, 4/4, Medium Slow: melody with lyrics and chord symbols, ending with a first ending and a repeat sign.",
    alberti: "Piano setting: the melody in the right hand, an Alberti bass in left-hand eighth notes.", block: "Piano setting: the melody in the right hand, block chords held in the left hand (half and whole notes).",
    stride: "Piano setting: the melody in the right hand; the left hand plays bass notes on beats 1 and 3 and chords on beats 2 and 4 (boom-chuck in the left hand).",
    singer: "Voice and piano: the vocal line with lyrics on top; the piano's right hand plays chords on beats 2 and 4 and the left hand bass notes on beats 1 and 3.",
    pulse: "Piano setting: the melody in the right hand, left-hand chords repeated on every beat.", rhythm: "Voice and piano: the vocal line in the bass clef (lyrics not shown); the piano's right hand plays chord tones in a steady eighth-note pattern, the left hand half-note bass notes, with the pedal changing for each chord.", bassline: "Piano setting: the melody on top of the right hand with chord tones under it; an active bass line in the left hand." };
  const AUDL = { leadsheet: "the lead sheet played: melody and chords", melody: "the melody alone", alberti: "Alberti bass setting", block: "block chords setting", stride: "boom-chuck in the left hand setting",
    singer: "voice and piano (boom-chuck) setting", pulse: "pulsing chords setting", rhythm: "voice and piano with rhythmicized chords", bassline: "melody with chords and an active bass line" };
  const aud = id => `<audio class="dm-aud" controls preload="none" src="assets/audio/dime/${id}.mp3" aria-label="Brother, Can You Spare a Dime?: ${AUDL[id]}"></audio>`;
  const pc = (v, t) => (v / t * 100).toFixed(2) + "%";
  // a setting with its chord symbols covered; the toggle shows them and shades each chord's region
  function fig(id, cap, o = {}) {
    const d = IMG[id], syms = CH.map(c => c[1]), lab = o.g7d ? syms.map((s, i) => i === 8 ? "G7/D" : s) : syms;
    const regs = d.ch.map(([s, x0], i) => { const nx = d.ch[i + 1] && d.ch[i + 1][0] === s ? d.ch[i + 1][1] : d.w - 12, [y0, y1] = d.sys[s];
      return `<span class="dm-reg${i % 2 ? " alt" : ""}" style="left:${pc(x0 - 12, d.w)};width:${pc(nx - x0, d.w)};top:${pc(y0, d.h)};height:${pc(y1 - y0, d.h)}"></span>`; }).join("");
    const covs = d.ch.map(([s, x0, x1, y0, y1]) => `<span class="dm-cov" style="left:${pc(x0 - 8, d.w)};width:${pc(x1 - x0 + 16, d.w)};top:${pc(y0 - 6, d.h)};height:${pc(y1 - y0 + 12, d.h)}"></span>`).join("");
    return `<figure class="lfig dm-fig"><div class="dm-wrap" tabindex="0" role="region" aria-label="${ALT[id].split(":")[0]}"><div class="dm-score">${regs}<img src="assets/img/dime/${id}.png" alt="${ALT[id]} Chord symbols are hidden until you show them." width="1600" height="${Math.round(d.h * 1600 / d.w)}">${covs}</div></div>
      <figcaption><p>${cap}</p>${aud(id)}<button type="button" class="btn dm-show" data-dmshow aria-pressed="false">Show the chords</button><span class="sr dm-list"> Chords: ${lab.join(", ")}.</span><p class="note lcite fair-use" data-fair-use></p></figcaption></figure>`;
  }
  if (typeof document !== "undefined") document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-dmshow]"); if (!b) return;
    const f = b.closest(".dm-fig"), on = !f.classList.contains("on"); f.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Hide the chords" : "Show the chords"; });
  // region playback: block chord (close position around middle C) + bass + melody notes that start in the region
  function regionPlay(i) {
    const [s, sym] = CH[i], e = i + 1 < CH.length ? CH[i + 1][0] : END, [pcs, bass] = CHORD[sym], spb = 60 / 72, ev = [];
    let b = 55; while (!pcs.includes(b % 12)) b++; const v = [b]; pcs.filter(p => p !== b % 12).forEach(p => { let m = b + 1; while (m % 12 !== p) m++; v.push(m); });
    let bm = 36; while (bm % 12 !== bass) bm++;
    v.forEach(m => ev.push([m, 0, (e - s) * spb, .4])); ev.push([bm, 0, (e - s) * spb, .55]);
    MEL.filter(n => n[0] < e - 1e-6 && n[0] + n[1] > s + 1e-6).forEach(n => { const st = Math.max(n[0], s); ev.push([n[2] + 12, (st - s) * spb, (Math.min(n[0] + n[1], e) - st) * spb * .95, .9]); });
    return { ev };
  }
  return { MEL, CH, CHORD, END, IMG, NCT, inChord, name, fig, aud, regionPlay };
})();

window.FAM = (() => {
  // ===== Understanding Piano Accompaniment: lesson only (practice: the Groove Maker). Examples: Adam's settings of Brother, Can You Spare a Dime? (build/harmony/dime.js). Engine: build/harmony/engine.js =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const C = s => `{sym:${s}}`;
  const SIG = { 2: -1, 5: -1, 6: -1 };   // C minor / E♭ major: letter indices (C = 0)
  const SHOW = `<p class="small">The chord symbols are hidden. Work out which chord each part of the accompaniment spells, then press <b>Show the chords</b> to check: each chord's region is shaded.</p>`;
  // a grand-staff figure of single chords: each column { t, b, lab }
  const gfig = (H, U, cols, cap) => U.fig({ type: "grand", vf: "Eb", sig: SIG, cols: cols.map(c => Object.assign({ labNear: true }, c)) }, cap, { play: { chords: cols.map(c => (c.t || []).concat(c.b || []).map(s => H.midi(H.parse(s)))), gap: 1.3, dur: .95 } });
  // boom-chuck-chuck in 3/4: Cm, Fm, G7, Cm
  const N = (k, d, sym) => Object.assign({ k, d }, sym ? { sym } : {}), R = d => ({ k: [], d });
  const WALTZ = { type: "score", clefs: ["treble", "bass"], time: "3/4", vf: "Eb", sig: SIG, bpm: 132, final: true, rowW: 900, bars: [
    { t: [[R("q"), N(["G3", "C4", "E♭4"], "q", "Cm"), N(["G3", "C4", "E♭4"], "q")]], b: [[N(["C3"], "q"), R("q"), R("q")]] },
    { t: [[R("q"), N(["A♭3", "C4", "F4"], "q", "Fm"), N(["A♭3", "C4", "F4"], "q")]], b: [[N(["F2"], "q"), R("q"), R("q")]] },
    { t: [[R("q"), N(["G3", "B3", "F4"], "q", "G7"), N(["G3", "B3", "F4"], "q")]], b: [[N(["G2"], "q"), R("q"), R("q")]] },
    { t: [[R("q"), N(["G3", "C4", "E♭4"], "q", "Cm"), N(["G3", "C4", "E♭4"], "q")]], b: [[N(["C3"], "q"), R("q"), R("q")]] }] };

  // ----- Try it: drag right-hand chord tones up or down an octave until the top notes make a smooth line (each move a 3rd or less) -----
  const VL = "CDEFGAB", VPC = [0, 2, 4, 5, 7, 9, 11], VACC = { "-1": "♭", "0": "", "1": "♯" };
  const vn = s => { const m = s.match(/^([A-G])(♭|♯)?(\d)$/); return { l: VL.indexOf(m[1]), a: m[2] === "♭" ? -1 : m[2] === "♯" ? 1 : 0, o: +m[3] }; };
  const vmid = n => (n.o + 1) * 12 + VPC[n.l] + n.a, vdn = n => n.o * 7 + n.l, vname = n => VL[n.l] + VACC[n.a] + n.o;
  const VPROG = [["Cm", "C3", "C4 E♭4 G4"], ["Fm", "F2", "F4 A♭4 C5"], ["B♭", "B♭2", "B♭3 D4 F4"], ["E♭", "E♭3", "E♭4 G4 B♭4"], ["A♭", "A♭2", "A♭3 C4 E♭4"], ["Fm", "F2", "F4 A♭4 C5"], ["G", "G2", "G3 B3 D4"], ["Cm", "C3", "C4 E♭4 G4"]];
  const VLO = 52, VHI = 81;   // the right hand stays between E3 and A5
  const VX = { cols: null, msg: "" };
  const vxReset = () => { VX.cols = VPROG.map(([s, b, t]) => ({ s, b: vn(b), t: t.split(" ").map(vn) })); VX.msg = ""; };
  const vtop = c => c.t.reduce((a, n) => vmid(n) > vmid(a) ? n : a);
  function vint(a, b) {   // interval between two notes, by letters: { gen, name }
    const d = vdn(b) - vdn(a), s = vmid(b) - vmid(a), gen = Math.abs(d) + 1, st = Math.abs(s), g7 = (gen - 1) % 7, base = [0, 2, 4, 5, 7, 9, 11][g7] + 12 * Math.floor((gen - 1) / 7), dev = (d < 0 ? -s : s) - base;
    const perf = [0, 3, 4].includes(g7), q = perf ? { "-1": "d", 0: "P", 1: "A" }[dev] : { "-2": "d", "-1": "m", 0: "M", 1: "A" }[dev];
    const nm = gen === 1 ? (st ? "A1" : "same note") : (q || "?") + (gen === 8 ? "8" : gen);
    return { gen, name: nm, up: s > 0, st };
  }
  // the smoothest solution (for "Show me one"): close-position voicings in range, top-note steps of a 3rd or less, least top-line motion
  function vxSolve() {
    const cands = VX.cols.map(c => { const out = [];
      for (let o = 3; o <= 6; o++) c.t.forEach(tn => { const top = Object.assign({}, tn, { o }), tm = vmid(top); if (tm > VHI || tm < VLO + 7) return;
        const rest = c.t.filter(x => x !== tn).map(x => { const y = Object.assign({}, x); y.o = 9; while (vmid(y) >= tm) y.o--; return y; });
        if (rest.some(x => vmid(x) < VLO)) return; out.push([top].concat(rest)); });
      return out; });
    let best = cands[0].map(v => ({ v, cost: Math.abs(vmid(v[0]) - 67) * .1, prev: null }));
    for (let i = 1; i < cands.length; i++) best = cands[i].map(v => { let b = null;
      best.forEach(p => { const it = vint(p.v[0], v[0]); if (it.gen > 3) return; const c = p.cost + it.st + Math.abs(vmid(v[0]) - 67) * .1; if (!b || c < b.cost) b = { v, cost: c, prev: p }; }); return b; }).filter(Boolean);
    let e = best.sort((a, b) => a.cost - b.cost)[0], path = []; while (e) { path.unshift(e.v); e = e.prev; } return path.length === VX.cols.length ? path : null;
  }
  const vxHTML = () => `<div class="toy vx" id="vxt"><h3>Try it: voice the chords so the top notes make a line</h3>
      <p class="small">Every right-hand chord starts as a block with its <b>root as the lowest note</b>, so the top notes leap. <b>Drag a note up or down</b> (or select it and press <b>↑</b> / <b>↓</b>) to move it an octave and change the chord's voicing. Goal: from each chord to the next, the <b>top note</b> moves by <b>a 3rd or less</b>. The left hand keeps the roots.</p>
      <div class="vx-staff"></div>
      <p class="vx-say" aria-live="polite"></p>
      <div class="toy-row"><button class="play" type="button" data-vxplay>▶ Play</button><button class="play" type="button" data-vxtop>▶ Play the top line</button><button class="play" type="button" data-vxsol>Show me one solution</button><button class="play" type="button" data-vxreset>Start over</button></div></div>`;
  function vxDraw(root) { const el = root.querySelector("#vxt"); if (!el) return; if (!VX.cols) vxReset();
    const X0 = 92, CW = 76, W = X0 + CW * VX.cols.length + 14, TB = 150, BB = 268, yT = dn => TB - (dn - 30) * 5, yB = dn => BB - (dn - 18) * 5;
    let s = "";
    for (let i = 0; i < 5; i++) { s += `<line x1="10" x2="${W - 6}" y1="${TB - i * 10}" y2="${TB - i * 10}" stroke="#555" stroke-width="1"/><line x1="10" x2="${W - 6}" y1="${BB - i * 10}" y2="${BB - i * 10}" stroke="#555" stroke-width="1"/>`; }
    s += `<line x1="10" x2="10" y1="${TB - 40}" y2="${BB}" stroke="#555" stroke-width="1.5"/><text x="16" y="${TB + 3}" font-size="52" fill="#333" aria-hidden="true">𝄞</text><text x="16" y="${BB - 8}" font-size="40" fill="#333" aria-hidden="true">𝄢</text>`;
    const tops = VX.cols.map(vtop), ok = []; let good = 0;
    for (let i = 1; i < tops.length; i++) { const it = vint(tops[i - 1], tops[i]); ok.push(it); if (it.gen <= 3) good++; }
    const hx = i => X0 + CW * i + 20;
    // the top line, green where the step is a 3rd or less
    for (let i = 1; i < tops.length; i++) { const it = ok[i - 1], c = it.gen <= 3 ? "#2e8b47" : "#C2381F", x1 = hx(i - 1) + 8, x2 = hx(i) - 8, y1 = yT(vdn(tops[i - 1])), y2 = yT(vdn(tops[i]));
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".75"/><text x="${(x1 + x2) / 2}" y="${Math.min(y1, y2) - 9}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">${it.name}${it.gen <= 3 ? " ✓" : " ✗"}</text>`; }
    VX.cols.forEach((c, i) => { const x = hx(i), span = vmid(c.t.reduce((a, n) => vmid(n) > vmid(a) ? n : a)) - vmid(c.t.reduce((a, n) => vmid(n) < vmid(a) ? n : a));
      s += `<text x="${x}" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#222">${c.s}</text>${span > 12 ? `<text x="${x}" y="56" text-anchor="middle" font-size="11" fill="#C2381F">wider than an octave</text>` : ""}`;
      const led = (dn, y) => { let t = ""; if (dn <= 28) for (let d = 28; d >= dn; d -= 2) t += `<line x1="${x - 11}" x2="${x + 11}" y1="${y(d)}" y2="${y(d)}" stroke="#555"/>`; if (dn >= 40) for (let d = 40; d <= dn; d += 2) t += `<line x1="${x - 11}" x2="${x + 11}" y1="${y(d)}" y2="${y(d)}" stroke="#555"/>`; return t; };
      c.t.forEach((n, j) => { const y = yT(vdn(n)), top = n === tops[i];
        s += led(vdn(n), yT) + `<g class="vx-n" data-c="${i}" data-n="${j}" tabindex="0" role="button" aria-label="${c.s}: ${vname(n).replace("♭", " flat").replace("♯", " sharp")}${top ? ", top note" : ""}. Up or down arrow moves it an octave." style="cursor:ns-resize">
          <rect x="${x - 22}" y="${y - 9}" width="38" height="18" fill="transparent"/>${n.a ? `<text x="${x - 13}" y="${y + 5}" text-anchor="end" font-size="17" fill="#222">${VACC[n.a]}</text>` : ""}<ellipse cx="${x}" cy="${y}" rx="7.5" ry="5.2" transform="rotate(-20 ${x} ${y})" fill="${top ? "#fde3a7" : "#fff"}" stroke="#111" stroke-width="2.4"/></g>`; });
      const b = c.b, yb = yB(vdn(b)); s += (vdn(b) <= 16 ? `<line x1="${x - 11}" x2="${x + 11}" y1="${yB(16)}" y2="${yB(16)}" stroke="#555"/>` : "") + `${b.a ? `<text x="${x - 13}" y="${yb + 5}" text-anchor="end" font-size="17" fill="#555">${VACC[b.a]}</text>` : ""}<ellipse cx="${x}" cy="${yb}" rx="7.5" ry="5.2" transform="rotate(-20 ${x} ${yb})" fill="#fff" stroke="#666" stroke-width="2.2"/>`; });
    el.querySelector(".vx-staff").innerHTML = `<svg viewBox="0 0 ${W} 292" style="width:100%;max-width:${W}px;display:block;touch-action:none;user-select:none" role="group" aria-label="Grand staff: right-hand chords you can move, left-hand roots">${s}</svg>`;
    const all = good === ok.length;
    el.querySelector(".vx-say").innerHTML = (all ? `<b class="sp-ok">Every top note moves by a 3rd or less: a smooth line.</b> Play it, then compare it with the block chords (Start over). The chords now change their voicing, and the right hand hardly moves.` : `<b>${good} of ${ok.length}</b> moves of the top note are a 3rd or less. Look for a red ✗ and move a note of either chord an octave.`) + (VX.msg ? " " + VX.msg : "");
    return all; }
  function vxMove(root, ci, ni, k) { const c = VX.cols[ci], n = c.t[ni], to = Object.assign({}, n, { o: n.o + k }), m = vmid(to);
    if (m < VLO || m > VHI) { VX.msg = `That would take ${vname(n)} out of the right hand's range.`; return false; }
    if (c.t.some((x, j) => j !== ni && vmid(x) === m)) { VX.msg = `${vname(to)} is already in the chord.`; return false; }
    c.t[ni] = to; VX.msg = ""; return true; }
  function vxWire(root, H, tools) { const el = root.querySelector("#vxt"); if (!el) return; const box = el.querySelector(".vx-staff");
    const chord = c => c.t.map(vmid).concat([vmid(c.b)]), redraw = () => vxDraw(root), focus = (c, n) => { const g = box.querySelector(`.vx-n[data-c="${c}"][data-n="${n}"]`); if (g) g.focus(); };
    let drag = null;
    box.addEventListener("pointerdown", e => { const g = e.target.closest(".vx-n"); if (!g) return; e.preventDefault(); drag = { c: +g.dataset.c, n: +g.dataset.n, y: e.clientY, k: 0 }; });
    window.addEventListener("pointermove", e => { if (!drag) return; const sv = box.querySelector("svg"), sc = sv.viewBox.baseVal.width / sv.getBoundingClientRect().width, k = Math.round((drag.y - e.clientY) * sc / 30);
      if (k !== drag.k && vxMove(root, drag.c, drag.n, k - drag.k)) { drag.k = k; redraw(); } });
    window.addEventListener("pointerup", () => { if (!drag) return; const d = drag; drag = null; if (d.k) { tools.play({ chords: [chord(VX.cols[d.c])], gap: 1, dur: .8 }); } redraw(); focus(d.c, d.n); });
    box.addEventListener("keydown", e => { const g = e.target.closest(".vx-n"); if (!g || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return; e.preventDefault(); const c = +g.dataset.c, n = +g.dataset.n;
      if (vxMove(root, c, n, e.key === "ArrowUp" ? 1 : -1)) tools.play({ chords: [chord(VX.cols[c])], gap: 1, dur: .8 }); redraw(); focus(c, n); });
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-vxplay")) tools.play({ chords: VX.cols.map(chord), gap: 1.1, dur: 1 });
      else if (b.hasAttribute("data-vxtop")) tools.play({ chords: VX.cols.map(c => [vmid(vtop(c))]), gap: .7, dur: .65 });
      else if (b.hasAttribute("data-vxreset")) { vxReset(); redraw(); }
      else if (b.hasAttribute("data-vxsol")) { const p = vxSolve(); if (p) { p.forEach((v, i) => { VX.cols[i].t = v; }); VX.msg = "This is one answer; others work too."; } redraw(); } });
    redraw(); }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "From lead sheet to piano part", kick: "One song, many accompaniments", render: () => `${BIG("lead", "A lead sheet gives melody, lyrics and chord symbols. The accompanist turns each symbol into notes, in a rhythm and texture that suit the song.")}<p>Most songs reach a pianist as a <a href="lead-sheets-lesson.html">lead sheet</a>: a melody, its lyrics, and chord symbols. Nothing on the page says what the piano should actually play. That's the accompanist's job: to turn each chord symbol into notes, in a rhythm and texture that suit the song.</p>
      <p>This lesson works from one lead sheet, the first eight bars of <i>Brother, Can You Spare a Dime?</i> (Jay Gorney and E. Y. Harburg, 1932):</p>
      <figure class="lfig lsfig"><img src="assets/img/dime/leadsheet.png" alt="Lead sheet of the first eight bars of Brother, Can You Spare a Dime? in C minor, 4/4, Medium Slow: melody with lyrics and chord symbols (Cm, G7/D, C7/E, F, B-flat/D, E-flat, G7, Dm7 flat 5, G7, Cm, A-flat 7, Fm6, G7, Cm, G7), ending with a first ending and a repeat sign." width="1600" height="553">
      <figcaption>${DIME.aud("leadsheet")}</figcaption></figure>
      <p>Every example that follows is an <b>expansion</b> of this page: the same melody and the same chords, written out for two hands in a different way: block chords, boom-chuck (shared between the hands, then in the left hand alone, and its big cousin, stride), Alberti bass, and an active bass line. Along the way you'll see how to fit the notes in your hands, keep the chords in one place, and decide where the bass goes.</p>
      <p>In each setting the chord symbols are hidden at first. Before you show them, try to work out which chord each part of the accompaniment spells, using the lead sheet above.</p>` },
    { title: "Three jobs for two hands", kick: "Melody, harmony, bass", render: () => `${BIG("layers", "Split the music into three layers: <b>melody</b> on top, <b>harmony</b> in the middle, <b>bass</b> at the bottom.")}<p>A lead sheet gives you a melody and chord symbols. To turn them into a piano part, split the music into three <b>layers</b>:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Melody</b><p>On top, in the right hand, where it's easiest to hear.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Harmony</b><p>The other tones of each chord, tucked <b>under the melody</b> in the right hand (or in the middle of the keyboard).</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Bass</b><p>The lowest note, in the left hand: the chord's root, or the note after the slash in a slash chord.</p></div></li></ul>
      <p>Here is the lead sheet set that way: the melody on top of the right hand with chord tones under it, and a bass line in the left hand.</p>
      ${DIME.fig("bassline", "Melody on top of the right hand, chord tones under it, bass in the left hand.", { g7d: true })}${SHOW}
      <p>When you accompany a <b>singer</b>, leave the melody out: the right hand plays only the chords (see “Keep the chords in one place”).</p>` },
    { title: "Fitting the notes in your hands", kick: "Span, spacing and register", render: (H, k, U) => `${BIG("ruler", "Every note has to be <b>playable</b>: each hand spans about an octave, and low notes need space.")}<p>Every note you write has to be playable. A few rules of thumb:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Each hand spans about an octave</b><p>In the right hand, keep the chord tones within an octave below the melody note, so one hand can hold them all. Two chord tones under the melody is plenty; three gets thick.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Low notes need space</b><p>Close chords low on the keyboard sound muddy. In the bass, play a single note, an octave, or an open 5th, and keep 3rds above about C3.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Leave a gap between the hands</b><p>So they don't collide, and so the chord tones don't bury the melody.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>You don't need every chord tone</b><p>The bass usually has the root; the right hand can leave out the 5th, and should avoid doubling the 3rd.</p></div></li></ul>
      ${gfig(H, U, [{ t: ["G4", "C5", "E♭5"], b: ["C2", "E♭2", "G2"], lab: "muddy" }, { t: ["G4", "C5", "E♭5"], b: ["C2", "G2"], lab: "clear" }, { t: ["G3", "C4", "E♭4", "G4", "C5"], b: ["C3"], lab: "too wide" }, { t: ["C5", "E♭5", "G5"], b: ["C3"], lab: "fits" }], "C minor four ways. A close triad low in the bass is muddy; an open 5th is clear. A right-hand chord wider than an octave doesn't fit one hand; three notes within an octave do.")}` },
    { title: "Keep the chords in one place", kick: "Inversions instead of leaps", render: (H, k, U) => `${BIG("target", "Choose the <b>nearest inversion</b> for each chord, so the right hand barely moves.")}<p>If you play every chord in <b>root position</b>, the right hand jumps around the keyboard and the harmony sounds disjointed. Instead, choose for each chord the <b>inversion</b> closest to the one before: keep common tones, and move the others by the smallest step. The chord shapes then stay in one comfortable <b>register</b>, and the left hand supplies the roots.</p>
      ${gfig(H, U, [{ t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }, { t: ["F4", "A♭4", "C5"], b: ["F2"], lab: "Fm" }, { t: ["G4", "B4", "D5", "F5"], b: ["G2"], lab: "G7" }, { t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }], "Root position every time: the right hand leaps.")}
      ${gfig(H, U, [{ t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }, { t: ["C4", "F4", "A♭4"], b: ["F2"], lab: "Fm" }, { t: ["B3", "D4", "F4", "G4"], b: ["G2"], lab: "G7" }, { t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }], "The nearest inversion each time: the same chords, in one place.")}
      <p>This is how a pianist accompanies a singer from a lead sheet: right-hand chords in the middle of the keyboard, left-hand bass notes, and the singer carries the melody (there's an example in “Boom-chuck and boom-chuck-chuck”).</p>
      <p>A good way to find those voicings is to listen to the <b>top notes</b> of the right-hand chords: they make a line of their own. When each top note moves by a 3rd or less, the chords connect smoothly.</p>${vxHTML()}`
      + H.check("Why play most right-hand chords in changing voicings rather than as blocks with the root as lowest note?", "so the top notes make a smooth line and the hand stays in one place", ["because root position is wrong on a lead sheet", "so the bass is always the 3rd", "to make the chords louder"], "Changing the voicing (which chord tone is on top and on the bottom) keeps common tones and small steps, so the top notes move by a 3rd or less and the hand barely moves."),
      after: (root, H, k, tools) => vxWire(root, H, tools) },
    { title: "The bass doesn't need every beat", kick: "Mark the changes, then get out of the way", render: () => `${BIG("stairs", "The bass marks the <b>chord changes</b> and strong beats, then gets out of the way.")}<p>The bass note tells the listener which chord is sounding. It's strongest on <b>beat 1</b> and on <b>chord changes</b>; after that it can ring, move to another chord tone, or rest. A full chord with its bass on every beat gets heavy fast:</p>
      ${DIME.fig("pulse", "Left-hand chords on every beat: steady, but thick.", { g7d: true })}
      ${DIME.fig("block", "The same chords held for each region: calm, with space for the melody.", { g7d: true })}${SHOW}
      <ul><li>Put bass notes where the chord changes and on strong beats; let them sustain (with the pedal on an acoustic piano).</li>
      <li>When the melody is busy, the accompaniment can be still, and when the melody holds or rests, the accompaniment can move.</li>
      <li>On a held chord, the bass can alternate <b>root and 5th</b> to keep it moving without changing the harmony.</li></ul>` },
    { title: "Block chords", kick: "The simplest texture", render: () => `${BIG("chord", "<b>Block chords</b> play all the chord tones together: the simplest texture.")}<p><b>Block chords</b> play all the chord tones together. Held for each chord's whole region, they suit hymns, slow ballads and the first time you read a song; repeated on the beats, they mark the pulse. Both settings in the step before are block chords: the held one changes only when the chord symbol changes, the other repeats each chord on every beat.</p>
      <p>When the left hand plays the chords, keep them compact and around the octave below middle C, so they don't get muddy. Slash chords such as ${C("G7/D")} and ${C("C7/E")} put their bass note at the bottom of the chord.</p>` },
    { title: "Boom-chuck and boom-chuck-chuck", kick: "Bass on the strong beats, chords on the weak ones", render: (H, k, U) => `${BIG("pulse", "Bass on the <b>strong</b> beats, chords on the <b>weak</b> ones.")}<p>In a <b>boom-chuck</b> pattern the bass (“boom”) takes the strong beats and the chords answer (“chuck”) on the weak ones. In 4/4 that's bass on 1 and 3, chords on 2 and 4; in 2/4, bass on 1, chord on 2. It's the basis of marches, polkas, country, folk and ragtime. The bass can be in the left hand with the chords in the right, as in this accompaniment for a singer:</p>
      ${DIME.fig("singer", "Boom-chuck shared between the hands: left-hand bass on 1 and 3, right-hand chords on 2 and 4.")}${SHOW}
      <p>In 3/4, <b>boom-chuck-chuck</b> is the waltz accompaniment: bass on beat 1, chords on beats 2 and 3.</p>
      ${U.fig(WALTZ, "Boom-chuck-chuck in 3/4: Cm, Fm, G7, Cm.", { follow: true })}`
      + H.check("In a 4/4 boom-chuck pattern, where do the chords usually go?", "beats 2 and 4", ["beats 1 and 3", "every beat", "only beat 1"], "The bass takes the strong beats (1 and 3), the chords the weak ones (2 and 4).") },
    { title: "Boom-chuck in the left hand", kick: "The left hand does both jobs", render: () => `${BIG("hand", "One hand does two jobs: bass and chords in the left, melody free in the right.")}<p>Boom-chuck can also go entirely into the left hand: a bass note on beats 1 and 3, then a chord just above it on 2 and 4. That frees the right hand for the melody, so one player covers melody, harmony and bass.</p>
      ${DIME.fig("stride", "Boom-chuck in the left hand: bass notes on 1 and 3, chords on 2 and 4; the melody in the right hand.")}${SHOW}
      <p>Keep the left-hand chords in one register (nearest inversions again) so the leap back to the bass is the only big move.</p>
      <h3>Stride piano</h3>
      <p><b>Stride</b> piano, from Harlem in the 1910s and 1920s (James P. Johnson, Fats Waller, Willie “The Lion” Smith), takes left-hand boom-chuck and stretches it. The bass notes drop toward the bottom of the keyboard, as single notes or octaves, and the chords sit around middle C, so the left hand leaps an octave or more on almost every beat. The right hand plays the melody in full chords and octaves on top.</p>
      <figure class="lfig ext-fig"><img src="assets/img/dime/waller-effervescent.jpg" width="605" height="558" loading="lazy" alt="Four systems of Fats Waller's Effervescent for solo piano, in E-flat major. The right hand plays the melody in chords and octaves; the left hand alternates low bass notes, many on ledger lines below the bass staff, with chords around middle C.">
        <figcaption>Fats Waller, <i>Effervescent</i>. The left hand leaps between low bass notes on 1 and 3 and chords around middle C on 2 and 4.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/_L5zjY8zV98?start=93&amp;end=127&amp;rel=0" title="Fats Waller, Effervescent, 1:33 to 2:07 (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      <p class="note">The video starts at 1:33 and stops at 2:07. Watch the left hand.</p>` },
    { title: "Alberti bass and broken chords", kick: "Low, high, middle, high", render: () => `${BIG("repeat", "Break each chord into a repeating figure: <b>low–high–middle–high</b>.")}<p>An <b>Alberti bass</b> (after Domenico Alberti, about 1710–1740) breaks each chord into a repeating figure: <b>low–high–middle–high</b>. It's everywhere in Classical keyboard music (Mozart, Haydn, early Beethoven). Keep it in close position, just above the bass, and let it run in steady eighths or sixteenths under the melody.</p>
      ${DIME.fig("alberti", "Alberti bass in eighth notes, with the melody alone in the right hand.", { g7d: true })}${SHOW}
      <p>Other <b>broken-chord</b> patterns spread the chord wider (bass, 5th, octave, then the 3rd above) for ballads; with the pedal they fill out the sound without getting thick.</p>` },
    { title: "Rhythmicized chords", kick: "A steady pattern for a singer", render: () => `${BIG("mic", "Keep the chords moving in a <b>steady rhythm</b>, so the singer doesn't have to supply the pulse.")}<p>Another way to accompany a singer is to keep the chords moving in a <b>steady rhythm</b>. Here the right hand plays each chord as a repeating eighth-note figure (two chord tones on each beat, answered by a single lower note in between), while the left hand holds the bass in <b>half notes</b>, changing only with the chords. The pedal changes with each chord, so the sound stays connected but never blurs two harmonies together.</p>
      ${DIME.fig("rhythm", "Voice (in the bass clef) and piano: right-hand chords in a steady eighth-note pattern, left-hand bass in half notes, pedal changing with each chord.")}${SHOW}
      <ul><li>The pattern gives the song a pulse without the singer having to supply it.</li>
      <li>The right-hand chords stay in one register (nearest inversions), so the figure barely moves as the harmony changes.</li>
      <li>In bar 8 the pattern climbs to lead back to the top of the song: an accompaniment can fill the gaps the melody leaves.</li></ul>` },
    { title: "An active bass line", kick: "Connect the chords", render: () => `${BIG("route", "Connect the chords with a moving <b>bass line</b> of chord tones and steps.")}<p>Instead of repeating roots, the left hand can play a <b>bass line</b>: the chord's bass note on each change, connected by chord tones and steps. A note a step away from the next chord's bass leads into it smoothly. Above it, the right hand keeps the melody on top with chord tones under it.</p>
      ${DIME.fig("bassline", "An active bass line in the left hand; melody and chord tones in the right.", { g7d: true })}${SHOW}
      <p>Slash chords already sketch a line: ${C("Cm")}–${C("G7/D")}–${C("C7/E")}–${C("F")} gives a rising bass C–D–E–F before any extra notes are added.</p>` },
    { title: "Choosing a pattern", kick: "Style, tempo and the melody", render: H => `${BIG("target", "Pick a pattern that fits the <b>style</b>, the <b>tempo</b> and the <b>melody</b>, and keep it for a whole section.")}${tbl("Accompaniment patterns", ["Pattern", "What it does", "Good for"], [
        ["Block chords", "all chord tones together, held or on the beats", "hymns, slow ballads, sight-reading"],
        ["Boom-chuck", "bass on strong beats, chords on weak beats", "marches, folk, country, polkas, upbeat songs"],
        ["Boom-chuck-chuck", "bass on 1, chords on 2 and 3", "waltzes and other songs in 3/4"],
        ["Left-hand boom-chuck", "bass and chords both in the left hand, melody in the right", "solo piano, playing a lead sheet alone"],
        ["Stride", "left-hand boom-chuck with wide leaps: low bass, chords around middle C", "ragtime, early jazz, solo piano"],
        ["Alberti bass", "low–high–middle–high broken chord", "Classical style, gentle songs"],
        ["Broken chords", "wide arpeggios from the bass", "ballads, slow and lyrical songs"],
        ["Rhythmicized chords", "chord tones in a steady repeating rhythm over a held bass", "ballads and accompanying a singer"],
        ["Active bass line", "bass moves between chord tones and steps", "jazz, pop, gospel; adding motion"]])}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>Start simple</b><p>Block chords first, then add rhythm.</p></div></li><li><span class="pp-cic">${icon("repeat")}</span><div><b>Pick one pattern for a section</b><p>And keep it; change pattern at a new section to mark the form.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Thin out under a busy melody</b><p>And fill in when the melody holds or rests.</p></div></li><li><span class="pp-cic">${icon("hand")}</span><div><b>Practice hands separately</b><p>Then together at a slow tempo.</p></div></li></ul>
      <p>To hear these patterns with any progression, try the <a href="groove-maker.html"><b>Groove Maker</b></a>.</p>`
      + H.check("Which pattern puts both the bass and the chords in the left hand?", "left-hand boom-chuck", ["Alberti bass", "block chords", "boom-chuck with chords in the right hand"], "The left hand alternates a bass note and a chord, leaving the right hand free for the melody.") },
  ] };
  return { key: "silverapps-accomp-v1", lesson, make: () => null, reference: () => "", modes: [], topics: [] };
})();
window.FAM.quiz = [
  {"s": 1, "q": "A lead sheet gives a pianist…", "a": "the melody, lyrics and chord symbols", "w": ["a fully written piano part", "only the bass line", "only the lyrics"], "hint": "Nothing says what the piano plays.", "why": "The accompanist turns the chord symbols into notes."},
  {"s": 2, "q": "In a solo piano setting, where does the melody usually go?", "a": "on top, in the right hand", "w": ["in the left hand, at the bottom", "in the middle voice", "nowhere"], "hint": "Easiest to hear.", "why": "Chord tones go under it; the bass goes in the left hand."},
  {"s": 2, "q": "In a slash chord such as G7/D, the bass plays…", "a": "D", "w": ["G", "B", "F"], "hint": "Read after the slash.", "why": "A slash chord names its bass note."},
  {"s": 2, "q": "When accompanying a singer, the pianist's right hand usually…", "a": "plays only the chords, leaving the tune to the voice", "w": ["doubles the singer's melody", "rests", "plays the bass line"], "hint": "The singer has the tune.", "why": "The right hand supplies harmony in the middle of the keyboard."},
  {"s": 3, "q": "Each hand spans about…", "a": "an octave", "w": ["a 3rd", "two octaves", "a 5th"], "hint": "One hand, one chord.", "why": "Keep right-hand chord tones within an octave below the melody note."},
  {"s": 3, "q": "In the bass register, what sounds clearest?", "a": "a single note, an octave or an open 5th", "w": ["a close triad", "a cluster of seconds", "a four-note chord"], "hint": "Low notes need space.", "why": "Close chords low down are muddy."},
  {"s": 3, "q": "Which chord tone should the right hand avoid doubling?", "a": "the 3rd", "w": ["the root", "the 5th", "the octave"], "hint": "It's the most prominent tone to double.", "why": "Doubling the 3rd makes the chord unbalanced."},
  {"s": 3, "q": "Which chord tone can the right hand usually leave out?", "a": "the 5th", "w": ["the 3rd", "the 7th of a dominant", "the melody note"], "hint": "It adds the least.", "why": "The bass has the root, so the 5th is the easiest to drop."},
  {"s": 3, "q": "In the bass, 3rds are best kept above about…", "a": "C3", "w": ["C1", "C5", "C6"], "hint": "Low 3rds blur.", "why": "Below that, a 3rd turns muddy."},
  {"s": 4, "q": "Choosing the nearest inversion for each chord keeps the right hand…", "a": "in one register, moving smoothly", "w": ["leaping around the keyboard", "always in root position", "an octave higher each time"], "hint": "Common tones, small steps.", "why": "The left hand supplies the roots."},
  {"s": 4, "q": "When moving from chord to chord, keep common tones and…", "a": "move the other notes by the smallest step", "w": ["leap every voice", "double every note", "move everything in parallel octaves"], "hint": "Minimum motion.", "why": "Small moves keep the harmony connected."},
  {"s": 5, "q": "The bass note matters most…", "a": "on beat 1 and where the chord changes", "w": ["on every offbeat", "only at the end", "never"], "hint": "It tells the listener which chord sounds.", "why": "After that it can ring, move or rest."},
  {"s": 5, "q": "When the melody is busy, the accompaniment should…", "a": "stay still", "w": ["get busier", "stop entirely", "double the melody"], "hint": "Fill gaps, don't compete.", "why": "When the melody holds or rests, the accompaniment can move."},
  {"s": 5, "q": "On a chord held for a long time, the bass can alternate…", "a": "root and 5th", "w": ["root and 2nd", "3rd and 7th", "two different chords"], "hint": "Motion without changing harmony.", "why": "Alternating keeps the part moving without implying new chords."},
  {"s": 6, "q": "Held block chords suit…", "a": "hymns, slow ballads and sight-reading", "w": ["fast stride piano", "Alberti figures", "only marches"], "hint": "The simplest texture.", "why": "All the chord tones sound together."},
  {"s": 6, "q": "Left-hand chords stay clear when kept…", "a": "compact, around the octave below middle C", "w": ["spread over three octaves", "at the very bottom of the keyboard", "above the melody"], "hint": "Not too low.", "why": "Low, spread chords get muddy."},
  {"s": 7, "q": "In a 4/4 boom-chuck pattern, the chords go on…", "a": "beats 2 and 4", "w": ["beats 1 and 3", "every beat", "beat 1 only"], "hint": "Bass on the strong beats.", "why": "Bass on 1 and 3, chords on 2 and 4."},
  {"s": 7, "q": "A waltz accompaniment in 3/4 puts the bass on…", "a": "beat 1, with chords on beats 2 and 3", "w": ["beats 1 and 3", "every beat", "beat 3 only"], "hint": "Boom-chuck-chuck.", "why": "One bass note, then two chords."},
  {"s": 7, "q": "In 2/4, boom-chuck puts…", "a": "the bass on 1 and the chord on 2", "w": ["the chord on 1 and the bass on 2", "both on beat 1", "the bass on both beats"], "hint": "Strong, then weak.", "why": "It's the basis of marches and polkas."},
  {"s": 8, "q": "Putting boom-chuck entirely in the left hand frees the right hand for…", "a": "the melody", "w": ["more bass notes", "the pedal", "rests only"], "hint": "One player, all three jobs.", "why": "Melody, harmony and bass from one pianist."},
  {"s": 8, "q": "Stride piano developed in…", "a": "Harlem in the 1910s and 1920s", "w": ["Vienna in the 1790s", "Nashville in the 1960s", "Naples in the 1700s"], "hint": "James P. Johnson, Fats Waller.", "why": "It stretches left-hand boom-chuck across the keyboard."},
  {"s": 8, "q": "In stride, the left hand…", "a": "leaps between low bass notes and chords around middle C", "w": ["holds whole notes", "plays the melody", "stays on one note"], "hint": "Big jumps every beat.", "why": "The right hand plays the melody in chords and octaves."},
  {"s": 9, "q": "An Alberti bass breaks a chord in the order…", "a": "low–high–middle–high", "w": ["high–low–high–low", "low–middle–high–middle", "all notes together"], "hint": "Four-note figure.", "why": "It runs in steady eighths or sixteenths."},
  {"s": 9, "q": "Alberti bass is typical of…", "a": "Classical keyboard music (Mozart, Haydn, early Beethoven)", "w": ["bebop", "stride piano", "gospel organ"], "hint": "Named after an eighteenth-century composer.", "why": "Domenico Alberti used it around 1710–1740."},
  {"s": 10, "q": "In a rhythmicized accompaniment, the pedal changes…", "a": "with each chord", "w": ["every beat", "never", "only at the end"], "hint": "Connected but not blurred.", "why": "Changing with the harmony keeps two chords from mixing."},
  {"s": 11, "q": "An active bass line leads smoothly into the next chord by…", "a": "approaching its bass note from a step away", "w": ["leaping an octave", "repeating the same root", "resting"], "hint": "Stepwise connection.", "why": "Chord tones and steps link one bass note to the next."},
  {"s": 11, "q": "Cm – G7/D – C7/E – F produces which bass line?", "a": "C–D–E–F", "w": ["C–G–C–F", "C–B–C–F", "C–F–C–F"], "hint": "Read the bass notes after the slashes.", "why": "Slash chords already sketch a rising line."},
  {"s": 12, "q": "Changing the accompaniment pattern at a new section…", "a": "marks the form", "w": ["confuses the singer", "changes the key", "should never happen"], "hint": "Pick one per section.", "why": "A new pattern signals a new section."},
  {"s": 12, "q": "Which pattern suits songs in 3/4?", "a": "boom-chuck-chuck", "w": ["stride", "boom-chuck in 2/4", "Alberti in 4/4"], "hint": "One bass, two chords.", "why": "It's the waltz accompaniment."}
];
