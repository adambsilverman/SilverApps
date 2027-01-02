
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
  // ===== Note Values and Rhythm Reading. Engine: build/harmony/engine.js =====
  const P = "B4";
  const VAL = [["w", 4, "whole note", ""], ["hd", 3, "dotted half note", ""], ["h", 2, "half note", ""], ["qd", 1.5, "dotted quarter note", ""], ["q", 1, "quarter note", ""], ["8d", .75, "dotted eighth note", ""], ["8", .5, "eighth note", ""], ["16", .25, "sixteenth note", ""], ["hdd", 3.5, "double-dotted half note", ""], ["qdd", 1.75, "double-dotted quarter note", ""]];
  const V = Object.fromEntries(VAL.map(v => [v[0], v]));
  const frac = x => { const w = Math.floor(x), f = x - w, F = { .25: "¼", .5: "½", .75: "¾" }[f] || ""; return (w || !F ? String(w) : "") + F; };
  // percussion-staff bars from tokens like "q", "8r", "8~", "8t1" (triplet group 1)
  const tokN = x => { const rest = /r/.test(x), tie = /~/.test(x), tu = (/t(\d)/.exec(x) || [])[1], d = x.replace(/[r~]|t\d/g, ""); return Object.assign({ k: rest ? [] : [P], d, tie }, tu ? { tu: "g" + tu } : {}); };
  const capd = (sp, caps) => (sp.bars.forEach((b, i) => { b.cap = caps[i]; }), sp);   // a caption under each bar
  const rh = (time, bars, o = {}) => ({ type: "score", clefs: ["percussion"], time, vf: "C", sig: {}, bpm: o.bpm || 90, final: o.final, bars: bars.map(b => ({ t: [b.split(" ").map(tokN)] })) });
  // every rhythm figure plays with a click on the beat; o.play === false for silent figures
  const fig = (U, sp, cap, o) => U.fig(sp, cap, Object.assign({ small: true, play: window.__harm ? window.__harm.H.withClick(sp) : null }, o || {}));
  const METERS = [["2/4", "simple duple", 2, "quarter"], ["3/4", "simple triple", 3, "quarter"], ["4/4", "simple quadruple", 4, "quarter"], ["2/2", "simple duple (cut time)", 2, "half"], ["6/8", "compound duple", 2, "dotted quarter"], ["9/8", "compound triple", 3, "dotted quarter"], ["12/8", "compound quadruple", 4, "dotted quarter"], ["3/8", "simple triple", 3, "eighth"]];

  // incomplete bars: fill all but one value
  const PIECES = ["h", "q", "q", "8", "8", "qd", "16"];
  function incomplete(H) {
    // a Skill Test may ask for simple and compound meters in turn (H.test.meters: list of [ts, length in quarters]); its meter is picked once, so each comes up equally often
    const fixed = H.test && H.test.meters ? H.rnd(H.test.meters) : null;
    for (let g = 0; g < 200; g++) {
      const [ts, len, beam] = fixed || H.rnd([["4/4", 4], ["3/4", 3], ["2/4", 2], ["6/8", 3]]);
      const cmp = /\/8$/.test(ts);
      const miss = H.rnd(cmp ? ["qd", "q", "8", "h"].concat(len > 3 ? ["hd"] : []) : ["h", "q", "qd", "8", "hd", "16", "8d"]);
      let left = len - V[miss][1]; if (left <= 0) continue;
      const seq = []; let t = 0;
      while (left > 1e-9) { const opts = PIECES.filter(p => V[p][1] <= left + 1e-9 && (!cmp || V[p][1] !== 2 || t % 1.5 === 0)); if (!opts.length) break; const p = H.rnd(opts); seq.push(p); left -= V[p][1]; t += V[p][1]; }
      if (left > 1e-9) continue;
      // keep notation tidy: values must not cross the middle of the bar (4/4) or a dotted-quarter beat (6/8)
      let pos = 0, ok = true; const all = seq.concat([miss]);
      const order = H.shuffle(seq).concat([miss]); pos = 0;   // the missing value is always the last one, so the shown notes sit where they belong
      for (const p of order) { const d = V[p][1], end = pos + d; if (ts === "4/4" && pos < 2 && end > 2 && !(pos === 0 && d >= 2)) ok = false; if (cmp && Math.floor(pos / 1.5 + 1e-9) !== Math.floor((end - 1e-9) / 1.5) && !(pos % 1.5 === 0 && d % 1.5 === 0)) ok = false; if (!cmp && Math.floor(pos + 1e-9) !== Math.floor(end - 1e-9) && pos % 1 > 1e-9) ok = false; /* anything that crosses a beat must start on a beat */ if (d >= .5 && pos % .5 > 1e-9) ok = false; pos = end; }
      if (!ok) continue;
      const gap = order.length - 1;
      const shown = order.map((p, i) => i === gap ? null : p).filter(Boolean);
      return { ts, miss, order, gap, shown };
    }
    return null;
  }

  const FACTS = [
    ["Tempo is measured in…", "beats per minute (BPM)", ["bars per minute", "hertz", "notes per bar"], "At 60 BPM each beat lasts one second."],
    ["Ritardando means…", "gradually slowing down", ["gradually getting louder", "suddenly faster", "return to the original tempo"], "Accelerando speeds up; a tempo returns to the earlier speed."],
    ["The division of the beat is…", "the beat split into its first smaller level (two parts in simple meter, three in compound)", ["the beat itself", "a whole bar", "the tempo"], "Below the division comes the subdivision."],
    ["In 6/8, the subdivision is…", "six sixteenth notes per dotted-quarter beat", ["three eighth notes", "two eighth notes", "four sixteenth notes"], "Beat: dotted quarter. Division: three eighths. Subdivision: six sixteenths."],
    ["A dot after a note adds…", "half of the note's value", ["one beat", "a quarter of its value", "the value of the next note"], "A dotted half = half + quarter = 3 quarter-note beats."],
    ["A second dot adds…", "half the value of the first dot", ["another full half of the note", "one beat", "nothing; it's decoration"], "Double-dotted half = 2 + 1 + ½ = 3½ beats."],
    ["What's the difference between a tie and a slur?", "a tie joins two notes of the same pitch into one sound; a slur joins different pitches", ["there's none", "a slur joins the same pitch", "ties are only for rests"], "Ties add durations; slurs shape phrasing."],
    ["In 6/8, the beat is…", "a dotted quarter note (two beats per bar)", ["an eighth note (six beats per bar)", "a quarter note", "a half note"], "Compound meter: the eighth is the division, not the beat."],
    ["In 2/2 (cut time), the beat is…", "a half note", ["a quarter note", "a whole note", "a dotted quarter note"], "Two half-note beats per bar."],
    ["A triplet is…", "three notes in the time of two of the same value", ["three notes in one beat, always", "a dotted rhythm", "three tied notes"], "Eighth-note triplets: three in the time of two eighths (one quarter beat)."],
    ["In 4/4, a quarter-note triplet lasts…", "2 beats", ["1 beat", "3 beats", "1½ beats"], "Three triplet quarters take the time of two quarters."],
    ["A duplet in 6/8 is…", "two notes in the time of three eighths (one beat)", ["two beats", "a dotted rhythm", "two tied eighths"], "The compound-meter version of a tuplet."],
    ["A whole rest by itself in a bar of 3/4 means…", "rest for the whole bar", ["rest for four beats", "an error", "rest for one beat"], "The whole rest (bar rest) fills any complete bar, centered in it."],
    ["Where does a whole-bar rest go?", "centered in the bar", ["on beat 1", "at the end of the bar", "above the staff"], "A bar rest is centered, whatever the meter."],
    ["Which bars end with a bar line?", "every bar, including the last bar of each line", ["only the last bar of the piece", "only bars with notes", "every other bar"], "The end of the piece gets a final (thin–thick) bar line."],
    ["Beams group notes…", "by beat, so the meter is visible", ["by pitch", "always in fours", "only in pairs"], "In 6/8, beam in threes; in 2/4 and 3/4, in twos (or by beat)."],
    ["Notes that occur at the same moment in different parts are…", "vertically aligned", ["written slightly apart", "aligned only if they're the same pitch", "joined with a tie"], "Line up beats across every staff of a system."],
    ["Stem direction: a note above the middle line has its stem…", "down (on the left)", ["up (on the right)", "either way, randomly", "no stem"], "Below the middle line, stems go up; on the middle line, usually down."],
  ];

  function make(mode, H) {
    if (mode === "value") {
      const v = H.rnd(VAL), rest = Math.random() < .3 && !/dd/.test(v[0]);
      const sp = rh("4/4", [v[0] + (rest ? "r" : "")], { final: false }); sp.time = null; sp.minBar = 110; sp.scale = 1.9;
      const all = ["4", "3½", "3", "2", "1¾", "1½", "1", "¾", "½", "¼"];
      return H.mc(`In 4/4, how many quarter-note beats does this ${rest ? "rest" : "note"} last?`, frac(v[1]), all, `A ${v[2].replace("note", rest ? "rest" : "note")} lasts ${frac(v[1])} beat${v[1] === 1 ? "" : "s"} when the quarter note gets the beat.${/d/.test(v[0]) ? " Each dot adds half of the value before it." : ""}`, { kicker: "Note values", staff: sp, topic: "values" });
    }
    if (mode === "math") {   // drag (or tap) note values into a row on the right until it lasts as long as the given note on the left
      if (Math.random() < .55) {
        const pairs = [];
        VAL.forEach(a => VAL.forEach(b => { const r = a[1] / b[1]; if (a !== b && r > 1 && Number.isInteger(r) && r <= 12 && !/d/.test(b[0])) pairs.push([a, b, r]); }));
        const [a, b, r] = H.rnd(pairs);
        return { text: `Fill the right side with ${b[2]}s until it lasts exactly as long as one ${a[2]}.`, answer: `${r} ${b[2]}s`, choices: [], widget: "valfill", nvA: a[0], nvT: a[1], nvPal: [b[0]],
          explain: `${a[2]} = ${frac(a[1])} quarter-note beats; ${b[2]} = ${frac(b[1])}. ${frac(a[1])} ÷ ${frac(b[1])} = ${r}, so ${r} ${b[2]}s.`, kicker: "Value math", topic: "values" };
      }
      const a = H.rnd(VAL.filter(v => v[1] >= 1.5));
      return { text: `Fill the right side with any note values that add up to exactly one ${a[2]}.`, answer: `notes adding up to ${frac(a[1])} beats`, choices: [], widget: "valfill", nvA: a[0], nvT: a[1], nvPal: ["w", "hd", "h", "qd", "q", "8d", "8", "16"],
        explain: `A ${a[2]} lasts ${frac(a[1])} quarter-note beats, so any combination adding up to ${frac(a[1])} is right (for example ${{ 4: "two half notes", 3: "a half note and a quarter", 3.5: "a dotted half and an eighth", 2: "two quarter notes", 1.75: "a quarter, an eighth and a sixteenth", 1.5: "a quarter and an eighth" }[a[1]] || "several shorter values"}).`, kicker: "Value math", topic: "values" };
    }
    if (mode === "complete") {
      const x = incomplete(H);
      if (!x) return null;
      const sp = rh(x.ts, [x.shown.join(" ")], { final: false });
      const full = rh(x.ts, [x.order.join(" ")]); full.bars[0].t[0][x.gap].hl = true;
      return H.mc(`This bar of ${x.ts} is missing one value. Which single note completes it?`, V[x.miss][2], VAL.slice(0, 8).map(v => v[2]), `The bar holds ${/\/8$/.test(x.ts) ? `${{ 6: "six", 9: "nine", 12: "twelve" }[parseInt(x.ts)]} eighths (${{ 6: "two", 9: "three", 12: "four" }[parseInt(x.ts)]} dotted-quarter beats)` : x.ts.split("/")[0] + " quarter-note beats"}; the notes shown add up to ${frac(x.shown.reduce((t, p) => t + V[p][1], 0) * (/\/8$/.test(x.ts) ? 2 : 1))} ${/\/8$/.test(x.ts) ? "eighths" : "beats"}, so a ${V[x.miss][2]} completes it (circled).`, { kicker: "Complete the bar", staff: sp, staffAns: full, playQ: H.withClick(full), playQLabel: "Play the full bar with the beat", topic: "meter" });
    }
    if (mode === "tuplet") {
      const kind = H.rnd(["8t", "qt", "16t", "dup"]);
      if (kind === "dup") {
        const sp = rh("6/8", ["8t1 8t1 8 8 8"]); sp.bars[0].t[0].forEach((n, i) => { if (i < 2) { n.tun = 2; n.tuo = 3; } });
        return H.mc("In 6/8, how much time does the bracketed group of two take?", "one beat (three eighths)", ["two beats", "two eighths", "half a beat"], "A duplet: two notes in the time of three eighths, which is one dotted-quarter beat in 6/8.", { kicker: "Tuplets", staff: sp, playQ: H.scorePlay(sp), playQLabel: "Play", topic: "tuplets" });
      }
      const spec = { "8t": ["8t1 8t1 8t1 q h", "1 beat (a quarter note)", "three triplet eighths take the time of two regular eighths: one quarter-note beat."], "qt": ["qt1 qt1 qt1 h", "2 beats (a half note)", "three triplet quarters take the time of two quarters: two beats."], "16t": ["16t1 16t1 16t1 8 q h", "½ beat (an eighth note)", "three triplet sixteenths take the time of two sixteenths: one eighth note, half a beat."] }[kind];
      const sp = rh("4/4", [spec[0]]);
      return H.mc("In 4/4, how much time does the bracketed triplet take?", spec[1], ["½ beat (an eighth note)", "1 beat (a quarter note)", "1½ beats (a dotted quarter)", "2 beats (a half note)", "3 beats (a dotted half)"], `A triplet is three in the time of two: ${spec[2]}`, { kicker: "Tuplets", staff: sp, playQ: H.scorePlay(sp), playQLabel: "Play", topic: "tuplets" });
    }
    if (mode === "meter" && Math.random() < .5) {   // "Meter and terms": half meter questions, half terms and principles
      const [ts, kind, beats, unit] = H.rnd(METERS);
      if (Math.random() < .5) return H.mc(`What kind of meter is ${ts}?`, kind, [...new Set(METERS.map(m => m[1]))], `${ts}: ${beats} beats per bar, the beat a ${unit} note${unit.startsWith("dotted") ? " (each beat divides into three eighths: compound)" : " (each beat divides into two: simple)"}.`, { kicker: "Meter", topic: "meter" });
      return H.mc(`In ${ts}, what gets the beat?`, `the ${unit} note`, ["the quarter note", "the eighth note", "the half note", "the dotted quarter note"], `${ts} is ${kind}: ${beats} ${unit}-note beats per bar.`, { kicker: "Meter", topic: "meter" });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Terms and principles" });
  }

  function reference() {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Value</th><th scope="col">Beats in 4/4</th></tr></thead><tbody>
      ${VAL.filter(v => !/dd/.test(v[0])).map(v => `<tr><td>${v[2]}</td><td>${frac(v[1])}</td></tr>`).join("")}</tbody></table></div>
      <p class="legend">Dot = + half the value; second dot = + half of the first dot. Triplet = 3 in the time of 2; duplet (compound meter) = 2 in the time of 3.</p>`;
  }

  // ---------- "Value math" widget: the given note on the left; the student's notes line up in a row on the right ----------
  const GLYPH = { w: "𝅝", hd: "𝅗𝅥.", h: "𝅗𝅥", qd: "♩.", q: "♩", "8d": "♪.", "8": "♪", "16": "𝅘𝅥𝅯" };
  const fillSpec = toks => { const sp = rh("4/4", [toks.join(" ")], { final: false }); sp.time = null; sp.minBar = 90; return sp; };
  const fillSum = q => (q.nvAdd || []).reduce((t, x) => t + V[x][1], 0);
  function fillDraw(root, c, q, H) {
    const L = root.querySelector("#nvL"), Z = root.querySelector("#nvZone"); if (!L || !Z) return;
    const sp = fillSpec([c.nvA]); sp.minBar = 110; H.drawStaff(L, sp);
    const add = q.nvAdd || [];
    if (add.length) H.drawStaff(Z, fillSpec(add)); else Z.innerHTML = `<p class="nvempty">${q.done ? "(nothing)" : "Drag note values here, or tap them"}</p>`;
    const lab = root.querySelector("#nvSum"); if (lab) lab.textContent = add.length ? `${add.length} note${add.length > 1 ? "s" : ""}: ${add.map(x => V[x][2]).join(", ")}` : "No notes yet";
  }
  const widgets = { valfill: {
    html(c, q, H) {
      if (!q.nvAdd) q.nvAdd = [];
      setTimeout(() => { const w = document.querySelector("#work .widget"); if (w) fillDraw(w, c, q, H); }, 0);
      return `<div class="nvpair"><figure><figcaption>Given</figcaption><div class="staff nvstaff" id="nvL" role="img" aria-label="one ${V[c.nvA][2]}"></div><p class="nvname">one ${V[c.nvA][2]}</p></figure>
        <span class="cdarrow" aria-hidden="true">=</span>
        <figure class="nvright"><figcaption>Notes entered</figcaption><div class="nvzone${q.done ? "" : " live"}" id="nvZone"></div><p class="nvname" id="nvSum" aria-live="polite"></p></figure></div>
        ${q.done ? "" : `<div class="nvpal" role="group" aria-label="Note values to add">${c.nvPal.map(x => `<button class="nvv" data-nv="${x}" aria-label="Add a ${V[x][2]}"><span class="nvg" aria-hidden="true">${GLYPH[x]}</span><span class="nvt">${V[x][2].replace(" note", "")}</span></button>`).join("")}</div>
        <div class="choice-row nvedit"><button class="btn" data-nvundo>Undo last</button><button class="btn" data-nvclear>Clear</button></div>`}`;
    },
    wire(root, c, q, H) {
      const btn = root.querySelector("[data-wcheck]"), zone = root.querySelector("#nvZone"); root._nv = { c, q };
      const upd = () => { fillDraw(root, c, q, H); btn.disabled = !q.nvAdd.length; };
      const add = x => { if (q.nvAdd.length >= 16) return; q.nvAdd.push(x); upd(); };
      upd();
      root.querySelector("[data-nvundo]").onclick = () => { q.nvAdd.pop(); upd(); };
      root.querySelector("[data-nvclear]").onclick = () => { q.nvAdd = []; upd(); };
      // tap, keyboard or drag a value onto the right side
      let drag = null;
      root.querySelectorAll("[data-nv]").forEach(b => {
        b.onclick = e => { if (e.detail === 0 || !b._dragged) add(b.dataset.nv); b._dragged = false; };
        b.onpointerdown = e => { if (e.button) return; drag = { b, x: e.clientX, y: e.clientY, ghost: null }; b._dragged = false; };
      });
      const move = e => { if (!drag) return; if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) { drag.b._dragged = true; drag.ghost = Object.assign(document.createElement("div"), { className: "nvghost", textContent: GLYPH[drag.b.dataset.nv] }); document.body.appendChild(drag.ghost); }
        if (drag.ghost) { e.preventDefault(); drag.ghost.style.left = e.clientX + "px"; drag.ghost.style.top = e.clientY + "px"; const r = zone.getBoundingClientRect(); zone.classList.toggle("over", e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom); } };
      const up = e => { if (!drag) return; const d = drag; drag = null; if (d.ghost) { d.ghost.remove(); zone.classList.remove("over"); const r = zone.getBoundingClientRect(); if (e.clientX >= r.left - 20 && e.clientX <= r.right + 20 && e.clientY >= r.top - 20 && e.clientY <= r.bottom + 20) add(d.b.dataset.nv); } };
      document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      const off = setInterval(() => { if (!document.body.contains(zone) || q.done) { document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); clearInterval(off); } }, 500);
    },
    value(root) { const x = root._nv; if (!x || !x.q.nvAdd.length) return null; const { c, q } = x, tot = fillSum(q);
      return Math.abs(tot - c.nvT) < 1e-9 ? c.answer : c.nvPal.length === 1 ? `${q.nvAdd.length} ${V[c.nvPal[0]][2]}${q.nvAdd.length > 1 ? "s" : ""}` : `notes adding up to ${frac(tot)} beat${tot === 1 ? "" : "s"}`; },
  } };

  // labeled diagram for "Parts of a note": notehead, stem, flag, beam, two flags, stem direction
  function partsFig() {
    const W = 660, sp = 12, top = 96, Y = st => top + 4 * sp - st * sp / 2, ink = "currentColor", red = "var(--fi-red-dk, #b33a26)";
    let g = ""; for (let i = 0; i < 5; i++) g += `<line x1="16" x2="${W - 16}" y1="${top + i * sp}" y2="${top + i * sp}" stroke="${ink}" stroke-width="1.2"/>`;
    const head = (x, st, open) => { const y = Y(st); return `<ellipse cx="${x}" cy="${y}" rx="${sp * .68}" ry="${sp * .48}" transform="rotate(-20 ${x} ${y})" fill="${open ? "none" : ink}" stroke="${ink}" stroke-width="${open ? sp * .22 : 1}"/>`; };
    const stemUp = (x, st, len = 3.5) => { const y = Y(st), xs = x + sp * .62; return { x: xs, y1: y - 2, y2: y - len * sp, svg: `<line x1="${xs}" x2="${xs}" y1="${y - 2}" y2="${y - len * sp}" stroke="${ink}" stroke-width="1.6"/>` }; };
    const flag = (x, y) => `<path d="M${x} ${y} c 1 11 15 15 13 33 c 5 -15 -4 -23 -13 -26 z" fill="${ink}"/>`;
    // a leader line from the label toward the part; it stops short (with a small arrowhead) so the note itself stays clear
    const label = (tx, ty, x2, y2, t, anchor = "middle") => { const x1 = tx, y1 = ty + (ty < y2 ? 6 : -16), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, gapPx = 9;
      const ex = x2 - ux * gapPx, ey = y2 - uy * gapPx, ah = 7, aw = 3.6, bx = ex - ux * ah, by = ey - uy * ah;
      return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${red}" stroke-width="1.4"/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)} L${(bx - uy * aw).toFixed(1)} ${(by + ux * aw).toFixed(1)} L${(bx + uy * aw).toFixed(1)} ${(by - ux * aw).toFixed(1)} Z" fill="${red}"/><text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="15" font-weight="700" fill="${red}">${t}</text>`; };
    // 1 half note (open head), 2 quarter (filled head, stem), 3 eighth (flag), 4–5 beamed eighths, 6 sixteenth (two flags), 7 a high note: stem down on the left
    const xs = [70, 160, 250, 335, 385, 475, 580];
    g += head(xs[0], 1, true) + stemUp(xs[0], 1).svg;
    const s2 = stemUp(xs[1], 2); g += head(xs[1], 2) + s2.svg;
    const s3 = stemUp(xs[2], 1); g += head(xs[2], 1) + s3.svg + flag(s3.x, s3.y2);
    const s4 = stemUp(xs[3], 2), s5 = stemUp(xs[4], 3, 3.25); g += head(xs[3], 2) + head(xs[4], 3) + s4.svg + `<line x1="${s5.x}" x2="${s5.x}" y1="${s5.y1}" y2="${s4.y2}" stroke="${ink}" stroke-width="1.6"/>` + `<rect x="${s4.x - .8}" y="${s4.y2}" width="${s5.x - s4.x + 1.6}" height="${sp * .5}" fill="${ink}"/>`;
    const s6 = stemUp(xs[5], 1, 3.8); g += head(xs[5], 1) + s6.svg + flag(s6.x, s6.y2) + flag(s6.x, s6.y2 + 10);
    const y7 = Y(7), xl = xs[6] - sp * .62; g += head(xs[6], 7) + `<line x1="${xl}" x2="${xl}" y1="${y7 + 2}" y2="${y7 + 3.5 * sp}" stroke="${ink}" stroke-width="1.6"/>`;
    g += label(xs[0] - 6, 200, xs[0], Y(1) + 4, "open notehead") + label(xs[1] + 30, 40, s2.x, Y(2) - 2.2 * sp, "stem") + label(xs[1] + 30, 226, xs[1], Y(2) + 4, "filled notehead");
    g += label(xs[2] + 30, 30, s3.x + 7, s3.y2 + 12, "flag") + label(360, 22, (s4.x + s5.x) / 2, s4.y2 + 3, "beam") + label(xs[5] + 20, 200, s6.x + 8, s6.y2 + 22, "two flags: a 16th");
    g += label(W - 12, 30, xl, y7 + 2.6 * sp, "high note: stem down, on the left", "end");
    const desc = "A staff with labeled note parts: a half note with an open notehead and a stem; a quarter note with a filled notehead and a stem; an eighth note with one flag; two eighth notes joined by a beam instead of flags; a sixteenth note with two flags; and a note above the middle line whose stem points down on the left side of the notehead.";
    return `<figure class="lfig"><svg viewBox="0 0 ${W} 236" role="img" aria-label="${desc}" style="width:100%;max-width:${W}px">${g}</svg><figcaption>The parts of a note. Notes below the middle line have stems up, on the right; notes above it have stems down, on the left.</figcaption></figure>`;
  }

  // ---------- lesson tools: a Dr. Beat-style metronome (Tempo) and a tuplet explorer (Triplets and tuplets) ----------
  let AC = null, NZ = null;
  const ac = () => { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); } if (AC.state === "suspended") AC.resume(); return AC; };
  // a woody click (beat), lighter and higher ticks for the divisions, and a bell-like DING for the accent
  function snd(t, kind, vol) {
    if (!(vol > 0)) return;
    const out = AC.createGain(); out.gain.value = vol; out.connect(AC.destination);
    if (kind === "ding") {
      [[1760, 1, .9], [3520, .32, .45], [5280, .12, .25], [880, .25, .6]].forEach(([f, a, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.42 * a, t + .002); g.gain.exponentialRampToValueAtTime(.0005, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05); });
      return;
    }
    if (!NZ) { NZ = AC.createBuffer(1, AC.sampleRate * .2, AC.sampleRate); const d = NZ.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const [f, a, len] = { click: [1250, .9, .04], div: [1850, .55, .03], trip: [2250, .5, .03], sub: [2700, .4, .025], lo: [700, .8, .05], hi: [1500, .7, .04] }[kind];
    const o = AC.createOscillator(), og = AC.createGain(), n = AC.createBufferSource(), bp = AC.createBiquadFilter(), ng = AC.createGain();
    o.type = "sine"; o.frequency.value = f; og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(.55 * a, t + .001); og.gain.exponentialRampToValueAtTime(.001, t + len);
    n.buffer = NZ; bp.type = "bandpass"; bp.frequency.value = f * 1.6; bp.Q.value = 2.5; ng.gain.setValueAtTime(.6 * a, t); ng.gain.exponentialRampToValueAtTime(.001, t + .015);
    o.connect(og); og.connect(out); n.connect(bp); bp.connect(ng); ng.connect(out); o.start(t); o.stop(t + len + .02); n.start(t); n.stop(t + .03);
  }

  // Dr. Beat-style metronome: tempo, meter, and a mixer of levels for accent (DING on beat 1), beat (click), division, triplet division and subdivision
  const MB = { bpm: 96, beats: 4, comp: false, acc: 80, beat: 80, div: 0, trip: 0, sub: 0, on: false, next: 0, n: 0, timer: 0, raf: 0, queue: [], taps: [] };
  const MB_METERS = [["2/4", 2, false], ["3/4", 3, false], ["4/4", 4, false], ["5/4", 5, false], ["6/4", 6, false], ["7/4", 7, false], ["1/4 (no accent pattern)", 1, false], ["6/8", 2, true], ["9/8", 3, true], ["12/8", 4, true]];
  // the mixer: one vertical fader per layer, short name on the fader, the full name for screen readers
  const mbSliders = () => [["acc", "Accent", "Accent (DING on beat 1)"], ["beat", "Beat", "Beat"], ["div", "Division", MB.comp ? "Division (three eighths)" : "Division (eighths)"], ["trip", "Triplet", "Triplet division"], ["sub", "Subdiv.", MB.comp ? "Subdivision (six sixteenths)" : "Subdivision (sixteenths)"]]
    .map(([k, l, full]) => { const off = k === "trip" && MB.comp; return `<label class="mbfader${off ? " off" : ""}"><output data-mbo="${k}">${off ? "—" : MB[k]}</output><input type="range" min="0" max="100" step="1" value="${off ? 0 : MB[k]}" data-mb="${k}" ${off ? "disabled" : ""} aria-label="${full}" aria-valuetext="${off ? "not used in compound meter" : MB[k] + " percent"}"><span>${l}</span></label>`; }).join("");
  const mbLights = () => Array.from({ length: MB.beats }, (_, i) => `<span class="mblight${i ? "" : " acc"}" data-mbl="${i}">${i + 1}</span>`).join("");
  // laid out like a hardware practice metronome: an LCD with the tempo, beat lights, the tempo controls, and a fader for each layer of the click
  function metroToy() {
    return `<div class="toy mbtoy mbhw" id="mbToy">
      <div class="mbface">
        <div class="mblcd"><span class="mblcd-top"><span id="mbMeterShow">${MB_METERS.find(([, b, c]) => b === MB.beats && c === MB.comp)[0].split(" ")[0]}</span><span id="mbTerm">${TERMS.find(([b]) => MB.bpm < b)[1]}</span></span>
          <label for="mbBpmN" class="mbbig"><span id="mbUnit">${MB.comp ? "♩." : "♩"}</span><span aria-hidden="true">=</span><input type="number" id="mbBpmN" min="30" max="250" value="${MB.bpm}" aria-label="Beats per minute"></label></div>
        <div class="mblights" id="mbLights" aria-hidden="true">${mbLights()}</div>
        <div class="mbkeys"><button type="button" class="mbkey" data-mbstep="-1" aria-label="Slower by 1 BPM">−</button>
          <input type="range" id="mbBpm" min="30" max="250" step="1" value="${MB.bpm}" aria-label="Tempo in beats per minute">
          <button type="button" class="mbkey" data-mbstep="1" aria-label="Faster by 1 BPM">+</button></div>
        <div class="mbkeys"><label class="mbsel" for="mbMeter">Meter<select id="mbMeter">${MB_METERS.map(([n, b, c], i) => `<option value="${i}" ${b === MB.beats && c === MB.comp ? "selected" : ""}>${n}</option>`).join("")}</select></label>
          <button type="button" class="mbkey" id="mbTap">Tap</button>
          <button type="button" class="mbkey mbstart" id="mbGo" aria-pressed="${MB.on}">${MB.on ? "■ Stop" : "▶ Start"}</button></div>
        <div class="mbmix" id="mbMix" role="group" aria-label="Mixer">${mbSliders()}</div>
      </div>
      <p class="small" style="margin:0">Like a practice metronome with a mixer: raise <b>Division</b> to hear the “&amp;”s, <b>Subdivision</b> for “e &amp; a”, or <b>Triplet</b> to practice triplets against the beat. Pull the <b>Beat</b> fader to zero and keep only the accent to test the inner pulse.</p></div>`;
  }
  const TERMS = [[60, "Largo"], [66, "Larghetto"], [76, "Adagio"], [108, "Andante"], [120, "Moderato"], [156, "Allegro"], [176, "Vivace"], [200, "Presto"], [999, "Prestissimo"]];
  const mbTerm = () => { const e = document.getElementById("mbTerm"); if (e) e.textContent = TERMS.find(([b]) => MB.bpm < b)[1]; };
  function mbSchedule() {
    const look = AC.currentTime + .12;
    while (MB.next < look) {
      const t = MB.next, spb = 60 / MB.bpm, b = MB.n % MB.beats, v = k => MB[k] / 100;
      if (b === 0 && MB.beats > 1) snd(t, "ding", v("acc"));
      snd(t, "click", v("beat") * (b === 0 && MB.beats > 1 ? .9 : 1));
      if (MB.comp) { [1, 2].forEach(i => snd(t + spb * i / 3, "div", v("div"))); [1, 2, 3, 4, 5].forEach(i => snd(t + spb * i / 6, "sub", v("sub") * (i % 2 ? 1 : .7))); }
      else { snd(t + spb / 2, "div", v("div")); [1, 2].forEach(i => snd(t + spb * i / 3, "trip", v("trip"))); [1, 2, 3].forEach(i => snd(t + spb * i / 4, "sub", v("sub") * (i === 2 ? .7 : 1))); }
      MB.queue.push([t, b]); MB.next += spb; MB.n++;
    }
  }
  function mbDraw() {
    if (!document.getElementById("mbToy") || !MB.on) { MB.raf = 0; return; }
    while (MB.queue.length && MB.queue[0][0] <= AC.currentTime) { const [, b] = MB.queue.shift(); document.querySelectorAll("[data-mbl]").forEach(e => e.classList.toggle("on", +e.dataset.mbl === b)); }
    MB.raf = requestAnimationFrame(mbDraw);
  }
  function mbStart() { if (!ac()) return; MB.on = true; MB.n = 0; MB.queue = []; MB.next = AC.currentTime + .08; mbSchedule(); MB.timer = setInterval(mbSchedule, 25); if (!MB.raf) MB.raf = requestAnimationFrame(mbDraw); mbBtn(); }
  function mbStop() { MB.on = false; clearInterval(MB.timer); MB.timer = 0; document.querySelectorAll("[data-mbl]").forEach(e => e.classList.remove("on")); mbBtn(); }
  const mbBtn = () => { const b = document.getElementById("mbGo"); if (b) { b.setAttribute("aria-pressed", String(MB.on)); b.textContent = MB.on ? "■ Stop" : "▶ Start"; } };
  function mbSetBpm(x, from) { MB.bpm = Math.max(30, Math.min(250, Math.round(x) || MB.bpm)); const r = document.getElementById("mbBpm"), n = document.getElementById("mbBpmN"); if (r && from !== r) r.value = MB.bpm; if (n && from !== n) n.value = MB.bpm; mbTerm(); }

  // tuplet explorer: n notes in the time of m, drawn on a shared timeline over the common grid, played together or separately
  const TP = { n: 3, m: 2, rate: 60, hearM: true, hearN: true, on: false, t0: 0, timer: 0, raf: 0, next: 0, cyc: 0 };
  const TP_PRE = [[3, 2, "Triplet: 3 in the time of 2"], [2, 3, "Duplet: 2 in the time of 3"], [4, 3, "4 in the time of 3"], [5, 4, "Quintuplet: 5 in the time of 4"], [6, 4, "Sextuplet: 6 in the time of 4"], [7, 4, "Septuplet: 7 in the time of 4"]];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function tpSVG() {
    const W = 620, x0 = 14, L = W - x0 - 14, lcm = TP.n * TP.m / gcd(TP.n, TP.m), red = "var(--fi-red-dk, #b33a26)", ink = "currentColor";
    let g = "";
    for (let i = 0; i <= lcm; i++) { const x = x0 + L * i / lcm; g += `<line x1="${x}" x2="${x}" y1="18" y2="140" stroke="${ink}" stroke-opacity="${i % (lcm / TP.m) === 0 && i % (lcm / TP.n) === 0 ? .55 : .14}" stroke-width="1" ${i % (lcm / TP.m) === 0 && i % (lcm / TP.n) === 0 ? "" : 'stroke-dasharray="3 3"'}/>`; }
    const row = (k, y, col) => { let s = "";
      for (let i = 0; i < k; i++) { const xa = x0 + L * i / k, w = L / k; s += `<rect class="tpb" data-tpr="${k === TP.m ? "m" : "n"}${i}" x="${xa + 2}" y="${y}" width="${w - 4}" height="32" rx="7" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="1.6"/><circle cx="${xa + 9}" cy="${y + 16}" r="4.5" fill="${col}"/>`; }
      return s; };
    g += row(TP.m, 26, ink) + row(TP.n, 92, red);
    g += `<line id="tpHead" x1="${x0}" x2="${x0}" y1="14" y2="144" stroke="${red}" stroke-width="2.5" opacity="0"/>`;
    const lbl = `Timeline: ${TP.m} regular notes on top and ${TP.n} tuplet notes below, taking the same total time; they start together, and a grid of ${lcm} equal steps shows where each note falls.`;
    return `<p class="tplegend"><span class="tpk reg"></span>${TP.m} regular note${TP.m > 1 ? "s" : ""} (top) <span class="tpk tup"></span>${TP.n} tuplet notes (bottom)</p><svg viewBox="0 0 ${W} 156" role="img" aria-label="${lbl}" style="width:100%;max-width:${W}px;display:block;margin:0 auto">${g}</svg>`;
  }
  const tpInfo = () => { const f = TP.m / TP.n, lcm = TP.n * TP.m / gcd(TP.n, TP.m), fr = (a, b) => { const d = gcd(a, b); return `${a / d}/${b / d}`; };
    return `<b>${TP.n} in the time of ${TP.m}.</b> Each tuplet note lasts ${fr(TP.m, TP.n)} of a regular note (${f > 1 ? "longer" : "shorter"}). Counted on a grid of ${lcm}, the regular notes fall every ${lcm / TP.m} steps and the tuplet notes every ${lcm / TP.n}${gcd(TP.n, TP.m) > 1 ? "" : "; they only line up at the start"}.`; };
  function tupletToy() {
    const opt = (id, v, lo, hi) => `<select id="${id}">${Array.from({ length: hi - lo + 1 }, (_, i) => i + lo).map(x => `<option ${x === v ? "selected" : ""}>${x}</option>`).join("")}</select>`;
    return `<div class="toy hw" id="tpToy" style="--hwc:#7A3FC4;--hwt:#fff;--hwf:'hw-righteous'"><div class="hwplate"><span class="hwname">Tuplet Player</span><span class="hwmodel">TP-9</span></div>
      <div class="toy-row" role="group" aria-label="Presets">${TP_PRE.map(([n, m, l]) => `<button class="play" data-tpp="${n},${m}" aria-pressed="${n === TP.n && m === TP.m}">${l.split(":")[0]}</button>`).join("")}</div>
      <div class="toy-row"><label>Play ${opt("tpN", TP.n, 2, 9)} notes</label><label>in the time of ${opt("tpM", TP.m, 1, 8)} regular notes</label></div>
      <div id="tpFig">${tpSVG()}</div>
      <p class="lnote" id="tpInfo" aria-live="polite" style="margin:0">${tpInfo()}</p>
      <div class="toy-row"><button class="play" id="tpGo" aria-pressed="false">▶ Play (loops)</button>
        <label><input type="checkbox" id="tpHM" ${TP.hearM ? "checked" : ""}> Hear regular notes (low)</label><label><input type="checkbox" id="tpHN" ${TP.hearN ? "checked" : ""}> Hear tuplet (high)</label></div>
      <label class="syk" style="max-width:420px">Speed<input type="range" id="tpRate" min="30" max="120" step="1" value="${TP.rate}"><output id="tpRateO">${TP.rate}</output></label>
      <p class="small" style="margin:0">Speed is in regular notes per minute. Listen to each layer alone, then together: the tuplet keeps its own even pulse while the regular notes keep theirs, and both start together at the top of each cycle.</p></div>`;
  }
  function tpSchedule() {
    const look = AC.currentTime + .12, cyc = 60 / TP.rate * TP.m;
    while (TP.next < look) {
      const t = TP.next;
      if (TP.hearM) for (let i = 0; i < TP.m; i++) snd(t + cyc * i / TP.m, "lo", i ? .7 : 1);
      if (TP.hearN) for (let i = 0; i < TP.n; i++) snd(t + cyc * i / TP.n, "hi", i ? .6 : .85);
      TP.next += cyc;
    }
  }
  function tpDraw() {
    const head = document.getElementById("tpHead"); if (!head || !TP.on) { TP.raf = 0; if (head) head.setAttribute("opacity", "0"); document.querySelectorAll(".tpb").forEach(r => r.setAttribute("fill-opacity", ".18")); return; }
    const cyc = 60 / TP.rate * TP.m, ph = (((AC.currentTime - TP.t0) % cyc) + cyc) % cyc / cyc, x0 = 14, L = 620 - x0 - 14;
    head.setAttribute("x1", x0 + L * ph); head.setAttribute("x2", x0 + L * ph); head.setAttribute("opacity", AC.currentTime >= TP.t0 ? "1" : "0");
    document.querySelectorAll(".tpb").forEach(r => { const k = r.dataset.tpr[0] === "m" ? TP.m : TP.n, i = +r.dataset.tpr.slice(1); r.setAttribute("fill-opacity", Math.floor(ph * k) === i ? ".55" : ".18"); });
    TP.raf = requestAnimationFrame(tpDraw);
  }
  function tpStart() { if (!ac()) return; TP.on = true; TP.t0 = TP.next = AC.currentTime + .08; tpSchedule(); TP.timer = setInterval(tpSchedule, 25); if (!TP.raf) TP.raf = requestAnimationFrame(tpDraw); tpBtn(); }
  function tpStop() { TP.on = false; clearInterval(TP.timer); TP.timer = 0; tpBtn(); }
  const tpBtn = () => { const b = document.getElementById("tpGo"); if (b) { b.setAttribute("aria-pressed", String(TP.on)); b.textContent = TP.on ? "■ Stop" : "▶ Play (loops)"; } };
  function tpRefresh() { const f = document.getElementById("tpFig"), i = document.getElementById("tpInfo"); if (f) f.innerHTML = tpSVG(); if (i) i.innerHTML = tpInfo();
    document.querySelectorAll("[data-tpp]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tpp === TP.n + "," + TP.m)));
    const n = document.getElementById("tpN"), m = document.getElementById("tpM"); if (n) n.value = TP.n; if (m) m.value = TP.m;
    if (TP.on) { TP.t0 = TP.next = AC.currentTime + .08; } }

  if (!window.__nvWired) { window.__nvWired = true;
    document.addEventListener("click", e => {
      if (e.target.closest("#mbGo")) { MB.on ? mbStop() : mbStart(); return; }
      const st = e.target.closest("[data-mbstep]"); if (st) { mbSetBpm(MB.bpm + +st.dataset.mbstep); return; }
      if (e.target.closest("#mbTap")) { const now = performance.now(); MB.taps = MB.taps.filter(x => now - x < 2500).concat(now); if (MB.taps.length > 1) { const d = (MB.taps[MB.taps.length - 1] - MB.taps[0]) / (MB.taps.length - 1); mbSetBpm(60000 / d); } return; }
      if (e.target.closest("#tpGo")) { TP.on ? tpStop() : tpStart(); return; }
      const pp = e.target.closest("[data-tpp]"); if (pp) { [TP.n, TP.m] = pp.dataset.tpp.split(",").map(Number); tpRefresh(); }
    });
    document.addEventListener("input", e => {
      const k = e.target.dataset && e.target.dataset.mb; if (k) { MB[k] = +e.target.value; const o = document.querySelector(`[data-mbo="${k}"]`); if (o) o.textContent = MB[k]; e.target.setAttribute("aria-valuetext", MB[k] + " percent"); return; }
      if (e.target.id === "mbBpm") { mbSetBpm(+e.target.value, e.target); return; }
      if (e.target.id === "tpRate") { const old = 60 / TP.rate * TP.m, ph = TP.on ? ((AC.currentTime - TP.t0) % old) / old : 0; TP.rate = +e.target.value; document.getElementById("tpRateO").textContent = TP.rate;
        if (TP.on) { TP.t0 = AC.currentTime - ph * 60 / TP.rate * TP.m; TP.next = TP.t0 + 60 / TP.rate * TP.m; } }
    });
    document.addEventListener("change", e => {
      if (e.target.id === "mbBpmN") { mbSetBpm(+e.target.value, e.target); return; }
      if (e.target.id === "mbMeter") { const [, b, c] = MB_METERS[+e.target.value]; MB.beats = b; MB.comp = c; document.getElementById("mbLights").innerHTML = mbLights(); document.getElementById("mbMix").innerHTML = mbSliders(); document.getElementById("mbUnit").textContent = c ? "♩." : "♩"; document.getElementById("mbMeterShow").textContent = MB_METERS[+e.target.value][0].split(" ")[0]; return; }
      if (e.target.id === "tpN" || e.target.id === "tpM") { TP[e.target.id === "tpN" ? "n" : "m"] = +e.target.value; tpRefresh(); return; }
      if (e.target.id === "tpHM") TP.hearM = e.target.checked; if (e.target.id === "tpHN") TP.hearN = e.target.checked;
    });
    setInterval(() => { if (MB.on && !document.getElementById("mbToy")) mbStop(); if (TP.on && !document.getElementById("tpToy")) tpStop(); }, 300);
  }

  // ===== Rhythm grid (lesson step after "Counting"): a drum machine. Mode "count": one row of boxes, spoken with Adam's counting syllables
  // (assets/count-voice-Adam/). Mode "beat": eight rows of Adam's beatbox one-shots (assets/audio/beatbox/, round-robin through each sound's
  // takes), one sound per box, notated on a percussion staff (hi-hat F5, snare C5, ooh B4, sweep A4, shaker G4, kick F4, KKhh 2 E4, KKhh 1 D4).
  // Each beat is notated on its own: rests before the first attack, then each attack lasts until the next one or the end of the beat.
  // Audio: its own lookahead scheduler on this file's AudioContext; samples → (beatbox: distortion) → dry + convolution reverb → out.
  const RG = { mode: "count", meter: "4/4", on: {}, bb: {}, bpm: 76, click: true, rev: 15, dist: 0, playing: false, timer: 0, next: 0, step: 0, rr: {}, hl: [] };
  const RG_M = ["2/4", "3/4", "4/4", "5/4", "6/8", "9/8", "12/8", "15/8"];
  const BB = [["hh", "Hi-hat", "F5", 5], ["sn", "Snare", "C5", 4], ["oo", "Ooh", "B4", 3], ["sw", "Sweep", "A4", 0], ["sh", "Shaker", "G4", 0], ["kk", "Kick", "F4", 4], ["k2", "KKhh 2", "E4", 0], ["k1", "KKhh 1", "D4", 0]];
  const BBF = { hh: "hihat", sn: "snare", oo: "ooh", sw: "sweep", sh: "shaker", kk: "kick", k2: "kkhh-2", k1: "kkhh-1" };
  const bbFiles = r => { const n = BB.find(x => x[0] === r)[3]; return n ? Array.from({ length: n }, (_, i) => `assets/audio/beatbox/${BBF[r]}-${i + 1}.wav`) : [`assets/audio/beatbox/${BBF[r]}.wav`]; };
  const rgInfo = m => { const [n, d] = m.split("/").map(Number), comp = d === 8 && n % 3 === 0; return { comp, beats: comp ? n / 3 : n, per: comp ? 3 : 4, unit: comp ? .5 : .25 }; };
  // meter as two choices: how each beat divides (simple 2 / compound 3) × how many beats in a bar
  const RG_PAIR = { "2/4": "6/8", "3/4": "9/8", "4/4": "12/8", "5/4": "15/8", "6/8": "2/4", "9/8": "3/4", "12/8": "4/4", "15/8": "5/4" };
  const RG_NB = { 2: "duple", 3: "triple", 4: "quadruple", 5: "quintuple" };
  const rgMeterOf = (comp, beats) => comp ? beats * 3 + "/8" : beats + "/4";
  function rgWhat(m) { const I = rgInfo(m);
    return `<b>${m}</b> is <b>${I.comp ? "compound" : "simple"} ${RG_NB[I.beats]}</b>: ${I.beats} ${I.comp ? "dotted-quarter" : "quarter-note"} beats in each bar, each dividing into <b>${I.comp ? "three" : "two"}</b> eighth notes (count ${Array.from({ length: Math.min(I.beats, 4) }, (_, b) => I.comp ? `${b + 1} &amp; a` : `${b + 1} &amp;`).join(" ")}${I.beats > 4 ? " …" : ""}).`; }
  // presets in Counting mode: the beats, the divisions (eighth notes), or every box
  function rgPreset(v, I) { RG.on = {}; for (let b = 0; b < I.beats; b++) for (let j = 0; j < I.per; j++) {
    const on = v === "all" || (v === "beats" && j === 0) || (v === "div" && (I.comp || j % 2 === 0)) || (v === "rand" && (j === 0 ? Math.random() < .75 : Math.random() < .4)); if (on) RG.on[rgKey(b, j)] = true; } }
  function rgPresetOf(I) { const has = (b, j) => !!RG.on[rgKey(b, j)]; let beats = true, div = true, all = true;
    for (let b = 0; b < I.beats; b++) for (let j = 0; j < I.per; j++) { const x = has(b, j); if (x !== (j === 0)) beats = false; if (x !== (I.comp || j % 2 === 0)) div = false; if (!x) all = false; }
    return div ? "div" : all ? "all" : beats ? "beats" : null; }   // in compound meter the divisions are every box
  function rgSetMeter(m, preset) { const was = rgInfo(RG.meter), p = preset || (RG.mode === "beat" ? null : rgPresetOf(was)) || "beats"; RG.meter = m; const I = rgInfo(m);
    if (RG.mode === "beat") { RG.bb = {}; for (let b = 0; b < I.beats; b++) for (let j = 0; j < I.per; j++) { const key = rgKey(b, j); if (j === 0) rgSet(b % 2 ? "sn" : "kk", key, true); else if (I.comp || j === 2) rgSet("hh", key, true); } }
    else rgPreset(p, I); }
  const rgSyl = (b, j, comp) => j === 0 ? String(b + 1) : comp ? ["and", "a"][j - 1] : ["e", "and", "a"][j - 1];
  const rgShow = s => s === "and" ? "&" : s;
  const rgKey = (b, j) => b + "." + j;
  const rgRows = () => RG.mode === "beat" ? BB.map(x => x[0]) : ["c"];
  const rgIsOn = (r, key) => r === "c" ? !!RG.on[key] : !!(RG.bb[r] && RG.bb[r][key]);
  const rgSet = (r, key, v) => { if (r === "c") RG.on[key] = v; else (RG.bb[r] = RG.bb[r] || {})[key] = v; };
  const rgKeysAt = key => RG.mode === "beat" ? BB.filter(x => rgIsOn(x[0], key)).map(x => x[2]) : (RG.on[key] ? [P] : []);
  function rgBeat(b, I) {
    const on = []; for (let j = 0; j < I.per; j++) if (rgKeysAt(rgKey(b, j)).length) on.push(j);
    const len = I.per * I.unit, D = { .25: "16", .5: "8", .75: "8d", 1: "q", 1.5: "qd" };
    if (!on.length) return [{ k: [], d: I.comp ? "qd" : "q" }];
    const out = [], lead = on[0] * I.unit, R = d => ({ k: [], d });
    if (lead) out.push(...(I.comp ? [R(lead === 1 ? "q" : "8")] : { .25: [R("16")], .5: [R("8")], .75: [R("8"), R("16")] }[lead]));
    on.forEach((j, i) => { const end = i + 1 < on.length ? on[i + 1] * I.unit : len; out.push({ k: rgKeysAt(rgKey(b, j)), d: D[end - j * I.unit] }); });
    return out;
  }
  const rgSpec = () => { const I = rgInfo(RG.meter), notes = []; for (let b = 0; b < I.beats; b++) notes.push(...rgBeat(b, I));
    return { type: "score", clefs: ["percussion"], time: RG.meter, vf: "C", sig: {}, bpm: RG.bpm, final: true, minBar: 300, bars: [{ t: [notes] }] }; };
  const rgRowHTML = (r, lab, I) => `<div class="rg-row">${lab ? `<span class="rg-lab">${lab}</span>` : ""}${Array.from({ length: I.beats }, (_, b) => `<div class="rg-beat">${Array.from({ length: I.per }, (_, j) => { const s = rgSyl(b, j, I.comp), key = rgKey(b, j);
      return `<button type="button" class="rg-b${j === 0 ? " big" : ""}" data-rg="${r}|${key}" aria-pressed="${rgIsOn(r, key)}" aria-label="${lab ? lab + ", " : ""}beat ${b + 1}${j ? ", " + (s === "and" ? "and" : s) : ""}">${rgShow(s)}</button>`; }).join("")}</div>`).join("")}</div>`;
  function rgHTML() {
    const I = rgInfo(RG.meter), beat = RG.mode === "beat";
    return `<div class="toy rg hw" id="rgToy" style="--hwc:#D8232A;--hwt:#fff;--hwf:'hw-bungee'"><div class="hwplate"><span class="hwname">Rhythm Grid</span><span class="hwmodel">RG-4</span></div>
      <div class="toy-row"><div class="toy-row" role="group" aria-label="Sound"><button class="play" data-rgmode="count" aria-pressed="${!beat}">Counting</button><button class="play" data-rgmode="beat" aria-pressed="${beat}">Beatbox</button></div>
      </div>
      <p class="small rg-try"><b>Try this:</b> keep the same number of beats and switch between <b>2 · simple</b> and <b>3 · compound</b>: the beats stay put, but each one splits in two (1 &amp;) or in three (1 &amp; a). Then keep the kind of beat and step through <b>duple, triple, quadruple</b>: the bar gets longer, and beat 1 still gets the high click. Or press a <b>Hear the difference</b> button and listen while the grid changes.</p>
      <div class="toy-row rg-meter"><span class="small"><b>Each beat divides into</b></span><span role="group" aria-label="Each beat divides into"><button class="play" data-rgk="0" aria-pressed="${!I.comp}">2 · simple</button><button class="play" data-rgk="1" aria-pressed="${I.comp}">3 · compound</button></span></div>
      <div class="toy-row rg-meter"><span class="small"><b>Beats in a bar</b></span><span role="group" aria-label="Beats in a bar">${[2, 3, 4, 5].map(n => `<button class="play" data-rgn="${n}" aria-pressed="${I.beats === n}">${n} · ${RG_NB[n]}</button>`).join("")}</span></div>
      <p class="rg-what" id="rgWhat" aria-live="polite">${rgWhat(RG.meter)}</p>
      <div class="toy-row" role="group" aria-label="Hear the difference"><span class="small"><b>Hear the difference</b></span><button class="play" data-rgtour="sc" aria-pressed="${RG.tour && RG.tour.id === "sc" ? "true" : "false"}">Simple vs. compound</button><button class="play" data-rgtour="n" aria-pressed="${RG.tour && RG.tour.id === "n" ? "true" : "false"}">Duple, triple, quadruple</button></div>
      <div class="toy-row" role="group" aria-label="Patterns">${beat ? `<button class="play" data-rgp="groove">Basic groove</button>` : `<button class="play" data-rgp="beats">Beats only</button><button class="play" data-rgp="div">Divisions (eighths)</button><button class="play" data-rgp="all">Every box</button>`}<button class="play" data-rgp="rand">Surprise me</button><button class="play" data-rgp="clear">Clear</button></div>
      <div class="staff rg-staff" id="rgStaff" aria-hidden="true"></div>
      <p class="sr" id="rgSay" aria-live="polite"></p>
      <p class="small" style="margin:0">Each box is one ${I.comp ? "eighth note (beats divide in three: 1 &amp; a)" : "sixteenth note (beats divide in four: 1 e &amp; a)"}. A note lasts until the next box that's on, or the end of its beat; empty boxes at the start of a beat are rests.${beat ? " Each sound sits on its own line or space of the staff, and each box holds one sound: turning on a new sound in a box replaces the old one." : ""}</p>
      <div class="rg-wrap" tabindex="0" role="region" aria-label="Rhythm grid"><div class="rg-grid${beat ? " bb" : ""}" role="group" aria-label="One box per ${I.comp ? "eighth note" : "sixteenth note"}; turn boxes on to make the rhythm">${beat ? BB.map(x => rgRowHTML(x[0], x[1], I)).join("") : rgRowHTML("c", "", I)}</div></div>
      <div class="toy-row"><button class="play" id="rgGo" aria-pressed="${RG.playing}">${RG.playing ? "■ Stop" : "▶ Play (loops)"}</button>
        <label><input type="checkbox" id="rgClick" ${RG.click ? "checked" : ""}> Click on the beat</label>
        <label>Tempo <input type="range" id="rgBpm" min="40" max="140" step="1" value="${RG.bpm}"><output id="rgBpmO">${RG.bpm}</output></label></div>
      <div class="toy-row"><label>Reverb <input type="range" id="rgRev" min="0" max="100" step="1" value="${RG.rev}"><output id="rgRevO">${RG.rev}</output></label>
        ${beat ? `<label>Distortion <input type="range" id="rgDist" min="0" max="100" step="1" value="${RG.dist}"><output id="rgDistO">${RG.dist}</output></label>` : ""}</div></div>`;
  }
  // ---------- audio ----------
  const RGB = {};   // url → AudioBuffer (with ._lv), null if it failed
  const rgLevel = buf => { const d = buf.getChannelData(0); let ss = 0, n = 0, pk = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > pk) pk = a; if (a > .01) { ss += a * a; n++; } }
    const rms = n ? Math.sqrt(ss / n) : .1; return Math.min(.12 / Math.max(rms, 1e-4), .95 / Math.max(pk, 1e-4)); };
  const rgLoad = urls => Promise.all(urls.filter(u => !(u in RGB)).map(u => fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })
    .then(b => new Promise((res, rej) => AC.decodeAudioData(b, res, rej))).then(buf => { buf._lv = rgLevel(buf); RGB[u] = buf; }).catch(() => { RGB[u] = null; })));
  let FX = null;
  function rgFX() {
    if (FX) return FX;
    const out = AC.createGain(), dry = AC.createGain(), wet = AC.createGain(), cv = AC.createConvolver(), bb = AC.createGain(), ws = AC.createWaveShaper(), post = AC.createGain(), voice = AC.createGain();
    const L = AC.sampleRate * 2.2, ir = AC.createBuffer(2, L, AC.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3); }
    cv.buffer = ir; bb.connect(ws); ws.connect(post); post.connect(out); voice.connect(out); out.connect(dry); out.connect(cv); cv.connect(wet); dry.connect(AC.destination); wet.connect(AC.destination);
    FX = { out, dry, wet, ws, post, bb, voice }; rgMix(); return FX;
  }
  function rgMix() {
    if (!FX) return; const t = AC.currentTime, r = RG.rev / 100, k = RG.dist / 100 * 60;
    FX.wet.gain.setTargetAtTime(r * .7, t, .03); FX.dry.gain.setTargetAtTime(1 - r * .35, t, .03);
    const c = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; c[i] = k ? (1 + k) * x / (1 + k * Math.abs(x)) : x; }
    FX.ws.curve = c; FX.post.gain.setTargetAtTime(k ? 1 / (1 + k * .06) : 1, t, .03);
  }
  function rgSample(url, t, vol, dest, stopAt) { const buf = RGB[url]; if (!buf) return;
    const s = AC.createBufferSource(), g = AC.createGain(), lv = (buf._lv || 1) * vol; s.buffer = buf; g.gain.setValueAtTime(lv, t);
    if (stopAt) { g.gain.setValueAtTime(lv, Math.max(t, stopAt - .02)); g.gain.linearRampToValueAtTime(0, stopAt); }
    s.connect(g); g.connect(dest); s.start(t); if (stopAt) s.stop(stopAt + .01); }
  // "Hear the difference": play each meter of a list for two bars, switching at the bar line
  const RG_TOURS = { sc: () => [["2/4", "div"], ["6/8", "div"], ["3/4", "div"], ["9/8", "div"], ["4/4", "div"], ["12/8", "div"]], n: () => (rgInfo(RG.meter).comp ? ["6/8", "9/8", "12/8"] : ["2/4", "3/4", "4/4"]).map(m => [m, "beats"]) };
  function rgTourNext(t) { const T = RG.tour; T.i = (T.i + 1) % T.list.length; const [m, p] = T.list[T.i]; rgSetMeter(m, RG.mode === "beat" ? null : p); T.left = 2;
    RG.hl.push(setTimeout(() => { if (RG.root && RG.tour === T) { const tg = RG.root.querySelector("#rgToy"); if (tg) { tg.outerHTML = rgHTML(); rgWire(RG.root); } } }, Math.max(0, (t - AC.currentTime) * 1000))); }
  function rgSchedule() {
    let I = rgInfo(RG.meter), n = I.beats * I.per, dt = 60 / RG.bpm / I.per; const look = AC.currentTime + .12;
    while (RG.next < look) {
      if (RG.tour && RG.step % n === 0) { if (RG.tour.left <= 0) { rgTourNext(RG.next); RG.step = 0; I = rgInfo(RG.meter); n = I.beats * I.per; dt = 60 / RG.bpm / I.per; } RG.tour.left--; }
      const i = RG.step % n, b = Math.floor(i / I.per), j = i % I.per, key = rgKey(b, j), t = RG.next;
      if (RG.click && j === 0) snd(t, b ? "click" : "hi", b ? .45 : .6);
      if (RG.mode === "beat") BB.forEach(([r]) => { if (rgIsOn(r, key)) { const f = bbFiles(r), k2 = RG.rr[r] = ((RG.rr[r] || 0) + 1) % f.length; rgSample(f[k2], t, .9, FX.bb); } });
      else if (RG.on[key]) { let m = 1; while (m < n && !RG.on[rgKey(Math.floor(((i + m) % n) / I.per), (i + m) % n % I.per)]) m++;
        rgSample(`assets/count-voice-Adam/${rgSyl(b, j, I.comp)}.wav`, t, j ? .85 : 1, FX.voice, t + m * dt); }
      RG.hl.push(setTimeout(() => { document.querySelectorAll(".rg-b.now").forEach(x => x.classList.remove("now")); document.querySelectorAll(`[data-rg$="|${key}"]`).forEach(x => x.classList.add("now")); }, Math.max(0, (t - AC.currentTime) * 1000)));
      if (RG.hl.length > 64) RG.hl.splice(0, 32);
      RG.next += dt; RG.step++;
    }
  }
  function rgStop() { RG.playing = false; RG.tour = null; document.querySelectorAll("[data-rgtour]").forEach(x => x.setAttribute("aria-pressed", "false")); clearInterval(RG.timer); RG.timer = 0; RG.hl.forEach(clearTimeout); RG.hl = []; document.querySelectorAll(".rg-b.now").forEach(x => x.classList.remove("now"));
    const g = document.getElementById("rgGo"); if (g) { g.setAttribute("aria-pressed", "false"); g.textContent = "▶ Play (loops)"; } }
  function rgStart() {
    if (!ac()) return; rgFX(); RG.playing = true;
    const g = document.getElementById("rgGo"); if (g) { g.setAttribute("aria-pressed", "true"); g.textContent = "■ Stop"; }
    const urls = RG.mode === "beat" ? BB.flatMap(x => bbFiles(x[0])) : ["1", "2", "3", "4", "5", "e", "and", "a"].map(s => `assets/count-voice-Adam/${s}.wav`);
    rgLoad(urls).then(() => { if (!RG.playing) return; RG.next = AC.currentTime + .08; RG.step = 0; rgSchedule(); RG.timer = setInterval(() => { if (!document.getElementById("rgToy")) { rgStop(); return; } rgSchedule(); }, 25); });
  }
  function rgWire(root) {
    const toy = root.querySelector("#rgToy"); if (!toy) return;
    const draw = () => { const st = toy.querySelector("#rgStaff"); RGdraw(st, rgSpec());
      const I = rgInfo(RG.meter), words = []; for (let b = 0; b < I.beats; b++) for (let j = 0; j < I.per; j++) { const ks = rgKeysAt(rgKey(b, j)); if (ks.length) words.push(RG.mode === "beat" ? BB.filter(x => ks.includes(x[2])).map(x => x[1]).join("+") : rgShow(rgSyl(b, j, I.comp))); }
      toy.querySelector("#rgSay").textContent = words.length ? "Pattern: " + words.join(", ") : "No boxes on: a bar of rests."; };
    const rebuild = () => { toy.outerHTML = rgHTML(); rgWire(root); };
    toy.addEventListener("click", e => {
      const b = e.target.closest("[data-rg]");
      if (b) { const [r, key] = b.dataset.rg.split("|"), v = !rgIsOn(r, key);
        if (v && r !== "c") BB.forEach(([o]) => { if (o !== r && rgIsOn(o, key)) { rgSet(o, key, false); const x = toy.querySelector(`[data-rg="${o}|${key}"]`); if (x) x.setAttribute("aria-pressed", "false"); } });   // one sound per box
        rgSet(r, key, v); b.setAttribute("aria-pressed", String(v)); draw(); return; }
      const m = e.target.closest("[data-rgmode]"); if (m) { if (RG.mode !== m.dataset.rgmode) { RG.mode = m.dataset.rgmode; const was = RG.playing; if (was) rgStop(); rebuild(); if (was) rgStart(); } return; }
      const p = e.target.closest("[data-rgp]");
      if (p) { const I = rgInfo(RG.meter), v = p.dataset.rgp;
        if (RG.mode === "beat") { RG.bb = {};
          for (let bb = 0; bb < I.beats; bb++) for (let j = 0; j < I.per; j++) { const key = rgKey(bb, j);
            if (v === "groove") { if (j === 0) rgSet(bb % 2 ? "sn" : "kk", key, true); else if (I.comp || j === 2) rgSet("hh", key, true); }
            if (v === "rand") { const x = Math.random(), r = j === 0 ? (x < .45 ? "kk" : x < .75 ? "sn" : x < .9 ? "hh" : "") : (x < .35 ? "hh" : x < .45 ? "kk" : x < .52 ? "sn" : x < .6 ? "sh" : x < .66 ? "k1" : x < .72 ? "k2" : x < .76 ? "oo" : ""); if (r) rgSet(r, key, true); } } }
        else if (v === "clear") RG.on = {}; else rgPreset(v, I);
        toy.querySelectorAll("[data-rg]").forEach(x => { const [r, key] = x.dataset.rg.split("|"); x.setAttribute("aria-pressed", String(rgIsOn(r, key))); }); draw(); return; }
      const kb = e.target.closest("[data-rgk], [data-rgn]");
      if (kb) { const I = rgInfo(RG.meter), comp = kb.dataset.rgk ? kb.dataset.rgk === "1" : I.comp, beats = kb.dataset.rgn ? +kb.dataset.rgn : I.beats, m = rgMeterOf(comp, beats);
        if (m !== RG.meter) { RG.tour = null; rgSetMeter(m); RG.step = 0; rebuild(); } return; }
      const tb = e.target.closest("[data-rgtour]");
      if (tb) { const id = tb.dataset.rgtour; if (RG.tour && RG.tour.id === id) { rgStop(); return; } const list = RG_TOURS[id](); RG.tour = { id, list, i: 0, left: 2 }; rgSetMeter(list[0][0], RG.mode === "beat" ? null : list[0][1]); RG.step = 0; rebuild(); if (!RG.playing) rgStart(); return; }
      if (e.target.closest("#rgGo")) RG.playing ? rgStop() : rgStart();
    });
    RG.root = root;
    toy.querySelector("#rgClick").onchange = e => { RG.click = e.target.checked; };
    toy.querySelector("#rgBpm").oninput = e => { RG.bpm = +e.target.value; toy.querySelector("#rgBpmO").textContent = RG.bpm; };
    toy.querySelector("#rgRev").oninput = e => { RG.rev = +e.target.value; toy.querySelector("#rgRevO").textContent = RG.rev; rgMix(); };
    const d = toy.querySelector("#rgDist"); if (d) d.oninput = e => { RG.dist = +e.target.value; toy.querySelector("#rgDistO").textContent = RG.dist; rgMix(); };
    draw();
  }
  let RGdraw = () => {};
  RG.on = { "0.0": true, "1.0": true, "1.2": true, "2.0": true, "2.1": true, "2.2": true, "2.3": true, "3.0": true };
  RG.bb = { hh: { "0.2": true, "1.2": true, "2.2": true, "3.2": true }, kk: { "0.0": true, "2.0": true, "2.3": true }, sn: { "1.0": true, "3.0": true } };


  // ---------- lesson toys: small hands-on activities inside the steps ----------
  const GL = { w: "𝅝", hdd: "𝅗𝅥..", hd: "𝅗𝅥.", h: "𝅗𝅥", qdd: "♩..", qd: "♩.", q: "♩", "8d": "♪.", "8": "♪", "16": "𝅘𝅥𝅯" };
  const NM = { w: "whole note", hdd: "double-dotted half", hd: "dotted half", h: "half note", qdd: "double-dotted quarter", qd: "dotted quarter", q: "quarter note", "8d": "dotted eighth", "8": "eighth note", "16": "sixteenth note" };
  const DUR = { w: 4, hdd: 3.5, hd: 3, h: 2, qdd: 1.75, qd: 1.5, q: 1, "8d": .75, "8": .5, "16": .25 };
  const TOK = Object.fromEntries(Object.entries(DUR).map(([k, v]) => [v, k]));
  const say = (el, t, cls) => { el.textContent = t; el.className = "nvmsg" + (cls ? " " + cls : ""); };
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const TOYS = {
    // 1. put note values in order, shortest to longest (drag, or select a card and move it with the arrow buttons/keys)
    order: {
      html: () => `<div class="nvtoy" id="tyOrder"><h3>Try it: shortest to longest</h3><p class="note">Drag the cards into order, from the shortest value to the longest. (Or select a card and use ← and → to move it.)</p>
        <div class="nvcards" role="listbox" aria-label="Note values to put in order" aria-orientation="horizontal"></div>
        <div class="nvbtns"><button type="button" class="btn" data-ty="check">Check</button><button type="button" class="btn" data-ty="shuffle">Shuffle</button></div><p class="nvmsg" role="status" aria-live="polite"></p></div>`,
      wire(root) {
        const box = root.querySelector("#tyOrder"); if (!box) return;
        const list = box.querySelector(".nvcards"), msg = box.querySelector(".nvmsg");
        const ALL = ["16", "8", "q", "h", "w"];   // no dotted values: dots come later in the lesson
        let order = [], sel = -1;
        const draw = (focusI) => {
          list.innerHTML = order.map((t, i) => `<button type="button" class="nvcard${i === sel ? " sel" : ""}" role="option" aria-selected="${i === sel}" data-i="${i}" aria-label="${NM[t]}, position ${i + 1} of ${order.length}"><span class="g" aria-hidden="true">${GL[t]}</span><span class="n">${NM[t]}</span></button>`).join("");
          if (focusI != null && list.children[focusI]) list.children[focusI].focus();
        };
        const fresh = () => { do { order = shuffle(ALL); } while (order.every((t, i) => t === ALL[i])); sel = -1; say(msg, ""); draw(); };
        const move = (i, j) => { if (j < 0 || j >= order.length) return; const [x] = order.splice(i, 1); order.splice(j, 0, x); sel = j; say(msg, ""); draw(j); };
        list.addEventListener("click", e => { const c = e.target.closest(".nvcard"); if (!c || list._dragged) return; const i = +c.dataset.i; sel = sel === i ? -1 : i; draw(i); });
        list.addEventListener("keydown", e => { const c = e.target.closest(".nvcard"); if (!c) return; const i = +c.dataset.i;
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(i, i + (e.key === "ArrowLeft" ? -1 : 1)); } });
        // pointer drag: the card follows the pointer; dropping it over another card's position moves it there
        list.addEventListener("pointerdown", e => { const c = e.target.closest(".nvcard"); if (!c) return; const i = +c.dataset.i, x0 = e.clientX, y0 = e.clientY; let moved = false; list._dragged = false;
          const mv = ev => { const dx = ev.clientX - x0, dy = ev.clientY - y0; if (!moved && Math.hypot(dx, dy) < 6) return; moved = true; c.classList.add("drag"); c.style.transform = `translate(${dx}px,${dy}px)`; };
          const up = ev => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); c.style.transform = ""; c.classList.remove("drag");
            if (!moved) return; list._dragged = true; setTimeout(() => list._dragged = false, 0);
            const cards = [...list.children]; let j = cards.findIndex(k => { const r = k.getBoundingClientRect(); return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom; });
            if (j < 0) { const r = cards.map(k => k.getBoundingClientRect()); j = r.reduce((b, q, n) => Math.abs(q.left + q.width / 2 - ev.clientX) + Math.abs(q.top + q.height / 2 - ev.clientY) < Math.abs(r[b].left + r[b].width / 2 - ev.clientX) + Math.abs(r[b].top + r[b].height / 2 - ev.clientY) ? n : b, 0); }
            move(i, j); };
          document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); });
        box.querySelector('[data-ty="shuffle"]').onclick = fresh;
        box.querySelector('[data-ty="check"]').onclick = () => {
          const bad = order.findIndex((t, i) => i && DUR[order[i - 1]] > DUR[t]);
          if (bad < 0) say(msg, "Right: each value lasts longer than the one before it.", "ok");
          else say(msg, `Not yet: the ${NM[order[bad - 1]]} (${frac(DUR[order[bad - 1]])} beat${DUR[order[bad - 1]] > 1 ? "s" : ""} in 4/4) is longer than the ${NM[order[bad]]} (${frac(DUR[order[bad]])}) after it.`, "no");
        };
        fresh();
      },
    },
    // 2. click between notes to join their flags into a beam; beams should show the beats
    beam: {
      SETS: [["4/4", "8 8 8 8 8 8 8 8", 1], ["3/4", "8 8 16 16 16 16 8 8", 1], ["6/8", "8 8 8 8 8 8", 1.5], ["2/4", "16 16 16 16 8 16 16", 1]],
      html: () => `<div class="nvtoy" id="tyBeam"><h3>Try it: flags into beams</h3><p class="note">Press the buttons under the staff to join neighboring notes with a beam. Beam the notes of each beat together, so the reader can see the beats.</p>
        <div class="staff nvstaff" aria-hidden="true"></div><div class="nvjoins" role="group" aria-label="Join notes with beams"></div>
        <div class="nvbtns"><button type="button" class="btn" data-ty="play">▶ Play</button><button type="button" class="btn" data-ty="next">Another rhythm</button><label class="nvchk"><input type="checkbox" data-ty="nums"> Show beat numbers</label></div><p class="nvmsg" role="status" aria-live="polite"></p></div>`,
      wire(root, H, tools) {
        const box = root.querySelector("#tyBeam"); if (!box) return;
        const st = box.querySelector(".nvstaff"), row = box.querySelector(".nvjoins"), msg = box.querySelector(".nvmsg");
        let k = 0, toks, beat, ts, join;
        const pos = () => { let p = 0; return toks.map(t => { const s = p; p += DUR[t]; return s; }); };
        const spec = () => { const groups = []; let g = 0; toks.forEach((t, i) => { if (i && join[i - 1]) groups[i] = groups[i - 1]; else groups[i] = "g" + (++g); });
          const cnt = {}; groups.forEach(x => cnt[x] = (cnt[x] || 0) + 1);
          return { type: "score", clefs: ["percussion"], time: ts, vf: "C", sig: {}, bpm: 84, beam: join.some(Boolean) ? undefined : false, minBar: 300, beatNums: box.querySelector('[data-ty="nums"]').checked,
            bars: [{ t: [toks.map((t, i) => Object.assign({ k: [P], d: t }, cnt[groups[i]] > 1 ? { bm: groups[i] } : {}))] }] }; };
        const judge = () => { const p = pos(); let wrong = 0, missing = 0;
          for (let i = 0; i < toks.length - 1; i++) { const same = Math.floor(p[i] / beat + 1e-9) === Math.floor(p[i + 1] / beat + 1e-9);
            const half = ts === "4/4" && toks[i] === "8" && toks[i + 1] === "8" && Math.abs(p[i + 1] - 2) > 1e-9;   // 4/4 eighths may also be beamed in half bars
            if (join[i] && !same && !half) wrong++; if (!join[i] && same) missing++; }
          if (wrong) say(msg, `${wrong === 1 ? "One beam crosses" : wrong + " beams cross"} into the next beat. Beams should stop at the beat${ts === "4/4" ? " (or, for eighths in 4/4, at the middle of the bar)" : ""}.`, "no");
          else if (missing) say(msg, `Good so far. ${missing} more join${missing > 1 ? "s" : ""} to make: every note in a beat should share one beam.`, "");
          else { const halves = toks.some((t, i) => i < toks.length - 1 && join[i] && Math.floor(p[i] / beat + 1e-9) !== Math.floor(p[i + 1] / beat + 1e-9));
            say(msg, halves ? "Done. Beaming eighths in half bars is fine in 4/4, as long as no beam crosses the middle of the bar." : `Done: each beam is one beat${ts === "6/8" ? " (three eighths, a dotted quarter)" : ""}, so the beats are easy to see.`, "ok"); } };
        const draw = (fi) => { tools.drawStaff(st, spec());
          row.innerHTML = toks.map((t, i) => i < toks.length - 1 ? `<button type="button" class="nvjoin" data-j="${i}" aria-pressed="${!!join[i]}" aria-label="Join note ${i + 1} (${NM[t]}) to note ${i + 2}">${join[i] ? "⌒" : "+"}<span>${i + 1}–${i + 2}</span></button>` : "").join("");
          if (fi != null) { const b = row.querySelector(`[data-j="${fi}"]`); if (b) b.focus(); } };
        const load = () => { [ts, , beat] = TOYS.beam.SETS[k]; toks = TOYS.beam.SETS[k][1].split(" "); join = toks.map(() => false); say(msg, ""); draw(); };
        row.addEventListener("click", e => { const b = e.target.closest("[data-j]"); if (!b) return; const i = +b.dataset.j; join[i] = !join[i]; draw(i); judge(); });
        box.querySelector('[data-ty="next"]').onclick = () => { k = (k + 1) % TOYS.beam.SETS.length; load(); };
        box.querySelector('[data-ty="nums"]').onchange = () => draw();
        box.querySelector('[data-ty="play"]').onclick = () => tools.play(H.withClick(spec()));
        load();
      },
    },
    // 3. add bar lines: a stream of beat-long notes (quarters or dotted quarters); press the gaps to add bar lines
    bars: {
      MS: [["2/4", "q", 2], ["3/4", "q", 3], ["4/4", "q", 4], ["6/8", "qd", 2], ["9/8", "qd", 3]],
      html: () => `<div class="nvtoy" id="tyBars"><h3>Try it: where do the bar lines go?</h3><p class="note">Each note below is one beat. Pick a time signature, then press the gaps to add a bar line after every bar's worth of beats.</p>
        <div class="nvbtns" role="group" aria-label="Time signature">${TOYS.bars.MS.map(([t], i) => `<button type="button" class="lk" data-ms="${i}" aria-pressed="${i === 1}">${t}</button>`).join("")}</div>
        <div class="nvbl"></div><div class="nvbtns"><button type="button" class="btn" data-ty="check">Check</button><button type="button" class="btn" data-ty="clear">Clear</button></div><p class="nvmsg" role="status" aria-live="polite"></p></div>`,
      wire(root) {
        const box = root.querySelector("#tyBars"); if (!box) return;
        const area = box.querySelector(".nvbl"), msg = box.querySelector(".nvmsg");
        let m = 1, on = new Set(), done = false; const N = 12;
        const draw = (fi) => { const [ts, t, per] = TOYS.bars.MS[m];
          const beat = t === "qd" ? "a dotted quarter note gets the beat (three eighth notes)" : `a ${NM[t]} gets the beat`;
          let h = `<p class="blinfo"><b>${ts}</b>: ${per} beats per bar; ${beat}.</p><div class="blrow" role="group" aria-label="${N} beats in ${ts}, one ${NM[t]} each. Each gap is a button: press it to add or remove a bar line."><span class="blts" aria-hidden="true"><span>${ts.split("/")[0]}</span><span>${ts.split("/")[1]}</span></span>`;
          for (let i = 1; i <= N; i++) { h += `<span class="blu"><span class="bln" style="--w:${t === "q" ? 24 : 28}px" role="img" aria-label="Beat ${i}: ${NM[t]}">${GL[t]}</span>`;
            if (i < N) { const sel = on.has(i), ok = i % per === 0, cls = !done ? "" : sel && ok ? " good" : sel ? " bad" : ok ? " miss" : "";
              h += `<button type="button" class="blgap${sel ? " on" : ""}${cls}" data-g="${i}" aria-pressed="${sel}" aria-label="Bar line after beat ${i}"><i></i></button>`; }
            else h += `<span class="blend" aria-hidden="true"></span>`;
            h += `</span>`; }   // each beat and the gap after it wrap together, so the gap at the end of a line stays on that line
          area.innerHTML = h + `</div>` + (done ? `<p class="bllegend"><span class="good">█</span> correct <span class="bad">█</span> not a bar line <span class="miss">┆</span> missed</p>` : "");
          if (fi != null) { const b = area.querySelector(`[data-g="${fi}"]`); if (b) b.focus(); } };
        area.addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (!b) return; const i = +b.dataset.g; done = false; on.has(i) ? on.delete(i) : on.add(i); say(msg, ""); draw(i); });
        box.querySelectorAll("[data-ms]").forEach(b => b.onclick = () => { m = +b.dataset.ms; on = new Set(); done = false; box.querySelectorAll("[data-ms]").forEach(x => x.setAttribute("aria-pressed", x === b)); say(msg, ""); draw(); });
        box.querySelector('[data-ty="clear"]').onclick = () => { on = new Set(); done = false; say(msg, ""); draw(); };
        box.querySelector('[data-ty="check"]').onclick = () => { const [ts, t, per] = TOYS.bars.MS[m]; done = true; draw();
          const want = [...Array(N - 1).keys()].map(i => i + 1).filter(i => i % per === 0), right = want.every(i => on.has(i)) && [...on].every(i => i % per === 0);
          say(msg, right ? `Right: ${ts} has ${per} beats per bar, each a ${NM[t]}${t === "qd" ? " (three eighths)" : ""}, so a bar line falls after every ${per}.` : `Count ${per} beats per bar: ${ts}${t === "qd" ? " is compound, so its beat is a dotted quarter" : " has a quarter-note beat"}. Green dashes show the missed places.`, right ? "ok" : "no"); };
        draw();
      },
    },
    // 4. press a note to dot it: it grows by half, and the notes after it shrink so the bar still adds up
    dots: {
      START: [["4/4", "q q q q"], ["4/4", "h h"], ["3/4", "q q q"], ["4/4", "q q h"], ["2/4", "8 8 8 8"]],
      html: () => `<div class="nvtoy" id="tyDots"><h3>Try it: add a dot</h3><p class="note">Click a note to dot it. The dot adds half the note's value, so the notes after it give up that much time and the bar still adds up. When a note would hide a beat, it's written as tied notes so every beat stays visible.</p>
        <div class="staff nvstaff nvclick"></div>
        <div class="nvbtns"><button type="button" class="btn" data-ty="play">▶ Play</button><button type="button" class="btn" data-ty="ties" aria-pressed="false">Write dots as ties</button><button type="button" class="btn" data-ty="undo">Undo</button><button type="button" class="btn" data-ty="next">Another bar</button></div><p class="nvmsg" role="status" aria-live="polite"></p></div>`,
      // good notation shows every beat: a note that starts between beats is tied across each beat it reaches, and in 4/4 a note that
      // doesn't start on beat 1 is tied across beat 3 (the middle of the bar). Returns the written pieces: { i: which note, t: value, tie }
      pieces(d, ts) { const n = +ts.split("/")[0], VALS = Object.keys(TOK).map(Number).sort((x, y) => y - x), out = []; let t = 0;
        d.forEach((v, i) => { const a = t, b = t + v; t = b; const cut = new Set(), off = Math.abs(a - Math.round(a)) > 1e-9;
          if (off) for (let k = Math.ceil(a); k < b - 1e-9; k++) if (k > a + 1e-9) cut.add(k);
          if (n === 4 && a > 1e-9 && a < 2 - 1e-9 && b > 2 + 1e-9) cut.add(2);
          const pts = [a, ...[...cut].sort((x, y) => x - y), b], segs = [];
          for (let j = 0; j < pts.length - 1; j++) { let L = pts[j + 1] - pts[j]; while (L > 1e-9) { const w = VALS.find(x => x <= L + 1e-9); segs.push(w); L -= w; } }
          segs.forEach((w, j) => out.push({ i, t: TOK[w], tie: j < segs.length - 1, split: segs.length > 1 })); });
        return out; },
      // a dotted value split into its tied pieces: the note itself, then half of it (then half again for a second dot)
      TIE: { hd: ["h", "q"], hdd: ["h", "q", "8"], qd: ["q", "8"], qdd: ["q", "8", "16"], "8d": ["8", "16"] },
      wire(root, H, tools) {
        const box = root.querySelector("#tyDots"); if (!box) return;
        const st = box.querySelector(".nvstaff"), msg = box.querySelector(".nvmsg"), SVGN = "http://www.w3.org/2000/svg";
        let k = 0, ts, d, hist = [], ties = false;
        const written = () => TOYS.dots.pieces(d, ts).flatMap(p => { const parts = ties && TOYS.dots.TIE[p.t] || [p.t]; return parts.map((t, j) => ({ i: p.i, k: [P], d: t, tie: p.tie || j < parts.length - 1 })); });
        const notes = () => written().map(({ k, d, tie }) => ({ k, d, tie }));
        const spec = () => ({ type: "score", clefs: ["percussion"], time: ts, vf: "C", sig: {}, bpm: 84, minBar: 260, bars: [{ t: [notes()] }] });
        // every note on the staff is the button: (with ties showing, each tied piece dots the note it belongs to)
        const draw = (fi) => { tools.drawStaff(st, spec());
          const svg = st.querySelector("svg"); if (!svg) return; svg.setAttribute("role", "group"); svg.setAttribute("aria-label", "The bar: click a note to dot it");
          const owner = written().map(p => p.i), H0 = svg.viewBox.baseVal.height || 80;
          svg.querySelectorAll(".vf-stavenote").forEach((g, j) => { const i = owner[j]; if (i == null) return; const bb = g.getBBox(), r = document.createElementNS(SVGN, "rect");
            const vb = svg.viewBox.baseVal, y0 = Math.min(vb && vb.height ? vb.y : 0, bb.y - 4), y1 = Math.max(vb && vb.height ? vb.y + vb.height : H0, bb.y + bb.height + 4);   // cover the whole note, notehead included
            r.setAttribute("class", "nvhitbox"); r.setAttribute("x", bb.x - 6); r.setAttribute("y", y0); r.setAttribute("width", bb.width + 12); r.setAttribute("height", y1 - y0); r.setAttribute("rx", 5); g.insertBefore(r, g.firstChild);
            g.classList.add("nvhit"); g.dataset.n = i; g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", `Dot note ${i + 1}, the ${NM[TOK[d[i]]]}`); });
          if (fi != null) { const g = svg.querySelector(`.nvhit[data-n="${Math.min(fi, d.length - 1)}"]`); if (g) g.focus(); } };
        const load = () => { [ts] = TOYS.dots.START[k]; d = TOYS.dots.START[k][1].split(" ").map(t => DUR[t]); hist = []; say(msg, ""); draw(); };
        st.addEventListener("keydown", e => { const g = e.target.closest && e.target.closest(".nvhit"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); g.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
        st.addEventListener("click", e => { const b = e.target.closest(".nvhit"); if (!b) return; const i = +b.dataset.n, v = d[i], name = NM[TOK[v]];
          if (/dotted/.test(name) && /double/.test(name)) return say(msg, "That note already has two dots.", "no");
          const nv = /dotted/.test(name) ? v + v / 6 : v * 1.5, add = nv - v;   // a second dot adds half of the first dot
          if (!TOK[nv]) return say(msg, `A dotted ${name} can't be written as one note here.`, "no");
          const nd = d.slice(); nd[i] = nv; let need = add, j = i + 1, took = [];
          while (need > 1e-9 && j < nd.length) { if (nd[j] > need + 1e-9) { const r = nd[j] - need; if (!TOK[r]) return say(msg, `Not possible here: the next note would have to become ${frac(r)} of a beat, which isn't one note value.`, "no"); took.push(`the ${NM[TOK[nd[j]]]} becomes a${/^[aeiou]/.test(NM[TOK[r]]) ? "n" : ""} ${NM[TOK[r]]}`); nd[j] = r; need = 0; }
            else { need -= nd[j]; took.push(`the ${NM[TOK[nd[j]]]} disappears`); nd.splice(j, 1); } }
          if (need > 1e-9) return say(msg, "No room: there's no time left after this note for the dot to take. A dot can't cross the bar line (a tie can).", "no");
          hist.push(d); d = nd; draw(i);
          const tied = [...new Set(TOYS.dots.pieces(d, ts).filter(p => p.split).map(p => p.i))].map(j => `the ${NM[TOK[d[j]]]}`);
          say(msg, `The dot adds ${frac(add)} beat${add > 1 ? "s" : ""} (half of ${frac(v)}), so ${took.join(" and ")}. The bar still holds ${frac(d.reduce((a, b) => a + b, 0))} beats.`
            + (tied.length ? ` To keep every beat visible, ${tied.join(" and ")} ${tied.length > 1 ? "are" : "is"} written as tied notes instead of one note.` : ""), "ok"); });
        box.querySelector('[data-ty="ties"]').onclick = e => { const dotted = d.filter(x => TOYS.dots.TIE[TOK[x]]);
          ties = !ties; e.currentTarget.setAttribute("aria-pressed", String(ties)); e.currentTarget.textContent = ties ? "Write ties as dots" : "Write dots as ties"; draw();
          say(msg, !dotted.length ? (ties ? "No dotted notes yet. Dot a note and it will appear as tied notes." : "Back to dots.") : ties
            ? `Each dotted note is now ${dotted.some(x => /dd/.test(TOK[x])) ? "two or three tied notes: the note, a note half as long, and for a second dot, half again" : "two tied notes: the note, then a note half as long"}. The tie holds them as one sound, so the rhythm doesn't change.`
            : "Back to dots: the same rhythm, written with fewer notes.", "ok"); };
        box.querySelector('[data-ty="undo"]').onclick = () => { if (hist.length) { d = hist.pop(); draw(); say(msg, ""); } };
        box.querySelector('[data-ty="next"]').onclick = () => { k = (k + 1) % TOYS.dots.START.length; load(); };
        box.querySelector('[data-ty="play"]').onclick = () => tools.play(H.withClick(spec()));
        load();
      },
    },
  };
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { intro: { kick: "How long, and when", html: "<p>Written rhythm works like fractions of time: each note value is half the one before, and the time signature shows how those values group into beats and bars.</p><p>This lesson builds up from single note values and rests to dots and ties, time signatures, simple and compound meter, tempo and tuplets, and then shows how to count rhythms aloud and build them on a grid.</p>" }, steps: [
    { title: "Note values", kick: "Each one half the last", render: (H, k, U) => `${BIG("note", `Each note value is half the one before it: one <b>whole note</b> = two <b>halves</b> = four <b>quarters</b> = eight <b>eighths</b> = sixteen <b>sixteenths</b>.`)}`
      + U.fig(capd(rh("4/4", ["w", "h h", "q q q q", "8 8 8 8 8 8 8 8", "16 16 16 16 16 16 16 16 16 16 16 16 16 16 16 16"]), ["Whole note", "Half notes", "Quarter notes", "Eighth notes", "Sixteenth notes"]), "Each bar of 4/4 holds the same amount of time, divided into smaller and smaller values.", { small: false, play: H.withClick(rh("4/4", ["w", "h h", "q q q q", "8 8 8 8 8 8 8 8", "16 16 16 16 16 16 16 16 16 16 16 16 16 16 16 16"])) })
      + `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Note value</th><th scope="col">In 4/4</th></tr></thead><tbody><tr><td>whole note</td><td>4 beats</td></tr><tr><td>half note</td><td>2 beats</td></tr><tr><td>quarter note</td><td>1 beat</td></tr><tr><td>eighth note</td><td>½ beat</td></tr><tr><td>sixteenth note</td><td>¼ beat</td></tr></tbody></table></div>` + TOYS.order.html(), after: root => TOYS.order.wire(root) },
    { title: "Parts of a note", kick: "Heads, stems, flags, beams", after: (root, H, k, tools) => TOYS.beam.wire(root, H, tools), render: () => partsFig() + `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Notehead</b><p>Open (whole and half notes) or filled (quarter and shorter).</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Stem</b><p>Every value shorter than a whole note has one. Notes above the middle line take stems <b>down</b> (on the left of the head); below it, <b>up</b> (on the right); on the middle line, <b>either way</b>, usually chosen to match the notes around it.</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Flags</b><p>One for an eighth, two for a sixteenth, and so on.</p></div></li><li><span class="pp-cic">${icon("beam")}</span><div><b>Beams</b><p>Replace flags to group notes by beat, so the meter is easy to see.</p></div></li></ul>` + TOYS.beam.html() },
    { title: "Rests", kick: "Measured silence", render: (H, k, U) => {
      const V = [["w", "whole"], ["h", "half"], ["q", "quarter"], ["8", "eighth"], ["16", "sixteenth"]];
      const sp = { type: "score", clefs: ["percussion", "percussion"], ids: ["t", "b"], brace: false, time: null, vf: "C", sig: {}, final: false, minBar: 108, rowW: 780, bars: V.map(([d, n]) => ({ t: [[{ k: [P], d, ly: n + " note", center: true }]], b: [[{ k: [], d, ly: n + " rest", center: true }]] })) };
      return U.fig(sp, "Each rest (below) lasts as long as the note value above it.", { small: false, play: false })
      + `<p>The half rest sits on the 3rd line (“a hat”); the whole rest hangs from the 4th line (“a hole”). The eighth and sixteenth rests have one and two flags, like their notes.</p>
      <p>The whole-rest symbol is also the <b>bar rest</b>: a whole bar of silence in any meter (it may be any number of beats), centered in the bar (see the next step).</p>
      <p>Rests follow the same rule as notes: show the beats in the clearest manner possible. In 4/4, two quarter rests (not a half rest) fill beats 2–3, so the middle of the bar stays visible.</p>`;
    } },
    { title: "Bar lines and bar rests", kick: "Every bar is complete", render: (H, k, U) => {
      // bar rests: drawn as whole rests, but they last exactly one bar (3 beats in 3/4, two dotted-quarter beats in 6/8)
      const bars = rh("3/4", ["q q q", "hdr", "h q"]); Object.assign(bars.bars[1].t[0][0], { barRest: true, center: true });
      const bars2 = rh("6/8", ["qd qd", "hdr", "q 8 qd"]); Object.assign(bars2.bars[1].t[0][0], { barRest: true, center: true });
      const multi = rh("4/4", ["q q h", "w", "q q q q"]); multi.bars[1] = { multi: 8, minBar: 150 };
      return `<ul><li><b>Every bar ends with a bar line</b>, including the last bar on each line (system) of music. The very end of a piece gets a <b>final bar line</b> (thin–thick); a <b>double bar line</b> (two thin lines) marks the end of a section.</li>
        <li>A bar must contain exactly the number of beats the time signature says (except a pick-up, and possibly an ending bar that balances it).</li>
        <li>A <b>bar rest</b> (the whole-rest symbol) means “rest for the whole bar” in <b>any</b> meter, even 3/4 or 6/8, where a whole note wouldn't fit. It's <b>centered</b> in the bar, not placed on beat 1.</li>
        <li>Several silent bars in a part become a <b>multi-bar rest</b>: a thick bar with the number of bars above it.</li></ul>
        <div class="lfigs">${fig(U, bars, "3/4: a centered bar rest fills the middle bar")}${fig(U, bars2, "6/8: the same symbol, still a full bar")}${fig(U, multi, "4/4: eight bars of rest, then the part comes back in")}</div>`;
    } },
    { title: "Dots and ties", kick: "Longer values", render: (H, k, U) => `${BIG("pulse", `A <b>dot</b> adds half of the note's value: a dotted half = 2 + 1 = 3 beats; a dotted quarter = 1 + ½ = 1½.`)}<p>A <b>second dot</b> adds half of the first dot: a double-dotted half = 2 + 1 + ½ = 3½.</p>
      <div class="lfigs">${fig(U, rh("4/4", ["hd q"]), "Dotted half + quarter")}${fig(U, rh("4/4", ["h~ q q"]), "The same rhythm with a tie")}${fig(U, rh("4/4", ["qd 8 qd 8"]), "Dotted quarter + eighth, twice")}${fig(U, rh("4/4", ["hdd 8"]), "Double-dotted half + eighth")}</div>
      <p>A <b>tie</b> joins two notes of the same pitch into one sound. Ties can cross bar lines (dots can't), and they keep the beat visible inside a bar.</p>`
      + H.check("How many beats is a dotted quarter note in 4/4?", "1½", ["1", "2", "1¾"], "A quarter note is 1 beat, and the dot adds half of that, ½ beat: 1 + ½ = 1½ beats. 1 would ignore the dot, 2 would add a whole beat, and 1¾ is a double-dotted quarter.") + TOYS.dots.html(), after: (root, H, k, tools) => TOYS.dots.wire(root, H, tools) },
    { title: "Time signatures", kick: "Two numbers, two jobs", render: (H, k, U) => `${BIG("clock", `Every piece begins with a <b>time signature</b>: two numbers stacked on the staff. They appear at the start of a musical composition, and not again until the time signature changes (if it does).`)}<p>Time signatures are not fractions; in them each number indicates a different thing. In <b>simple meter</b> (where this lesson starts):</p>
      <ul><li>The <b>top number</b> says how many <b>beats</b> are in each bar.</li><li>The <b>bottom number</b> says which <b>note value gets one beat</b>: 2 = half note, 4 = quarter note, 8 = eighth note, 16 = sixteenth note. (Each is that fraction of a whole note: a quarter note is ¼ of a whole note, so “4” means quarter.)</li></ul>
      <p>So the beat doesn't have to be a quarter note. Each bar below has <b>three beats</b>; only the note value that shows the beat changes:</p>
      <div class="lfigs">${fig(U, rh("3/2", ["h h h"]), "3/2: three half-note beats")}${fig(U, rh("3/4", ["q q q"]), "3/4: three quarter-note beats")}${fig(U, rh("3/8", ["8 8 8"]), "3/8: three eighth-note beats")}</div>
      <p>Played at the same tempo, these three bars <b>sound the same</b>: three clicks, then the next bar. The bottom number changes how the beat is <i>written</i>, not how fast it goes (that's <b>tempo</b>, a few steps on). 4 is by far the most common bottom number, which is why the quarter note is usually “the beat.”</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Bottom number</th><th scope="col">The beat is a…</th><th scope="col">Example</th></tr></thead><tbody><tr><td>2</td><td>half note</td><td>2/2, 3/2</td></tr><tr><td>4</td><td>quarter note</td><td>2/4, 3/4, 4/4</td></tr><tr><td>8</td><td>eighth note</td><td>3/8 (at slow tempos)</td></tr></tbody></table></div>`
      + H.check("In 3/2, which note value gets one beat?", "the half note", ["the quarter note", "the dotted half note", "the whole note"], "The bottom number 2 stands for the half note (½ of a whole note), and the top number 3 says there are three of them in each bar.")
      + H.check("Which time signature has four eighth-note beats in each bar?", "4/8", ["8/4", "4/4", "2/8"], "Top number 4 = four beats; bottom number 8 = the eighth note gets the beat.") },
    { title: "Beats in a bar", kick: "Duple, triple, quadruple", render: (H, k, U) => `<p>The top number (in simple meter) also names the meter by how many beats each bar holds:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("pulse")}</span><div><b>Duple</b><p>2 beats, felt <b>strong</b>–weak, like marching left–right.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Triple</b><p>3 beats, <b>strong</b>–weak–weak, like a waltz.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Quadruple</b><p>4 beats, <b>strong</b>–weak–<i>medium</i>–weak; most pop and rock songs.</p></div></li></ul>
      <p>Beat 1, the <b>downbeat</b>, is the strongest, and a bar line comes right before it. Press play to hear the click on each beat, with a higher click on beat 1.</p>
      <div class="lfigs">${fig(U, rh("2/4", ["q q", "q q"]), "2/4, duple: 1 2 | 1 2")}${fig(U, rh("3/4", ["q q q", "q q q"]), "3/4, triple: 1 2 3 | 1 2 3")}${fig(U, rh("4/4", ["q q q q", "q q q q"]), "4/4, quadruple: 1 2 3 4 | 1 2 3 4")}</div>
      <h3>Longer bars, more beats</h3>
      <p>All three meters above use quarter-note beats, so the beat lasts the same; only the length of the bar changes. A bar of 4/4 holds four beats, 3/4 three and 2/4 two, so the single note that fills a whole bar is different in each:</p>
      <div class="lfigs">${fig(U, rh("4/4", ["w"]), "4/4: a whole note (4 beats)")}${fig(U, rh("3/4", ["hd"]), "3/4: a dotted half (3 beats)")}${fig(U, rh("2/4", ["h"]), "2/4: a half note (2 beats)")}</div>
      <p>That's also why a bar can't “borrow” from the next one: each bar holds exactly the beats the time signature promises (the <i>Every bar is complete</i> step showed what to write when a bar is silent).</p>`
      + H.check("How many beats are in each bar of a quadruple meter?", "4", ["2", "3", "8"], "Duple = 2, triple = 3, quadruple = 4.")
      + H.check("Which single note fills a whole bar of 3/4?", "a dotted half note", ["a whole note", "a half note", "a dotted quarter note"], "Three quarter-note beats: a half note (2) plus its dot (1) = 3. A whole note (4 beats) is too long for 3/4.") },
    { title: "Simple meter", kick: "Beats that divide in two", render: (H, k, U) => `${BIG("pulse", `In <b>simple meter</b> the beat is a plain (undotted) note, and it divides naturally into <b>two</b> equal halves, the <b>division</b>.`)}<p>Whatever note value carries the beat, its division is the next value down:</p>
      <div class="lfigs">${fig(U, rh("2/4", ["q q", "8 8 8 8"]), "2/4: each quarter-note beat = two eighths")}${fig(U, rh("2/2", ["h h", "q q q q"]), "2/2 (cut time): each half-note beat = two quarters")}${fig(U, rh("3/8", ["8 8 8", "16 16 16 16 16 16"]), "3/8 (slow): each eighth-note beat = two sixteenths")}</div>
      <p>Divisions are counted with “&amp;”: <b>1 &amp; 2 &amp;</b>. Beams group the divisions beat by beat (two eighths per quarter-note beat), showing where each beat starts.</p>
      <p>The most common simple meters: <b>2/4</b> (simple duple), <b>3/4</b> (simple triple), <b>4/4</b> (simple quadruple, also written <b>C</b>, “common time”), <b>2/2</b> (simple duple, also written <b>¢</b>, “cut time”), and <b>3/8</b> at slow tempos.</p>`
      + H.check("In 2/2 (cut time), each beat divides into…", "two quarter notes", ["two eighth notes", "three quarter notes", "four quarter notes"], "The beat is a half note, and in simple meter a beat divides in two: two quarter notes.")
      + H.check("Which of these is a simple meter?", "4/4", ["6/8", "9/8", "12/8"], "4/4 has quarter-note beats that divide in two. 6/8, 9/8 and 12/8 are compound: dotted-quarter beats that divide in three.") },
    { title: "Compound meter", kick: "Beats that divide in three", render: (H, k, U) => `${BIG("pulse", `In <b>compound meter</b> each beat divides into <b>three</b>.`)}<p>No plain note splits into three equal plain notes, so the beat is a <b>dotted</b> note: a <b>dotted quarter</b> = three eighths; a <b>dotted half</b> = three quarters.</p>
      <p>That changes what the time signature's numbers mean. There's no number for “dotted quarter,” so the bottom number names the <b>division</b> instead (8 = eighth notes), and the top number counts <b>divisions</b>, not beats. Divide the top number by 3 to find the beats:</p>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Time signature</th><th scope="col">Divisions per bar</th><th scope="col">Beats (÷ 3)</th><th scope="col">Beat note</th><th scope="col">Name</th></tr></thead><tbody><tr><td>6/8</td><td>6 eighths</td><td>2</td><td>dotted quarter</td><td>compound duple</td></tr><tr><td>9/8</td><td>9 eighths</td><td>3</td><td>dotted quarter</td><td>compound triple</td></tr><tr><td>12/8</td><td>12 eighths</td><td>4</td><td>dotted quarter</td><td>compound quadruple</td></tr><tr><td>6/4</td><td>6 quarters</td><td>2</td><td>dotted half</td><td>compound duple</td></tr></tbody></table></div>
      <div class="lfigs">${fig(U, rh("6/8", ["qd qd", "8 8 8 8 8 8"]), "6/8: two dotted-quarter beats, each = three eighths")}${fig(U, rh("9/8", ["qd qd qd", "8 8 8 8 8 8 8 8 8"]), "9/8: three dotted-quarter beats")}${fig(U, rh("12/8", ["qd qd qd qd", "8 8 8 8 8 8 8 8 8 8 8 8"]), "12/8: four dotted-quarter beats")}${fig(U, rh("6/4", ["hd hd", "q q q q q q"]), "6/4: two dotted-half beats, each = three quarters")}</div>
      <p>Compound beats are counted <b>1 &amp; a 2 &amp; a</b>: one syllable for each third of the beat. Beams group the eighths in threes, one beam group per beat.</p>
      <h3>“Six beats in 6/8”?</h3>
      <p>People often say a bar of 6/8 “has six beats” and count it “1 2 3 4 5 6.” That's a figure of speech. In a compound time signature the top number counts the <b>divisions</b> (the eighth notes), not the beats: 6/8 has <b>two</b> beats, 9/8 has <b>three</b> and 12/8 has <b>four</b>, each a dotted quarter. Divide the top number by 3 to find the beats. In a very slow 6/8 a conductor may beat all six eighths, but the music is still heard as two groups of three.</p>`
      + H.check("In 6/8, how many beats are in a bar?", "2", ["6", "3", "8"], "Six eighth notes ÷ 3 = two dotted-quarter beats.")
      + H.check("How many beats are in a bar of 12/8?", "4", ["12", "3", "6"], "Twelve eighths ÷ 3 = four dotted-quarter beats: compound quadruple.") },
    { title: "3/4 or 6/8?", kick: "Same six eighths, different beats", render: (H, k, U) => `${BIG("clock", `A bar of 3/4 and a bar of 6/8 last the same amount of time (three quarters = two dotted quarters = six eighths), so the same six eighth notes fit in either.`)}<p>What differs is how they're <b>grouped</b>, and that changes the beat:</p>
      <div class="lfigs">${fig(U, rh("3/4", ["8 8 8 8 8 8"]), "3/4: three beats, beamed 2 + 2 + 2")}${fig(U, rh("6/8", ["8 8 8 8 8 8"]), "6/8: two beats, beamed 3 + 3")}</div>
      <p>Play both and listen to the click: three clicks per bar in 3/4 (“<b>1</b> &amp; <b>2</b> &amp; <b>3</b> &amp;”), two in 6/8 (“<b>1</b> &amp; a <b>2</b> &amp; a”). The beaming shows the beat, so a reader knows the meter at a glance.</p>
      <p>Likewise <b>4/4</b> and <b>12/8</b> both have four beats and can sound alike at the beat level, but 12/8&rsquo;s beats divide in three: the long–short “shuffle” or triplet feel of many blues and doo-wop songs.</p>
      <h3>Hear it: “America”</h3>
      <p>Leonard Bernstein&rsquo;s “America,” from <i>West Side Story</i>, alternates the two divisions bar by bar: a <b>compound</b> bar (6/8: two beats, each splitting into three eighths, “<b>1</b> &amp; a <b>2</b> &amp; a”), then a <b>simple</b> bar (3/4: three beats, each splitting into two, “<b>1</b> &amp; <b>2</b> &amp; <b>3</b> &amp;”), then compound again, and so on. Every bar holds the same six eighth notes; only the grouping changes, which makes the song one of the clearest ways to hear compound and simple side by side. Count along with the labels over the score, and at the end listen for the switch in the accompaniment too.</p>
      <figure class="lfig"><video controls preload="metadata" playsinline src="assets/video/Simple%20vs%20Compound%20Meter%20-%20America.mp4?v=2" style="width:100%;height:auto;border-radius:8px;background:#000"></video>
      <figcaption>“America” from <i>West Side Story</i> (music by Leonard Bernstein, lyrics by Stephen Sondheim), from the 1961 Original Motion Picture Soundtrack. Each bar is labeled compound or simple, with its counts.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <h3>All the meters at a glance</h3>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Meter</th><th scope="col">Kind</th><th scope="col">Beats × beat unit</th></tr></thead><tbody>${METERS.map(m => `<tr><td>${m[0]}</td><td>${m[1]}</td><td>${m[2]} × ${m[3]} note</td></tr>`).join("")}</tbody></table></div>
      <p><b>The special case of 3/8.</b> 3/8 looks like half of 6/8, but it has only one group of three eighths, so it can't be compound duple. At a slow or moderate tempo it's <b>simple triple</b>: three eighth-note beats, like 3/4 written in eighths (which is how the table above lists it). At a fast tempo, as in a quick waltz or scherzo, the three eighths blur into one dotted-quarter beat and each bar is felt “in one,” with the bars themselves grouping in twos or fours, just as a fast 3/4 does.</p>`
      + H.check("Six eighth notes are beamed in two groups of three. The meter is…", "6/8", ["3/4", "2/4", "6/4"], "Groups of three eighths are dotted-quarter beats: two of them make 6/8. In 3/4 the same eighths are beamed in three groups of two.")
      + H.check("Which two meters have bars of the same length?", "3/4 and 6/8", ["3/4 and 3/8", "2/4 and 6/8", "4/4 and 6/8"], "Both hold six eighth notes (three quarters = two dotted quarters); they differ only in how the eighths are grouped into beats.") },
    { title: "Beat, division, subdivision", kick: "Three levels of pulse", render: (H, k, U) => `<p>Three levels of pulse:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("pulse")}</span><div><b>Beat</b><p>The main pulse one taps their foot to (the quarter note in 2/4, 3/4, 4/4; the dotted quarter in 6/8, 9/8, 12/8).</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Division</b><p>The beat split into its first smaller level: two eighths in simple meter, three eighths in compound meter.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Subdivision</b><p>The division split again: sixteenths in both (four per beat in simple meter, six in compound).</p></div></li></ul>
      ${fig(U, rh("2/4", ["q q", "8 8 8 8", "16 16 16 16 16 16 16 16"]), "2/4: beat, division, subdivision", { small: false })}${fig(U, rh("6/8", ["qd qd", "8 8 8 8 8 8", "16 16 16 16 16 16 16 16 16 16 16 16"]), "6/8: beat, division, subdivision", { small: false })}
      <p>Try it below: pick a time signature and fill the bar with the right values.</p>`
      + H.check("In 3/4, the division of the beat is…", "two eighth notes", ["three eighth notes", "four sixteenth notes", "a half note"], "Simple meter: the beat divides in two; the subdivision is four sixteenths.")
      + H.check("In 6/8, the subdivision of each beat is…", "six sixteenth notes", ["four sixteenth notes", "three eighth notes", "two eighth notes"], "The dotted-quarter beat divides into three eighths (the division), and each eighth into two sixteenths: six in all.") + TOYS.bars.html(), after: root => TOYS.bars.wire(root) },
    { title: "Tempo", kick: "How fast the beat goes", render: (H) => `${BIG("pulse", `<b>Tempo</b> is the speed of the beat, measured in <b>beats per minute</b> (BPM).`)}<p>At 60 BPM each beat lasts one second; at 120 BPM, half a second. Tempo is separate from meter: a 3/4 waltz can be slow or fast, and the time signature doesn't say which.</p>
      <ul><li>A <b>metronome mark</b> such as ♩ = 96 gives the beat unit and its speed. In compound meters the beat is the dotted quarter: ♩. = 60 in 6/8 means one beat per second, with three eighth notes in each.</li>
      <li>The mechanical metronome was patented by Johann Maelzel in 1815; "M.M." in old scores stands for Maelzel's Metronome. The <a href="metronome.html">Metronome</a> app on this site keeps time for practice.</li>
      <li>DAWs, drum machines and sequencers set the tempo in BPM, and their bars-and-beats ruler follows it.</li></ul>
      <h3>Try it: a practice metronome</h3>${metroToy()}
      <div class="ltable-wrap" tabindex="0" role="region" aria-label="Tempo terms"><table class="ltable"><caption>Common tempo terms (approximate; sources and styles differ)</caption><thead><tr><th scope="col">Term</th><th scope="col">Meaning</th><th scope="col">About</th></tr></thead><tbody>
      ${[["Grave, Largo", "very slow, broad", "40–60"], ["Adagio", "slow, at ease", "66–76"], ["Andante", "at a walking pace", "76–108"], ["Moderato", "moderate", "108–120"], ["Allegro", "fast, lively", "120–156"], ["Vivace", "lively and fast", "156–176"], ["Presto", "very fast", "168–200"], ["Prestissimo", "as fast as possible", "200+"]].map(r => `<tr><td><i>${r[0]}</i></td><td>${r[1]}</td><td>${r[2]} BPM</td></tr>`).join("")}</tbody></table></div>
      <p><b>Changing tempo:</b> <i>accelerando</i> (accel.) speeds up; <i>ritardando</i> (rit.) and <i>rallentando</i> (rall.) slow down; <i>a tempo</i> returns to the previous tempo; <i>rubato</i> means flexible, expressive timing; a <b>fermata</b> (𝄐) holds a note or rest longer than written.</p>`
      + H.check("At 120 BPM, how long does each beat last?", "half a second", ["one second", "two seconds", "a quarter of a second"], "60 seconds ÷ 120 beats = 0.5 seconds per beat.")
      + H.check("Which tempo term means 'at a walking pace'?", "Andante", ["Allegro", "Presto", "Largo"], "From the Italian andare, to walk.") },
    { title: "Triplets and tuplets", kick: "Three in the time of two", render: (H, k, U) => {
      const dup = rh("6/8", ["8t1 8t1 8 8 8"]); dup.bars[0].t[0].forEach((n, i) => { if (i < 2) { n.tun = 2; n.tuo = 3; } });
      const q5 = rh("4/4", ["16t1 16t1 16t1 16t1 16t1 q h"]); q5.bars[0].t[0].forEach((n, i) => { if (i < 5) { n.tun = 5; n.tuo = 4; } });
      return `<p>A <b>tuplet</b> fits a different number of notes into a beat (or group of beats) than the meter normally allows. The number over the bracket tells how many.</p>
      <ul><li><b>Triplet</b>: three in the time of two. Eighth-note triplets fill one quarter beat; quarter-note triplets fill two beats.</li><li><b>Duplet</b>: two in the time of three, in compound meter (two eighths in one dotted-quarter beat).</li><li>Other tuplets work the same way: a <b>quintuplet</b> puts five sixteenths in the time of four.</li></ul>
      <div class="lfigs">${fig(U, rh("4/4", ["8t1 8t1 8t1 8t2 8t2 8t2 q q"]), "Eighth-note triplets: three per beat")}${fig(U, rh("4/4", ["qt1 qt1 qt1 h"]), "Quarter-note triplet: three in two beats")}${fig(U, dup, "Duplet in 6/8: two in one beat")}${fig(U, q5, "Quintuplet: five sixteenths in one beat")}</div>`
        + `<h3>Try it: tuplets on a timeline</h3>${tupletToy()}`
        + H.check("In 4/4, a quarter-note triplet lasts…", "2 beats", ["1 beat", "3 beats", "1½ beats"], "Three triplet quarters in the time of two quarters.");
    } },
    { title: "Counting", kick: "Saying the rhythm", render: (H, k, U) => `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("pulse")}</span><div><b>Simple meter</b><p>Beats “1 2 3 4”; eighths “1 &amp; 2 &amp;”; sixteenths “1 e &amp; a”.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Compound meter</b><p>Beats “1 2” in 6/8, each dividing “1 &amp; a”.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Triplets</b><p>“1 &amp; a 2 &amp; a”, like a beat of compound meter.</p></div></li></ul><p>Press <b>Play with counting</b> to hear each rhythm counted aloud over the click.</p>`
      + `<div class="lfigs">${fig(U, rh("4/4", ["16 16 16 16 8 8 q q"], { bpm: 72 }), "1 e &amp; a, 2 &amp;, 3, 4", { count: true })}${fig(U, rh("6/8", ["8 8 8 qd"]), "1 &amp; a, 2", { count: true })}${fig(U, rh("4/4", ["8t1 8t1 8t1 8t2 8t2 8t2 q q"], { bpm: 72 }), "1 &amp; a, 2 &amp; a, 3, 4", { count: true })}</div>` },
    { title: "Rhythm grid", kick: "Build a rhythm, hear it counted", render: () => `<p>Turn boxes on to build a rhythm, like a drum machine. Press <b>Play</b> to hear it counted aloud, one syllable for each box that's on (or switch to <b>Beatbox</b> and build a groove from beatbox sounds), and watch the notation above the grid change along the way: every beat is written as a quarter note, a rest, or the subdivision that matches its boxes.</p>${rgHTML()}`, after: (root, H, k, tools) => { RGdraw = tools.drawStaff; rgWire(root); } },
    { title: "Lining up rhythm", kick: "Vertical alignment", render: (H, k, U) => {
      const sp = { type: "score", clefs: ["treble", "bass"], time: "4/4", vf: "C", sig: {}, bpm: 84, minBar: 320, bars: [{ t: [[{ k: ["E5"], d: "q" }, { k: ["D5"], d: "8" }, { k: ["C5"], d: "8" }, { k: ["B4"], d: "h" }]], b: [[{ k: ["C3"], d: "h" }, { k: ["G2"], d: "8" }, { k: ["A2"], d: "8" }, { k: ["B2"], d: "8" }, { k: ["G2"], d: "8" }]] }] };
      return `<ul><li>Notes and rests that happen at the same moment line up <b>vertically</b>, across every staff of a system.</li><li>Horizontal space follows time: longer values get more room (though not strictly in proportion), so the beat is easy to see.</li><li>Beam by beat, and don't hide the middle of a 4/4 bar (see the Rhythm Notation lesson for more).</li></ul>`
        + U.fig(sp, "Beat 3 lines up in both staves, even though the hands have different rhythms.");
    } },
    { title: "Tap the rhythm", kick: "Read it in time", render: () => `<p>Reading rhythm means placing each note against the beat. In <b>Beet Tapper</b>, a line of rhythm scrolls toward a tap line in time with the music: tap on every note and stay silent through the rests. The counts are written under the notes (1 &amp; 2 &amp; in simple meter, 1 &amp; a 2 &amp; a in compound meter), and the rhythms get harder as the song goes on.</p>
      <p class="nv-tap">Play Beet Tapper in ${["2/4", "3/4", "4/4", "6/8", "9/8", "12/8"].map(m => `<a class="lk" href="game-scoring-lab.html?game=tapper&amp;meter=${encodeURIComponent(m)}" target="_blank" rel="noopener">${m}</a>`).join(" · ")} <span class="lnote">(opens the Game Scoring Lab in a new tab; simple meters first, then compound)</span></p>` },
    { title: "Quick check", kick: "Before the drills", render: (H) => H.check("How many sixteenth notes equal a dotted quarter?", "6", ["4", "3", "8"], "1½ beats = 6 sixteenths.") + H.check(FACTS[7][0], FACTS[7][1], FACTS[7][2], FACTS[7][3]) + H.check(FACTS[5][0], FACTS[5][1], FACTS[5][2], FACTS[5][3]) + H.check(FACTS[10][0], FACTS[10][1], FACTS[10][2], FACTS[10][3]) },
  ] };
  // 18 steps condensed to 10: related steps are combined, each later part under its own subheading
  lesson.steps = [["Note values", "Each one half the last", [0, 1]], ["Rests and bar lines", "Measured silence, complete bars", [2, 3]], ["Dots and ties", "Longer values", [4]],
    ["Time signatures", "Two numbers, two jobs", [5, 6]], ["Simple and compound meter", "Beats that divide in two or three", [7, 8, 10]], ["3/4 or 6/8?", "Same six eighths, different beats", [9]],
    ["Tempo, tuplets and counting", "How fast, three in two, saying it", [11, 12, 13]], ["Rhythm grid", "Build a rhythm, line it up", [14, 15]], ["Tap the rhythm", "Read it in time", [16]], ["Quick check", "Before the drills", [17]]]
    .map(([title, kick, ix]) => { const st = ix.map(i => lesson.steps[i]); if (st.length === 1) return Object.assign({}, st[0], { title, kick });
      return { title, kick, render: (...a) => st.map((x, j) => (j ? `<h3 class="nv-part">${x.title}</h3>` : "") + x.render(...a)).join(""),
        after: (...a) => st.forEach(x => x.after && x.after(...a)) }; });

  return {
    key: "silverapps-notevalues-v1", lesson, make, reference, widgets,
    modes: [{ id: "value", kicker: "Note values" }, { id: "math", kicker: "Value math" }, { id: "complete", kicker: "Complete the bar" }, { id: "tuplet", kicker: "Tuplets" }, { id: "meter", kicker: "Meter and terms" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "How many eighth notes fill the same time as one half note?", "a": "4", "w": ["2", "8", "16"], "hint": "Each value is half the one before: whole, half, quarter, eighth.", "why": "A half note = 2 quarters = 4 eighths."}, {"s": 1, "q": "In 4/4, how many beats does a half note last?", "a": "2 beats", "w": ["1 beat", "4 beats", "½ beat"], "hint": "Check the “In 4/4” column of the table.", "why": "Whole = 4 beats, half = 2, quarter = 1, eighth = ½, sixteenth = ¼."}, {"s": 1, "q": "How many sixteenth notes equal one quarter note?", "a": "4", "w": ["2", "8", "16"], "hint": "Each value is half the last.", "why": "Quarter = 2 eighths = 4 sixteenths."}, {"s": 1, "q": "Which values have an open (hollow) notehead?", "a": "whole and half notes", "w": ["quarter and eighth notes", "only the whole note", "every value shorter than a quarter"], "hint": "Quarter notes and anything shorter are filled in.", "why": "Whole and half notes are open; quarters and shorter are filled."}, {"s": 1, "q": "A note sits above the middle line of the staff. Its stem goes…", "a": "down, on the left side of the head", "w": ["up, on the right side", "down, on the right side", "up, on the left side"], "hint": "The stem points back toward the middle of the staff.", "why": "Above the middle line: stem down, on the left. Below it: stem up, on the right."}, {"s": 1, "q": "How many flags does a sixteenth note have?", "a": "two", "w": ["one", "three", "none"], "hint": "One more than an eighth.", "why": "Eighths have one flag, sixteenths two."}, {"s": 1, "q": "Why do beams replace flags?", "a": "to group notes by beat, so the meter is easy to see", "w": ["to make notes louder", "to show the notes are tied", "to mark the melody"], "hint": "Group by beat.", "why": "Beams group shorter notes into beats."}, {"s": 2, "q": "Which rest sits on top of the 3rd line, like a hat?", "a": "the half rest", "w": ["the whole rest", "the quarter rest", "the eighth rest"], "hint": "The other one, which hangs from the 4th line, is “a hole.”", "why": "Half rest: a hat on the 3rd line. Whole rest: a hole hanging from the 4th line."}, {"s": 2, "q": "Which rest hangs from the 4th line, like a hole?", "a": "the whole rest", "w": ["the half rest", "the quarter rest", "the eighth rest"], "hint": "Hat and hole.", "why": "The half rest sits on the 3rd line; the whole rest hangs from the 4th."}, {"s": 2, "q": "In 4/4, beats 2 and 3 are silent. How should they be written?", "a": "two quarter rests", "w": ["one half rest", "a whole rest", "a dotted half rest"], "hint": "Keep the middle of the bar visible.", "why": "A half rest across beats 2–3 would hide the middle of the bar."}, {"s": 2, "q": "A bar of 3/4 is silent. What should be written?", "a": "a whole rest (the bar rest), centered in the bar", "w": ["a dotted half rest on beat 1", "three quarter rests", "nothing at all"], "hint": "One symbol means “rest for the whole bar” in any meter.", "why": "The whole-rest symbol doubles as the bar rest, even where a whole note wouldn't fit, and it's centered."}, {"s": 2, "q": "What marks the very end of a piece?", "a": "a final bar line (thin–thick)", "w": ["a double bar line (two thin lines)", "a bar rest", "a fermata"], "hint": "Thin, then thick.", "why": "A double bar marks the end of a section; thin–thick ends the piece."}, {"s": 2, "q": "Several silent bars in a row in a part become…", "a": "a multimeasure rest with the count above it", "w": ["a row of whole rests", "an empty staff", "a repeat sign"], "hint": "A thick bar with a number.", "why": "A multi-bar rest saves space and is easy to count."}, {"s": 3, "q": "How many beats does a dotted half note last in 4/4?", "a": "3", "w": ["2½", "4", "2"], "hint": "A dot adds half of the note's own value.", "why": "A half note is 2 beats; the dot adds 1. 2 + 1 = 3."}, {"s": 3, "q": "A note needs to last across a bar line. Which is used?", "a": "a tie", "w": ["a dot", "a double dot", "a beam"], "hint": "Dots can't cross bar lines.", "why": "A tie joins two notes of the same pitch into one sound, and ties can cross bar lines."}, {"s": 3, "q": "How many beats does a double-dotted half note last in 4/4?", "a": "3½", "w": ["3", "4", "2½"], "hint": "2 + 1 + ½.", "why": "The second dot adds half of the first dot's value."}, {"s": 3, "q": "What can a tie do that a dot can't?", "a": "cross a bar line", "w": ["make a note shorter", "join two different pitches", "change the meter"], "hint": "Dots stay inside the bar.", "why": "Ties join same-pitch notes across bar lines (and across beats)."}, {"s": 4, "q": "In a time signature of simple meter, what does the bottom number show?", "a": "which note value gets one beat", "w": ["how many beats are in a bar", "how fast the beat is", "how many bars are in the piece"], "hint": "4 = quarter note, 2 = half note, 8 = eighth note.", "why": "The top number counts the beats; the bottom number names the note value that gets one beat."}, {"s": 4, "q": "A meter with three beats in each bar is called…", "a": "triple", "w": ["duple", "quadruple", "compound"], "hint": "Duple 2, triple 3, quadruple 4.", "why": "Triple meter: strong–weak–weak, like a waltz (3/4)."}, {"s": 4, "q": "Quadruple meter's pattern of strong and weak beats is…", "a": "strong–weak–medium–weak", "w": ["strong–weak", "strong–weak–weak", "strong–strong–weak–weak"], "hint": "Duple is strong–weak and triple is strong–weak–weak. Quadruple adds a medium beat.", "why": "Beat 3 of a quadruple bar is medium-strong."}, {"s": 5, "q": "In simple meter, each beat divides into…", "a": "two equal parts", "w": ["three equal parts", "four equal parts", "a dotted note"], "hint": "Simple = plain beats.", "why": "A plain (undotted) beat divides in two, counted “1 &”. Compound beats are dotted and divide in three."}, {"s": 5, "q": "In 2/2 (cut time), which note gets the beat?", "a": "the half note", "w": ["the quarter note", "the whole note", "the eighth note"], "hint": "In simple meter the bottom number is the beat's note value: 4 = quarter, 2 = half.", "why": "2/2 has two half-note beats."}, {"s": 5, "q": "Which time signature is compound duple?", "a": "6/8", "w": ["2/4", "3/4", "3/8"], "hint": "Compound beats are dotted and divide into three; duple means two beats.", "why": "6/8 has two dotted-quarter beats. 2/4 is simple duple; 3/4 and 3/8 are simple triple."}, {"s": 5, "q": "What is the beat unit in 9/8?", "a": "the dotted quarter", "w": ["the eighth note", "the quarter note", "the half note"], "hint": "Compound meter.", "why": "9/8 is compound triple: three dotted-quarter beats."}, {"s": 5, "q": "People say a bar of 6/8 has “six beats.” What are the six, really?", "a": "the eighth-note divisions: there are two beats", "w": ["six quarter-note beats", "six dotted-quarter beats", "three beats of two eighths each"], "hint": "Divide the top number by 3.", "why": "In compound meter the top number counts divisions; 6/8 has two dotted-quarter beats."}, {"s": 5, "q": "How many beats are in a bar of 12/8?", "a": "4", "w": ["12", "6", "3"], "hint": "In compound meter, divide the top number by 3.", "why": "12 ÷ 3 = 4 dotted-quarter beats: compound quadruple."}, {"s": 5, "q": "In compound meter, how is a beat counted?", "a": "1 & a", "w": ["1 & 2 &", "1 e & a", "1 2 3 4"], "hint": "Three divisions per beat.", "why": "Each compound beat divides in three: 1 & a."}, {"s": 5, "q": "How many beats are in a bar of 6/8?", "a": "2", "w": ["6", "3", "4"], "hint": "Divide the top number by 3.", "why": "6/8 is compound duple: two dotted-quarter beats."}, {"s": 5, "q": "In compound meter, the beat is…", "a": "a dotted note", "w": ["always a quarter note", "an eighth note", "a half note"], "hint": "It divides into three.", "why": "Compound beats are dotted values, like the dotted quarter in 6/8."}, {"s": 6, "q": "3/8 is…", "a": "simple triple, with three eighth-note beats", "w": ["compound duple", "compound triple", "simple duple"], "hint": "Three beats.", "why": "3/8 has three eighth-note beats, each dividing in two."}, {"s": 6, "q": "At a fast tempo, how is a bar of 3/8 usually felt?", "a": "in one: a single dotted-quarter beat", "w": ["in three eighth-note beats", "in two beats", "in six"], "hint": "The eighths blur together.", "why": "Slow or moderate 3/8 is simple triple; fast 3/8 is felt as one beat per bar."}, {"s": 6, "q": "Six eighth notes beamed 3 + 3. Which time signature fits?", "a": "6/8", "w": ["3/4", "2/4", "3/8"], "hint": "3/4 beams its six eighths in pairs, one pair per beat.", "why": "Beaming in threes shows two compound beats: 6/8. In 3/4 they'd be beamed 2 + 2 + 2."}, {"s": 6, "q": "A bar of 3/4 and a bar of 6/8 both hold six eighths. How do they differ?", "a": "3/4 has three beats in twos; 6/8 has two beats in threes", "w": ["they're identical", "6/8 is always faster", "3/4 has six beats"], "hint": "Look at the beaming.", "why": "Same total, different grouping: 2 + 2 + 2 versus 3 + 3."}, {"s": 6, "q": "12/8 often sounds like 4/4 with…", "a": "a shuffle or triplet feel", "w": ["half as many beats", "a faster tempo", "no strong beats"], "hint": "Each beat divides in three.", "why": "Four beats in both, but 12/8's beats divide in three."}, {"s": 7, "q": "At ♩ = 120, how long does each beat last?", "a": "half a second", "w": ["one second", "two seconds", "a quarter of a second"], "hint": "At 60 BPM each beat lasts exactly one second.", "why": "120 beats per minute is 2 per second, so each beat lasts ½ second."}, {"s": 7, "q": "Does a time signature show the tempo?", "a": "no: speed is marked separately", "w": ["yes: 3/4 is always slow", "yes: 4/4 is always 120 BPM", "only in compound meter"], "hint": "A waltz can be fast or slow.", "why": "The time signature says how beats are grouped, not how fast they go."}, {"s": 7, "q": "What does “M.M.” in an old score stand for?", "a": "Maelzel's Metronome", "w": ["moderately moving", "measure marker", "metronome minimum"], "hint": "He patented it in 1815.", "why": "Johann Maelzel patented the mechanical metronome in 1815."}, {"s": 7, "q": "An eighth-note triplet fits three eighths into the time of…", "a": "two eighths (one quarter-note beat)", "w": ["three eighths", "four eighths", "one eighth"], "hint": "A triplet is “three in the time of two.”", "why": "Three triplet eighths take the time of two regular eighths: one beat in 4/4."}, {"s": 7, "q": "A quarter-note triplet fills…", "a": "two beats", "w": ["one beat", "three beats", "half a beat"], "hint": "Three in the time of two.", "why": "Three quarter-note triplets take the time of two quarters."}, {"s": 7, "q": "In 6/8, two eighths in one dotted-quarter beat are a…", "a": "duplet", "w": ["triplet", "quintuplet", "dotted rhythm"], "hint": "Two in the time of three.", "why": "Duplets put two notes where compound meter normally has three."}, {"s": 7, "q": "How are four sixteenth notes on beat 1 counted in simple meter?", "a": "1 e & a", "w": ["1 & a", "1 & 2 &", "1 2 3 4"], "hint": "“1 & a” is for compound meter and triplets.", "why": "Sixteenths are “1 e & a.” Compound divisions and triplets are “1 & a.”"}, {"s": 7, "q": "How is a beat of eighths counted in compound meter?", "a": "1 & a", "w": ["1 & 2 &", "1 e & a", "1 2 3"], "hint": "Three divisions.", "why": "Compound beats divide in three: 1 & a."}, {"s": 8, "q": "In the rhythm grid, what does each box stand for?", "a": "one sixteenth note", "w": ["one beat", "one eighth note", "one bar"], "hint": "Beats divide in four: 1 e & a.", "why": "Each box is a sixteenth; a note lasts until the next box that's on."}, {"s": 8, "q": "Notes that happen at the same moment on different staves should…", "a": "line up vertically", "w": ["be spaced evenly regardless of time", "be written in the same color", "always share a beam"], "hint": "Across every staff of a system.", "why": "Vertical alignment shows what sounds together."}, {"s": 8, "q": "How does horizontal spacing relate to time?", "a": "longer values get more room, though not strictly in proportion", "w": ["every note gets the same space", "shorter values get more room", "spacing doesn't matter"], "hint": "So the beat is easy to see.", "why": "Spacing follows time loosely, keeping the beats visible."}];
