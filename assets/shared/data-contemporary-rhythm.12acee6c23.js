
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
  // ===== Contemporary rhythmic approaches (from Adam Silverman's Composition II supplement "Rhythm and Meter"). Engine: build/harmony/engine.js =====
  const P = "B4", P2 = "E4";
  const tokN = (x, p) => { const rest = /r/.test(x), tie = /~/.test(x), tu = (/t(\d)/.exec(x) || [])[1], d = x.replace(/[r~]|t\d/g, ""); return Object.assign({ k: rest ? [] : [p || P], d, tie }, tu ? { tu: "g" + tu } : {}); };
  // percussion rhythm: bars are strings of tokens, or { r: "tokens", r2: "second voice", time, groups }
  const rh = (time, bars, o = {}) => ({ type: "score", clefs: ["percussion"], time, vf: "C", sig: {}, bpm: o.bpm || 96, final: o.final, groups: o.groups, minBar: o.minBar || 120, bars: bars.map(b => typeof b === "string" ? { t: [b.split(" ").map(x => tokN(x))] } : Object.assign({ t: [b.r.split(" ").map(x => tokN(x)), ...(b.r2 ? [b.r2.split(" ").map(x => tokN(x, P2))] : [])] }, b.time ? { time: b.time } : {}, b.groups ? { groups: b.groups } : {})) });
  const fig = (U, sp, cap, o) => U.fig(sp, cap, Object.assign({ small: true, play: window.__harm ? window.__harm.H.withClick(sp) : null, playLabel: "Play with the beat" }, o || {}));
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
  // note values in quarter notes, for metric modulation
  const NV = [["whole note", 4], ["dotted half", 3], ["half note", 2], ["dotted quarter", 1.5], ["quarter", 1], ["triplet quarter", 2 / 3], ["dotted eighth", .75], ["eighth", .5], ["triplet eighth", 1 / 3], ["sixteenth", .25], ["quintuplet sixteenth", .2], ["five sixteenths", 1.25], ["three eighths", 1.5]];
  const newTempo = (old, a, b) => old * b / a;
  const FR = { "0.2": "⅕", "0.25": "¼", "0.333": "⅓", "0.5": "½", "0.667": "⅔", "0.75": "¾", "1.25": "1¼", "1.5": "1½" };
  const r1 = x => FR[String(Math.round(x * 1000) / 1000)] || String(Math.round(x * 10) / 10);
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  const F = {
    concept: [
      ["When several instruments each seem to move at their own pace, the coordination between them is…", "loose: no shared meter or downbeat holds them together", ["strict unison", "a constant 4/4 backbeat", "free improvisation with no score"], "Listen for what, if anything, coordinates the players, and where you hear downbeats."],
      ["A propulsive beat helps listeners…", "follow complex rhythms, because the steady pulse is easy to hear", ["ignore the rhythm", "hear only the harmony", "tell the meter is free"], "A constant stream of eighth notes makes slowly changing patterns on top of it easy to follow."],
      ["An unbalanced (asymmetrical) meter such as 5/8…", "combines beats of different lengths, like 2 + 3 eighths", ["has five equal beats", "is always compound", "can't be conducted"], "Beats of two and three eighths mix simple and compound feel."],
      ["Metric modulation changes tempo by…", "making a note value in the old tempo equal a different note value in the new one", ["slowing down gradually", "changing key", "switching instruments"], "For example, half note = dotted half turns each 4/4 beat into a bar of 3/4: the beat stays, but it now divides in three."],
      ["Additive rhythm means…", "rhythms built from units of different lengths, so gestures keep changing length", ["every bar has the same rhythm", "notes are removed one at a time", "the tempo doubles"], "It can appear as changing time signatures or within one time signature."],
      ["A polyrhythm is…", "two or more rhythmic paces at the same time", ["a rhythm played by many instruments in unison", "a change of meter", "a very fast tempo"], "Tuplets (3 against 2) and layered ostinati of different lengths both create them."],
      ["Percussion ostinati of 2 beats, 4 beats, 5 eighths, 3 eighths and 5 sixteenths, played together…", "repeat at different lengths over a shared sixteenth-note grid, so their alignment keeps changing", ["all start and stop together every bar", "use different tempos", "are improvised"], "They realign only after the least common multiple of their lengths."],
      ["In pulse-based music, what keeps a texture of slowly changing patterns propulsive?", "a steady pulse of repeated eighth notes underneath", ["a different meter in every bar", "a slow, free tempo", "long silences between sections"], "The pulse never stops, so the changes on top are easy to follow."],
      ["Music whose time signature changes almost every bar, with accents in unexpected places, uses…", "changing (mixed) meters", ["a steady waltz meter", "twelve-tone rows", "metric modulation"], "Each bar's length changes, so the accents keep shifting."],
    ],
  };
  const GROUPS = { "5/8": ["2+3", "3+2"], "7/8": ["2+2+3", "2+3+2", "3+2+2"], "8/8": ["3+3+2", "3+2+3", "2+3+3"], "9/8": ["2+2+2+3", "3+3+3", "2+3+2+2"], "11/8": ["3+3+3+2", "2+2+3+2+2"] };
  const GEN = {
    meter: H => {
      if (Math.random() < .5) { const ts = H.rnd(Object.keys(GROUPS)), g = H.rnd(GROUPS[ts]), n = +ts.split("/")[0];
        const bad = [[n - 1, g.split("+").slice(1).join("+")], [n + 1, g + "+1"]].map(([, x]) => x).concat(g.split("+").map(Number).map(x => x + 1).join("+"));
        return H.mc(`Which grouping of eighth notes fits a bar of ${ts}?`, g, bad.concat(Object.values(GROUPS).flat().filter(x => x.split("+").reduce((a, b) => a + +b, 0) !== n)), `${g} adds up to ${n} eighths.`); }
      const m = H.rnd([["2/4", "simple"], ["3/4", "simple"], ["6/8", "compound"], ["9/8", "compound"], ["12/8", "compound"], ["5/8", "unbalanced (asymmetrical)"], ["7/8", "unbalanced (asymmetrical)"], ["11/8", "unbalanced (asymmetrical)"], ["4/4", "simple"]]);
      return H.mc(`What kind of meter is ${m[0]}?`, m[1], ["simple", "compound", "unbalanced (asymmetrical)"], m[1] === "simple" ? "Its beats divide in two." : m[1] === "compound" ? "Its beats are dotted, dividing in three." : "Its beats are a mix of two- and three-eighth lengths.", { order: "keep" });
    },
    mod: H => {
      const pairs = [["quarter", "dotted quarter"], ["triplet eighth", "eighth"], ["eighth", "triplet eighth"], ["dotted quarter", "quarter"], ["quarter", "half note"], ["five sixteenths", "quarter"], ["sixteenth", "quintuplet sixteenth"], ["triplet quarter", "quarter"], ["dotted eighth", "eighth"]];
      const [an, bn] = H.rnd(pairs), a = NV.find(x => x[0] === an)[1], b = NV.find(x => x[0] === bn)[1];
      let old; do { old = H.rnd([60, 72, 80, 84, 90, 96, 100, 108, 112, 120, 132, 144]); } while (Math.abs(newTempo(old, a, b) - Math.round(newTempo(old, a, b))) > 1e-9);
      const n = Math.round(newTempo(old, a, b));
      return H.mc(`Tempo: quarter = ${old}. The ${an} of this tempo becomes the ${bn} of the next. What is the new quarter-note tempo?`, `quarter = ${n}`, [Math.round(old * a / b), old, Math.round(old * 1.5), Math.round(old * 2 / 3), Math.round(n / 2), n * 2].filter(x => x !== n).map(x => `quarter = ${x}`), `New tempo = old tempo × (new value ÷ old value), with values measured in quarter notes: ${old} × ${r1(b)} ÷ ${r1(a)} = ${n}.`);
    },
    poly: H => {
      if (Math.random() < .5) { const a = H.rnd([2, 3, 4, 5, 6]), b = H.rnd([3, 4, 5, 7, 8].filter(x => x !== a && gcd(x, a) < Math.min(x, a))), l = lcm(a, b);
        return H.mc(`Two ostinati share a sixteenth-note grid. One repeats every ${a} sixteenths, the other every ${b}. After how many sixteenths do they line up again?`, l, [a + b, a * b === l ? l + a : a * b, Math.max(a, b) * 2, l - Math.min(a, b)].filter(x => x !== l), `The least common multiple of ${a} and ${b} is ${l}.`); }
      const [x, y] = H.rnd([[3, 2], [2, 3], [3, 4], [4, 3], [5, 4], [5, 2]]);
      return H.mc(`In a ${x}:${y} polyrhythm, one layer plays ${x} evenly spaced notes against the other's ${y}. How many times do the two layers attack together in each cycle?`, "once, at the start", ["every note", `${x} times`, `${y} times`], `${x} and ${y} share no common factor, so the attacks coincide only on the first beat of each cycle.`);
    },
  };

  // figures from the Meter lesson's examples (assets/img|audio/meter); lyrics removed, excerpts used for educational purposes
  const MX = (f, w, h, alt, cap, aud, max) => `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/meter/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">Your browser can't play this audio clip.</audio>` : ""}<img src="assets/img/meter/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
  // ===== Polyrhythm generator (step "Polyrhythm"): two arpeggiated lines on one chord, the upper a little higher than the lower.
  // Either both lines play steady eighths, or the upper plays N notes in the time of the lower's M (one beat). Each line repeats an
  // arpeggio pattern of its own length, so even steady eighths can cross. Sound: the lesson engine's sampled piano (tools.play), lower
  // panned left, upper right; a strip shows one full cycle and lights each note as it sounds.
  const PG_CH = { C: ["C major", 48, [0, 4, 7], ["C", "E", "G"]], Am: ["A minor", 45, [0, 3, 7], ["A", "C", "E"]], Fmaj7: ["F major 7", 41, [0, 4, 7, 11], ["F", "A", "C", "E"]],
    Dm7: ["D minor 7", 50, [0, 3, 7, 10], ["D", "F", "A", "C"]], G7: ["G dominant 7", 43, [0, 4, 7, 10], ["G", "B", "D", "F"]], Em: ["E minor", 52, [0, 3, 7], ["E", "G", "B"]] };
  const PG = { ch: "C", chU: "C", mode: "tup", up: 3, lo: 2, upL: 4, loL: 3, shape: "updown", bpm: 72, loop: true, playing: false, tos: [] };
  const pgGcd = (a, b) => b ? pgGcd(b, a % b) : a, pgLcm = (a, b) => a / pgGcd(a, b) * b;
  function pgTones(key, start, count) { const [, root, iv, nm] = PG_CH[key], out = []; for (let o = 0; out.length < count + 12; o++) iv.forEach((x, i) => out.push([root + 12 * o + x, nm[i] + (Math.floor((root + 12 * o + x) / 12) - 1)])); return out.filter(t => t[0] >= start).slice(0, count); }
  function pgPattern(tones, L) { if (PG.shape === "up") return tones.slice(0, L); if (PG.shape === "down") return tones.slice(0, L).reverse();
    const u = tones.slice(0, Math.ceil(L / 2) + 1); return u.concat(u.slice(1, -1).reverse()).slice(0, L); }
  function pgLines() { const [, root] = PG_CH[PG.ch], lo = pgPattern(pgTones(PG.ch, root, 8), PG.loL), up = pgPattern(pgTones(PG.chU, root + 14, 8), PG.upL);
    const n = PG.mode === "tup" ? PG.up : 2, m = PG.mode === "tup" ? PG.lo : 2;
    // one full cycle, counted in units of 1/(n·m) of a beat: each line's pattern repeats every L notes
    const cyc = pgLcm(PG.loL * n, PG.upL * m), beats = cyc / (n * m);
    return { lo, up, n, m, beats }; }
  function pgSay(L) { const rel = PG.mode === "tup" ? `The upper line plays <b>${L.n} notes in the time of ${L.m}</b> in the lower line, so the two line up on every beat.` : `Both lines play <b>steady eighth notes</b>, so they always line up.`;
    return `${rel} The patterns repeat every <b>${PG.upL}</b> notes (upper) and <b>${PG.loL}</b> notes (lower), so both start their patterns together again only every <b>${+L.beats.toFixed(2)} beat${L.beats === 1 ? "" : "s"}</b>${L.beats > 4 ? " (the strip shows 4 at a time)" : ""}.`; }
  function pgStrip(L) { const show = Math.min(L.beats, 4), W = 100 / show;
    const row = (line, per, cls) => { const out = []; for (let k = 0; k < show * per; k++) { const t = line[k % line.length]; out.push(`<span class="pgn ${cls}" data-pgk="${cls}${k}" style="left:${k / per * W}%;width:${W / per}%">${t[1].replace(/\d+$/, "")}</span>`); } return out.join(""); };
    const beats = Array.from({ length: Math.floor(show) + 1 }, (_, b) => `<span class="pgb" style="left:${b * W}%"></span>`).join("");
    return `<div class="pgstrip" aria-hidden="true"><div class="pgrow">${beats}${row(L.up, L.n, "u")}</div><div class="pgrow">${beats}${row(L.lo, L.m, "l")}</div></div>`; }
  function pgHtml() { const L = pgLines(), num = (id, v, lo, hi, lab) => `<select id="${id}" aria-label="${lab}">${Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map(x => `<option ${x === v ? "selected" : ""}>${x}</option>`).join("")}</select>`,
      chs = (id, v, lab) => `<select id="${id}" aria-label="${lab}">${Object.entries(PG_CH).map(([k, c]) => `<option value="${k}" ${k === v ? "selected" : ""}>${c[0]}</option>`).join("")}</select>`;
    return `<div class="toy hw" id="pg" role="group" aria-labelledby="pgH" style="--hwc:#F26B1D;--hwt:#111;--hwf:'hw-audiowide'"><div class="hwplate"><span class="hwname" id="pgH">Polyrhythm Generator</span><span class="hwmodel">PR-2</span></div>
      <p class="small" style="margin:0">Two arpeggios, one a little above the other. Pick a rhythm, then press Play.</p>
      <fieldset class="pgset"><legend class="small">Rhythm</legend>
        <label class="pgopt"><input type="radio" name="pgMode" value="tup" ${PG.mode === "tup" ? "checked" : ""}> <b>Tuplets:</b> upper plays ${num("pgUp", PG.up, 2, 7, "Upper line: notes per beat")} in the time of ${num("pgLo", PG.lo, 2, 7, "Lower line: notes per beat")}</label>
        <label class="pgopt"><input type="radio" name="pgMode" value="even" ${PG.mode === "even" ? "checked" : ""}> <b>Steady eighths</b> in both lines</label></fieldset>
      <div class="pggrid"><span class="pglab">Upper</span>${chs("pgChU", PG.chU, "Upper chord")}<label>pattern ${num("pgUL", PG.upL, 2, 6, "Upper pattern length")} notes</label>
        <span class="pglab">Lower</span>${chs("pgCh", PG.ch, "Lower chord")}<label>pattern ${num("pgLL", PG.loL, 2, 6, "Lower pattern length")} notes</label></div>
      <div class="toy-row"><label>Shape <select id="pgShape">${[["up", "Up"], ["down", "Down"], ["updown", "Up and down"]].map(([v, l]) => `<option value="${v}" ${v === PG.shape ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label>Tempo <input type="number" id="pgBpm" min="40" max="140" step="2" value="${PG.bpm}" aria-label="Tempo in beats per minute" style="width:4.5em"></label>
        <label><input type="checkbox" id="pgLoop" ${PG.loop ? "checked" : ""}> Loop</label>
        <button type="button" id="pgGo" aria-pressed="${PG.playing}">${PG.playing ? "■ Stop" : "▶ Play"}</button></div>
      <div id="pgStrip">${pgStrip(L)}</div>
      <p class="small" id="pgSay" aria-live="polite" style="margin:0">${pgSay(L)}</p>
      <style>#pg{gap:8px}#pg .pgset{border:0;margin:0;padding:0;display:grid;gap:4px}#pg .pgset legend{padding:0;margin-bottom:2px;font-weight:700}#pg .pgopt{display:flex;align-items:center;gap:6px;flex-wrap:wrap}#pg .pggrid{display:grid;grid-template-columns:auto auto 1fr;gap:6px 10px;align-items:center}#pg .pglab{font-weight:700}#pg .pgstrip{display:grid;gap:4px}#pg .pgrow{position:relative;height:30px;border-radius:6px;background:var(--field,#f3efe6)}#pg .pgn{position:absolute;top:3px;height:24px;box-sizing:border-box;border:1.5px solid var(--line,#bbb);border-radius:5px;display:grid;place-items:center;font:600 .72rem/1 var(--fi-ui,sans-serif);background:var(--card,#fff);overflow:hidden}#pg .pgn.u{border-color:#0F5E54}#pg .pgn.l{border-color:#3D3938}#pg .pgn.now{background:var(--hwc);color:var(--hwt);border-color:var(--hwc);box-shadow:0 0 10px var(--hwc)}#pg .pgb{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--ink,#222);opacity:.35}</style>
    </div>`; }
  function pgStop(tools) { PG.playing = false; PG.tos.forEach(clearTimeout); PG.tos = []; if (tools && tools.play) tools.play({ ev: [] }); const b = document.getElementById("pgGo"); if (b) { b.textContent = "▶ Play"; b.setAttribute("aria-pressed", "false"); } document.querySelectorAll("#pg .now").forEach(x => x.classList.remove("now")); }
  function pgStart(tools) { if (!tools || !tools.play) return; PG.playing = true; const b = document.getElementById("pgGo"); if (b) { b.textContent = "■ Stop"; b.setAttribute("aria-pressed", "true"); }
    const L = pgLines(), sb = 60 / PG.bpm, reps = Math.max(1, Math.ceil(16 / (L.beats * sb))), total = L.beats * reps, ev = [], marks = [], show = Math.min(L.beats, 4);
    const add = (line, per, cls, pan, vel) => { for (let k = 0; k < total * per - 1e-9; k++) { const s = k / per * sb, t = line[k % line.length]; ev.push([t[0], s, sb / per * 1.6, vel, null, null, pan]); marks.push([s, cls + (k % Math.round(show * per)), sb / per, t[1].replace(/\d+$/, "")]); } };
    add(L.lo, L.m, "l", -.45, .62); add(L.up, L.n, "u", .45, .7);
    tools.play({ ev }, (t0, AC) => { const now = AC.currentTime;
      marks.forEach(([s, id, d, nm]) => { PG.tos.push(setTimeout(() => { const el = document.querySelector(`#pg [data-pgk="${id}"]`); if (el) { el.textContent = nm; el.classList.add("now"); setTimeout(() => el.classList.remove("now"), Math.max(60, d * 900)); } }, (t0 + s - now) * 1000)); });
      PG.tos.push(setTimeout(() => { if (!PG.playing) return; if (!document.getElementById("pg")) { pgStop(); return; } if (PG.loop) { PG.tos = []; pgStart(tools); } else pgStop(); }, (t0 + total * sb - now) * 1000)); }); }
  function pgWire(root, H, tools) { const box = root.querySelector("#pg"); if (!box) return;
    const refresh = () => { const L = pgLines(); box.querySelector("#pgStrip").innerHTML = pgStrip(L); box.querySelector("#pgSay").innerHTML = pgSay(L); if (PG.playing) { PG.tos.forEach(clearTimeout); PG.tos = []; pgStart(tools); } };
    box.addEventListener("change", e => { const t = e.target;
      if (t.name === "pgMode") PG.mode = t.value; else if (t.id === "pgUp") { PG.up = +t.value; PG.mode = "tup"; } else if (t.id === "pgLo") { PG.lo = +t.value; PG.mode = "tup"; }
      else if (t.id === "pgCh") PG.ch = t.value; else if (t.id === "pgChU") PG.chU = t.value; else if (t.id === "pgShape") PG.shape = t.value; else if (t.id === "pgUL") PG.upL = +t.value; else if (t.id === "pgLL") PG.loL = +t.value;
      else if (t.id === "pgBpm") PG.bpm = Math.max(40, Math.min(140, +t.value || 72)); else if (t.id === "pgLoop") { PG.loop = t.checked; return; } else return;
      if (PG.mode === "tup" && PG.up === PG.lo) box.querySelector("#pgSay").innerHTML = "Pick two different numbers for a tuplet (equal numbers just play together).";
      box.querySelectorAll('input[name="pgMode"]').forEach(r => { r.checked = r.value === PG.mode; }); refresh(); });
    box.addEventListener("click", e => { if (e.target.id === "pgGo") PG.playing ? pgStop(tools) : pgStart(tools); }); }
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Beyond the steady bar", kick: "Rhythm as a composer's material", render: () => `${BIG("clock", `For many modern composers rhythm is a main ingredient: how players coordinate, how beats group, and how speeds change or overlap become the material of the piece.`)}<p>Plenty of contemporary concert music has ordinary rhythm. But many composers build a piece's character from rhythm itself: how players coordinate, how beats are grouped, how tempo changes, how several paces sound at once.</p>
      <p>This lesson walks through six approaches, each with pieces to hear: music that seems free, a propulsive beat, unbalanced and changing meters, metric modulation, additive rhythm, and polyrhythm.</p>` },
    { title: "Free or loosely coordinated", kick: "Each player at their own pace", render: () => `${BIG("clock", `Sometimes the instruments seem to move independently, or the notation gives only loose guidance about timing.`)}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("pulse")}</span><div><b>Messiaen, <i>Quartet for the End of Time</i>, I. “Liturgy of Crystal”</b><p>Each instrument seems to keep its own pace. As you listen with the score: what coordinates the music? Do the instruments line up with the meter, or with each other? Where do you hear downbeats?<div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/i6caajUI_p8?rel=0" title="Messiaen, Quartet for the End of Time, I. Liturgy of Crystal (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Aleksandra Vrebalov, <i>My Desert, My Rose</i></b><p>The players coordinate by reading the score until rehearsal letter T (about 4:41 in the recording), where the music settles into a steady 7/8.<div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/GdeT5Femdic?rel=0" title="Aleksandra Vrebalov, My Desert, My Rose, Kronos Quartet, with score (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Traditional: lined-out hymn singing</b><p>Loose coordination is old, too. In “lining out,” a leader chants each line and the congregation answers, each singer ornamenting the tune at their own pace, so the voices drift in and out of alignment with no shared beat. Here, Old Regular Baptists of the Indian Bottom Association sing “I Am a Poor Pilgrim of Sorrow” at Defeated Creek Church, Linefork, Kentucky (1993).<div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/VQmfHLpCQcU?rel=0" title="Kentucky Old Regular Baptists, I Am a Poor Pilgrim of Sorrow, lined-out hymnody, 1993 (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></p></div></li></ul>`
      + `<p><b>Unmeasured rhythm</b> asks performers to sing or play out of sync or without a steady pulse. One way to notate it: no stems, with open noteheads for notes held longer than closed ones.</p>`
      + MX("shaw-allemande.png", 687, 428, "Eight-voice score page: voices 1, 2 and 4 sing a descending line of stemless open and closed noteheads; voices 5 to 8 hold long notes with dotted lines toward a boxed whole note.", "Caroline Shaw, Allemande from <i>Partita for 8 Voices</i> (text removed): unmeasured, stemless notation.", ["shaw-allemande", "Shaw, Allemande, excerpt"], 560) },
    { title: "A propulsive beat", kick: "Groove makes complexity audible", render: () => `${BIG("stairs", `A strong, persistent pulse makes complicated rhythm easy to follow, in classical music as in rock and jazz.`)}<p>In <b>Steve Reich's <i>Music for 18 Musicians</i></b> (1976), pianos, marimbas and xylophones pulse in steady eighth notes from beginning to end. Over that pulse, patterns build up a note at a time and the harmony moves slowly through a cycle of chords. Because the pulse never changes, every small change on top of it stands out.</p><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/kKO3IcvdWUQ?rel=0" title="Steve Reich, Music for 18 Musicians (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` },
    { title: "Swing and uneven eighths", kick: "Grooves that bend the beat", render: () => `${BIG("shuffle", `<b>Swing</b> (jazz), <b>shuffle</b> (boogie-woogie, some pop) and <b>notes inégales</b> (French Baroque, probably from the 16th century on) all play written even eighths unevenly, usually close to a long–short triplet.`)}<p>Swing tends to vary more, sometimes approaching a dotted eighth and sixteenth.</p>`
      + MX("higher-ground.png", 2000, 947, "Two versions of the same melody in E-flat major and 4/4: as written, in plain eighth notes, and as it sounds, with each pair of eighths turned into a long-short triplet pattern.", "Stevie Wonder, “Higher Ground” (lyrics removed): written in even eighths, sung in a swung, triplet-based rhythm.", ["higher-ground", "Higher Ground, excerpt"]) },
    { title: "Unbalanced and changing meters", kick: "5/8, 7/8 and constant change", render: (H, k, U) => `${BIG("pulse", `Traditional meters are <b>simple</b> (beats divide in two) or <b>compound</b> (beats divide in three).`)}<p><b>Unbalanced</b> meters mix the two: 5/8 is one two-eighth beat and one three-eighth beat, in either order.</p>`
      + fig(U, rh("5/8", [{ r: "8 8 8 8 8", groups: ["2/8", "3/8"] }, { r: "8 8 8 8 8", groups: ["3/8", "2/8"] }, { r: "8 8 8 8 8 8 8", time: "7/8", groups: ["2/8", "2/8", "3/8"] }], { bpm: 120 }), "5/8 as 2 + 3, then 3 + 2; 7/8 as 2 + 2 + 3. The beams show the beats.")
      + `<p><b>Constantly changing meters</b>: in the “Danse sacrale” (Sacrificial Dance) that ends <b>Stravinsky's <i>The Rite of Spring</i></b> (1913), the time signature changes almost every bar (3/16, 2/16, 3/16, 2/8, 5/16…), so the short beats of two and three sixteenths never settle into a pattern, and the accents keep landing where you don't expect them.</p><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/wZtWAqc3qyk?rel=0" title="Stravinsky, The Rite of Spring, Danse sacrale (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p><b>Unbalanced meters in folk music</b>: Bulgarian folk music is built on beats of unequal length, short (two pulses) and long (three pulses). “Dilmano, Dilbero,” a humorous song from the Shop region of western Bulgaria, made famous by the choir of the national folk ensemble, moves between unbalanced meters from line to line (for example 8/16 and 5/16), yet it sounds natural and danceable because each grouping of short and long beats is sung so clearly.</p><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/3H88ouU2NGU?rel=0" title="Dilmano, Dilbero, Bulgarian folk song (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` },
    { title: "Metric modulation", kick: "Changing tempo exactly", render: () => `${BIG("clock", `<b>Metric modulation</b> moves to a new tempo by making a note value in the old tempo equal a <i>different</i> note value in the new one.`)}<p>It is written as an equation above the bar, such as ♩ = ♩. If a triplet eighth at quarter = 120 becomes the new plain eighth, every eighth now lasts as long as a triplet eighth did, and the quarter-note tempo jumps to 180.</p>
      <p class="note">New tempo = old tempo × (new value ÷ old value), measuring both values in quarter notes. Triplet eighth = ⅓, eighth = ½: 120 × ½ ÷ ⅓ = 180.</p>
      <p>The Beatles use it in the bridge of <b>“We Can Work It Out”</b> (1965). The verses are in 4/4 with the beat felt in half notes (one click per half note, 53 a minute, in the video). On “fussing and,” a triplet squeezes three notes into one beat, and then the meter becomes 3/4 with <b>half note = dotted half</b>: each old beat becomes a whole bar. The click stays at 53, but each beat now holds three quarter notes instead of two, so the quarter notes move 1½ times as fast (106 → 159), and the song lurches into a waltz. Four bars later, <b>dotted half = half</b> takes it straight back to 4/4.</p>
      <figure class="lfig"><video controls preload="metadata" playsinline src="assets/video/We%20Can%20Work%20It%20Out.mp4" style="width:100%;height:auto;border-radius:8px;background:#000" aria-label="We Can Work It Out, bridge, with the score and a metronome"></video><figcaption>The Beatles (John Lennon and Paul McCartney), “We Can Work It Out,” bridge, with the score and a metronome clicking at 53. Count along: the click never changes, but each click holds two quarter notes in 4/4 and three in 3/4. New tempo = old × (new value ÷ old value) = 106 × (3 ÷ 2) = 159 quarter notes a minute.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>`
      + `<p>Elliott Carter's String Quartet No. 1 combines metric modulation with polyrhythm. The second violin starts with steady dotted eighths against the 4/4 meter, then the cello plays quintuplets. Carter then modulates so each note of the cello's quintuplet becomes a plain sixteenth, keeping the cello's pace while the meter regroups it, first in fives (10/16 as two beats of five sixteenths), then in threes.</p>`
      + MX("carter-quartet-1.png", 2000, 1524, "String quartet score: before rehearsal 15 the cello plays quintuplet sixteenths; at the double bar each part is marked quarter note equals five sixteenths, and the meter changes to 10/16, then 5/16, 6/16 and 9/16, with sixteenth equals sixteenth and dotted eighth equals 120 markings.", "Elliott Carter, String Quartet No. 1, leading into rehearsal 15.") + `<p><a href="https://www.youtube.com/watch?v=f4DQisryKJ8" target="_blank" rel="noopener">Video: Carter, String Quartet No. 1</a>.</p>` + `
      <div class="mmcalc hw" role="group" aria-label="Metric modulation calculator" style="--hwc:#00A3AD;--hwt:#111;--hwf:'hw-major-mono-display'"><div class="hwplate"><span class="hwname">Metric Modulator</span><span class="hwmodel">MD-1</span></div>
        <label>Old tempo (quarter =) <input type="number" id="mmOld" value="120" min="20" max="400"></label>
        <label>This value in the old tempo <select id="mmA">${NV.map(([n], i) => `<option value="${i}" ${n === "triplet eighth" ? "selected" : ""}>${n}</option>`).join("")}</select></label>
        <label>becomes this value in the new <select id="mmB">${NV.map(([n], i) => `<option value="${i}" ${n === "eighth" ? "selected" : ""}>${n}</option>`).join("")}</select></label>
        <p class="mmout" id="mmOut" role="status" aria-live="polite"></p></div>`,
      after: root => { const o = root.querySelector("#mmOld"), a = root.querySelector("#mmA"), b = root.querySelector("#mmB"), out = root.querySelector("#mmOut");
        const go = () => { const old = +o.value || 0, A = NV[+a.value], B = NV[+b.value], n = newTempo(old, A[1], B[1]); out.textContent = old > 0 ? `New tempo: quarter = ${Math.round(n * 10) / 10}  (${old} × ${r1(B[1])} ÷ ${r1(A[1])})` : "Enter the old tempo."; };
        [o, a, b].forEach(e => e.addEventListener("input", go)); go(); } },
    { title: "Additive rhythm", kick: "Gestures of changing length", render: (H, k, U) => `${BIG("pulse", `In <b>additive rhythm</b>, short units of different lengths are strung together, so the length of each gesture keeps changing.`)}<p>It can show up as changing time signatures or inside a single time signature.</p>
      <figure class="lfig"><img src="assets/img/contemporary-rhythm/veldhuis-caterpillar.jpg" width="529" height="520" alt="Handwritten piano score in 2, half note = 132: both hands play steady eighth notes, broken by rests into groups of different lengths, marked mf, then p and sempre legato." loading="lazy" style="width:100%;max-width:529px;height:auto;display:block;margin:0 auto;background:#fff;border-radius:8px"><audio controls preload="none" src="assets/audio/contemporary-rhythm/veldhuis-caterpillar.mp3" style="display:block;width:100%;box-sizing:border-box;margin:8px 0 0" aria-label="Jacob ter Veldhuis, Caterpillar, opening"></audio><figcaption>Jacob ter Veldhuis, <i>Caterpillar</i>, opening. The eighth notes never stop being eighth notes, but rests cut them into groups of different lengths, so each gesture starts somewhere new in the bar and the music inches forward unpredictably, like its title, even though the meter stays a steady 2 (half note = 132).<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>` },
    { title: "Polyrhythm", kick: "Several paces at once", after: (root, H, k, tools) => pgWire(root, H, tools), render: (H, k, U) => `${BIG("pulse", `<b>Polyrhythm</b> sets rhythms against each other that divide the beat differently: in 3:2, one part plays three even notes while another plays two.`)}<p><b>Polymeter</b> keeps the same beat but gives the parts different bar lengths: 4/4 against 3/4 lines up only every 12 beats. <a href="https://www.youtube.com/watch?v=oDEutnQxp40" target="_blank" rel="noopener">Video: polyrhythm and polymeter</a>.</p>
      <p>Composers layer these in many ways:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("hand")}</span><div><b>Tuplets</b><p>In the second movement of Ives's <i>Trio</i> (about 6:22), triplets in the cello and the pianist's right hand sound against sextuplets and septuplets in the other parts.</p></div></li><li><span class="pp-cic">${icon("layers")}</span><div><b>Layered ostinati on a shared grid</b><p>From bar 5 of Adam Silverman's <i>Pounding Fists</i>, percussion ostinati of different lengths repeat over the same sixteenth-note grid, so their alignment keeps shifting.</p></div></li></ul>`
      + tbl("Pounding Fists, from bar 5: ostinato lengths", ["Instrument", "Repeats every", "In sixteenths"], [["Triangle", "2 beats", "8"], ["Bell tree", "4 beats", "16"], ["Glockenspiel", "5 eighths", "10"], ["Two vibraphones", "3 eighths", "6"], ["Two marimbas", "5 sixteenths", "5"]])
      + `<p>All five line up again only after the least common multiple of 8, 16, 10, 6 and 5: 240 sixteenths, or 60 beats. Until then every bar brings a new combination.</p>`
      + pgHtml() },
    { title: "Using these approaches", kick: "In your own music", render: () => `<ul><li>Write a passage where each player repeats a figure at their own speed, cued from the score, then lock everyone into one meter for contrast, as Vrebalov does.</li>
      <li>Keep a constant stream of eighths and vary only how the bars group them.</li>
      <li>Pick an unbalanced meter and change its grouping (2 + 2 + 3, then 3 + 2 + 2) without changing the time signature.</li>
      <li>Plan a metric modulation with the calculator, and write the bar before it so the new pulse is already audible.</li>
      <li>Layer ostinati of different lengths on one grid; work out when they realign and make that moment matter.</li></ul>
      <p>The <a href="process-lab.html">Minimalist Process Lab</a> and <a href="groove-maker.html">Groove Maker</a> are handy for trying layered loops and odd meters. For score excerpts and recordings of the pieces here, see Dr. Silverman's post <a href="https://adambsilverman.com/2019/01/composition-ii-rhythm-and-meter/" target="_blank" rel="noopener">Composition II – Rhythm and Meter</a>.</p>` },
    { title: "Quick check", kick: "Before the drills", render: H => F.concept.slice(2, 6).map(([q, a, w, y]) => H.check(q, a, w, y)).join("") },
  ] };
  function make(mode, H) { if (GEN[mode]) return GEN[mode](H); const [q, a, w, y] = H.rnd(F.concept); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Free or loose coordination:</b> players at their own pace (Messiaen, “Liturgy of Crystal”; Vrebalov, <i>My Desert, My Rose</i>).</li><li><b>Propulsive beat:</b> a constant pulse that makes changes on top easy to hear (Reich, <i>Music for 18 Musicians</i>).</li><li><b>Unbalanced meters:</b> 5/8 = 2+3 or 3+2; 7/8 = 2+2+3 etc. <b>Changing meters:</b> Stravinsky, “Danse sacrale” from <i>The Rite of Spring</i>; Bulgarian folk song, “Dilmano, Dilbero.”</li><li><b>Metric modulation:</b> new tempo = old × (new value ÷ old value), values in quarter notes (the Beatles, “We Can Work It Out”: half = dotted half).</li><li><b>Additive rhythm:</b> units of different lengths strung together (ter Veldhuis, <i>Caterpillar</i>).</li><li><b>Polyrhythm:</b> tuplets (3:2) or ostinati of different lengths; they realign after the least common multiple.</li></ul>`;
  return { key: "silverapps-contemprhythm-v1", lesson, make, reference, modes: [{ id: "meter", kicker: "Meters" }, { id: "mod", kicker: "Metric modulation" }, { id: "poly", kicker: "Polyrhythm" }, { id: "concept", kicker: "Approaches and pieces" }], topics: [] };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [
  {"s": 4, "q": "Playing written even eighths unevenly, close to a long–short triplet, is called…", "a": "swing", "w": ["syncopation", "rubato", "hemiola"], "hint": "Jazz is full of it.", "why": "Swing (and shuffle, and Baroque notes inégales) turns each pair of eighths into long–short."},
  {"s": 4, "q": "In swing, a pair of written eighth notes usually sounds close to…", "a": "a long–short triplet (2/3 + 1/3 of the beat)", "w": ["two equal eighths", "a sixteenth and a dotted eighth", "a quarter-note triplet"], "hint": "Long, then short.", "why": "Swing tends to vary, sometimes approaching a dotted eighth and sixteenth."},
  {"s": 2, "q": "Stemless notes, with open noteheads for longer ones and closed for shorter, usually mean…", "a": "unmeasured rhythm: no steady pulse", "w": ["whole notes and quarter notes", "percussion only", "a fast tempo"], "hint": "No stems, no beat.", "why": "Performers sing or play out of sync or without a steady pulse."},
  {"s": 8, "q": "4/4 against 3/4 at the same beat, lining up only every 12 beats, is…", "a": "polymeter", "w": ["polyrhythm", "metric modulation", "hemiola"], "hint": "Same beat, different bar lengths.", "why": "Polyrhythm divides the beat differently; polymeter keeps the beat but changes bar lengths."},
  {"s": 2, "q": "Several instruments repeat figures of different lengths, each at its own pace. What's the rhythmic effect?", "a": "downbeats are hard to locate: the parts seem independent", "w": ["everyone plays a strict march rhythm", "the music stops every bar", "only one instrument plays"], "hint": "Listen for what coordinates the players.", "why": "With each part keeping its own pace, no shared downbeat stands out."},
  {"s": 2, "q": "Players who have been coordinating loosely by reading the score suddenly move into a steady 7/8. What changes?", "a": "they lock together into one shared pulse", "w": ["they start improvising", "the tempo halves", "the key changes"], "hint": "From free to fixed.", "why": "Loose coordination gives way to a common, measured pulse."},
  {"s": 3, "q": "In pulse-based minimal music, what often stays constant while the patterns change?", "a": "a steady stream of eighth notes", "w": ["the patterns", "a 7/8 meter", "the chord"], "hint": "It's the propulsive part.", "why": "The pulse keeps going while patterns build up and the harmony shifts."},
  {"s": 5, "q": "Which grouping fits a bar of 7/8?", "a": "2 + 2 + 3", "w": ["3 + 3", "2 + 2 + 2 + 2", "3 + 3 + 3"], "hint": "The groups must add up to 7.", "why": "2 + 2 + 3 = 7 eighths; so do 2 + 3 + 2 and 3 + 2 + 2."},
  {"s": 6, "q": "Quarter = 120. The triplet eighth becomes the new eighth. What's the new tempo?", "a": "quarter = 180", "w": ["quarter = 80", "quarter = 240", "quarter = 120"], "hint": "New = old × (new value ÷ old value), in quarter notes.", "why": "120 × ½ ÷ ⅓ = 180."},
  {"s": 6, "q": "In a metric modulation, five sixteenths become the new quarter. The new tempo is…", "a": "four-fifths of the old tempo", "w": ["five-fourths of the old tempo", "twice the old tempo", "the same tempo"], "hint": "The new beat is longer than the old one.", "why": "Old × 1 ÷ 1¼ = old × ⅘."},
  {"s": 7, "q": "Additive rhythm builds music from…", "a": "units of different lengths, so gestures keep changing length", "w": ["one repeated bar", "notes that always fall on the beat", "gradually slower tempos"], "hint": "Think 3 + 4 + 5 + 3…", "why": "It can appear as changing meters or inside one meter."},
  {"s": 8, "q": "Ostinati of 6 and 10 sixteenths start together. When do they line up again?", "a": "after 30 sixteenths", "w": ["after 16 sixteenths", "after 60 sixteenths", "after 20 sixteenths"], "hint": "Least common multiple.", "why": "LCM(6, 10) = 30."},
  {"s": 8, "q": "Several percussion ostinati repeat, but each has a different length. Why does the texture keep changing?", "a": "their alignment shifts with every repeat", "w": ["each player improvises", "the tempo changes every bar", "the meter changes every bar"], "hint": "2 beats, 4 beats, 5 eighths, 3 eighths, 5 sixteenths.", "why": "They line up again only after 240 sixteenths."},
];
