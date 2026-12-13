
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
  // ===== Pitch sets for composers (from Adam Silverman's Composition II supplement "Pitch Sets"). Engine: build/harmony/engine.js =====
  const NAMES = ["C", "D♭", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];
  const SHARP = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], FLAT = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"];
  const m12 = x => ((x % 12) + 12) % 12;
  const T = (s, n) => s.map(x => m12(x + n));
  const I = (s, n = 0) => s.map(x => m12(n - x));
  const fmt = s => "{" + s.join(", ") + "}";
  const names = s => s.map(x => NAMES[x]).join("–");
  // prime form (Rahn): most compact rotation of the set or its inversion, transposed to start on 0
  function prime(s) {
    const cands = [];
    [s, I(s)].forEach(v => { const u = [...new Set(v)].sort((a, b) => a - b); u.forEach((_, r) => { const rot = u.slice(r).concat(u.slice(0, r)); cands.push(rot.map(x => m12(x - rot[0]))); }); });
    const key = c => c.slice().reverse().map(x => String(x).padStart(2, "0")).join("");   // compare span first, then inner intervals from the right
    return cands.sort((a, b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0)[0];
  }
  const TRI = { "012": "3-1", "013": "3-2", "014": "3-3", "015": "3-4", "016": "3-5", "024": "3-6", "025": "3-7", "026": "3-8", "027": "3-9", "036": "3-10", "037": "3-11", "048": "3-12" };
  const TRI_NOTE = { "3-1": "chromatic cluster", "3-2": "", "3-3": "major 3rd split by a half step", "3-4": "perfect 4th with a half step inside", "3-5": "tritone + half step", "3-6": "whole-tone fragment", "3-7": "", "3-8": "", "3-9": "stacked 4ths/5ths", "3-10": "diminished triad", "3-11": "major or minor triad", "3-12": "augmented triad" };
  const pf = s => prime(s).join("");
  // Dr. Silverman's notation images from his blog post "Composition II – Pitch Sets" (assets/img/pitchsets)
  const IMG = (f, w, h, alt, cap, max, aud) => `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/pitchsets/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">Your browser can't play this audio clip.</audio>` : ""}<img src="assets/img/pitchsets/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff;padding:6px;box-sizing:border-box;border-radius:6px"><figcaption>${cap}</figcaption></figure>`;
  // staff figures: sets as chords (or melodic cells), each labeled under the staff
  const oct = (pcs, base = 60) => { let last = base - 1; return pcs.map(p => { let m = p + 60; while (m <= last) m += 12; last = m; return m; }); };
  const nk = (m, spell) => (spell || SHARP)[m % 12] + (Math.floor(m / 12) - 1);
  const chordFig = (sets, labels, spell) => ({ type: "score", clefs: ["treble"], time: null, vf: "C", sig: {}, bpm: 60, minBar: 90, bars: sets.map((s, i) => ({ t: [[{ k: oct(s).map(m => nk(m, spell && spell[i])), d: "w", ly: labels[i] }]] })) });
  const cellFig = (cells, labels, spell) => ({ type: "score", clefs: ["treble"], time: null, vf: "C", sig: {}, bpm: 92, minBar: 110, bars: cells.map((c, i) => ({ t: [oct(c).map((m, j) => Object.assign({ k: [nk(m, spell && spell[i])], d: "q" }, j === 0 ? { ly: labels[i] } : {}))], time: null })) });

  const F = {
    concept: [
      ["A pitch class is…", "every pitch with the same name in any octave (and its enharmonic spellings)", ["one specific note on the piano", "a scale", "a chord in root position"], "C4, C5 and B♯3 are all pitch class 0."],
      ["Why might a composer build music from pitch sets?", "to have a consistent sound vocabulary that doesn't rely on triads", ["to make every note random", "to avoid writing melodies", "to keep the music in one key"], "A set can be a melodic cell, a chord or a framework to embellish."],
      ["Compared with a twelve-tone row, the order of notes in a pitch set…", "matters less: the set is a collection, not a sequence", ["is fixed and can't change", "must always ascend", "must use all twelve notes"], "You can arrange a set's notes freely as melody or harmony."],
      ["Two sets are considered the same set class if…", "one can be transposed or inverted into the other", ["they start on the same note", "they're in the same octave", "they have the same rhythm"], "{0,1,4} and {2,3,6} are both 3-3; so is its inversion {0,3,4}."],
      ["A trichord has…", "three pitch classes", ["three octaves", "three chords", "three beats"], "Tetrachords have four, pentachords five."],
      ["Set 3-3 {0,1,4} can be heard as…", "a major 3rd divided by a half step on one side", ["a perfect 5th", "a diminished 7th chord", "a whole-tone scale"], "Its relative 3-4 {0,1,5} is a perfect 4th with a half step inside."],
      ["The major and minor triads both belong to set class…", "3-11 {0,3,7}", ["3-3 {0,1,4}", "3-12 {0,4,8}", "3-10 {0,3,6}"], "A minor triad is the inversion of a major triad, so they're one set class."],
      ["The name “3-3” for {0,1,4} means…", "a trichord, number 3 on the standard (Forte) list", ["three notes, each a 3rd apart", "the third inversion", "a chord built on scale degree 3"], "The first number is the size; the second is its place on the list."],
    ],
  };
  const PC_NOTES = [["C", 0], ["C♯", 1], ["D♭", 1], ["D", 2], ["E♭", 3], ["D♯", 3], ["E", 4], ["F", 5], ["F♯", 6], ["G♭", 6], ["G", 7], ["A♭", 8], ["G♯", 8], ["A", 9], ["B♭", 10], ["A♯", 10], ["B", 11], ["B♯", 0], ["C♭", 11], ["E♯", 5]];
  const randSet = H => { const pc = H.rnd(Object.keys(TRI)); const s = pc.split("").map(Number); const n = Math.floor(Math.random() * 12); return (Math.random() < .5 ? T(s, n) : T(I(s), n)).sort((a, b) => a - b); };
  const GEN = {
    pc: H => {
      if (Math.random() < .6) { const [n, v] = H.rnd(PC_NOTES); return H.mc(`What is the pitch-class number of ${n}?`, v, [m12(v + 1), m12(v - 1), m12(v + 2), m12(v + 5)], `Count half steps up from C = 0: ${n} = ${v}.`); }
      const v = Math.floor(Math.random() * 12); return H.mc(`Which note is pitch class ${v}?`, NAMES[v], [NAMES[m12(v + 1)], NAMES[m12(v - 1)], NAMES[m12(v + 2)]], `${v} half steps above C is ${SHARP[v] === FLAT[v] ? SHARP[v] : SHARP[v] + " / " + FLAT[v]}.`);
    },
    tn: H => {
      const s = randSet(H), n = 1 + Math.floor(Math.random() * 11);
      if (Math.random() < .55) { const a = T(s, n); return H.mc(`Transpose ${fmt(s)} (${names(s)}) up ${n} half step${n > 1 ? "s" : ""} (T${n}). Which set do you get?`, fmt(a), [fmt(T(s, n + 1)), fmt(T(s, n - 1)), fmt(I(s, n).sort((x, y) => x - y)), fmt(T(s, 12 - n))], `Add ${n} to each number, mod 12: ${fmt(a)} = ${names(a)}.`); }
      const a = I(s); return H.mc(`Invert ${fmt(s)} (${names(s)}) around C (I0: each x becomes 12 − x). Which set do you get?`, fmt(a), [fmt(T(s, 6)), fmt(I(s, 1)), fmt(I(s, 11)), fmt(s.map(x => m12(x + 12 - 2 * x + 1)))], `12 − x for each number, mod 12: ${fmt(a)} = ${names(a)}.`);
    },
    name: H => {
      const s = randSet(H), p = pf(s), nm = TRI[p];
      const others = Object.entries(TRI).filter(([k]) => k !== p).sort(() => Math.random() - .5).slice(0, 3);
      return H.mc(`Which set class is ${names(s)} ${fmt(s)}?`, `${nm} (${p.split("").join("")})`, others.map(([k, v]) => `${v} (${k})`), `Its most compact form, starting on 0 (using the inversion if that's more compact), is (${p}): ${nm}${TRI_NOTE[nm] ? ", " + TRI_NOTE[nm] : ""}.`);
    },
  };
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Beyond the triad", kick: "Why composers use pitch sets", render: () => `${BIG("note", `Triads give tonal music its basic unit of melody and harmony.`)}<p>Take them away and you need another vocabulary. <b>Pitch-class sets</b> are one: small collections of notes that a piece keeps returning to, in different positions, registers and orders.</p>
      <p>A set can be the cell a melody is made from, a chord when its notes are stacked, or a framework that other notes decorate. Unlike a twelve-tone row, the order of its notes doesn't matter much. What gives the music its consistent sound is the set's intervals.</p>
      <p>Set theory is a large subject, usually taught in courses on 20th-century analysis. A composer needs only a small part of it: how to name notes as numbers, how to tell when two collections are the same set, and how to move a set around.</p>` },
    { title: "Pitch classes as numbers", kick: "C = 0", render: () => `${BIG("chord", `A <b>pitch class</b> is every C, in every octave, along with its enharmonic spellings (B♯, D𝄫).`)}<p>Number them by half steps above C, and the arithmetic of transposing and inverting becomes simple: count on a clock with 12 hours, so 11 + 2 = 1.</p>`
      + tbl("Pitch-class numbers", ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"], [SHARP.map((n, i) => n === FLAT[i] ? n : n + " / " + FLAT[i])])
      + `<p class="note">Some books write 10 and 11 as <b>t</b> and <b>e</b> (or A and B) so every pitch class is a single character.</p>` },
    { title: "Sets, transposed and inverted", kick: "One sound, many positions", render: (H, k, U) => `${BIG("chord", `Group pitch classes by size: <b>trichords</b> (3), <b>tetrachords</b> (4), <b>pentachords</b> (5) and so on.`)}<p>A set keeps its identity when you <b>transpose</b> it (add the same number to every note) or <b>invert</b> it (turn its intervals upside down: 12 − x). All of these belong to one <b>set class</b>.</p>`
      + U.fig(chordFig([[0, 1, 4], [2, 3, 6], [7, 8, 11], [0, 3, 4], [5, 8, 9]], ["{0,1,4}", "T2 {2,3,6}", "T7 {7,8,11}", "I4 {0,3,4}", "I9 {5,8,9}"], [FLAT, FLAT, FLAT, SHARP, SHARP]), "Set 3-3: C–D♭–E, two transpositions, and two inversions. Same intervals each time: a half step and a major 3rd inside a 4th.")
      + IMG("set-3-3-forms.png", 671, 163, "Three forms of set 3-3 on a staff: C, C-sharp, E labeled 0 1 4; inverted and reversed: C, E-flat, E; then transposed up a major 2nd: D, F, F-sharp.", "{0,1,4}, inverted (and reversed), then transposed up a major 2nd.", 560)
      + `<p>Each set class has a standard name, its <b>Forte number</b>: the size, a hyphen, and its place on the list. {0,1,4} is <b>3-3</b>. Its <b>prime form</b>, written (014), is its most compact arrangement starting on 0.</p>` },
    { title: "The twelve trichords", kick: "A small vocabulary", render: () => `${BIG("note", `Every three-note collection belongs to one of just twelve set classes.`)}<p>Some are familiar: 3-11 is the major and minor triad, 3-12 the augmented triad, 3-10 the diminished triad.</p>`
      + tbl("The twelve trichord set classes", ["Name", "Prime form", "Example on C", "Sound"], Object.entries(TRI).map(([p, n]) => [n, "(" + p + ")", names(p.split("").map(Number)), TRI_NOTE[n] || ""]))
      + `<p>To name a collection: write its pitch classes, find the most compact way to arrange them (try the inversion too), and transpose that to start on 0. C–E–F, for example, is {0,4,5}; inverted it becomes {0,1,5}, so it's <b>3-4</b>.</p>` },
    { title: "Bartók's String Quartet No. 2", kick: "A set at work", render: () => `${BIG("ruler", `One set class can give a whole piece its sound: once you know its shape, you hear it everywhere.`)}<p>In the second movement of Bartók's String Quartet No. 2 (1917), <b>3-3</b> is everywhere. Its sound is easy to spot: a major 3rd divided by a half step on one side or the other.</p>
      <p><b>Rehearsal 1:</b> the motives are framed by 3-3. In bar 19 a G♯ stretches the set toward a scale, and in bar 23 a C♯ produces a second form of 3-3, a half step higher.</p>`
      + IMG("bartok-sq2-reh1.png", 1024, 240, "Bars 12 to 25 of the first violin in 2/4: repeated F, D, F eighth notes, then F-sharp, F and D with G-sharp added, ending with grace-note figures and a ritard.", "Rehearsal 1, bars 12–25.", 0, ["bartok-sq2-reh1", "Bartók, String Quartet No. 2, II, Rehearsal 1"])
      + `<p><b>Rehearsal 4:</b> the notes of 3-3 are the main pitches of the melody.</p>`
      + IMG("bartok-sq2-reh4.png", 1024, 294, "Bars 52 to 70 in bass and alto clefs, with brackets labeled 3-3 over the opening figure in bar 52 and over bars 64 to 65.", "Rehearsal 4, bars 52–70, with forms of 3-3 bracketed.", 0, ["bartok-sq2-reh4", "Bartók, String Quartet No. 2, II, Rehearsal 4"])
      + `<p><b>Rehearsal 7:</b> 3-3 shares the stage with <b>3-4</b> (015), a perfect 4th with a half step inside.</p>`
      + IMG("bartok-sq2-reh7.png", 1024, 256, "Bars 79 to 88 in alto clef: a bracket labeled 3-3 over bars 79 to 83 and one labeled 3-4 over bars 83 to 85.", "Rehearsal 7, bars 79–88: 3-3, then 3-4.", 0, ["bartok-sq2-reh7", "Bartók, String Quartet No. 2, II, Rehearsal 7"])
      + `<p><b>Bar 116:</b> a strong chord combines 3-3 and 3-4 into one sonority.</p>`
      + IMG("bartok-sq2-bar116.png", 848, 307, "The chord at bar 116, then its pitches spelled out in a line, with overlapping boxes marking the 3-4 trichord and the 3-3 trichord they contain.", "Bar 116: the chord, and its 3-4 and 3-3 subsets.", 560)
      + `<p><b>Rehearsal 11:</b> the cello melody blends both sets.</p>`
      + IMG("bartok-sq2-reh11.png", 1024, 353, "Cello melody, bars 116 to 130, in bass and tenor clefs, with brackets labeling forms of 3-3 and 3-4, one marked 3-4 plus F-sharp, and a note that the trichord later adds D.", "Rehearsal 11, bars 116–130: the cello weaves 3-3 and 3-4 together.", 0, ["bartok-sq2-reh11", "Bartók, String Quartet No. 2, II, Rehearsal 11"])
      + `` },
    { title: "Composing with a set", kick: "Melody, chords, embellishment", render: (H, k, U) => `<p>Pick one or two sets and let them supply both the line and the harmony.</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Melodic cells</b><p>Spin a melody from transpositions and inversions of the set. The ear hears the repeated interval shape even when the notes change.</p></div></li><li><span class="pp-cic">${icon("chord")}</span><div><b>Chords</b><p>Stack the same set (or a second one) as harmony, voiced in different registers.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Embellishment</b><p>Add passing and neighbor notes around set tones, the way tonal melodies decorate a triad.</p></div></li><li><span class="pp-cic">${icon("ruler")}</span><div><b>Combinations</b><p>Pair two sets that share notes, as Bartók pairs 3-3 and 3-4, or join forms of one set into larger collections.</p></div></li></ul>`
      + U.fig(cellFig([[0, 1, 4], [5, 8, 9], [2, 3, 6], [7, 10, 11]], ["{0,1,4}", "{5,8,9}", "{2,3,6}", "{7,10,11}"], [FLAT, SHARP, FLAT, SHARP]), "A line built only from forms of 3-3: the original, a transposed inversion, a transposition and another transposed inversion.")
      + `<p class="note">Try it: choose a trichord from the table, write four forms of it, and connect them into an eight-bar melody. Then harmonize it with chords made from the same set.</p>` },
    { title: "Quick check", kick: "Before the drills", render: H => F.concept.slice(0, 3).map(([q, a, w, y]) => H.check(q, a, w, y)).join("") },
  ] };
  function tbl(cap, head, rows) { return `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
  function make(mode, H) { if (GEN[mode]) return GEN[mode](H); const [q, a, w, y] = H.rnd(F.concept); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Pitch classes:</b> C = 0, C♯/D♭ = 1 … B = 11; count mod 12.</li><li><b>Transpose (Tn):</b> add n to every number. <b>Invert (I):</b> 12 − x, then transpose as needed.</li><li><b>Set class:</b> all transpositions and inversions of a set. <b>Prime form:</b> most compact arrangement starting on 0. <b>Forte number:</b> size–list number (3-3 = (014)).</li><li><b>Trichords:</b> ${Object.entries(TRI).map(([p, n]) => `${n} (${p})`).join(", ")}.</li></ul>`;
  return { key: "silverapps-pitchsets-v1", lesson, make, reference, modes: [{ id: "pc", kicker: "Pitch classes" }, { id: "tn", kicker: "Transpose and invert" }, { id: "name", kicker: "Name the set" }, { id: "concept", kicker: "Concepts" }], topics: [] };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [
  {"s": 1, "q": "Why might a composer build a piece from pitch sets?", "a": "to get a consistent vocabulary of melody and harmony without relying on triads", "w": ["to guarantee the piece stays in one key", "to avoid repeating any interval", "to make the rhythm simpler"], "hint": "What do triads do in tonal music?", "why": "A set's intervals give the music a recognizable sound, the way triads do in tonal music."},
  {"s": 2, "q": "What is the pitch-class number of F♯?", "a": "6", "w": ["5", "7", "8"], "hint": "Count half steps up from C = 0.", "why": "C 0, C♯ 1, D 2, E♭ 3, E 4, F 5, F♯ 6."},
  {"s": 2, "q": "What is 9 + 5 in pitch-class arithmetic?", "a": "2", "w": ["14", "4", "11"], "hint": "Count on a 12-hour clock.", "why": "14 − 12 = 2: a perfect 4th above A is D."},
  {"s": 3, "q": "Transpose {0, 1, 4} up 3 half steps. What do you get?", "a": "{3, 4, 7}", "w": ["{0, 3, 4}", "{3, 4, 6}", "{1, 2, 5}"], "hint": "Add 3 to each number.", "why": "0+3, 1+3, 4+3 = {3, 4, 7}: E♭–E–G."},
  {"s": 3, "q": "Which set is the inversion of {0, 1, 4} (12 − x)?", "a": "{0, 11, 8}, the same as {8, 11, 0}", "w": ["{0, 1, 4}", "{4, 5, 8}", "{1, 2, 5}"], "hint": "12 − 0, 12 − 1, 12 − 4.", "why": "0, 11, 8: C, B, A♭. Its intervals are those of {0, 1, 4} turned upside down."},
  {"s": 4, "q": "C–E–F belongs to which set class?", "a": "3-4 (015)", "w": ["3-3 (014)", "3-11 (037)", "3-5 (016)"], "hint": "Try its inversion.", "why": "{0, 4, 5} inverts to {0, 8, 7} = {7, 8, 0}, which starts on 0 as {0, 1, 5}."},
  {"s": 4, "q": "Which trichord set class contains both the major and the minor triad?", "a": "3-11 (037)", "w": ["3-12 (048)", "3-10 (036)", "3-9 (027)"], "hint": "A minor triad is an upside-down major triad.", "why": "Inversion turns C–E–G into C–A♭–F, an F minor triad: one set class."},
  {"s": 5, "q": "Which set is a major 3rd divided by a half step?", "a": "3-3 (014)", "w": ["3-11 (037)", "3-12 (048)", "3-9 (027)"], "hint": "Listen for a half step next to a major 3rd.", "why": "0–1–4: a half step and a minor 3rd together span a major 3rd."},
  {"s": 6, "q": "Which is a way to compose with a pitch set?", "a": "spin melodic cells from its transpositions and inversions, and stack it as chords", "w": ["use each note only once in the whole piece", "always play the set in ascending order", "avoid repeating its intervals"], "hint": "A set can be melody or harmony.", "why": "The ear recognizes the set's interval shape in any position, as melody or chord."},
];
