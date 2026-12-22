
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
  // ===== Keys, Scale Degrees and Tendency Tones. Engine: build/harmony/engine.js =====
  const DN = ["tonic", "supertonic", "mediant", "subdominant", "dominant", "submediant", "leading tone"];
  const SOL = { major: ["do", "re", "mi", "fa", "sol", "la", "ti"], minor: ["do", "re", "me", "fa", "sol", "le", "te"] };
  const ALLMAJ = ["C", "G", "D", "A", "E", "B", "G♭", "D♭", "A♭", "E♭", "B♭", "F"];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const art = s => (/^[aeiou]/i.test(s) ? "an " : "a ") + s;
  // degree index 0–6 (and 7 = raised 7th in minor) → note
  const noteOf = (H, k, i) => i === 7 ? H.up(k.scale[6], 0, 1) : k.scale[i];
  const nameOf = (k, i) => i === 7 ? "leading tone" : (k.mode === "minor" && i === 6 ? "subtonic" : DN[i]);
  const TEND = [
    ["leading tone (ti)", "up to the tonic (do)", "7̂ → 1̂, strongest of all, especially at cadences and in V → I"],
    ["subdominant (fa)", "down to the mediant (mi)", "4̂ → 3̂, in plagal motion and in V⁷ → I (as the chord's 7th)"],
    ["chordal 7th (e.g., the 7th of V⁷)", "down by step", "a dissonance resolving to a more stable note"],
    ["submediant (la) in major", "down to sol, or up through ti to do", "either way, depending on the line"],
    ["submediant (le) in minor", "down to sol", "minor's 6̂ tends downward"],
    ["supertonic (re)", "down to do or up to mi", "either direction"],
    ["raised chromatic note", "up", "chromatic tones usually move in the direction of their inflection"],
    ["lowered chromatic note", "down", "chromatic tones usually move in the direction of their inflection"],
  ];

  function make(mode, H) {
    if (mode === "pitch" || mode === "name") {
      const k = H.randKey(["major", "minor"]), idx = k.mode === "minor" ? H.rnd([0, 1, 2, 3, 4, 5, 6, 7]) : H.rnd([0, 1, 2, 3, 4, 5, 6]);
      const n = H.nm(noteOf(H, k, idx)), nm = nameOf(k, idx);
      const all = (k.mode === "minor" ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6]);
      const why = `${cap(nm)} = ${idx === 7 ? "raised 7̂" : (idx + 1) + "̂"} in ${k.label}: ${n}.${idx === 6 && k.mode === "minor" ? " The 7th degree as in the key signature is the subtonic." : idx === 7 ? " Raised a half step (as in harmonic minor), the 7th degree is the leading tone." : ""}`;
      // Name the pitch: any spelling of any pitch is a choice (C♭ C C♯ … B♭ B B♯), not only the notes of the key; degree names stay in scale order
      if (mode === "pitch") { const anyPitch = ["C", "D", "E", "F", "G", "A", "B"].flatMap(l => [l + "♭", l, l + "♯"]); if (!anyPitch.includes(n)) anyPitch.push(n);
        return Object.assign(H.mc(`What pitch is the ${nm} in ${k.label}?`, n, [], why, { kicker: "Name the pitch" }), { choices: anyPitch }); }
      return Object.assign(H.mc(`In ${k.label}, ${n} is the…`, nm, [], why, { kicker: "Name the degree" }), { choices: all.map(i => nameOf(k, i)) });
    }
    if (mode === "tend") {
      const r = Math.random();
      if (r < .35) {
        const k = H.key(H.rnd(H.KEYS.major), "major"), i = H.rnd([0, 1, 2, 3, 4, 5, 6]), stable = [0, 2, 4].includes(i);
        // the question names only the note: working out its scale degree is part of the task; the answer says which degree it is
        return H.mc(`In ${k.label}, is ${H.nm(k.scale[i])} a stable tone or a tendency tone?`, stable ? "Stable" : "Tendency tone", ["Stable", "Tendency tone"], `In ${k.label}, ${H.nm(k.scale[i])} is ${i + 1}̂ (${SOL.major[i]}), the ${DN[i]}. Stable (“anchor”) tones are 1̂, 3̂ and 5̂, in major or minor. All others tend to move.`, { kicker: "Stable or tendency?" });
      }
      if (r < .75) {
        const k = H.randKey(["major", "minor"]), ask = H.rnd(k.mode === "major" ? ["lt", "fa", "sev"] : ["lt", "fa", "sev", "le"]);
        const lt = H.up(k.scale[6], 0, k.mode === "minor" ? 1 : 0), v7 = H.chord(H.deg(k, 5), "7");
        const Q = {
          lt: [`In ${k.label}, where does ${H.nm(lt)} tend to resolve?`, H.nm(k.scale[0]), `${H.nm(lt)} is the leading tone, ${k.mode === "minor" ? "raised " : ""}7̂ (ti), so it resolves up to the tonic: 7̂ → 1̂ (ti → do).`],
          fa: [`In ${k.label}, where does ${H.nm(k.scale[3])} tend to resolve?`, H.nm(k.scale[2]), `${H.nm(k.scale[3])} is 4̂, the subdominant (fa), so it tends down by step: 4̂ → 3̂ (fa → ${SOL[k.mode][2]}).`],
          sev: [`In ${k.label}, the 7th of ${v7.sym} is ${H.nm(v7.tones[3])}. Where does it resolve?`, H.nm(k.scale[2]), "Chordal 7ths resolve down by step."],
          le: [`In ${k.label}, where does ${H.nm(k.scale[5])} tend to go?`, H.nm(k.scale[4]), `${H.nm(k.scale[5])} is 6̂, the submediant (le). In minor, 6̂ tends down by half step to 5̂.`],
        }[ask];
        return H.mc(Q[0], Q[1], k.scale.concat([lt]).map(H.nm), Q[2], { kicker: "Resolve it" });
      }
      const [t, a, w] = H.rnd(TEND);
      // leave out answers that would also be right for this tone (a chordal 7th does go "down"; fa goes "down by step"; …)
      const ALSO = { "leading tone (ti)": ["up"], "subdominant (fa)": ["down", "down by step"], "chordal 7th (e.g., the 7th of V⁷)": ["down", "down to the mediant (mi)"],
        "submediant (la) in major": ["down to sol"], "submediant (le) in minor": ["down", "down by step", "down to sol, or up through ti to do"],
        "supertonic (re)": ["down", "up", "down by step"], "lowered chromatic note": ["down by step", "down to sol"], "raised chromatic note": ["up to the tonic (do)"] };
      return H.mc(`Where does ${art(t)} tend to resolve?`, a, TEND.map(x => x[1]).filter(x => !(ALSO[t] || []).includes(x)), cap(w) + ".", { kicker: "Tendency tones" });
    }
    if (mode === "key") {
      const minor = Math.random() < .5, kMaj = H.key(H.rnd(ALLMAJ), "major");
      const rel = H.key(H.nm(kMaj.scale[5]), "minor"), k = minor ? rel : kMaj;
      // about a third end on a half cadence (V), so the last chord isn't always the tonic
      const half = Math.random() < .35;
      const toks = half ? H.rnd(minor ? [["1", "4", "5"], ["1", "6", "46", "5"], ["1", "16", "26", "5"], ["1", "4", "164", "5"]] : [["1", "4", "5"], ["1", "6", "2", "5"], ["1", "16", "26", "5"], ["1", "4", "164", "5"]])
        : H.rnd(minor ? [["1", "4", "5", "1"], ["1", "26", "57", "1"], ["1", "6", "4", "5", "1"], ["1", "4", "164", "57", "1"]] : [["1", "4", "5", "1"], ["1", "26", "57", "1"], ["1", "6", "2", "5", "1"], ["1", "4", "164", "57", "1"]]);
      const x = H.voiceToks(k, toks, { sop: 0 });
      if (!x) return null;
      const spec = Object.assign(H.satbSpec(x, { labels: false }), { vf: kMaj.vf, sig: kMaj.sig });
      const lt = H.nm(H.up(rel.scale[6], 0, 1));
      const V = H.nm(H.deg(k, 5));
      const why = half ? (minor ? `It begins on ${H.nm(rel.scale[0])} minor and stops on a half cadence on ${V} major, whose raised leading tone ${lt} appears as an accidental: ${rel.label}. A phrase can end on V, so look at the opening and the accidentals too.`
          : `It begins on ${H.nm(kMaj.scale[0])} major and stops on a half cadence on ${V} major (V), and there's no ${lt} (the raised 7th of ${rel.label}): ${kMaj.label}. A phrase can end on V, so the last chord isn't always the tonic.`)
        : minor ? `It begins and ends on ${rel.scale[0] && H.nm(rel.scale[0])} minor chords, with a V–i cadence, and the raised leading tone ${lt} appears as an accidental: ${rel.label}.` : `It begins and ends on ${H.nm(kMaj.scale[0])} major chords with a V–I cadence, and there's no ${lt} (the raised 7th of ${rel.label}): ${kMaj.label}.`;
      const other = H.key(H.nm(kMaj.scale[4]), "major");
      void other;
      // every major and minor key is a choice, in chromatic order from C (majors, then minors)
      const chrom = names => names.map(n => [n, H.pc(H.key(n, "major").scale[0])]).sort((a, b) => a[1] - b[1] || (a[0].includes("♯") ? -1 : 1)).map(x => x[0]);
      const minorRoots = ALLMAJ.map(n => H.nm(H.key(n, "major").scale[5]));
      const pcOf = n => H.pc(H.key(n, "minor").scale[0]);
      const allKeys = chrom(ALLMAJ).map(n => n + " major").concat(minorRoots.map(n => [n, pcOf(n)]).sort((a, b) => a[1] - b[1] || (a[0].includes("♯") ? -1 : 1)).map(x => x[0] + " minor"));
      return Object.assign(H.mc(`Same key signature, two possible keys. What key is this in?`, k.label, [], why, { kicker: "Which key?", staff: spec, staffAns: Object.assign(H.satbSpec(x), { vf: kMaj.vf, sig: kMaj.sig }), playQ: H.satbPlay(x.vs, .85), playQLabel: "Play" }), { choices: allKeys });
    }
    const [q, a, w, y] = H.rnd(FACTS);
    return H.mc(q, a, w, y, { kicker: "Concepts" });
  }
  const FACTS = [
    ["In a minor key, the 7th degree as found in the key signature is called…", "the subtonic", ["the leading tone", "the submediant", "the supertonic"], "Raised a half step, it's the leading tone."],
    ["Which scale degrees are the stable (“anchor”) tones?", "1̂, 3̂ and 5̂", ["1̂, 4̂ and 5̂", "2̂, 4̂ and 6̂", "1̂ and 7̂"], "They provide rest at the ends of closed phrases."],
    ["In jazz, the 3rd and 7th of a dominant chord are called…", "guide tones", ["anchor tones", "pedal tones", "blue notes"], "They lead to the next chord's important tones."],
    ["Chromatic notes usually resolve…", "in the direction of their inflection (raised up, lowered down)", ["by leap", "to the nearest stable tone below", "back to where they came from"], "This matches how chromatic chords are spelled."],
    ["What's the most reliable first clue to a passage's key?", "harmonic and melodic closure at the end (the cadence)", ["the first note", "the highest note", "the tempo"], "Check the opening too; then look for V–I and the leading tone."],
    ["How can you tell a minor key from its relative major?", "look for its raised leading tone (an accidental) and how it begins and ends", ["count the sharps", "minor keys have no key signature", "look at the time signature"], "The raised 7th distinguishes minor from its relative major."],
    ["Listeners tend to hear the first chord as…", "the tonic, unless a stronger progression changes their mind", ["the dominant", "unimportant", "a pivot chord"], "First impressions matter."],
    ["A passage ending on a dominant 7th (Mm7) chord most likely ends on…", "the dominant of its key", ["the tonic", "the subdominant", "the leading-tone chord"], "Ending on a root-position triad suggests the tonic."],
    ["Some Baroque music in F minor uses a three-flat key signature. Why?", "an older practice: a “modal” key signature, with D♭ written as an accidental", ["it's really in E♭ major", "it's a mistake", "it's in C minor"], "Today we'd add D♭ to the signature."],
    ["“Tendency tones don't necessarily resolve immediately” means…", "a tendency can be resolved later in the melody's structure", ["they never resolve", "they always leap", "they only resolve in the bass"], "Non-consecutive notes can carry the resolution."],
  ];

  function reference(H) {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Degree</th><th scope="col">Name</th><th scope="col">Solfège (major / minor)</th></tr></thead><tbody>
      ${DN.map((d, i) => `<tr><td>${i + 1}̂</td><td>${i === 6 ? "leading tone (raised 7̂) / subtonic (♭7̂ in minor)" : d}</td><td>${SOL.major[i]} / ${SOL.minor[i]}${i === 6 ? " (ti when raised)" : ""}</td></tr>`).join("")}</tbody></table></div>
      <p class="legend">Stable tones: 1̂, 3̂, 5̂. Tendencies: 7̂ → 1̂, 4̂ → 3̂, chordal 7ths down, minor 6̂ → 5̂, 2̂ either way.</p>`;
  }

  // clickable scale on a staff
  let HH = null;
  const stepOf = n => n.o * 7 + n.l - 30;   // treble staff: 0 = bottom line (E4)
  // key signature of k for miniStaff, and the accidental a note needs against it (null = none)
  const ksOf = k => ({ n: k.scale.filter(n => n.a).length, sh: k.scale.some(n => n.a > 0) });
  const accVs = (k, n) => { const sa = (k.scale.find(x => x.l === n.l) || {}).a || 0; return n.a !== sa ? n.a : null; };
  // the scale on a staff with each degree's number, syllable and name underneath; in minor, 7̂ appears twice
  // (subtonic and leading tone) inside one box, as alternatives
  function sdStaff(H, k) {
    HH = H; const minor = k.mode === "minor", idx = minor ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6];
    const notes = idx.map(i => ({ n: noteOf(H, k, i), i }));
    notes.push({ n: H.N(notes[0].n.l, notes[0].n.a, notes[0].n.o + 1), i: 0, top: true });
    const dx = 84, esc2 = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const spec = notes.map(({ n, i, top }) => ({ s: stepOf(n), acc: accVs(k, n), attrs: `role="button" tabindex="0" data-sdg="${i}" data-sdn="${H.nmO(n)}" data-sdk="${k.mode}" aria-label="${H.nmO(n).replace("♯", " sharp").replace("♭", " flat")}: ${top ? "tonic, an octave up" : (i === 7 ? "raised 7, leading tone" : (i + 1) + ", " + nameOf(k, i))}. Play it"` }));
    const extra = (xs, stepY, y0) => {
      const yb = Math.max(y0 + 40, ...xs.map(([, y]) => y + 8)) + 22, T = (x, y, t, at) => `<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" ${at || ""}>${esc2(t)}</text>`;
      let g = "";
      notes.forEach(({ i, top }, j) => { const x = xs[j][0];
        // the scale-degree caret is drawn as a small line (the lesson text formatter would turn "1̂" into HTML)
        g += T(x, yb, top ? "1" : i === 7 ? "7" : String(i + 1), 'font-size="16" font-weight="700"') + `<path d="M${x - 4} ${yb - 14} L${x} ${yb - 18} L${x + 4} ${yb - 14}" fill="none" stroke="currentColor" stroke-width="1.5"/>` + T(x, yb + 18, top ? SOL[k.mode][0] : i === 7 ? "ti" : SOL[k.mode][i], 'font-size="13" font-style="italic"')
          + T(x, yb + 35, top ? "tonic" : nameOf(k, i), 'font-size="12"'); });
      if (minor) { const xa = xs[6][0] - dx / 2 + 3, xb = xs[7][0] + dx / 2 - 3;
        g += `<rect x="${xa}" y="${y0 - 30}" width="${xb - xa}" height="${yb + 44 - (y0 - 30)}" rx="12" fill="#FFE07A" fill-opacity=".25" stroke="#B07A12" stroke-width="1.6" stroke-dasharray="6 4" pointer-events="none"/>`
          + T((xa + xb) / 2, y0 - 36, "7th degree: one or the other", 'font-size="12" font-weight="700"') + T((xs[6][0] + xs[7][0]) / 2, yb + 18, "or", 'font-size="12" opacity=".75"'); }
      return g; };
    return H.miniStaff({ notes: spec, ks: ksOf(k), dx, extra, bottom: 34, role: "group", label: `${k.label} scale with each degree's number and name: select a note to hear it` })
      + `<p class="msinfo" id="sdInfo" aria-live="polite">${minor ? "In minor, the 7th degree comes in two versions: as in the key signature it's the subtonic (te); raised a half step it's the leading tone (ti). A melody uses one or the other. " : ""}Select a note to hear it.</p>`;
  }
  if (!window.__sdWired) { window.__sdWired = true;
    const go = el => { const i = +el.dataset.sdg, mode = el.dataset.sdk, info = document.getElementById("sdInfo"); document.querySelectorAll("[data-sdg]").forEach(x => x.setAttribute("aria-pressed", String(x === el)));
      const deg = i === 7 ? "raised 7̂" : `${i + 1}̂`, sol = i === 7 ? "ti" : SOL[mode][i], name = i === 7 ? "leading tone" : (mode === "minor" && i === 6 ? "subtonic" : DN[i]);
      if (info) info.textContent = `${el.dataset.sdn}: ${deg} (${sol}), the ${name}`; if (HH) HH.play({ chords: [[HH.midi(HH.parse(el.dataset.sdn))]], gap: 1.05 }); };
    document.addEventListener("click", e => { const g = e.target.closest("[data-sdg]"); if (g) go(g); });
    document.addEventListener("keydown", e => { const g = e.target.closest && e.target.closest("[data-sdg]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(g); } });
  }
  // tendency tones and their resolutions, with arrows
  function tendStaff(H, k) {
    const deg = i => { const n = k.scale[((i % 7) + 7) % 7]; return H.N(n.l, n.a, n.o + Math.floor(i / 7)); };
    const pairs = [[6, 7, "ti → do"], [3, 2, "fa → mi"], [5, 4, "la → sol"], [1, 0, "re → do"]];
    const notes = [], arrows = [];
    pairs.forEach(([a, b, t]) => { const i = notes.length; [a, b].forEach(d => notes.push({ s: stepOf(deg(d)), acc: accVs(k, deg(d)) })); arrows.push([i, i + 1, ""]); });
    // the solfège under each pair is the play button for that resolution
    const extra = (xs, stepY, y0) => pairs.map(([a, b, t], j) => { const x = (xs[2 * j][0] + xs[2 * j + 1][0]) / 2, y = y0 + 40 + 40;
      return `<g class="gsn tdbtn" role="button" tabindex="0" aria-label="Play ${t.replace("→", "to")}" data-tdp="${H.midi(deg(a))},${H.midi(deg(b))}"><rect x="${x - 42}" y="${y - 17}" width="84" height="26" rx="13" class="tdr"/><text x="${x}" y="${y + 1}" text-anchor="middle" font-size="15" font-weight="600" fill="currentColor"><tspan font-size="10" aria-hidden="true">▶ </tspan>${t}</text></g>`; }).join("");
    return H.miniStaff({ notes, arrows, dx: 46, ks: ksOf(k), extra, bottom: -6, role: "group", label: `Tendency tones in ${k.label} with arrows to their resolutions. Each solfège label below plays its resolution.` })
      + `<p class="lcap">Click a solfège pair under the staff to hear the resolution.</p>`;
  }
  if (!window.__tdWired) { window.__tdWired = true; const tdGo = b => { if (b && HH) HH.play({ chords: b.dataset.tdp.split(",").map(m => [+m]), gap: 1.05 }); };
    document.addEventListener("click", e => tdGo(e.target.closest("[data-tdp]")));
    document.addEventListener("keydown", e => { const b = e.target.closest && e.target.closest("[data-tdp]"); if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tdGo(b); } }); }
  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { defMode: "major", steps: [
    { title: "Keys and scale degrees", kick: "Prerequisites", render: () => `<p>This lesson assumes you know how major and minor keys organize the diatonic notes, how key signatures show them, and how <b>parallel</b> keys (same tonic) and <b>relative</b> keys (same signature) relate. If not, review them first in the <a href="major-and-minor-scales-lesson.html">Major and Minor Scales</a> lesson, especially its key-signature steps (“Why key signatures?” and “Reading key signatures”).</p>
      <p>Scale degrees are named by number or by name. A caret over the number marks a scale degree: 1̂, 2̂, 3̂… Some websites can't show the caret, so you may also see ^1, ^2. Altered degrees take a ♯ or ♭ (♯4̂, ♭7̂) whatever accidental the actual note uses: in E major, the lowered supertonic is ♭2̂ even though it's F♮.</p>` },
    { title: "Scale-degree names", kick: "Tonic to leading tone", keyed: "both", render: (H, k) => `${BIG("spark", `Scale-degree names come in pairs around the tonic: dominant and subdominant, mediant and submediant, and the two steps on either side.`)}<p>The subdominant isn't called that because it sits just under the dominant. It's the “lower dominant”: a 5th <i>below</i> the tonic, mirroring the dominant a 5th above. The names are built around the tonic that way, in pairs. The <b>dominant</b> (5̂), a 5th up, is the degree that matters most after the tonic. The <b>mediant</b> (3̂) is “in the middle,” halfway from the tonic up to the dominant. Go the other way and you get the sub- versions: the <b>subdominant</b> (4̂) a 5th below the tonic, and the <b>submediant</b> (6̂) halfway down to it, a 3rd below the tonic. The two neighbors of the tonic work the same way. The <b>supertonic</b> (2̂) is the step above it. The step below gets its name from what it does: the <b>leading tone</b> (7̂), a half step under the tonic, leads up into it. Lower it to a whole step, as in natural minor, and it loses that pull, so it's just the <b>subtonic</b>, the note below the tonic.</p>
      ${sdStaff(H, k)}
      ${k.mode === "minor" ? "<p>In minor, the 7th degree has two names: as in the key signature it's the <b>subtonic</b>; raised a half step (as in harmonic minor) it's the <b>leading tone</b>. The 6th degree also has two usual versions (lowered as in the signature, or raised in ascending melodic minor), but its name doesn't change.</p>" : "<p>Choose a minor key to see the subtonic and leading tone.</p>"}`
      + H.check(`What pitch is the subdominant in ${k.label}?`, H.nm(k.scale[3]), [H.nm(k.scale[4]), H.nm(k.scale[2]), H.nm(k.scale[5])], "The subdominant is 4̂.") },
    { title: "Stable and tendency tones", kick: "Anchors and pulls", keyed: "major", render: (H, k) => `${BIG("clock", `<b>Stable tones</b> (“anchor tones”) give a sense of rest: <b>1̂, 3̂ and 5̂</b>, in major or minor.`)}<p>They end phrases that have harmonic closure. All other degrees are unstable and tend to move in a particular direction; satisfying that tendency is <b>resolution</b>.</p>
      ${(HH = H, tendStaff(H, k))}
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Tendency tone</th><th scope="col">Resolves</th><th scope="col">In ${k.label}</th></tr></thead><tbody>
      <tr><td>Leading tone (ti)</td><td>up to do: strong, especially in V → I</td><td>${H.nm(k.scale[6])} → ${H.nm(k.scale[0])}</td></tr>
      <tr><td>Subdominant (fa)</td><td>down to mi (plagal motion; the 7th of V⁷)</td><td>${H.nm(k.scale[3])} → ${H.nm(k.scale[2])}</td></tr>
      <tr><td>Chordal 7th</td><td>down by step</td><td>${H.nm(k.scale[3])} (7th of ${H.chord(H.deg(k, 5), "7").sym}) → ${H.nm(k.scale[2])}</td></tr>
      <tr><td>Submediant (la)</td><td>down to sol, or up in la–ti–do (in minor: down)</td><td>${H.nm(k.scale[5])} → ${H.nm(k.scale[4])}</td></tr>
      <tr><td>Supertonic (re)</td><td>down to do or up to mi</td><td>${H.nm(k.scale[1])} → ${H.nm(k.scale[0])} / ${H.nm(k.scale[2])}</td></tr></tbody></table></div>
      <p>Non-chord tones (passing, neighbor, suspensions, appoggiaturas) also create tension that resolves to a chord tone.</p>
      <h3>Hear it: “Smells Like Teen Spirit”</h3>
      <figure class="lfig"><img src="assets/img/keys/teen-spirit.png" alt="Melody in F minor (four flats), common time, with chord symbols Fm, B-flat, A-flat, D-flat repeating. Arrows mark four resolutions, one at the end of each short phrase: G to F (2 to 1), B-flat to A-flat (4 to 3), D-flat to C (6 to 5), B-flat to A-flat (4 to 3)." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">
      <audio controls preload="none" src="assets/audio/keys/teen-spirit.mp3" style="width:100%;margin-top:8px"></audio>
      <figcaption>Nirvana, “Smells Like Teen Spirit” (Kurt Cobain, Krist Novoselic and Dave Grohl), verse. In F minor, every short phrase ends with a tendency tone falling by step to a stable tone: 2̂→1̂, 4̂→3̂, 6̂→5̂, 4̂→3̂. The arrival notes, 1̂, 3̂ and 5̂, are the stable tones.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>` },
    { title: "Tendencies in melody", kick: "Structure and chromatics", render: () => `<p>These resolutions are tied to <i>harmony</i>: in a melody, any note can move either way. But tendency tones still shape melodies, especially near cadences, and they don't have to resolve immediately: often non-consecutive notes of the melody's structure carry the resolution, so a 7̂ early in a phrase may find its 1̂ only at the cadence.</p>
      <p>In jazz, tendency tones are used more flexibly. The 3rd and 7th of a dominant chord are <b>guide tones</b>, leading to the next chord's important tones.</p>
      <p><b>Chromatic notes</b> are often tendency tones: a D♯ in C major creates tension and resolves up to E. In general, chromatic tones move in the direction of their inflection: raised notes up, lowered notes down. That usually matches how chromatic chords are spelled.</p>` },
    { title: "Which key?", kick: "Relative major or minor", keyed: "minor", render: (H, k, U) => {
      const maj = H.key(H.nm(k.scale[2]), "major");
      const xm = H.voiceToks(k, ["1", "4", "57", "1"], { sop: 0 }), xM = H.voiceToks(maj, ["1", "4", "57", "1"], { sop: 0 });
      const sig = s => Object.assign(s, { vf: maj.vf, sig: maj.sig });
      return `<p>A key signature narrows things to two keys: a major key and its relative minor (to read a signature, see “Reading key signatures” in the <a href="major-and-minor-scales-lesson.html">Major and Minor Scales</a> lesson). To decide:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Closure</b><p>Look at how the passage ends (cadence and final melody note), and how it begins: listeners tend to hear the first chord as the tonic unless a stronger progression changes their mind. Ending on a root-position triad suggests the tonic; ending on a dominant 7th suggests the dominant.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>V–I</b><p>Find dominant–tonic resolutions and follow the leading tone to the tonic.</p></div></li><li><span class="pp-cic">${icon("tag")}</span><div><b>The raised leading tone</b><p>(an accidental) points to the minor key.</p></div></li></ul>
      <figure class="lfig"><img src="assets/img/keys/sondheim-side-by-side.png" alt="Melody in one flat, cut time, with chord symbols F, B-flat, C7(sus4). The phrase begins on A (Isn't it warm?) and ends on a whole-note D (side by side)." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">
      <audio controls preload="none" src="assets/audio/keys/sondheim-side-by-side.mp3" style="display:block;width:100%;box-sizing:border-box;margin:8px 0 0" aria-label="Side By Side By Side, as written"></audio>
      <figcaption style="max-width:none">Stephen Sondheim, “Side By Side By Side” from <i>Company</i>, from the original Broadway cast recording. One flat: F major or D minor? Without the chords, the melody's most prominent notes, its first and last (A and D), outline a D minor triad, so the phrase could be heard in D minor. The second recording below is a <b>relative minor</b> accompaniment of the same melody: the tune is unchanged, only the chords are adapted to D minor, to show how much the harmonic context decides what key we hear.
      <audio controls preload="none" src="assets/audio/keys/minor-side.mp3" style="display:block;width:100%;box-sizing:border-box;margin:8px 0" aria-label="The same melody with a relative minor (D minor) accompaniment"></audio>
      But the original harmony says otherwise: the phrase starts on a major chord, F, and listeners tend to take the first chord they hear as the tonic unless a stronger progression changes their mind. With F, B♭ and C⁷ underneath, it's in F major.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <div class="lfigs">${xm ? U.fig(sig(H.satbSpec(xm)), `${k.label}: note the raised leading tone, ${H.nm(H.up(k.scale[6], 0, 1))}`, { small: true, play: H.satbPlay(xm.vs, .85) }) : ""}${xM ? U.fig(sig(H.satbSpec(xM)), `${maj.label}: same key signature`, { small: true, play: H.satbPlay(xM.vs, .85) }) : ""}</div>`;
    } },
    { title: "Reading the evidence", kick: "Key determination", render: () => `${BIG("tag", `Key signatures can mislead.`)}<p>Music changes key; and some Baroque music uses a “modal” key signature.</p>
      <figure class="lfig"><img src="assets/img/keys/bach-ich-ruf-zu-dir.jpg" alt="Opening bars of Bach's chorale prelude Ich ruf zu dir, Herr Jesu Christ, BWV 639, for organ, three staves, with a three-flat key signature. D-flats appear as accidentals throughout." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">
      <audio controls preload="none" src="assets/audio/keys/bach-ich-ruf-zu-dir.mp3" style="width:100%;margin-top:8px"></audio>
      <figcaption>J. S. Bach, “Ich ruf zu dir, Herr Jesu Christ,” BWV 639 (<i>Orgelbüchlein</i>), performed by Murray Perahia. Three flats usually means E♭ major or C minor, but this music is in F minor: every D is made D♭ by an accidental, where today we'd simply put D♭ in the key signature.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <p>The conventional approach: gather the pitches, filter out non-chord tones, and see whether the rest form a diatonic collection. It often works.</p>
      <figure class="lfig"><img src="assets/img/keys/wayfaring-stranger.png" alt="Wayfaring Stranger melody in 4/4 with no key signature and chord symbols Ami, Emi, Ami, Dmi, Ami. The melody uses A, B, C, D and E and ends on a whole-note E over Ami." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">
      <figcaption><i>Wayfaring Stranger</i> (American folk song): five of the seven white notes appear in the melody, and it centers on the tones of the A minor triad, suggesting A minor. The other two notes of A natural minor, F and G, appear only in the accompanying chords: F in Dm and G in Em.</figcaption></figure>
      <p>One of the quickest and most reliable clues is <b>closure</b>: look first at the opening and closing bars, especially for cadences and melodic resolution. A passage that ends on a root-position triad or 7th chord probably ends on its tonic; one that ends on a dominant 7th probably ends on its dominant. When the opening chord isn't the tonic, follow the functional relationships: V–I resolutions and the leading tone moving to the tonic. A raised leading tone helps tell a minor key from its relative major.</p>
      <h3>Hearing a key arrive</h3>
      <figure class="lfig"><video controls preload="metadata" playsinline src="assets/video/Key%20Determination.mp4" style="width:100%;height:auto;border-radius:8px;background:#000"><track kind="captions" srclang="en" label="English" src="assets/video/key-determination.vtt" default></video>
      <figcaption>Two pieces that reveal their key gradually: Beethoven's Symphony No. 1 in C major begins with a C7 chord (pointing to F), then G7–Am, then D7–G, and only later cadences firmly in C; the Beatles' “She Loves You” tries out Em, A7 and C under the same melodic fragment before landing on the tonic, G, in bar 7.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <p>No single test settles a key. Weigh harmonic function, melodic emphasis, voice leading, cadences, and sometimes text or form. Sometimes the evidence points two ways, and the honest answer names both keys.</p>` },
    { title: "Quick check", kick: "Before the drills", render: (H) => [FACTS[0], FACTS[1], FACTS[5]].map(([q, a, w, y]) => H.check(q, a, w, y)).join("") + H.check("What pitch is the leading tone in E minor?", "D♯", ["D", "C♯", "F♯"], "Raised 7̂ of E minor: D♯.") + H.check("What pitch is the subtonic in F minor?", "E♭", ["E", "D♭", "C"], "7̂ as in the key signature.") },
  ] };

  return {
    key: "silverapps-keys-v1", lesson, make, reference,
    modes: [{ id: "pitch", kicker: "Name the pitch" }, { id: "name", kicker: "Name the degree" }, { id: "tend", kicker: "Tendency tones" }, { id: "key", kicker: "Which key?" }, { id: "concepts", kicker: "Concepts" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "In E major, the lowered supertonic is the note F♮. How is it labeled as a scale degree?", "a": "♭2", "w": ["♮2", "♯1", "2"], "hint": "Altered degrees take ♯ or ♭ for the direction of the change, whatever accidental the note itself uses.", "why": "It's lowered, so ♭2, even though the actual note is F♮."}, {"s": 2, "q": "What is scale degree 5 called?", "a": "the dominant", "w": ["the subdominant", "the mediant", "the submediant"], "hint": "Subdominant is 4; this is the one above it.", "why": "1 tonic, 2 supertonic, 3 mediant, 4 subdominant, 5 dominant, 6 submediant, 7 leading tone (or subtonic)."}, {"s": 2, "q": "What pitch is the dominant in G major?", "a": "D", "w": ["C", "F♯", "E"], "hint": "Count up to the 5th note of the G major scale.", "why": "G A B C D: the 5th degree is D."}, {"s": 2, "q": "What's the difference between the leading tone and the subtonic?", "a": "The leading tone is a half step below the tonic; the subtonic is a whole step below", "w": ["They're the same note", "The subtonic is a half step above the tonic", "The leading tone appears only in major"], "hint": "Look at a minor key's 7th degree with and without the raised 7th.", "why": "In minor, the 7th in the key signature is the subtonic (a whole step down). Raised, it becomes the leading tone (a half step down)."}, {"s": 3, "q": "Where does the leading tone (ti) tend to go?", "a": "up to do", "w": ["down to la", "down to sol", "up to re"], "hint": "It's a half step below the tonic.", "why": "Ti resolves up to do, strongly, especially in V → I."}, {"s": 3, "q": "Where does fa (the subdominant) tend to go?", "a": "down to mi", "w": ["up to sol", "up to la", "down to re"], "hint": "It's also the 7th of V⁷, and chordal 7ths resolve down by step.", "why": "Fa falls a half step to mi."}, {"s": 3, "q": "A melody's short phrases end 2→1, 4→3, 6→5 and 4→3. How does each phrase end?", "a": "a tendency tone falls by step to a stable tone", "w": ["on the leading tone", "with a leap up an octave", "on scale degree 2"], "hint": "The arrival notes are 1, 3 and 5.", "why": "Each phrase lands on a stable tone."}, {"s": 4, "q": "In C major, a D♯ appears. Where does it most likely go?", "a": "up to E", "w": ["down to D", "down to C", "up to F♯"], "hint": "Chromatic tones move in the direction of their inflection.", "why": "Raised notes tend upward: D♯ resolves up to E."}, {"s": 5, "q": "A piece has one flat in the key signature, and there are C♯s scattered through it. What key is it most likely in?", "a": "D minor", "w": ["F major", "B♭ major", "C major"], "hint": "One flat means F major or D minor. Which key raises its leading tone?", "why": "C♯ is the raised leading tone of D minor."}, {"s": 6, "q": "What's one of the quickest and most reliable clues to the key?", "a": "closure: how the passage begins and ends", "w": ["the number of notes in the melody", "the time signature", "the tempo marking"], "hint": "Look first at the opening and closing bars.", "why": "Cadences and melodic resolution at the end (and the first chord at the start) usually reveal the tonic."}, {"s": 1, "q": "What does a caret over a number (3̂) mean?", "a": "a scale degree", "w": ["an accented note", "a raised note", "an interval size"], "hint": "Some websites write it ^3.", "why": "A caret marks a scale degree."}, {"s": 1, "q": "In C major, F♯ is labeled as which scale degree?", "a": "♯4", "w": ["♭5", "4", "♯5"], "hint": "F is the 4th degree, raised.", "why": "Altered degrees keep their number and take a ♯ or ♭."}, {"s": 2, "q": "What is scale degree 4 called?", "a": "the subdominant", "w": ["the submediant", "the supertonic", "the mediant"], "hint": "A 5th below the tonic.", "why": "Degree 4 is the subdominant."}, {"s": 2, "q": "What pitch is the subdominant in C major?", "a": "F", "w": ["G", "A", "E"], "hint": "Degree 4.", "why": "C D E F: the subdominant of C is F."}, {"s": 2, "q": "What is scale degree 6 called?", "a": "the submediant", "w": ["the subdominant", "the mediant", "the subtonic"], "hint": "Halfway down to the subdominant.", "why": "Degree 6 is the submediant."}, {"s": 3, "q": "Which scale degrees are the stable tones?", "a": "1, 3 and 5", "w": ["1, 4 and 5", "2, 4 and 7", "1, 2 and 3"], "hint": "The tonic triad.", "why": "1, 3 and 5 are the anchor tones; the rest tend to move."}, {"s": 3, "q": "Where does the 7th of a V⁷ chord tend to go?", "a": "down by step", "w": ["up by step", "up a 4th", "it stays put"], "hint": "In C, the F of G7.", "why": "Chordal 7ths resolve down by step (F → E in C major)."}, {"s": 3, "q": "In major, la (the submediant) tends to move…", "a": "down to sol, or up through ti to do", "w": ["straight up to do", "down to mi", "nowhere: it's stable"], "hint": "Two possible paths.", "why": "La falls to sol, or rises la–ti–do (in minor it tends down)."}, {"s": 4, "q": "In jazz, the 3rd and 7th of a dominant chord are called…", "a": "guide tones", "w": ["anchor tones", "passing tones", "tendency triads"], "hint": "They guide toward the next chord.", "why": "Guide tones lead to the next chord's important tones."}, {"s": 4, "q": "Chromatic notes usually move…", "a": "in the direction of their inflection: raised notes up, lowered notes down", "w": ["always up", "always down", "by leap"], "hint": "Think D♯ in C major.", "why": "A raised note leans up, a lowered note leans down."}, {"s": 5, "q": "A passage ends on a root-position triad. What does that suggest?", "a": "that chord is probably the tonic", "w": ["that chord is the dominant", "the passage modulates", "the key is minor"], "hint": "Look at closure.", "why": "Ending on a root-position triad suggests the tonic; ending on a dominant 7th suggests the dominant."}, {"s": 5, "q": "Listeners tend to hear the first chord of a passage as…", "a": "the tonic, unless a stronger progression changes their mind", "w": ["the dominant", "the subdominant", "unimportant"], "hint": "First impressions.", "why": "The opening chord is heard as home until stronger evidence appears."}, {"s": 6, "q": "Why can a key signature mislead?", "a": "music changes key, and some Baroque pieces use one flat fewer than the key needs", "w": ["key signatures are often printed wrong", "they apply only to the first bar", "they ignore the bass clef"], "hint": "Think of older “modal” key signatures.", "why": "Modulation and older “modal” signatures can hide the real key."}, {"s": 6, "q": "The conventional approach to finding a key gathers the pitches and filters out…", "a": "non-chord tones", "w": ["chord tones", "the bass line", "all accidentals"], "hint": "Keep what belongs to the harmony.", "why": "Remove non-chord tones, then see whether the rest form a diatonic collection."}];
