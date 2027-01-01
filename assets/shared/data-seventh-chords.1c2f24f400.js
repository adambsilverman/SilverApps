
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

// ===== Two shorter lessons cut from Chord Figures and Symbols (figlesson.js, loaded first): Triads (with sus4) and Seventh Chords.
// assemble.py loads figlesson.js, then this file, then figsplit-triads.js or figsplit-sevenths.js, which calls figSplit(part).
// Steps are taken from the full lesson by title (so edits there show up here), with a few steps of their own; the Test Yourself bank
// is the full lesson's questions for the kept steps (renumbered) plus questions of its own.
window.figSplit = function (part) {
  const FULL = window.FAM, H0 = FULL._h, all = FULL.lesson.steps, bank = window.FAM.quiz || [];
  const byTitle = t => { const st = all.find(x => x.title === t); if (!st) throw new Error("figsplit: no step " + t); return st; };
  const { tfig, gfig, tbl, C, F, gsSVG, faHTML, faWire, slHTML, slWire } = H0;
  H0.setSize(part === "triads" ? 3 : part === "sevenths" ? 4 : null);   // the Figures and slash-chord activities use only this lesson's chords
  const TRIAD_INV = { title: "Inversions", kick: "Which note is in the bass?", render: (H, k, U) => `<p>A triad is named by its root wherever its notes are placed. Its <b>inversion</b> depends only on which chord member is in the <b>bass</b> (the lowest note):</p>
      ${gfig(H, U, [{ t: ["E4", "G4", "C5"], b: ["C3"] }, { t: ["E4", "G4", "C5"], b: ["E3"] }, { t: ["E4", "G4", "C5"], b: ["G3"] }], "C major in root position, first inversion and second inversion. The right hand stays the same; only the bass note changes, and that alone sets the inversion.")}
      ${tbl("Triad inversions", ["Bass note", "Position", "Chord symbol in C"], [["root", "root position", C("C")], ["3rd", "first inversion", C("C/E")], ["5th", "second inversion", C("C/G")]])}
      <p>The upper notes don't affect the inversion: C in the bass with E–G–C, G–C–E or E–C–G above is always root position. To find the root of an inverted triad, rearrange the notes into stacked 3rds; the bottom of the stack is the root. Shortcut: in close position, the root is the upper note of the 4th. A sus4 chord is usually played in root position.</p>`
      + H.check("E in the bass, with G and C above it. What is the chord and its position?", "C major, first inversion", ["E minor, root position", "C major, root position", "C major, second inversion"], "Stacked in 3rds it's C–E–G; the 3rd (E) is in the bass.") };
  const MORE7 = { title: "Three more seventh chords", kick: "Minor-major and augmented sevenths", render: (H, k, U) => `<p>The five seventh chords so far are the everyday ones. Three more turn up in jazz, film and chromatic music. Each is still a triad plus a 7th:</p>
      ${tfig(H, U, [[["C4", "E♭4", "G4", "B4"], "Cm(△7)"], [["C4", "E4", "G♯4", "B♭4"], "C+7"], [["C4", "E4", "G♯4", "B4"], "C+△7"]], "Minor-major seventh, augmented seventh and augmented major seventh on C.")}
      ${tbl("All eight seventh chords", ["Name", "Triad + 7th", "On C", "Symbol"], [["major seventh", "major + major 7th", "C–E–G–B", C("C△7")], ["dominant seventh", "major + minor 7th", "C–E–G–B♭", C("C7")], ["minor seventh", "minor + minor 7th", "C–E♭–G–B♭", C("Cm7")], ["half-diminished seventh", "diminished + minor 7th", "C–E♭–G♭–B♭", `${C("Cø7")}, ${C("Cm7(♭5)")}`], ["fully diminished seventh", "diminished + diminished 7th", "C–E♭–G♭–B𝄫", C("C°7")], ["minor-major seventh", "minor + major 7th", "C–E♭–G–B", C("Cm(△7)")], ["augmented seventh", "augmented + minor 7th", "C–E–G♯–B♭", `${C("C+7")}, ${C("C7(♯5)")}`], ["augmented major seventh", "augmented + major 7th", "C–E–G♯–B", C("C+△7")]])}
      <p>To spell any of them: build the triad first, then add the 7th. A <b>major 7th</b> is a half step below the root's octave; a <b>minor 7th</b> is a whole step below it; a <b>diminished 7th</b> is a minor 3rd below it.</p>`
      + H.check("C–E–G♯–B is a…", "augmented major seventh", ["augmented seventh", "major seventh", "minor-major seventh"], "An augmented triad (C–E–G♯) plus a major 7th (B).") };
  const FIGINTRO = `<p><b>Figures</b> (from <b>figured bass</b>) are small numbers showing the <b>intervals above the bass note</b>. Baroque keyboard and lute players read a bass line with figures and improvised the chords from them; today figures are also attached to chord labels (like V⁶ or ii⁶₅) to show inversions.</p>
      <p>To read them, count letter names up from the bass, calling the bass 1. Octaves don't matter: a 10th counts as a 3rd, a 13th as a 6th, and a note an octave above the bass is an 8.</p>`;
  const TRIAD_FIG = { title: "Figures for triads", kick: "Nothing, 6, 6-4", render: (H, k, U) => FIGINTRO
      + gsSVG([{ t: ["E4", "G4", "C5"], b: ["C3"], ivs: true, sym: "C" }, { t: ["E4", "G4", "C5"], b: ["E3"], ivs: true, fig: ["6"], sym: "C/E" }, { t: ["E4", "G4", "C5"], b: ["G3"], ivs: true, fig: ["6", "4"], sym: "C/G" }], { label: "C major in three positions; each right-hand note is labeled with its interval above the bass, and the figures are written under the bass" })
      + `<p class="lcap" style="text-align:center">C major in all three positions. Red numbers: each upper note's interval above the bass. Under the bass: the figures.</p>
      ${tbl("Triad figures", ["Position", "Intervals above the bass", "Written as", "Example in C"], [["root position", F(5, 3), "(nothing)", C("C")], ["first inversion", F(6, 3), F(6), `${C("C/E")}: E with ${F(6)}`], ["second inversion", F(6, 4), F(6, 4), `${C("C/G")}: G with ${F(6, 4)}`]])}
      <p><b>Memory aid</b>: triads are nothing, 6, 6-4. A plain bass note means a root-position triad.</p>
      <h3>Try it</h3>${faHTML()}`
      + H.check("E in the bass with the figure 6, in C major. Which notes go above it?", "G and C (C major, first inversion)", ["G and B (E minor)", "G♯ and B (E major)", "A and C (A minor, first inversion)"], "A 3rd above E is G and a 6th above E is C: the notes of C major with its 3rd in the bass."),
    after: (root, H, k, tools) => faWire(root, Object.assign({ H }, tools)) };
  const TRIAD_SYM = { title: "Chord symbols and slash chords", kick: "Lead-sheet style", render: (H, k, U) => `<p>Lead sheets name chords with <b>chord symbols</b>: the root's letter, then the quality (${C("C")}, ${C("Cm")}, ${C("C°")}, ${C("C+")}, ${C("Csus4")}). Inversions are shown with a <b>slash</b>: the letter after the slash is the bass note.</p>
      ${tbl("Figures and symbols side by side", ["Chord and position", "Figure over the bass", "Chord symbol", "Bass note"], [["C, root position", "(none)", C("C"), "C"], ["C, 1st inversion", F(6), C("C/E"), "E"], ["C, 2nd inversion", F(6, 4), C("C/G"), "G"], ["Am, 1st inversion", F(6), C("Am/C"), "C"], ["F, 2nd inversion", F(6, 4), C("F/C"), "C"]])}
      <p>A slash chord can also put a note that isn't in the chord in the bass, like ${C("D/C")} (a D major triad over a C bass) or a pedal point under changing chords. Figures describe intervals above a bass; chord symbols just say what to play.</p>
      <h3>Try it</h3>${slHTML()}`
      + H.check("What does Am/C mean?", "an A minor triad with C in the bass (first inversion)", ["an A minor chord followed by C", "a C chord over an A bass", "A minor with an added C"], "The letter after the slash is the bass note; C is the 3rd of A minor."),
    after: (root, H, k, tools) => slWire(root, Object.assign({ H }, tools)) };
  const TRIAD_ID = { title: "Identifying triads fast", kick: "A routine", render: (H, k, U) => `<ol><li><b>Stack the notes in 3rds</b> (ignore octaves and doublings). If they don't stack, look for a 4th where the 3rd should be: a sus4.</li>
      <li>The bottom of the stack is the <b>root</b>. Shortcut: in an inverted triad, the root is the upper note of the 4th.</li>
      <li>Measure the 3rd and 5th above the root to find the <b>quality</b>.</li>
      <li>Look at the <b>bass</b> to find the <b>inversion</b>, its figure, and the slash in the chord symbol.</li></ol>
      ${gfig(H, U, [{ t: ["B3", "D4", "G4"], b: ["D3"], lab: "?" }], "Try it: D in the bass, B–D–G above.")}
      <p>Answer: stacked, the notes are G–B–D, a G major triad; its 5th (D) is in the bass, so it's second inversion (figure ${F(6, 4)}, symbol ${C("G/D")}).</p>`
      + H.check("A in the bass, with C and F above. What is it?", "F major, first inversion (F/A)", ["A minor, root position", "A minor, second inversion", "F major, second inversion"], "Stacked: F–A–C, so F major with its 3rd (A) in the bass: figure 6.") };
  const SEVENTH_INV = { title: "Inversions of seventh chords", kick: "Four positions", render: (H, k, U) => `<p>A seventh chord has four notes, so it has <b>four positions</b>: root position and three inversions. As with triads, only the <b>bass</b> note decides which one it is; the upper notes can be in any order.</p>
      ${gfig(H, U, [{ t: ["D4", "F4", "B4"], b: ["G2"] }, { t: ["D4", "F4", "G4"], b: ["B2"] }, { t: ["B3", "F4", "G4"], b: ["D3"] }, { t: ["B3", "D4", "G4"], b: ["F3"] }], "G7 with G, B, D and then F in the bass: root position, first, second and third inversion.")}
      ${tbl("Seventh-chord inversions", ["Bass note", "Position", "G7", "Dm7"], [["root", "root position", C("G7"), C("Dm7")], ["3rd", "first inversion", C("G7/B"), C("Dm7/F")], ["5th", "second inversion", C("G7/D"), C("Dm7/A")], ["7th", "third inversion", C("G7/F"), C("Dm7/C")]])}
      <p><b>Third inversion</b> (the 7th in the bass) exists only for seventh chords. In an inverted seventh chord, look for the <b>2nd</b> between two notes: the upper note of the 2nd is the root (in F–G–B–D, G is the root). Stacking the notes in 3rds always works too.</p>`
      + H.check("F in the bass, with G, B and D above. What is the chord and its position?", "G7, third inversion", ["G7, second inversion", "F major 7th, root position", "B diminished, first inversion"], "Stacked in 3rds it's G–B–D–F; the 7th (F) is in the bass.") };
  const SEVENTH_FIG = { title: "Figures for seventh chords", kick: "7, 6-5, 4-3, 4-2", render: (H, k, U) => `<p>Seventh chords are figured the same way: count up from the bass. With four notes there are more intervals to show, so figures name only the <b>essential</b> ones, the intervals that show the position.</p>`
      + gsSVG([{ t: ["D4", "F4", "B4"], b: ["G2"], ivs: true, fig: ["7"], sym: "G7" }, { t: ["D4", "F4", "G4"], b: ["B2"], ivs: true, fig: ["6", "5"], sym: "G7/B" }, { t: ["B3", "F4", "G4"], b: ["D3"], ivs: true, fig: ["4", "3"], sym: "G7/D" }, { t: ["B3", "D4", "G4"], b: ["F3"], ivs: true, fig: ["4", "2"], sym: "G7/F" }], { label: "G7 in four positions; each right-hand note is labeled with its interval above the bass, and the figures are written under the bass" })
      + `<p class="lcap" style="text-align:center">G7 in all four positions. Red numbers: each upper note's interval above the bass. Under the bass: the figures, the essential intervals only.</p>
      ${tbl("Seventh-chord figures", ["Position", "Full figures", "Written as", "Example"], [["root position", F(7, 5, 3), F(7), `${C("G7")}: G with ${F(7)}`], ["first inversion", F(6, 5, 3), F(6, 5), `${C("G7/B")}: B with ${F(6, 5)}`], ["second inversion", F(6, 4, 3), F(4, 3), `${C("G7/D")}: D with ${F(4, 3)}`], ["third inversion", F(6, 4, 2), `${F(4, 2)} (or ${F(2)})`, `${C("G7/F")}: F with ${F(4, 2)}`]])}
      <p><b>Memory aid</b>: the figures count down from 7: 7, 6-5, 4-3, 4-2. (Triads: nothing, 6, 6-4.)</p>
      <h3>Try it</h3>${faHTML()}`
      + H.check("Which figure shows a seventh chord in third inversion (7th in the bass)?", "4/2", ["6/5", "4/3", "6/4"], "The 7th is in the bass, so the root is a 2nd above it: four-two."),
    after: (root, H, k, tools) => faWire(root, Object.assign({ H }, tools)) };
  const SEVENTH_SYM = { title: "Chord symbols and slash chords", kick: "Lead-sheet style", render: (H, k, U) => `<p>Seventh-chord symbols add the type of 7th after the root: ${C("C△7")} (or Cmaj7), ${C("C7")}, ${C("Cm7")}, ${C("Cø7")} (or Cm7♭5), ${C("C°7")}. Inversions use a <b>slash</b>: the letter after the slash is the bass note.</p>
      ${tbl("Figures and symbols side by side", ["Chord and position", "Figure over the bass", "Chord symbol", "Bass note"], [["G7, root position", F(7), C("G7"), "G"], ["G7, 1st inversion", F(6, 5), C("G7/B"), "B"], ["G7, 2nd inversion", F(4, 3), C("G7/D"), "D"], ["G7, 3rd inversion", F(4, 2), C("G7/F"), "F"], ["Dm7, 1st inversion", F(6, 5), C("Dm7/F"), "F"]])}
      <p>Figures describe intervals above a bass; chord symbols just say what to play. The <a href="extended-and-altered-chords-lesson.html">Extended and Altered Chords</a> lesson covers 9ths, 11ths, 13ths and alterations.</p>
      <h3>Try it</h3>${slHTML()}`
      + H.check("What does G7/B mean?", "a G dominant 7th chord with B in the bass (first inversion)", ["a G7 chord followed by B", "G7 with an added B", "a B chord over G"], "The letter after the slash is the bass note."),
    after: (root, H, k, tools) => slWire(root, Object.assign({ H }, tools)) };
  // ----- Triads lesson, without inversions (those move to the Inversions and Figures lesson) -----
  const SC = (bars, o = {}) => ({ type: "score", clefs: ["treble", "bass"], time: o.time || "4/4", vf: "C", sig: {}, bpm: o.bpm || 92, final: o.final !== false, rowW: o.rowW || 760, bars });
  const nt = (k, d, sym) => (sym ? { k, d, sym } : { k, d });
  const TRIAD_SYM0 = { title: "Chord symbols", kick: "Naming triads on a lead sheet", render: (H, k, U) => `<p>Lead sheets and chord charts name chords with <b>chord symbols</b>: the root's letter name, then a sign for the quality. A letter alone means a <b>major</b> triad.</p>
      ${tbl("Triad chord symbols", ["Symbol", "Means", "Notes"], [[C("C"), "C major", "C–E–G"], [`${C("Am")} (or ${C("A–")})`, "A minor", "A–C–E"], [`${C("B°")} (or ${C("Bdim")})`, "B diminished", "B–D–F"], [`${C("E♭+")} (or ${C("E♭aug")})`, "E♭ augmented", "E♭–G–B"], [C("Dsus4"), "D suspended 4th", "D–G–A"]])}
      <p>To play or spell a chord symbol, start from the root and build the 3rd and 5th the quality calls for. The root doesn't have to be the lowest note played, but for now, put it on the bottom. (A slash in a symbol, like ${C("C/E")}, names a different bass note; that comes in the <a href="inversions-and-figures-lesson.html">Inversions and Figures</a> lesson.)</p>`
      + H.check("What notes are in the chord symbol Fm?", "F–A♭–C", ["F–A–C", "F–A♭–C♭", "F–G–C"], "A minor triad: a minor 3rd (A♭) and a perfect 5th (C) above F.") };
  // ----- "Danny Boy" (Londonderry Air; words F. Weatherly, 1913: public domain): chord tones, chord regions and non-chord tones -----
  // each note: [pitch or "" for a rest, duration, lyric, flags]; flags: h = hyphen after, t = tied to the next, s = chord symbol starting here
  const DB_BARS = [
    [["B3", "q", "Oh", { s: "G" }], ["C4", "q", "Dan", { h: 1 }], ["D4", "q", "ny"]],
    [["E4", "hd", "boy,", { s: "C", key: "e1" }], ["D4", "q", "the"]],
    [["E4", "q", "pipes,"], ["A4", "q", "the"], ["G4", "q", "pipes"], ["E4", "q", "are"]],
    [["D4", "q", "cal", { s: "F", h: 1 }], ["C4", "q", ""], ["A3", "h", "ling", { t: 1 }]],
    [["A3", "q", ""], ["C4", "q", "From"], ["E4", "q", "glen"], ["F4", "q", "to"]],
    [["G4", "hd", "glen,", { s: "C", key: "g5" }], ["A4", "q", "and"]],
    [["G4", "q", "down"], ["E4", "q", "the"], ["C4", "q", "moun", { h: 1 }], ["E4", "q", "tain"]],
    [["D4", "hd", "side", { s: "D" }], ["", "q", ""]],
    [["", "q", "", { s: "G" }], ["B3", "q", "The"], ["C4", "q", "sum", { h: 1 }], ["D4", "q", "mer's"]],
    [["E4", "hd", "gone,", { s: "C", key: "e9" }], ["D4", "q", "and"]],
    [["E4", "q", "all"], ["A4", "q", "the"], ["G4", "q", "flow'rs"], ["E4", "q", "are"]],
    [["D4", "q", "dy", { s: "F", h: 1 }], ["C4", "q", ""], ["A3", "h", "ing", { t: 1 }]],
    [["A3", "q", ""], ["B3", "q", "'Tis"], ["C4", "q", "you,"], ["D4", "q", "'tis"]],
    [["E4", "hd", "you", { s: "C" }], ["F4", "q", "must"]],
    [["E4", "q", "go", { s: "G" }], ["D4", "q", "and"], ["C4", "q", "I"], ["B3", "q", "must"]],
    [["C4", "hd", "bide.", { s: "C", key: "c15" }], ["", "q", ""]]];
  const DB_CT = { G: "GBD", C: "CEG", F: "FAC", D: "DF♯A" };   // letters of each chord (D major has F♯; the melody's D-region note is D itself)
  const DB_SHOW = { root: ["c15"], third: ["e1", "e9"], fifth: ["g5"] };
  function dbNotes() { let chord = null, t = 0; const out = [];
    DB_BARS.forEach((bar, bi) => bar.forEach(([k, d, ly, f = {}], ni) => { if (f.s) chord = f.s; const len = { q: 1, h: 2, hd: 3 }[d];
      out.push({ bi, ni, k, d, ly, f, chord, t, len, ct: !k || DB_CT[chord].includes(k[0]) }); t += len; })); return out; }
  function dbSpec(mode) { const N = dbNotes(), regions = [];
    let lastC = null; N.forEach((n, i) => { if (!n.k) return; if (n.chord !== lastC) regions.push({ start: i, chord: n.chord }); lastC = n.chord; regions[regions.length - 1].end = i; });
    const bars = DB_BARS.map(() => ({ t: [[]] }));
    N.forEach((n, i) => { const o = { k: n.k ? [n.k] : [], d: n.d };
      if (n.ly) o.ly = n.ly; if (n.f.h) o.hy = true; if (n.f.t) o.tie = true; if (n.f.s) o.sym = n.f.s;
      if (DB_SHOW[mode] && DB_SHOW[mode].includes(n.f.key)) o.hl = true;
      if (mode === "nct" && n.k && !n.ct) o.tag = "×";
      if (mode === "regions" && n.k) { const ri = regions.findIndex(r => i >= r.start && i <= r.end); if (ri % 2 === 0) o.hlc = true; }   // every other region shaded
      bars[n.bi].t[0].push(o); });
    return { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 72, final: true, rowW: 760, bars }; }
  // where each event of DB_BARS sits in Adam's engraving (assets/img/triads/danny-boy.jpg, 2224×1312): [x, y, system]
  const DB_XY = [[205,228,0],[305,218,0],[408,208,0],[542,198,0],[747,208,0],[880,198,0],[998,168,0],[1107,177,0],[1218,198,0],[1350,210,0],[1455,218,0],[1550,238,0],[1760,238,0],[1862,218,0],[1988,198,0],[2088,187,0],
    [163,500,1],[440,490,1],[610,503,1],[747,523,1],[885,543,1],[1025,523,1],[1190,535,1],[1465,495,1],[1630,495,1],[1775,553,1],[1915,543,1],[2055,535,1],
    [160,850,2],[428,858,2],[590,850,2],[720,818,2],[855,828,2],[985,850,2],[1148,860,2],[1278,868,2],[1405,890,2],[1662,887,2],[1797,880,2],[1930,870,2],[2060,860,2],
    [162,1170,3],[400,1163,3],[550,1175,3],[668,1187,3],[785,1195,3],[905,1205,3],[1048,1195,3],[1285,1145,3]];
  const DB_SYS = [[90, 262, 2178], [415, 580, 2178], [740, 910, 2178], [1065, 1225, 1395]];   // per system: shade top, shade bottom, end of the staff
  function dbOverlay(mode) { const N = dbNotes(), RED = "#C2381F"; let g = "";
    if (DB_SHOW[mode]) N.forEach((n, i) => { if (DB_SHOW[mode].includes(n.f.key)) { const [x, y] = DB_XY[i]; g += `<ellipse cx="${x}" cy="${y}" rx="40" ry="32" fill="none" stroke="${RED}" stroke-width="7"/>`; } });
    if (mode === "nct") N.forEach((n, i) => { if (n.k && !n.ct) { const [x, y] = DB_XY[i]; g += `<text x="${x}" y="${Math.min(y - 48, DB_SYS[DB_XY[i][2]][0] + 22)}" text-anchor="middle" font-size="46" font-weight="700" fill="${RED}">×</text>`; } });
    if (mode === "regions") { let lastC = null, ri = -1; const seg = [];
      N.forEach((n, i) => { if (n.f.s && n.f.s !== lastC) { ri++; lastC = n.f.s; } const [x, , sy] = DB_XY[i], nx = i + 1 < N.length && DB_XY[i + 1][2] === sy ? DB_XY[i + 1][0] - 46 : DB_SYS[sy][2];
        seg.push({ ri, sy, x0: x - 46, x1: nx, c: lastC }); });
      const merged = []; seg.forEach(s2 => { const m = merged[merged.length - 1]; if (m && m.ri === s2.ri && m.sy === s2.sy) m.x1 = s2.x1; else merged.push(Object.assign({}, s2)); });
      merged.forEach(m => { const [t, b] = DB_SYS[m.sy]; g += `<rect x="${m.x0}" y="${t}" width="${m.x1 - m.x0 - 6}" height="${b - t}" rx="16" fill="${m.ri % 2 ? "#4f8fd6" : "#f2b632"}" fill-opacity=".22" stroke="${m.ri % 2 ? "#4f8fd6" : "#d99a12"}" stroke-width="4"/>`; }); }
    return g; }
  const DB_TXT = {
    "": "Pick a button to explore the melody.",
    root: "<b>C, the root of C major</b>, is where the melody comes to rest: the last note, on “bide.”",
    third: "<b>E, the 3rd of C major</b>, is the long note on “boy” (bar 1) and again on “gone” (bar 9), each the first note of a C region.",
    fifth: "<b>G, the 5th of C major</b>, is the long, high note on “glen” (bar 5), the top of the first phrase.",
    regions: "Each chord holds until the next one begins: that stretch is its <b>region</b> (outlined here, in alternating colors). The C chord has five regions here, the F chord two, and G and D are short ones that lead back to C.",
    nct: "Notes marked × are <b>not in the chord</b> of their region (non-chord tones). They're usually short steps between chord tones, and almost never two in a row: after one, the melody returns to a chord tone. The only exception is “must go” (bars 13–14), where F (over C) is followed by E (over G), right at a chord change." };
  const dbHTML = () => `<div class="toy" id="dby"><h3>Try it: chord tones in “Danny Boy”</h3>
      <div class="toy-row" role="group" aria-label="Show in the music"><button class="play" type="button" data-db="third" aria-pressed="false">C's 3rd: E</button><button class="play" type="button" data-db="fifth" aria-pressed="false">C's 5th: G</button><button class="play" type="button" data-db="root" aria-pressed="false">C's root: C</button><button class="play" type="button" data-db="regions" aria-pressed="false">Chord regions</button><button class="play" type="button" data-db="nct" aria-pressed="false">Non-chord tones</button></div>
      <div class="db-img" style="position:relative;background:#fff;border-radius:10px;overflow:hidden"><img src="assets/img/triads/danny-boy.jpg" alt="Danny Boy, the first 16 bars in C major: the melody with lyrics and the chord symbols G, C, F, C, D, G, C, F, C, G, C." style="display:block;width:100%;height:auto"><svg class="db-ov" viewBox="0 0 2224 1312" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></svg></div>
      <p class="db-say" aria-live="polite">${DB_TXT[""]}</p>
      <div class="toy-row"><button class="play" type="button" data-dbplay>▶ Play melody and chords</button><span class="small">Words by Frederic Weatherly (1913), to the traditional Irish tune “Londonderry Air.”</span></div></div>`;
  function dbWire(root, H, tools) { const el = root.querySelector("#dby"); if (!el) return; let mode = "";
    const draw = () => { el.querySelector(".db-ov").innerHTML = dbOverlay(mode); el.querySelector(".db-say").innerHTML = DB_TXT[mode];
      el.querySelectorAll("[data-db]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.db === mode))); };
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.db) { mode = mode === b.dataset.db ? "" : b.dataset.db; draw(); return; }
      if (b.hasAttribute("data-dbplay")) { const N = dbNotes(), spb = 60 / 72, ev = [], CH = { G: ["G2", "B3", "D4"], C: ["C3", "E3", "G3"], F: ["F2", "A3", "C4"], D: ["D3", "F♯3", "A3"] };
        N.forEach((n, i) => { if (n.k && !(i && N[i - 1].f.t)) { let len = n.len; if (n.f.t) len += N[i + 1].len; ev.push([H.midi(H.parse(n.k)), n.t * spb, len * spb * .95, .8]); } });
        const starts = N.filter(n => n.f.s); starts.forEach((n, i) => { const end = i + 1 < starts.length ? starts[i + 1].t : N[N.length - 1].t + N[N.length - 1].len;
          CH[n.f.s].forEach(x => ev.push([H.midi(H.parse(x)), n.t * spb, (end - n.t) * spb * .97, .35])); });
        tools.play({ ev }); } });
    draw(); }
  const TRIAD_MEL = { title: "Melodies and chords", kick: "The melody can use any chord tone", render: (H, k, U) => `<p>Most songs are a <b>melody over chords</b>. While a chord sounds underneath, the melody can sing <b>any of its chord tones</b>, the root, the 3rd or the 5th, in any order and any octave. The most important melody notes (long notes, high points, the notes on strong beats and at the ends of phrases) are usually chord tones.</p>
      <p>Here is the beginning of “Danny Boy,” mostly over a C major chord (C–E–G). Click the buttons to see where each note of the C chord is used as an important melody tone:</p>
      ${dbHTML()}
      <p>Each chord provides the harmony for a <b>region</b>, from where it starts until the next chord begins. Within a region the melody also uses notes that are <i>not</i> in the chord: <b>non-chord tones</b>, usually short steps from one chord tone to the next (like the D between E and E in “boy, the pipes”). Rarely does more than one come in a row; the melody soon lands on a chord tone again. In this excerpt that happens only once, on “must go.”</p>
      ${tbl("Which melody notes fit each chord?", ["Chord", "Root", "3rd", "5th"], [[C("C"), "C", "E", "G"], [C("F"), "F", "A", "C"], [C("G"), "G", "B", "D"], [C("D"), "D", "F♯", "A"]])}
      <p>The different kinds of non-chord tones (passing tones, neighbor tones and more) later, in <a href="harmonization-lesson.html">Harmonization</a>.</p>`
      + H.check("A G major chord is playing. Which melody notes are chord tones?", "G, B and D", ["G, A and B", "C, E and G", "G, B♭ and D"], "G major is G–B–D; the melody can use any of them, in any octave.")
      + H.check("In a chord's region, a non-chord tone in the melody is usually…", "a short note that steps to a chord tone", ["the longest note of the phrase", "the last note of the song", "never followed by a chord tone"], "Non-chord tones are usually brief, and the melody soon lands on a chord tone again."),
    after: (root, H, k, tools) => dbWire(root, H, tools) };
  const TRIAD_ONE = { title: "One melody note, many chords", kick: "Root, 3rd or 5th", render: (H, k, U) => `<p>Turn the idea around: any melody note can be harmonized by <b>several different chords</b>, because it can be the <b>root</b> of one triad, the <b>3rd</b> of another, or the <b>5th</b> of a third.</p>
      ${gfig(H, U, [{ t: ["C5"], b: ["C3", "E3", "G3"], lab: "C" }, { t: ["C5"], b: ["A2", "C3", "E3"], lab: "Am" }, { t: ["C5"], b: ["F2", "A2", "C3"], lab: "F" }], "The same melody note, C, over three chords: it's the root of C major, the 3rd of A minor and the 5th of F major.")}
      <p>To find the chords for a melody note, count <b>down</b> from it: the note itself is a root; a 3rd below it is the root of a chord where it's the 3rd; a 5th below it is the root of a chord where it's the 5th. In the key of C, using only the notes of the scale:</p>
      ${tbl("Three chords for each melody note (key of C)", ["Melody note", "As the root", "As the 3rd", "As the 5th"], [["C", C("C"), C("Am"), C("F")], ["D", C("Dm"), C("B°"), C("G")], ["E", C("Em"), C("C"), C("Am")], ["F", C("F"), C("Dm"), C("B°")], ["G", C("G"), C("Em"), C("C")], ["A", C("Am"), C("F"), C("Dm")], ["B", C("B°"), C("G"), C("Em")]])}
      <p>That choice is where much of a song's character comes from. Here is the same four-note melody harmonized two ways:</p>
      ${U.fig(SC([{ t: [[nt(["G4"], "q", "C"), nt(["A4"], "q", "F"), nt(["G4"], "q", "C"), nt(["C5"], "q", "C")]], b: [[nt(["C3", "E3", "G3"], "q"), nt(["F2", "A2", "C3"], "q"), nt(["C3", "E3", "G3"], "q"), nt(["C3", "E3", "G3"], "q")]] }], { bpm: 72 }), "Plain and bright: G is the 5th of C, A the 3rd of F, G the 5th of C, and the final C the root of C.", { follow: true })}
      ${U.fig(SC([{ t: [[nt(["G4"], "q", "Em"), nt(["A4"], "q", "Dm"), nt(["G4"], "q", "G"), nt(["C5"], "q", "Am")]], b: [[nt(["E3", "G3", "B3"], "q"), nt(["D3", "F3", "A3"], "q"), nt(["G2", "B2", "D3"], "q"), nt(["A2", "C3", "E3"], "q")]] }], { bpm: 72 }), "Darker, with a surprise at the end: G is now the 3rd of E minor, A the 5th of D minor, G the root of G, and the final C the 3rd of A minor.", { follow: true })}
      <p>The melody didn't change at all. Only the chords did, and the mood moved from settled to wistful. Songwriters and arrangers use this all the time: a repeated melody gets new chords the second time through to keep it fresh.</p>
      <h3>Going outside the key: chromatic chords</h3>
      <p>The chords don't have to come from the key. Any major or minor triad that contains the melody note will work, and borrowing chords from outside the key gives a melody note a new, often dramatic color. For a melody C there are <b>six</b> major and minor triads to choose from, two for each role:</p>
      ${gfig(H, U, [{ t: ["C5"], b: ["C3", "E3", "G3"], lab: "C" }, { t: ["C5"], b: ["C3", "E♭3", "G3"], lab: "Cm" }, { t: ["C5"], b: ["A2", "C3", "E3"], lab: "Am" }, { t: ["C5"], b: ["A♭2", "C3", "E♭3"], lab: "A♭" }, { t: ["C5"], b: ["F2", "A2", "C3"], lab: "F" }, { t: ["C5"], b: ["F2", "A♭2", "C3"], lab: "Fm" }], "The melody note C over six chords: the root of C and Cm, the 3rd of Am and A♭, and the 5th of F and Fm. Cm, A♭ and Fm are borrowed from C minor.")}
      ${tbl("Major and minor chords for the melody note C", ["C is the…", "In the key (C major)", "Chromatic (borrowed)"], [["root", C("C"), C("Cm")], ["3rd", C("Am"), C("A♭")], ["5th", C("F"), C("Fm")]])}
      <p>Notice the pattern. When the melody note is the <b>root</b> or the <b>5th</b>, the chord can switch between major and minor while the melody note stays put (F to Fm only changes A to A♭). When it's the <b>3rd</b>, the root moves instead: C is the minor 3rd of A minor and the major 3rd of A♭ major. The same works for any melody note: E, for example, fits C and C♯m (as the 3rd), E and Em (as the root), and A and Am (as the 5th).</p>
      ${U.fig(SC([{ t: [[nt(["C5"], "h", "C"), nt(["C5"], "h", "A♭")]], b: [[nt(["C3", "E3", "G3"], "h"), nt(["A♭2", "C3", "E♭3"], "h")]] }, { t: [[nt(["C5"], "h", "Fm"), nt(["C5"], "h", "C")]], b: [[nt(["F2", "A♭2", "C3"], "h"), nt(["C3", "E3", "G3"], "h")]] }], { bpm: 60 }), "One note, held: C over C, A♭, Fm and back to C. The melody never moves, but the borrowed A♭ and Fm chords make it glow, a sound film scores and ballads use often.", { follow: true })}`
      + H.check("Which chromatic chord has C as its 3rd?", "A♭ major (A♭–C–E♭)", ["A major (A–C♯–E)", "C minor (C–E♭–G)", "F minor (F–A♭–C)"], "Count down a major 3rd from C: A♭. A♭–C–E♭ is A♭ major.")
      + H.check("The melody note is the 5th of an F major chord. What happens to it if the chord changes to F minor?", "nothing: C is the 5th of both F and Fm; only the A changes to A♭", ["it must change to C♭", "it must change to A♭", "F minor doesn't contain C"], "Changing major to minor moves only the 3rd of the chord.")
      + H.check("The melody note E could be harmonized by…", "C major (E as the 3rd), A minor (E as the 5th) or E minor (E as the root)", ["only E minor", "only C major", "E major, E minor or E diminished, since the chord must start on E"], "E is the 3rd of C–E–G, the 5th of A–C–E and the root of E–G–B.")
      + H.check("In the key of C, which chord has A as its 5th?", "D minor", ["F major", "A minor", "E minor"], "Count down a 5th from A: D. D–F–A is D minor.") };
  const TRIAD_ID0 = { title: "Identifying triads fast", kick: "A routine", render: (H, k, U) => `<ol><li><b>Stack the notes in 3rds</b> (ignore octaves and doublings). If they don't stack, look for a 4th where the 3rd should be: a sus4.</li>
      <li>The bottom of the stack is the <b>root</b>.</li>
      <li>Measure the 3rd and 5th above the root to find the <b>quality</b>, and write the chord symbol.</li></ol>
      <p>Practice the routine one step at a time. Here the lowest note is always the root (when it isn't, the chord is <b>inverted</b>; that comes in the <a href="inversions-and-figures-lesson.html">Inversions and Figures</a> lesson), but the notes above it are in any order.</p>
      ${idHTML()}`
      + H.check("The notes A, F and C, in any order. What triad is it?", "F major", ["A minor", "C major", "F minor"], "Stacked in 3rds: F–A–C. F to A is a major 3rd, so F major."),
    after: (root, H, k, tools) => idWire(root, H, tools) };
  // ----- Seventh Chords lesson, without inversions -----
  // steel-string guitar for the seventh-chord table: loads assets/samplers.js on first use, then strums low to high
  let GTR = null;
  function gtrStrum(ch) {
    if (!GTR) { const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return Promise.reject();
      const ctx = new Ctx({ latencyHint: "interactive" });
      const script = () => window.SAMP ? Promise.resolve() : new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "assets/samplers.js"; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
      GTR = script().then(() => window.SAMP.load(ctx, "steel")).then(() => ctx); GTR.catch(() => { GTR = null; }); }
    return GTR.then(C => { if (C.state !== "running") C.resume();
      const out = C.createGain(); out.gain.value = .95; out.connect(C.destination); const t0 = C.currentTime + .05;
      ch.forEach((m, i) => window.SAMP.note(C, "steel", m, t0 + i * .035, .7 - i * .03, out, 2.6)); });
  }
  const SEVENTH_SYM0 = { title: "Chord symbols", kick: "Lead-sheet style", render: (H, k, U) => `<p>Seventh-chord symbols add the type of 7th after the root:</p>
      ${tbl("Seventh-chord symbols (click a chord to hear it)", ["Symbol", "Means", "Notes"], [["△7", `${C("C△7")} (or ${C("Cmaj7")})`, "C major seventh", "C–E–G–B"], ["7", C("C7"), "C dominant seventh", "C–E–G–B♭"], ["m7", `${C("Cm7")} (or ${C("C–7")})`, "C minor seventh", "C–E♭–G–B♭"], ["mM7", C("Cm(△7)"), "C minor-major seventh", "C–E♭–G–B"], ["ø7", `${C("Cø7")} (or ${C("Cm7♭5")})`, "C half-diminished seventh", "C–E♭–G♭–B♭"], ["°7", `${C("C°7")} (or ${C("Cdim7")})`, "C fully diminished seventh", "C–E♭–G♭–B𝄫"], ["+7", C("C+7"), "C augmented seventh", "C–E–G♯–B♭"], ["+△7", `${C("C+△7")} (or ${C("C+maj7")})`, "C augmented major seventh", "C–E–G♯–B"]].map(([q, sym, means, notes]) =>
        [`<button type="button" class="s7-play" data-s7="${q}" aria-label="Play ${means}"><span aria-hidden="true">▶</span> ${sym}</button>`, means, notes]))}
      <p>Watch the difference between ${C("C7")} (a <i>minor</i> 7th, B♭) and ${C("C△7")} (a <i>major</i> 7th, B): a plain 7 always means the dominant seventh. Inversions, written with a slash (${C("G7/B")}), come in the <a href="inversions-and-figures-lesson.html">Inversions and Figures</a> lesson; 9ths, 11ths and 13ths are in <a href="extended-and-altered-chords-lesson.html">Extended and Altered Chords</a>.</p>`
      + H.check("What notes are in Gm7?", "G–B♭–D–F", ["G–B–D–F", "G–B♭–D–F♯", "G–B♭–D♭–F"], "A minor triad (G–B♭–D) plus a minor 7th (F).") ,
    // click a chord in the table to hear it in an open voicing, strummed on a steel-string guitar (assets/samplers.js):
    // root low, then 5th and 7th, with the 3rd on top (C3–G3–B♭3–E4 for C7)
    after: (root, H, k, tools) => {
      const IV = { "△7": [4, 7, 11], "7": [4, 7, 10], "m7": [3, 7, 10], "ø7": [3, 6, 10], "°7": [3, 6, 9], "mM7": [3, 7, 11], "+7": [4, 8, 10], "+△7": [4, 8, 11] };
      root.querySelectorAll("[data-s7]").forEach(b => b.addEventListener("click", () => {
        const [t3, t5, t7] = IV[b.dataset.s7], r = 48, ch = [r, r + t5, r + t7, r + 12 + t3];
        gtrStrum(ch).catch(() => tools.play({ chords: [ch], gap: 2.2 }));
        root.querySelectorAll("[data-s7]").forEach(x => x.classList.toggle("on", x === b));
      }));
    } };
  const SEVENTH_ID0 = { title: "Identifying seventh chords fast", kick: "A routine", render: (H, k, U) => `<ol><li><b>Stack the notes in 3rds</b> (ignore octaves and doublings).</li>
      <li>The bottom of the stack is the <b>root</b>.</li>
      <li>Name the <b>triad</b> (root, 3rd, 5th), then measure the <b>7th</b> above the root: major 7th, minor 7th or diminished 7th.</li>
      <li>Put the two together for the chord's name and symbol.</li></ol>
      ${gfig(H, U, [{ t: ["D4", "F4", "A4"], b: ["B2"], lab: "?" }], "Try it: B in the bass, D–F–A above.")}
      <p>Answer: stacked, the notes are B–D–F–A. B–D–F is a diminished triad and A is a minor 7th above B, so it's a half-diminished seventh chord, ${C("Bø7")}.</p>`
      + H.check("The notes F, D, A and C, in any order. What is it?", "D minor seventh (Dm7)", ["F major seventh (F△7)", "F6", "A minor seventh"], "Stacked in 3rds: D–F–A–C. D minor triad plus a minor 7th: Dm7.") };
  // ----- Interactive: spell chords step by step (Triads and Seventh Chords lessons), and identify a triad step by step -----
  const SPL = "CDEFGAB", SPC = [0, 2, 4, 5, 7, 9, 11], SACC = { "-2": "𝄫", "-1": "♭", "0": "", "1": "♯", "2": "𝄪" }, SACCB = { "-2": "𝄫", "-1": "♭", "0": "♮", "1": "♯", "2": "𝄪" };
  const ORD = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th"];
  const nm = (l, a) => SPL[l] + SACC[a];
  const tone = (r, steps, semis) => { const l = (r.l + steps) % 7; let a = semis - (SPC[l] - SPC[r.l] - r.a); a = ((a % 12) + 18) % 12 - 6; return { l, a, o: 4 + Math.floor((r.l + steps) / 7) }; };
  const SPK = {
    tri: { id: "ts", plate: ["Triad Speller", ""], col: "#2fb5ff", font: "hw-audiowide", parts: ["root", "3rd", "5th"],
      q: [["major", "", [[2, 4, "major 3rd"], [4, 7, "perfect 5th"]]], ["minor", "m", [[2, 3, "minor 3rd"], [4, 7, "perfect 5th"]]], ["diminished", "°", [[2, 3, "minor 3rd"], [4, 6, "diminished 5th"]]], ["augmented", "+", [[2, 4, "major 3rd"], [4, 8, "augmented 5th"]]], ["sus4", "sus4", [[3, 5, "perfect 4th"], [4, 7, "perfect 5th"]]]] },
    sev: { id: "ss", plate: ["Seventh-chord Speller", ""], col: "#ff7a1a", font: "hw-russo-one", parts: ["root", "3rd", "5th", "7th"],
      q: [["major seventh", "△7", [[2, 4, "major 3rd"], [4, 7, "perfect 5th"], [6, 11, "major 7th"]]], ["dominant seventh", "7", [[2, 4, "major 3rd"], [4, 7, "perfect 5th"], [6, 10, "minor 7th"]]], ["minor seventh", "m7", [[2, 3, "minor 3rd"], [4, 7, "perfect 5th"], [6, 10, "minor 7th"]]], ["half-diminished seventh", "ø7", [[2, 3, "minor 3rd"], [4, 6, "diminished 5th"], [6, 10, "minor 7th"]]], ["fully diminished seventh", "°7", [[2, 3, "minor 3rd"], [4, 6, "diminished 5th"], [6, 9, "diminished 7th"]]]] } };
  const ROOTS_NAT = [0, 1, 2, 3, 4, 5, 6].map(l => ({ l, a: 0 })), ROOTS_RAND = ROOTS_NAT.concat([{ l: 2, a: -1 }, { l: 6, a: -1 }, { l: 5, a: -1 }]);
  const SPS = {};
  // tasks: one chord tone at a time (chord order), or the speed method: every chord that needs the same interval at once
  function spSeq(K, speed) {
    if (!speed) return K.q.flatMap((q, ci) => q[2].map((t, ti) => ({ cells: [[ci, ti]], t })));
    const groups = [];
    K.q.forEach((q, ci) => q[2].forEach((t, ti) => { let g = groups.find(x => x.t[0] === t[0] && x.t[1] === t[1]); if (!g) groups.push(g = { t, cells: [] }); g.cells.push([ci, ti]); }));
    return groups.sort((a, b) => a.t[0] - b.t[0] || a.t[1] - b.t[1]); }
  function spState(kind, root, speed) { const K = SPK[kind], old = SPS[kind] || {}, sp = speed == null ? !!old.speed : speed;
    return SPS[kind] = { kind, root: root || old.root || { l: 3, a: 0 }, speed: sp, seq: spSeq(K, sp), k: 0, filled: new Set(), sets: old.sets || 0, msg: "" }; }
  function spHTML(kind) { const K = SPK[kind], S = SPS[kind] || spState(kind);
    return `<div class="toy spell" id="${K.id}" data-spell="${kind}"><h3>Try it: ${K.plate[0].toLowerCase().replace("speller", "spelling")}</h3>
      <div class="toy-row"><label>Root <select data-spr aria-label="Root note">${ROOTS_NAT.map(r => `<option value="${r.l},0"${r.l === S.root.l && !S.root.a ? " selected" : ""}>${nm(r.l, 0)}</option>`).join("")}${S.root.a ? `<option value="${S.root.l},${S.root.a}" selected>${nm(S.root.l, S.root.a)}</option>` : ""}</select></label>
        <span class="seg" role="group" aria-label="Method"><button class="play" type="button" data-spm="0" aria-pressed="${!S.speed}">One chord at a time</button><button class="play" type="button" data-spm="1" aria-pressed="${S.speed}">Speed method</button></span>
        <button class="play" type="button" data-sprand${S.sets ? "" : ' style="display:none"'}>New random root</button><button class="play" type="button" data-spplay>Play all</button></div>
      <div class="staff sp-staff" aria-hidden="true"></div>
      <div class="sp-ask" aria-live="polite"></div>
      <div class="sp-btns" role="group" aria-label="Answer choices"></div>
      <div class="sp-kbbox"><div class="toy-row small">Count half steps on the keyboard: click a key to hear it and see how far it is above the root (the red dot is the plain letter). <label><input type="checkbox" data-spnum> Number the keys</label></div>
        <div class="sp-kb"></div><p class="sp-kbsay small" aria-live="polite"></p></div>
      <div class="ltable-wrap" tabindex="0" role="region" aria-label="Chords so far"><table class="ltable sp-tbl"><thead><tr><th scope="col">Chord</th>${K.parts.map(p => `<th scope="col">${p}</th>`).join("")}<th scope="col"></th></tr></thead><tbody></tbody></table></div></div>`; }
  // a two-octave keyboard (C4–B5) for counting half steps up from the root
  const midiOf = n => (n.o + 1) * 12 + SPC[n.l] + n.a, KBNAME = ["C", "C♯/D♭", "D", "D♯/E♭", "E", "F", "F♯/G♭", "G", "G♯/A♭", "A", "A♯/B♭", "B"];
  const spTask = S => S.seq[S.k] || null;
  function spKb(el, S, K, showNum) { const R = Object.assign({ o: 4 }, S.root), r0 = midiOf(R), WK = 30, BK = 19, H1 = 92, H2 = 58, lo = 60, hi = 83, T = spTask(S);
    const done = T ? [...new Set(T.cells.map(c => c[0]))].flatMap(ci => K.q[ci][2].filter((t, ti) => S.filled.has(ci + ":" + ti)).map(t => midiOf(tone(R, t[0], t[1])))) : [];
    const cur = T ? (4 + Math.floor((R.l + T.t[0]) / 7) + 1) * 12 + SPC[(R.l + T.t[0]) % 7] : null;
    const isB = m => [1, 3, 6, 8, 10].includes(m % 12); let whites = [], blacks = [], wx = 0;
    for (let m = lo; m <= hi; m++) { if (!isB(m)) { whites.push({ m, x: wx }); wx += WK; } else blacks.push({ m, x: wx - BK / 2 }); }
    const fill = (m, black) => m === r0 ? "#2f7fd8" : done.includes(m) ? "#2e9d4f" : m === S.kbSel ? "#f2b632" : black ? "#1d1d1f" : "#fff";
    const lab = (m, x, w, y, black) => { const n = m - r0, on = m === r0 || done.includes(m) || m === S.kbSel;
      let t = ""; if (m === r0) t += `<text x="${x + w / 2}" y="${y + 6}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">root</text>`;
      if ((showNum || m === S.kbSel) && n >= 0 && n <= 14) t += `<text x="${x + w / 2}" y="${black ? y : y - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${black || on ? "#fff" : "#222"}">${n}</text>`;
      if (m === cur) t += `<circle cx="${x + w / 2}" cy="${y - (black ? 30 : 16)}" r="5" fill="#C2381F"/>`; return t; };
    let g = whites.map(k => `<g data-kbm="${k.m}" role="button" tabindex="0" aria-label="${KBNAME[k.m % 12]}${Math.floor(k.m / 12) - 1}"><rect x="${k.x}" y="0" width="${WK}" height="${H1}" fill="${fill(k.m)}" stroke="#333"/>${lab(k.m, k.x, WK, H1 - 10, false)}</g>`).join("");
    g += blacks.map(k => `<g data-kbm="${k.m}" role="button" tabindex="0" aria-label="${KBNAME[k.m % 12]}${Math.floor(k.m / 12) - 1}"><rect x="${k.x}" y="0" width="${BK}" height="${H2}" fill="${fill(k.m, true)}" stroke="#111"/>${lab(k.m, k.x, BK, H2 - 8, true)}</g>`).join("");
    el.innerHTML = `<svg viewBox="-1 -1 ${wx + 2} ${H1 + 2}" style="width:100%;max-width:470px;display:block;cursor:pointer" role="group" aria-label="Keyboard, C4 to B5">${g}</svg>`; }
  function spDraw(root, H, tools) { const el = root.querySelector(".spell"); if (!el) return; const kind = el.dataset.spell, K = SPK[kind], S = SPS[kind], R = S.root, T = spTask(S);
    const done = (ci, ti) => S.filled.has(ci + ":" + ti), now = (ci, ti) => T && T.cells.some(c => c[0] === ci && c[1] === ti);
    const notesOf = ci => [Object.assign({ o: 4 }, R)].concat(K.q[ci][2].map((t, ti) => done(ci, ti) ? tone(R, t[0], t[1]) : null)).filter(Boolean);
    const sym = ci => nm(R.l, R.a) + K.q[ci][1], full = ci => K.q[ci][2].every((t, ti) => done(ci, ti));
    el.querySelectorAll("[data-spm]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.spm === "1") === S.speed)));
    try { H.drawStaff(el.querySelector(".sp-staff"), { type: "score", clefs: ["treble"], time: null, vf: "C", sig: {}, bpm: 50, final: false, rowW: 680, bars: K.q.map((q, ci) => ({ t: [[{ k: notesOf(ci).map(n => nm(n.l, n.a) + n.o), d: "w", sym: sym(ci) }]] })) }); } catch (e) {}
    el.querySelector(".sp-tbl tbody").innerHTML = K.q.map((q, ci) => `<tr${q[2].some((t, ti) => now(ci, ti)) ? ' class="sp-now"' : ""}><th scope="row"><b class="sp-sym">${sym(ci)}</b> <span class="sp-q">${q[0]}</span></th><td>${nm(R.l, R.a)}</td>${q[2].map((t, ti) => `<td>${done(ci, ti) ? nm(tone(R, t[0], t[1]).l, tone(R, t[0], t[1]).a) : now(ci, ti) ? "?" : ""}</td>`).join("")}<td>${full(ci) ? `<button class="play sm" type="button" data-sppc="${ci}" aria-label="Play ${sym(ci)}">▶</button>` : ""}</td></tr>`).join("");
    spKb(el.querySelector(".sp-kb"), S, K, !!(el.querySelector("[data-spnum]") || {}).checked);
    const ask = el.querySelector(".sp-ask"), btns = el.querySelector(".sp-btns");
    if (!T) { ask.innerHTML = `<p class="sp-done"><b>All ${K.q.length} chords on ${nm(R.l, R.a)} are spelled.</b> Compare them: the root never changes; only the ${kind === "tri" ? "3rd (or 4th) and 5th" : "3rd, 5th and 7th"} do. ${S.speed ? "" : "Next time, try the <b>Speed method</b>. "}Play them, then pick another root or press <b>New random root</b> (it can also be E♭, B♭ or A♭).</p>${S.msg}`; btns.innerHTML = ""; el.querySelector("[data-sprand]").style.display = ""; return; }
    const t = T.t, letter = (R.l + t[0]) % 7, want = tone(R, t[0], t[1]), opts = [];
    const add = (l, a) => { if (a < -2 || a > 2 || opts.some(o => o.l === l && o.a === a)) return; opts.push({ l, a }); };
    [-1, 0, 1, want.a].forEach(a => add(letter, a));
    [(letter + 6) % 7, (letter + 1) % 7].forEach(l => { const a = ((SPC[letter] + want.a - SPC[l] + 18) % 12) - 6; if (Math.abs(a) <= 1) add(l, a); });   // the same key, spelled with a neighboring letter
    const pcOf = o => SPC[o.l] + o.a + (o.l < R.l ? 12 : 0); opts.sort((x, y) => pcOf(x) - pcOf(y));
    const lets = SPL.repeat(2).slice(R.l, R.l + t[0] + 1).split("").join("–");
    const who = T.cells.map(c => `<b>${sym(c[0])}</b>`), list = who.length > 1 ? who.slice(0, -1).join(", ") + (who.length > 2 ? "," : "") + " and " + who[who.length - 1] : who[0];
    const lead = S.speed ? `<b>Speed method:</b> ${list} ${who.length > 2 ? "all have" : who.length === 2 ? "both have" : "has"} a <b>${t[2]}</b> above ${nm(R.l, R.a)} (${t[1]} half steps), so ${who.length > 1 ? "they share the same note. Fill them in at once." : "it gets this note."}`
      : `${list} (${K.q[T.cells[0][0]][0]}): the <b>${t[2]}</b> above ${nm(R.l, R.a)}, <b>${t[1]} half steps</b> up.`;
    ask.innerHTML = `<p class="sp-step">${lead} ${kind === "tri" ? `Which note is it? (Hint: count the letters, ${lets}.)` : `Its letter is ${SPL[letter]} (${lets}); which ${SPL[letter]}, or is it another note?`}</p>${S.msg}`;
    const ob = o => `<button class="play" type="button" data-spn="${o.l},${o.a}">${SPL[o.l]}${SACC[o.a]}</button>`;
    if (kind === "tri") {   // every pitch name to choose from: all seven letters as flats, naturals and sharps (and the double flat or sharp when the answer needs one)
      const rows = [-1, 0, 1]; if (Math.abs(want.a) === 2) rows.push(want.a); rows.sort((x, y) => x - y);
      btns.innerHTML = rows.map(a => `<div class="sp-row" role="group" aria-label="${{ "-2": "Double flats", "-1": "Flats", 0: "Naturals", 1: "Sharps", 2: "Double sharps" }[a]}">${[0, 1, 2, 3, 4, 5, 6].map(l => ob({ l, a })).join("")}</div>`).join("");
    } else btns.innerHTML = opts.map(ob).join("");
  }
  function spWire(root, H, tools) { const el = root.querySelector(".spell"); if (!el) return; const kind = el.dataset.spell, K = SPK[kind]; if (!SPS[kind]) spState(kind);
    const redraw = () => spDraw(root, H, tools), S = () => SPS[kind];
    const chordMidi = ci => { const R = S().root; return [Object.assign({ o: 4 }, R)].concat(K.q[ci][2].filter((t, ti) => S().filled.has(ci + ":" + ti)).map(t => tone(R, t[0], t[1]))).map(n => H.midi(H.parse(nm(n.l, n.a) + n.o))); };
    const kbHit = k => { const s = S(), m = +k.dataset.kbm, R = Object.assign({ o: 4 }, s.root), n = m - midiOf(R); s.kbSel = m;
      tools.play({ chords: [[m]], gap: .5, dur: .5 });
      el.querySelector(".sp-kbsay").innerHTML = n === 0 ? `That's the root, ${nm(R.l, R.a)}.` : n > 0 ? `${KBNAME[m % 12]} is <b>${n} half step${n === 1 ? "" : "s"}</b> above ${nm(R.l, R.a)}.` : `That key is below the root; count up from ${nm(R.l, R.a)}.`;
      spKb(el.querySelector(".sp-kb"), s, K, !!el.querySelector("[data-spnum]").checked); };
    el.querySelector(".sp-kb").addEventListener("click", e => { const k = e.target.closest("[data-kbm]"); if (k) kbHit(k); });
    el.querySelector(".sp-kb").addEventListener("keydown", e => { const k = e.target.closest("[data-kbm]"); if (k && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); kbHit(k); } });
    el.querySelector("[data-spnum]").addEventListener("change", () => spKb(el.querySelector(".sp-kb"), S(), K, el.querySelector("[data-spnum]").checked));
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const s = S();
      if (b.dataset.spm != null) { spState(kind, s.root, b.dataset.spm === "1"); redraw(); return; }
      if (b.dataset.spn != null) { const T = spTask(s); if (!T) return; const t = T.t, n = tone(s.root, t[0], t[1]), [gl, ga] = b.dataset.spn.split(",").map(Number);
        const sem = ((SPC[gl] + ga - SPC[s.root.l] - s.root.a) % 12 + 12) % 12;
        if (gl === n.l && ga === n.a) { s.kbSel = null; T.cells.forEach(c => s.filled.add(c[0] + ":" + c[1])); s.k++;
          const fin = [...new Set(T.cells.map(c => c[0]))].filter(ci => K.q[ci][2].every((x, ti) => s.filled.has(ci + ":" + ti)));
          s.msg = `<p class="sp-ok">Yes, ${nm(n.l, n.a)}${T.cells.length > 1 ? ` in all ${T.cells.length}` : ""}.${fin.map(ci => ` <b>${nm(s.root.l, s.root.a)}${K.q[ci][1]}</b> = ${[s.root].concat(K.q[ci][2].map(x => tone(s.root, x[0], x[1]))).map(x => nm(x.l, x.a)).join("–")}.`).join("")}</p>`;
          if (fin.length) tools.play({ chords: fin.map(chordMidi), gap: 1, dur: .9 });
          if (!spTask(s)) s.sets++; }
        else if (gl !== n.l) s.msg = `<p class="sp-no">${nm(gl, ga)} ${sem === t[1] ? "is the right key, but" : "is " + sem + " half steps up, and"} a ${t[2].split(" ")[1]} above ${SPL[s.root.l]} has to use the letter ${SPL[n.l]}.</p>`;
        else s.msg = `<p class="sp-no">${nm(gl, ga)} is ${sem} half steps above ${nm(s.root.l, s.root.a)}, not ${t[1]}. ${sem < t[1] ? "Raise it." : "Lower it."}</p>`;
        redraw(); return; }
      if (b.dataset.sppc != null) { tools.play({ chords: [chordMidi(+b.dataset.sppc)], gap: 1, dur: 1.2 }); return; }
      if (b.hasAttribute("data-spplay")) { tools.play({ chords: K.q.map((_, ci) => chordMidi(ci)), gap: 1.1, dur: .9 }); return; }
      if (b.hasAttribute("data-sprand")) { const cur = S().root; let r; do { r = ROOTS_RAND[Math.floor(Math.random() * ROOTS_RAND.length)]; } while (r.l === cur.l && r.a === cur.a); spState(kind, r); const sel = el.querySelector("[data-spr]");
        sel.innerHTML = ROOTS_NAT.map(x => `<option value="${x.l},0"${x.l === r.l && !r.a ? " selected" : ""}>${nm(x.l, 0)}</option>`).join("") + (r.a ? `<option value="${r.l},${r.a}" selected>${nm(r.l, r.a)}</option>` : ""); redraw(); return; } });
    el.querySelector("[data-spr]").addEventListener("change", e => { const [l, a] = e.target.value.split(",").map(Number); spState(kind, { l, a }); redraw(); });
    redraw(); }
  // ----- identify a triad, step by step -----
  const IDQ = [["major", "", 4, 7, 2], ["minor", "m", 3, 7, 2], ["diminished", "°", 3, 6, 2], ["augmented", "+", 4, 8, 2], ["sus4", "sus4", 5, 7, 3]];
  const ID = { c: null, stage: 0, msg: "", right: 0, tries: 0, first: true };
  function idNew() { const r = ROOTS_RAND.concat([{ l: 3, a: 1 }])[Math.floor(Math.random() * 11)], q = IDQ[Math.floor(Math.random() * IDQ.length)];
    const t3 = tone(r, q[4], q[2]), t5 = tone(r, 4, q[3]), tones = [r, t3, t5], rot = Math.floor(Math.random() * 3);
    let dn = 4 * 7 + 2, upper = [];   // close position from E4 up, starting on a random chord tone, so the notes aren't stacked root-3rd-5th
    for (let i = 0; i < 3; i++) { const t = tones[(rot + i) % 3]; while (((dn % 7) + 7) % 7 !== t.l) dn++; upper.push(nm(t.l, t.a) + Math.floor(dn / 7)); dn++; }
    ID.c = { r, q, tones, upper, bass: nm(r.l, r.a) + 3 }; ID.stage = 0; ID.msg = ""; ID.first = true; }
  const dnOfName = s => +s.slice(-1) * 7 + SPL.indexOf(s[0]);
  const idHTML = () => `<div class="toy" id="idt"><h3>Try it: identify the triad, step by step</h3>
      <div class="staff id-staff" aria-hidden="true"></div><p class="id-names"></p>
      <div class="id-ask" aria-live="polite"></div><div class="sp-btns id-btns" role="group" aria-label="Answer choices"></div>
      <div class="toy-row"><button class="play" type="button" data-idplay>▶ Play</button><button class="play" type="button" data-idnew>New chord</button><span class="small id-score"></span></div></div>`;
  function idDraw(root, H) { const el = root.querySelector("#idt"); if (!el) return; if (!ID.c) idNew(); const c = ID.c, R = c.r, q = c.q, rn = nm(R.l, R.a);
    try { H.drawStaff(el.querySelector(".id-staff"), { type: "grand", vf: "C", sig: {}, cols: [{ t: c.upper, b: [c.bass], sym: ID.stage >= 3 ? rn + q[1] : "?" }], syms: true }); } catch (e) {}
    el.querySelector(".id-names").innerHTML = `Notes, bottom to top: <b>${[c.bass].concat(c.upper).map(s => s.replace(/-?\d$/, "")).join(", ")}</b>`;
    el.querySelector(".id-score").textContent = ID.tries ? `${ID.right} of ${ID.tries} right the first time` : "";
    const ask = el.querySelector(".id-ask"), btns = el.querySelector(".id-btns"), names = [...new Set(c.tones.map(t => nm(t.l, t.a)))];
    const stack = c.tones.map(t => nm(t.l, t.a)).join("–");
    if (ID.stage === 0) { ask.innerHTML = `<p><b>Step 1: find the root.</b> Ignore octaves and doublings and stack the notes in 3rds (every other letter: ${"C E G B D F A".split(" ").join("–")}…). If they won't stack, look for a 4th where the 3rd should be: a sus4. Which note is the root?</p>${ID.msg}`;
      btns.innerHTML = names.slice().sort().map(n => `<button class="play" type="button" data-idr="${n}">${n}</button>`).join(""); }
    else if (ID.stage === 1) { ask.innerHTML = `<p class="sp-ok">The root is <b>${rn}</b>: ${q[0] === "sus4" ? `${rn}–${nm(c.tones[1].l, c.tones[1].a)}–${nm(c.tones[2].l, c.tones[2].a)} has a 4th, not a 3rd, above the root` : `stacked, the notes are ${stack}`}.</p><p><b>Step 2: the note above the root</b> (${nm(c.tones[1].l, c.tones[1].a)}). How far is it above ${rn}?</p>${ID.msg}`;
      btns.innerHTML = [["3", "minor 3rd (3 half steps)"], ["4", "major 3rd (4 half steps)"], ["5", "perfect 4th (5 half steps)"]].map(([v, l]) => `<button class="play" type="button" data-id3="${v}">${l}</button>`).join(""); }
    else if (ID.stage === 2) { ask.innerHTML = `<p class="sp-ok">${nm(c.tones[1].l, c.tones[1].a)} is ${q[2] === 4 ? "a major 3rd" : q[2] === 3 ? "a minor 3rd" : "a perfect 4th"} above ${rn}.</p><p><b>Step 3: the 5th</b> (${nm(c.tones[2].l, c.tones[2].a)}). How far is it above ${rn}?</p>${ID.msg}`;
      btns.innerHTML = [["6", "diminished 5th (6 half steps)"], ["7", "perfect 5th (7 half steps)"], ["8", "augmented 5th (8 half steps)"]].map(([v, l]) => `<button class="play" type="button" data-id5="${v}">${l}</button>`).join(""); }
    else if (ID.stage === 3) { ask.innerHTML = `<p class="sp-ok">${nm(c.tones[2].l, c.tones[2].a)} is ${q[3] === 7 ? "a perfect 5th" : q[3] === 6 ? "a diminished 5th" : "an augmented 5th"} above ${rn}.</p><p><b>Step 4: name it.</b> Put the two together: what kind of chord is it?</p>${ID.msg}`;
      btns.innerHTML = IDQ.map(x => `<button class="play" type="button" data-idq="${x[0]}">${x[0]}</button>`).join(""); }
    else { ask.innerHTML = `<p class="sp-done"><b>${rn}${q[1]}</b>, ${rn} ${q[0]}: ${stack}. ${ID.first ? "Every step right the first time!" : ""} Press <b>New chord</b> for another.</p>`; btns.innerHTML = ""; } }
  function idWire(root, H, tools) { const el = root.querySelector("#idt"); if (!el) return; const redraw = () => idDraw(root, H);
    const miss = t => { ID.first = false; ID.msg = `<p class="sp-no">${t}</p>`; redraw(); }, next = () => { ID.stage++; ID.msg = ""; if (ID.stage === 4) { ID.tries++; if (ID.first) ID.right++; } redraw(); };
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const c = ID.c; if (!c) return; const rn = nm(c.r.l, c.r.a);
      if (b.dataset.idr) b.dataset.idr === rn ? next() : miss(`Not ${b.dataset.idr}. Try stacking from each note: from the root, the other two notes are a 3rd (or a 4th) and a 5th above.`);
      else if (b.dataset.id3) +b.dataset.id3 === c.q[2] ? next() : miss(`Count the half steps from ${rn} up to ${nm(c.tones[1].l, c.tones[1].a)} on a keyboard: it's ${c.q[2]}.`);
      else if (b.dataset.id5) +b.dataset.id5 === c.q[3] ? next() : miss(`Count the half steps from ${rn} up to ${nm(c.tones[2].l, c.tones[2].a)}: it's ${c.q[3]}.`);
      else if (b.dataset.idq) b.dataset.idq === c.q[0] ? next() : miss(`Check the table: ${c.q[2] === 5 ? "a 4th instead of a 3rd is sus4" : (c.q[2] === 4 ? "major 3rd" : "minor 3rd") + " + " + (c.q[3] === 7 ? "perfect 5th" : c.q[3] === 6 ? "diminished 5th" : "augmented 5th")}.`);
      else if (b.hasAttribute("data-idplay")) tools.play({ chords: [[c.bass].concat(c.upper).map(s => H.midi(H.parse(s)))], gap: 1, dur: 1.4 });
      else if (b.hasAttribute("data-idnew")) { idNew(); redraw(); } });
    redraw(); }
  const TRIAD_SPELL = { title: "Spelling triads, step by step", kick: "Four triads (and sus4) on one root", render: (H, k, U) => `<p>To spell a triad, take every other letter from the root (F–A–C), then pick the accidental that gives each note the right number of half steps. Spell the four triads (and the sus4) on F, side by side, and watch which notes change.</p>
      <p><b>Speed method:</b> the chords share intervals, so several can be filled in at once. Major and augmented both have a <b>major 3rd</b>; minor and diminished both have a <b>minor 3rd</b>; major, minor and sus4 all have a <b>perfect 5th</b>. Only three notes are left: the 4th of the sus4, the diminished 5th and the augmented 5th. Choose <b>Speed method</b> in the tool to work this way.</p>
      ${spHTML("tri")}
      <p class="lnote">A 3rd always uses the letter two above the root, and a 5th the letter four above, whatever the accidentals: F–A–C, F–A♭–C, F–A♭–C♭, F–A–C♯. That is why C♭ (not B) is the 5th of F diminished.</p>`
      + H.check("F diminished is spelled…", "F–A♭–C♭", ["F–G♯–B", "F–A♭–B", "F–A–C♭"], "Letters F–A–C (every other letter), then a minor 3rd (A♭) and a diminished 5th (C♭)."),
    after: (root, H, k, tools) => spWire(root, H, tools) };
  const TRIAD_VOICE = { title: "Closed and open voicings", kick: "How close together the notes are", render: (H, k, U) => `<p>The same three notes can be spaced in different ways. The way a chord's notes are arranged, from bottom to top, is its <b>voicing</b>.</p>
      <ul class="pp-cards ly-cards"><li><div><b>Closed voicing</b> (also called close position)<p>The notes are packed as tightly as they go: between any two neighboring notes there is no room for another note of the chord, and the whole chord fits within an octave. C–E–G, E–G–C and G–C–E are all closed.</p></div></li>
      <li><div><b>Open voicing</b> (open position)<p>The notes are spread out: between at least two neighbors there is room for another chord tone, so the chord spans more than an octave. C–G–E (C3, G3, E4) leaves out the E between C and G, and the C between G and E.</p></div></li></ul>
      ${tfig(H, U, [[["C4", "E4", "G4"], "C"], [["E4", "G4", "C5"], "C"], [["C4", "G4", "E5"], "C"], [["E4", "C5", "G5"], "C"]], "C major four ways: closed (C–E–G), closed with E on the bottom (E–G–C), open (C–G–E) and open (E–C–G). The notes are the same; only the spacing changes.")}
      <p><b>How to tell:</b> look at each pair of neighboring notes. If another chord tone would fit between them, the voicing is open; if not, it is closed.</p>
      <p><b>How they sound:</b> closed voicings are compact and blend into one block of sound; they sit well in the right hand at the piano and in guitar chord shapes. Open voicings sound fuller and more spacious, and they keep low notes from getting muddy, so choirs, string sections and pianists' left hands use them a lot, especially low on the keyboard.</p>
      <p class="lnote">Voicing doesn't change the chord's name or its quality. Which note is on the <b>bottom</b> (the bass) is a different question: that is the chord's inversion, covered in Understanding Inversions and Figures.</p>`
      + H.check("C3–G3–E4 is…", "an open voicing of C major", ["a closed voicing of C major", "an E minor chord", "a sus4 chord"], "C, E and G are all there, so it's C major. Between C3 and G3 there's room for the E, so the voicing is open.") };
  const SEVENTH_SPELL = { title: "Spelling seventh chords, step by step", kick: "Five seventh chords on one root", render: (H, k, U) => `<p>A seventh chord is a triad plus a <b>7th</b>: every other letter from the root (F–A–C–E), each with the accidental that gives the right number of half steps. Spell the five common seventh chords on F, side by side.</p>
      <p><b>Speed method:</b> the major seventh and dominant seventh share a <b>major 3rd</b>; the minor, half-diminished and fully diminished sevenths share a <b>minor 3rd</b>; the major, dominant and minor sevenths share a <b>perfect 5th</b>, and the two diminished kinds a <b>diminished 5th</b>; the dominant, minor and half-diminished sevenths share a <b>minor 7th</b>. That leaves just the major 7th and the diminished 7th. Choose <b>Speed method</b> in the tool to fill them in that way.</p>
      ${spHTML("sev")}
      <p class="lnote">The 7th always uses the letter just below the root's letter: on F it's some kind of E (E, E♭ or E𝄫). A major 7th is a half step below the root; a minor 7th is a whole step below it.</p>`
      + H.check("F half-diminished seventh (Fø7) is spelled…", "F–A♭–C♭–E♭", ["F–A♭–C–E♭", "F–A♭–B–E♭", "F–A♭–C♭–E𝄫"], "A diminished triad (F–A♭–C♭) plus a minor 7th (E♭)."),
    after: (root, H, k, tools) => spWire(root, H, tools) };
  // ----- Interactive: change a chord's quality by raising or lowering its 3rd, 5th (and 7th) -----
  const QC_TRI = { "4,7": ["major", ""], "3,7": ["minor", "m"], "3,6": ["diminished", "°"], "4,8": ["augmented", "+"] };
  const QC_SEV = { "4,7,11": ["major seventh", "△7"], "4,7,10": ["dominant seventh", "7"], "3,7,10": ["minor seventh", "m7"], "3,6,10": ["half-diminished seventh", "ø7"], "3,6,9": ["fully diminished seventh", "°7"],
    "3,7,11": ["minor-major seventh", "m(△7)"], "4,8,10": ["augmented seventh", "+7"], "4,8,11": ["augmented major seventh", "+△7"] };
  const QC_PART = [["3rd", 2, 3, 4], ["5th", 4, 6, 8], ["7th", 6, 9, 11]];   // name, letter steps, lowest and highest half steps allowed
  const QC_ROOTS = ROOTS_NAT.concat([{ l: 2, a: -1 }, { l: 6, a: -1 }, { l: 5, a: -1 }, { l: 3, a: 1 }]);
  const QCS = {};
  const qcName = (kind, semis) => (kind === "tri" ? QC_TRI : QC_SEV)[semis.join(",")] || null;
  const QC_IV = { 2: "diminished 3rd", 3: "minor 3rd", 4: "major 3rd", 5: "augmented 3rd" };
  const qcGaps = semis => semis.map((x, i) => x - (i ? semis[i - 1] : 0));   // the stacked 3rds, in half steps
  // the chord as a stack of 3rds: each block is as tall as its half steps, with a line for every half step
  function qcStack(semis, tones, q, rn) {
    const U = 17, gaps = qcGaps(semis), tot = semis[semis.length - 1], H0 = tot * U + 24, X = 44, W = 84, y = st => H0 - 12 - st * U;
    const fill = g => g === 4 ? "#e8913a" : g === 3 ? "#4a90d9" : "#9a948d", name = n => nm(n.l, n.a);
    let svg = "", acc = 0;
    gaps.forEach((g, i) => { const y0 = y(acc + g), h = g * U;
      svg += `<rect x="${X}" y="${y0}" width="${W}" height="${h}" rx="3" fill="${fill(g)}" stroke="#231d19" stroke-width="1.5"/>`;
      for (let k = 1; k < g; k++) svg += `<line x1="${X + 4}" x2="${X + W - 4}" y1="${y0 + k * U}" y2="${y0 + k * U}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="3 3"/>`;
      svg += `<text x="${X + W + 8}" y="${y0 + h / 2 + 5}" class="qc-lab">${QC_IV[g] || g + " half steps"} <tspan class="qc-n">(${g})</tspan></text>`;
      acc += g; });
    [0].concat(semis).forEach((st, i) => svg += `<text x="${X - 10}" y="${y(st) + 5}" text-anchor="end" class="qc-tone">${name(tones[i])}</text><line x1="${X - 6}" x2="${X}" y1="${y(st)}" y2="${y(st)}" stroke="#231d19"/>`);
    const P5 = { 6: "diminished 5th", 7: "perfect 5th", 8: "augmented 5th" }[semis[1]] || "";
    svg += `<path d="M${X + W + 128} ${y(0)} h6 V${y(semis[1])} h-6" fill="none" stroke="#5f5650"/><text x="${X + W + 140}" y="${(y(0) + y(semis[1])) / 2 + 4}" class="qc-lab sm">${P5}</text>`;
    const desc = gaps.map((g, i) => `${QC_IV[g] || g + " half steps"} from ${name(tones[i])} to ${name(tones[i + 1])}`).join(", then ");
    return `<svg viewBox="0 0 ${X + W + 236} ${H0}" class="qc-svg" role="img" aria-label="${q ? `${rn}${q[1]}, ${rn} ${q[0]}` : "Not a named chord"}: ${desc}; root to 5th, ${P5}.">${svg}</svg>
      <p class="qc-name">${q ? `<b>${rn}${q[1]}</b> ${q[0]}` : "?"}</p>`;
  }
  function qcHTML(kind) { const S = QCS[kind] || (QCS[kind] = { root: { l: 0, a: 0 }, semis: kind === "tri" ? [4, 7] : [4, 7, 10], msg: "" });
    return `<div class="toy qc" id="qc-${kind}" data-qc="${kind}"><h3>Try it: raise and lower to change the chord</h3>
      <p class="small" style="margin:0 0 6px">Raise (♯) or lower (♭) a note a half step and watch the 3rds change size (major 3rd = 4 half steps, minor 3rd = 3). The letters stay; only the accidentals change.</p>
      <div class="toy-row"><label>Root <select data-qcr aria-label="Root">${QC_ROOTS.map(r => `<option value="${r.l},${r.a}"${r.l === S.root.l && r.a === S.root.a ? " selected" : ""}>${nm(r.l, r.a)}</option>`).join("")}</select></label><button class="play" type="button" data-qcplay>▶ Play</button></div>
      <div class="qc-grid"><div class="qc-stack"></div><div class="qc-side"><div class="qc-ctl" role="group" aria-label="Raise or lower a chord tone"></div><div class="qc-kb"></div></div></div>
      <p class="qc-say" aria-live="polite"></p></div>`; }
  function qcDraw(root, H, kind) { const el = root.querySelector("#qc-" + kind); if (!el) return; const S = QCS[kind], R = Object.assign({ o: 4 }, S.root);
    const tones = [R].concat(S.semis.map((se, i) => tone(R, QC_PART[i][1], se))), q = qcName(kind, S.semis), rn = nm(R.l, R.a);
    el.querySelector(".qc-stack").innerHTML = qcStack(S.semis, tones, q, rn);
    // a move is allowed only if it makes another named chord: triads stack only major and minor 3rds (no augmented 3rd on a minor 3rd, for example)
    const why = [];
    el.querySelector(".qc-ctl").innerHTML = S.semis.map((se, i) => { const P = QC_PART[i], n = tones[i + 1];
      const ok = d => { const t = S.semis.slice(); t[i] += d; if (t[i] >= P[2] && t[i] <= P[3] && qcName(kind, t)) return true;
        const was = qcGaps(S.semis), bad = qcGaps(t).map((g, j) => [g, j]).find(([g, j]) => g !== was[j] && (g < 3 || g > 4)), nm3 = g => QC_IV[g] ? (/^[aeiou]/.test(QC_IV[g]) ? "an " : "a ") + QC_IV[g] : `a gap of ${g} half step${g === 1 ? "" : "s"}`;
        if (bad) why.push(`${d > 0 ? "Raising" : "Lowering"} the ${P[0]} would make ${nm3(bad[0])} above the ${bad[1] ? QC_PART[bad[1] - 1][0] : "root"}.`);
        return false; };
      const lo = ok(-1), hi = ok(1);
      return `<div class="qc-row"><span class="qc-part">${P[0]}</span><button class="play sm" type="button" data-qcd="${i},-1" ${lo ? "" : "disabled"} aria-label="Lower the ${P[0]}" title="Lower the ${P[0]}">♭</button><b class="qc-note">${nm(n.l, n.a)}</b><button class="play sm" type="button" data-qcd="${i},1" ${hi ? "" : "disabled"} aria-label="Raise the ${P[0]}" title="Raise the ${P[0]}">♯</button></div>`; }).reverse().join("")
      + (() => {   // the root moves too: the other notes stay where they are, so every interval above the root changes
        const okR = d => { const a = S.root.a + d, t = S.semis.map(x => x - d); if (Math.abs(a) > 1) return false; if (t.every((x, i) => x >= QC_PART[i][2] && x <= QC_PART[i][3]) && qcName(kind, t)) return true;
          const was = qcGaps(S.semis), g = qcGaps(t)[0], bad = g !== was[0] && (g < 3 || g > 4) ? g : null, nm3 = x => QC_IV[x] ? (/^[aeiou]/.test(QC_IV[x]) ? "an " : "a ") + QC_IV[x] : `a gap of ${x} half steps`;
          why.push(`${d > 0 ? "Raising" : "Lowering"} the root would make ${bad ? nm3(bad) + " up to the 3rd" : t[1] !== S.semis[1] ? `a ${t[1]}-half-step 5th` : "a chord that isn't one of these"}.`);
          return false; };
        const lo = okR(-1), hi = okR(1);
        return `<div class="qc-row"><span class="qc-part">root</span><button class="play sm" type="button" data-qcd="r,-1" ${lo ? "" : "disabled"} aria-label="Lower the root" title="Lower the root">♭</button><b class="qc-note">${rn}</b><button class="play sm" type="button" data-qcd="r,1" ${hi ? "" : "disabled"} aria-label="Raise the root" title="Raise the root">♯</button></div>`; })()
      + (why.length ? `<details class="small qc-why"><summary>Why are some buttons off?</summary>${kind === "tri" ? "Triads stack only major and minor 3rds. " : "Only moves that make one of the eight seventh chords are on. "}${why.join(" ")}</details>` : "");
    const ms = tones.map(midiOf), isB = m => [1, 3, 6, 8, 10].includes(m % 12), WK = 26, BK = 16; let whites = [], blacks = [], wx = 0;
    for (let m = 60; m <= 83; m++) { if (!isB(m)) { whites.push({ m, x: wx }); wx += WK; } else blacks.push({ m, x: wx - BK / 2 }); }
    const col = (m, b) => m === ms[0] ? "#2f7fd8" : ms.includes(m) ? "#2e9d4f" : b ? "#1d1d1f" : "#fff";
    el.querySelector(".qc-kb").innerHTML = `<svg viewBox="-1 -1 ${wx + 2} 80" style="width:100%;max-width:300px;display:block" aria-hidden="true">${whites.map(k => `<rect x="${k.x}" y="0" width="${WK}" height="78" fill="${col(k.m)}" stroke="#333"/>`).join("")}${blacks.map(k => `<rect x="${k.x}" y="0" width="${BK}" height="48" fill="${col(k.m, true)}" stroke="#111"/>`).join("")}</svg>`;
    el.querySelector(".qc-say").innerHTML = (S.msg ? S.msg + " " : "") + (q ? `<b>${rn}${q[1]}</b>, ${rn} ${q[0]}: ${tones.map(n => nm(n.l, n.a)).join("–")}.` : `<b>${tones.map(n => nm(n.l, n.a)).join("–")}</b> isn't one of the ${kind === "tri" ? "four triads" : "named seventh chords"}. Move a note back.`); }
  function qcWire(root, H, tools, kind) { const el = root.querySelector("#qc-" + kind); if (!el) return; const S = QCS[kind];
    const play = () => { const R = Object.assign({ o: 4 }, S.root); tools.play({ chords: [[R].concat(S.semis.map((se, i) => tone(R, QC_PART[i][1], se))).map(midiOf)], gap: 1, dur: 1.1 }); };
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.qcd && b.dataset.qcd[0] === "r") { const d = +b.dataset.qcd.split(",")[1], R0 = nm(S.root.l, S.root.a), before = qcName(kind, S.semis);
        S.root = { l: S.root.l, a: S.root.a + d }; S.semis = S.semis.map(x => x - d); const R1 = nm(S.root.l, S.root.a), after = qcName(kind, S.semis);
        const sel = el.querySelector("[data-qcr]"), v = `${S.root.l},${S.root.a}`; if (sel) { if (![...sel.options].some(o => o.value === v)) sel.insertAdjacentHTML("beforeend", `<option value="${v}">${R1}</option>`); sel.value = v; }
        S.msg = `${d > 0 ? "Raising" : "Lowering"} the root (${R0} → ${R1}) turned <b>${R0}${before[1]}</b> into <b>${R1}${after[1]}</b>: the other notes stayed put, so every interval above the root changed.`; qcDraw(root, H, kind); play(); return; }
      if (b.dataset.qcd) { const [i, d] = b.dataset.qcd.split(",").map(Number), R = Object.assign({ o: 4 }, S.root), before = qcName(kind, S.semis), old = tone(R, QC_PART[i][1], S.semis[i]);
        S.semis[i] += d; const now = tone(R, QC_PART[i][1], S.semis[i]), rn = nm(R.l, R.a);
        const after = qcName(kind, S.semis), verb = d > 0 ? "Raising" : "Lowering";
        S.msg = before && after ? `${verb} the ${QC_PART[i][0]} (${nm(old.l, old.a)} → ${nm(now.l, now.a)}) turned <b>${rn}${before[1]}</b> into <b>${rn}${after[1]}</b>.` : `${d > 0 ? "Raised" : "Lowered"} the ${QC_PART[i][0]}: ${nm(old.l, old.a)} → ${nm(now.l, now.a)}.`; qcDraw(root, H, kind); play(); return; }
      if (b.hasAttribute("data-qcplay")) play(); });
    el.querySelector("[data-qcr]").addEventListener("change", e => { const [l, a] = e.target.value.split(",").map(Number); S.root = { l, a }; S.semis = kind === "tri" ? [4, 7] : [4, 7, 10]; S.msg = ""; qcDraw(root, H, kind); play(); });
    qcDraw(root, H, kind); }
  const withQC = (st, kind) => Object.assign({}, st, { render: (H, k, U) => st.render(H, k, U) + qcHTML(kind), after: (root, H, k, tools) => { if (st.after) st.after(root, H, k, tools); qcWire(root, H, tools, kind); } });
  // ----- Inversions and Figures lesson: both triads and seventh chords -----
  const SLASH = { title: "Slash chords", kick: "Inversions in chord symbols", render: (H, k, U) => `<p>Chord symbols show inversions with a <b>slash</b>: the chord comes first, and the letter after the slash is the <b>bass note</b>.</p>
      ${tbl("Figures and symbols side by side", ["Chord and position", "Figure over the bass", "Chord symbol", "Bass note"], [["C, root position", "(none)", C("C"), "C"], ["C, 1st inversion", F(6), C("C/E"), "E"], ["C, 2nd inversion", F(6, 4), C("C/G"), "G"], ["Am, 1st inversion", F(6), C("Am/C"), "C"], ["G7, root position", F(7), C("G7"), "G"], ["G7, 1st inversion", F(6, 5), C("G7/B"), "B"], ["G7, 2nd inversion", F(4, 3), C("G7/D"), "D"], ["G7, 3rd inversion", F(4, 2), C("G7/F"), "F"]])}
      <p>A slash chord can also put a note that isn't in the chord in the bass, like ${C("D/C")} (a D major triad over a C bass) or a pedal point under changing chords. Figures describe intervals above a bass; chord symbols just say what to play.</p>
      <h3>Try it</h3>${slHTML()}`
      + H.check("What does Am/C mean?", "an A minor triad with C in the bass (first inversion)", ["an A minor chord followed by C", "a C chord over an A bass", "A minor with an added C"], "The letter after the slash is the bass note; C is the 3rd of A minor.")
      + H.check("What does G7/B mean?", "a G dominant 7th chord with B in the bass (first inversion)", ["a G7 chord followed by B", "G7 with an added B", "a B chord over G"], "The letter after the slash is the bass note."),
    after: (root, H, k, tools) => slWire(root, Object.assign({ H }, tools)) };
  const PARTS = {
    triads: { intro: { kick: "The building blocks of harmony", html: "<p>Triads, three-note chords built in 3rds, are the basic building blocks of harmony in almost every style, from hymns to rock to film music. Building a triad on any note and recognizing its quality opens the way to reading chord symbols, accompanying a song and writing original progressions.</p><p>This lesson covers the four triad qualities and sus4 chords, their symbols, how to spell them step by step, how melodies use chord tones, and quick ways to identify triads.</p>" }, key: "silverapps-triads-v2", steps: [withQC(byTitle("Triads"), "tri"), byTitle("Suspended chords (sus4)"), TRIAD_SYM0, TRIAD_SPELL, TRIAD_VOICE, TRIAD_MEL, TRIAD_ONE, TRIAD_ID0],
      from: ["Triads", "Suspended chords (sus4)", "Chord symbols and slash chords", "Spelling triads", "Closed and open voicings", "Melodies and chords", "One melody note, many chords", "Identifying chords fast"],
      skip: /seventh|7th|G7|ø7|°7|B♭|7\/|\/|invers|figure|figured|in the bass|six-four|6-4/i,
      more: [{ t: "Triads", q: "Spell an F minor triad.", a: "F–A♭–C", w: ["F–A–C", "F–A♭–C♭", "F–G–C"], hint: "Minor: a minor 3rd and a perfect 5th above the root.", why: "F up a minor 3rd is A♭; up a perfect 5th is C." },
        { t: "Triads", q: "A major triad is built from…", a: "a major 3rd with a minor 3rd on top", w: ["two major 3rds", "a minor 3rd with a major 3rd on top", "two minor 3rds"], hint: "Check the table of four triad qualities.", why: "C–E is a major 3rd and E–G a minor 3rd." },
        { t: "Suspended chords (sus4)", q: "Which chord replaces its 3rd with a perfect 4th?", a: "sus4", w: ["sus2", "augmented", "diminished"], hint: "The name says what's held over.", why: "Sus4: root, perfect 4th, perfect 5th." },
        { t: "Chord symbols and slash chords", q: "The chord symbol B° means…", a: "B–D–F, a diminished triad", w: ["B–D♯–F♯, a major triad", "B–D–F♯, a minor triad", "B♭–D–F, a major triad"], hint: "° means diminished: two minor 3rds.", why: "B diminished: B, a minor 3rd up (D), a diminished 5th up (F)." },
        { t: "Chord symbols and slash chords", q: "A chord symbol that is just a letter, like E♭, means…", a: "a major triad on that root", w: ["a minor triad", "a single note, with no chord", "a seventh chord"], hint: "Minor adds an m.", why: "A letter alone is a major triad: E♭–G–B♭." },
        { t: "Identifying chords fast", q: "C, A♭ and E♭, in any order. What triad is it?", a: "A♭ major", w: ["C minor", "E♭ major", "A♭ minor"], hint: "Stack them in 3rds first.", why: "Stacked: A♭–C–E♭. A♭ to C is a major 3rd, so A♭ major." },
        { t: "Closed and open voicings", q: "In a closed voicing of a triad…", a: "no other chord tone fits between neighboring notes", w: ["the root is always on top", "the notes span more than an octave", "one chord tone is left out"], hint: "Packed as tightly as they go.", why: "Closed: the three notes sit as close together as possible, within an octave (C–E–G, E–G–C, G–C–E)." },
        { t: "Closed and open voicings", q: "G3–D4–B4 is…", a: "an open voicing of G major", w: ["a closed voicing of G major", "a B minor triad", "a D major triad"], hint: "Is there room for a chord tone between G3 and D4?", why: "G, B and D make G major; the B fits between G3 and D4, so the voicing is open." },
        { t: "Spelling triads", q: "What is the 5th of an E♭ minor triad?", a: "B♭", w: ["A♯", "B", "C"], hint: "Five letters up from E, then a perfect 5th.", why: "E–F–G–A–B: the letter is B; a perfect 5th above E♭ is B♭ (E♭–G♭–B♭)." },
        { t: "Spelling triads", q: "Why is the 3rd of A♭ major written C and not B♯?", a: "A 3rd always uses the letter two above the root: A–B–C", w: ["B♯ is not a real note", "C is easier to read", "Major chords never use sharps"], hint: "Letters first, then accidentals.", why: "A♭–C–E♭: every other letter. B♯ sounds the same as C but is the wrong letter for a 3rd." },
        { t: "Melodies and chords", q: "While a C major chord sounds, a melody can use…", a: "C, E or G, in any order and any octave", w: ["only C", "only the note in the bass", "any note of the C major scale on strong beats"], hint: "Root, 3rd and 5th of the chord.", why: "Any chord tone fits: C, E or G, and the melody can move among them." },
        { t: "One melody note, many chords", q: "The melody note G could be the 3rd of which chord?", a: "E minor", w: ["G major", "C major", "D minor"], hint: "Count down a 3rd from G.", why: "A 3rd below G is E; E–G–B is E minor." },
        { t: "One melody note, many chords", q: "Why can one melody note be harmonized in several ways?", a: "It can be the root, the 3rd or the 5th of different chords", w: ["Because every chord contains every note", "Only if the note is the tonic", "Because the melody note must always be the root"], hint: "Think of the chords that contain the note.", why: "C, for example, is the root of C, the 3rd of Am and the 5th of F." },
        { t: "FIGX", q: "A triad in second inversion is figured…", a: "6/4", w: ["6", "4/3", "nothing"], hint: "Triads: nothing, 6, 6-4.", why: "The 5th is in the bass, so the root is a 4th above it and the 3rd a 6th above it: six-four." },
        { t: "FIGX", q: "F major with C in the bass is written…", a: "F/C", w: ["C/F", "Fsus4", "C7"], hint: "The letter after the slash is the bass.", why: "C is the 5th of F, so F/C is F major in second inversion." },
        { t: "FIGX", q: "A triad with its 5th in the bass is in…", a: "second inversion", w: ["first inversion", "root position", "third inversion"], hint: "Root, 3rd, 5th in the bass: root position, first, second.", why: "5th in the bass: second inversion (C/G)." }] },
    sevenths: { intro: { kick: "One more 3rd", html: "<figure class=\"lfig\"><div class=\"lvideo\"><iframe src=\"https://wcupa.hosted.panopto.com/Panopto/Pages/Embed.aspx?id=b4c2e89b-c0fa-472f-8acf-b528015b7cae&amp;autoplay=false&amp;offerviewer=true&amp;showtitle=true&amp;showbrand=false&amp;captions=true&amp;interactivity=all\" title=\"Why Seventh Chords? (video)\" loading=\"lazy\" allow=\"autoplay; fullscreen\" allowfullscreen></iframe></div><figcaption><b>Why seventh chords?</b> Start here: a short video on what a seventh adds to a chord, then work through the steps below.</figcaption></figure><p>Add one more 3rd on top of a triad and the result is a seventh chord. Sevenths give harmony extra tension and color: the dominant seventh pulls strongly toward home, while major and minor sevenths give jazz and R&amp;B much of their smooth sound.</p><p>This lesson covers the common seventh-chord qualities, their symbols, how to spell them step by step and how to identify them quickly. It builds on Understanding Triads.</p>" }, key: "silverapps-sevenths-v2", steps: [withQC(byTitle("Seventh chords"), "sev"), MORE7, SEVENTH_SYM0, SEVENTH_SPELL, SEVENTH_ID0],
      from: ["Seventh chords", "Three more seventh chords", "Chord symbols and slash chords", "Spelling seventh chords", "Identifying chords fast"],
      keep: /seventh|7|ø|°7/i,   // from the shared steps, only the questions about seventh chords
      skip: /\/|invers|figure|in the bass/i,
      more: [{ t: "Three more seventh chords", q: "A minor triad with a major 7th is a…", a: "minor-major seventh", w: ["minor seventh", "major seventh", "half-diminished seventh"], hint: "Name the triad, then the 7th.", why: "Minor triad + major 7th: Cm(△7), C–E♭–G–B." },
        { t: "Three more seventh chords", q: "C–E–G♯–B♭ is a…", a: "augmented seventh", w: ["dominant seventh", "augmented major seventh", "half-diminished seventh"], hint: "Look at the 5th first.", why: "An augmented triad (C–E–G♯) plus a minor 7th (B♭): C+7, also written C7(♯5)." },
        { t: "FIGX", q: "Dm7 with C in the bass is in…", a: "third inversion", w: ["second inversion", "first inversion", "root position"], hint: "C is which member of D–F–A–C?", why: "C is the 7th of Dm7; the 7th in the bass is third inversion (Dm7/C, figured 4/2)." },
        { t: "FIGX", q: "Only seventh chords have a third inversion because…", a: "they have a 4th chord member (the 7th) that can be in the bass", w: ["triads can't be inverted", "the 7th is always on top", "third inversion needs a sus4"], hint: "Count the chord members.", why: "Root, 3rd, 5th, 7th: four possible bass notes, so four positions." },
        { t: "Spelling seventh chords", q: "What is the 7th of B♭△7?", a: "A", w: ["A♭", "B", "G♯"], hint: "A major 7th is a half step below the root.", why: "Seven letters up from B is A; a major 7th above B♭ is A (B♭–D–F–A)." },
        { t: "Spelling seventh chords", q: "Spell G°7 (fully diminished seventh).", a: "G–B♭–D♭–F♭", w: ["G–B♭–D♭–F", "G–B♭–D♭–E", "G–B–D–F"], hint: "A diminished triad plus a diminished 7th.", why: "G–B♭–D♭ is diminished; a diminished 7th above G is F♭ (letter F, three half steps below G)." },
        { t: "Chord symbols and slash chords", q: "What notes does C7 stand for?", a: "C–E–G–B♭, a dominant seventh", w: ["C–E–G–B, a major seventh", "C–E♭–G–B♭, a minor seventh", "C–E–G plus B"], hint: "A plain 7 is the dominant seventh.", why: "C7 is a major triad plus a minor 7th: B♭." },
        { t: "Chord symbols and slash chords", q: "Which symbol means a C major seventh chord?", a: "C△7 (or Cmaj7)", w: ["C7", "Cm7", "C+7"], hint: "Look for the triangle or maj.", why: "△7 or maj7 means a major 7th (B) over a major triad." },
        { t: "Chord symbols and slash chords", q: "Cø7 is also written…", a: "Cm7♭5", w: ["C°7", "Cm7", "C7♭9"], hint: "A minor seventh with a lowered 5th.", why: "Half-diminished: C–E♭–G♭–B♭, a minor 7th chord with a ♭5." },
        { t: "Identifying chords fast", q: "B, D, F and A♭, in any order. What is it?", a: "B fully diminished seventh (B°7)", w: ["B half-diminished seventh (Bø7)", "D minor seventh (Dm7)", "G dominant seventh (G7)"], hint: "Measure the 7th above B.", why: "B–D–F is diminished, and A♭ is a diminished 7th above B: B°7." },
        { t: "Identifying chords fast", q: "E, G♯, B and D, stacked in 3rds. What is it?", a: "E7 (dominant seventh)", w: ["E△7 (major seventh)", "Em7 (minor seventh)", "G♯ø7 (half-diminished)"], hint: "Major triad, then which 7th?", why: "E–G♯–B is major, and D is a minor 7th above E: dominant seventh." },
        { t: "Seventh chords", q: "Spell a D dominant seventh chord.", a: "D–F♯–A–C", w: ["D–F♯–A–C♯", "D–F–A–C", "D–F♯–A♯–C"], hint: "A major triad plus a minor 7th.", why: "D major triad D–F♯–A plus a minor 7th, C." }] },
    figures: { intro: { kick: "What's in the bass", html: "<p>Chords don't always have their root in the bass. Putting the 3rd, 5th or 7th in the bass (an inversion) changes how a chord sounds and lets bass lines move smoothly. Musicians show inversions in two ways: figured-bass numbers in classical analysis, and slash chords such as C/E on lead sheets.</p><p>This lesson covers inversions of triads and seventh chords, slash chords, figures, accidentals in figures, and quick ways to identify chords in any position.</p>" }, key: "silverapps-invfig-v1", steps: [TRIAD_INV, SEVENTH_INV, SLASH, TRIAD_FIG, SEVENTH_FIG, byTitle("Accidentals in figures"), byTitle("Identifying chords fast"), byTitle("How first-inversion chords are used"), byTitle("How second-inversion chords are used"), byTitle("How third-inversion chords are used")],
      from: ["Inversions", "Inversions of seventh chords", "Chord symbols and slash chords", "Figures", "Figures for seventh chords", "Accidentals in figures", "Identifying chords fast"],
      more: [] }
  };
  const ALL = PARTS;
  const P = ALL[part];
  if (part === "figures") {   // its own extra questions are the inversion, figure and slash questions written for the old Triads and Seventh Chords lessons
    const FIGT = { "A triad in second inversion is figured…": "Figures", "F major with C in the bass is written…": "Chord symbols and slash chords", "A triad with its 5th in the bass is in…": "Inversions", "Dm7 with C in the bass is in…": "Inversions of seventh chords", "Only seventh chords have a third inversion because…": "Inversions of seventh chords" };
    P.more = ALL.triads.more.concat(ALL.sevenths.more).filter(q => q.t === "FIGX").map(q => Object.assign({}, q, { t: FIGT[q.q] }));
  } else P.more = P.more.filter(q => q.t !== "FIGX");
  const oldTitle = s => (all[s - 1] || {}).title;
  const quiz = bank.filter(q => P.from.includes(oldTitle(q.s)) && !(P.skip && P.skip.test(q.q + " " + q.a)) && (!P.keep || oldTitle(q.s) === "Seventh chords" || P.keep.test(q.q + " " + q.a))).map(q => Object.assign({}, q, { s: P.from.indexOf(oldTitle(q.s)) + 1 }))
    .concat(P.more.map(q => Object.assign({ s: P.from.indexOf(q.t) + 1 }, q, { t: undefined })));
  window.FAM = Object.assign({}, FULL, { key: P.key, lesson: { intro: P.intro, steps: P.steps } });
  window.FAM.quiz = quiz;
};

figSplit("sevenths");
