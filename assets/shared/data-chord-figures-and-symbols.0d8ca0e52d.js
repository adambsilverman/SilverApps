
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
  // ===== Chord Figures and Symbols: lesson only (the drills are the Chord Figures and Symbols app). Engine: build/harmony/engine.js =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  // a grand-staff figure: each column { t: treble notes, b: bass notes, lab }
  const gfig = (H, U, cols, cap) => U.fig({ type: "grand", vf: "C", sig: {}, cols: cols.map(c => Object.assign({ labNear: true }, c)) }, cap, { play: { chords: cols.map(c => (c.t || []).concat(c.b || []).map(s => H.midi(H.parse(s)))), gap: 1.3, dur: .9 } });
  const tfig = (H, U, list, cap) => U.fig({ type: "score", clefs: ["treble"], time: null, vf: "C", sig: {}, bpm: 50, final: false, bars: list.map(([keys, sym]) => ({ t: [[{ k: keys, d: "w", sym }]] })) }, cap, { play: { chords: list.map(([k]) => k.map(s => H.midi(H.parse(s)))), gap: 1.4, dur: .9 } });
  const C = s => `{sym:${s}}`, R = s => `{rn:${s}}`, F = (...n) => `<span class="fstk">${n.map(x => `<span>${x}</span>`).join("")}</span>`;
  // ---------- a small grand staff for this lesson's diagrams and activities ----------
  // notes: "C4"-style names (C major only, no accidentals). dn = diatonic number (C0 = 0); treble step 0 = E4, bass step 0 = G2.
  const LET = "CDEFGAB", dnOf = s => +s.slice(-1) * 7 + LET.indexOf(s[0]), nameOfDn = d => LET[((d % 7) + 7) % 7] + Math.floor(d / 7);
  const TY = d => 70 - (d - 30) * 5, BY = d => 150 - (d - 18) * 5;   // y of a note on the treble / bass staff
  const ivAbove = (bass, up) => { const d = ((dnOf(up) - dnOf(bass)) % 7 + 7) % 7; return d === 0 ? 8 : d + 1; };   // generic interval above the bass, octaves removed (unison/octave = 8)
  function gsSVG(cols, o = {}) {
    const dx = o.dx || 110, x0 = 64, W = x0 + cols.length * dx + 14, ink = "currentColor", RED = "#C2381F";
    let g = "";
    [30, 110].forEach(t => { for (let i = 0; i < 5; i++) g += `<line x1="8" x2="${W - 6}" y1="${t + i * 10}" y2="${t + i * 10}" stroke="${ink}"/>`; });
    g += `<line x1="8" x2="8" y1="30" y2="150" stroke="${ink}" stroke-width="1.5"/><line x1="${W - 6}" x2="${W - 6}" y1="30" y2="150" stroke="${ink}"/>`;
    g += `<text x="12" y="70" font-family="'Noto Music', serif" font-size="41" fill="${ink}" aria-hidden="true">&#x1D11E;</text><text x="12" y="150.8" font-family="'Noto Music', serif" font-size="46" fill="${ink}" aria-hidden="true">&#x1D122;</text>`;
    const head = (x, y, col, attrs = "") => `<ellipse cx="${x}" cy="${y}" rx="7.2" ry="5" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${col}" stroke-width="2.6" ${attrs}/>`;
    const ledgers = (x, d, staff) => { let s = ""; if (staff === "t") { for (let L = 28; L >= d; L -= 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${TY(L)}" y2="${TY(L)}" stroke="${ink}"/>`; for (let L = 40; L <= d; L += 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${TY(L)}" y2="${TY(L)}" stroke="${ink}"/>`; }
      else { for (let L = 16; L >= d; L -= 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${BY(L)}" y2="${BY(L)}" stroke="${ink}"/>`; for (let L = 28; L <= d; L += 2) s += `<line x1="${x - 11}" x2="${x + 11}" y1="${BY(L)}" y2="${BY(L)}" stroke="${ink}"/>`; } return s; };
    cols.forEach((c, ci) => {
      const x = x0 + ci * dx + dx / 2;
      if (c.zone) g += `<rect class="gszone" data-gsz="${ci}" x="${x - dx / 2 + 4}" y="12" width="${dx - 8}" height="${(c.zoneH || 80)}" rx="10" fill="transparent"/>`;
      // seconds: the upper note of a step sits to the right of the stem line, as in engraving; interval labels go in a column to the right, spread apart
      const ord = (c.t || []).map((n, j) => ({ n, j, d: dnOf(n) })).sort((a, b2) => a.d - b2.d); let prevD = null, prevShift = false;
      ord.forEach(o2 => { o2.shift = prevD !== null && o2.d - prevD === 1 && !prevShift; prevShift = o2.shift; prevD = o2.d; });
      const anyShift = ord.some(o2 => o2.shift), labX = x + (anyShift ? 28 : 15);
      let lastLY = 999; [...ord].reverse().forEach(o2 => { o2.ly = Math.max(TY(o2.d) + 4, 0); }); ord.forEach(o2 => { o2.ly = Math.min(o2.ly, lastLY - 12); lastLY = o2.ly; });
      ord.forEach(({ n, j, d, shift, ly }) => { const y = TY(d), hx = x + (shift ? 14 : 0), sel = c.sel === j;
        g += ledgers(x + (shift ? 7 : 0), d, "t") + `<g ${c.click ? `class="gsn" role="button" tabindex="0" data-gsn="${ci}:${j}" aria-label="${c.aria ? c.aria(n, j) : n}"` : ""}>${c.click ? `<rect x="${hx - 12}" y="${y - 7}" width="24" height="14" rx="6" class="gshit"/>` : ""}${head(hx, y, c.col && c.col[j] ? c.col[j] : sel ? RED : ink)}</g>`;
        if (c.ivs) { const iv = ivAbove(c.b[0], n); g += `<text x="${labX}" y="${ly}" font-size="12" font-weight="700" fill="${RED}">${iv}</text>`; } });
      (c.b || []).forEach(n => { const d = dnOf(n), y = BY(d); g += ledgers(x, d, "b") + head(x, y, ink); if (c.ivs) g += `<text x="${x + 15}" y="${y + 4}" font-size="11" fill="${RED}">bass</text>`; });
      if (c.fig) g += `<text x="${x}" y="176" text-anchor="middle" font-size="14" font-weight="700" fill="${ink}">${c.fig.map((f, k) => `<tspan x="${x}" dy="${k ? 14 : 0}">${f}</tspan>`).join("")}</text>`;
      if (c.sym) g += `<text x="${x}" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}">${c.sym}</text>`;
    });
    const h = 190 + (o.extraH || 0);
    return `<svg class="gs" viewBox="0 0 ${W} ${h}" role="${o.role || "img"}" aria-label="${o.label || ""}" style="width:100%;max-width:${Math.min(W * 1.25, 620)}px;display:block;margin:0 auto">${g}${o.extra || ""}</svg>`;
  }

  // chords in C major: root degree 0–6, triad or 7th, inversion → bass (octave 3) and three right-hand notes in close position (octave 4)
  const SYM3 = ["C", "Dm", "Em", "F", "G", "Am", "B°"], SYM7 = ["C△7", "Dm7", "Em7", "F△7", "G7", "Am7", "Bø7"];
  const FIGS = { "3,0": ["", ""], "3,1": ["6", ""], "3,2": ["6", "4"], "4,0": ["7", ""], "4,1": ["6", "5"], "4,2": ["4", "3"], "4,3": ["4", "2"] };
  const NEED = { "3,0": [5, 3], "3,1": [6, 3], "3,2": [6, 4], "4,0": [7, 5, 3], "4,1": [6, 5, 3], "4,2": [6, 4, 3], "4,3": [6, 4, 2] };
  const FULL = { "3,0": "5 and 3", "3,1": "6 and 3", "3,2": "6 and 4", "4,0": "7, 5 and 3", "4,1": "6, 5 and 3", "4,2": "6, 4 and 3", "4,3": "6, 4 and 2" };
  function makeChord(sz, inv) {
    const r = Math.floor(Math.random() * 7), tones = Array.from({ length: sz }, (_, i) => r + 2 * i), bassDn = 3 * 7 + tones[inv] % 7;   // bass in octave 3
    const lettersUp = tones.map(t => t % 7);
    // right hand: three notes in close position starting from the lowest chord tone at or above E4 (sevenths: the three non-bass tones; triads: all three)
    const pool = sz === 4 ? lettersUp.filter((_, i) => i !== inv) : lettersUp;
    let d = 30; const rh = []; while (rh.length < 3) { if (pool.includes(((d % 7) + 7) % 7) && !rh.some(x => x % 7 === d % 7)) rh.push(d); d++; }
    return { r, sz, inv, bass: nameOfDn(bassDn), rh: rh.map(nameOfDn), sym: (sz === 4 ? SYM7 : SYM3)[r], key: sz + "," + inv };
  }
  let FIGSZ = null;   // set by figsplit.js: 3 = triads only (Triads lesson), 4 = seventh chords only
  const randFig = () => { const sz = FIGSZ || (Math.random() < .5 ? 3 : 4), inv = Math.floor(Math.random() * sz); return makeChord(sz, inv); };
  const playC = (tools, notes) => tools.play({ chords: [notes.map(n => tools.H.midi(tools.H.parse(n)))], gap: 1.2, dur: .9 });

  // activity 1 (Figures): find the note that makes a given interval above the bass; activity 2: build the chord from bass + figure
  const FA = { mode: "find", c: null, ask: 0, rh: [], done: false };
  function faNew() { FA.c = randFig(); FA.done = false; FA.rh = []; const need = NEED[FA.c.key]; FA.ask = need[Math.floor(Math.random() * need.length)]; }
  function faDraw(root, tools) {
    const c = FA.c, H = tools.H, fig = FIGS[c.key].filter(Boolean), out = root.querySelector("#faOut"), box = root.querySelector("#faStaff");
    root.querySelectorAll("[data-fam]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.fam === FA.mode)));
    if (FA.mode === "find") {
      root.querySelector("#faAsk").innerHTML = `Bass ${c.bass[0]} with the figure <b>${fig.length ? fig.join("/") : "(none: 5/3)"}</b>. Click the note that makes the <b>${FA.ask === 8 ? "octave" : FA.ask}</b> above the bass.`;
      box.innerHTML = gsSVG([{ t: c.rh, b: [c.bass], fig: fig.length ? fig : ["5", "3"], click: !FA.done, ivs: FA.done, col: FA.done ? c.rh.map(n => ivAbove(c.bass, n) === FA.ask ? "#2f7d32" : null) : null, aria: n => `${n[0]}, ${n.slice(1)}` }], { label: `Bass ${c.bass}, right hand ${c.rh.join(" ")}` , role: FA.done ? "img" : "group" });
      root.querySelector("#faBtns").innerHTML = "";
    } else {
      root.querySelector("#faAsk").innerHTML = `Bass ${c.bass[0]} with the figure <b>${fig.length ? fig.join("/") : "(none: 5/3)"}</b>: add three notes on the upper staff (in any octave) so the chord has a ${FULL[c.key]} above the bass${c.sz === 3 ? ", doubling one of its notes" : ""}. Click the staff to add or remove a note, or use the letter buttons.`;
      box.innerHTML = gsSVG([{ t: FA.rh.map(nameOfDn), b: [c.bass], fig: fig.length ? fig : ["5", "3"], ivs: FA.done, zone: !FA.done, zoneH: 92 }], { label: `Bass ${c.bass}; notes entered: ${FA.rh.map(nameOfDn).join(", ") || "none"}`, role: "group" });
      root.querySelector("#faBtns").innerHTML = FA.done ? "" : `${[..."CDEFGAB"].map(L => `<button class="play" data-fal="${L}">+ ${L}</button>`).join("")}<button class="play" data-faclr>Clear</button><button class="play primary" data-fachk ${FA.rh.length === 3 ? "" : "disabled"}>Check</button>`;
    }
  }
  function faCheckBuild() { const c = FA.c, ivs = FA.rh.map(d => ivAbove(c.bass, nameOfDn(d))), need = NEED[c.key];
    const missing = need.filter(v => !ivs.includes(v)), extra = ivs.filter(v => !need.includes(v) && !(c.sz === 3 && v === 8));
    return { ok: !missing.length && !extra.length, ivs, missing, extra }; }
  function faWire(root, tools) {
    if (!FA.c) faNew();
    const out = root.querySelector("#faOut"), H = tools.H, say = t => { out.innerHTML = t; };
    root.querySelector("#faBox").addEventListener("click", e => {
      const m = e.target.closest("[data-fam]"); if (m) { FA.mode = m.dataset.fam; faNew(); say(""); faDraw(root, tools); return; }
      if (e.target.closest("[data-fanext]")) { faNew(); say(""); faDraw(root, tools); return; }
      if (FA.done) return;
      const n = e.target.closest("[data-gsn]"); if (n) { const j = +n.dataset.gsn.split(":")[1], note = FA.c.rh[j], iv = ivAbove(FA.c.bass, note);
        playC(tools, [FA.c.bass, note]);
        if (iv === FA.ask) { FA.done = true; say(`<b>Yes!</b> ${note[0]} is a ${iv} above ${FA.c.bass[0]} (count letters up from the bass: ${FA.c.bass[0]} = 1). The red numbers show every interval above the bass. <button class="play" data-fanext>Next chord →</button>`); }
        else say(`Not quite: ${note[0]} is a <b>${iv === 8 ? "octave (8)" : iv}</b> above ${FA.c.bass[0]}. Count letter names up from the bass, starting with 1.`);
        faDraw(root, tools); return; }
      const z = e.target.closest("[data-gsz]"); if (z) { const svg = z.ownerSVGElement, pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        const d = Math.round((70 - p.y) / 5) + 30; if (d < 26 || d > 43) return; const i = FA.rh.indexOf(d); if (i >= 0) FA.rh.splice(i, 1); else if (FA.rh.length < 3) { FA.rh.push(d); playC(tools, [FA.c.bass, nameOfDn(d)]); }
        say(""); faDraw(root, tools); return; }
      const L = e.target.closest("[data-fal]"); if (L && FA.rh.length < 3) { const li = LET.indexOf(L.dataset.fal); let d = 4 * 7 + li; while (FA.rh.includes(d)) d += 7; if (d > 43) return; FA.rh.push(d); playC(tools, [FA.c.bass, nameOfDn(d)]); say(""); faDraw(root, tools); return; }
      if (e.target.closest("[data-faclr]")) { FA.rh = []; say(""); faDraw(root, tools); return; }
      if (e.target.closest("[data-fachk]")) { const r = faCheckBuild(); playC(tools, [FA.c.bass, ...FA.rh.map(nameOfDn)]);
        if (r.ok) { FA.done = true; say(`<b>Yes!</b> That's ${FA.c.sym}${FA.c.inv ? "/" + FA.c.bass[0] : ""}: ${FULL[FA.c.key]} above the bass${FA.c.sz === 3 ? ", with one note doubled" : ""}. <button class="play" data-fanext>Next chord →</button>`); }
        else say(`Not yet: these notes make ${r.ivs.map(v => v === 8 ? "8 (octave)" : v).join(", ")} above the bass. ${r.missing.length ? `Still missing: ${r.missing.join(", ")}. ` : ""}${r.extra.length ? `Not in this chord: ${r.extra.join(", ")}.` : ""}`);
        faDraw(root, tools); }
    });
    root.querySelector("#faBox").addEventListener("keydown", e => { const n = e.target.closest && e.target.closest("[data-gsn]"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); n.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
    faDraw(root, tools);
  }
  const faHTML = () => `<div class="toy" id="faBox"><div class="toy-row" role="group" aria-label="Activity"><button class="play" data-fam="find" aria-pressed="true">Find the interval</button><button class="play" data-fam="build" aria-pressed="false">Build the chord</button></div>
    <p id="faAsk" style="margin:0"></p><div id="faStaff"></div><div class="toy-row" id="faBtns"></div><p class="lnote" id="faOut" aria-live="polite" style="margin:0"></p></div>`;

  // activity 3 (slash chords): complete the symbol with its bass note
  const SL = { c: null, done: false };
  function slNew() { SL.c = randFig(); SL.done = false; }
  function slDraw(root, tools) {
    const c = SL.c;
    root.querySelector("#slStaff").innerHTML = gsSVG([{ t: c.rh, b: [c.bass], sym: SL.done ? `${c.sym}${c.inv ? "/" + c.bass[0] : ""}` : `${c.sym}/?` }], { label: `Right hand ${c.rh.join(" ")}, bass ${c.bass}` });
    root.querySelector("#slBtns").innerHTML = SL.done ? `<button class="play" data-slnext>Next chord →</button>` : [..."CDEFGAB"].map(L => `<button class="play" data-sll="${L}">${L}</button>`).join("") + `<button class="play" data-sll="-">(no slash: root position)</button>`;
  }
  function slWire(root, tools) {
    if (!SL.c) slNew();
    const out = root.querySelector("#slOut");
    root.querySelector("#slBox").addEventListener("click", e => {
      if (e.target.closest("[data-slnext]")) { slNew(); out.innerHTML = ""; slDraw(root, tools); return; }
      const b = e.target.closest("[data-sll]"); if (!b || SL.done) return; const c = SL.c, right = c.inv ? c.bass[0] : "-", ans = b.dataset.sll;
      playC(tools, [c.bass, ...c.rh]);
      if (ans === right) { SL.done = true; out.innerHTML = `<b>Yes!</b> ${c.inv ? `${c.bass[0]} is the lowest note, so the symbol is ${c.sym}/${c.bass[0]}.` : `The root, ${c.sym[0]}, is already the lowest note, so no slash is needed: just ${c.sym}.`}`; }
      else if (!c.inv && ans === c.bass[0]) out.innerHTML = `Not quite. ${ans} <i>is</i> the lowest note, but it's also the chord's root, so no slash is needed. The symbol is just ${c.sym}: choose “no slash”.`;
      else out.innerHTML = `Not quite. Look only at the <b>lowest</b> note (bass staff)${ans === "-" ? ": it isn't the root, so this chord needs a slash" : `: it isn't ${ans}`}.`;
      slDraw(root, tools);
    });
    slDraw(root, tools);
  }
  const slHTML = () => `<div class="toy" id="slBox"><p style="margin:0">Complete the chord symbol: which letter goes after the slash?</p><div id="slStaff"></div><div class="toy-row" id="slBtns"></div><p class="lnote" id="slOut" aria-live="polite" style="margin:0"></p></div>`;

  // ===== Chord keyboards (Triads, Seventh chords): click any key, hear the chord built on it; pick the quality; keys colored by chord member =====
  const TPC = ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
  // black-key roots spelled the way each quality is usually written (C♯m rather than D♭m, A♯° rather than B♭°)
  const SMIN = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "G♯", "A", "B♭", "B"], SDIM = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  const KB = {
    trk: { q: "maj", root: null, label: "Triad quality", key: [["r", "root"], ["3", "3rd (or 2nd, 4th)"], ["5", "5th"]],
      Q: { maj: ["Major", "", [[2, 4, "3"], [4, 7, "5"]]], min: ["Minor", "m", [[2, 3, "3"], [4, 7, "5"]], SMIN], dim: ["Diminished", "°", [[2, 3, "3"], [4, 6, "5"]], SDIM],
        aug: ["Augmented", "+", [[2, 4, "3"], [4, 8, "5"]]], sus2: ["Sus2", "sus2", [[1, 2, "2"], [4, 7, "5"]]], sus4: ["Sus4", "sus4", [[3, 5, "4"], [4, 7, "5"]]] } },
    svk: { q: "dom7", root: null, label: "Seventh chord quality", key: [["r", "root"], ["3", "3rd"], ["5", "5th"], ["7", "7th"]],
      Q: { maj7: ["Major 7th", "△7", [[2, 4, "3"], [4, 7, "5"], [6, 11, "7"]]], dom7: ["Dominant 7th", "7", [[2, 4, "3"], [4, 7, "5"], [6, 10, "7"]]],
        min7: ["Minor 7th", "m7", [[2, 3, "3"], [4, 7, "5"], [6, 10, "7"]], SMIN], hd7: ["Half-diminished 7th", "ø7", [[2, 3, "3"], [4, 6, "5"], [6, 10, "7"]], SDIM],
        dim7: ["Diminished 7th", "°7", [[2, 3, "3"], [4, 6, "5"], [6, 9, "7"]], SDIM] } } };
  const TBL = [1, 3, 6, 8, 10], TLO = 48, THI = 83;   // C3 to B5
  const kbHTML = id => { const T = KB[id], whites = []; for (let m = TLO; m <= THI; m++) if (!TBL.includes(m % 12)) whites.push(m);
    const w = 100 / whites.length, lab = m => `${TPC[m % 12]}${Math.floor(m / 12) - 1}`; let h = "";
    whites.forEach((m, i) => { h += `<button type="button" class="ik w" data-ck="${m}" style="left:${i * w}%;width:${w}%" aria-label="${lab(m)}"><b></b>${m % 12 === 0 ? `<span>C${Math.floor(m / 12) - 1}</span>` : ""}</button>`; });
    for (let m = TLO; m <= THI; m++) if (TBL.includes(m % 12)) { const i = whites.indexOf(m - 1); h += `<button type="button" class="ik b" data-ck="${m}" style="left:calc(${(i + 1) * w - w * .3}% - max(0px, (24px - ${w * .6}%) / 2));width:max(${w * .6}%, 24px)" aria-label="${lab(m)}"><b></b></button>`; }
    return `<div class="toy ckb" id="${id}"><div class="toy-row" role="group" aria-label="${T.label}">${Object.entries(T.Q).map(([k, v]) => `<button type="button" class="play" data-cq="${k}" aria-pressed="${k === T.q}">${v[0]}</button>`).join("")}</div>
      <p class="small" style="margin:6px 0 0">Click any key. It becomes the root, and the chord above it plays.</p>
      <div class="ikbwrap"><div class="ikb ckbd" role="group" aria-label="Keyboard: click a key to play the chord built on it">${h}</div></div>
      <div class="ck-key" aria-hidden="true">${T.key.map(([c, l]) => `<span class="ik-${c}">${l}</span>`).join("")}</div>
      <p class="ck-say" aria-live="polite" style="margin:6px 0 0"></p></div>`; };
  function kbWire(root, H, tools, id) {
    const box = root.querySelector("#" + id), T = KB[id]; if (!box) return;
    const show = play => { const say = box.querySelector(".ck-say");
      box.querySelectorAll("[data-ck]").forEach(k => { k.classList.remove("ik-r", "ik-3", "ik-5", "ik-7"); k.querySelector("b").textContent = ""; });
      if (T.root == null) { say.textContent = "Pick a key to hear its chord."; return; }
      const q = T.Q[T.q], m = T.root, r = H.parse((q[3] || TPC)[m % 12] + (Math.floor(m / 12) - 1));
      const tones = [[r, "R", "r"]].concat(q[2].map(([st, se, l]) => [H.up(r, st, se), l, st === 6 ? "7" : st === 4 ? "5" : "3"]));
      tones.forEach(([n, l, c]) => { const k = box.querySelector(`[data-ck="${H.midi(n)}"]`); if (k) { k.classList.add("ik-" + c); k.querySelector("b").textContent = l; } });
      const name = H.nm(r);
      say.innerHTML = `<b>${name}${q[1]}</b> (${name} ${q[0].toLowerCase()}): ${tones.map(([n]) => H.nm(n)).join("–")}`;
      if (play) tools.play({ chords: [tones.map(([n]) => H.midi(n))], gap: 1.4, dur: 1.2 }); };
    box.addEventListener("click", e => {
      const k = e.target.closest("[data-ck]"), q = e.target.closest("[data-cq]");
      if (q) { T.q = q.dataset.cq; box.querySelectorAll("[data-cq]").forEach(b => b.setAttribute("aria-pressed", String(b === q))); show(T.root != null); }
      if (k) { T.root = +k.dataset.ck; show(true); } });
    show(false);
  }
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Triads", kick: "Stacking 3rds", render: (H, k, U) => `${BIG("chord", `A <b>triad</b> is three notes stacked in 3rds: the <b>root</b>, the <b>3rd</b> (a 3rd above the root) and the <b>5th</b> (a 5th above the root).`)}<p>On the staff, a root-position triad looks like a snowman: line–line–line or space–space–space.</p>
      ${tfig(H, U, [[["C4", "E4", "G4"], "C"], [["C4", "E♭4", "G4"], "Cm"], [["C4", "E♭4", "G♭4"], "C°"], [["C4", "E4", "G♯4"], "C+"]], "Four triad qualities on C: major, minor, diminished, augmented.")}
      <h3>Try it: triads on the keyboard</h3>
      ${kbHTML("trk")}
      ${tbl("The four triad qualities", ["Quality", "3rd above the root", "5th above the root", "Built from", "Symbol on C"], [["major", "major 3rd", "perfect 5th", "M3 + m3", C("C")], ["minor", "minor 3rd", "perfect 5th", "m3 + M3", `${C("Cm")}, ${C("C–")}`], ["diminished", "minor 3rd", "diminished 5th", "m3 + m3", `${C("C°")}, ${C("Cdim")}`], ["augmented", "major 3rd", "augmented 5th", "M3 + M3", `${C("C+")}, ${C("Caug")}`]])}`
      + H.check("Which triad is built from two minor 3rds?", "diminished", ["major", "minor", "augmented"], "m3 + m3 = diminished (C–E♭–G♭)."), after: (root, H, k, tools) => kbWire(root, H, tools, "trk") },
    { title: "Seventh chords", kick: "Adding a 7th", render: (H, k, U) => `${BIG("chord", `A <b>seventh chord</b> adds another 3rd on top of a triad: the <b>7th</b>.`)}<p>Five kinds are common, named by the triad and the 7th:</p>
      ${tfig(H, U, [[["C4", "E4", "G4", "B4"], "C△7"], [["C4", "E4", "G4", "B♭4"], "C7"], [["C4", "E♭4", "G4", "B♭4"], "Cm7"], [["C4", "E♭4", "G♭4", "B♭4"], "Cø7"], [["C4", "E♭4", "G♭4", "B𝄫4"], "C°7"]], "Five seventh chords on C.")}
      <h3>Try it: seventh chords on the keyboard</h3>
      ${kbHTML("svk")}
      ${tbl("Common seventh chords", ["Name", "Triad + 7th", "On C", "Symbol"], [["major seventh (MM7)", "major triad + major 7th", "C–E–G–B", `${C("C△7")}, ${C("Cmaj7")}`], ["dominant seventh (Mm7)", "major triad + minor 7th", "C–E–G–B♭", C("C7")], ["minor seventh (mm7)", "minor triad + minor 7th", "C–E♭–G–B♭", `${C("Cm7")}, ${C("C–7")}`], ["half-diminished seventh", "diminished triad + minor 7th", "C–E♭–G♭–B♭", `${C("Cø7")}, ${C("Cm7(♭5)")}`], ["fully diminished seventh", "diminished triad + diminished 7th", "C–E♭–G♭–B𝄫", `${C("C°7")}, ${C("Cdim7")}`]])}
      <p>In any major key, the seventh chord built on the 5th degree is always a dominant seventh, and the one on the 7th degree is half-diminished; in minor, the seventh chord on the raised 7th degree (the leading tone) is fully diminished.</p>`
      + H.check("A major triad with a minor 7th is a…", "dominant seventh", ["major seventh", "minor seventh", "half-diminished seventh"], "Mm7: the seventh chord on the 5th degree of a major key."), after: (root, H, k, tools) => kbWire(root, H, tools, "svk") },
    { title: "Inversions", kick: "Which note is in the bass?", render: (H, k, U) => `${BIG("chord", `A chord is named by its root wherever its notes are placed.`)}<p>Its <b>inversion</b> depends only on which chord member is in the <b>bass</b> (the lowest note):</p>
      ${gfig(H, U, [{ t: ["E4", "G4", "C5"], b: ["C3"] }, { t: ["E4", "G4", "C5"], b: ["E3"] }, { t: ["E4", "G4", "C5"], b: ["G3"] }], "C major in root position, first inversion and second inversion. The right hand stays the same; only the bass note changes, and that alone sets the inversion.")}
      ${tbl("Inversions", ["Bass note", "Triad", "Seventh chord"], [["root", "root position", "root position"], ["3rd", "first inversion", "first inversion"], ["5th", "second inversion", "second inversion"], ["7th", "—", "third inversion"]])}
      <p>The upper notes don't affect the inversion: C in the bass with E–G–C, G–C–E or E–C–G above is always root position. To find the root of an inverted chord, rearrange the notes into stacked 3rds; the bottom of the stack is the root.</p>`
      + H.check("E in the bass, with G and C above it. What is the chord and its position?", "C major, first inversion", ["E minor, root position", "C major, root position", "C major, second inversion"], "Stacked in 3rds it's C–E–G; the 3rd (E) is in the bass.") },
    { title: "Chord symbols and slash chords", kick: "Lead-sheet style", render: (H, k, U) => `${BIG("chord", `Lead sheets name chords with <b>chord symbols</b>: the root's letter, then the quality.`)}<p>Inversions are shown with a <b>slash</b>: the letter after the slash is the bass note.</p>
      ${tbl("Figures and symbols side by side (C major)", ["Chord and position", "Figure over the bass", "Chord symbol", "Bass note"], [["C, root position", "(none)", C("C"), "C"], ["C, 1st inversion", F(6), C("C/E"), "E"], ["C, 2nd inversion", F(6, 4), C("C/G"), "G"], ["G7, root position", F(7), C("G7"), "G"], ["G7, 1st inversion", F(6, 5), C("G7/B"), "B"], ["G7, 2nd inversion", F(4, 3), C("G7/D"), "D"], ["G7, 3rd inversion", F(4, 2), C("G7/F"), "F"], ["Dm7, 1st inversion", F(6, 5), C("Dm7/F"), "F"]])}
      <p>A slash chord can also put a note that isn't in the chord in the bass, like ${C("D/C")} (a D major triad over a C bass) or a pedal point under changing chords. Figured bass, in the next step, describes intervals above the bass instead; chord symbols just say what to play. The <a href="extended-and-altered-chords-lesson.html">Extended and Altered Chords</a> lesson covers 9ths, 11ths, 13ths and alterations.</p>`
      + `<h3>Try it</h3>${slHTML()}`
      + H.check("What does G7/B mean?", "a G dominant 7th chord with B in the bass (first inversion)", ["a G7 chord followed by B", "G7 with an added B", "a B chord over G"], "The letter after the slash is the bass note."),
      after: (root, H, k, tools) => slWire(root, Object.assign({ H }, tools)) },
    { title: "Figures", kick: "Intervals above the bass", render: (H, k, U) => `${BIG("stairs", `<b>Figures</b> (from <b>figured bass</b>) are small numbers showing the <b>intervals above the bass note</b>.`)}<p>Baroque keyboard and lute players read a bass line with figures and improvised the chords from them; today figures are also attached to chord labels to show inversions.</p>
      <p>To read them, count letter names up from the bass, calling the bass 1. Octaves don't matter: a 10th counts as a 3rd, a 13th as a 6th, and a note an octave (or two) above the bass is an 8.</p>
      ${gsSVG([{ t: ["D4", "F4", "B4"], b: ["G2"], ivs: true, fig: ["7"], sym: "G7" }, { t: ["D4", "F4", "G4"], b: ["B2"], ivs: true, fig: ["6", "5"], sym: "G7/B" }, { t: ["B3", "F4", "G4"], b: ["D3"], ivs: true, fig: ["4", "3"], sym: "G7/D" }, { t: ["B3", "D4", "G4"], b: ["F3"], ivs: true, fig: ["4", "2"], sym: "G7/F" }], { label: "G7 in four positions; each right-hand note is labeled with its interval above the bass, and the figures are written under the bass" })}
      <p class="lcap" style="text-align:center">G7 in all four positions. Red numbers: each upper note's interval above the bass. Under the bass: the figures, the essential intervals only.</p>
      ${tbl("Figures and their abbreviations", ["Position", "Full figures", "Written as", "Example in C"], [["triad, root position", F(5, 3), "(nothing)", C("C")], ["triad, 1st inversion", F(6, 3), F(6), `${C("C/E")}: E with ${F(6)}`], ["triad, 2nd inversion", F(6, 4), F(6, 4), `${C("C/G")}: G with ${F(6, 4)}`], ["7th chord, root position", F(7, 5, 3), F(7), `${C("G7")}: G with ${F(7)}`], ["7th chord, 1st inversion", F(6, 5, 3), F(6, 5), `${C("G7/B")}: B with ${F(6, 5)}`], ["7th chord, 2nd inversion", F(6, 4, 3), F(4, 3), `${C("G7/D")}: D with ${F(4, 3)}`], ["7th chord, 3rd inversion", F(6, 4, 2), `${F(4, 2)} (or ${F(2)})`, `${C("G7/F")}: F with ${F(4, 2)}`]])}
      <p><b>Memory aid</b>: for seventh chords the figures count down from 7: 7, 6-5, 4-3, 4-2. For triads: nothing, 6, 6-4.</p>
      <h3>Try it</h3>${faHTML()}`
      + H.check("Which figure shows a seventh chord in third inversion (7th in the bass)?", "4/2", ["6/5", "4/3", "6/4"], "The 7th is in the bass, so the root is a 2nd above it: four-two.") ,
      after: (root, H, k, tools) => faWire(root, Object.assign({ H }, tools)) },
    { title: "Accidentals in figures", kick: "Reading a figured bass", render: (H, k, U) => `<p>In a figured bass, accidentals change notes above the bass:</p>
      <ul><li>An accidental <b>alone</b> (♯, ♭ or ♮) applies to the <b>3rd above the bass</b>. In A minor, a ♯ under E means E–G♯–B: the major dominant with the raised leading tone.</li>
      <li>An accidental <b>next to a number</b> applies to that interval: ♯6 raises the 6th above the bass; ♭7 lowers the 7th.</li>
      <li>A <b>slash</b> through a number (or a + beside it) means that interval is raised a half step.</li>
      <li>Everything else follows the key signature.</li></ul>
      ${gfig(H, U, [{ t: ["C4", "E4", "A4"], b: ["A2"] }, { t: ["B3", "E4", "G♯4"], b: ["E3"], lab: "♯" }, { t: ["C4", "E4", "A4"], b: ["A2"] }], "A minor: the ♯ under E raises the 3rd above the bass (G → G♯).")}
      <p>Figured-bass players also used figures to show suspensions and passing tones (4–3, 7–6, 9–8), so a figured bass is a compact record of the whole texture.</p>`
      + H.check("In a figured bass, a ♯ alone under a bass note means…", "raise the 3rd above the bass", ["raise the bass note", "raise the 6th", "play a major 7th"], "A lone accidental applies to the 3rd.") },
    { title: "How a lead sheet works", kick: "Melody, words and chord symbols", render: (H, k, U) => `${BIG("map", `A <b>lead sheet</b> is the usual written form of a song in jazz, pop and musical theater.`)}<p>It gives only three things: the <b>melody</b> on one staff, the <b>lyrics</b> under it, and <b>chord symbols</b> above it. Everything else (the bass line, the voicings, the rhythm of the accompaniment) is left to the players, who make it up from the symbols.</p>
      <figure class="lfig lsfig"><img src="assets/img/Gershwin%20-%20Love%20Is%20Here%20to%20Stay.png" alt="Lead sheet of the first eight bars of (Our) Love Is Here to Stay by George and Ira Gershwin, in F major, 4/4. A pickup bar with C13 under the words It's very; then a boxed A1 and the chords G9, Gm7 C7, F B-flat, Am7 D7, G9, Gm7 C7, E-flat7(flat 5), Bm7(flat 5) E7, above the melody and lyrics." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">
      <figcaption><p class="small lcite"><i>(Our) Love Is Here to Stay</i> (1938), music by George Gershwin, lyrics by Ira Gershwin: the opening bars as a lead sheet.</p><p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <p>For a full walkthrough, with a song to hear and click through region by region, see <a href="lead-sheets-lesson.html"><b>Understanding Lead Sheets</b></a>.</p>
      <h3>Reading it</h3>
      <ul><li><b>Where a chord starts:</b> each symbol sits above the beat where its chord begins, and it lasts until the next symbol. ${C("G9")} fills a whole bar; in the bar with ${C("F")} and ${C("B♭")}, each gets two beats.</li>
      <li><b>The pickup:</b> the song starts with a three-beat pickup (“It's ver-y”) over ${C("C13")}, which leads into the first full bar.</li>
      <li><b>Form markers:</b> the boxed <b>A1</b> is a rehearsal mark: the first A section starts here. Section letters help players find their place and describe the song's form.</li>
      <li><b>The symbols themselves</b> combine everything in this lesson: a root letter, a quality, then any 7th, extensions or alterations: ${C("Gm7")} (minor 7th), ${C("C7")} (dominant 7th), ${C("G9")} (dominant 7th plus a 9th), ${C("C13")} (dominant with a 13th), ${C("Bm7(♭5)")} (half-diminished, also written Bø7) and ${C("E♭7(♭5)")} (a dominant 7th with a lowered 5th). Extensions and alterations are covered in <a href="extended-and-altered-chords-lesson.html">Chord Extensions</a>.</li>
      <li><b>Melody against chord:</b> the melody note often isn't the chord's root. Over ${C("G9")} the melody holds A, the chord's 9th; that color is exactly what the symbol names.</li>
      <li><b>No figures, no inversions unless asked for:</b> the bass player plays the roots (or a line built on them) unless a slash chord asks for another bass note.</li></ul>
      <p>Pianists and guitarists <b>voice</b> each symbol however they like: the order of the notes, which octave, and which tones to leave out (usually the 5th first) are up to them.</p>`
      + H.check("On a lead sheet, how long does a chord last?", "until the next chord symbol", ["one beat", "one bar, always", "until the melody changes"], "A symbol holds until a new one replaces it; two symbols in a 4/4 bar usually split it two beats each.")
      + H.check("Which of these is NOT written on a lead sheet?", "the bass line and the chord voicings", ["the melody", "the lyrics", "the chord symbols"], "The players make up the accompaniment from the symbols.") },
    { title: "Suspended chords (sus4)", kick: "A 4th instead of a 3rd", render: (H, k, U) => `${BIG("chord", `A <b>sus4</b> chord replaces the 3rd with a <b>perfect 4th</b> above the root: root, 4th, 5th.`)}<p>${C("Csus4")} is C–F–G; ${C("Gsus4")} is G–C–D. With no 3rd it is neither major nor minor, so it sounds open and unsettled, as if it wants to move.</p>
      ${tfig(H, U, [[["C4", "E4", "G4"], "C"], [["C4", "F4", "G4"], "Csus4"], [["C4", "E4", "G4"], "C"]], "C, Csus4, C: the 3rd (E) moves up to the 4th (F) and back down. Only one note changes.")}
      <p>The name comes from the <b>suspension</b>. In classical music a 4th above the bass is held over from the previous chord and then resolves down by step to the 3rd: the <b>4–3 suspension</b>. Figured bass writes it as 4 then 3 under the bass note, often on the chord built on the 5th degree. That chord (the dominant) is the most common place for it, right before a cadence:</p>
      ${gfig(H, U, [{ t: ["F4", "A4", "C5"], b: ["F2"] }, { t: ["D4", "G4", "C5"], b: ["G2"], lab: "4" }, { t: ["D4", "G4", "B4"], b: ["G2"], lab: "3" }, { t: ["E4", "G4", "C5"], b: ["C3"] }], "A 4–3 suspension: over the bass G, the top voice holds C (a 4th above G) over from the F chord, then falls to B (the 3rd) before the cadence.")}
      <p>In pop, rock and jazz, sus4 chords often <b>don't resolve</b>: the chord is used for its own open color. Add the 7th for a <b>7sus4</b>: ${C("G7sus4")} is G–C–D–F, which jazz players use as a softer dominant. The slash chord ${C("F/G")} (an F triad over a G bass) is a close relative, with a 9th added.</p>
      ${tbl("Suspended chord symbols", ["Symbol", "Notes in C", "Built from the root"], [[C("Csus4") + " (or Csus)", "C–F–G", "root, perfect 4th, perfect 5th"], [C("C7sus4"), "C–F–G–B♭", "root, 4th, 5th, minor 7th"], [C("Csus2"), "C–D–G", "root, major 2nd, perfect 5th"]])}
      <p>Watch for the overlap: ${C("Csus4")} (C–F–G) has the same notes as ${C("Fsus2")} (F–G–C). Neither stacks in 3rds, so context (the bass note, and where the chord goes next) shows which name fits. A plain "sus" means sus4.</p>`
      + H.check("What notes are in Dsus4?", "D–G–A", ["D–F♯–A", "D–F–A", "D–E–A"], "Root D, a perfect 4th above (G), and a perfect 5th above (A). The 3rd (F♯) is replaced by the 4th.")
      + H.check("In a classical 4–3 suspension, the 4th…", "is held over from the previous chord, then resolves down by step to the 3rd", ["resolves up to the 5th", "is never prepared", "stays until the next phrase"], "Prepare, suspend, resolve down by step: 4 to 3.") },
    { title: "Identifying chords fast", kick: "A routine", render: (H, k, U) => `<ol><li><b>Stack the notes in 3rds</b> (ignore octaves and doublings). If they don't stack, look for a suspended or added tone (a sus4 has a 4th where the 3rd should be).</li>
      <li>The bottom of the stack is the <b>root</b>. Shortcut: in an inverted triad, the root is the upper note of the 4th.</li>
      <li>Measure the 3rd, 5th (and 7th) above the root to find the <b>quality</b>.</li>
      <li>Look at the <b>bass</b> to find the <b>inversion</b> and its figure (and the slash in the chord symbol).</li></ol>
      ${gfig(H, U, [{ t: ["D4", "F4", "A4"], b: ["B2"], lab: "?" }], "Try it: B in the bass, D–F–A above.")}
      <p>Answer: stacked, the notes are B–D–F–A, a half-diminished seventh chord on B (${C("Bø7")}); B is in the bass, so it's root position (figure ${F(7)}).</p>`
      + H.check("F in the bass, with A, C and D above. What is it?", "D minor 7th, first inversion (Dm7/F)", ["F major 6th, root position", "D minor triad, root position", "A minor 7th, third inversion"], "Stacked: D–F–A–C, so Dm7 with its 3rd (F) in the bass: six-five. (Some lead sheets would call it F6.)") },
    { title: "How first-inversion chords are used", kick: "Smoothing the bass line", render: (H, k, U) => { const kk = k && k.vf ? k : H.key("C", "major"), sf = (t, c) => H.satbFig(U, kk, t, c);
      return `${BIG("stairs", `A <b>first-inversion</b> chord (${F(6)}) puts the 3rd in the bass. Its main job is to make the <b>bass move by step</b> between chords, so the bass becomes a melody of its own.`)}
      <p>Root-position bass lines leap by 4ths and 5ths. Swap in a first-inversion chord and the bass can walk instead. Two everyday uses:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Stepwise motion between chords</b><p>I – V${F(6)} – IV${F(6)} – V: the bass walks down 1̂–7̂–6̂–5̂. In root position the same chords would leap.</p></div></li>
      <li><span class="pp-cic">${icon("chord")}</span><div><b>Shifting from root position to inversion</b><p>I – I${F(6)} or IV – IV${F(6)}: the harmony stays, the bass moves up a 3rd. It keeps a long chord moving and leads the bass toward the next chord.</p></div></li></ul>
      <div class="lfigs">${sf(["1", "56", "46", "5"], "I – V⁶ – IV⁶ – V: the bass descends by step.")}${sf(["1", "16", "4", "46", "5"], "I – I⁶ – IV – IV⁶ – V: each chord shifts from root position to first inversion.")}</div>
      <p>Because the 3rd is in the bass, a first-inversion chord sounds a little lighter and less final than root position, so it rarely ends a phrase.</p>`
      + H.check("Why use V⁶ between I and IV⁶?", "the bass can move by step (1̂–7̂–6̂)", ["V⁶ is more stable than V", "it adds a 7th to the chord", "it ends the phrase more strongly"], "With the 3rd (7̂) in the bass, the bass line walks down by step instead of leaping."); } },
    { title: "How second-inversion chords are used", kick: "Three standard patterns", render: (H, k, U) => { const kk = k && k.vf ? k : H.key("C", "major"), sf = (t, c) => H.satbFig(U, kk, t, c);
      return `${BIG("stairs", `A <b>second-inversion</b> chord (${F(6, 4)}) puts the 5th in the bass. The 4th above the bass makes it unstable, so it appears only in three standard patterns, and <b>never two in a row</b>.`)}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("flag")}</span><div><b>Cadential ${F(6, 4)}</b><p>I${F(6, 4)} on a strong beat, right before V: the upper voices (6 and 4 over the bass 5̂) step down to 5 and 3. It works like a decoration of V, not a real tonic.</p></div></li>
      <li><span class="pp-cic">${icon("stairs")}</span><div><b>Passing ${F(6, 4)}</b><p>On a weak beat between two positions of one chord, with the bass passing by step: IV – I${F(6, 4)} – IV${F(6)} or I – V${F(6, 4)} – I${F(6)}.</p></div></li>
      <li><span class="pp-cic">${icon("hourglass")}</span><div><b>Pedal (neighbor) ${F(6, 4)}</b><p>Over a held or repeated bass: I – IV${F(6, 4)} – I. The upper voices step up and back down while the bass stays put.</p></div></li></ul>
      <div class="lfigs">${sf(["4", "164", "5", "1"], "Cadential ⁶₄: IV – I⁶₄ – V – I.")}${sf(["1", "564", "16"], "Passing ⁶₄: I – V⁶₄ – I⁶, the bass steps up 1̂–2̂–3̂.")}${sf(["1", "464", "1"], "Pedal ⁶₄: I – IV⁶₄ – I over a repeated bass.")}</div>
      <p>In each pattern the bass of the ${F(6, 4)} is approached and left smoothly (by step, or by staying put), and the bass note is doubled.</p>`
      + H.check("In which pattern does a ⁶₄ chord fall on a strong beat right before V?", "the cadential ⁶₄", ["the passing ⁶₄", "the pedal ⁶₄", "the arpeggiated ⁶₄"], "The cadential ⁶₄ (I⁶₄ – V) delays the dominant; its 6th and 4th resolve down to the 5th and 3rd of V."); } },
    { title: "How third-inversion chords are used", kick: "The 7th in the bass", render: (H, k, U) => { const kk = k && k.vf ? k : H.key("C", "major"), sf = (t, c, o) => H.satbFig(U, kk, t, c, o);
      return `${BIG("stairs", `A <b>third-inversion</b> seventh chord (${F(4, 2)}) puts the 7th in the bass. The 7th wants to fall by step, so the bass usually <b>passes downward</b> into a first-inversion chord.`)}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>V – V${F(4, 2)} – I${F(6)}</b><p>The bass moves 5̂–4̂–3̂: V adds its 7th in the bass, which then resolves down to the 3rd of I. That's why V${F(4, 2)} is almost always followed by I${F(6)}.</p></div></li>
      <li><span class="pp-cic">${icon("chord")}</span><div><b>I – I${F(4, 2)} – vi</b><p>The bass walks down 1̂–7̂–6̂: the tonic adds its 7th in the bass and moves on to vi. Pop songs use the same descending line (${C("C")} – ${C("C△7/B")} – ${C("Am")}).</p></div></li></ul>
      <div class="lfigs">${sf(["5", "542", "16"], "V – V⁴₂ – I⁶: the bass passes down 5̂–4̂–3̂.", { bassStep: true })}${sf(["1", "142", "6"], "I – I⁴₂ – vi: the bass passes down 1̂–7̂–6̂.", { bassStep: true, firstB: 60 })}</div>
      <p>In both, the chord before the ${F(4, 2)} often has the same root, so the 7th arrives as a passing tone in the bass, and the chord after it is a step lower.</p>`
      + H.check("After V⁴₂, the bass (the 7th) usually…", "moves down by step to the 3rd of I (I⁶)", ["leaps up to the root of I", "stays on the same note", "moves up by step to 5̂"], "The 7th of V is 4̂; it falls to 3̂, so I appears in first inversion."); } },
    { title: "Practice", kick: "On to the drills", render: () => `<p>The <a href="chord-figures-and-symbols.html"><b>Chord Figures and Symbols</b></a> drills give chords to spell, name and figure, in solo practice or as a class game.</p>` },
  ] };
  return { key: "silverapps-figlesson-v1", lesson, make: () => null, reference: () => "", modes: [], topics: [], _h: { tfig, gfig, tbl, C, F, gsSVG, faHTML, faWire, slHTML, slWire, setSize: n => { FIGSZ = n; } } };   // _h: helpers for figsplit.js (the Triads and Seventh Chords lessons)
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "A triad with a major 3rd above its root and a 5th a half step larger than perfect (C–E–G♯) is…", "a": "augmented", "w": ["major", "diminished", "minor"], "hint": "Look at the table of four triad qualities.", "why": "Major 3rd + augmented 5th (M3 + M3) is augmented: C–E–G♯."}, {"s": 1, "q": "Name this triad's quality.", "fig": {"type": "score", "clefs": ["treble"], "time": null, "vf": "C", "sig": {}, "bpm": 60, "final": false, "minBar": 90, "bars": [{"t": [[{"k": ["D4", "F4", "A4"], "d": "w"}]]}]}, "a": "minor", "w": ["major", "diminished", "augmented"], "hint": "D up to F is a minor 3rd. D up to A is a perfect 5th.", "why": "Minor 3rd + perfect 5th: D minor."}, {"s": 2, "q": "C–E♭–G♭–B♭ is a…", "a": "half-diminished seventh", "w": ["fully diminished seventh", "minor seventh", "dominant seventh"], "hint": "The triad is diminished. What kind of 7th sits on top?", "why": "Diminished triad + minor 7th = half-diminished (Cø7). With B𝄫 it would be fully diminished."}, {"s": 2, "q": "In any major key, what kind of seventh chord is built on the 5th degree?", "a": "dominant seventh", "w": ["major seventh", "minor seventh", "half-diminished seventh"], "hint": "Its name gives it away.", "why": "V⁷ in major is always a dominant seventh (major triad + minor 7th)."}, {"s": 3, "q": "G in the bass, with C and E above. What is the chord and its position?", "a": "C major, second inversion", "w": ["C major, root position", "G major, root position", "E minor, first inversion"], "hint": "Stack the notes in 3rds to find the root, then look at the bass.", "why": "Stacked: C–E–G, so the root is C. The 5th (G) is in the bass: second inversion."}, {"s": 5, "q": "What figure shows a seventh chord in first inversion?", "a": "6/5", "w": ["7", "4/3", "4/2"], "hint": "For seventh chords the figures count down: 7, 6-5, 4-3, 4-2.", "why": "Root position 7, first inversion 6/5, second 4/3, third 4/2."}, {"s": 5, "q": "A triad in first inversion is figured…", "a": "6", "w": ["6/4", "7", "nothing"], "hint": "Triads: nothing, 6, 6-4.", "why": "Root position: no figure. First inversion: 6. Second inversion: 6/4."}, {"s": 6, "q": "In a figured bass, what does ♯6 under a bass note mean?", "a": "raise the note a 6th above it by a half step", "w": ["raise the 3rd above it", "raise the lowest note", "play a 6th chord in a sharp key"], "hint": "An accidental next to a number applies to that interval.", "why": "♯6 raises the 6th above the bass. An accidental alone applies to the 3rd."}, {"s": 4, "q": "What does C/E mean?", "a": "a C chord with E in the bass", "w": ["a C chord followed by an E chord", "C and E played alone", "an E chord with C in the bass"], "hint": "The letter after the slash is the bass note.", "why": "C/E is C major in first inversion."}, {"s": 7, "q": "On a lead sheet, how long does a chord symbol last?", "a": "until another one appears", "w": ["one beat", "one bar, always", "until the end of the line"], "hint": "Each symbol sits above the beat where its chord begins.", "why": "A chord lasts until the next symbol, however many beats that is."}, {"s": 8, "q": "What notes make up Gsus4?", "a": "G–C–D", "w": ["G–B–D", "G–A–D", "G–B♭–D"], "hint": "A sus4 puts a perfect 4th where the 3rd would be.", "why": "Root, perfect 4th, perfect 5th: G–C–D."}, {"s": 9, "q": "In an inverted triad, a quick way to find the root is…", "a": "the upper note of the 4th", "w": ["the lowest note", "the highest note", "the lower note of the 3rd"], "hint": "It's the shortcut in the identifying routine.", "why": "An inverted triad contains a 4th, and its upper note is the root (in E–G–C, G–C is the 4th; C is the root)."}, {"s": 1, "q": "Which triad is built from two minor 3rds?", "a": "diminished", "w": ["minor", "augmented", "major"], "hint": "Minor 3rd + minor 3rd makes a smaller 5th.", "why": "m3 + m3 gives a diminished 5th: a diminished triad."}, {"s": 1, "q": "On the staff, a root-position triad looks like…", "a": "a snowman: line–line–line or space–space–space", "w": ["alternating lines and spaces", "three notes on the same line", "a ladder of seconds"], "hint": "Stacked 3rds skip one line or space each time.", "why": "Stacked 3rds put all three notes on lines or all on spaces."}, {"s": 2, "q": "C–E–G–B♭ is a…", "a": "dominant seventh", "w": ["major seventh", "minor seventh", "half-diminished seventh"], "hint": "Major triad, minor 7th.", "why": "A major triad with a minor 7th is a dominant (Mm) seventh."}, {"s": 2, "q": "In a minor key, the seventh chord on the raised 7th degree (the leading tone) is…", "a": "fully diminished", "w": ["half-diminished", "dominant", "minor seventh"], "hint": "Diminished triad + diminished 7th.", "why": "In minor, vii°⁷ on the leading tone is fully diminished."}, {"s": 3, "q": "What decides a chord's inversion?", "a": "which chord member is in the bass", "w": ["which note is on top", "how the upper notes are spaced", "the key signature"], "hint": "Look at the lowest note.", "why": "Only the bass note sets the inversion; the upper notes don't matter."}, {"s": 3, "q": "A seventh chord with its 7th in the bass is in…", "a": "third inversion", "w": ["second inversion", "first inversion", "root position"], "hint": "Root, 3rd, 5th, 7th: count the inversions.", "why": "Bass on the 7th is third inversion, which only seventh chords have."}, {"s": 5, "q": "G7 with D in the bass is figured…", "a": "4/3", "w": ["6/5", "4/2", "7"], "hint": "D is the 5th of G7: second inversion.", "why": "Second-inversion seventh chords are figured 4/3."}, {"s": 5, "q": "In figures, a 10th above the bass counts as…", "a": "a 3rd", "w": ["a 10th", "a 5th", "an octave"], "hint": "Octaves don't matter.", "why": "Figures ignore octaves: a 10th is a 3rd, a 13th a 6th."}, {"s": 6, "q": "A slash through a figure (or a + beside it) means…", "a": "raise that interval a half step", "w": ["lower that interval a half step", "leave that note out", "double that note"], "hint": "Like a sharp.", "why": "A slashed figure raises that interval by a half step."}, {"s": 6, "q": "In A minor, a ♯ alone under the bass note E means…", "a": "raise the 3rd above E: G becomes G♯", "w": ["raise E to E♯", "raise the 6th above E", "play an E minor chord"], "hint": "An accidental alone applies to the 3rd.", "why": "A lone accidental affects the 3rd above the bass: E–G♯–B, the major dominant."}, {"s": 4, "q": "What is D/C?", "a": "a D major triad over a C bass", "w": ["a C chord with D in the bass", "a D chord in second inversion", "a C major triad with an added D"], "hint": "The letter after the slash is the bass.", "why": "A slash chord puts the bass note after the slash, even a note outside the chord."}, {"s": 4, "q": "G7/F is G7 in which position?", "a": "third inversion (4/2)", "w": ["second inversion (4/3)", "first inversion (6/5)", "root position (7)"], "hint": "F is the 7th of G7.", "why": "The 7th in the bass is third inversion, figured 4/2."}, {"s": 7, "q": "On a lead sheet, who works out the bass line and the voicings?", "a": "the players, from the chord symbols", "w": ["the composer, in small notes", "the figured bass", "the lyricist"], "hint": "A lead sheet gives only melody, words and symbols.", "why": "Everything beyond melody, lyrics and chord symbols is left to the players."}, {"s": 8, "q": "Why does a sus4 chord sound open and unsettled?", "a": "it has no 3rd, so it's neither major nor minor", "w": ["it has no 5th", "it adds a 7th", "it's always in second inversion"], "hint": "Sus4 replaces one chord member.", "why": "The 4th replaces the 3rd, so the chord's quality is undecided."}, {"s": 8, "q": "In classical music, where does the 4–3 suspension most often appear?", "a": "on the dominant, right before a cadence", "w": ["on the tonic at the start of a phrase", "on the leading-tone chord", "only in minor keys"], "hint": "The chord on the 5th degree.", "why": "The 4–3 over the dominant before a cadence is the classic spot."}, {"s": 9, "q": "B in the bass, D–F–A above. What is it?", "a": "Bø7 in root position", "w": ["B° in first inversion", "Bm7 in root position", "D minor in second inversion"], "hint": "Stack the notes in 3rds from B.", "why": "B–D–F–A is a half-diminished seventh on B, with B in the bass: root position."}];
