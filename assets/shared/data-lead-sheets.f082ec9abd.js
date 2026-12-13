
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
  // ===== Understanding Lead Sheets: lesson only (practice: the Chord Figures and Symbols drills). Example: Brother, Can You Spare a Dime? (build/harmony/dime.js). Engine: build/harmony/engine.js =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const YT = (id, title, start, end) => `<div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0${start ? `&start=${start}` : ""}${end ? `&end=${end}` : ""}" title="${title} (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  const C = s => `{sym:${s}}`;
  const D = DIME.IMG.leadsheet;
  const IMG = `<img src="assets/img/dime/leadsheet.png" alt="${"Lead sheet of the first eight bars of Brother, Can You Spare a Dime? in C minor, 4/4, Medium Slow: melody with lyrics, and chord symbols above (Cm, G7/D, C7/E, F, B-flat/D, E-flat, G7, Dm7 flat 5, G7, Cm, A-flat 7, Fm6, G7, Cm, G7), ending with a first ending and a repeat sign."}" width="1600" height="553">`;
  const beatName = b => ({ bar: Math.floor(b / 4) + 1, bt: b - Math.floor(b / 4) * 4 + 1 });
  function regionInfo(i, H) {
    const [s, sym] = DIME.CH[i], e = i + 1 < DIME.CH.length ? DIME.CH[i + 1][0] : DIME.END, a = beatName(s), z = beatName(e - 1);
    const span = a.bar === z.bar ? `bar ${a.bar}, beats ${a.bt}–${z.bt}` : `bars ${a.bar}–${z.bar}`;
    const notes = DIME.MEL.filter(n => n[0] < e - 1e-6 && n[0] + n[1] > s + 1e-6);
    const list = notes.length ? `<ul>${notes.map(n => { const held = n[0] < s - 1e-6, ok = DIME.inChord(sym, n[2]), why = DIME.NCT[held ? "h" + s : n[0]] || "a non-chord tone";
      return `<li>${ok ? "✓" : "✗"} <b>${DIME.name(n[2])}</b> (“${n[3].replace(/^-|-$/g, "")}”${held ? ", held over" : ""}): ${ok ? "a chord tone" : `not in the chord: ${why}`}</li>`; }).join("")}</ul>`
      : `<p>The melody rests here, but the chord still sounds: the accompaniment plays it.</p>`;
    return `<p><b>${H.esc(sym)}</b> (${DIME.CHORD[sym][2]}) · ${span}</p>${list}<button type="button" class="play" data-lsplay="${i}"><span aria-hidden="true">▶ </span>Hear this region</button>`;
  }
  const pc = (v, t) => (v / t * 100).toFixed(2) + "%";
  const regions = () => `<div class="ls-wrap"><div class="ls-score">${IMG}${D.ch.map(([s, x0], i) => { const nx = D.ch[i + 1] && D.ch[i + 1][0] === s ? D.ch[i + 1][1] : D.w - 12, [y0, y1] = D.sys[s], b = beatName(DIME.CH[i][0]);
    return `<button type="button" class="ls-r" data-lsr="${i}" style="left:${pc(x0 - 14, D.w)};width:${pc(nx - x0, D.w)};top:${pc(y0, D.h)};height:${pc(y1 - y0, D.h)}" aria-pressed="false" aria-label="${DIME.CH[i][1]}, bar ${b.bar}, beat ${b.bt}"></button>`; }).join("")}</div></div>
    <div class="ls-info" aria-live="polite"><p>Click a chord symbol (or anywhere under it) to see its region.</p></div>`;

  const { icon, BIG, CARDS, TIP, VS } = window.LV;
  const lesson = { steps: [
    { title: "What is a lead sheet?", kick: "The song on one staff", render: () => `${BIG("lead", "A <b>lead sheet</b> is a song in its most compact form: <b>melody</b>, <b>lyrics</b> and <b>chord symbols</b>. Everything else is up to the players.")}<p>A <b>lead sheet</b> writes down a song in its most compact form: the <b>melody</b> on a single staff, the <b>lyrics</b> under it, and <b>chord symbols</b> above it. It's how songs are passed around in jazz, pop, folk, musical theater, church music and wedding bands: a <i>fake book</i> is a whole library of them. Everything else about the performance is left to the musicians.</p>
      <figure class="lfig lsfig">${IMG}<figcaption><p class="small lcite">Jay Gorney and E. Y. Harburg, <i>Brother, Can You Spare a Dime?</i> (1932), the first eight bars as a lead sheet.</p><p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <p>Played straight from the page, a lead sheet gives you the melody, and the chords if someone plays them:</p>
      <div class="ls-auds"><p><b>Melody alone</b></p>${DIME.aud("melody")}<p><b>Melody and chords</b></p>${DIME.aud("leadsheet")}</div>
      <p>Here's how Bing Crosby's 1932 recording turned the same eight bars into a performance, with its own tempo, orchestra and accompaniment:</p>
      ${YT("0I8-CbJYGMA", "Brother, Can You Spare a Dime?, sung by Bing Crosby (from 0:55)", 55, 75)}
      <p class="small lcite">Bing Crosby, <i>Brother, Can You Spare a Dime?</i> (Brunswick, 1932), 0:55–1:15.</p>` },
    { title: "What's on the page, and what isn't", kick: "The players fill in the rest", render: H => `${BIG("band", "A lead sheet keeps what makes the song <i>that</i> song, and leaves out what changes from one performance to the next.")}<div class="lv-cols"><div class="lv-col on"><p class="lv-colh">${icon("file")} On the page</p><ul><li>the <b>melody</b>: its pitches and rhythm</li><li>the <b>lyrics</b>, under the notes</li><li><b>chord symbols</b>, above the staff</li><li>the <b>key</b> and <b>time signature</b></li><li>a <b>tempo or style</b> word (“Medium Slow”, “Swing”, “Bossa nova”)</li><li>the <b>form</b>: repeats, first and second endings, section letters, coda signs</li></ul></div><div class="lv-col off"><p class="lv-colh">${icon("band")} Left to the players</p><ul><li>the <b>accompaniment</b>: which notes of each chord, in what rhythm and register</li><li>the <b>bass line</b> (only the bass notes that slash chords ask for)</li><li><b>dynamics</b>, accents and most articulations</li><li><b>instrumentation</b> and who plays what</li><li>introductions, fills, solos and endings</li><li>how many times through, and the exact tempo</li></ul></div></div>
      <p>This page says <b>Medium Slow</b>, gives the melody, words and chords, and marks the form: a <b>first ending</b> and a <b>repeat sign</b> send the players back to the top. Nothing says how loud to sing, what the piano plays, or how to begin and end: those are the performers' choices, and they're why two performances of the same lead sheet can sound so different.</p>`
      + H.check("Which of these would you expect to find on a lead sheet?", "chord symbols above the melody", ["the pianist's left-hand part", "dynamics for every phrase", "a written-out drum part"], "Melody, lyrics and chord symbols; the accompaniment is made up from the symbols.") },
    { title: "A chord is a region of harmony", kick: "From one symbol to the next", render: () => `${BIG("layers", "A chord symbol marks where a <b>region of harmony</b> begins. The region lasts until the next symbol.")}<p>For that whole stretch, the accompaniment plays that chord, in whatever rhythm, register and texture the players choose.</p>
      ${CARDS([["flag", "The symbol starts the region", `on the beat where it's written: ${C("Cm")} fills all of bar 1; after that, almost every bar splits into two regions of two beats.`], ["tie", "A held note carries across regions", `The B♭ on “run” starts under ${C("G7/D")} and is held into ${C("C7/E")}, where it becomes the chord's 7th.`], ["scissors", "Melody notes inside a region don't all belong to the chord", `Most do, but some are passing tones, neighbors and other <a href="non-chord-tones-lesson.html">non-chord tones</a>: the D and F in “Once I built a” pass between C, E♭ and G.`], ["clock", "The accompaniment can move on before the melody does", `In bar 8 the singer is still holding C when ${C("G7")} arrives on beat 3; then the singer rests and the G7 leads back to the top.`]])}
      ${TIP("hand", "<b>Try it:</b> click a chord symbol to light up its region and check its melody notes against the chord.")}
      ${regions()}`,
      after: (root, H, k, tools) => {
        const info = root.querySelector(".ls-info"), sc = root.querySelector(".ls-score");
        sc.addEventListener("click", e => { const b = e.target.closest("[data-lsr]"); if (!b) return;
          sc.querySelectorAll("[data-lsr]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); info.innerHTML = regionInfo(+b.dataset.lsr, H); });
        info.addEventListener("click", e => { const p = e.target.closest("[data-lsplay]"); if (p) tools.play(DIME.regionPlay(+p.dataset.lsplay)); });
      } },
    { title: "Reading the chords", kick: "What the symbols tell the players", render: H => `${BIG("tag", "Chord symbols tell the players <b>when</b> the harmony changes, <b>which bass note</b> to play and the chord's <b>quality</b>.")}${CARDS([["pulse", "Harmonic rhythm", `after the first bar, the chords change every two beats. That steady motion under a long-note melody (“run,” “time,” “done”) keeps the song moving.`], ["stairs", "Slash chords", `name a bass note: ${C("G7/D")} is a G7 chord over D, ${C("C7/E")} a C7 over E, ${C("B♭/D")} a B♭ chord over D. Read the bass notes in bars 1–3 and you get a rising line, C–D–E–F, written into the symbols.`], ["tag", "Chord qualities", `are in the symbol: ${C("Cm")} minor, ${C("G7")} dominant 7th, ${C("Dm7(♭5)")} half-diminished, ${C("Fm6")} minor with an added 6th.`], ["spark", "Borrowed and chromatic chords", `stand out: ${C("C7/E")} and ${C("F")} (with A♮) brighten the minor key for a moment, and ${C("A♭7")} darkens it again.`], ["clock", "Chords under held notes and rests", `${C("G7")} in bar 8 arrives under the singer's held C and carries on through the rest that follows. The accompaniment supplies it.`]])}`
      + H.check("On a lead sheet, how long does a chord last?", "until the next chord symbol", ["one beat", "until the melody changes note", "until the end of the bar, always"], "A symbol starts a region of harmony that lasts until the next symbol, even through rests and bar lines.")
      + H.check("What does C7/E ask for?", "a C7 chord with E in the bass", ["a C7 chord, then an E chord", "a C7 chord with an added E", "C7 in the melody over an E chord"], "The letter after the slash is the bass note.") },
    { title: "From lead sheet to performance", kick: "Same symbols, different accompaniments", render: () => `${BIG("piano", "One lead sheet allows many accompaniments, but every note of each one comes from the chord symbols.")}<p>Can you hear which chord each beat spells? Here the melody is sung (top staff) and a pianist accompanies from the chord symbols: right-hand chords on beats 2 and 4, left-hand bass notes on 1 and 3. The chord symbols are hidden; work out which chord each beat of the piano part spells, then show them to check, with each chord's region shaded.</p>
      ${DIME.fig("singer", "Voice and piano: the accompaniment is built entirely from the lead sheet's chord symbols.")}
      <p>The <a href="piano-accompaniment-lesson.html"><b>Piano Accompaniment</b></a> lesson shows other ways to turn the same symbols into a piano part: block chords, boom-chuck, Alberti bass and an active bass line.</p>` },
    { title: "Practice", kick: "Reading the symbols fast", render: () => `${BIG("repeat", "The goal is fluency: seeing a chord symbol and hearing or playing the chord without spelling it out note by note.")}<p>Reading chord symbols quickly comes with practice. These will help:</p>${CARDS([["tag", "<a href=\"chord-figures-and-symbols.html\">Chord Figures and Symbols</a>", "Drills for spelling, naming and hearing chord symbols."], ["piano", "<a href=\"groove-maker.html\">Groove Maker</a>", "Put a progression in and try accompaniments yourself."], ["book", "<a href=\"piano-accompaniment-lesson.html\">Piano Accompaniment</a>", "More ways to turn the symbols into a piano part."]])}` },
  ] };
  return { key: "silverapps-leadsheets-v1", lesson, make: () => null, reference: () => "", modes: [], topics: [] };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "What three things does a lead sheet give?", "a": "melody, lyrics and chord symbols", "w": ["melody, bass line and drum part", "full piano part, lyrics and dynamics", "chord symbols, tempo and instrumentation only"], "hint": "Everything else is left to the musicians.", "why": "Melody on one staff, lyrics under it, chord symbols above it."}, {"s": 1, "q": "A bound collection of lead sheets is called a…", "a": "fake book", "w": ["score", "part book", "hymnal"], "hint": "It's mentioned in the first step.", "why": "A fake book is a whole library of lead sheets."}, {"s": 2, "q": "Which of these does a lead sheet usually leave out?", "a": "the pianist's voicings and rhythm", "w": ["the melody's rhythm", "the lyrics", "the form: repeats and endings"], "hint": "It includes what makes the song that song.", "why": "Accompaniment, bass line, dynamics and instrumentation are the players' choices."}, {"s": 3, "q": "A melody note inside a chord's region isn't in the chord. What is it most likely?", "a": "a non-chord tone, such as a passing tone", "w": ["a mistake in the lead sheet", "a sign to change chords", "the bass note"], "hint": "Notes that pass between chord tones are common.", "why": "Most melody notes in a region belong to the chord; some pass between or decorate them."}, {"s": 3, "q": "On a lead sheet, G7 is written on beat 3 while the singer is still holding C from beat 1. What does that show?", "a": "The accompaniment can move on before the melody does", "w": ["The singer is singing a wrong note", "G7 replaces the melody", "Chords change only when the melody changes"], "hint": "The chord region starts where the symbol is written, not where the melody moves.", "why": "The chord starts on beat 3 regardless; the singer's held C sits over it."}, {"s": 4, "q": "A song's chords change every two beats under long melody notes. That rate of chord change is the…", "a": "harmonic rhythm", "w": ["tempo", "meter", "syncopation"], "hint": "It's the first item under “Reading the chords.”", "why": "Harmonic rhythm is how often the chords change."}, {"s": 4, "q": "The bass notes of Cm, G7/D, C7/E, F form…", "a": "a rising line, C–D–E–F", "w": ["a falling line", "a repeated C", "an arpeggio of C minor"], "hint": "Read the letters after the slashes, and the roots of the others.", "why": "The slash chords write a stepwise rising bass into the symbols."}, {"s": 4, "q": "What kind of chord is Dm7(♭5)?", "a": "half-diminished seventh", "w": ["minor seventh", "dominant seventh", "fully diminished seventh"], "hint": "A minor 7th chord with its 5th lowered.", "why": "Dm7(♭5) = D–F–A♭–C, the same as Dø7."}, {"s": 5, "q": "In a boom-chuck accompaniment for voice and piano, how does the pianist use the chord symbols?", "a": "bass notes on beats 1 and 3, harmony on 2 and 4", "w": ["plays the melody in octaves", "plays only the bass notes", "plays one chord per bar"], "hint": "Strong beats, then weak beats.", "why": "Left-hand bass on 1 and 3, right-hand chords on 2 and 4, all built from the symbols."}, {"s": 1, "q": "Who usually reads from lead sheets?", "a": "jazz, pop, folk and theater musicians, church and wedding bands", "w": ["only orchestral string players", "only classical pianists", "only singers in opera"], "hint": "Songs passed around between players.", "why": "Lead sheets are how songs travel in popular, jazz, folk, theater and church music."}, {"s": 1, "q": "Compared with a song's lead sheet, what does a recording of the song usually add?", "a": "its own tempo, instruments and accompaniment", "w": ["a different melody and lyrics", "new chord symbols", "nothing: it plays the page exactly"], "hint": "The page gives the song, not the performance.", "why": "The performers supply the arrangement; the lead sheet gives only the song."}, {"s": 2, "q": "Which of these does a lead sheet usually include?", "a": "the form: repeats, endings and section letters", "w": ["the bass line note by note", "dynamics and accents", "the introduction and solos"], "hint": "It shows what makes the song that song.", "why": "Form markings are included; accompaniment, dynamics and intros are left to the players."}, {"s": 2, "q": "A word like “Medium Slow” or “Swing” at the top of a lead sheet gives…", "a": "the tempo or style", "w": ["the key", "the form", "the instrumentation"], "hint": "How it should feel.", "why": "Lead sheets usually give a tempo or style word rather than a metronome mark."}, {"s": 3, "q": "What does a chord symbol mark?", "a": "where a region of harmony begins; it lasts until the next one", "w": ["one beat of a single chord", "a note the singer must hold", "the bass note only"], "hint": "From one symbol to the next.", "why": "Each symbol starts a harmonic region on the beat where it's written."}, {"s": 3, "q": "Can the accompaniment move to a new chord before the melody does?", "a": "yes: the harmony can change under a held note", "w": ["no: chords change only when the melody moves", "only at the end of a section", "only in a slash chord"], "hint": "Think of a singer holding a long note.", "why": "Chord regions and melody notes don't have to change together."}, {"s": 4, "q": "A song in C minor briefly uses C7/E, then an F chord with A♮. What do those two chords do?", "a": "they brighten it for a moment: borrowed and chromatic harmony", "w": ["they confirm the minor key", "they end the song", "they change the meter"], "hint": "A♮ isn't in C minor.", "why": "Chromatic and borrowed chords stand out against the minor key."}, {"s": 4, "q": "Fm6 is…", "a": "a minor chord with an added 6th", "w": ["a minor chord in first inversion", "an F chord with a 6th in the bass", "a diminished chord"], "hint": "The 6 is added on top, not an inversion.", "why": "In chord symbols, 6 means an added 6th above the root."}, {"s": 5, "q": "In a boom-chuck piano accompaniment in 4/4, which beats get the right hand's chords?", "a": "2 and 4", "w": ["1 and 3", "every beat", "only beat 1"], "hint": "Bass on the strong beats.", "why": "Bass notes on 1 and 3, chords on 2 and 4: a boom-chuck pattern."}, {"s": 5, "q": "When a pianist accompanies from a lead sheet, where does the accompaniment come from?", "a": "entirely from the lead sheet's chord symbols", "w": ["from a full piano score", "from the melody's rhythm only", "from the original recording"], "hint": "The symbols are the source.", "why": "The accompaniment is built entirely from the chord symbols."}];
