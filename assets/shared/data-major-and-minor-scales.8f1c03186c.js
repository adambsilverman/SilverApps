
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
  // ===== Major and Minor Scales, with key signatures. Engine: build/harmony/engine.js =====
  const MAJ = ["C", "G", "D", "A", "E", "B", "F♯", "C♯", "F", "B♭", "E♭", "A♭", "D♭", "G♭", "C♭"];
  const MIN = ["A", "E", "B", "F♯", "C♯", "G♯", "D♯", "A♯", "D", "G", "C", "F", "B♭", "E♭", "A♭"];
  // drills use only keys with at most six sharps or flats (no C♯/A♯ minor, C♭/A♭ minor); the engine also skips anything with double sharps/flats
  const DI = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13], DMAJ = DI.map(i => MAJ[i]), DMIN = DI.map(i => MIN[i]);
  const SHARPS = "F C G D A E B".split(" "), FLATS = "B E A D G C F".split(" ");
  const TYPES = { major: "Major", natural: "Natural minor", harmonic: "Harmonic minor", melodic: "Melodic minor (ascending)" };
  const PATTERN = { major: "W W H W W W H", natural: "W H W W H W W", harmonic: "W H W W H W+H H", melodic: "W H W W W W H" };
  // scale notes (8, tonic to tonic) of a key; type: major | natural | harmonic | melodic
  function scale(H, tonic, type) {
    const k = H.key(tonic, type === "major" ? "major" : "minor"), s = k.scale.slice();
    if (type === "harmonic" || type === "melodic") s[6] = H.up(s[6], 0, 1);
    if (type === "melodic") s[5] = H.up(s[5], 0, 1);
    const t = s[0], base = H.midi(t) >= 72 ? -1 : 0;
    const out = s.map(n => H.N(n.l, n.a, n.o + base)); out.push(H.N(t.l, t.a, t.o + base + 1));
    return { k, notes: out };
  }
  const sigCount = k => { const n = k.scale.filter(x => x.a).length, sh = k.scale.some(x => x.a > 0); return { n, sh, txt: n ? `${n} ${sh ? "sharp" : "flat"}${n > 1 ? "s" : ""}` : "no sharps or flats" }; };
  const sigNames = k => { const c = sigCount(k); return (c.sh ? SHARPS : FLATS).slice(0, c.n).map(l => l + (c.sh ? "♯" : "♭")); };
  const staffOf = (H, notes, o = {}) => ({ type: "score", clefs: ["treble"], time: null, vf: o.vf || "C", sig: o.sig || {}, bpm: 150, final: false, minBar: 70, bars: (o.split ? [notes.slice(0, o.split), notes.slice(o.split)] : [notes]).map((ns, j) => ({ t: [ns.map((n, i) => Object.assign({ k: [H.nmO(n)], d: "w" }, o.ly ? { ly: o.ly[i + (j ? o.split : 0)] } : {}))] })), rowW: o.split ? 560 : undefined });
  // mark a major scale's tetrachords (brackets over 1–4 and 5–8) and half steps (wedges over 3–4 and 7–8)
  const tetra = sp => { const v = sp.bars[0].t[0]; Object.assign(v[0], { bs: "lower tetrachord" }); Object.assign(v[3], { be: "lower tetrachord" }); Object.assign(v[4], { bs: "upper tetrachord" }); Object.assign(v[7], { be: "upper tetrachord" });
    v[2].hs = v[6].hs = true; return sp; };
  const sigStaff = (k, clef = "treble") => ({ type: "score", clefs: [clef], time: null, vf: k.vf, sig: k.sig, final: false, minBar: 30, scale: 1.15, bars: [{ [clef === "bass" ? "b" : "t"]: [[{ k: [], d: "w", ghost: true }]] }] });
  const steps = (H, ns) => ns.slice(1).map((n, i) => { const d = H.midi(n) - H.midi(ns[i]); return d === 1 ? "H" : d === 2 ? "W" : "W+H"; });
  const spell = (H, ns) => ns.map(H.nm).join(" ");

  const FACTS = [
    ["In movable-do solfège, raised notes change their vowel to…", "i (di, ri, fi, si, li)", ["e (me, le, te)", "a (ra)", "o"], "Lowered notes take e (me, se, le, te), except re, which becomes ra."],
    ["In la-based minor, the tonic is sung as…", "la", ["do", "mi", "ti"], "Minor uses the syllables of its relative major; the raised 7th is si."],
    ["In do-based minor, minor's 3rd, 6th and 7th are sung…", "me, le, te", ["mi, la, ti", "ma, la, ta", "re, sol, la"], "The tonic stays do; the raised 7th is ti."],
    ["In fixed-do solfège, do always means…", "C, in every key", ["the tonic", "the lowest note", "the dominant"], "In movable do, do is the tonic."],
    ["Why do we use key signatures?", "so the key's sharps or flats don't have to be written on every note, and the key is clear at a glance", ["to set the tempo", "to show which instrument plays", "because accidentals aren't allowed in music"], "A key signature applies to every octave, all the way through, until it changes."],
    ["A key signature's sharps or flats apply…", "to every note with that letter name, in every octave, until the key signature changes", ["only in the first bar", "only in the octave where they're written", "only to the first note"], "Accidentals in the music, by contrast, last only until the bar line."],
    ["Why isn't the raised 7th of a minor key in its key signature?", "the key signature shows the natural minor (the relative major's notes); raised 6th and 7th degrees are written as accidentals", ["it's a mistake in the tradition", "minor keys never use the raised 7th", "it would make the key major"], "Relative major and minor share one key signature."],
    ["The order of sharps is…", "F C G D A E B", ["B E A D G C F", "C G D A E B F", "F B E A D G C"], "Father Charles Goes Down And Ends Battle."],
    ["The order of flats is…", "B E A D G C F", ["F C G D A E B", "B E D A G C F", "A B C D E F G"], "Reverse of the sharps: Battle Ends And Down Goes Charles' Father."],
    ["How do you find a major key from its sharps?", "the last sharp is the leading tone: go up a half step", ["the last sharp is the tonic", "count the sharps and add two", "the first sharp is the tonic"], "Three sharps (F♯ C♯ G♯): G♯ up a half step is A major."],
    ["How do you find a major key from its flats?", "the next-to-last flat is the tonic (one flat = F major)", ["the last flat is the tonic", "the first flat is the tonic", "go up a half step from the last flat"], "Three flats (B♭ E♭ A♭): the next-to-last is E♭ major."],
    ["The relative minor of a major key is…", "built on its 6th degree (a minor 3rd below the tonic), with the same key signature", ["built on its 5th degree", "the minor key with the same tonic", "a half step lower"], "C major and A minor share no sharps or flats."],
    ["Parallel major and minor keys share…", "the same tonic (but not the key signature)", ["the same key signature", "nothing", "the same dominant only"], "C major and C minor are parallel; C minor has three flats."],
    ["Why does harmonic minor raise the 7th degree?", "to make a leading tone, so V is major and resolves strongly to i", ["to avoid the augmented 2nd", "to make the scale sound major", "for no particular reason"], "It creates an augmented 2nd between 6̂ and 7̂."],
    ["Why does melodic minor raise the 6th and 7th going up?", "to keep the leading tone while smoothing out the augmented 2nd", ["to make it a major scale", "to change the key", "because singers can't sing half steps"], "Descending, it usually returns to natural minor."],
    ["In a major scale, the half steps fall between…", "3̂–4̂ and 7̂–8̂", ["2̂–3̂ and 5̂–6̂", "4̂–5̂ and 7̂–8̂", "1̂–2̂ and 4̂–5̂"], "W W H W W W H."],
    ["In natural minor, the half steps fall between…", "2̂–3̂ and 5̂–6̂", ["3̂–4̂ and 7̂–8̂", "6̂–7̂ and 7̂–8̂", "1̂–2̂ and 5̂–6̂"], "W H W W H W W."],
    ["A major scale is made of two identical tetrachords (W W H) joined by…", "a whole step", ["a half step", "a minor 3rd", "nothing"], "C D E F + (W) + G A B C."],
    ["Which keys sound the same but are spelled differently?", "enharmonic keys, like F♯ major and G♭ major", ["relative keys", "parallel keys", "closely related keys"], "B/C♭, F♯/G♭ and C♯/D♭ major are the enharmonic pairs."],
  ];

  // ===== Sung solfège with Adam Silverman's recorded voice (assets/solfege-voice.js, shared with Ear Training) =====
  let SAC = null, SV = null, svP = null, sbus = null;
  function svLoad() {
    if (svP) return svP;
    svP = new Promise(res => {
      const go = async () => { try {
        const V = window.SOLFEGE_VOICE; if (!V) return res(null);
        SV = await Promise.all(V.map(async a => { const bin = atob(a.mp3), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
          return { m: a.m, clips: a.clips, buf: await new Promise((ok, no) => SAC.decodeAudioData(u.buffer, ok, no)) }; }));
        res(SV); } catch (e) { res(null); } };
      if (window.SOLFEGE_VOICE) return go();
      const sc = document.createElement("script"); sc.src = "assets/solfege-voice.js"; sc.onload = go; sc.onerror = () => res(null); document.head.appendChild(sc);
    });
    return svP;
  }
  async function singSyl(syls, ms, gap = .6) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    if (!SAC) SAC = new C(); if (SAC.state === "suspended") SAC.resume();
    const V = await svLoad(); if (!V) return;
    if (sbus) { const o = sbus; o.gain.setTargetAtTime(0, SAC.currentTime, .03); setTimeout(() => o.disconnect(), 300); }
    sbus = SAC.createGain(); sbus.connect(SAC.destination);
    const lo = 41, hi = 65; let best = 0, score = 1e9;
    for (let k = -48; k <= 12; k += 12) { const sc = ms.reduce((a, m) => a + Math.max(0, lo - (m + k), (m + k) - hi), 0) * 10 + Math.abs(ms.reduce((a, m) => a + m + k, 0) / ms.length - 53); if (sc < score) { score = sc; best = k; } }
    const t0 = SAC.currentTime + .3;
    syls.forEach((s, i) => {
      const m = ms[i] + best; let pick = null;
      V.forEach(a => { const c = a.clips[s]; if (!c) return; const d = Math.abs(m - (a.m + c[3])); if (!pick || d < pick.d) pick = { a, c, d }; });
      if (!pick) return;
      const [off, len, vo, tune] = pick.c, rate = Math.pow(2, (m - (pick.a.m + tune)) / 12), t = t0 + i * gap;
      const src = SAC.createBufferSource(); src.buffer = pick.a.buf; src.playbackRate.value = rate;
      const g = SAC.createGain(), start = t - vo / rate, end = t + gap * .85 + .1;
      g.gain.setValueAtTime(.9, start); g.gain.setTargetAtTime(0, end - .05, .03);
      src.connect(g); g.connect(sbus); src.start(Math.max(SAC.currentTime, start), off, Math.min(len, (end - start + .1) * rate));
    });
  }
  if (!window.__solSingHooked) { window.__solSingHooked = true;
    document.addEventListener("click", e => { const b = e.target.closest("[data-sing]"); if (!b) return; singSyl(b.dataset.sing.split(" "), b.dataset.mid.split(" ").map(Number)); }); }
  const singBtn = (H, syls, notes, label) => `<button class="play" data-sing="${syls.join(" ")}" data-mid="${notes.map(n => H.midi(n)).join(" ")}"><span aria-hidden="true">▶ </span>${label}</button>`;
  const SOLMAJ = ["do", "re", "mi", "fa", "sol", "la", "ti", "do"];
  const FIXED = { 0: "do", 1: "re", 2: "mi", 3: "fa", 4: "sol", 5: "la", 6: "ti" };
  const solTable = (rows) => `<div class="ltable-wrap"><table class="ltable"><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  function make(mode, H) {
    // a Skill Test may limit keys (H.test.maxAcc: most sharps or flats), the mix of scale types (H.test.types) and the share of minor keys (H.test.minorP)
    const T = H.test || {}, lim = l => T.maxAcc == null ? l : l.filter((_, j) => (DI[j] < 8 ? DI[j] : DI[j] - 7) <= T.maxAcc);
    if (mode === "spell") {   // widget: the scale's letters on the staff; the student adds accidentals (see widgets.scalespell)
      const type = H.rnd(T.types || ["major", "major", "natural", "harmonic", "melodic"]), tonic = H.rnd(lim(type === "major" ? DMAJ : DMIN));
      const { notes } = scale(H, tonic, type), right = spell(H, notes);
      return { text: `Spell ${H.esc(tonic)} ${TYPES[type].toLowerCase()}: raise or lower notes so the scale follows its pattern${type === "melodic" ? " (going up)" : ""}.`, answer: right, choices: [], widget: "scalespell", ssT: notes[0], ssType: type,
        explain: `${TYPES[type]}: ${PATTERN[type]}. Every letter appears once: ${right}.`, kicker: "Spell the scale", staffAns: staffOf(H, notes), play: { chords: notes.map(n => [H.midi(n)]), gap: .35, dur: .9 } };
    }
    if (mode === "type") {
      const type = H.rnd(Object.keys(TYPES)), tonic = H.rnd(type === "major" ? DMAJ : DMIN), { notes } = scale(H, tonic, type);
      const sp = staffOf(H, notes);
      return H.mc("What kind of scale is this?", TYPES[type], Object.values(TYPES), `Its steps: ${steps(H, notes).join(" ")}: ${TYPES[type].toLowerCase()} on ${H.nm(notes[0])}.`, { kicker: "Name the scale", staff: sp, playQ: { chords: notes.map(n => [H.midi(n)]), gap: .35, dur: .9 }, playQLabel: "Play", topic: type === "major" ? "major" : "minor" });
    }
    if (mode === "keysig") {
      const minor = Math.random() < (T.minorP != null ? T.minorP : .4) && H.topicOn("minor"), list = lim(minor ? DMIN : DMAJ), i = Math.floor(Math.random() * list.length), name = list[i], k = H.key(name, minor ? "minor" : "major");
      const c = sigCount(k);
      if (Math.random() < .5) {
        const sp = sigStaff(k, Math.random() < .3 ? "bass" : "treble");
        const same = list.filter(n => { const x = sigCount(H.key(n, minor ? "minor" : "major")); return Math.abs(x.n - c.n) <= 2; });
        const rel = minor ? H.nm(k.scale[2]) + " major" : "", last = sigNames(k).slice(-1)[0], nl = sigNames(k).slice(-2)[0];
        const tip = c.n === 0 ? "No sharps or flats." : c.sh ? `The last sharp is ${last}; a half step up is ${minor ? `the relative major, ${rel}, and the relative minor is a minor 3rd below that` : "the tonic"}.` : c.n === 1 ? (minor ? "One flat: F major, whose relative minor is D minor." : "One flat: F major.") : `The next-to-last flat is ${nl}: ${minor ? `the relative major is ${rel}, and the relative minor is a minor 3rd below that` : "that's the tonic"}.`;
        return H.mc(`Which ${minor ? "minor" : "major"} key has this key signature?`, `${name} ${minor ? "minor" : "major"}`, same.map(n => `${n} ${minor ? "minor" : "major"}`), `${c.txt.charAt(0).toUpperCase() + c.txt.slice(1)}: ${sigNames(k).join(" ") || "—"}. ${tip}`, { kicker: "Key signatures", staff: sp, topic: minor ? "minor" : "major" });
      }
      const all = ["no sharps or flats"].concat([1, 2, 3, 4, 5, 6].flatMap(n => [`${n} sharp${n > 1 ? "s" : ""}`, `${n} flat${n > 1 ? "s" : ""}`]));
      if (H.test) return Object.assign(H.mc(`How many sharps or flats are in the key signature of ${name} ${minor ? "minor" : "major"}? Choose a number (0–7), then sharps or flats.`, c.txt, all.filter(x => x !== c.txt).slice(0, 3), `${name} ${minor ? "minor" : "major"}: ${c.txt}${c.n ? ` (${sigNames(k).join(" ")})` : ""}.`, { kicker: "Key signatures", staffAns: sigStaff(k), topic: minor ? "minor" : "major" }), { widget: "sigpick" });   // a Skill Test: no multiple choice, pick the count (0–7) and sharps or flats
      return H.mc(`How many sharps or flats are in the key signature of ${name} ${minor ? "minor" : "major"}?`, c.txt, all.filter(x => x !== c.txt && (x.startsWith("no") ? c.n <= 2 : Math.abs(parseInt(x) - c.n) <= 2)), `${name} ${minor ? "minor" : "major"}: ${c.txt}${c.n ? ` (${sigNames(k).join(" ")})` : ""}.`, { kicker: "Key signatures", staffAns: sigStaff(k), topic: minor ? "minor" : "major" });
    }
    if (mode === "relpar") {
      const r = Math.random();
      if (r < .5) {
        const toMin = Math.random() < .5, i = H.rnd(DI), M = MAJ[i], m = MIN[i];
        return toMin ? H.mc(`What is the relative minor of ${M} major?`, `${m} minor`, DMIN.map(x => `${x} minor`).filter(x => !x.startsWith(m + " ")).concat([`${M} minor`]), `Same key signature; its tonic is the 6th degree of ${M} major (a minor 3rd below ${M}): ${m} minor.`, { kicker: "Relative and parallel", topic: "minor" })
          : H.mc(`What is the relative major of ${m} minor?`, `${M} major`, DMAJ.map(x => `${x} major`).concat([`${m} major`]), `Same key signature; its tonic is the 3rd degree of ${m} minor (a minor 3rd above ${m}): ${M} major.`, { kicker: "Relative and parallel", topic: "minor" });
      }
      const i = Math.floor(Math.random() * 8), M = MAJ[i], k1 = H.key(M, "major"), k2 = H.key(M, "minor"), c1 = sigCount(k1), c2 = sigCount(k2);
      return H.mc(`${M} major has ${c1.txt}. How many does its parallel minor, ${M} minor, have?`, c2.txt, ["no sharps or flats", "1 sharp", "2 sharps", "3 sharps", "4 sharps", "1 flat", "2 flats", "3 flats", "4 flats", "5 flats", "6 flats", "7 flats", "5 sharps"], `Parallel keys share a tonic. ${M} minor is the relative minor of ${H.nm(k2.scale[2])} major: ${c2.txt}. (A parallel minor always has three more flats, or three fewer sharps.)`, { kicker: "Relative and parallel", topic: "minor" });
    }
    if (mode === "steps") {
      const type = H.rnd(Object.keys(PATTERN)), q = Math.random() < .5;
      if (q) return H.mc(`What is the step pattern of the ${TYPES[type].toLowerCase()} scale?`, PATTERN[type], Object.values(PATTERN), `${TYPES[type]}: ${PATTERN[type]} (W = whole step, H = half step, W+H = augmented 2nd).`, { kicker: "Steps", topic: type === "major" ? "major" : "minor" });
      const tonic = H.rnd(type === "major" ? DMAJ.slice(0, 8) : DMIN.slice(0, 8)), { notes } = scale(H, tonic, type), st = steps(H, notes), i = Math.floor(Math.random() * 7);
      const W = { H: "a half step", W: "a whole step", "W+H": "an augmented 2nd (a whole step plus a half step)" };
      return H.mc(`In ${tonic} ${TYPES[type].toLowerCase()}, what is the distance from ${H.nm(notes[i])} to ${H.nm(notes[i + 1])} (${i + 1}̂ to ${i + 2 === 8 ? 1 : i + 2}̂)?`, W[st[i]], Object.values(W), `${PATTERN[type]}: step ${i + 1} is ${W[st[i]]}.`, { kicker: "Steps", play: { chords: [[H.midi(notes[i])], [H.midi(notes[i + 1])]], gap: .6 }, playLabel: "Hear it", topic: type === "major" ? "major" : "minor" });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Why it works" });
  }

  function reference(H) {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Scale</th><th scope="col">Steps</th></tr></thead><tbody>${Object.keys(TYPES).map(t => `<tr><td><b>${TYPES[t]}</b></td><td>${PATTERN[t]}</td></tr>`).join("")}</tbody></table></div>
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Signature</th><th scope="col">Major</th><th scope="col">Minor</th></tr></thead><tbody>${MAJ.map((M, i) => `<tr><td>${sigCount(H.key(M, "major")).txt}</td><td>${M}</td><td>${MIN[i]}</td></tr>`).join("")}</tbody></table></div>
      <p class="legend">Sharps: F C G D A E B. Flats: B E A D G C F.</p>`;
  }

  // ---------- lesson tools ----------
  const RED = "#C2381F", GRAY = "#9a8f84";
  // circle of fifths: majors outside, relative minors inside; any key can be rotated to the top. The shaded window (one step
  // counterclockwise of the top through five steps clockwise) holds the seven notes of the key at the top.
  const COF_MAJ = ["C", "G", "D", "A", "E", "B", "F♯", "D♭", "A♭", "E♭", "B♭", "F"], COF_MIN = ["A", "E", "B", "F♯", "C♯", "G♯", "D♯", "B♭", "F", "C", "G", "D"];
  const COF_SH = { 5: ["B", "G♯"], 6: ["F♯", "D♯"], 7: ["C♯", "A♯"] }, COF_FL = { 5: ["C♭", "A♭"], 6: ["G♭", "E♭"], 7: ["D♭", "B♭"] };
  const COF = { pos: 0, flat: false, minor: false, ang: 0, raf: 0, hot: -1, tm: [] };   // hot: the circle position of the note now sounding (Play the scale)
  const cofMajor = (p = COF.pos) => COF_SH[p] ? (COF.flat ? COF_FL : COF_SH)[p][0] : COF_MAJ[p];
  const cofFlatKey = () => COF.pos >= 7 || (COF_SH[COF.pos] && COF.flat);   // the top key's spelling side
  const cofLabel = (p, minor) => { const flatSide = cofFlatKey(); if (COF_SH[p]) return (flatSide ? COF_FL : COF_SH)[p][minor ? 1 : 0]; return minor ? COF_MIN[p] : COF_MAJ[p]; };
  const rel = d => ((d % 12) + 12) % 12;
  function cofSVG(H) {
    const C = 190, R1 = 150, R2 = 104, deg = p => (p - COF.ang) * 30, P = (p, r) => { const a = (deg(p) - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
    const arc = (r0, r1, a0, a1) => { const pt = (r, a) => { const t = (a - 90) * Math.PI / 180; return `${(C + r * Math.cos(t)).toFixed(1)} ${(C + r * Math.sin(t)).toFixed(1)}`; };
      return `M${pt(r1, a0)} A${r1} ${r1} 0 1 1 ${pt(r1, a1)} L${pt(r0, a1)} A${r0} ${r0} 0 1 0 ${pt(r0, a0)} Z`; };
    let g = `<path d="${arc(70, 178, -45, 165)}" fill="#FFE07A" fill-opacity=".45" stroke="#E9A23B" stroke-width="1.5"/>`;
    g += `<text x="${C}" y="${C + 6}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" opacity=".75">the 7 notes</text><text x="${C}" y="${C + 22}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" opacity=".75">of the key</text>`;
    g += `<circle cx="${C}" cy="${C}" r="${R1 + 24}" fill="none" stroke="currentColor" stroke-opacity=".25"/><circle cx="${C}" cy="${C}" r="${(R1 + R2) / 2}" fill="none" stroke="currentColor" stroke-opacity=".18"/>`;
    for (let p = 0; p < 12; p++) {
      const top = rel(p - COF.pos) === 0, inWin = [11, 0, 1, 2, 3, 4, 5].includes(rel(p - COF.pos));
      const [x, y] = P(p, R1), [xi, yi] = P(p, R2), M = cofLabel(p, false), m = cofLabel(p, true);
      const k = H.key(M, "major"), c = sigCount(k);
      const majOn = top && !COF.minor, minOn = top && COF.minor, hot = p === COF.hot, HOT = "#1F5FA8";
      g += `<g class="cofk" role="button" tabindex="0" data-cof="${p}" aria-label="${H.speak ? H.speak(M) : M} major and ${H.speak ? H.speak(m) : m} minor, ${c.txt}: rotate to the top">
        <circle cx="${x}" cy="${y}" r="${hot ? 27 : 24}" fill="${hot ? HOT : majOn ? RED : "var(--fi-card, #fff)"}" stroke="${hot ? HOT : inWin ? "#B07A12" : "currentColor"}" stroke-opacity="${inWin || hot ? 1 : .35}" stroke-width="${top ? 3 : 1.5}"/>
        <text x="${x}" y="${y + 2}" text-anchor="middle" font-size="17" font-weight="700" fill="${majOn || hot ? "#fff" : "currentColor"}">${M}</text>
        <text x="${x}" y="${y + 16}" text-anchor="middle" font-size="10.5" fill="${majOn || hot ? "#fff" : "currentColor"}" opacity=".85">${c.n ? c.n + (c.sh ? "♯" : "♭") : "0"}</text>
        <circle cx="${xi}" cy="${yi}" r="17" fill="${minOn ? RED : "var(--fi-card, #fff)"}" stroke="currentColor" stroke-opacity="${inWin ? .7 : .25}" stroke-width="${top ? 2.5 : 1}"/>
        <text x="${xi}" y="${yi + 5}" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="${minOn ? "#fff" : "currentColor"}">${m.toLowerCase()}</text></g>`;
    }
    g += `<path d="M${C - 9} 6 L${C + 9} 6 L${C} 18 Z" fill="${RED}"/>`;
    return `<svg viewBox="0 0 380 380" role="group" aria-label="Circle of fifths with ${cofMajor()} major at the top" style="width:100%;max-width:420px;display:block;margin:0 auto">${g}</svg>`;
  }
  function cofInfo(H) {
    const M = cofMajor(), m = cofLabel(COF.pos, true), k = H.key(COF.minor ? m : M, COF.minor ? "minor" : "major"), c = sigCount(k);
    const win = [11, 0, 1, 2, 3, 4, 5].map(d => cofLabel(rel(COF.pos + d), false));
    const notes = scale(H, k.name, COF.minor ? "natural" : "major").notes.slice(0, 7).map(H.nm);
    return `<b>${k.label}</b>: ${c.txt}${c.n ? ` (${sigNames(k).join(" ")})` : ""}. Relative ${COF.minor ? "major" : "minor"}: ${COF.minor ? M + " major" : m + " minor"}.<br>The window holds ${win.join(" ")}, a chain of 5ths; in scale order they are <b>${notes.join(" ")}</b>.`;
  }
  function cofDraw(root, H, tools, anim) {
    const box = root.querySelector("#cofSvg"), info = root.querySelector("#cofInfo"), st = root.querySelector("#cofStaff"); if (!box) return;
    const target = COF.pos, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let from = COF.ang, d = rel(target - from); if (d > 6) d -= 12;
    cancelAnimationFrame(COF.raf);
    const t0 = performance.now(), dur = anim && !reduce ? 450 : 0;
    const frame = now => { const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      COF.ang = from + d * e; box.innerHTML = cofSVG(H); if (k < 1) COF.raf = requestAnimationFrame(frame); else { COF.ang = target; box.innerHTML = cofSVG(H); } };
    frame(t0);
    info.innerHTML = cofInfo(H);
    const k = H.key(COF.minor ? cofLabel(COF.pos, true) : cofMajor(), COF.minor ? "minor" : "major");
    tools.drawStaff(st, staffOf(H, scale(H, k.name, COF.minor ? "natural" : "major").notes, { vf: k.vf, sig: k.sig }));
    const sp = root.querySelector("#cofSpell"), alt = COF_SH[COF.pos];
    sp.style.display = alt ? "" : "none"; if (alt) sp.textContent = COF.flat ? `Spell it with sharps: ${COF_SH[COF.pos][0]} major (${sigCount(H.key(COF_SH[COF.pos][0], "major")).txt})` : `Spell it with flats: ${COF_FL[COF.pos][0]} major (${sigCount(H.key(COF_FL[COF.pos][0], "major")).txt})`;
    root.querySelector("#cofMin").setAttribute("aria-pressed", String(COF.minor));
  }
  function cofWire(root, H, k, tools) {
    const svgBox = root.querySelector("#cofSvg");
    const cofHot = p => { if (p < 0) { COF.tm.forEach(clearTimeout); COF.tm = []; } COF.hot = p; if (svgBox.isConnected) svgBox.innerHTML = cofSVG(H); };
    const turn = (p, anim = true) => { if (COF.hot >= 0 || COF.tm.length) cofHot(-1); COF.pos = rel(p); if (!COF_SH[COF.pos]) COF.flat = false; cofDraw(root, H, tools, anim); };
    root.querySelector("#cofBox").addEventListener("click", e => {
      const kb = e.target.closest("[data-cof]"); if (kb) { turn(+kb.dataset.cof); return; }
      const b = e.target.closest("button"); if (!b) return;
      if (b.id === "cofCCW") turn(COF.pos - 1); if (b.id === "cofCW") turn(COF.pos + 1);
      if (b.id === "cofMin") { COF.minor = !COF.minor; cofDraw(root, H, tools, false); }
      if (b.id === "cofSpell") { COF.flat = !COF.flat; cofDraw(root, H, tools, false); }
      if (b.id === "cofPlay") { const kk = H.key(COF.minor ? cofLabel(COF.pos, true) : cofMajor(), COF.minor ? "minor" : "major"), ns = scale(H, kk.name, COF.minor ? "natural" : "major").notes, gap = .32; tools.play({ chords: ns.map(n => [H.midi(n)]), gap });
        // light up each note's key on the circle as it sounds (pitch class pc sits at position pc × 7 mod 12)
        cofHot(-1); ns.forEach((n, i) => COF.tm.push(setTimeout(() => cofHot(rel(H.midi(n) * 7)), 60 + i * gap * 1000))); COF.tm.push(setTimeout(() => cofHot(-1), 60 + ns.length * gap * 1000 + 150)); }
    });
    root.querySelector("#cofBox").addEventListener("keydown", e => { const kb = e.target.closest("[data-cof]"); if (kb && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); turn(+kb.dataset.cof); setTimeout(() => { const f = root.querySelector(`[data-cof="${kb.dataset.cof}"]`); if (f) f.focus(); }, 500); } });
    COF.ang = COF.pos; cofDraw(root, H, tools, false);
  }
  const cofHTML = () => `<div class="toy" id="cofBox"><div id="cofSvg"></div>
    <div class="toy-row" style="justify-content:center"><button class="play" id="cofCCW">◀ Down a 5th (toward flats)</button><button class="play" id="cofCW">Up a 5th (toward sharps) ▶</button></div>
    <div class="toy-row" style="justify-content:center"><button class="play" id="cofMin" aria-pressed="false">Minor key at the top</button><button class="play" id="cofSpell" style="display:none"></button><button class="play" id="cofPlay">▶ Play the scale</button></div>
    <p class="lnote" id="cofInfo" aria-live="polite" style="margin:0"></p><div class="staff" id="cofStaff"></div></div>`;

  // natural minor and its relative major: one stretch of the shared notes, coloring the scale being shown
  const NM = { show: "minor" };
  function nmNotes(H, k) { const nat = scale(H, k.name, "natural").notes; return nat.concat([nat[1], nat[2]].map(n => H.N(n.l, n.a, n.o + 1))); }
  function nmDraw(root, H, k, tools) {
    const ns = nmNotes(H, k), relM = H.key(H.nm(k.scale[2]), "major"), on = i => NM.show === "minor" ? i <= 7 : i >= 2;
    const sp = { type: "score", clefs: ["treble"], time: null, vf: k.vf, sig: k.sig, bpm: 150, final: false, minBar: 70, bars: [{ t: [ns.map((n, i) => ({ k: [H.nmO(n)], d: "w", color: on(i) ? RED : GRAY, ly: on(i) ? String(NM.show === "minor" ? i + 1 : i - 1) : "" }))] }] };
    tools.drawStaff(root.querySelector("#nmStaff"), sp);
    root.querySelectorAll("[data-nm]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.nm === NM.show)));
    const sc = ns.filter((n, i) => on(i));
    root.querySelector("#nmInfo").innerHTML = NM.show === "minor"
      ? `<b>${k.label} (natural)</b>: ${sc.map(H.nm).join(" ")}. Steps: ${steps(H, sc).join(" ")}. It starts on the 6th degree of ${relM.label}.`
      : `<b>${relM.label}</b>: ${sc.map(H.nm).join(" ")}. Steps: ${steps(H, sc).join(" ")}. The same notes as ${k.label}, starting two letters higher.`;
    return sc;
  }
  function nmWire(root, H, k, tools) {
    let sc = nmDraw(root, H, k, tools);
    root.querySelector("#nmBox").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.nm) { NM.show = b.dataset.nm; sc = nmDraw(root, H, k, tools); tools.play({ chords: sc.map(n => [H.midi(n)]), gap: .3 }); }
      if (b.id === "nmPlay") tools.play({ chords: sc.map(n => [H.midi(n)]), gap: .3 }); });
  }

  // raise and restore 6̂ and 7̂: natural, harmonic, melodic minor, and Dorian
  const HM = { r6: false, r7: false };
  const hmName = () => HM.r6 && HM.r7 ? "melodic minor (ascending)" : HM.r7 ? "harmonic minor" : HM.r6 ? "Dorian mode" : "natural minor";
  function hmDraw(root, H, k, tools) {
    const s = scale(H, k.name, "natural").notes.slice(); if (HM.r6) s[5] = H.up(s[5], 0, 1); if (HM.r7) s[6] = H.up(s[6], 0, 1);
    const st = steps(H, s);
    const sp = { type: "score", clefs: ["treble"], time: null, vf: k.vf, sig: k.sig, bpm: 150, final: false, minBar: 70, bars: [{ t: [s.map((n, i) => ({ k: [H.nmO(n)], d: "w", color: (i === 5 && HM.r6) || (i === 6 && HM.r7) ? RED : undefined, ly: String(i + 1) }))] }] };
    tools.drawStaff(root.querySelector("#hmStaff"), sp);
    root.querySelector("#hm6").setAttribute("aria-pressed", String(HM.r6)); root.querySelector("#hm7").setAttribute("aria-pressed", String(HM.r7));
    root.querySelector("#hm6").textContent = HM.r6 ? `Restore the 6th (${H.nm(s[5])} → ${H.nm(H.up(s[5], 0, -1))})` : `Raise the 6th (${H.nm(s[5])} → ${H.nm(H.up(s[5], 0, 1))})`;
    root.querySelector("#hm7").textContent = HM.r7 ? `Restore the 7th (${H.nm(s[6])} → ${H.nm(H.up(s[6], 0, -1))})` : `Raise the 7th (${H.nm(s[6])} → ${H.nm(H.up(s[6], 0, 1))})`;
    const note = HM.r6 && HM.r7 ? "Both raised: a leading tone and no augmented 2nd. Coming down, melodic minor usually restores both."
      : HM.r7 ? "Raised 7th only: a leading tone (a half step below the tonic), with an augmented 2nd (W+H) between the 6th and 7th."
      : HM.r6 ? "Raised 6th with the natural (lower) 7th: not one of the three minor scales but a <b>mode</b>, Dorian. No leading tone; a bright 6th in a minor scale."
      : "Nothing raised: the notes of the key signature. No leading tone.";
    root.querySelector("#hmInfo").innerHTML = `<span class="hmtag">${hmName()}</span> ${k.name} ${hmName().replace(/ \(ascending\)/, "")}: ${s.map(H.nm).join(" ")}. Steps: ${st.join(" ")}.<br>${note}`;
    return s;
  }
  function hmWire(root, H, k, tools) {
    let s = hmDraw(root, H, k, tools);
    root.querySelector("#hmBox").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.id === "hm6") HM.r6 = !HM.r6; if (b.id === "hm7") HM.r7 = !HM.r7;
      if (b.id === "hm6" || b.id === "hm7") s = hmDraw(root, H, k, tools);
      if (b.id === "hmPlay" || b.id === "hm6" || b.id === "hm7") tools.play({ chords: s.map(n => [H.midi(n)]), gap: .3 }); });
  }

  // ---------- "Spell the scale" widget: add accidentals to the notes on the staff; intervals update as you go ----------
  const BASE = [0, 2, 4, 5, 7, 9, 11, 12], PERFD = new Set([0, 3, 4, 7]);
  const ivName = (d, semis) => { const x = semis - BASE[d]; if (PERFD.has(d)) return ({ "-2": "dd", "-1": "d", 0: "P", 1: "A", 2: "AA" }[x] || "?") + (d + 1);
    return ({ "-3": "dd", "-2": "d", "-1": "m", 0: "M", 1: "A", 2: "AA" }[x] || "?") + (d + 1); };
  const stepSym = n => n === 1 ? "H" : n === 2 ? "W" : n === 3 ? "+" : n <= 0 ? "o" : "++";
  const stepSay = n => n === 1 ? "half step" : n === 2 ? "whole step" : n === 3 ? "augmented 2nd" : n <= 0 ? "diminished 2nd" : "too wide";
  const ACCN = { "-2": "𝄫", "-1": "♭", 0: "", 1: "♯", 2: "𝄪" };
  function ssNotes(H, c, q) { const t = c.ssT; return [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const L = t.l + i, l = L % 7, o = t.o + Math.floor(L / 7); return H.N(l, i === 0 || i === 7 ? t.a : q.ssA[i], o); }); }
  const ssStep = n => n.o * 7 + n.l - (4 * 7 + 2);   // treble staff step (E4 = bottom line = 0)
  function ssSVG(H, c, q) {
    const ns = ssNotes(H, c, q), W = 64 + 8 * 56 + 20;
    let svg = H.miniStaff({ clef: "treble", notes: ns.map(n => ({ s: ssStep(n), acc: n.a || null })), startX: 64, dx: 56, w: W, role: "img",
      label: `Your scale: ${ns.map(n => H.speak(H.nm(n))).join(", ")}` });
    const xs = ns.map((n, i) => 64 + i * 56 + 28), semi = ns.map(n => H.midi(n) - H.midi(ns[0]));
    let add = "";
    const ny = n => 80 - ssStep(n) * 5, top = ns.map(n => Math.min(40, ny(n) - 6) - 9);   // each label sits just above its note (or the staff, if the note is on it)
    ns.forEach((n, i) => { add += `<text x="${xs[i]}" y="${top[i]}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${i ? ivName(i, semi[i]) : "tonic"}</text>`; });
    const stepY = Math.max(80, ...ns.map(n => ny(n) + 6)) + 20;   // one even row just below the staff (or the lowest note)
    for (let i = 1; i < 8; i++) { const d = H.midi(ns[i]) - H.midi(ns[i - 1]), bad = !(d === 1 || d === 2 || (d === 3 && c.ssType === "harmonic" && i === 7));
      add += `<text x="${(xs[i] + xs[i - 1]) / 2}" y="${stepY}" text-anchor="middle" font-size="17" font-weight="700" fill="${bad ? "#C2381F" : "currentColor"}">${stepSym(d)}</text>`; }
    const vTop = Math.min(-14, Math.min(...top) - 18);   // only as much room above as the labels need
    return svg.replace(/viewBox="0 -14 (\S+) (\S+)"/, (m, w, h) => `viewBox="0 ${vTop} ${w} ${+h - 14 - vTop}"`).replace("</svg>", add + "</svg>");
  }
  function ssCtl(H, c, q) {
    const ns = ssNotes(H, c, q);
    return ns.map((n, i) => { const fixed = i === 0 || i === 7, nm = H.nm(n);
      return `<div class="sscol${fixed ? " fixed" : ""}" role="group" aria-label="Degree ${i + 1}: ${H.speak(nm)}"><span class="ssdeg">${i + 1}</span><b class="ssname">${nm}</b>${fixed ? `<span class="small">${i ? "octave" : "tonic"}</span>` : q.done ? "" :
        `<span class="ssbtns"><button class="btn ssb" data-ssi="${i}" data-ssd="-1" aria-label="Lower degree ${i + 1}, now ${H.speak(nm)}" ${n.a <= -2 ? "disabled" : ""}>♭</button><button class="btn ssb" data-ssi="${i}" data-ssd="1" aria-label="Raise degree ${i + 1}, now ${H.speak(nm)}" ${n.a >= 2 ? "disabled" : ""}>♯</button></span>`}</div>`; }).join("");
  }
  const ssSteps = (H, ns) => ns.slice(1).map((n, i) => stepSay(H.midi(n) - H.midi(ns[i]))).join(", ");
  const widgets = { sigpick: {   // a key signature's count (0–7) and kind (sharps or flats); 0 needs no kind
      html(c, q) { const dis = q.done ? " disabled" : "", P = on => `aria-pressed="${on}"`;
        return `<div class="pick"><div class="pick-row" role="group" aria-label="How many">${[0, 1, 2, 3, 4, 5, 6, 7].map(n => `<button type="button" class="pk" data-sn="${n}" ${P(q.selN === n)}${dis}>${n}</button>`).join("")}</div>
          <div class="pick-row" role="group" aria-label="Sharps or flats">${[["sh", "sharps ♯"], ["fl", "flats ♭"]].map(([k, t]) => `<button type="button" class="pk" data-sk="${k}" ${P(q.selK === k)}${dis || (q.selN === 0 ? " disabled" : "")}>${t}</button>`).join("")}</div></div>`; },
      wire(root, c, q) { const box = root.querySelector(".pick"), btn = root.querySelector("[data-wcheck]");
        const sync = () => { box.querySelectorAll("[data-sn]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.sn === q.selN)));
          box.querySelectorAll("[data-sk]").forEach(b => { b.setAttribute("aria-pressed", String(q.selN !== 0 && b.dataset.sk === q.selK)); b.disabled = q.selN === 0 || !!q.done; });
          btn.disabled = q.selN == null || (q.selN > 0 && !q.selK); };
        box.onclick = e => { const a = e.target.closest("[data-sn]"), b = e.target.closest("[data-sk]"); if (a) q.selN = +a.dataset.sn; if (b && !b.disabled) q.selK = b.dataset.sk; sync(); };
        sync(); },
      value(root) { const n = root.querySelector("[data-sn][aria-pressed=true]"), k = root.querySelector("[data-sk][aria-pressed=true]"); if (!n) return null; const m = +n.dataset.sn;
        return m === 0 ? "no sharps or flats" : k ? `${m} ${k.dataset.sk === "sh" ? "sharp" : "flat"}${m > 1 ? "s" : ""}` : null; },
    }, scalespell: {
    html(c, q, H) {
      if (!q.ssA) q.ssA = [0, 0, 0, 0, 0, 0, 0, 0];
      return `<div class="ssbox"><div class="ssstaff" id="ssStaff">${ssSVG(H, c, q)}</div><div class="ssctl" id="ssCtl" role="group" aria-label="Accidentals for each scale degree">${ssCtl(H, c, q)}</div>
        <p class="small" id="ssLive" aria-live="polite" style="text-align:center;margin:4px 0 0">Above each note: its interval above the tonic. Below: the step to the next note (W whole, H half, + augmented 2nd, o diminished 2nd).</p>
        ${q.done ? "" : `<div class="choice-row" style="justify-content:center"><button class="btn" id="ssPlay">▶ Play my scale</button></div>`}</div>`;
    },
    wire(root, c, q, H) {
      const btn = root.querySelector("[data-wcheck]"); root._ss = { c, q }; btn.disabled = false;
      const upd = focusSel => { root.querySelector("#ssStaff").innerHTML = ssSVG(H, c, q); root.querySelector("#ssCtl").innerHTML = ssCtl(H, c, q);
        const ns = ssNotes(H, c, q); root.querySelector("#ssLive").textContent = `Now: ${ns.map(n => H.nm(n)).join(" ")}. Steps: ${ssSteps(H, ns)}.`;
        if (focusSel) { const f = root.querySelector(focusSel); if (f && !f.disabled) f.focus(); else { const g = root.querySelector(`[data-ssi="${focusSel.match(/data-ssi="(\d)"/)[1]}"]:not([disabled])`); if (g) g.focus(); } } };
      root.querySelector("#ssCtl").addEventListener("click", e => { const b = e.target.closest("[data-ssi]"); if (!b) return; const i = +b.dataset.ssi, d = +b.dataset.ssd;
        q.ssA[i] = Math.max(-2, Math.min(2, q.ssA[i] + d)); upd(`[data-ssi="${i}"][data-ssd="${d}"]`);
        const ns = ssNotes(H, c, q); H.play({ chords: [[H.midi(ns[i - 1])], [H.midi(ns[i])]], gap: .3, dur: .9 }); });
      root.querySelector("#ssPlay").onclick = () => H.play({ chords: ssNotes(H, c, q).map(n => [H.midi(n)]), gap: .3, dur: .9 });
    },
    value(root) { const x = root._ss; return x ? ssNotes(window.__harm.H, x.c, x.q).map(n => window.__harm.H.nm(n)).join(" ") : null; },
  } };

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { defMode: "major", steps: [
    { title: "Major and minor scales", kick: "What a scale is", render: (H, k, U) => {
      const M = scale(H, "C", "major").notes, m = scale(H, "C", "natural").notes, pl = ns => ({ play: { chords: ns.map(n => [H.midi(n)]), gap: .4 } });
      return `<p>A <b>scale</b> is a set of notes arranged in order of pitch, from a starting note, the <b>tonic</b>, up to the same letter an octave higher. The tonic is home base: the note that sounds most at rest, and the one the scale (and usually the melody) is named after.</p>
      <p><b>Major</b> and <b>minor</b> scales are the two scales most of the music around us is built from. Each uses <b>seven different letter names</b> in a row (the eighth note repeats the tonic), and the two differ in where their small steps fall. The biggest difference is the <b>third note</b>: it's higher in major and lower in minor, which gives major its brighter sound and minor its darker one.</p>`
        + U.fig(staffOf(H, M, { ly: M.map(H.nm) }), "C major: C D E F G A B C.", pl(M))
        + U.fig(staffOf(H, m, { ly: m.map(H.nm) }), "C minor (natural minor): C D E♭ F G A♭ B♭ C. Same tonic, but the 3rd, 6th and 7th notes are lower.", pl(m))
        + `<p>What makes a scale major or minor is its pattern of <b>half steps</b> and <b>whole steps</b>, the distances between neighboring notes. The next step shows what those are.</p>
      <h3>Scales in real songs</h3>
      <figure class="lfig"><video controls preload="metadata" playsinline src="assets/video/Scales.mp4?v=2" style="width:100%;height:auto;border-radius:8px;background:#000"><track kind="captions" srclang="en" label="English" src="assets/video/scales.vtt" default></video>
      <figcaption>Scales hide inside songs, but rarely as a tidy climb from do to do: a descending scale opens “Joy to the World,” Katy Perry's “Firework” runs from mi up past the octave to sol, and the jagged melody of Justin Bieber's “Stay” uses five notes of the D♭ major scale, with the chords filling in the rest.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>`;
    } },
    { title: "Half steps and whole steps", kick: "The two step sizes", render: (H, k, U) => `${BIG("stairs", `A <b>half step</b> (semitone) is the distance from one key on the piano to the very next one, black or white.`)}<p>A <b>whole step</b> (tone) is two half steps. Between the white keys, E–F and B–C are half steps; all the other neighbors are whole steps.</p>`
      + U.fig(staffOf(H, ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"].map(H.parse), { ly: ["C", "D", "E", "F", "G", "A", "B", "C"] }), "The white notes from C to C: W W H W W W H (half steps E–F and B–C).", { play: { chords: [60, 62, 64, 65, 67, 69, 71, 72].map(m => [m]), gap: .4 } }) },
    { title: "The major scale", kick: "W W H W W W H", keyed: "major", render: (H, k, U) => {
      const { notes } = scale(H, k.name, "major");
      return `<p>Every major scale has the same pattern: <b>W W H W W W H</b>, so the half steps fall between 3̂–4̂ and 7̂–8̂. Start on any note and follow the pattern, using each letter exactly once; that tells you which notes need sharps or flats.</p>`
        + U.fig(tetra(staffOf(H, notes, { ly: ["1", "2", "3", "4", "5", "6", "7", "8"] })), `${k.label}: ${spell(H, notes)}. Brackets mark the two tetrachords; wedges mark the half steps, 3̂–4̂ and 7̂–8̂.`, { play: { chords: notes.map(n => [H.midi(n)]), gap: .4 } })
        + `<p>A major scale is two identical <b>tetrachords</b> (four-note groups, W W H) joined by a whole step: the lower tetrachord is 1̂–4̂, the upper is 5̂–8̂, and the whole step between them is 4̂–5̂. Each tetrachord ends with a half step.</p>`
        + H.check(`In ${k.label}, which notes are a half step apart?`, `${H.nm(notes[2])}–${H.nm(notes[3])} and ${H.nm(notes[6])}–${H.nm(notes[7])}`, [`${H.nm(notes[1])}–${H.nm(notes[2])} and ${H.nm(notes[5])}–${H.nm(notes[6])}`, `${H.nm(notes[3])}–${H.nm(notes[4])} and ${H.nm(notes[6])}–${H.nm(notes[7])}`], "3̂–4̂ and 7̂–8̂.");
    } },
    { title: "Why key signatures?", kick: "Write it once", render: (H, k, U) => {
      k = H.key("E", "major");
      const { notes } = scale(H, k.name, "major");
      return `<p>A <b>key signature</b> is the group of sharps or flats written just after the clef at the start of every staff. Each sign sits on a particular line or space (in treble clef the first sharp, F♯, is on the top line, F5), and it applies to <b>that letter in every octave</b>: an F♯ in the key signature makes every F a sharp, high or low, for the whole piece, unless an accidental in a bar or a new key signature says otherwise.</p>
        <ul><li>A key signature is <b>all sharps or all flats</b>, never a mix, always in the same order and the same zig-zag positions.</li><li>Each one belongs to <b>two keys</b>: a major key and its relative minor (the same notes, a different tonic). Nothing after the clef means C major or A minor.</li><li>It is written on <b>every line</b> of music, not just the first, but (unlike a time signature) never in the middle of a line unless the key changes.</li></ul>
        <h3>Why use one?</h3><p>A key's sharps or flats show up again and again. Rather than writing them on every note, we write them once, at the start of every line. The key signature:</p>
        <ul><li><b>saves clutter</b>: accidentals in the music are then only for notes <i>outside</i> the key;</li><li><b>shows the key at a glance</b> (one of two keys: a major key or its relative minor);</li><li>applies to <b>every octave</b> and lasts until the key signature changes (an accidental lasts only to the bar line).</li></ul>
        ${U.fig(staffOf(H, notes), `${k.label} written with accidentals`, { play: false })}${U.fig(staffOf(H, notes, { vf: k.vf, sig: k.sig }), `${k.label} written with its key signature: the same notes, less clutter`, { play: false })}`;
    } },
    { title: "Reading key signatures", kick: "Order and tricks", render: (H, k, U) => {
      const sig = n => U.fig(sigStaff(H.key(n, "major")), `${n} major / ${MIN[MAJ.indexOf(n)]} minor`, { small: true, play: false });
      return `<p>Sharps and flats are always written in the same order, in the same positions:</p>
        <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("flag")}</span><div><b>Sharps: F C G D A E B</b><p>(“Father Charles Goes Down And Ends Battle”).</p></div></li><li><span class="pp-cic">${icon("flag")}</span><div><b>Flats: B E A D G C F</b><p>(the same, backwards: “Battle Ends And Down Goes Charles' Father”).</p></div></li></ul>
        <p><b>Finding the major key:</b> with sharps, the last sharp is the leading tone, so go up a half step (F♯ C♯ G♯ → A major). With flats, the next-to-last flat is the tonic (B♭ E♭ A♭ → E♭ major); one flat is F major. No sharps or flats: C major.</p>
        <div class="lfigs">${sig("A")}${sig("E♭")}${sig("B")}${sig("D♭")}</div>`
        + H.check("Which major key has four sharps?", "E major", ["A major", "B major", "D major"], "F♯ C♯ G♯ D♯: D♯ up a half step is E.");
    } },
    { title: "The circle of fifths", kick: "One more sharp or flat", render: (H) => `${BIG("spark", `Going <b>up a perfect 5th</b> (clockwise) adds a sharp: C, G, D, A, E, B, F♯, C♯.`)}<p>Going <b>down a 5th</b> (counterclockwise) adds a flat: C, F, B♭, E♭, A♭, D♭, G♭, C♭. Around the bottom, the two sides meet at three <b>enharmonic</b> pairs that sound the same: B = C♭, F♯ = G♭, C♯ = D♭. Each major key's relative minor sits just inside it.</p>
      <p>The circle also shows <b>which seven notes</b> make up a key: they're the key's own note plus its neighbors, one step counterclockwise and five steps clockwise (for C major: F C G D A E B). Rotate the circle (or tap any key) to bring a key to the top; the shaded window always holds its seven notes.</p>${cofHTML()}`,
      after: (root, H, k, tools) => cofWire(root, H, k, tools) },
    { title: "Natural minor", kick: "Relative minor", keyed: "minor", render: (H, k, U) => {
      const { notes } = scale(H, k.name, "natural"), rel = H.key(H.nm(k.scale[2]), "major");
      return `<p>The <b>natural minor</b> scale's pattern is <b>W H W W H W W</b>: half steps between 2̂–3̂ and 5̂–6̂. It uses the same notes as its <b>relative major</b>, starting on that key's 6th degree, so the two share a key signature. ${k.label}'s relative major is ${rel.label}.</p>`
        + U.fig(staffOf(H, notes, { vf: k.vf, sig: k.sig }), `${k.label} (natural), with the key signature of ${rel.label}.`, { play: { chords: notes.map(n => [H.midi(n)]), gap: .4 } })
        + `<h3>Try it: relative minor and major</h3><div class="toy" id="nmBox"><div class="toy-row" role="group" aria-label="Scale to show"><button class="play" data-nm="minor" aria-pressed="true">${k.label}</button><button class="play" data-nm="major" aria-pressed="false">${rel.label}</button><button class="play" id="nmPlay">▶ Play</button></div>
          <div class="staff" id="nmStaff"></div><p class="lnote" id="nmInfo" aria-live="polite" style="margin:0"></p></div>
          <p>The notes in color are the scale being shown, numbered from its tonic; the gray notes belong to the same key signature but lie outside that one-octave scale.</p>`
        + `<p><b>Parallel</b> keys share a tonic instead (C major and C minor): the parallel minor has three more flats (or three fewer sharps).</p>`;
    }, after: (root, H, k, tools) => nmWire(root, H, k, tools) },
    { title: "Harmonic and melodic minor", kick: "Why raise 6 and 7?", keyed: "minor", render: (H, k, U) => {
      const h = scale(H, k.name, "harmonic").notes, m = scale(H, k.name, "melodic").notes, nat = scale(H, k.name, "natural").notes;
      const desc = nat.slice().reverse();
      return `<p>Natural minor has no leading tone: its 7th degree is a whole step below the tonic, so the V chord is minor and the pull to the tonic is weak.</p>
        <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Harmonic minor</b><p>Raises 7̂ to make a <b>leading tone</b>, so V is major and resolves strongly to i. The cost: an <b>augmented 2nd</b> (W+H) between 6̂ and 7̂, awkward in a melody.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Melodic minor</b><p>Raises 6̂ <i>and</i> 7̂ going up, keeping the leading tone but smoothing out the augmented 2nd; coming down, it usually returns to natural minor.</p></div></li></ul>
        <h3>Try it: raise and restore 6̂ and 7̂</h3><div class="toy" id="hmBox"><div class="toy-row"><button class="play" id="hm6" aria-pressed="false"></button><button class="play" id="hm7" aria-pressed="false"></button><button class="play" id="hmPlay">▶ Play</button></div>
          <div class="staff" id="hmStaff"></div><p class="lnote" id="hmInfo" aria-live="polite" style="margin:0"></p></div>
        <p><b>Raise only 6̂</b> and you get something else: the <b>Dorian mode</b>. It is minor (its 3rd is minor) but with a bright, major 6th, and like natural minor it has no leading tone. Dorian uses the notes of the major scale a whole step below its tonic (${k.name} Dorian has the notes of ${H.nm(H.up(k.scale[0], -1, -2))} major), and it is common in folk tunes, rock and jazz. See the <a href="modes-the-simple-truth.html">Modes</a> lesson for the rest of the family.</p>
        ${U.fig(staffOf(H, m.concat(desc.slice(1)), { vf: k.vf, sig: k.sig, split: 8 }), `${k.label}, melodic: up with raised 6̂ and 7̂, down as natural minor`, { play: { chords: m.concat(desc.slice(1)).map(n => [H.midi(n)]), gap: .35 } })}
        <p>The key signature shows the <b>natural</b> minor. The raised 6th and 7th are written as accidentals in the music, which is why minor-key music so often has the same accidental (the leading tone) throughout.</p>`
        + H.check(`In ${k.label}, what is the leading tone?`, H.nm(h[6]), [H.nm(nat[6]), H.nm(nat[5]), H.nm(m[5])], "The raised 7th degree.");
    }, after: (root, H, k, tools) => hmWire(root, H, k, tools) },
    { title: "Intervals above the tonic", kick: "What stays and what changes", keyed: "both", render: (H, k, U) => {
      const BASE = [0, 2, 4, 5, 7, 9, 11], PERF = new Set([0, 3, 4]);
      const iv = (lo, hi) => { const [st, se] = H.ivl(lo, hi), d = se - (BASE[st % 7] + 12 * Math.floor(st / 7)); return (PERF.has(st % 7) ? { "-1": "d", 0: "P", 1: "A" } : { "-2": "d", "-1": "m", 0: "M", 1: "A" })[d] + (st + 1); };
      const types = k.mode === "major" ? [["major", "Major"]] : [["natural", "Natural minor"], ["harmonic", "Harmonic minor"], ["melodic", "Melodic minor, ascending"]];
      const figs = types.map(([t, lab]) => { const ns = scale(H, k.name, t).notes;
        return U.fig(staffOf(H, ns, { vf: k.vf, sig: k.sig, ly: ns.map((n, i) => i ? iv(ns[0], n) : "1") }), `${k.name} ${lab.toLowerCase()}: intervals above ${k.name}.`, { play: { chords: ns.map(n => [H.midi(n)]), gap: .35 } }); }).join("");
      return `<p>Measure every note of a scale from the tonic. A major 2nd, a perfect 4th and a perfect 5th turn up every time, in every major scale and every form of minor. The other three intervals are where the scales part ways.</p>
        ${figs}
        <div class="ltable-wrap" tabindex="0" role="region" aria-label="Intervals above the tonic"><table class="ltable"><caption>3rd, 6th and 7th above the tonic</caption><thead><tr><th scope="col">Scale</th><th scope="col">3rd</th><th scope="col">6th</th><th scope="col">7th</th></tr></thead><tbody>
          <tr><td>Major</td><td>M3</td><td>M6</td><td>M7</td></tr><tr><td>Natural minor</td><td>m3</td><td>m6</td><td>m7</td></tr><tr><td>Harmonic minor</td><td>m3</td><td>m6</td><td>M7</td></tr><tr><td>Melodic minor, ascending</td><td>m3</td><td>M6</td><td>M7</td></tr></tbody></table></div>
        <p>Major has all major intervals. Natural minor has all minor ones. The two altered forms of minor raise the 7th, and melodic minor the 6th as well, but the 3rd stays minor in all three. That one interval is what makes a scale minor.</p>
        <p>Switch between ${k.mode === "major" ? "a major and a minor key" : "a minor and a major key"} with the key buttons to compare. For more on naming intervals, see <a href="more-about-intervals-lesson.html">More About Intervals</a>.</p>`
        + H.check("Which interval above the tonic is the same in major and in every form of minor?", "the perfect 5th", ["the 3rd", "the 6th", "the 7th"], "The 2nd, 4th and 5th never change; the 3rd, 6th and 7th do.")
        + H.check("Which interval above the tonic do all three forms of minor share?", "a minor 3rd", ["a minor 7th", "a major 6th", "a minor 6th"], "The minor 3rd is what makes them minor.");
    } },
    { title: "Solfège in major", kick: "Do re mi", keyed: "major", render: (H, k, U) => {
      const { notes } = scale(H, k.name, "major"), down = notes.slice().reverse();
      const up = SOLMAJ, CH = [["di", 0, 1], ["ri", 1, 1], ["fi", 3, 1], ["si", 4, 1], ["li", 5, 1]], CL = [["ra", 1, -1], ["me", 2, -1], ["se", 4, -1], ["le", 5, -1], ["te", 6, -1]];
      const alt = (i, a) => H.up(notes[i], 0, a);
      return `<p><b>Solfège</b> gives every scale degree a singable syllable. In major the syllables are <b>do re mi fa sol la ti do</b> for 1̂ 2̂ 3̂ 4̂ 5̂ 6̂ 7̂ 8̂. (Some traditions say <i>so</i> for sol and <i>si</i> for ti.) Every syllable ends in a vowel, so it can be sustained.</p>`
        + U.fig(staffOf(H, notes, { vf: k.vf, sig: k.sig, ly: up }), `${k.label} in solfège.`, { play: false })
        + `<p class="lbtns">${singBtn(H, up, notes, "Sing it up")} ${singBtn(H, up.slice().reverse(), down, "Sing it down")}</p>
        <p><b>Chromatic syllables</b> change the vowel: raised notes change their vowel to <b>i</b> (do → di, re → ri, fa → fi, sol → si, la → li); lowered notes change it to <b>e</b> (ti → te, la → le, sol → se, mi → me), except re, which becomes <b>ra</b>.</p>`
        + solTable([["Raised", ...CH.map(([s0]) => `<b>${s0}</b>`)], ["", ...CH.map(([, i, a]) => H.nm(alt(i, a)))], ["Lowered", ...CL.map(([s0]) => `<b>${s0}</b>`)], ["", ...CL.map(([, i, a]) => H.nm(alt(i, a)))]])
        + `<p class="lbtns">${singBtn(H, ["do", "di", "re", "ri", "mi", "fa", "fi", "sol", "si", "la", "li", "ti", "do"], [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 7].map((i, j) => [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0][j] ? alt(i, 1) : notes[i]), "Sing the chromatic scale up")} ${singBtn(H, ["do", "ti", "te", "la", "le", "sol", "se", "fa", "mi", "me", "re", "ra", "do"], [7, 6, 6, 5, 5, 4, 4, 3, 2, 2, 1, 1, 0].map((i, j) => [0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0][j] ? alt(i, -1) : notes[i]), "Sing it down")}</p>`
        + H.check("In major, which syllable is the leading tone?", "ti", ["te", "la", "do"], "7̂ in major is ti; lowered, it becomes te.");
    } },
    { title: "Solfège in minor", kick: "Do-based or la-based?", keyed: "minor", render: (H, k, U) => {
      const nat = scale(H, k.name, "natural").notes, har = scale(H, k.name, "harmonic").notes;
      const DOM = ["do", "re", "me", "fa", "sol", "le", "te", "do"], DOMh = ["do", "re", "me", "fa", "sol", "le", "ti", "do"];
      const LAM = ["la", "ti", "do", "re", "mi", "fa", "sol", "la"], LAMh = ["la", "ti", "do", "re", "mi", "fa", "si", "la"];
      return `<p>There are two common ways to sing a minor key with movable do. Both are widely taught; choose the one your class uses.</p>
        ${solTable([["Degree", "1̂", "2̂", "3̂", "4̂", "5̂", "6̂", "7̂", "raised 7̂"], ["Do-based minor", "do", "re", "<b>me</b>", "fa", "sol", "<b>le</b>", "<b>te</b>", "ti"], ["La-based minor", "<b>la</b>", "ti", "do", "re", "mi", "fa", "sol", "<b>si</b>"]])}
        <details class="ldet"><summary>Do-based minor</summary>
        <p>The tonic is always <b>do</b>, in major and minor. Minor's lowered 3rd, 6th and 7th get the lowered syllables <b>me, le, te</b>; the raised 7th of harmonic minor is <b>ti</b>, as in major.</p>
        <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Strength</b><p>The syllables always tell you the scale degree and the tonic, and parallel major and minor (C major and C minor) share their tonic syllable.</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Trade-off</b><p>Minor needs three altered syllables.</p></div></li></ul>
        <p class="lbtns">${singBtn(H, DOM, nat, "Sing natural minor")} ${singBtn(H, DOMh, har, "Sing harmonic minor")}</p></details>
        <details class="ldet"><summary>La-based minor</summary>
        <p>Minor is sung with the syllables of its <b>relative major</b>, so the tonic is <b>la</b>. Natural minor needs no altered syllables; the raised 7th becomes <b>si</b> (and a raised 6th, <b>fi</b>).</p>
        <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("tag")}</span><div><b>Strength</b><p>Relative major and minor (which share a key signature) share their syllables, and natural minor uses only the seven basic syllables.</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Trade-off</b><p>The tonic syllable changes between major and minor, so do no longer always means “tonic.”</p></div></li></ul>
        <p class="lbtns">${singBtn(H, LAM, nat, "Sing natural minor")} ${singBtn(H, LAMh, har, "Sing harmonic minor")}</p></details>`
        + U.fig(staffOf(H, har, { vf: k.vf, sig: k.sig, ly: DOMh }), `${k.label} (harmonic), do-based syllables.`, { play: false })
        + H.check("In la-based minor, what is the syllable of the raised 7th (the leading tone)?", "si", ["ti", "te", "sol"], "Raised sol: si.");
    } },
    { title: "Movable do and fixed do", kick: "Which do?", keyed: "major", render: (H, k, U) => {
      const { notes } = scale(H, k.name, "major"), fx = notes.map(n => FIXED[n.l]);
      return `<p>Solfège systems also differ in what <b>do</b> means.</p>
        <details class="ldet" open><summary>Movable do</summary>
        <p><b>Do</b> is the tonic of whatever key you're in, so the syllables name <b>scale degrees</b>. In any major key the scale is do re mi fa sol la ti do, and sol–do always sounds like 5̂–1̂. This trains hearing <b>relationships</b> in a key (relative pitch) and transfers to every key. Widely used in the US, the UK and many other countries, in schools and in the Kodály approach.</p>
        <p class="lbtns">${singBtn(H, SOLMAJ, notes, `${k.label} in movable do`)}</p></details>
        <details class="ldet"><summary>Fixed do</summary>
        <p><b>Do</b> is always C, re is always D, and so on, whatever the key: the syllables work as <b>note names</b>. In most fixed-do systems the accidental isn't sung (C, C♯ and C♭ are all do), and B is usually called <i>si</i>; this site uses <i>ti</i> for B. Fixed do is the standard way of naming notes in France, Italy, Spain, Latin America and many other countries, and it's taught in some conservatories everywhere. It trains <b>reading</b> and pitch names rather than scale-degree function.</p>
        <p class="lbtns">${singBtn(H, fx, notes, `${k.label} in fixed do`)}</p></details>`
        + solTable([["Note", ...notes.map(n => H.nm(n))], ["Movable do", ...SOLMAJ], ["Fixed do", ...fx]])
        + H.check(`In fixed do, what is the syllable for the note D, whatever the key?`, "re", ["do", "la", "it depends on the key"], "Fixed do: C = do, D = re, E = mi…");
    } },
    { title: "Quick check", kick: "Before the drills", render: (H) => [FACTS[0], FACTS[2], FACTS[5], FACTS[9]].map(([q, a, w, y]) => H.check(q, a, w, y)).join("") },
  ] };

  // condensed: related steps are combined, each later part under its own subheading
  lesson.steps = [["Major and minor scales", "Built from half steps and whole steps", [0, 1]], ["The major scale", "", [2]], ["Key signatures and the circle of fifths", "Why, how to read them, and the circle", [3, 4, 5]], ["Natural, harmonic and melodic minor", "Relative minor, and why raise 6 and 7", [6, 7]], ["Intervals above the tonic", "", [8]], ["Solfège in major", "Do re mi, movable and fixed do", [9, 11]], ["Solfège in minor", "", [10]], ["Quick check", "", [12]]]
    .map(([title, kick, ix]) => { const st = ix.map(i => lesson.steps[i]), base = Object.assign({}, st[0], { title, kick: kick || st[0].kick }); if (st.length === 1) return base;
      return Object.assign(base, { render: (...a) => st.map((x, j) => (j ? `<h3 class="nv-part">${x.title}</h3>` : "") + x.render(...a)).join(""), after: (...a) => st.forEach(x => x.after && x.after(...a)) }); });

  return {
    key: "silverapps-scales-v1", lesson, make, reference,
    widgets, modes: [{ id: "spell", kicker: "Spell the scale" }, { id: "type", kicker: "Name the scale" }, { id: "keysig", kicker: "Key signatures" }, { id: "relpar", kicker: "Relative and parallel" }, { id: "steps", kicker: "Steps" }, { id: "why", kicker: "Why it works" }],
    topics: [{ id: "major", name: "Major", group: "m" }, { id: "minor", name: "Minor", group: "m" }],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "What is a scale's tonic?", "a": "its home note, the one it's named after", "w": ["its highest note", "the note a half step below the top", "any note with a sharp"], "hint": "It's the note that sounds most at rest.", "why": "The tonic is home base: the starting note and the scale's name."}, {"s": 1, "q": "Between which white keys are the natural half steps?", "a": "E–F and B–C", "w": ["C–D and F–G", "D–E and A–B", "G–A and C–D"], "hint": "Look for the white keys with no black key between them.", "why": "E–F and B–C are half steps; every other pair of white-key neighbors is a whole step."}, {"s": 2, "q": "What is the major scale's pattern of steps?", "a": "W W H W W W H", "w": ["W H W W H W W", "W W W H W W H", "H W W W H W W"], "hint": "The half steps fall between 3–4 and 7–8.", "why": "Major: W W H W W W H. (W H W W H W W is natural minor.)"}, {"s": 2, "q": "A major scale is built from two tetrachords. What joins them?", "a": "a whole step, between 4 and 5", "w": ["a half step, between 4 and 5", "a half step, between 3 and 4", "an octave"], "hint": "Each tetrachord is W W H and ends with its own half step.", "why": "Lower tetrachord 1–4, a whole step, upper tetrachord 5–8."}, {"s": 3, "q": "F♯ is in the key signature, on the top line. An F in the lowest space comes along. What is it?", "a": "F♯", "w": ["F♮", "F♭", "It depends on the octave"], "hint": "Unlike an accidental, a key signature covers every octave.", "why": "Key-signature sharps and flats apply to that letter in every octave, for the whole piece."}, {"s": 3, "q": "What is the order of the sharps in a key signature?", "a": "F C G D A E B", "w": ["B E A D G C F", "C G D A E B F", "F B E A D G C"], "hint": "Father Charles Goes Down And Ends Battle.", "why": "Sharps: F C G D A E B. Flats are the same backwards."}, {"s": 3, "q": "A key signature has three flats: B♭, E♭, A♭. What major key is it?", "a": "E♭ major", "w": ["A♭ major", "B♭ major", "F major"], "hint": "With flats, the next-to-last flat is the tonic.", "why": "The next-to-last flat is E♭, so E♭ major (or its relative minor, C minor)."}, {"s": 3, "q": "Going clockwise around the circle of fifths (up a 5th each time), each key has…", "a": "one more sharp (or one fewer flat)", "w": ["one more flat", "the same number of sharps", "two more sharps"], "hint": "C, G, D, A…", "why": "Up a 5th adds a sharp: C (none), G (1), D (2), A (3)…"}, {"s": 4, "q": "What is A major's relative minor?", "a": "F♯ minor", "w": ["A minor", "C♯ minor", "D minor"], "hint": "The relative minor starts on the major key's 6th degree.", "why": "The 6th degree of A major is F♯, and F♯ minor shares A major's three sharps."}, {"s": 4, "q": "Harmonic minor raises the 7th degree. Why?", "a": "to make a leading tone, so V is major", "w": ["to avoid an augmented 2nd", "to make it sound like major", "to match the relative major"], "hint": "Natural minor's 7th is a whole step below the tonic.", "why": "The raised 7th is a half step below the tonic, so the V chord is major and pulls strongly to i. The cost is an augmented 2nd between 6 and 7."}, {"s": 4, "q": "Melodic minor usually comes down as…", "a": "natural minor", "w": ["harmonic minor", "major", "Dorian"], "hint": "It raises 6 and 7 only going up.", "why": "Ascending: raised 6 and 7. Descending: back to natural minor."}, {"s": 6, "q": "In movable-do major, what syllable is scale degree 5?", "a": "sol", "w": ["fa", "la", "mi"], "hint": "do re mi fa sol…", "why": "do re mi fa sol: 5 is sol."}, {"s": 6, "q": "In movable do, what does do mean?", "a": "the tonic of whatever key you're in", "w": ["always the note C", "always the lowest note", "the leading tone"], "hint": "In fixed do, do is always C. Movable do is the other one.", "why": "Movable do names scale degrees; fixed do names pitches."}, {"s": 1, "q": "What is the biggest difference between a major and a minor scale?", "a": "the 3rd note: higher in major, lower in minor", "w": ["the first note", "the number of letter names", "the 5th note"], "hint": "It gives major its brightness.", "why": "The 3rd is the one note that always differs between major and minor."}, {"s": 1, "q": "A whole step is…", "a": "two half steps", "w": ["one key to the very next", "three half steps", "the distance from C to E"], "hint": "Tone versus semitone.", "why": "A whole step (tone) equals two half steps."}, {"s": 2, "q": "In a major scale, the half steps fall between which degrees?", "a": "3–4 and 7–8", "w": ["2–3 and 5–6", "4–5 and 7–8", "1–2 and 4–5"], "hint": "W W H W W W H.", "why": "The pattern puts its half steps after the 3rd and 7th degrees."}, {"s": 2, "q": "In C major, which notes are a half step apart?", "a": "E–F and B–C", "w": ["C–D and F–G", "D–E and A–B", "F–G and G–A"], "hint": "White keys with no black key between.", "why": "E–F and B–C are the natural half steps, degrees 3–4 and 7–8."}, {"s": 3, "q": "Where is a key signature written?", "a": "after the clef at the start of every line", "w": ["only at the start of the piece", "only in the first bar of each section", "above the staff"], "hint": "Every line, not just the first.", "why": "It's repeated on every staff, and only changed mid-line if the key changes."}, {"s": 3, "q": "A key signature with no sharps or flats means…", "a": "C major or A minor", "w": ["C major only", "A major or F♯ minor", "any key"], "hint": "Every signature belongs to two keys.", "why": "No sharps or flats: C major or its relative minor, A minor."}, {"s": 3, "q": "What is the order of the flats?", "a": "B E A D G C F", "w": ["F C G D A E B", "B E A D C G F", "E B A D G C F"], "hint": "The sharps backwards.", "why": "Flats go B E A D G C F, the reverse of the sharps."}, {"s": 3, "q": "Which major key has four sharps?", "a": "E major", "w": ["A major", "B major", "D major"], "hint": "Last sharp D♯; up a half step.", "why": "F♯ C♯ G♯ D♯: the last sharp is the leading tone, so the key is E."}, {"s": 3, "q": "On the circle of fifths, going counterclockwise (down a 5th) adds…", "a": "a flat", "w": ["a sharp", "a natural", "nothing"], "hint": "C, F, B♭, E♭…", "why": "Down a 5th each time adds one more flat."}, {"s": 3, "q": "Which pair is enharmonic on the circle of fifths?", "a": "F♯ and G♭", "w": ["F♯ and G", "C and C♯", "B and B♭"], "hint": "Same sound, different name.", "why": "Around the bottom the sides meet: B = C♭, F♯ = G♭, C♯ = D♭."}, {"s": 4, "q": "What is the natural minor scale's pattern of steps?", "a": "W H W W H W W", "w": ["W W H W W W H", "W H W W W H W", "H W W W H W W"], "hint": "Half steps between 2–3 and 5–6.", "why": "Natural minor uses the relative major's notes starting on its 6th degree."}, {"s": 4, "q": "Parallel keys share…", "a": "a tonic (like C major and C minor)", "w": ["a key signature", "the same notes", "a dominant only"], "hint": "Relative keys share a signature instead.", "why": "Parallel keys share a tonic; the minor has three more flats or three fewer sharps."}, {"s": 4, "q": "What does harmonic minor's raised 7th create between degrees 6 and 7?", "a": "an augmented 2nd", "w": ["a half step", "a perfect 4th", "a whole step"], "hint": "W + H.", "why": "The raised 7th leaves a gap of three half steps above 6: an augmented 2nd."}, {"s": 4, "q": "Natural minor with only the 6th raised is…", "a": "the Dorian mode", "w": ["harmonic minor", "melodic minor descending", "the major scale"], "hint": "Minor 3rd, major 6th.", "why": "Raising just 6 gives Dorian: minor, with a bright 6th and no leading tone."}, {"s": 5, "q": "Which intervals above the tonic are the same in major and every form of minor?", "a": "the major 2nd, perfect 4th and perfect 5th", "w": ["the 3rd, 6th and 7th", "only the octave", "the major 3rd and major 7th"], "hint": "The ones that never change.", "why": "The 2nd, 4th and 5th stay put; the 3rd, 6th and 7th differ."}, {"s": 5, "q": "Which interval above the tonic is minor in every form of the minor scale?", "a": "the 3rd", "w": ["the 6th", "the 7th", "the 2nd"], "hint": "It's what makes a scale minor.", "why": "Harmonic and melodic minor raise 6 or 7, but the 3rd stays minor."}, {"s": 6, "q": "In major, which syllable is the leading tone?", "a": "ti", "w": ["la", "te", "do"], "hint": "Degree 7.", "why": "Do re mi fa sol la ti: ti is degree 7, the leading tone."}, {"s": 6, "q": "In solfège, a lowered mi becomes…", "a": "me", "w": ["mi", "ma", "ri"], "hint": "Lowered notes change the vowel to e.", "why": "Lowered syllables take e (me, le, te), except re, which becomes ra."}, {"s": 7, "q": "In la-based minor, what syllable is the tonic?", "a": "la", "w": ["do", "mi", "ti"], "hint": "Minor is sung with its relative major's syllables.", "why": "La-based minor starts on la; the raised 7th becomes si."}, {"s": 7, "q": "In do-based minor, the 3rd, 6th and 7th degrees are sung…", "a": "me, le, te", "w": ["mi, la, ti", "ri, fi, si", "ra, se, le"], "hint": "Do is always the tonic.", "why": "Minor's lowered degrees take the lowered syllables me, le, te."}, {"s": 6, "q": "In fixed do, what is do?", "a": "always C, whatever the key", "w": ["the tonic of the key", "the lowest note of the melody", "always A"], "hint": "The syllables work as note names.", "why": "Fixed do names notes: do is C, re is D, and so on."}];
