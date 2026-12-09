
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
  // one staff showing every clef in order (treble, the five C-clef positions, bass), each with middle C
  function clefLine() {
    const sp = 10, y0 = 34, seg = 104, x0 = 6, L = [["treble", "Treble", "&#x1D11E;", 3, 2.95, -2], ["c", "Soprano", "&#x1D121;", 4, 3.1, 0], ["c", "Mezzo-soprano", "&#x1D121;", 3, 3.1, 2], ["c", "Alto", "&#x1D121;", 2, 3.1, 4], ["c", "Tenor", "&#x1D121;", 1, 3.1, 6], ["c", "Baritone", "&#x1D121;", 0, 3.1, 8], ["bass", "Bass", "&#x1D122;", 1, 3.3, 10]];
    const W = x0 + seg * L.length + 4, ly = i => y0 + i * sp, sy = st => y0 + 4 * sp - st * sp / 2;
    let g = ""; for (let i = 0; i < 5; i++) g += `<line x1="${x0}" x2="${W - 4}" y1="${ly(i)}" y2="${ly(i)}" stroke="currentColor"/>`;
    L.forEach(([, name, gl, li, f, st], n) => {
      const x = x0 + n * seg, nx = x + 70, y = sy(st);
      g += `<line x1="${x + seg}" x2="${x + seg}" y1="${ly(0)}" y2="${ly(4)}" stroke="currentColor" stroke-width="${n === L.length - 1 ? 3 : 1}"/>`;
      g += `<text x="${x + 8}" y="${ly(li) + (gl === "&#x1D121;" ? 2.2 : gl === "&#x1D122;" ? 3.08 : 1.1) * sp}" font-family="'Noto Music', serif" font-size="${sp * f * 1.4}" fill="currentColor">${gl}</text>`;
      if (st < 0 || st > 8) g += `<line x1="${nx - 12}" x2="${nx + 12}" y1="${y}" y2="${y}" stroke="currentColor" stroke-width="1.2"/>`;
      g += `<ellipse cx="${nx}" cy="${y}" rx="${sp * .72}" ry="${sp * .5}" transform="rotate(-20 ${nx} ${y})" fill="none" stroke="currentColor" stroke-width="${sp * .26}"/>`;
      g += `<text x="${x + seg / 2}" y="${y0 + 4 * sp + 40}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${name}</text>`;
    });
    const label = "One staff showing the clefs in order, each with middle C: treble clef, middle C on a ledger line below the staff; soprano clef, middle C on line 1; mezzo-soprano, line 2; alto, line 3; tenor, line 4; baritone, line 5; bass clef, middle C on a ledger line above the staff.";
    return `<figure class="lfig"><svg class="clefline" viewBox="0 0 ${W} ${y0 + 4 * sp + 52}" role="img" aria-label="${label}" style="width:100%;max-width:${W * 1.2}px">${g}</svg><figcaption>From treble to bass: each clef puts middle C (the whole note) in a different place. The C clef's center always points to middle C.</figcaption></figure>`;
  }
  // ===== Reading Pitch: treble, bass, alto, tenor and grand staff. Engine: build/harmony/engine.js =====
  const LETTERS = "CDEFGAB";
  const BOTTOM = { treble: [2, 4], bass: [4, 2], alto: [3, 3], tenor: [1, 3] };   // bottom line: [letter index, octave] = E4, G2, F3, D3
  const CNAME = { treble: "treble", bass: "bass", alto: "alto", tenor: "tenor" };
  const MNEM = {
    treble: { lines: "E G B D F", lw: "Every Good Boy Does Fine", spaces: "F A C E", sw: "FACE" },
    bass: { lines: "G B D F A", lw: "Good Boys Do Fine Always", spaces: "A C E G", sw: "All Cows Eat Grass" },
    alto: { lines: "F A C E G", lw: "Fat Alley Cats Eat Grapes", spaces: "G B D F", sw: "Good Birds Don't Fly" },
    tenor: { lines: "D F A C E", lw: "Don't Forget Any Cello Etudes", spaces: "E G B D", sw: "Every Good Bassoon Delights" },
  };
  // staff step s (0 = bottom line … 8 = top line) → natural note
  const noteAt = (H, clef, s) => { const [l, o] = BOTTOM[clef], x = o * 7 + l + s; return H.N(H.mod(x, 7), 0, Math.floor(x / 7)); };
  const stepOf = (clef, n) => n.o * 7 + n.l - (BOTTOM[clef][1] * 7 + BOTTOM[clef][0]);
  const ORD = ["1st", "2nd", "3rd", "4th", "5th"];
  function where(s) {
    if (s >= 0 && s <= 8) return s % 2 === 0 ? `${ORD[s / 2]} line` : `${ORD[(s - 1) / 2]} space`;
    if (s === -1) return "space below the staff";
    if (s === 9) return "space above the staff";
    if (s < 0) { const k = -s; return k % 2 === 0 ? `${ORD[k / 2 - 1]} ledger line below` : `space below the ${ORD[(k - 1) / 2 - 1]} ledger line`; }
    const k = s - 8; return k % 2 === 0 ? `${ORD[k / 2 - 1]} ledger line above` : `space above the ${ORD[(k - 1) / 2 - 1]} ledger line`;
  }
  const nameO = (H, n) => H.nm(n) + n.o + (n.l === 0 && n.o === 4 ? " (middle C)" : "");
  // one staff, a row of whole notes (no time signature); notes: [{ k, ly, hl }]
  const one = (clef, notes, o = {}) => ({ type: "score", clefs: [clef], time: null, vf: "C", sig: {}, bpm: 240, final: false, rowW: o.rowW || 700, minBar: notes.length === 1 ? 110 : 70, scale: notes.length === 1 ? 1.9 : 1.25, bars: [{ [clef === "bass" ? "b" : "t"]: [notes.map(n => Object.assign({ d: "w" }, n))] }] });
  const grand = (cols, o = {}) => ({ type: "score", clefs: ["treble", "bass"], time: null, vf: "C", sig: {}, bpm: 240, final: false, rowW: o.rowW || 760, minBar: cols.length === 1 ? 110 : 70, scale: cols.length === 1 ? 1.6 : 1.25, bars: [{ t: [cols.map(c => Object.assign({ d: "w" }, c.t))], b: [cols.map(c => Object.assign({ d: "w" }, c.b))] }] });
  const rest = { k: [], ghost: true };
  const clefsOn = H => ["treble", "bass", "alto", "tenor"].filter(c => H.topicOn(c));
  function pickStep(H) {
    const staff = H.topicOn("staff"), ledger = H.topicOn("ledger");
    const opts = []; for (let s = -4; s <= 12; s++) { const inS = s >= -1 && s <= 9; if ((inS && staff) || (!inS && ledger)) opts.push(s); }
    return H.rnd(opts.length ? opts : [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  }

  const FACTS = [
    ["Which clef curls around the G above middle C?", "the treble (G) clef", ["the bass (F) clef", "the alto (C) clef", "the tenor (C) clef"], "Its curl circles the 2nd line: G4."],
    ["The two dots of the bass clef surround which line?", "F below middle C (F3)", ["middle C", "G2", "A3"], "The bass clef is an F clef."],
    ["In the alto clef, which line is middle C?", "the middle (3rd) line", ["the 4th line", "the bottom line", "a ledger line below"], "The C clef's center marks middle C."],
    ["In the tenor clef, which line is middle C?", "the 4th line", ["the 3rd line", "the top line", "the 2nd line"], "The same C clef, placed one line higher than alto."],
    ["Which instrument reads mainly in alto clef?", "viola", ["violin", "cello", "trumpet"], "Alto clef is the viola's home clef."],
    ["Which instruments use tenor clef for their higher range?", "cello, bassoon and trombone", ["violin and flute", "viola and horn", "piano"], "It avoids ledger lines above the bass clef."],
    ["On the grand staff, middle C sits…", "on a ledger line between the two staves", ["on the top line of the treble staff", "in the bass clef's 3rd space", "on the middle line of the treble staff"], "One ledger line below the treble staff, or above the bass staff."],
    ["Moving from a line to the next space up (or a space to the next line) moves…", "one letter (a step)", ["two letters", "an octave", "a half step only"], "Line to line or space to space is a skip (a 3rd)."],
    ["The lines of the bass staff, middle C, and the lines of the treble staff together spell…", "every other letter: G B D F A C E G B D F", ["the C major scale", "only C, F and G", "nothing in particular"], "The great staff: eleven lines a 3rd apart."],
    ["Clef signs began as…", "letters (C, F and G) written on a staff line", ["pictures of instruments", "numbers", "abbreviations of Italian words"], "Over centuries the letters became today's stylized signs."],
    ["Who is credited with the staff of lines a 3rd apart, around the year 1000?", "Guido of Arezzo", ["J. S. Bach", "Pythagoras", "Johannes Gutenberg"], "Guido also colored the F line red and the C line yellow."],
    ["Why did older music move C clefs to different lines?", "to keep each voice's range on the staff, with few ledger lines", ["to change the key", "to show the tempo", "to mark a modulation"], "Soprano, mezzo-soprano, alto, tenor and baritone clefs all put middle C on a different line."],
    ["Notes that sound at the same time are written…", "vertically aligned, across every staff", ["slightly staggered", "aligned only within one staff", "with the bass note first"], "A grand staff, score or chord: same moment, same horizontal position."],
    ["In a chord with a 2nd, the noteheads…", "sit on opposite sides of the stem, the higher note to the right", ["overlap on the same side", "are written in different bars", "always use separate stems"], "The higher note of the 2nd is always to the right."],
    ["An accidental is placed…", "just before the notehead, exactly on its line or space", ["above the note", "after the note", "anywhere in the bar"], "And it lasts for the rest of the bar, on that line or space."],
    ["How are the accidentals written in a chord that needs several of them?", "staggered in columns to the left of the chord, so they don't collide", ["in one straight column right against the notes", "after the notes", "only on the top note; it applies to all of them"], "They fan out to the left in columns. The usual order: the highest accidental closest to the chord, then the lowest, then the next highest, working inward; accidentals a 7th or more apart can share a column."],
    ["Does an accidental change where the beat's notes line up?", "no: the noteheads still align; space is made for the accidental in front", ["yes: the accidental aligns with the other notes", "yes: the note moves after the beat", "only in the bass clef"], "Line up noteheads, not accidentals."],
    ["An F♯ appears early in a bar. Later in the same bar, an F on the same line has no accidental. What is it?", "F♯ (the sharp still applies)", ["F natural", "F♭", "it depends on the clef"], "An accidental lasts until the bar line, for that line or space."],
    ["An F♯ is written in one bar. In the next bar, an F on the same line has no accidental (key of C). What is it?", "F natural", ["F♯", "F♭", "F𝄪"], "The bar line cancels accidentals; a courtesy natural is often added as a reminder."],
    ["What does a double sharp (𝄪) do?", "raises a note two semitones", ["raises a note one semitone", "lowers a note two semitones", "cancels a sharp"], "C𝄪 sounds the same as D."],
    ["Which pair are enharmonic (same key on the piano)?", "E♯ and F", ["E♭ and F", "E and F♭♭", "B♭ and C"], "E♯ is one semitone above E: the key we usually call F."],
    ["Where does an accidental go?", "just before the notehead, on the same line or space", ["just after the notehead", "above the note", "at the start of the bar"], "It is centered on the notehead's line or space and written before it."],
    ["Does an accidental on C5 affect C4 later in the same bar?", "no: it applies only to that line or space (that octave)", ["yes: it affects every C in the bar", "yes, but only in treble clef", "only if they are tied"], "Many editors still add a courtesy accidental in the other octave."],
  ];

  function make(mode, H) {
    const clefs = clefsOn(H), clef = H.rnd(clefs.length ? clefs : ["treble"]);
    if (mode === "name" || mode === "octave") {
      const s = pickStep(H), n = noteAt(H, clef, s), grandStaff = (clef === "treble" || clef === "bass") && clefs.includes("treble") && clefs.includes("bass") && Math.random() < .35;
      const spec = grandStaff ? grand([clef === "treble" ? { t: { k: [H.nmO(n)], hl: false }, b: rest } : { t: rest, b: { k: [H.nmO(n)] } }]) : one(clef, [{ k: [H.nmO(n)] }]);
      if (grandStaff) { spec.bars[0][clef === "treble" ? "b" : "t"] = []; }
      const ans = mode === "name" ? H.nm(n) : nameO(H, n);
      const wrong = mode === "name" ? LETTERS.split("") : [-7, 7, -1, 1, -2, 2].map(d => { const x = n.o * 7 + n.l + d; return nameO(H, H.N(H.mod(x, 7), 0, Math.floor(x / 7))); });
      const m = MNEM[clef], line = s >= 0 && s <= 8 && s % 2 === 0;
      const why = `In ${CNAME[clef]} clef, the ${where(s)} is ${nameO(H, n)}.${s >= 0 && s <= 8 ? ` ${line ? `Lines: ${m.lines} (“${m.lw}”).` : `Spaces: ${m.spaces} (“${m.sw}”).`}` : " Count up or down by step from the nearest line you know."}`;
      return Object.assign(H.mc(`${grandStaff ? "On the grand staff" : `In ${CNAME[clef]} clef`}: what note is this?`, ans, wrong, why, { kicker: mode === "name" ? "Name the note" : "Note and octave", staff: spec, playQ: { chords: [[H.midi(n)]], dur: 1.2 }, playQLabel: "Play", topic: clef }), mode === "name" ? { choices: "ABCDEFG".split("") } : {});
    }
    if (mode === "same") {
      const others = ["treble", "bass", "alto", "tenor"].filter(c => c !== clef && clefs.includes(c));
      const to = H.rnd(others.length ? others : ["treble", "bass", "alto", "tenor"].filter(c => c !== clef));
      let s, n, s2;
      for (let g = 0; g < 50; g++) { s = pickStep(H); n = noteAt(H, clef, s); s2 = stepOf(to, n); if (s2 >= -4 && s2 <= 12) break; }
      if (s2 < -4 || s2 > 12) return null;
      const opts = [s2 - 1, s2 + 1, s2 - 2, s2 + 2, s, s2 + 7, s2 - 7].filter(x => x >= -4 && x <= 12 && x !== s2);
      return H.mc(`This note is in ${CNAME[clef]} clef. Drag the note on the ${CNAME[to]} staff to the same pitch, then choose Check.`, where(s2), opts.map(where), `It's ${nameO(H, n)}: the ${where(s)} in ${CNAME[clef]} clef, the ${where(s2)} in ${CNAME[to]} clef.`, { kicker: "Same pitch, new clef", widget: "clefDrag", from: clef, to, s, s2, staffAns: one(to, [{ k: [H.nmO(n)], hl: true }]), playQ: { chords: [[H.midi(n)]], dur: 1.2 }, playQLabel: "Play", topic: [clef, to] });
    }
    // devices and principles
    if (Math.random() < .5) {
      const c = H.rnd(clefs.length ? clefs : ["treble"]), m = MNEM[c], lines = Math.random() < .5;
      const all = Object.values(MNEM).flatMap(x => [x.lines, x.spaces]);
      return H.mc(`${lines ? "The lines" : "The spaces"} of the ${CNAME[c]} staff, bottom to top, are…`, lines ? m.lines : m.spaces, all, `${lines ? m.lines : m.spaces}: “${lines ? m.lw : m.sw}.”`, { kicker: "Memory devices", topic: c });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Clefs and alignment" });
  }

  function reference() {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Clef</th><th scope="col">Lines</th><th scope="col">Spaces</th><th scope="col">Middle C</th></tr></thead><tbody>
      ${Object.entries(MNEM).map(([c, m]) => `<tr><td><b>${CNAME[c]}</b></td><td>${m.lines}<br><small>${m.lw}</small></td><td>${m.spaces}<br><small>${m.sw}</small></td><td>${{ treble: "1st ledger line below", bass: "1st ledger line above", alto: "3rd (middle) line", tenor: "4th line" }[c]}</td></tr>`).join("")}</tbody></table></div>`;
  }

  const lineNotes = (H, clef, which) => [0, 1, 2, 3, 4].map(i => which === "lines" ? 2 * i : 2 * i + 1).filter(s => s <= 8).map(s => { const n = noteAt(H, clef, s); return { k: [H.nmO(n)], ly: H.nm(n) }; });

  // ---------- interactive: move a note on the staff ----------
  let HC = null; const MV = { clef: "treble", s: 4, a: 0 };
  function mvInner(H) {
    const n = noteAt(H, MV.clef, MV.s), nn = H.N(n.l, MV.a, n.o);
    const svg = H.miniStaff({ clef: MV.clef, fitBottom: true, notes: [{ s: MV.s, acc: MV.a ? MV.a : null }], startX: 110, dx: 80, w: 260, label: `${MV.clef} clef, a note on the ${where(MV.s)}: ${nameO(H, nn)}` });
    return `${svg}<p class="msinfo" aria-live="polite">${where(MV.s)[0].toUpperCase() + where(MV.s).slice(1)}: <b>${H.nm(nn)}</b> (${nameO(H, nn).replace(" (middle C)", ", middle C")})</p>`;
  }
  function mvToy(H) {
    HC = H;
    return `<div class="toy mvtoy" id="mvToy"><div class="toy-row" role="group" aria-label="Clef">${["treble", "bass", "alto", "tenor"].map(c => `<button class="play" data-mvc="${c}" aria-pressed="${MV.clef === c}">${c}</button>`).join("")}</div>
      <p class="lnote">Drag the note up or down, use the buttons, or select the staff and press the arrow keys.</p>
      <div id="mvStaff" class="mvstaff">${mvInner(H)}</div>
      <div class="toy-row"><button class="play" data-mv="1">▲ Up a step</button><button class="play" data-mv="-1">▼ Down a step</button><span role="group" aria-label="Accidental">${[[-1, "♭"], [0, "none"], [1, "♯"]].map(([a, l]) => `<button class="play" data-mva="${a}" aria-pressed="${MV.a === a}">${l}</button>`).join("")}</span></div></div>`;
  }
  function mvSet(st, sound = true) {
    MV.s = Math.max(-6, Math.min(14, st)); const box = document.getElementById("mvStaff"); if (!box || !HC) return; box.innerHTML = mvInner(HC);
    const svg = box.querySelector("svg"); svg.setAttribute("tabindex", "0"); svg.setAttribute("role", "slider"); svg.setAttribute("aria-valuemin", "-6"); svg.setAttribute("aria-valuemax", "14"); svg.setAttribute("aria-valuenow", MV.s);
    const n = noteAt(HC, MV.clef, MV.s); svg.setAttribute("aria-valuetext", nameO(HC, HC.N(n.l, MV.a, n.o)));
    if (sound) HC.play({ chords: [[HC.midi(HC.N(n.l, MV.a, n.o))]], gap: 1.05 });
  }
  if (!window.__mvWired) { window.__mvWired = true;
    document.addEventListener("click", e => {
      const c = e.target.closest("[data-mvc]"); if (c) { MV.clef = c.dataset.mvc; document.querySelectorAll("[data-mvc]").forEach(b => b.setAttribute("aria-pressed", String(b === c))); mvSet(MV.s); return; }
      const a = e.target.closest("[data-mva]"); if (a) { MV.a = +a.dataset.mva; document.querySelectorAll("[data-mva]").forEach(b => b.setAttribute("aria-pressed", String(b === a))); mvSet(MV.s); return; }
      const m = e.target.closest("[data-mv]"); if (m) mvSet(MV.s + +m.dataset.mv);
    });
    document.addEventListener("keydown", e => { if (!e.target.closest || !e.target.closest("#mvStaff svg")) return; if (e.key === "ArrowUp") { e.preventDefault(); mvSet(MV.s + 1); setTimeout(() => { const s = document.querySelector("#mvStaff svg"); if (s) s.focus(); }); } if (e.key === "ArrowDown") { e.preventDefault(); mvSet(MV.s - 1); setTimeout(() => { const s = document.querySelector("#mvStaff svg"); if (s) s.focus(); }); } });
    let drag = false;
    const yToS = (svg, ev) => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return Math.round((80 - p.y) / 5); };
    document.addEventListener("pointerdown", e => { const svg = e.target.closest && e.target.closest("#mvStaff svg"); if (!svg) return; drag = true; svg.setPointerCapture && svg.setPointerCapture(e.pointerId); const st = yToS(svg, e); if (st !== MV.s) mvSet(st); });
    document.addEventListener("pointermove", e => { if (!drag) return; const svg = document.querySelector("#mvStaff svg"); if (!svg) return; const st = yToS(svg, e); if (st !== MV.s && st >= -6 && st <= 14) mvSet(st, false); });
    document.addEventListener("pointerup", () => { if (drag) { drag = false; mvSet(MV.s, true); } });
  }


  // ---------- game: put the note on the named line or space ----------
  const PG = { mode: "treble", ledg: false, clef: "treble", s: 4, t: null, round: 0, score: 0, tries: 0, done: false, msg: "" };
  const pgRange = () => PG.ledg ? [-4, 12] : [0, 8];
  function pgNew() {
    const [lo, hi] = pgRange(); PG.clef = PG.mode === "both" ? (Math.random() < .5 ? "treble" : "bass") : PG.mode;
    let st, tries = 0; do { st = lo + Math.floor(Math.random() * (hi - lo + 1)); tries++; } while (PG.t && noteAt(HC, PG.clef, st).l === PG.t.l && tries < 20);
    PG.t = noteAt(HC, PG.clef, st); PG.s = st <= 4 ? Math.min(hi, st + 3 + Math.floor(Math.random() * 3)) : Math.max(lo, st - 3 - Math.floor(Math.random() * 3)); PG.tries = 0; PG.round++; PG.msg = "";
  }
  function pgInner(H) {
    if (PG.done) return `<p class="pgdone"><b>${PG.score} of 10</b> on the first try. ${PG.score >= 9 ? "Excellent!" : PG.score >= 7 ? "Nice work." : "Keep practicing: try another game."}</p><div class="toy-row"><button class="play" data-pg="again">Play again</button></div>`;
    const n = noteAt(H, PG.clef, PG.s);
    const svg = H.miniStaff({ clef: PG.clef, fitBottom: true, notes: [{ s: PG.s }], startX: 110, dx: 80, w: 260, label: `${PG.clef} clef. Your note is on the ${where(PG.s)}. Put it on a ${H.nm(PG.t)}.` });
    return `<p class="pgask">Round ${PG.round} of 10 &middot; ${PG.clef} clef &middot; Put the note on <b class="pgt">${H.nm(PG.t)}</b></p>${svg}
      <div class="toy-row"><button class="play" data-pgm="1">▲ Up</button><button class="play" data-pgm="-1">▼ Down</button><button class="play pgcheck" data-pg="check">Check</button><span class="pgscore">Score: ${PG.score}</span></div>
      <p class="pgmsg" aria-live="polite">${PG.msg}</p>`;
  }
  function pgDraw(focus) { const box = document.getElementById("pgStaff"); if (!box || !HC) return; box.innerHTML = pgInner(HC); const svg = box.querySelector("svg"); if (svg) { svg.setAttribute("tabindex", "0"); svg.setAttribute("role", "slider"); svg.setAttribute("aria-valuemin", String(pgRange()[0])); svg.setAttribute("aria-valuemax", String(pgRange()[1])); svg.setAttribute("aria-valuenow", PG.s); svg.setAttribute("aria-valuetext", where(PG.s)); if (focus) svg.focus(); } }
  function pgMove(st, sound) { const [lo, hi] = pgRange(); PG.s = Math.max(lo, Math.min(hi, st)); pgDraw(true); if (sound && HC) { const n = noteAt(HC, PG.clef, PG.s); HC.play({ chords: [[HC.midi(n)]], gap: .7 }); } }
  function pgCheck() {
    if (PG.done || !HC) return; const n = noteAt(HC, PG.clef, PG.s);
    if (n.l === PG.t.l) { if (!PG.tries) PG.score++; PG.msg = `✓ Yes: that's ${HC.nm(n)} (${where(PG.s)}).`; HC.play({ chords: [[HC.midi(n)]], gap: .7 }); pgDraw();
      setTimeout(() => { if (PG.round >= 10) PG.done = true; else pgNew(); pgDraw(true); }, 1100); }
    else { PG.tries++; PG.msg = `That's ${HC.nm(n)}, not ${HC.nm(PG.t)}. ${PG.tries >= 2 ? `Hint: count from the ${PG.clef === "treble" ? "curl of the clef, the 2nd line G" : "dots of the clef, the 4th line F"}.` : "Try again."}`; pgDraw(true); }
  }
  function pgToy(H) {
    HC = H; if (!PG.t) { PG.round = 0; PG.score = 0; PG.done = false; pgNew(); }
    return `<div class="toy pgtoy"><div class="toy-row"><span role="group" aria-label="Clef">${[["treble", "Treble"], ["bass", "Bass"], ["both", "Both"]].map(([m, l]) => `<button class="play" data-pgc="${m}" aria-pressed="${PG.mode === m}">${l}</button>`).join("")}</span>
      <label><input type="checkbox" data-pgl ${PG.ledg ? "checked" : ""}> Ledger lines too</label><button class="play" data-pg="again">New game</button></div>
      <div id="pgStaff" class="mvstaff">${pgInner(H)}</div></div>`;
  }
  if (!window.__pgWired) { window.__pgWired = true;
    const restart = () => { PG.round = 0; PG.score = 0; PG.done = false; PG.t = null; pgNew(); pgDraw(true); };
    document.addEventListener("click", e => {
      const c = e.target.closest("[data-pgc]"); if (c) { PG.mode = c.dataset.pgc; document.querySelectorAll("[data-pgc]").forEach(b => b.setAttribute("aria-pressed", String(b === c))); restart(); return; }
      const m = e.target.closest("[data-pgm]"); if (m) { pgMove(PG.s + +m.dataset.pgm, true); return; }
      const g = e.target.closest("[data-pg]"); if (g) { if (g.dataset.pg === "check") pgCheck(); else restart(); }
    });
    document.addEventListener("change", e => { if (e.target.matches && e.target.matches("[data-pgl]")) { PG.ledg = e.target.checked; restart(); } });
    document.addEventListener("keydown", e => { if (!e.target.closest || !e.target.closest("#pgStaff svg")) return;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); pgMove(PG.s + (e.key === "ArrowUp" ? 1 : -1), true); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pgCheck(); } });
    let drag = false;
    const yToS = (svg, ev) => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return Math.round((80 - p.y) / 5); };
    document.addEventListener("pointerdown", e => { const svg = e.target.closest && e.target.closest("#pgStaff svg"); if (!svg) return; drag = true; const st = yToS(svg, e); if (st !== PG.s) pgMove(st, false); });
    document.addEventListener("pointermove", e => { if (!drag) return; const svg = document.querySelector("#pgStaff svg"); if (!svg) return; const st = yToS(svg, e); const [lo, hi] = pgRange(); if (st !== PG.s && st >= lo && st <= hi) pgMove(st, false); });
    document.addEventListener("pointerup", () => { if (drag) { drag = false; pgMove(PG.s, true); } });
  }

  // ---------- interactive: place and size an accidental ----------
  const AZ = {};
  function azNew() { Object.assign(AZ, { acc: [1, 0, -1][Math.floor(Math.random() * 3)], s: Math.floor(Math.random() * 9), sc: [.5, .6, 1.6, 1.9][Math.floor(Math.random() * 4)], done: false });
    // start just above the staff, to the right of the clef
    const P = HC ? HC.ACCP[AZ.acc] : { bot: .6 }; AZ.x = 58; AZ.y = 32 - P.bot * AZ.sc * 10; }
  const AZX = 150, azY = () => 80 - AZ.s * 5;
  function azSVG(H) {
    const st = H.miniStaff({ notes: [{ s: AZ.s }], startX: 110, dx: 80, w: 260, label: `Treble staff with a whole note on the ${["1st line", "1st space", "2nd line", "2nd space", "3rd line", "3rd space", "4th line", "4th space", "5th line"][AZ.s]}, and a ${AZ.acc > 0 ? "sharp" : AZ.acc < 0 ? "flat" : "natural"} sign to place in front of it` }), P = H.ACCP[AZ.acc];
    const g = `<g id="azG" transform="translate(${AZ.x.toFixed(1)} ${AZ.y.toFixed(1)}) scale(${(AZ.sc * 10).toFixed(2)})" tabindex="0" role="img" aria-label="${AZ.acc > 0 ? "sharp" : AZ.acc < 0 ? "flat" : "natural"} sign: drag it, or use the arrow keys; plus and minus change its size" style="cursor:grab"><rect class="azring" x="-.3" y="${P.top - .3}" width="${P.w + .6}" height="${P.bot - P.top + .6}" rx=".2" fill="transparent" stroke="none" stroke-width="2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/><path d="${P.d}" fill="currentColor"/></g>`;
    // ghost: a faint copy at the target size and place (scale 1, centered on the note, just in front of the notehead)
    const gh = AZ.ghost ? `<path class="azghost" d="${P.d}" transform="translate(${(AZX - 12 - P.w * 10).toFixed(1)} ${azY()}) scale(10)" fill="currentColor" opacity=".25" aria-hidden="true"/>` : "";
    return st.replace(/viewBox="0 -14 /, 'viewBox="0 -36 ').replace("</svg>", gh + g + "</svg>");
  }
  function azDraw() { const box = document.getElementById("azBox"); if (!box || !HC) return; box.innerHTML = azSVG(HC); const sz = document.getElementById("azSize"); if (sz) sz.value = AZ.sc; }
  function azToy(H) { HC = H; if (AZ.acc == null || AZ.x == null) azNew(); return `<div class="toy"><div id="azBox" class="mvstaff">${azSVG(H)}</div>
    <div class="toy-row"><label>Size <input type="range" id="azSize" min=".4" max="2.2" step=".05" value="${AZ.sc}"></label><button class="play" data-az="check">Check</button><button class="play" data-az="new">New note</button><label><input type="checkbox" id="azGhost" ${AZ.ghost ? "checked" : ""}> Show a ghost accidental (the right size and place)</label></div>
    <p class="msinfo" id="azFb" aria-live="polite">Drag the ${AZ.acc > 0 ? "sharp" : AZ.acc < 0 ? "flat" : "natural"} into place in front of the note and make it the right size.</p></div>`; }
  function azCheck() {
    const P = HC.ACCP[AZ.acc], k = AZ.sc * 10, right = AZ.x + P.w * k, noteL = AZX - 8, dy = AZ.y - azY(), gap = noteL - right, out = [];
    const vOK = Math.abs(dy) <= 2.5, sOK = AZ.sc >= .8 && AZ.sc <= 1.25, hOK = gap >= 0 && gap <= 9;
    out.push(vOK ? "✓ Height: centered on the note's " + (AZ.s % 2 ? "space" : "line") + (AZ.acc < 0 ? " (the flat's round belly sits on it)" : "") : `✗ Height: move it ${dy > 0 ? "up" : "down"}; ${AZ.acc < 0 ? "the flat's belly" : "its center"} should sit on the note's ${AZ.s % 2 ? "space" : "line"}`);
    out.push(sOK ? "✓ Size: about three staff spaces tall" + (AZ.acc < 0 ? " (a flat is a little shorter)" : "") : `✗ Size: make it ${AZ.sc < .8 ? "bigger" : "smaller"}: about three staff spaces tall`);
    out.push(hOK ? "✓ Placement: just in front of the notehead" : gap < 0 ? "✗ Placement: it touches or overlaps the notehead; move it left" : "✗ Placement: it's too far from the note; move it right, just in front of the notehead");
    const ok = vOK && sOK && hOK; document.getElementById("azFb").innerHTML = (ok ? "<b>Well placed!</b> " : "") + out.join("<br>");
    if (ok && window.SFX) SFX.play(true);
  }
  if (!window.__azWired) { window.__azWired = true;
    let dr = null;
    const pt = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    document.addEventListener("pointerdown", e => { const g = e.target.closest && e.target.closest("#azG"); if (!g) return; e.preventDefault(); const svg = g.ownerSVGElement, p = pt(svg, e); dr = { svg, dx: p.x - AZ.x, dy: p.y - AZ.y }; });
    document.addEventListener("pointermove", e => { if (!dr) return; const p = pt(dr.svg, e); AZ.x = p.x - dr.dx; AZ.y = p.y - dr.dy; const g = document.getElementById("azG"); if (g) g.setAttribute("transform", `translate(${AZ.x.toFixed(1)} ${AZ.y.toFixed(1)}) scale(${(AZ.sc * 10).toFixed(2)})`); });
    document.addEventListener("pointerup", () => { if (dr) { dr = null; azDraw(); const g = document.getElementById("azG"); if (g) g.focus(); } });
    document.addEventListener("change", e => { if (e.target.id === "azGhost") { AZ.ghost = e.target.checked; azDraw(); } });
    document.addEventListener("input", e => { if (e.target.id === "azSize") { AZ.sc = +e.target.value; const g = document.getElementById("azG"); if (g) g.setAttribute("transform", `translate(${AZ.x.toFixed(1)} ${AZ.y.toFixed(1)}) scale(${(AZ.sc * 10).toFixed(2)})`); } });
    document.addEventListener("keydown", e => { if (!e.target.closest || !e.target.closest("#azG")) return; const st = e.shiftKey ? 5 : 1, K = e.key; let hit = true;
      if (K === "ArrowLeft") AZ.x -= st; else if (K === "ArrowRight") AZ.x += st; else if (K === "ArrowUp") AZ.y -= st; else if (K === "ArrowDown") AZ.y += st; else if (K === "+" || K === "=") AZ.sc = Math.min(2.2, AZ.sc + .05); else if (K === "-") AZ.sc = Math.max(.4, AZ.sc - .05); else hit = false;
      if (hit) { e.preventDefault(); azDraw(); document.getElementById("azG").focus(); } });
    document.addEventListener("click", e => { const b = e.target.closest("[data-az]"); if (!b) return; if (b.dataset.az === "check") azCheck(); else { azNew(); const t = b.closest(".toy"); if (t) t.outerHTML = azToy(HC); } });
  }

  // ---------- tablature and the DAW piano roll ----------
  let PAC = null;
  const pac = () => { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; if (!PAC) PAC = new C(); if (PAC.state === "suspended") PAC.resume(); return PAC; };
  // a plucked or keyboard-like note: a few decaying partials
  function pnote(m, t, dur, pluck) {
    const c = PAC, f = 440 * Math.pow(2, (m - 69) / 12), g = c.createGain(), lp = c.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.setValueAtTime(pluck ? 3500 : 2500, t); lp.frequency.exponentialRampToValueAtTime(pluck ? 700 : 1200, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .008); g.gain.exponentialRampToValueAtTime(pluck ? .0008 : .02, t + dur + (pluck ? .6 : 0)); g.gain.linearRampToValueAtTime(0, t + dur + (pluck ? .7 : .12));
    [1, 2, 3, 4].forEach(h => { const o = c.createOscillator(), og = c.createGain(); o.type = h === 1 ? "triangle" : "sine"; o.frequency.value = f * h; og.gain.value = 1 / (h * h); o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + .8); });
    lp.connect(g); g.connect(c.destination);
  }
  // C major scale, written C4–C5: [staff step, string (1 = high E), fret, written MIDI]
  const TAB = [[-2, 5, 3, 60], [-1, 4, 0, 62], [0, 4, 2, 64], [1, 4, 3, 65], [2, 3, 0, 67], [3, 3, 2, 69], [4, 2, 0, 71], [5, 2, 1, 72]];
  function tabFig(H) {
    const W = 560, sx = 90, dx = 58, xs = i => sx + i * dx + dx / 2;
    const staff = H.miniStaff({ notes: TAB.map(([st]) => ({ s: st })), startX: sx, dx, w: W, label: "Treble staff: C, D, E, F, G, A, B, C, written from middle C up an octave" });
    const sp = 13, y0 = 18; let g = "";
    for (let i = 0; i < 6; i++) g += `<line x1="26" x2="${W - 6}" y1="${y0 + i * sp}" y2="${y0 + i * sp}" stroke="currentColor"/><text x="14" y="${y0 + i * sp + 4}" font-size="11" fill="currentColor" text-anchor="middle">${["e", "B", "G", "D", "A", "E"][i]}</text>`;
    g += `<rect x="40" y="${y0 + 2}" width="20" height="${5 * sp - 4}" fill="var(--fi-paper, #fbf6ec)"/>`;
    g += ["T", "A", "B"].map((l, i) => `<text x="50" y="${y0 + 18 + i * 20}" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">${l}</text>`).join("");
    TAB.forEach(([, str, fr], i) => { const y = y0 + (str - 1) * sp; g += `<rect x="${xs(i) - 7}" y="${y - 8}" width="14" height="16" fill="var(--fi-paper, #fbf6ec)"/><text x="${xs(i)}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${fr}</text>`; });
    const tab = `<svg viewBox="0 0 ${W} ${y0 + 5 * sp + 16}" role="img" aria-label="Guitar tablature for the same notes: A string 3rd fret; D string open, 2nd fret, 3rd fret; G string open, 2nd fret; B string open, 1st fret" style="width:100%;max-width:${W}px">${g}</svg>`;
    return `<figure class="lfig"><div style="width:100%;max-width:${W}px">${staff.replace("<svg ", '<svg style="width:100%" ')}${tab}</div><figcaption>The same eight notes in standard notation and in guitar tab. The staff says <i>which pitch</i>; the tab says <i>which string and fret</i>.</figcaption><button class="play" data-tabplay="tab"><span aria-hidden="true">▶ </span>Play</button></figure>`;
  }
  // piano roll: [MIDI note, start beat, length in beats, velocity 0–1]
  const ROLL = [[60, 0, 1, .8], [64, 1, .5, .6], [67, 1.5, .5, .7], [69, 2, 1, .9], [67, 3, 1, .6], [65, 4, .5, .7], [64, 4.5, .5, .55], [62, 5, 1, .75], [60, 6, 2, .85], [64, 6, 2, .6], [67, 6, 2, .65]];
  const BLACK = [1, 3, 6, 8, 10];
  function rollFig() {
    const lo = 59, hi = 72, rh = 15, kw = 92, bw = 62, beats = 8, W = kw + beats * bw + 10, top = 26, gridH = (hi - lo + 1) * rh, velTop = top + gridH + 18, Hh = velTop + 58;
    const y = m => top + (hi - m) * rh, x = b => kw + b * bw;
    let g = "";
    for (let m = lo; m <= hi; m++) { const blk = BLACK.includes(m % 12); g += `<rect x="${kw}" y="${y(m)}" width="${beats * bw}" height="${rh}" fill="${blk ? "rgba(0,0,0,.07)" : "rgba(255,255,255,.55)"}"/><rect x="${blk ? 30 : 6}" y="${y(m) + 1}" width="${blk ? kw - 36 : kw - 12}" height="${rh - 2}" rx="2" fill="${blk ? "#222" : "#fff"}" stroke="#999" stroke-width=".6"/>`;
      if (m % 12 === 0) g += `<text x="${kw - 10}" y="${y(m) + rh - 4}" text-anchor="end" font-size="10" font-weight="700" fill="#222">C${m / 12 - 1}</text>`; }
    for (let b = 0; b <= beats * 2; b++) g += `<line x1="${x(b / 2)}" x2="${x(b / 2)}" y1="${top}" y2="${top + gridH}" stroke="currentColor" stroke-opacity="${b % 8 === 0 ? .9 : b % 2 === 0 ? .35 : .15}" stroke-width="${b % 8 === 0 ? 1.6 : 1}"/>`;
    for (let bar = 0; bar < 2; bar++) for (let bt = 0; bt < 4; bt++) g += `<text x="${x(bar * 4 + bt) + 3}" y="${top - 8}" font-size="${bt ? 10 : 12}" font-weight="${bt ? 400 : 700}" fill="currentColor">${bar + 1}${bt ? "." + (bt + 1) : ""}</text>`;
    ROLL.forEach(([m, st, len, v]) => { g += `<rect x="${x(st) + 1}" y="${y(m) + 1}" width="${len * bw - 2}" height="${rh - 2}" rx="3" fill="var(--fi-red, #E8573F)" stroke="#7a2a1a" stroke-width=".8"/>`; g += `<line x1="${x(st) + 2}" x2="${x(st) + 2}" y1="${velTop + 44}" y2="${velTop + 44 - 40 * v}" stroke="var(--fi-red, #E8573F)" stroke-width="3"/><circle cx="${x(st) + 2}" cy="${velTop + 44 - 40 * v}" r="3" fill="var(--fi-red, #E8573F)"/>`; });
    g += `<line x1="${kw}" x2="${x(beats)}" y1="${velTop + 44}" y2="${velTop + 44}" stroke="currentColor"/><text x="${kw - 10}" y="${velTop + 30}" text-anchor="end" font-size="11" fill="currentColor">velocity</text>`;
    g += `<line id="rollHead" x1="${kw}" x2="${kw}" y1="${top - 4}" y2="${velTop + 46}" stroke="#1a5fb4" stroke-width="2" opacity="0"/>`;
    const desc = "Piano roll. Time runs left to right over two bars; each row is one semitone, with a keyboard at the left. Notes: C4 for a beat, E4 and G4 as eighth notes, A4, G4; then F4 and E4 as eighths, D4, and a C major chord (C4, E4, G4) held for two beats. A velocity lane below shows how hard each note is played.";
    return `<figure class="lfig"><svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${desc}" style="width:100%;max-width:${W}px" data-rollkw="${kw}" data-rollbw="${bw}">${g}</svg><figcaption>A DAW piano roll: <b>left to right is time</b> (bars and beats along the top), <b>up and down is pitch</b> (one row per semitone, keyboard at the left), the <b>length</b> of each bar is the note's duration, and the <b>velocity</b> lane shows how hard each note is played.</figcaption><button class="play" data-tabplay="roll"><span aria-hidden="true">▶ </span>Play</button></figure>`;
  }
  const ROLLSCORE = { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 100, bars: [
    { t: [[{ k: ["C4"], d: "q" }, { k: ["E4"], d: "8" }, { k: ["G4"], d: "8" }, { k: ["A4"], d: "q" }, { k: ["G4"], d: "q" }]] },
    { t: [[{ k: ["F4"], d: "8" }, { k: ["E4"], d: "8" }, { k: ["D4"], d: "q" }, { k: ["C4", "E4", "G4"], d: "h" }]] }] };
  if (!window.__tabWired) { window.__tabWired = true;
    document.addEventListener("click", e => { const b = e.target.closest("[data-tabplay]"); if (!b || !pac()) return; const t0 = PAC.currentTime + .08;
      if (b.dataset.tabplay === "tab") TAB.forEach(([, , , m], i) => pnote(m - 12, t0 + i * .45, .42, true));   // guitar sounds an octave below written
      else { const spb = .6; ROLL.forEach(([m, st, len, v]) => pnote(m, t0 + st * spb, len * spb * .95, false));
        const svg = b.closest("figure").querySelector("svg"), head = svg.querySelector("#rollHead"), kw = +svg.dataset.rollkw, bw = +svg.dataset.rollbw, T = 8 * spb, start = performance.now() + 80;
        head.setAttribute("opacity", "1");
        const step = now => { const tt = (now - start) / 1000; if (tt > T || !head.isConnected) { head.setAttribute("opacity", "0"); return; } if (tt >= 0) { const xx = kw + Math.max(0, tt) / spb * bw; head.setAttribute("x1", xx); head.setAttribute("x2", xx); } requestAnimationFrame(step); };
        requestAnimationFrame(step); } }); }

  // ---------- clef history pictures ----------
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { intro: { kick: "Pitch on the page", html: "<p>Written music shows pitch as height: the higher a note sits on the staff, the higher it sounds. A clef tells you which notes the lines and spaces stand for, so the same five lines can show a tuba part or a flute part.</p><p>This lesson starts with the staff and the clefs, then covers accidentals, writing notes clearly by hand, and two other ways of showing pitch: guitar tablature and the piano roll in a DAW.</p>" }, steps: [
    { title: "The staff", kick: "Lines, spaces, letters", render: (H, k, U) => {
      // a bare staff (no clef yet): notes stepping up line, space, line…, numbered from the bottom
      const pos = ["1st line", "1st space", "2nd line", "2nd space", "3rd line", "3rd space", "4th line", "4th space", "5th line"];
      const lines = [40, 50, 60, 70, 80].map(y => `<line x1="10" y1="${y}" x2="470" y2="${y}" stroke="currentColor" stroke-width="1"/>`).join("");
      const notes = pos.map((p, i) => { const x = 40 + i * 50, y = 80 - i * 5; return `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="4.6" transform="rotate(-20 ${x} ${y})" fill="currentColor"/><text x="${x}" y="${i % 2 ? 128 : 106}" text-anchor="middle" font-size="17" fill="currentColor">${p}</text>`; }).join("");
      const svg = `<figure class="lfig" style="margin:10px 0"><svg viewBox="0 0 480 134" role="img" aria-label="A five-line staff with no clef. Nine notes step upward: 1st line, 1st space, 2nd line, 2nd space, 3rd line, 3rd space, 4th line, 4th space, 5th line." style="width:100%;max-width:620px;color:var(--ink,#222)">${lines}${notes}</svg><figcaption>Lines and spaces are counted from the bottom. Each note here is one step higher than the last.</figcaption></figure>`;
      return `<p>Pitch is written on a <b>staff</b>: five lines and the four spaces between them, counted from the <b>bottom</b>. The higher a note sits on the staff, the higher it sounds. Moving from a line to the next space (or a space to the next line) is one <b>step</b>; line to line, or space to space, is a <b>skip</b>.</p>${svg}
      <p>The musical alphabet is just seven letters, <b>A B C D E F G</b>, repeating. Each step up the staff is the next letter, and each skip jumps over one letter. Octave numbers tell the repetitions apart: each octave starts on C, and <b>middle C</b> is <b>C4</b>.</p>
      <p><b>Ledger lines</b> are short extra lines that extend the staff above or below for notes that don't fit on it.</p>
      <p>Notice that a bare staff doesn't say <i>which</i> letter goes on which line. For that you need a <b>clef</b>, the next step.</p>`
        + H.check("Going from a space to the very next line up is…", "a step", ["a skip", "an octave", "a leap of a 5th"], "Neighboring line and space: one step, the next letter.");
    } },
    { title: "What a clef is", kick: "Naming the lines", render: (H, k, U) => {
      const at = (clef, s) => { const n = noteAt(H, clef, s); return U.fig(one(clef, [{ k: [H.nmO(n)], ly: H.nm(n) }]), `${clef === "treble" ? "Treble" : "Bass"} clef: the middle line is <b>${H.nm(n)}</b>`, { small: true }); };
      return `<p>A <b>clef</b> (French for &ldquo;key&rdquo;) is the symbol at the start of every staff. It <b>names one line</b>, and every other line and space follows from it in alphabet order, up and down. Without a clef, a note on the staff has a position but no letter name.</p>
      <p>Clefs began as actual letters written on a line: a <b>G</b>, an <b>F</b> or a <b>C</b>, meaning &ldquo;this line is G&rdquo; (or F, or C). Over the centuries the letters became today's stylized shapes. The two you'll use most are the <b>treble clef</b> (a G clef) and the <b>bass clef</b> (an F clef); the C clefs come later in this lesson.</p>
      <div class="lfigs">${at("treble", 4)}${at("bass", 4)}</div>
      <p>The same spot on the staff gets a different name in each clef. Why have more than one? Each clef fits a <b>range</b>: treble clef for higher sounds (the right hand at the piano, flute, violin, most melodies) and bass clef for lower ones (the left hand, cello, tuba, low voices), so the notes stay on the staff instead of climbing onto piles of ledger lines.</p>`
        + H.check("What does a clef tell you?", "which pitch each line and space stands for", ["how fast to play", "how many beats are in a bar", "how loud to play"], "A clef names one line; the rest follow in alphabet order.");
    } },
    { title: "Treble and bass clefs", kick: "The G clef and the F clef", render: (H, k, U) => `${BIG("score", `The <b>treble clef</b> is a <b>G clef</b>: it began as a letter G, and its curl still circles the 2nd line, <b>G4</b> (the G above middle C).`)}<p>The <b>bass clef</b> is an <b>F clef</b>: it began as a letter F, and its two dots still surround the 4th line, <b>F3</b> (the F below middle C).</p>
      <h3>Treble clef</h3>
      <div class="lfigs">${U.fig(one("treble", lineNotes(H, "treble", "lines")), `<b>Lines: E G B D F</b>: &ldquo;Every Good Boy Does Fine&rdquo;`, { small: true })}${U.fig(one("treble", lineNotes(H, "treble", "spaces")), "<b>Spaces: F A C E</b>: they spell &ldquo;FACE&rdquo;", { small: true })}</div>
      <h3>Bass clef</h3>
      <div class="lfigs">${U.fig(one("bass", lineNotes(H, "bass", "lines")), `<b>Lines: G B D F A</b>: &ldquo;Good Boys Do Fine Always&rdquo;`, { small: true })}${U.fig(one("bass", lineNotes(H, "bass", "spaces")), "<b>Spaces: A C E G</b>: &ldquo;All Cows Eat Grass&rdquo;", { small: true })}</div>
      <p>Another device: each bass-clef line or space is <b>two letters later</b> in the alphabet than the same line or space in treble clef (treble E &rarr; bass G, treble F &rarr; bass A).</p>`
      + H.check("Treble clef, 3rd line:", "B", ["G", "D", "C"], "E G B D F: the 3rd line is B.")
      + H.check("Bass clef, 2nd space:", "C", ["A", "E", "B"], "A C E G: the 2nd space is C.")
      + `<h3>Try it: move the note</h3><p>Pick a clef, then move the note and watch its name change.</p>${mvToy(H)}
      <h3>Game: put the note in its place</h3><p>Ten rounds. Drag the note (or use the arrow keys) to the line or space the game asks for, then press <b>Check</b>. Any octave counts.</p>${pgToy(H)}` },
    { title: "The grand staff", kick: "Middle C in the middle", render: (H, k, U) => `${BIG("stairs", `Piano music joins a treble and a bass staff with a brace: the <b>grand staff</b>.`)}<p><b>Middle C</b> sits on a ledger line between them: one ledger line below the treble staff, or one above the bass staff. The same pitch can be written either way.</p>`
      + U.fig(grand([{ t: { k: ["C4"], ly: "C4" }, b: rest }, { t: rest, b: { k: ["C4"], ly: "C4" } }, { t: { k: ["D4"], ly: "D4" }, b: rest }, { t: rest, b: { k: ["B3"], ly: "B3" } }, { t: { k: ["G4"], ly: "G4" }, b: { k: ["F3"], ly: "F3" } }].map(c => c)), "Middle C from either staff; the notes just above and below it; and the clefs' own notes, G4 and F3.")
      + `<p><b>Landmarks:</b> learn a few notes cold and read the rest by step or skip from them: treble G (the clef's curl), bass F (between the dots), middle C, high G (the space above the treble staff) and low G (the bass staff's bottom line).</p>` },
    { title: "The great staff", kick: "Eleven lines", render: (H, k, U) => {
      const lines = ["G2", "B2", "D3", "F3", "A3"].map(s => ({ t: rest, b: { k: [s], ly: s.slice(0, -1) } })).concat([{ t: { k: ["C4"], ly: "C" }, b: rest }]).concat(["E4", "G4", "B4", "D5", "F5"].map(s => ({ t: { k: [s], ly: s.slice(0, -1) }, b: rest })));
      return `<p>The bass staff's lines, middle C's ledger line and the treble staff's lines make one continuous ladder of lines a 3rd apart: <b>G B D F A C E G B D F</b>. Together that's an eleven-line <b>great staff</b>, and each clef shows five of its lines.</p>`
        + U.fig(grand(lines), "Every line of the grand staff, bottom to top: every other letter, all the way up.")
        + `<p>Every clef is just a window of five lines onto this great staff, labeled by the pitch it points to: the G clef marks G4, the F clef F3, and the C clef middle C.</p>`;
    } },
    { title: "Alto and tenor clefs", kick: "The C clef", render: (H, k, U) => `${BIG("score", `The <b>C clef</b> points its center at <b>middle C</b>.`)}<p>Placed on the 3rd line it's the <b>alto clef</b>; on the 4th line, the <b>tenor clef</b>.</p>
      <p>These are <b>old clefs</b>. Centuries ago, C clefs on different lines were everyday tools for fitting each voice part on the staff. Today they survive only in a few special cases: the <b>viola</b> reads alto clef; some <b>cello</b>, <b>bassoon</b> and <b>trombone</b> music switches to tenor clef for higher passages, to avoid ledger lines; and singers and players performing <b>early music from old editions</b> meet C clefs on any line. Most musicians read treble and bass clef almost all the time.</p>
      <div class="lfigs">${U.fig(one("alto", lineNotes(H, "alto", "lines")), "<b>Alto lines: F A C E G</b>: “Fat Alley Cats Eat Grapes”", { small: true })}${U.fig(one("alto", lineNotes(H, "alto", "spaces")), "<b>Alto spaces: G B D F</b>: “Good Birds Don't Fly”", { small: true })}${U.fig(one("tenor", lineNotes(H, "tenor", "lines")), "<b>Tenor lines: D F A C E</b>: “Don't Forget Any Cello Etudes”", { small: true })}${U.fig(one("tenor", lineNotes(H, "tenor", "spaces")), "<b>Tenor spaces: E G B D</b>: “Every Good Bassoon Delights”", { small: true })}</div>
      <p>On the great staff, the alto clef's five lines are the <i>middle</i> five (F3 A3 C4 E4 G4); the tenor clef's are the next five down (D3 F3 A3 C4 E4).</p>`
      + H.check("Alto clef, middle line:", "C", ["B", "D", "A"], "The C clef's center marks middle C.") },
    { title: "A short history of clefs", kick: "Letters on lines", render: (H, k, U) => `${BIG("note", `Early chant notation (neumes) showed the shape of a melody but not exact pitches.`)}<p>Around the year 1000, <b>Guido of Arezzo</b> is credited with the staff of lines a 3rd apart, marking key lines with letters (and colors: often red for F, and yellow or green for C) so singers could find exact pitches.</p>
      <figure class="lfig"><img class="histimg" src="assets/img/schoyen-ms207-chant.jpg" width="1090" height="708" alt="A page of 12th-century chant: Latin words under rows of neumes written along staff lines drawn in red and green, with letter clefs at the start of each staff."><figcaption>Chant from the 12th century, written in neumes on staff lines drawn in color, with letter clefs at the left edge marking which line is which pitch. <span class="lcite">Schøyen Collection MS 207 (Wikimedia Commons, public domain).</span></figcaption></figure>
      <p>Those letters are our clefs. Over centuries the written <b>C</b>, <b>F</b> and <b>G</b> became today's stylized signs: the C clef's two curves frame its line, the F clef's two dots frame theirs, and the G clef's curl circles G.</p>
      <figure class="lfig"><img class="histimg" src="assets/img/clef-evolution.png" width="386" height="205" style="max-width:520px" alt="A chart of how the C, F and G clefs developed: in each row, the written letter gradually changes shape from left to right until it becomes today's C clef, bass clef and treble clef, shown at the right."><figcaption>From letters to signs: over the centuries scribes' C, F and G turned into today's C, bass and treble clefs. <span class="lcite">Image: creator unknown, via <a href="https://www.reddit.com/r/mildlyinteresting/comments/9yz18j/the_evolution_of_music_clefs/" target="_blank" rel="noopener">r/mildlyinteresting, “The evolution of music clefs”</a>.</span></figcaption></figure>
      <p>Clefs were <b>movable</b>. Rather than add ledger lines, scribes slid the clef up or down so each voice's range fit on the five lines. The C clef had a position for each voice: <b>soprano</b> (C on the 1st line), <b>mezzo-soprano</b> (2nd), <b>alto</b> (3rd), <b>tenor</b> (4th) and <b>baritone</b> (5th; the F clef on the 3rd line made the same staff). Renaissance and Baroque choral parts, and many older editions, use them.</p>
      ${clefLine()}
      <p>As music standardized, most parts settled into the G clef on the 2nd line (treble) and the F clef on the 4th line (bass). Today the C clef survives as the <b>alto</b> clef (viola) and <b>tenor</b> clef (cello, bassoon, trombone). Every one of these is still a five-line window onto the same great staff.</p>` },
    { title: "Reading strategies", kick: "Faster reading", render: () => `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("flag")}</span><div><b>Memory devices</b><p>(EGBDF, FACE, GBDFA, ACEG…) get you started; drill until you don't need them.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Landmarks</b><p>Know the clef's own note (G4, F3, middle C) and a few others instantly; read nearby notes by counting steps.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Intervals</b><p>Read the <i>distance</i> to the next note: next line or space = a step; line to line or space to space = a skip (3rd); and so on.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Patterns</b><p>Lines and spaces each spell every other letter, so if you know one line you know them all.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Same pitch, different clef</b><p>Find middle C in each clef first, then count.</p></div></li></ul>` },
    { title: "Lining things up", kick: "Notes and accidentals", render: (H, k, U) => {
      const sp = { type: "score", clefs: ["treble", "bass"], time: "4/4", vf: "C", sig: {}, bpm: 120, minBar: 260, bars: [{ t: [[{ k: ["C5", "E5", "G5"], d: "h" }, { k: ["F♯4", "A4", "D5"], d: "q" }, { k: ["G4", "A4", "C5"], d: "q" }]], b: [[{ k: ["C3"], d: "q" }, { k: ["E3"], d: "q" }, { k: ["D3"], d: "q" }, { k: ["E♭3", "G3"], d: "q" }]] }, { t: [[{ k: ["C♯5", "E♭5", "G♯5"], d: "w" }]], b: [[{ k: ["A2"], d: "w" }]] }] };
      return `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>Notes that sound together line up vertically</b><p>Across every staff of a system: chords, grand staff, full scores. Horizontal spacing follows time: longer values get more room, so a half note in one hand lines up with the first of two quarters in the other.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Seconds in a chord</b><p>The two noteheads sit on opposite sides of the stem, with the <b>higher note always to the right</b>.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Accidentals</b><p>Go immediately before the notehead, centered on exactly the same line or space, and last until the bar line for that line or space (in that octave).</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Several accidentals in a chord</b><p>Stack in columns: the highest goes closest to the chord, then the lowest, then the next highest, working inward. Accidentals a 7th or more apart can share a column.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Accidentals don't change the alignment</b><p>The noteheads line up, and space is made in front for the accidental in every part.</p></div></li></ul>`
        + U.fig(sp, "Noteheads align across both staves; a 2nd in a chord puts the higher note on the right; accidentals stack in columns in front of the chord.");
    } },
    { title: "Accidentals", kick: "Sharps, flats and naturals", render: (H, k, U) => {
      const a = { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 60, minBar: 240, bars: [{ t: [[{ k: ["F4"], d: "q", ly: "F" }, { k: ["F♯4"], d: "q", ly: "F♯" }, { k: ["G4"], d: "q", ly: "G" }, { k: ["F♯4"], d: "q", ly: "still F♯" }]] }, { t: [[{ k: ["F4"], d: "q", ly: "F again" }, { k: ["B♭4"], d: "q", ly: "B♭" }, { k: ["B4"], d: "q", ly: "B♮" }, { k: ["B4"], d: "q", ly: "still B♮" }]] }] };
      const b = { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 60, minBar: 200, bars: [{ t: [[{ k: ["C4"], d: "q", ly: "C" }, { k: ["C♯4"], d: "q", ly: "C♯" }, { k: ["C𝄪4"], d: "q", ly: "C𝄪" }, { k: ["D4"], d: "q", ly: "D" }]] }, { t: [[{ k: ["E4"], d: "q", ly: "E" }, { k: ["E♭4"], d: "q", ly: "E♭" }, { k: ["E𝄫4"], d: "q", ly: "E𝄫" }, { k: ["D4"], d: "q", ly: "D" }]] }] };
      return `<p>An <b>accidental</b> raises or lowers the note it is attached to:</p>
        <div class="ltable-wrap"><table class="ltable"><caption>Accidentals</caption><thead><tr><th scope="col">Sign</th><th scope="col">Name</th><th scope="col">Effect</th></tr></thead><tbody>
        <tr><td><span style="font-size:1.7em;line-height:1">♯</span></td><td>sharp</td><td>up one semitone</td></tr>
        <tr><td><span style="font-size:1.7em;line-height:1">♭</span></td><td>flat</td><td>down one semitone</td></tr>
        <tr><td><span style="font-size:1.7em;line-height:1">♮</span></td><td>natural</td><td>cancels a sharp or flat (from the key signature or earlier in the bar)</td></tr>
        <tr><td><span style="font-size:1.7em;line-height:1">𝄪</span></td><td>double sharp</td><td>up two semitones</td></tr>
        <tr><td><span style="font-size:1.7em;line-height:1">𝄫</span></td><td>double flat</td><td>down two semitones</td></tr></tbody></table></div>
        <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("layers")}</span><div><b>An accidental lasts until the bar line</b><p>For every later note on that same line or space in that bar. It does not need repeating.</p></div></li><li><span class="pp-cic">${icon("tag")}</span><div><b>The bar line cancels it</b><p>In the next bar the note goes back to what the key signature says.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Only that line or space</b><p>(that octave) is affected. An F♯4 doesn't change an F5 in the same bar, though careful editors add a reminder.</p></div></li><li><span class="pp-cic">${icon("tie")}</span><div><b>Ties carry it across the bar line</b><p>A tied note keeps its accidental without rewriting it. A fresh note after the tie needs its own.</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Courtesy (cautionary) accidentals</b><p>Are optional reminders, sometimes in parentheses, e.g. a natural in the bar after a sharp, or in another octave or part.</p></div></li></ul>`
        + U.fig(a, "Bar 1: the second F♯ needs no sign. Bar 2: the bar line has cancelled the sharp; a natural cancels the flat and lasts to the bar line.")
        + U.fig(b, "Double sharps and double flats move two semitones: C𝄪 sounds the same as D, and E𝄫 the same as D.", { small: true });
    } },
    { title: "Writing accidentals", kick: "Size, place, stacking, enharmonics", render: (H, k, U) => {
      const c = { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 120, minBar: 260, bars: [{ t: [[{ k: ["E♭4", "G4", "B♭4"], d: "h" }, { k: ["C♯4", "F♯4", "A♯4", "C♯5"], d: "h" }]] }, { t: [[{ k: ["D♭4", "F4", "A♭4", "C♭5"], d: "w" }]] }] };
      const e = { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 60, minBar: 220, bars: [{ t: [[{ k: ["C♯4"], d: "q", ly: "C♯" }, { k: ["D♭4"], d: "q", ly: "D♭" }, { k: ["E♯4"], d: "q", ly: "E♯" }, { k: ["F4"], d: "q", ly: "F" }]] }, { t: [[{ k: ["B♯4"], d: "q", ly: "B♯" }, { k: ["C5"], d: "q", ly: "C" }, { k: ["C♭5"], d: "q", ly: "C♭" }, { k: ["B4"], d: "q", ly: "B" }]] }] };
      return `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("layers")}</span><div><b>Placement</b><p>Immediately before the notehead, centered on exactly the same line or space. A sharp's center box or a flat's round belly sits on that line or space. In text, accidentals come after the letter (F♯), but on the staff they come first.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Size</b><p>About the height of three staff spaces for a sharp or natural (a flat is a little shorter), so the sign reaches roughly a space above and below its note. Too small and it is hard to read; too large and it crowds the notes around it. Accidentals for grace notes and cue notes are reduced with the notehead.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Stacking in chords</b><p>Accidentals can't overlap, so they fan out to the left in columns. The usual order: highest accidental closest to the chord, then the lowest, then the next highest, then the next lowest, working in toward the middle. Accidentals a 7th or more apart can share a column. Notation software does this for you, but check it.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Spacing</b><p>Make room for the accidental in front of the note; the noteheads of other staves still line up vertically.</p></div></li></ul>`
        + U.fig(c, "Accidentals in chords stack in columns to the left of the noteheads.")
        + `<p><b>Enharmonic</b> notes sound the same but are spelled differently: C♯ and D♭, F♯ and G♭, and also the white-key pairs E♯ = F, B♯ = C, C♭ = B and F♭ = E. Spelling matters because it shows the note's job: in A major the third of the chord is C♯, not D♭, and the leading tone of F♯ minor is E♯, not F. Each letter name is used once in a scale, so scales and chords "spell" correctly with stacked thirds.</p>`
        + U.fig(e, "Enharmonic pairs: each pair sounds the same pitch on a piano.", { small: true })
        + `<h3>Try it: place the accidental</h3><p>Drag the sign in front of the note and set its size until all three checks pass. (Keyboard: select the sign, then use the arrow keys to move it and + or − to resize it.)</p>${azToy(H)}`
        + H.check("In the same bar, after a B♭, the next B on that line has no sign. It is…", "B♭", ["B natural", "B♯", "it depends on the clef"], "The flat lasts until the bar line.")
        + H.check("Which is enharmonic with B♯?", "C", ["B", "C♯", "A𝄪"], "B♯ is a semitone above B.");
    } },
    { title: "Writing music by hand", kick: "Noteheads, stems, flags", render: (H, k, U) => {
      // an annotated drawing: staff lines at y = 40…80 (one space = 10), noteheads are tilted ovals one space tall
      const hd = (x, y, open) => `<ellipse cx="${x}" cy="${y}" rx="6.2" ry="4.4" transform="rotate(-22 ${x} ${y})" fill="${open ? "none" : "currentColor"}" stroke="currentColor" stroke-width="${open ? 1.6 : 1}"/>`;
      const st = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="currentColor" stroke-width="1.3"/>`;
      // a big number under each note; the explanations are an HTML list below (readable at any width)
      const LABS = [];
      const lab = (x, lines) => { LABS.push(lines.join(" ")); return `<circle cx="${x}" cy="122" r="13" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="128.5" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">${LABS.length}</text>`; };
      const staff = [40, 50, 60, 70, 80].map(y => `<line x1="10" y1="${y}" x2="750" y2="${y}" stroke="currentColor" stroke-width="1"/>`).join("");
      const svg = `<figure class="lfig" style="margin:12px 0"><svg viewBox="0 0 760 145" role="img" aria-labelledby="hwT" style="width:100%;max-width:760px;color:var(--ink,#222)"><title id="hwT">Six handwritten-style notes on a staff with labels: a stem-up quarter note with the stem on the right; a stem-down quarter note with the stem on the left; an eighth note whose flag is on the right of the stem and curves back toward the notehead; two eighth notes joined by a beam; a half note on the middle line with its stem down; a dotted half note with the dot in the same space.</title>${staff}
        ${hd(70, 70)}${st(75.6, 70, 35)}${lab(70, ["Below the middle line:", "stem UP,", "on the right"])}
        ${hd(190, 50)}${st(184.4, 50, 85)}${lab(190, ["Above the middle line:", "stem DOWN,", "on the left"])}
        ${hd(310, 75)}${st(315.6, 75, 40)}<path d="M315.6 40 C 318 50, 330 52, 328 66" fill="none" stroke="currentColor" stroke-width="2.2"/>${lab(310, ["Flag on the RIGHT of", "the stem, curving back", "toward the notehead"])}
        ${hd(420, 80)}${st(425.6, 80, 45)}${hd(450, 70)}${st(455.6, 70, 40)}<polygon points="425.6,45 455.6,40 455.6,44.5 425.6,49.5" fill="currentColor"/>${lab(438, ["A beam joins eighths", "within a beat: thick,", "straight, gently sloped"])}
        ${hd(560, 60, true)}${st(554.4, 60, 95)}${lab(560, ["Middle line:", "stem down. Open", "heads stay hollow"])}
        ${hd(670, 65, true)}${st(675.6, 65, 30)}<circle cx="686" cy="65" r="2.2" fill="currentColor"/>${lab(672, ["Dot just right of", "the head, in a space", "(line note: space above)"])}
      </svg><figcaption>The parts of a handwritten note, and where each one goes:<ol class="hwlist">${LABS.map(t => `<li>${t}</li>`).join("")}</ol></figcaption></figure>`;
      const dirs = { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 100, bars: [{ t: [["C4", "E4", "G4", "B4"].map(p => ({ k: [p], d: "q" }))] }, { t: [["D5", "F5", "A5", "C6"].map(p => ({ k: [p], d: "q" }))] }, { t: [[{ k: ["F4"], d: "8" }, { k: ["G4"], d: "8" }, { k: ["E5"], d: "8" }, { k: ["D5"], d: "8" }, { k: ["G4"], d: "8" }, { k: [], d: "8" }, { k: ["E5"], d: "8" }, { k: [], d: "8" }]] }] };
      return `<p>Notation software lays everything out for you, but on paper you are the engraver. Neat, consistent handwriting is what makes your music readable. Use a pencil (you will erase), and always write on <b>printed staff paper</b>: hand-drawn staff lines are never evenly spaced, so the notes can't be either.</p>
      ${svg}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("layers")}</span><div><b>Noteheads</b><p>Are ovals tilted slightly up to the right, exactly <b>one space tall</b>. In a space, the head touches both lines; on a line, the line runs through its middle. A head that is too small, too round or hanging between positions makes the pitch ambiguous. Filled heads (quarters and shorter) are filled in completely; half and whole notes stay hollow, and a whole note is a little wider and has no stem.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Stems</b><p>Are thin, straight and vertical, about <b>3½ spaces</b> long (an octave). Notes <b>below the middle line</b> get a stem going <b>up from the right side</b> of the head; notes <b>on or above the middle line</b> get a stem going <b>down from the left side</b>. The stem touches the edge of the head: no gap, and it doesn't cross through the head. Notes on ledger lines far above or below the staff get longer stems that reach the middle line.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Flags</b><p>Go at the end of the stem and <b>always on the right side</b>, whichever way the stem points, curving back toward the notehead: one flag for an eighth note, two for a sixteenth.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Beams</b><p>Replace flags when short notes are grouped by beat (see the Meter and Beaming lesson). Draw them thick and straight, sloping gently with the melody (never steeper than about one space). All the stems in a beamed group point the same way, chosen by the note farthest from the middle line.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Dots</b><p>Sit just to the right of the head: in the same space for a note in a space, in the space above for a note on a line. A staccato dot is different: it goes above or below the head, on the side away from the stem.</p></div></li><li><span class="pp-cic">${icon("ruler")}</span><div><b>Bar lines</b><p><b>every bar ends with a bar line</b>, including the last bar on each line of music: don&rsquo;t leave the end of a line open. Draw them straight down from the top line to the bottom line. The very end of the piece gets a <b>final bar line</b> (a thin line and a thick line).</p></div></li><li><span class="pp-cic">${icon("ruler")}</span><div><b>Rests</b><p>A whole rest hangs from the 4th line, a half rest sits on the middle line, and a quarter rest is a zigzag spanning the middle of the staff.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Ledger lines</b><p>Are spaced like the staff, just a little wider than the notehead. Write only as many as the note needs.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Spacing</b><p>Give longer notes more room than shorter ones, leave space for accidentals in front of their notes, and keep beats lined up from bar to bar so the rhythm is easy to see.</p></div></li></ul>`
        + U.fig(dirs, "Stems flip at the middle line: up (on the right) below it, down (on the left) on or above it. Eighth notes beamed by beat; single eighths keep their flag on the right.")
        + H.check("A notehead below the middle line gets its stem…", "up, on the right side", ["down, on the left side", "up, on the left side", "down, on the right side"], "Below the middle line: stem up from the right. On or above it: stem down from the left.")
        + H.check("On a stem-down eighth note, the flag goes…", "on the right side of the stem", ["on the left side of the stem", "below the notehead", "either side"], "Flags are always on the right, curving back toward the notehead.");
    } },
    { title: "Tablature", kick: "Strings and frets instead of pitches", render: (H, k, U) => `${BIG("stairs", `<b>Tablature</b> (<b>tab</b>) is a way of writing music for fretted instruments such as guitar and bass.`)}<p>Instead of showing pitches, it shows <b>where to put your fingers</b>:</p>
      <ul><li>Each <b>line</b> is a <b>string</b>. Guitar tab has six lines: the <b>top line is the highest-sounding string</b> (high E) and the bottom line is the lowest (low E). Bass tab has four (G D A E, top to bottom).</li>
      <li>Each <b>number</b> is a <b>fret</b>: 0 means the open string, 3 means press behind the 3rd fret. Numbers stacked vertically are played together (a chord).</li>
      <li>Basic tab shows <b>no rhythm</b>. Many published parts pair tab with standard notation, or add stems and beams to the numbers, so you get rhythm from the staff and fingering from the tab.</li></ul>
      ${tabFig(H)}
      <p>Notice that the same pitch can sit in different places: the G above middle C (written) is the open G string, but also the 5th fret of the D string and the 10th fret of the A string. Tab chooses one; the staff doesn't. Guitar music is written in treble clef but <b>sounds an octave lower</b> than written, which is why the Play button sounds lower than the staff suggests.</p>
      <p>Tab is quick to learn and great for showing a specific fingering, but it is tied to one instrument and its tuning, and it hides the pitch relationships (intervals, keys, chords) that the staff makes visible.</p>`
      + H.check("In guitar tab, the top line stands for…", "the highest-sounding string (high E)", ["the lowest-sounding string (low E)", "the highest note in the bar", "the 1st fret"], "Tab is drawn as if you were looking down at the guitar on your lap: the thinnest, highest string on top.")
      + H.check("In tab, a 0 on a line means…", "play that string open (no finger on a fret)", ["rest", "the note C", "mute the string"], "Numbers count frets; 0 is the open string.") },
    { title: "Pitch in a DAW", kick: "The timeline and the piano roll", render: (H, k, U) => `${BIG("pulse", `A <b>digital audio workstation</b> (DAW) shows music on a <b>timeline</b>: time runs from left to right, measured in bars and beats along a ruler at the top, and each <b>track</b> (vocals, drums, a synth part) is a horizontal lane.`)}<p>A <b>playhead</b> line sweeps across as the music plays.</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Audio clips</b><p>Show a <b>waveform</b>: the height is loudness, not pitch. You can see where notes start and how loud they are, but not which notes they are.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>MIDI clips</b><p>Open in the <b>piano roll</b>, which <i>does</i> show pitch: a keyboard runs down the left edge, and each note is a bar whose height is its pitch and whose length is its duration.</p></div></li></ul>
      ${rollFig()}
      <p>The same two bars in standard notation:</p>
      ${U.fig(ROLLSCORE, "The piano roll's notes on a staff: a quarter, two eighths, two quarters; two eighths, a quarter, and a half-note chord.")}
      <h3>Piano roll vs. staff</h3>
      <ul><li>On the staff, each line or space is a <b>letter</b> (a step of the scale), and sharps and flats are added as signs. In the piano roll, <b>every semitone gets its own row</b>, black keys included, so there are no accidentals or key signatures; the same note is always on the same row.</li>
      <li>On the staff, rhythm is shown by the note's <b>shape</b> (quarter, eighth, half). In the piano roll it's shown by <b>length and position</b> against the grid.</li>
      <li>Each piano-roll note has a <b>MIDI note number</b>: middle C is 60, and each semitone adds 1. Watch the octave labels: many DAWs call middle C <b>C3</b>, while most music theory books (and this site) call it <b>C4</b>. It's the same note: check for the label on the keyboard's middle C.</li></ul>`
      + H.check("In a piano roll, how is a note's pitch shown?", "by which row it's on: higher rows are higher pitches", ["by the bar's length", "by its color", "by how far right it is"], "Up and down is pitch; left to right is time.")
      + H.check("MIDI note 60 is…", "middle C (labeled C4 in theory books, C3 in many DAWs)", ["A440", "the lowest note on a piano", "C5 everywhere"], "Each semitone adds 1: 61 is C♯, 69 is the A above middle C.") },
    { title: "Quick check", kick: "Before the drills", render: (H) => H.check("Bass clef, top line:", "A", ["F", "G", "B"], "G B D F A.") + H.check("Treble clef, 1st space:", "F", ["E", "G", "A"], "F A C E.") + H.check(FACTS[3][0], FACTS[3][1], FACTS[3][2], FACTS[3][3]) + H.check(FACTS[15][0], FACTS[15][1], FACTS[15][2], FACTS[15][3]) },
  ] };

  // condensed: related steps are combined, each later part under its own subheading
  lesson.steps = [["The staff and clefs", "Lines, spaces and the clef", [0, 1]], ["Treble, bass and the grand staff", "The clefs you'll read most", [2, 3, 4]], ["Alto and tenor clefs", "And a short history of clefs", [5, 6]], ["Reading strategies", "Landmarks and lining things up", [7, 8]], ["Accidentals", "Reading and writing them", [9, 10]], ["Writing music by hand", "", [11]], ["Tablature and pitch in a DAW", "Other ways to show pitch", [12, 13]], ["Quick check", "", [14]]]
    .map(([title, kick, ix]) => { const st = ix.map(i => lesson.steps[i]), base = Object.assign({}, st[0], { title, kick: kick || st[0].kick }); if (st.length === 1) return base;
      return Object.assign(base, { render: (...a) => st.map((x, j) => (j ? `<h3 class="nv-part">${x.title}</h3>` : "") + x.render(...a)).join(""), after: (...a) => st.forEach(x => x.after && x.after(...a)) }); });

  // drill widget: two staves side by side; drag the note on the second to the same pitch
  const CD = { sp: 10, y0: 40, x: 120, lo: -4, hi: 12 };
  const cdY = st => CD.y0 + 4 * CD.sp - st * CD.sp / 2;
  function cdNote(st, cls, extra = "") {
    let led = ""; for (let t = -2; t >= st; t -= 2) led += `<line x1="${CD.x - 13}" x2="${CD.x + 13}" y1="${cdY(t)}" y2="${cdY(t)}" stroke="currentColor" stroke-width="1.2"/>`; for (let t = 10; t <= st; t += 2) led += `<line x1="${CD.x - 13}" x2="${CD.x + 13}" y1="${cdY(t)}" y2="${cdY(t)}" stroke="currentColor" stroke-width="1.2"/>`;
    const y = cdY(st);
    return `<g class="${cls}" ${extra}><rect class="cdhit" x="${CD.x - 22}" y="${y - 12}" width="44" height="24" rx="8" fill="transparent"/>${led}<ellipse cx="${CD.x}" cy="${y}" rx="${CD.sp * .72}" ry="${CD.sp * .5}" transform="rotate(-20 ${CD.x} ${y})" fill="none" stroke="currentColor" stroke-width="${CD.sp * .26}"/></g>`;
  }
  const cdStaff = (H, clef, inner, label, role) => H.miniStaff({ clef, notes: [], w: 170, label, role }).replace("</svg>", inner + "</svg>");
  const stepOfWhere = w => { for (let x = CD.lo; x <= CD.hi; x++) if (where(x) === w) return x; return 4; };
  function cdRight(c, q, H) {
    const st = q.done ? stepOfWhere(q.chosen) : (q.cdS != null ? q.cdS : 4), moved = q.done || q.cdS != null, ok = q.done && q.chosen === c.answer;
    const note = cdNote(st, `cdmove${q.done ? (ok ? " right" : " wrong") : ""}${moved ? "" : " fresh"}`, q.done ? "" : `id="cdN" tabindex="0" role="slider" aria-label="Note on the ${CNAME[c.to]} staff" aria-valuemin="${CD.lo}" aria-valuemax="${CD.hi}" aria-valuenow="${st}" aria-valuetext="${moved ? where(st) : "not placed yet: drag it, or use the up and down arrow keys"}"`);
    return cdStaff(H, c.to, (q.done && !ok ? cdNote(c.s2, "cdright") : "") + note, `${CNAME[c.to]} staff${q.done ? `: your note on the ${where(st)}${ok ? "" : `; the correct place, shown in green, is the ${where(c.s2)}`}` : ""}`, q.done ? "img" : "group");
  }
  const widgets = { clefDrag: {
    html(c, q, H) {
      const left = cdStaff(H, c.from, cdNote(c.s, "cdfix"), `${CNAME[c.from]} staff with a note on the ${where(c.s)}`);
      // which clefs this drill uses (the same switches as Practice settings): at least two, since the note moves from one clef to another
      const on = ["treble", "bass", "alto", "tenor"].filter(k => H.topicOn(k));
      const pick = `<fieldset class="cdclefs"><legend>Clefs to include</legend>${["treble", "bass", "alto", "tenor"].map(k => `<label><input type="checkbox" value="${k}"${on.includes(k) ? " checked" : ""}${on.includes(k) && on.length <= 2 ? " disabled" : ""}> ${CNAME[k][0].toUpperCase() + CNAME[k].slice(1)}</label>`).join("")}</fieldset>`;
      return pick + `<div class="cdpair"><figure><figcaption>${CNAME[c.from]} clef</figcaption>${left}</figure><span class="cdarrow" aria-hidden="true">→</span><figure><figcaption>${CNAME[c.to]} clef${q.done ? "" : ": drag the note"}</figcaption><div class="cdbox">${cdRight(c, q, H)}</div></figure></div>`;
    },
    wire(root, c, q, H) {
      const cl = root.querySelector(".cdclefs"); if (cl) cl.onchange = e => { const b = document.querySelector(`[data-topic="${e.target.value}"]`); if (b) b.click(); };
      const box = root.querySelector(".cdbox"), btn = root.querySelector("[data-wcheck]");
      const set = (st, focus) => { q.cdS = Math.max(CD.lo, Math.min(CD.hi, st)); box.innerHTML = cdRight(c, q, H); btn.disabled = false; if (focus) box.querySelector("#cdN").focus(); };
      let drag = false;
      const stAt = e => { const svg = box.querySelector("svg"), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const y = p.matrixTransform(svg.getScreenCTM().inverse()).y; return Math.round((CD.y0 + 4 * CD.sp - y) / (CD.sp / 2)); };
      box.onpointerdown = e => { drag = true; e.preventDefault(); set(stAt(e)); };
      box.onpointermove = e => { if (drag) { const st = Math.max(CD.lo, Math.min(CD.hi, stAt(e))); if (st !== q.cdS) set(st); } };
      box.onpointerup = box.onpointercancel = box.onpointerleave = () => { if (drag) { drag = false; set(q.cdS, true); } };
      box.onkeydown = e => { if (!e.target.closest("#cdN")) return; const cur = q.cdS != null ? q.cdS : 4, d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); set(cur + d, true); } else if (e.key === "Enter" && q.cdS != null) { e.preventDefault(); btn.click(); } };
      if (q.cdS != null) btn.disabled = false;
    },
    value(root) { const n = root.querySelector("#cdN"); return n && n.getAttribute("aria-valuenow") != null ? where(+n.getAttribute("aria-valuenow")) : null; },
  } };

  return {
    key: "silverapps-clefs-v1", lesson, make, reference, widgets, allowDouble: true,   // its notation facts ask what a double sharp/flat does
    modes: [{ id: "name", kicker: "Name the note" }, { id: "octave", kicker: "Note and octave" }, { id: "same", kicker: "Same pitch, new clef" }, { id: "devices", kicker: "Devices and principles" }],
    topics: [{ id: "treble", name: "Treble clef", group: "c" }, { id: "bass", name: "Bass clef", group: "c" }, { id: "alto", name: "Alto clef", group: "c", on: false }, { id: "tenor", name: "Tenor clef", group: "c", on: false },
      { id: "staff", name: "On the staff", group: "r" }, { id: "ledger", name: "Ledger lines", group: "r", on: false }],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "Going from a line to the very next space is…", "a": "a step: the following letter", "w": ["a skip: every other letter", "an octave", "no change of pitch"], "hint": "Line to line or space to space is a skip.", "why": "Line to the next space (or space to the next line) is one step, the next letter."}, {"s": 1, "q": "Going from a line to the next line up is…", "a": "a skip (a 3rd)", "w": ["a step", "an octave", "a 5th"], "hint": "Every other letter.", "why": "Line to line (or space to space) skips a letter: a 3rd."}, {"s": 1, "q": "Which octave number is middle C?", "a": "C4", "w": ["C3", "C5", "C1"], "hint": "Each octave starts on C.", "why": "Middle C is C4; octave numbers change at each C."}, {"s": 1, "q": "What does a clef tell you?", "a": "which pitch each line and space stands for", "w": ["how fast to play", "how many beats are in a bar", "which instrument plays"], "hint": "It unlocks the staff.", "why": "A clef names one line; every other line and space follows in alphabet order."}, {"s": 1, "q": "The treble clef and bass clef began as which letters?", "a": "G and F", "w": ["T and B", "C and G", "A and E"], "hint": "Each still marks the line of its letter.", "why": "The treble clef is a G clef (circling G4) and the bass clef an F clef (dots around F3)."}, {"s": 2, "q": "Name this note.", "fig": {"type": "score", "clefs": ["treble"], "time": null, "vf": "C", "sig": {}, "bpm": 60, "final": false, "minBar": 90, "bars": [{"t": [[{"k": ["D5"], "d": "w"}]]}]}, "a": "D", "w": ["B", "F", "C"], "hint": "Treble lines from the bottom: Every Good Boy Does Fine.", "why": "It's on the 4th line of the treble staff: D (D5)."}, {"s": 2, "q": "Name this note.", "fig": {"type": "score", "clefs": ["treble"], "time": null, "vf": "C", "sig": {}, "bpm": 60, "final": false, "minBar": 90, "bars": [{"t": [[{"k": ["A4"], "d": "w"}]]}]}, "a": "A", "w": ["F", "C", "G"], "hint": "Treble spaces from the bottom spell FACE.", "why": "2nd space of the treble staff: A (A4)."}, {"s": 2, "q": "The treble clef's curl circles which line?", "a": "the 2nd line, G4", "w": ["the 3rd line, B4", "the 1st line, E4", "the 4th line, D5"], "hint": "It began as a letter G.", "why": "The G clef marks G4 on the 2nd line."}, {"s": 2, "q": "The spaces of the treble staff spell…", "a": "F A C E", "w": ["E G B D", "A C E G", "G B D F"], "hint": "A word.", "why": "Treble spaces, bottom to top: F A C E."}, {"s": 2, "q": "Name this note.", "fig": {"type": "score", "clefs": ["bass"], "time": null, "vf": "C", "sig": {}, "bpm": 60, "final": false, "minBar": 90, "bars": [{"b": [[{"k": ["C3"], "d": "w"}]]}]}, "a": "C", "w": ["A", "E", "D"], "hint": "Bass spaces from the bottom: All Cows Eat Grass.", "why": "2nd space of the bass staff: C (C3)."}, {"s": 2, "q": "The bass clef's two dots surround which note?", "a": "F3, the F below middle C", "w": ["G4", "middle C", "F4"], "hint": "The bass clef began as a letter F.", "why": "The F clef's dots surround its 4th line, F3."}, {"s": 2, "q": "The lines of the bass staff are…", "a": "G B D F A", "w": ["E G B D F", "A C E G B", "F A C E G"], "hint": "“Good Boys Do Fine Always.”", "why": "Bass lines, bottom to top: G B D F A."}, {"s": 2, "q": "A note sits on the bottom line of the treble staff (E). The same line in bass clef is…", "a": "G", "w": ["E", "C", "A"], "hint": "Two letters later.", "why": "Each bass-clef line or space is two letters later than in treble."}, {"s": 2, "q": "Where is middle C on the grand staff?", "a": "on a ledger line between the two staves", "w": ["on the treble staff's bottom line", "in the bass staff's top space", "on the middle line of the treble staff"], "hint": "One ledger line below the treble staff, or one above the bass staff.", "why": "Middle C sits on its own ledger line between the staves and can be written from either one."}, {"s": 2, "q": "What joins the two staves of a grand staff?", "a": "a brace", "w": ["a tie", "a double bar", "a repeat sign"], "hint": "Piano music.", "why": "A brace joins the treble and bass staves of the grand staff."}, {"s": 2, "q": "The space just above the treble staff is a useful landmark. Which note is it?", "a": "high G (G5)", "w": ["high F (F5)", "high A (A5)", "middle C"], "hint": "Learn a few notes cold.", "why": "High G sits in the space above the treble staff."}, {"s": 2, "q": "How many lines does the great staff have?", "a": "eleven", "w": ["ten", "five", "twelve"], "hint": "Bass lines + middle C's line + treble lines.", "why": "Five + one + five: an eleven-line ladder of 3rds."}, {"s": 3, "q": "Which instrument reads alto clef?", "a": "viola", "w": ["violin", "flute", "piano"], "hint": "The lesson names it as alto clef's main surviving use.", "why": "The viola reads alto clef. Cello, bassoon and trombone sometimes use tenor clef."}, {"s": 3, "q": "Name this note in alto clef.", "fig": {"type": "score", "clefs": ["alto"], "time": null, "vf": "C", "sig": {}, "bpm": 60, "final": false, "minBar": 90, "bars": [{"t": [[{"k": ["C4"], "d": "w"}]]}]}, "a": "C (middle C)", "w": ["B", "A", "D"], "hint": "The C clef points its center at middle C. Where's the center in alto clef?", "why": "Alto clef puts middle C on the middle line."}, {"s": 3, "q": "The tenor clef is a C clef on which line?", "a": "the 4th line", "w": ["the 3rd line", "the 2nd line", "the 5th line"], "hint": "Alto is on the 3rd.", "why": "The C clef on the 3rd line is alto; on the 4th, tenor."}, {"s": 3, "q": "Why do cellists, bassoonists and trombonists sometimes switch to tenor clef?", "a": "to avoid ledger lines in higher passages", "w": ["to play louder", "because their instruments transpose", "to show a key change"], "hint": "High notes.", "why": "Tenor clef keeps high passages on the staff."}, {"s": 3, "q": "Who is credited with the staff of lines a 3rd apart, around the year 1000?", "a": "Guido of Arezzo", "w": ["J. S. Bach", "Arnold Schoenberg", "Johann Maelzel"], "hint": "He marked key lines with letters and colors.", "why": "Guido of Arezzo is credited with the staff; his letter clefs became ours."}, {"s": 3, "q": "Early chant notation (neumes) showed…", "a": "the shape of a melody, but not exact pitches", "w": ["exact pitches and rhythms", "only the lyrics", "chord symbols"], "hint": "Before the staff.", "why": "Neumes showed contour; the staff and letter clefs added exact pitch."}, {"s": 3, "q": "Where did our clef signs come from?", "a": "letters (C, F, G) marking key lines", "w": ["pictures of instruments", "Roman numerals", "the first letters of singers' names"], "hint": "Guido's staff.", "why": "The written C, F and G became today's stylized clefs."}, {"s": 4, "q": "Which reading strategy uses notes you know instantly, like G4 and F3?", "a": "landmarks", "w": ["intervals", "memory devices", "patterns"], "hint": "Read nearby notes by counting steps.", "why": "Landmarks are anchor notes; you read others by step or skip from them."}, {"s": 4, "q": "In a chord with a 2nd, where does the higher note go?", "a": "to the right of the stem", "w": ["to the left of the stem", "directly above the lower note", "on a separate stem"], "hint": "Opposite sides.", "why": "In a 2nd, the noteheads sit on opposite sides, the higher one on the right."}, {"s": 4, "q": "Where does an accidental go?", "a": "immediately before the notehead, on the same line or space", "w": ["just after the notehead", "above the note", "at the start of the bar"], "hint": "On the staff it comes first.", "why": "Accidentals sit right before the note, centered on its line or space."}, {"s": 5, "q": "F♯ appears early in a bar. Later in the same bar there's another F on the same line with no sign. What is it?", "a": "F♯", "w": ["F♮", "F♭", "It depends on the next bar"], "hint": "An accidental lasts until the bar line.", "why": "The sharp carries through the bar for that line or space. The bar line cancels it."}, {"s": 5, "q": "C𝄪 (C double sharp) sounds the same as…", "a": "D", "w": ["C♯", "E", "B"], "hint": "A double sharp raises a note two semitones.", "why": "C up two semitones is D."}, {"s": 5, "q": "What does a natural sign do?", "a": "cancels a sharp or flat", "w": ["raises a note a semitone", "lowers a note a semitone", "doubles the note"], "hint": "Back to the plain letter.", "why": "A natural cancels a sharp or flat from the key signature or earlier in the bar."}, {"s": 5, "q": "An F♯4 appears in a bar. Does it change an F5 later in the same bar?", "a": "no: it affects only that line or space (that octave)", "w": ["yes: it affects every F", "only if they're tied", "only in treble clef"], "hint": "Same line or space only.", "why": "An accidental applies only to its own octave until the bar line."}, {"s": 5, "q": "In text you write F♯. On the staff, where does the sharp go?", "a": "before the note", "w": ["after the note", "above the note", "under the note"], "hint": "Text and staff differ.", "why": "In text the accidental follows the letter; on the staff it comes first."}, {"s": 6, "q": "A notehead should be about how tall?", "a": "one staff space", "w": ["half a space", "two spaces", "the whole staff"], "hint": "It fills a space exactly.", "why": "Noteheads are tilted ovals one space tall: in a space they touch both lines; on a line, the line runs through the middle."}, {"s": 6, "q": "A note on the top line of the treble staff (F5) gets its stem…", "a": "down, from the left side of the head", "w": ["up, from the right side", "up, from the left side", "down, from the right side"], "hint": "It's above the middle line.", "why": "Notes on or above the middle line have stems going down from the left side."}, {"s": 6, "q": "About how long is a normal stem?", "a": "about 3½ spaces (an octave)", "w": ["one space", "the height of the notehead", "as long as the whole staff plus two ledger lines"], "hint": "Roughly an octave.", "why": "A standard stem is about an octave long; notes far off the staff get stems reaching the middle line."}, {"s": 6, "q": "Where does the flag of an eighth note go?", "a": "at the end of the stem, on the right side", "w": ["on the left side of the stem", "on the notehead", "on whichever side has more room"], "hint": "Same side for stems up and down.", "why": "Flags always sit on the right of the stem and curve back toward the notehead."}, {"s": 6, "q": "A note on a line has a rhythm dot. Where does the dot go?", "a": "in the space just above, to the right of the head", "w": ["on the line, touching the head", "above the notehead", "in the space below"], "hint": "Dots never sit on a line.", "why": "Rhythm dots go in a space: the note's own space, or the space above a line note."}, {"s": 6, "q": "Why write on printed staff paper instead of drawing your own staff lines?", "a": "hand-drawn lines are uneven, so the noteheads can't be placed consistently", "w": ["it is required for copyright", "printed paper changes the key", "hand-drawn staves have six lines"], "hint": "Consistency of spacing.", "why": "Noteheads fill exact spaces; uneven lines make pitches ambiguous."}, {"s": 6, "q": "Your melody's second bar is the last bar on the first line of the page. What goes at the end of it?", "a": "a bar line, like every other bar", "w": ["nothing: the end of the line shows the bar is over", "a final bar line (thin and thick)", "a double bar line"], "hint": "Every bar ends the same way.", "why": "Every bar ends with a bar line, even the last one on a line; only the end of the piece gets a final bar line."}, {"s": 7, "q": "In guitar tab, what does a 0 on a line mean?", "a": "play that string open", "w": ["rest", "the lowest note on the guitar", "fret 10"], "hint": "Each line is a string and each number a fret.", "why": "0 means the open string; 3 means press behind the 3rd fret."}, {"s": 7, "q": "How many lines does bass tab have?", "a": "four (G D A E, top to bottom)", "w": ["six", "five", "three"], "hint": "One per string.", "why": "Bass has four strings, so bass tab has four lines."}, {"s": 7, "q": "In guitar tab, the top line is…", "a": "the highest-sounding string (high E)", "w": ["the lowest string (low E)", "the A string", "the melody"], "hint": "Upside down from what you might expect.", "why": "The top line is the high E string; the bottom line is low E."}, {"s": 7, "q": "In a DAW piano roll, what does a note's vertical position show?", "a": "its pitch", "w": ["its loudness", "its length", "which track it's on"], "hint": "A keyboard runs down the left edge.", "why": "Up and down is pitch, one row per semitone; length is duration."}, {"s": 7, "q": "In a DAW, an audio clip's waveform shows…", "a": "loudness over time, but not which notes", "w": ["the pitches of every note", "the chord symbols", "the key signature"], "hint": "Height is loudness.", "why": "Only MIDI clips in the piano roll show pitch."}];
