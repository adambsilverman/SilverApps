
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
  // ===== What a Conductor Does (Orchestration): beat patterns, preparation and release, fermatas, expressive gesture, leading
  // the ensemble, choral and instrumental conductors, the film studio, and the jazz band. Two toys: an animated beat-pattern
  // viewer, and a "conduct the ensemble" chorale that follows the student's taps (tempo, gesture size = dynamics, fermatas, cutoffs).
  // The chorale is original. =====
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const HC = () => window.__harm && window.__harm.H;

  // ---------- beat patterns: the ictus points (x, y in a 100 × 80 box; the "beat plane" is near y = 62) ----------
  const PAT = {
    "1": { name: "1 (one beat per bar)", beats: 1, pts: [[50, 64]], dir: ["down"] },
    "2": { name: "2 (2/4, 2/2, fast 6/8)", beats: 2, pts: [[50, 64], [62, 58]], dir: ["down", "up (a small rebound to the right, then up)"] },
    "3": { name: "3 (3/4, 3/8)", beats: 3, pts: [[50, 64], [80, 58], [56, 30]], dir: ["down", "right (out)", "up"] },
    "4": { name: "4 (4/4)", beats: 4, pts: [[50, 64], [24, 58], [80, 59], [56, 30]], dir: ["down", "left (in)", "right (out)", "up"] },
    "5a": { name: "5 as 3 + 2 (5/4)", beats: 5, pts: [[50, 64], [32, 59], [16, 56], [80, 59], [56, 30]], dir: ["down", "left", "further left", "right", "up"] },
    "5b": { name: "5 as 2 + 3 (5/4)", beats: 5, pts: [[50, 64], [24, 58], [68, 60], [86, 56], [56, 30]], dir: ["down", "left", "right", "further right", "up"] },
    "6": { name: "6 (slow 6/8, German style)", beats: 6, pts: [[50, 64], [36, 60], [20, 57], [66, 61], [84, 57], [56, 30]], dir: ["down", "left", "further left", "right", "further right", "up"] },
  };
  // the baton's path from ictus i to ictus i+1: a rebound up from the ictus, then a fall into the next one
  function seg(P, i, size) {
    const pts = P.pts.map(([x, y]) => [50 + (x - 50) * size, 64 - (64 - y) * size]), a = pts[i], b = pts[(i + 1) % pts.length], last = i === pts.length - 1;
    if (P.beats === 1) return { a, b, c1: [a[0] + 6 * size, a[1] - 40 * size], c2: [b[0] - 6 * size, b[1] - 40 * size] };
    if (last) return { a, b, c1: [a[0] - 2 * size, a[1] - 8 * size], c2: [b[0], b[1] - 40 * size] };   // from the upbeat straight down into beat 1
    if (i + 1 === pts.length - 1 && P.beats > 2) return { a, b, c1: [a[0] - (a[0] - b[0]) * .05, a[1] - 14 * size], c2: [b[0] + (a[0] - b[0]) * .3, b[1] + 12 * size] };   // rising to the upbeat
    return { a, b, c1: [a[0] + (b[0] - a[0]) * .25, a[1] - 10 * size], c2: [b[0] - (b[0] - a[0]) * .25, b[1] - 7 * size] };   // rebound, then across into the next ictus
  }
  const bez = (s, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * s.a[k] + 3 * u * u * t * s.c1[k] + 3 * u * t * t * s.c2[k] + t * t * t * s.b[k]); };
  function patSVG(id, o = {}) {
    const P = PAT[id], size = o.size || 1, d = P.pts.map((_, i) => { const s = seg(P, i, size); return `${i ? "" : `M${s.a.join(" ")}`} C${s.c1.join(" ")} ${s.c2.join(" ")} ${s.b.join(" ")}`; }).join(" ");
    const pts = P.pts.map((_, i) => seg(P, i, size).a);
    return `<svg viewBox="0 0 100 80" class="cd-svg" role="img" aria-label="Beat pattern in ${esc(P.name)}: ${P.dir.map((x, i) => `beat ${i + 1} ${x}`).join(", ")}" ${o.id ? `id="${o.id}"` : ""}>
      <line x1="6" x2="94" y1="66" y2="66" class="cd-plane"/><path d="${d}" class="cd-path"/>
      ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="2.2" class="cd-ict"/><text x="${p[0] + (i === 0 ? 3.5 : p[0] < 50 ? -6 : 3.5)}" y="${p[1] + (i === P.beats - 1 && P.beats > 1 ? -3 : 9)}" class="cd-num">${i + 1}</text>`).join("")}
      ${o.dot ? `<circle r="3.4" class="cd-dot" cx="${pts[0][0]}" cy="${pts[0][1]}"/>` : ""}</svg>`;
  }

  // ---------- toy 1: the beat-pattern viewer (an animated baton tip with a click on each ictus) ----------
  const BV = { pat: "4", bpm: 72, style: "legato", size: 1, on: false, raf: 0, ac: null, T0: 0, last: -1, sub: false };
  function bvHTML() {
    return `<div class="cd-bv" id="cdBV"><div class="cd-stage">${patSVG(BV.pat, { size: BV.size, dot: true, id: "cdBVs" })}<p class="cd-count" id="cdCount" aria-hidden="true"></p></div>
      <div class="toy-row"><button type="button" class="play" data-cd="bv" aria-pressed="${BV.on}"><span aria-hidden="true">${BV.on ? "■" : "▶"} </span>${BV.on ? "Stop" : "Start the baton"}</button>
      </div>
      <div class="toy-row cd-pats" role="group" aria-label="Pattern">${[["1", "one beat a bar"], ["2", "2/4, 2/2"], ["3", "3/4"], ["4", "4/4"], ["5a", "5 as 3 + 2"], ["5b", "5 as 2 + 3"], ["6", "slow 6/8"]].map(([id, sub]) => `<button type="button" class="cd-patb" data-cdpat="${id}" aria-pressed="${id === BV.pat}" title="${esc(PAT[id].name)}"><b>${id.replace(/[ab]$/, "")}</b><small>${sub}</small></button>`).join("")}</div>
      <div class="toy-row"><label>Tempo <input type="range" id="cdBpm" min="40" max="160" step="4" value="${BV.bpm}"> <span id="cdBpmV">${BV.bpm}</span></label>
        <label>Style <select id="cdSty"><option value="legato"${BV.style === "legato" ? " selected" : ""}>legato (smooth)</option><option value="marcato"${BV.style === "marcato" ? " selected" : ""}>marcato (heavy)</option><option value="staccato"${BV.style === "staccato" ? " selected" : ""}>staccato (light, stopping)</option></select></label>
        <label>Size <select id="cdSize"><option value=".55"${BV.size === .55 ? " selected" : ""}>small (piano)</option><option value="1"${BV.size === 1 ? " selected" : ""}>medium (mezzo)</option><option value="1.3"${BV.size === 1.3 ? " selected" : ""}>large (forte)</option></select></label>
        <label><input type="checkbox" id="cdSub"${BV.sub ? " checked" : ""}> Click subdivisions</label></div>
      <p class="lnote" id="cdBVt">${esc(bvText())}</p></div>`;
  }
  function bvText() { const P = PAT[BV.pat]; return `${P.name}: ${P.dir.map((x, i) => `${i + 1} ${x}`).join(", ")}. ${BV.style === "legato" ? "Legato: the baton never stops; the ictus is felt, not hit." : BV.style === "marcato" ? "Marcato: the baton speeds into each ictus and rebounds firmly." : "Staccato: a quick, small flick to each ictus, then a stop until the next."} ${BV.size > 1 ? "A large pattern asks for a loud sound." : BV.size < 1 ? "A small pattern asks for a soft sound." : ""}`; }
  // progress (0–1) along the path from one ictus to the next, reaching 1 exactly on the beat
  const ease = (f, sty) => sty === "staccato" ? (f < .22 ? .42 * Math.pow(f / .22, .6) : f < .78 ? .42 : .42 + .58 * Math.pow((f - .78) / .22, 2))   // flick up, stop, drop onto the beat
    : sty === "marcato" ? f * f * (1.6 - .6 * f)                                                                                                  // speeds into the ictus
    : f - Math.sin(2 * Math.PI * f) / (2 * Math.PI) * .35;                                                                                         // smooth
  // the clicks are scheduled ahead on the audio clock, and the tip is drawn from that same clock (less the output latency), so they stay together
  const BVN = 240;   // beats scheduled per run (minutes at any tempo); a new run starts when it ends
  function bvSchedule() {
    const H = HC(); if (!H) return; const P = PAT[BV.pat], beat = 60 / BV.bpm, ev = [];
    for (let n = 0; n < BVN; n++) { const i = n % P.beats; ev.push([0, n * beat, .05, i === 0 ? 1 : .6, i === 0 ? "clickHi" : "click"]); if (BV.sub) ev.push([0, (n + .5) * beat, .04, .35, "click"]); }
    BV.ac = null; H.play({ ev }, (t, ac) => { BV.ac = ac; BV.T0 = t; BV.last = -1; });
  }
  function bvNow() { const ac = BV.ac; if (!ac) return null; return ac.currentTime - (ac.outputLatency || ac.baseLatency || 0) - BV.T0; }
  function bvTick() {
    if (!BV.on) return; const P = PAT[BV.pat], beat = 60 / BV.bpm, t = bvNow();
    const sEl = document.getElementById("cdBVs"), dot = sEl && sEl.querySelector(".cd-dot"); if (!dot) { BV.on = false; const H = HC(); if (H) H.play({ ev: [] }); return; }   // the step changed: stop the clicks
    if (t != null && t >= 0) {
      if (t > (BVN - 1) * beat) bvSchedule();
      const n = Math.floor(t / beat), f = t / beat - n, i = n % P.beats;
      // during beat i the tip travels from ictus i (where it was on the click) toward ictus i + 1
      const q = bez(seg(P, i, BV.size), Math.min(1, ease(f, BV.style)));
      dot.setAttribute("cx", q[0].toFixed(2)); dot.setAttribute("cy", q[1].toFixed(2));
      if (n !== BV.last) { BV.last = n; const c = document.getElementById("cdCount"); if (c) c.textContent = String(i + 1); }
    }
    BV.raf = requestAnimationFrame(bvTick);
  }
  function bvRedraw() { const el = document.getElementById("cdBV"); if (!el) return; const a = document.activeElement, id = a && a.id, dc = a && a.dataset && a.dataset.cd; el.outerHTML = bvHTML(); const b = id ? document.getElementById(id) : dc ? document.querySelector(`[data-cd="${dc}"]`) : null; if (b) b.focus({ preventScroll: true }); }
  function bvStart() { BV.on = true; BV.last = -1; bvRedraw(); bvSchedule(); cancelAnimationFrame(BV.raf); BV.raf = requestAnimationFrame(bvTick); }
  function bvStop() { BV.on = false; cancelAnimationFrame(BV.raf); const H = HC(); if (H) H.play({ ev: [] }); bvRedraw(); }
  let bvT = 0; const bvRestart = () => { if (!BV.on) return; clearTimeout(bvT); bvT = setTimeout(bvSchedule, 120); };   // a new pattern, tempo or subdivision restarts the clicks on beat 1

  // ---------- the beat, annotated: the 2 pattern with a moving baton tip and labels that light up ----------
  const BD = { on: false, bpm: 60, raf: 0, t0: 0, ph: "" };
  function bdHTML() {
    const P = PAT["2"], d = P.pts.map((_, i) => { const g = seg(P, i, 1); return `${i ? "" : `M${g.a.join(" ")}`} C${g.c1.join(" ")} ${g.c2.join(" ")} ${g.b.join(" ")}`; }).join(" ");
    return `<figure class="cd-fig cd-bd" id="cdBD"><svg viewBox="0 24 100 52" class="cd-svg" role="img" aria-label="The 2 pattern, annotated: the preparation falls into beat 1, the ictus is the low point on the beat plane, and the rebound bounces up toward beat 2, a smaller bounce; then the baton rises to prepare beat 1 again.">
      <line x1="4" x2="96" y1="66" y2="66" class="cd-plane"/><text x="96" y="71" class="cd-ann sm" text-anchor="end">beat plane</text>
      <path d="${d}" class="cd-path"/>
      <g class="cd-lab" data-ph="prep"><line x1="27" y1="37" x2="49.5" y2="41"/><text x="4" y="36" class="cd-ann">preparation</text></g>
      <g class="cd-lab" data-ph="ictus"><line x1="30" y1="71" x2="48" y2="65"/><text x="4" y="73" class="cd-ann">ictus</text></g>
      <g class="cd-lab" data-ph="rebound"><line x1="71" y1="45" x2="56.5" y2="53"/><text x="72" y="45" class="cd-ann">rebound</text></g>
      ${P.pts.map((pt, i) => `<circle cx="${pt[0]}" cy="${pt[1]}" r="2.2" class="cd-ict"/><text x="${pt[0] + (i ? 3.5 : -1.5)}" y="${pt[1] + (i ? 0 : 9)}" class="cd-num">${i + 1}</text>`).join("")}
      <circle r="3.4" class="cd-dot" cx="50" cy="64"/></svg>
      <figcaption><span class="cd-bdnow" aria-live="off">The 2 pattern: watch the tip fall into each beat and bounce out of it.</span></figcaption>
      <div class="toy-row" style="justify-content:center"><button type="button" class="play" data-cd="bd" aria-pressed="${BD.on}">${BD.on ? "■ Stop" : "▶ Start"}</button>
        <label>Tempo <input type="range" id="cdBdBpm" min="40" max="140" step="2" value="${BD.bpm}"> <span id="cdBdV">${BD.bpm}</span> beats per minute</label></div></figure>`;
  }
  const BD_TXT = { ictus: "Ictus: the beat itself, the low point on the beat plane.", rebound: "Rebound: the bounce up out of the beat.", prep: "Preparation: the motion into the next beat, telling the players when it will land." };
  function bdTick(now) {
    if (!BD.on) return; const el = document.getElementById("cdBD"); if (!el) { if (!BD.miss) BD.miss = now; if (now - BD.miss > 1500) { BD.on = false; return; } BD.raf = requestAnimationFrame(bdTick); return; } BD.miss = 0;
    const beat = 60 / BD.bpm, t = Math.max(0, (now - BD.t0) / 1000), n = Math.floor(t / beat), f = t / beat - n, i = n % 2, P = PAT["2"];
    const q = bez(seg(P, i, 1), Math.min(1, ease(f, "legato"))), dot = el.querySelector(".cd-dot"); dot.setAttribute("cx", q[0].toFixed(2)); dot.setAttribute("cy", q[1].toFixed(2));
    const ph = f < .12 ? "ictus" : (i === 0 || f < .35) ? "rebound" : "prep";
    if (ph !== BD.ph) { BD.ph = ph; el.querySelectorAll(".cd-lab").forEach(g => g.classList.toggle("on", g.dataset.ph === ph)); el.querySelectorAll(".cd-ict").forEach((c, k) => c.classList.toggle("on", ph === "ictus" && k === i));
      const nw = el.querySelector(".cd-bdnow"); if (nw) nw.textContent = (ph === "ictus" ? `Beat ${i + 1}. ` : "") + BD_TXT[ph]; }
    BD.raf = requestAnimationFrame(bdTick);
  }
  function bdStart() { BD.on = true; BD.ph = ""; BD.t0 = performance.now(); bdRedraw(); cancelAnimationFrame(BD.raf); BD.raf = requestAnimationFrame(bdTick); }
  function bdStop() { BD.on = false; cancelAnimationFrame(BD.raf); bdRedraw(); }
  function bdRedraw() { const el = document.getElementById("cdBD"); if (!el) return; const f = document.activeElement && (document.activeElement.id || (document.activeElement.dataset && document.activeElement.dataset.cd)); el.outerHTML = bdHTML(); const b = f ? (document.getElementById(f) || document.querySelector(`[data-cd="${f}"]`)) : null; if (b) b.focus({ preventScroll: true }); }
  const bdAuto = () => setTimeout(() => { if (!BD.on && document.getElementById("cdBD") && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) bdStart(); }, 60);

  // ---------- conducting with a camera: the hand's motion is tracked from the video, and its low points are the beats ----------
  // Everything happens in the browser: the video is never recorded or sent anywhere.
  const CAM = { on: false, stream: null, video: null, cv: null, prev: null, y: null, vy: 0, top: null, low: null, down: 0, downN: 0, lastMove: 0, lastBeat: 0, raf: 0, x: null, err: "", sens: 2 };
  async function camStart() {
    try {
      CAM.stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240, facingMode: "user" }, audio: false });
      CAM.video = document.createElement("video"); CAM.video.muted = true; CAM.video.playsInline = true; CAM.video.srcObject = CAM.stream; await CAM.video.play();
      CAM.cv = document.createElement("canvas"); CAM.cv.width = 64; CAM.cv.height = 48; CAM.prev = null; CAM.y = null; CAM.top = CAM.low = null; CAM.down = CAM.downN = 0; CAM.on = true; CAM.err = "";
      cdRender(); cancelAnimationFrame(CAM.raf); CAM.raf = requestAnimationFrame(camTick);
    } catch (e) { CAM.on = false; CAM.err = "The camera couldn't start. Allow camera access for this page, or keep tapping the pad."; cdRender(); }
  }
  function camStop() { CAM.on = false; cancelAnimationFrame(CAM.raf); if (CAM.stream) CAM.stream.getTracks().forEach(t => t.stop()); CAM.stream = null; cdRender(); }
  function camTick(now) {
    if (!CAM.on) return; if (!document.getElementById("cdCO")) { camStop(); return; }
    const W = 64, Hh = 48, g = CAM.cv.getContext("2d", { willReadFrequently: true });
    g.save(); g.translate(W, 0); g.scale(-1, 1); g.drawImage(CAM.video, 0, 0, W, Hh); g.restore();   // mirrored, like a mirror
    const px = g.getImageData(0, 0, W, Hh).data, gray = new Uint8Array(W * Hh);
    for (let k = 0; k < W * Hh; k++) gray[k] = (px[4 * k] * 3 + px[4 * k + 1] * 6 + px[4 * k + 2]) / 10;
    if (CAM.prev) {
      // the center of the pixels that changed a lot; small flickers and lighting changes are ignored
      let n = 0, sx = 0, sy = 0;
      for (let k = 0; k < W * Hh; k++) if (Math.abs(gray[k] - CAM.prev[k]) > 30) { n++; sx += k % W; sy += (k / W) | 0; }
      const need = [0, 2.2, 1.6, 1.15][CAM.sens] || 1.6;   // sensitivity: how big a down-and-up a beat has to be
      if (n > 18) {
        const x = sx / n, y = sy / n, py = CAM.y == null ? y : CAM.y; CAM.x = CAM.x == null ? x : CAM.x * .5 + x * .5; CAM.y = py * .5 + y * .5;
        const vy = CAM.y - py;
        if (CAM.top == null) CAM.top = CAM.y;
        if (vy > .15) { CAM.down += vy; CAM.downN++; if (CAM.y > (CAM.low == null ? -1 : CAM.low)) CAM.low = CAM.y; }   // falling toward the beat
        else if (vy < -.35 && CAM.downN >= 3) {   // it was falling for a few frames and now clearly bounces up: the low point was the beat
          const drop = CAM.low - CAM.top, gap = now - CAM.lastBeat;
          if (drop > Hh * .12 * need && gap > 330 && !CD.done && now - (CD.cutAt || 0) > 900) {
            const size = Math.max(.1, Math.min(1, drop / (Hh * .6)));
            CAM.lastBeat = now; CAM.n = (CAM.n || 0) + 1; window.__cdCamBeats = CAM.n; CD.size = size; flashRing(.5 + size); cdBeat(size);
          }
          CAM.down = 0; CAM.downN = 0; CAM.top = CAM.y; CAM.low = null;
        }
        if (vy < -.15) { CAM.top = Math.min(CAM.top, CAM.y); CAM.down = 0; CAM.downN = 0; CAM.low = null; }
      } else if (now - CAM.lastMove > 600) { CAM.top = CAM.y; CAM.down = 0; CAM.downN = 0; CAM.low = null; }   // still: start fresh
      if (n > 18) CAM.lastMove = now;
    }
    CAM.prev = gray;
    const pv = document.getElementById("cdCam");
    if (pv) { const c = pv.getContext("2d"); c.save(); c.translate(pv.width, 0); c.scale(-1, 1); c.drawImage(CAM.video, 0, 0, pv.width, pv.height); c.restore();
      if (CAM.x != null) { c.fillStyle = "#e8573f"; c.beginPath(); c.arc(CAM.x / W * pv.width, CAM.y / Hh * pv.height, 7, 0, 7); c.fill(); }
      if (now - CAM.lastBeat < 160) { c.strokeStyle = "#ffd800"; c.lineWidth = 6; c.strokeRect(3, 3, pv.width - 6, pv.height - 6); } }
    CAM.raf = requestAnimationFrame(camTick);
  }
  function flashRing(sc) { const pad = document.getElementById("cdPad"), ring = document.getElementById("cdRing"); if (!pad || !ring) return; ring.style.left = "50%"; ring.style.top = "60%"; ring.style.setProperty("--s", sc); ring.classList.remove("go"); void ring.offsetWidth; ring.classList.add("go"); }
  // ---------- toy 2: conduct the ensemble — an original chorale in three phrases, each ending with a fermata ----------
  // [soprano, alto, tenor, bass] for every beat; fermata on beats 8, 16 and 24
  const CHO = [
    ["E4", "C4", "G3", "C3"], ["F4", "C4", "A3", "F3"], ["G4", "C4", "G3", "E3"], ["A4", "C4", "A3", "F3"], ["G4", "E4", "C4", "C3"], ["F4", "D4", "B3", "G2"], ["E4", "C4", "G3", "C3"], ["D4", "B3", "G3", "G2"],
    ["G4", "E4", "C4", "C3"], ["A4", "F4", "C4", "F3"], ["B4", "G4", "D4", "G3"], ["C5", "G4", "E4", "C3"], ["B4", "G4", "D4", "B2"], ["A4", "E4", "C4", "A2"], ["G4", "D4", "B3", "G2"], ["A4", "E4", "C4", "A2"],
    ["E4", "C4", "G3", "C3"], ["D4", "B3", "G3", "B2"], ["C4", "A3", "E3", "A2"], ["E4", "C4", "G3", "E3"], ["F4", "C4", "A3", "F3"], ["E4", "C4", "G3", "G2"], ["D4", "B3", "F3", "G2"], ["C4", "G3", "E3", "C3"]];
  const FERM = [7, 15, 23], DYN = [["mp", .55], ["f", 1], ["p", .35]];   // per phrase: marking, target gesture size (0–1)
  const CD = { i: -1, prep: false, taps: [], sizes: [], held: [], cut: [], size: .6, lastXY: null, travel: 0, done: false, msg: "" };
  const dynOf = i => DYN[Math.min(2, Math.floor(Math.max(0, i) / 8))];
  function cdStop() { const H = HC(); if (H) H.play({ ev: [] }); if (!CD.prep || CD.done) return; CD.done = true; CD.stopped = true; CD.msg = ""; if (CAM.on) camStop(); else cdRender(); }
  function cdReset() { Object.assign(CD, { i: -1, prep: false, taps: [], sizes: [], held: [], cut: [], lastXY: null, travel: 0, done: false, stopped: false, msg: "" }); Object.assign(CAM, { top: null, low: null, down: 0, downN: 0, lastBeat: performance.now() }); const H = HC(); if (H) H.play({ ev: [] }); }
  function cdBeat(size) {
    const H = HC(); if (!H || CD.done) return; const now = performance.now();
    if (!CD.prep) { CD.prep = true; CD.taps = [now]; CD.msg = "Preparation beat. The ensemble breathes, and comes in on your next beat."; cdRender(); return; }
    // a beat after a cutoff that wasn't at a fermata still counts; after the last chord, nothing more
    CD.i++; CD.taps.push(now); CD.sizes.push(size);
    if (CD.i >= CHO.length) { CD.i = CHO.length - 1; CD.done = true; cdRender(); return; }
    const vel = .2 + .75 * Math.min(1, size), ch = CHO[CD.i];
    H.play({ ev: ch.map((x, v) => [H.midi(H.parse(x)), 0, 12, vel * (v === 0 ? 1 : .8), undefined, "strings", [-.25, -.08, .08, .25][v]]) });
    CD.msg = CD.i === CHO.length - 1 ? "The last chord: hold it as long as you like, then cut off to end." : FERM.includes(CD.i) ? "Fermata: hold it as long as you like. Then cut off, or go straight on with the next beat." : ""; cdRender();
  }
  function cdCut() {
    const H = HC(); if (!H || CD.i < 0 || CD.done) return; H.play({ ev: [] }); CD.cut.push(CD.i); CD.cutAt = performance.now();
    if (CD.i >= CHO.length - 1) { CD.done = true; CD.msg = ""; if (CAM.on) camStop(); }
    else CD.msg = FERM.includes(CD.i) ? "Cut off. Give the next beat when you're ready: the ensemble waits for you." : "That cutoff stopped the music in the middle of a phrase. Give the next beat to go on.";
    cdRender();
  }
  function cdReport() {
    const iv = []; for (let k = 2; k < CD.taps.length; k++) iv.push({ d: CD.taps[k] - CD.taps[k - 1], after: k - 2 });   // after: the beat index the interval follows
    const plain = iv.filter(x => !FERM.includes(x.after)).map(x => x.d), med = plain.slice().sort((a, b) => a - b)[Math.floor(plain.length / 2)] || 0;
    const dev = plain.length ? Math.sqrt(plain.reduce((a, d) => a + (d - med) ** 2, 0) / plain.length) / med : 0;
    const ferm = FERM.filter(f => f < CHO.length - 1).map(f => { const x = iv.find(y => y.after === f); return x ? x.d / med : null; });
    const dyn = [0, 1, 2].map(p => { const s = CD.sizes.slice(p * 8, p * 8 + 8); return s.length ? s.reduce((a, b) => a + b, 0) / s.length : null; });
    const out = [];
    out.push(med ? `Your tempo: about ${Math.round(60000 / med)} beats per minute, ${dev < .08 ? "very steady" : dev < .16 ? "fairly steady" : "unsteady"} (beats varied by about ${Math.round(dev * 100)}%).` : "");
    ferm.forEach((r, k) => { if (r != null) out.push(`Fermata ${k + 1}: held ${r.toFixed(1)} times a beat${r < 1.5 ? ", barely longer than a beat; let it breathe" : r > 4 ? ", a long hold" : ""}.${CD.cut.includes(FERM[k]) ? " You cut it off before going on." : " You went straight on without a cutoff."}`); });
    const ord = dyn.every(x => x != null) ? (dyn[1] > dyn[0] && dyn[2] < dyn[0] ? "Your gestures followed the dynamics: medium for mp, large for f, small for p." : `Your gesture sizes didn't follow the dynamics (mp, f, p): average sizes ${dyn.map(x => Math.round(x * 100)).join(", ")}.`) : "";
    if (ord) out.push(ord);
    if (CD.stopped) out.push(`You stopped at bar ${Math.floor(Math.max(0, CD.i) / 4) + 1} of 6.`);
    else out.push(CD.cut.includes(CHO.length - 1) ? "You gave a final cutoff." : "The last chord had no cutoff: the ensemble is still holding it!");
    return out.filter(Boolean);
  }
  function cdHTML() {
    const pos = CD.i, [mk] = dynOf(pos < 0 ? 0 : pos);
    const beats = CHO.map((_, k) => `<span class="cd-b${k === pos ? " now" : ""}${k < pos ? " past" : ""}${FERM.includes(k) ? " ferm" : ""}${k % 4 === 0 ? " bar" : ""}" aria-hidden="true"></span>`).join("");
    const phr = DYN.map(([m], p) => `<span class="cd-ph" style="grid-column:${p * 8 + 1} / span 8"><b>${m}</b></span>`).join("");
    const camOK = navigator.mediaDevices && navigator.mediaDevices.getUserMedia, last = pos === CHO.length - 1;
    return `<div class="cd-co" id="cdCO">
      <div class="cd-tl" aria-hidden="true">${phr}${beats}</div>
      <p class="cd-st" role="status" aria-live="polite">${CD.done ? (CD.stopped ? "Stopped." : "Finished.") : !CD.prep ? "Ready: give a preparation beat to start." : pos < 0 ? "Now the first beat…" : `Beat ${pos % 4 + 1} of bar ${Math.floor(pos / 4) + 1} · phrase ${Math.floor(pos / 8) + 1} (${mk})`} ${esc(CD.msg)}</p>
      <div class="toy-row cd-ctl"><button type="button" class="pr-btn${last && !CD.done ? " cd-hot" : ""}" data-cd="cut"${CD.done ? " disabled" : ""}>Cut off</button>
        <button type="button" class="pr-btn" data-cd="stop"${CD.done || !CD.prep ? " disabled" : ""}>■ Stop</button>
        <button type="button" class="pr-btn" data-cd="again">Start over</button>
        ${camOK ? `<button type="button" class="pr-btn" data-cd="cam" aria-pressed="${CAM.on}">${CAM.on ? "Turn off the camera" : "📷 Conduct with your camera"}</button>` : ""}</div>
      ${CD.done ? `<div class="cd-rep"><h4>How it went</h4><ul>${cdReport().map(x => `<li>${esc(x)}</li>`).join("")}</ul><button type="button" class="pr-btn" data-cd="again">Conduct it again</button></div>` : ""}
      ${CAM.err ? `<p class="lnote" role="alert">${esc(CAM.err)}</p>` : ""}
      ${CAM.on ? `<div class="cd-camw"><div><canvas id="cdCam" width="240" height="180" aria-label="Your camera, mirrored. The red dot follows your moving hand." role="img"></canvas>
        <label class="lnote" style="display:block">Sensitivity <select id="cdCamS"><option value="1"${CAM.sens === 1 ? " selected" : ""}>low (big beats only)</option><option value="2"${CAM.sens === 2 ? " selected" : ""}>medium</option><option value="3"${CAM.sens === 3 ? " selected" : ""}>high</option></select></label></div><p class="lnote">Stand back so your conducting hand is in the picture, against a plain background if you can, and keep the rest of you still. Conduct the 4 pattern with clear, bouncing beats: a beat counts when your hand drops and then bounces back up, so drifting, swaying or small movements are ignored. Bigger gestures play louder. For a cutoff, press <b>Cut off</b> or C. The video stays on this device; nothing is recorded.</p></div>` : `<div class="cd-pad" id="cdPad" tabindex="0" role="button" aria-label="Conducting pad. Press Space or tap for each beat, C or Enter to cut off, Escape to stop; arrow keys change the size of your gesture." aria-describedby="cdHow">${patSVG("4", { size: 1.15 })}<span class="cd-ring" id="cdRing" aria-hidden="true"></span></div>
      <p id="cdHow" class="lnote">Tap (or click) the pad on each beat, following the 4 pattern. Tap the points far apart for a big gesture (loud), close together for a small one (soft). With a keyboard: Space for each beat, ↑ and ↓ for gesture size (now <b id="cdSz">${Math.round(CD.size * 100)}%</b>), C for a cutoff, Escape to stop.</p>`}</div>`;
  }
  function cdRender() { const el = document.getElementById("cdCO"); if (!el) return; const pad = document.activeElement && document.activeElement.id === "cdPad", dc = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.cd; el.outerHTML = cdHTML(); const f = pad ? document.getElementById("cdPad") : dc ? document.querySelector(`[data-cd="${dc}"]`) : null; if (f) f.focus({ preventScroll: true }); }
  function wire() {
    if (window.__cdWired) return; window.__cdWired = true;
    document.addEventListener("click", e => {
      const pb = e.target.closest("[data-cdpat]"); if (pb) { BV.pat = pb.dataset.cdpat; bvRedraw(); bvRestart(); const nb = document.querySelector(`[data-cdpat="${BV.pat}"]`); if (nb) nb.focus({ preventScroll: true }); return; }
      const b = e.target.closest("[data-cd]"); if (!b) return; const a = b.dataset.cd;
      if (a === "bv") { if (BV.on) bvStop(); else bvStart(); }
      else if (a === "bd") { if (BD.on) bdStop(); else bdStart(); }
      else if (a === "cam") { if (CAM.on) camStop(); else camStart(); }
      else if (a === "cut") cdCut();
      else if (a === "stop") cdStop();
      else if (a === "again") { cdReset(); cdRender(); }
    });
    document.addEventListener("change", e => { const t = e.target;
      if (t.id === "cdCamS") { CAM.sens = +t.value; return; } if (t.id === "cdPat") { BV.pat = t.value; bvRedraw(); bvRestart(); } else if (t.id === "cdSty") { BV.style = t.value; bvRedraw(); } else if (t.id === "cdSize") { BV.size = +t.value; bvRedraw(); } else if (t.id === "cdSub") { BV.sub = t.checked; bvRestart(); } });
    document.addEventListener("input", e => { if (e.target.id === "cdBdBpm") { const el = document.getElementById("cdBD"); const beat0 = 60 / BD.bpm, t = (performance.now() - BD.t0) / 1000, pos = t / beat0; BD.bpm = +e.target.value; BD.t0 = performance.now() - pos * (60 / BD.bpm) * 1000; const v = document.getElementById("cdBdV"); if (v) v.textContent = BD.bpm; return; }
      if (e.target.id === "cdBpm") { BV.bpm = +e.target.value; const v = document.getElementById("cdBpmV"); if (v) v.textContent = BV.bpm; bvRestart(); } });
    // the pad: each pointer press is a beat; the gesture size is how far apart the taps are (or how far the mouse traveled)
    document.addEventListener("pointermove", e => { const pad = e.target.closest && e.target.closest("#cdPad"); if (!pad || e.pointerType !== "mouse") return; if (CD.lastXY) CD.travel += Math.hypot(e.clientX - CD.lastXY[0], e.clientY - CD.lastXY[1]); CD.lastXY = [e.clientX, e.clientY]; });
    document.addEventListener("pointerdown", e => { const pad = e.target.closest && e.target.closest("#cdPad"); if (!pad) return; e.preventDefault(); pad.focus({ preventScroll: true });
      const r = pad.getBoundingClientRect(), dia = Math.hypot(r.width, r.height);
      let size;
      if (e.pointerType === "mouse" && CD.travel > 0) size = Math.min(1, CD.travel / (dia * .9));
      else size = CD.lastTap ? Math.min(1, Math.hypot(e.clientX - CD.lastTap[0], e.clientY - CD.lastTap[1]) / (dia * .45)) : CD.size;
      CD.lastTap = [e.clientX, e.clientY]; CD.travel = 0; CD.size = Math.max(.1, size);
      const ring = document.getElementById("cdRing"); if (ring) { ring.style.left = (e.clientX - r.left) + "px"; ring.style.top = (e.clientY - r.top) + "px"; ring.style.setProperty("--s", .5 + CD.size); ring.classList.remove("go"); void ring.offsetWidth; ring.classList.add("go"); }
      cdBeat(CD.size); });
    document.addEventListener("keydown", e => {
      if (!e.target.closest || !(e.target.closest("#cdPad") || (CAM.on && (e.key === "c" || e.key === "C" || e.key === "Escape")))) return;
      if ((e.key === " " || e.key === "Spacebar") && e.target.closest("#cdPad")) { e.preventDefault(); if (!e.repeat) cdBeat(CD.size); }
      else if (e.key === "Enter" || e.key === "c" || e.key === "C") { e.preventDefault(); cdCut(); }
      else if (e.key === "Escape") { e.preventDefault(); cdStop(); }
      else if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); CD.size = Math.max(.1, Math.min(1, CD.size + (e.key === "ArrowUp" ? .15 : -.15))); const s = document.getElementById("cdSz"); if (s) s.textContent = Math.round(CD.size * 100) + "%"; }
    });
  }

  // ---------- lesson ----------
  const fig = (svg, cap) => `<figure class="cd-fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "What a conductor does", kick: "The conductor", render: (H) => `${BIG("wave", `A conductor makes one performance out of many players, making the decisions a group can't make by vote.`)}<p>A conductor is the one musician in the ensemble who makes no sound. Their job is to turn a group of players or singers into one performance: to set and change the tempo, show where the beat is, balance the parts, cue entrances, shape dynamics and phrasing, and make the interpretive decisions that a group can't make by vote.</p>
      <p>Much of the work happens before the concert. A conductor studies the score until they can hear it in their head, decides how each passage should go, plans rehearsals, and in rehearsal listens, diagnoses, and asks for changes. In performance, the gestures remind the ensemble of everything they rehearsed and react to what is happening now.</p>
      <p>Conducting with a stick is old. In 1687 the French composer Jean-Baptiste Lully beat time by striking a heavy staff on the floor, hit his own foot, and died of the infection. The light baton held in the hand became standard in the 19th century, with conductors such as Louis Spohr and Felix Mendelssohn.</p>
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/hGwhmjqnGOY?rel=0" title="Demystifying Conducting: The Connection Between Gesture and Music (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption><i>Demystifying Conducting: The Connection Between Gesture and Music</i> (The New York Times, 2013), with Alan Gilbert, then music director of the New York Philharmonic. Watch for how each gesture connects to what you hear.</figcaption></figure>`
      + H.check("Which of these is part of a conductor's job before the concert?", "studying the score and planning rehearsals", ["tuning every instrument", "writing the program notes", "playing the hardest parts"], "In performance, the gestures recall what was rehearsed.") },
    { title: "The beat: preparation, ictus, rebound", kick: "The beat", render: (H) => `<p>Every beat a conductor gives has three parts:</p>
      <ul><li>The <b>preparation</b>: the motion before the beat, which tells the ensemble when it will arrive, how fast, how loud and in what style.</li>
      <li>The <b>ictus</b>: the exact moment of the beat, the lowest point of the motion, where the baton seems to bounce. It sits on an imaginary horizontal line, the <b>beat plane</b>.</li>
      <li>The <b>rebound</b>: the bounce after the ictus, which carries the baton toward the next beat.</li></ul>
      <p>Players watch the preparation more than the ictus: they need to see the beat coming. That's why a good conductor's motion is smooth and predictable, with speed changing in a way the eye can read.</p>`
      + (wire(), bdAuto(), bdHTML())
      + H.check("The exact point of the beat in a conductor's motion is the…", "ictus", ["rebound", "preparation", "cutoff"], "It sits on the beat plane.") },
    { title: "Beat patterns", kick: "Patterns", render: (H) => { wire(); return `<p>Each meter has a standard pattern. They all share two rules: <b>beat 1 always comes straight down</b> (the downbeat), and <b>the last beat always goes up</b> (the upbeat), preparing the next bar. In 4, beat 2 goes <b>in</b> (toward the body: left for the right hand) and beat 3 <b>out</b>; in 3, beat 2 goes out.</p>`
      + tbl("Standard beat patterns (right hand)", ["Pattern", "Used for", "Directions"], Object.values(PAT).map(p => [p.name.split(" (")[0], esc(p.name.replace(/^[^(]*\(?/, "").replace(/\)$/, "")), p.dir.map((d, i) => `${i + 1} ${d}`).join(", ")]))
      + `<p>Fast music is conducted in fewer beats (a fast 3/4 in 1, a fast 6/8 in 2), and slow music in more (a slow 4/4 subdivided, a slow 6/8 in 6). Try each pattern with the animated baton:</p>${bvHTML()}`
      + H.check("In a 4 pattern, beat 2 goes…", "in, toward the body (left for the right hand)", ["out, away from the body", "straight up", "straight down"], "Then beat 3 goes out, and beat 4 up."); } },
    { title: "Starting, stopping, and fermatas", kick: "Starting and stopping", render: (H) => `${BIG("pulse", `<b>Starting.</b> One preparatory beat, in the new tempo, is all an ensemble needs.`)}<p>The conductor breathes with it, so wind players and singers breathe too. If the music starts on beat 1, the preparation is an upbeat; if it starts on another beat, the preparation is the beat before it.</p>
      <p><b>Stopping.</b> A <b>cutoff</b> (or release) is a small loop or flick that ends on a clear point: the sound stops there. It needs its own preparation, just like an entrance.</p>
      <p><b>Fermatas.</b> A fermata (a curve over a dot) means hold the note longer than its value, as long as the conductor decides. The baton stops moving, often sustaining with a slight motion or the left hand to keep the sound alive. Then there are two choices:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Cut off</b><p>Then give a new preparation for what follows (typical when there's a rest or a breath after the fermata).</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Go on without a cutoff</b><p>The release of the fermata becomes the preparation for the next beat (when the music connects).</p></div></li></ul>
      <figure class="lfig"><video controls preload="metadata" playsinline src="assets/video/Star%20Spangled%20Fermatas.mp4" style="width:100%;height:auto;border-radius:8px;background:#000" aria-label="Lorin Maazel conducting the New York Philharmonic in Pyongyang, 2008"></video><figcaption>Lorin Maazel conducts the New York Philharmonic at &ldquo;The Pyongyang Concert&rdquo; (2008). Watch each fermata: how he holds it, how the release is prepared, and whether he cuts off or carries straight on into the next beat.</figcaption></figure>`
      + H.check("A fermata lasts…", "as long as the conductor decides", ["exactly twice the note value", "exactly one extra beat", "until the next bar line"], "There's no fixed length.") },
    { title: "Expression: size, style and the left hand", kick: "Expression", render: (H) => { wire(); return `<p>The pattern tells the ensemble where the beat is; everything else about the gesture tells them how to play.</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("wave")}</span><div><b>Size</b><p>Shows dynamics: small for soft, large for loud. A gradually growing pattern asks for a crescendo.</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Style</b><p>Shows articulation: smooth, continuous curves for legato; quick motion stopping on each point for staccato; a heavy, accelerating ictus for marcato and accents.</p></div></li><li><span class="pp-cic">${icon("arrowup")}</span><div><b>Height</b><p>A pattern close to the body feels intimate; a high one feels intense.</p></div></li><li><span class="pp-cic">${icon("hand")}</span><div><b>The left hand</b><p>Doesn't mirror the right. It cues entrances, shows dynamics (palm down to quiet, palm up to grow), shapes phrases and sustains fermatas.</p></div></li><li><span class="pp-cic">${icon("mic")}</span><div><b>The face and eyes</b><p>Eye contact before a cue, breathing with the singers or winds, and an expression that matches the music.</p></div></li></ul>
      <p>Try the same pattern in each style and size:</p>${bvHTML()}`
      + H.check("Mirroring the right hand with the left is generally avoided because…", "the left hand is needed for cues, dynamics and phrasing", ["it's physically impossible", "orchestras forbid it", "it makes the beat slower"], "Each hand has its own job."); } },
    { title: "Leading the ensemble", kick: "Leadership", render: (H) => `${BIG("hand", `Conducting is leadership as much as gesture.`)}<p>A conductor:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("spark")}</span><div><b>Knows the score</b><p>Better than anyone in the room: every part, every transposition, every text.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Listens</b><p>For balance (can the melody be heard?), ensemble (are we together?), intonation, and style, and decides what to fix first.</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Uses rehearsal time well</b><p>Plans which passages need the most work, talks briefly, and lets the ensemble play.</p></div></li><li><span class="pp-cic">${icon("quote")}</span><div><b>Communicates</b><p>With gesture first and words second, with specific, positive requests (“shorter notes in bar 12” rather than “that was bad”).</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Builds trust</b><p>Musicians play freely only when they trust the conductor's beat and decisions.</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Makes interpretive decisions</b><p>Tempo, rubato, balance and character, grounded in study of the composer and the style.</p></div></li></ul>`
      + H.check("“Shorter notes in bar 12” is better rehearsal feedback than “that was bad” because…", "it's specific and tells the players what to change", ["it's longer", "it names a composer", "it's louder"], "Specific and positive.") },
    { title: "Choral and instrumental conductors", kick: "Choirs and instruments", render: (H) => `${BIG("spark", `The basic technique is the same, but choirs and instrumental ensembles need different things.`)}`
      + tbl("Choral and instrumental conducting", ["", "Choral conductor", "Instrumental conductor"], [
        ["Baton", "Often none: the open hands shape sound and vowels", "Usually a baton, for clarity at a distance"],
        ["Text", "Diction, vowels and consonants; cutoffs placed on final consonants", "No text; articulation, bowings and breath marks"],
        ["Breath", "Breathes with the singers; shows breaths in the gesture", "Shows breaths for winds and brass"],
        ["Pitch", "Gives starting pitches; works constantly on tuning without fixed keys", "Instruments tune before; works on balance between sections"],
        ["The score", "Voice parts at concert pitch", "Many transposing instruments and clefs"],
        ["Rehearsal", "Warm-ups, sound and blend, learning notes and text, often memorizing", "Sectionals, balance, bowings, mostly reading from parts"],
        ["Gesture", "Rounder, more legato; often smaller, closer to the body", "Clearer ictus for large groups; patterns readable from far away"]])
      + `<p>Many conductors do both. The choral conductor's strengths in breath, text and line make instrumental phrasing sing; the instrumental conductor's clarity helps large choirs stay together.</p>`
      + `<figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/maPzTOLAbv8?rel=0" title="2019 World Choral Conducting Competition audition (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>An audition video for the 2019 World Choral Conducting Competition. Compare it with the orchestral conducting above: watch the hands for breaths, vowels, entrances and cutoffs.</figcaption></figure>`
      + H.check("A choral conductor often places a cutoff…", "on the final consonant of a word", ["on the vowel", "only at the end of the piece", "a beat early"], "Singers need to know when to close the consonant.") },
    { title: "Conducting in the film studio", kick: "Film scoring sessions", render: (H) => `${BIG("mic", `Recording a film score adds one more partner: the picture.`)}<p>Every cue has to line up with the film, often to a fraction of a second, so a scoring-stage conductor works with tools concert conductors don't use:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("layers")}</span><div><b>The click track</b><p>A metronome heard in headphones by the conductor and players, generated from the cue's tempo map, so the music lands exactly on the picture's hit points.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Streamers and punches</b><p>A streamer is a line that sweeps across a screen in front of the conductor and ends on an important moment; a punch is a flash of light on a beat or a hit point. They let a conductor work in <b>free timing</b> (without a click), shaping tempo by feel while still landing on the picture.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Timecode and the cue sheet</b><p>Each cue is identified by number and timecode; the score marks where the hit points fall in bars and beats.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Efficiency</b><p>Studio players read the music for the first time at the session, and cues are recorded in a few takes. The conductor's beat must be absolutely clear, and rehearsal is minimal.</p></div></li></ul>
      <p>The same tools now appear in concert halls, where orchestras play scores live to a projected film: conductors watch streamers and punches on a monitor, with or without a click.</p>
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/T3f5sJ3AV-0?rel=0" title="Star Wars Main Title: John Williams in the Recording Studio (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>John Williams conducts the <i>Star Wars</i> main title in the recording studio. Notice how clear and steady the beat is: in a session, the players are reading and recording at the same time.</figcaption></figure>`
      + H.check("A line that sweeps across the conductor's screen and ends on an important moment in the film is a…", "streamer", ["punch", "click track", "cue sheet"], "A punch is a flash of light.") },
    { title: "Leading a jazz band", kick: "Jazz", render: (H) => `${BIG("spark", `In a jazz big band the rhythm section keeps time, so the leader leads with count-offs and cues instead of beat patterns.`)}<p>A jazz big band works differently. Once the tune starts, the <b>rhythm section</b> (drums, bass, piano, guitar) keeps time; a conductor beating patterns would get in the way of the swing. So a band leader:</p>
      <ul><li><b>Counts off</b> the tune, setting the tempo and feel (“one… two… one, two, three, four”), often snapping on 2 and 4.</li>
      <li><b>Cues</b> sections and soloists: who solos, for how many choruses, when the backgrounds come in, when the shout chorus begins.</li>
      <li><b>Shows the form</b> with hand signals: a circling finger to repeat or go back to the top, a raised fist or open hand for the last time or the ending, a pointing finger for the next soloist.</li>
      <li><b>Sets up and cuts off</b> the big moments: hits, fermatas and the final chord, which do need clear conducted gestures.</li>
      <li>Often <b>plays in the band</b> too, leading from the piano or the trumpet section.</li></ul>
      <p>In rehearsal, a jazz director works on what notation can't fully show: swing feel, articulation and phrasing in the style, balance within the sections, and the shape of the solos.</p>
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/Ty8AgiDqOLQ?rel=0" title="Miho Hazama: I Said Cool, You Said... What? (Frankfurt Radio Big Band) (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>Composer and arranger Miho Hazama leads the Frankfurt Radio Big Band in her own piece, <i>I Said Cool, You Said... What?</i> (2024), with solos by Oliver Leicht (clarinet), Sebastian Scobel (piano) and Martin Scales (guitar). Watch how she counts off, cues the soloists and sections, and when she conducts and when she lets the rhythm section carry the time.</figcaption></figure>`
      + H.check("Why doesn't a big band leader conduct beat patterns through a whole tune?", "the rhythm section keeps time, and patterns would get in the way of the swing", ["jazz has no meter", "players can't see a baton", "the tempo never changes"], "The leader counts off, cues and shows the form.") },
    { title: "Try it: conduct the ensemble", kick: "Conduct the ensemble", render: (H) => { wire(); return `<p>Here is a short chorale for strings in three phrases, marked <b>mp</b>, <b>f</b> and <b>p</b>, each ending with a fermata. The ensemble plays one chord each time you give a beat, and holds it until the next one, so it follows your tempo exactly.</p>
      <ol><li>Give one <b>preparation beat</b>; the ensemble comes in on the next.</li>
      <li>Keep a steady tempo through each phrase, and match the size of your gesture to the dynamics.</li>
      <li>At each fermata, hold as long as you like; then <b>cut off</b> and start again, or go straight on.</li>
      <li>End with a final cutoff. You'll get a report on your tempo, fermatas, dynamics and cutoffs.</li></ol>
      <p>Tap the pad for each beat, or press <b>Conduct with your camera</b> and conduct in the air: the low point of each gesture is the beat.</p>${cdHTML()}`; } },
  ] };

  // ---------- drills ----------
  const F = {
    gesture: [
      ["The motion just before a beat, which shows when it will arrive and how it should sound, is the…", "preparation", ["ictus", "rebound", "cutoff"], "Players watch it to anticipate the beat."],
      ["The bounce after the ictus is the…", "rebound", ["preparation", "downbeat", "fermata"], "It carries the baton toward the next beat."],
      ["A small loop or flick that ends the sound is a…", "cutoff (release)", ["preparation", "downbeat", "cue"], "It needs its own preparation."],
      ["To ask for a soft sound, a conductor uses…", "a small pattern", ["a large pattern", "a faster tempo", "a higher pattern"], "Size shows dynamics."],
      ["For staccato, the baton…", "moves quickly to each point and stops", ["never stops moving", "beats only on beat 1", "makes larger circles"], "Legato is smooth and continuous."],
      ["The left hand is mainly used for…", "cues, dynamics, phrasing and sustaining", ["mirroring the right hand", "holding the score", "beating subdivisions"], "Each hand has its own job."],
      ["A fermata is held…", "as long as the conductor decides", ["for exactly two beats", "until the next bar", "for one extra beat"], "Then a cutoff, or straight on."],
      ["How many preparatory beats does an ensemble need?", "one, in the new tempo", ["four", "a full bar", "none"], "Breathe with it."],
    ],
    settings: [
      ["A metronome heard in headphones at a film scoring session is a…", "click track", ["streamer", "punch", "cue sheet"], "It's generated from the cue's tempo map."],
      ["A flash of light on a beat or hit point in a film session is a…", "punch", ["streamer", "click", "cutoff"], "A streamer sweeps across the screen."],
      ["Conducting a film cue without a click, using streamers and punches, is called…", "free timing", ["rubato timing", "cut time", "tempo primo"], "The conductor shapes the tempo by feel."],
      ["In a jazz big band, time is kept mainly by…", "the rhythm section", ["the conductor's baton", "the lead trumpet", "the audience"], "Drums, bass, piano, guitar."],
      ["A band leader's circling finger usually means…", "repeat, or go back to the top", ["play softer", "end now", "next soloist"], "Hand signals show the form."],
      ["A jazz band leader starts a tune by…", "counting it off", ["giving a downbeat with a baton", "playing a tuning note", "showing a fermata"], "“One… two… one, two, three, four.”"],
      ["Choral conductors often conduct without…", "a baton", ["a score", "a pattern", "a preparation"], "Open hands help shape vowels and line."],
      ["A choral conductor often places cutoffs…", "on final consonants", ["on vowels", "a beat early", "only at the end"], "Singers close the word together."],
      ["Which conductor deals most with transposing instruments in the score?", "an orchestra or band conductor", ["a choral conductor", "a jazz combo leader", "a soloist"], "Choral parts are at concert pitch."],
    ],
  };
  const PDIR = ["4", "3", "2", "6", "5a", "5b"];
  const GEN = {
    pattern: H => { const id = H.rnd(PDIR), P = PAT[id], b = Math.floor(Math.random() * P.beats), ans = P.dir[b];
      const all = [...new Set(Object.values(PAT).flatMap(p => p.dir))].filter(x => x !== ans && !(ans.includes("left") && x.includes("in")));
      return H.mc(`In the ${P.name.replace(/\s*\(.*/, "")} pattern (${P.name.replace(/^[^(]*\(|\)$/g, "")}), beat ${b + 1} goes…`, ans, all, `The ${P.name.split(" (")[0]} pattern: ${P.dir.map((d, i) => `${i + 1} ${d}`).join(", ")}.`, { kicker: "Beat patterns", order: "shuffle" }); },
    meter: H => { const m = H.rnd([["2/4", "2"], ["3/4", "3"], ["4/4", "4"], ["slow 6/8", "6"], ["fast 6/8", "2"], ["fast 3/4", "1"], ["5/4 grouped 3 + 2", "5a"], ["cut time (2/2)", "2"]]), ans = PAT[m[1]].name.split(" (")[0];
      return H.mc(`Which beat pattern usually fits ${m[0]}?`, ans, ["1", "2", "3", "4", "5 as 3 + 2", "5 as 2 + 3", "6"].filter(x => x !== ans), `Fast music takes fewer beats; slow music more.`, { kicker: "Beat patterns" }); },
  };
  function make(mode, H) {
    if (mode === "pattern") return Math.random() < .6 ? GEN.pattern(H) : GEN.meter(H);
    const pool = mode === "settings" ? F.settings : F.gesture, [q, a, w, y] = H.rnd(pool); return H.mc(q, a, w, y);
  }
  const reference = () => `<ul><li><b>Beat</b>: preparation, ictus (on the beat plane), rebound.</li><li><b>Patterns</b>: 1 down; last beat up; in 4: down, in, out, up; in 3: down, out, up.</li><li><b>Start</b> with one preparatory beat; <b>stop</b> with a cutoff; a <b>fermata</b> lasts as long as the conductor decides.</li><li><b>Size</b> = dynamics; <b>style</b> = articulation; the left hand cues and shapes.</li><li><b>Choral</b>: often no baton, text, breath, consonant cutoffs. <b>Film</b>: click track, streamers, punches, free timing. <b>Jazz</b>: count-off, cues, hand signals for form; the rhythm section keeps time.</li></ul>`;
  return { key: "silverapps-conduct-v1", lesson, make, reference, modes: [{ id: "pattern", kicker: "Beat patterns" }, { id: "gesture", kicker: "Gesture and technique" }, { id: "settings", kicker: "Choirs, film and jazz" }], topics: [] };
})();

window.FAM.quiz = [
  {"s": 1, "q": "Which member of the ensemble makes no sound?", "a": "the conductor", "w": ["the concertmaster", "the principal oboe", "the timpanist"], "hint": "The silent musician.", "why": "Their sound is the ensemble's."},
  {"s": 1, "q": "Much of a conductor's work happens…", "a": "before the concert, in score study and rehearsal", "w": ["only during the concert", "after the concert", "in the tuning before the concert"], "hint": "Preparation.", "why": "Gestures recall what was rehearsed."},
  {"s": 2, "q": "The moment of the beat, at the bottom of the motion, is the…", "a": "ictus", "w": ["rebound", "preparation", "release"], "hint": "On the beat plane.", "why": "The rebound follows it."},
  {"s": 2, "q": "Players watch which part of the beat most closely?", "a": "the preparation", "w": ["the rebound", "the cutoff", "the conductor's feet"], "hint": "They need to see it coming.", "why": "It shows when the beat will arrive."},
  {"s": 3, "q": "In every standard pattern, beat 1 goes…", "a": "straight down", "w": ["up", "to the left", "to the right"], "hint": "The downbeat.", "why": "The last beat always goes up."},
  {"s": 3, "q": "In a 3 pattern, beat 2 goes…", "a": "out, away from the body", "w": ["in, toward the body", "up", "down"], "hint": "Down, out, up.", "why": "In 4, beat 2 goes in."},
  {"s": 3, "q": "A fast 6/8 is usually conducted in…", "a": "2", "w": ["6", "3", "4"], "hint": "Two dotted-quarter beats.", "why": "A slow 6/8 is conducted in 6."},
  {"s": 3, "q": "In a 4 pattern, beat 3 goes…", "a": "out, away from the body", "w": ["in, toward the body", "up", "straight down"], "hint": "Down, in, out, up.", "why": "Beat 4 goes up."},
  {"s": 4, "q": "To start an ensemble, a conductor gives…", "a": "one preparatory beat in the new tempo", "w": ["a full bar of beats", "four clicks", "a downbeat with no preparation"], "hint": "Breathe with it.", "why": "It shows tempo, dynamic and style."},
  {"s": 4, "q": "After a fermata, the conductor can…", "a": "cut off, or go straight on without a cutoff", "w": ["only cut off", "only go straight on", "restart the piece"], "hint": "Two choices.", "why": "It depends on whether the music connects."},
  {"s": 5, "q": "A small pattern asks for…", "a": "a soft sound", "w": ["a loud sound", "a faster tempo", "staccato"], "hint": "Size shows dynamics.", "why": "A large one asks for loud."},
  {"s": 5, "q": "Smooth, continuous motion asks for…", "a": "legato", "w": ["staccato", "marcato", "a cutoff"], "hint": "Never stopping.", "why": "Staccato stops on each point."},
  {"s": 5, "q": "The left hand is mostly for…", "a": "cues, dynamics and phrasing", "w": ["mirroring the right hand", "beating time", "holding the baton"], "hint": "A separate job.", "why": "Mirroring wastes it."},
  {"s": 6, "q": "Listening for whether the melody can be heard over the accompaniment is listening for…", "a": "balance", "w": ["intonation", "tempo", "diction"], "hint": "Loudness between parts.", "why": "Then decide what to fix first."},
  {"s": 7, "q": "Choral conductors often work without a baton because…", "a": "open hands help shape vowels, breath and line", "w": ["batons are not allowed in churches", "singers can't see a baton", "choirs never need a beat"], "hint": "Shaping sound.", "why": "Large choirs with orchestra may still use one."},
  {"s": 7, "q": "Which conductor reads many transposing instruments in the score?", "a": "an instrumental conductor", "w": ["a choral conductor", "neither", "only a jazz leader"], "hint": "Clarinets, horns, trumpets…", "why": "Voice parts are at concert pitch."},
  {"s": 8, "q": "At a film scoring session, a metronome in the headphones is the…", "a": "click track", "w": ["streamer", "punch", "cue sheet"], "hint": "It keeps the music on the picture.", "why": "It comes from the cue's tempo map."},
  {"s": 8, "q": "Conducting to picture without a click, using streamers and punches, is…", "a": "free timing", "w": ["rubato", "cut time", "a tempo"], "hint": "Shaping tempo by feel.", "why": "The streamer shows the hit point coming."},
  {"s": 9, "q": "In a big band, who keeps time once the tune starts?", "a": "the rhythm section", "w": ["the conductor's baton", "the saxophones", "the soloist"], "hint": "Drums, bass, piano, guitar.", "why": "The leader counts off, cues and shows the form."},
  {"s": 9, "q": "A jazz band leader's job during a tune includes…", "a": "cueing soloists, backgrounds and the ending", "w": ["beating every bar", "tuning the band", "turning pages for the pianist"], "hint": "Form and cues.", "why": "With hand signals."},
];
