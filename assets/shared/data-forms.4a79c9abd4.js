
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
  // ===== Forms: simple, larger, sonata and popular forms. Engine: build/harmony/engine.js =====
  const SCHEMES = [
    ["||: A :||: B :||", "Binary"], ["||: A :||: B A′ :||", "Rounded binary"], ["A B A", "Ternary"], ["A B C (three sections)", "Ternary"],
    ["Minuet – Trio – Minuet (da capo)", "Compound ternary"], ["A A A… (same music, new verses)", "Strophic"], ["A A B A, eight bars each", "32-bar song form"],
    ["A B A C A", "Rondo"], ["A B A C A B A", "Rondo"], ["A B C D… (no sections repeat)", "Through-composed"], ["A A¹ A² A³…", "Theme and variations"],
    ["Exposition – Development – Recapitulation", "Sonata form"], ["Subject stated alone, then entries in other voices, episodes, stretto", "Fugue (contrapuntal form)"],
  ];
  const FORMS = [...new Set(SCHEMES.map(x => x[1]))];
  const FORMW = {
    "Binary": "two contrasting sections, usually each repeated, common in Baroque dance movements and folk music.",
    "Rounded binary": "binary form whose second part ends with a return of the opening (a) material.",
    "Ternary": "three parts, usually A, B and a return of A (though ABC also counts).",
    "Compound ternary": "a three-part form with larger sections, each with its own form, such as minuet and trio.",
    "Strophic": "one section repeated for each verse of the text.",
    "32-bar song form": "AABA with eight-bar sections; the B (bridge or middle eight) ends with a half cadence.",
    "Rondo": "a main theme alternating with contrasting episodes.",
    "Through-composed": "new material from start to finish, with no repeated sections.",
    "Theme and variations": "a theme followed by variations that keep it recognizable.",
    "Sonata form": "exposition (themes, usually in two keys), development, recapitulation (both themes in the home key).",
    "Fugue (contrapuntal form)": "a subject in imitation among independent voices, with episodes and devices like stretto.",
  };
  const SONATA = [
    ["Where are the two main themes (or thematic groups) first presented, usually in different keys?", "the exposition"],
    ["Where are the themes explored, varied and taken through different keys?", "the development"],
    ["Where do both themes return, now in the home key?", "the recapitulation"],
    ["What optional section may precede the exposition without affecting the sonata framework?", "the introduction"],
    ["What may follow the recapitulation to give a strong conclusion?", "the coda"],
    ["What connects the first and second themes in the exposition, changing key?", "the transition"],
    ["What leads from the development back to the home key for the recapitulation?", "the retransition"],
  ];
  const SONW = ["the exposition", "the development", "the recapitulation", "the introduction", "the coda", "the transition", "the retransition"];
  const SONF = [
    ["Why talk about “thematic groups” instead of “themes”?", "each area can contain several distinct ideas", ["there's only ever one theme", "themes are always in groups of three", "the term means a fugue"], "A first or second area may hold several melodies."],
    ["Can a sonata form use the same theme for its first and second areas?", "yes (a monothematic exposition)", ["no, never", "only in a minor key", "only in the development"], "Classical composers sometimes did this; the key change still defines the second area."],
    ["In a major-key sonata, the second theme of the exposition is usually in…", "the dominant key", ["the tonic", "the subdominant", "the parallel minor"], "In a minor-key sonata, usually the relative major."],
    ["What's the most common harmonic quality of a coda?", "a long stay on the tonic", ["constant modulation", "a half cadence", "a chord stream"], "It confirms the home key."],
    ["A minuet and trio is usually which movement of a Classical symphony?", "the third", ["the first", "the second", "the last"], "Later replaced by the scherzo."],
    ["Sectional variations differ from continuous variations because…", "each variation ends with a closed cadence", ["they have no theme", "they're always in minor", "they never repeat"], "Continuous (Baroque) variations flow over a ground bass, often ending open."],
    ["In Beethoven's Für Elise, a rondo, the first episode (B) is in…", "F major", ["A minor", "C major", "E major"], "The theme is in A minor; the second episode (C) starts in C major."],
    ["Stretto is…", "a new voice entering with the subject before the previous one finishes it", ["a fast coda", "the second theme", "a cadence in the dominant"], "Overlapping entries."],
  ];
  const POP = [
    ["Repeated music with different lyrics each time", "Verse"], ["A short repeated line at the end of each verse (not a separate section)", "Refrain"],
    ["A recurring section with fixed lyrics and melody, usually the main hook", "Chorus"], ["A contrasting section, usually heard once, before returning to familiar material", "Bridge"],
    ["A transitional passage connecting the verse to the chorus, often building tension", "Pre-chorus"], ["A section after the chorus that extends it, often repeating a hook", "Post-chorus"],
    ["The opening, establishing key, tempo and material", "Intro"], ["The ending: reiterating material, fading out or new closing material", "Outro"], ["A brief connecting passage, often instrumental, between larger sections", "Link"],
  ];

  // ---------- listening: short generated sections ----------
  const SC = [0, 2, 4, 5, 7, 9, 11];
  const sc = (t, i) => t + 12 * Math.floor(i / 7) + SC[((i % 7) + 7) % 7];
  const PLANS = { A: [1, 4, 5, 1], B: [6, 2, 5, 5], C: [4, 1, 2, 5], D: [6, 3, 4, 1] };
  function section(H, plan, used) {
    for (let g = 0; g < 200; g++) {
      const deg = []; let p = H.rnd([2, 4, 7]);
      plan.forEach((d, b) => { for (let j = 0; j < (b === 3 ? 1 : 4); j++) { const c = [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => (j % 2 === 0 ? [0, 2, 4].includes(((i - (d - 1)) % 7 + 7) % 7) : true) && Math.abs(i - p) <= 2 && (j || b === 0 || i !== p)); if (!c.length) return; p = H.rnd(c); deg.push(p); } });
      if (deg.length !== 13) continue;
      const sig = deg.join();
      if (used.some(u => u === sig)) continue;
      return { deg, plan };
    }
    return null;
  }
  function formSound(H, letters) {
    const t = H.rnd([60, 62, 65, 67]), spb = .3, ev = [], secs = {}, used = [];
    let time = 0;
    for (const L of letters) {
      const base = L.replace(/[′¹²³]/g, "");
      if (!secs[base]) { const s = section(H, PLANS[base] || PLANS.D, used); if (!s) return null; secs[base] = s; used.push(s.deg.join()); }
      const s = secs[base], varied = L !== base;
      s.deg.forEach((d, i) => { const b = i < 12 ? Math.floor(i / 4) : 3, j = i < 12 ? i % 4 : 0; const len = i === 12 ? 4 : 1; ev.push([sc(t, d), time + (b * 4 + j) * spb, len * spb * .92, .85]); if (varied && i < 12 && i % 4 === 1) ev.push([sc(t, d + 1), time + (b * 4 + j + .5) * spb, spb * .45, .6]); });
      s.plan.forEach((d, b) => [sc(t, d - 1) - 24, sc(t, d + 1) - 12, sc(t, d + 3) - 12].forEach((m, i) => ev.push([m, time + b * 4 * spb, 4 * spb * .95, i ? .35 : .5])));
      time += 16 * spb + .25;
    }
    return { ev, timbre: "voice" };
  }
  const HEAR = [["A A B B", "Binary", "||: A :||: B :||"], ["A B A", "Ternary", "A B A"], ["A B A C A", "Rondo", "A B A C A"], ["A A A", "Strophic", "A A A (the same music each time)"], ["A A B A", "32-bar song form", "A A B A"], ["A B C D", "Through-composed", "A B C D"], ["A A′ A′ A′", "Theme and variations", "A, then varied versions of A"]];

  function make(mode, H) {
    if (mode === "scheme") {
      const [s, a] = H.rnd(SCHEMES);
      return H.mc(`Which form is this? ${s}`, a, FORMS, `${a}: ${FORMW[a]}`, { kicker: "Name the form" });
    }
    if (mode === "hear") {
      const [letters, a, shown] = H.rnd(HEAR), snd = formSound(H, letters.split(" "));
      if (!snd) return null;
      return H.mc("Listen to the whole example. Which form is it?", a, HEAR.map(x => x[1]), `${shown}. ${a}: ${FORMW[a]}`, { kicker: "Hear the form", playQ: snd, playQLabel: "Play the piece", play: snd, playLabel: "Play again" });
    }
    if (mode === "sonata") {
      if (Math.random() < .6) { const [q, a] = H.rnd(SONATA); return H.mc(q, a, SONW, `Sonata form: (introduction) – exposition (first theme, transition, second theme) – development – retransition – recapitulation – (coda).`, { kicker: "Sonata form" }); }
      const [q, a, w, y] = H.rnd(SONF); return H.mc(q, a, w, y, { kicker: "Larger forms" });
    }
    const [d, a] = H.rnd(POP);
    return H.mc(`Which section of a popular song is this? ${d}.`, a, POP.map(x => x[1]), `${a}: ${d.charAt(0).toLowerCase() + d.slice(1)}.`, { kicker: "Song sections" });
  }

  function reference() {
    return `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Form</th><th scope="col">Plan</th></tr></thead><tbody>
      ${[["Binary", "||: A :||: B :||"], ["Rounded binary", "||: A :||: B A′ :||"], ["Ternary", "A B A"], ["Compound ternary", "minuet – trio – minuet"], ["Strophic", "A A A"], ["32-bar song form", "A A B A (8 bars each)"], ["Rondo", "A B A C A (B A)"], ["Through-composed", "A B C D…"], ["Theme and variations", "A A¹ A² A³…"], ["Sonata form", "exposition – development – recapitulation"]].map(([f, p]) => `<tr><td><b>${f}</b></td><td>${p}</td></tr>`).join("")}</tbody></table></div>
      <p class="legend">Song sections: intro, verse (refrain), pre-chorus, chorus, post-chorus, link, bridge, outro.</p>`;
  }


  // ---------- Für Elise score follower: Litolff edition cut into its 14 systems, a CC0 (Mutopia) edition rendered with the site's piano ----------
  const FE = {"g": [[245, 66, 208, 67, 1152], [217, 37, 180, 33, 1152], [233, 38, 199, 32, 1152], [209, 34, 184, 31, 1152], [202, 25, 175, 30, 1152], [201, 27, 169, 29, 1152], [242, 33, 176, 29, 1152], [250, 66, 212, 29, 1153], [222, 38, 183, 29, 1153], [225, 39, 185, 27, 1153], [230, 40, 193, 28, 1153], [219, 37, 183, 29, 1155], [219, 36, 183, 28, 1155], [249, 36, 183, 29, 1154]], "s": [["A", "bars 1–22", "A minor", 0, [0, 67], [2, 1055], "The theme, with repeats: ||: a :||: b a :||. The middle phrase (b) turns briefly to C major.", "A"], ["B", "bars 23–38", "F major, then C major", 62.4, [2, 1055], [5, 531], "First episode: contrasting, with a sequence and a move to C major, then a transition back over E (the dominant).", "B"], ["A", "bars 39–59", "A minor", 86.8, [5, 531], [8, 206], "The theme again, now without the repeats.", "A"], ["C", "bars 60–82", "A minor, over a pedal A", 116.3, [8, 206], [11, 319], "Second episode: stormy chords over a repeated low A (a tonic pedal), then A-minor arpeggios and a chromatic run back to the theme.", "C"], ["A", "bars 83–103", "A minor", 146.5, [11, 319], [13, 1154], "The theme a last time, without repeats.", "A"]], "p": [0, 54.17, 75.01, 101.26, 130.57], "len": 186.6, "plen": 157.9, "id": "fe", "name": "Für Elise", "dir": "fur-elise", "src": "https://archive.org/download/WoO59PocoMotoBagatelleInAMinorFurElise/FrEliseWoo59.mp3", "srcLabel": "Für Elise, recording from the Internet Archive", "backup": "assets/audio/forms/fur-elise.mp3", "backupLabel": "Für Elise, played on the site's piano", "prop": true, "credit": "Score: Beethoven, <i>Für Elise</i>, Collection Litolff (public domain). Recording: <a href=\"https://archive.org/details/WoO59PocoMotoBagatelleInAMinorFurElise\" target=\"_blank\" rel=\"noopener\">Internet Archive<span class=\"sr-only\"> (opens in a new tab)</span></a>, streamed from archive.org<span class=\"fe-backup\" hidden>; archive.org isn't answering, so this is the Mutopia Project edition (CC0) played on this site's sampled piano</span>. For a human performance, <a href=\"https://www.youtube.com/watch?v=s71I_EWJk7I\" target=\"_blank\" rel=\"noopener\">watch it on YouTube<span class=\"sr-only\"> (opens in a new tab)</span></a>."};
  const MZ = {"id": "mz", "name": "Mozart, Variations on “Ah, vous dirai-je, maman”", "dir": "mozart-k265", "len": 747.7, "prop": false, "src": "assets/audio/forms/mozart-k265-ligoratti.mp3", "srcLabel": "Mozart, Twelve Variations on Ah, vous dirai-je, maman, played by Stefano Ligoratti", "g": [[482, 278, 433, 8, 1192], [269, 64, 220, 8, 1192], [287, 64, 238, 8, 1192], [271, 64, 223, 8, 1192], [277, 64, 228, 8, 1192], [280, 64, 231, 8, 1192], [279, 64, 230, 8, 1192], [277, 64, 229, 8, 1192], [271, 64, 223, 8, 1192], [284, 64, 236, 8, 1192], [284, 64, 236, 8, 1192], [278, 64, 229, 8, 1192], [283, 64, 234, 8, 1192], [280, 64, 232, 8, 1192], [280, 64, 232, 8, 1192], [281, 64, 233, 8, 1192], [283, 64, 234, 8, 1192], [277, 64, 229, 8, 1192], [284, 64, 235, 8, 1192], [284, 64, 235, 8, 1192], [282, 64, 233, 8, 1192], [281, 64, 233, 8, 1192], [287, 64, 239, 8, 1192], [285, 64, 236, 8, 1192], [287, 64, 238, 8, 1192], [278, 64, 229, 8, 1192], [277, 64, 228, 8, 1192], [276, 64, 227, 8, 1192], [277, 64, 229, 8, 1192], [270, 64, 221, 8, 1192], [272, 64, 223, 8, 1192], [270, 64, 222, 8, 1192], [267, 64, 218, 8, 1192], [294, 64, 246, 8, 1192], [261, 64, 212, 8, 1192], [272, 64, 223, 8, 1192], [272, 64, 223, 8, 1192], [273, 64, 224, 8, 1192], [272, 64, 223, 8, 1192], [279, 64, 230, 8, 1192], [276, 64, 227, 8, 1192], [290, 64, 241, 8, 1192], [279, 64, 230, 8, 1192], [274, 64, 226, 8, 1192], [274, 64, 225, 8, 1192], [271, 64, 223, 8, 1192], [276, 64, 227, 8, 1192], [279, 64, 230, 8, 1192], [279, 64, 230, 8, 1192], [291, 64, 243, 8, 1192], [276, 64, 227, 8, 1192], [316, 64, 267, 8, 1192], [268, 64, 219, 8, 1192]], "s": [["Theme", "C major", "C major", 0.6, [0, 8], [1, 1192], "The tune (“Twinkle, Twinkle, Little Star”) in rounded binary form: ||: a :||: b a′ :||.", "A"], ["I", "", "C major", 47.8, [2, 8], [5, 1192], "Running sixteenths in the right hand, decorated with chromatic neighbor notes.", "B"], ["II", "", "C major", 91.8, [6, 8], [9, 1192], "The sixteenths move to the left hand; the tune sits in the right-hand chords.", "C"], ["III", "", "C major", 136.5, [10, 8], [12, 1192], "Triplet arpeggios in the right hand.", "B"], ["IV", "", "C major", 184.9, [13, 8], [16, 1192], "The triplets move to the left hand, under the tune in chords.", "C"], ["V", "", "C major", 234.0, [17, 8], [19, 1192], "Syncopated: the hands answer each other off the beat, with rests on the beats.", "B"], ["VI", "", "C major", 282.6, [20, 8], [24, 1192], "Sixteenths in the left hand under the tune in chords; in the second half the right hand takes over the sixteenths.", "C"], ["VII", "", "C major", 312.7, [25, 8], [28, 1192], "Brilliant sixteenth-note scales.", "B"], ["VIII", "Minore", "C minor", 339.5, [29, 8], [31, 1192], "Minore: C minor, with the hands imitating each other (counterpoint).", "C"], ["IX", "Maggiore", "C major", 388.8, [32, 8], [33, 1192], "Maggiore: back to C major, again with imitation between the voices.", "B"], ["X", "", "C major", 436.1, [34, 8], [38, 1192], "Hand-crossing: the left hand reaches over the right to play the tune.", "C"], ["XI", "Adagio", "C major", 478.0, [39, 8], [43, 1192], "Adagio: slow and richly ornamented.", "B"], ["XII", "Allegro", "C major", 664.8, [44, 8], [52, 1192], "Allegro, now in 3/4: a fast finale with a coda.", "C"]], "credit": "Score: Mozart, <i>12 Variationen über „Ah vous dirai-je, Maman“</i>, K. 265, Mozarts Werke, Serie 21, Breitkopf &amp; Härtel, 1878 (<a href=\"https://imslp.org/wiki/12_Variations_on_'Ah%2C_vous_dirai-je_maman'%2C_K.265%2F300e_(Mozart%2C_Wolfgang_Amadeus)\" target=\"_blank\" rel=\"noopener\">IMSLP<span class=\"sr-only\"> (opens in a new tab)</span></a>, public domain). Recording: Stefano Ligoratti, piano (IMSLP, <a href=\"https://creativecommons.org/licenses/by/3.0/\" target=\"_blank\" rel=\"noopener\">CC BY 3.0<span class=\"sr-only\"> (opens in a new tab)</span></a>)."};
  const BACH = {"id": "bach", "name": "Bach, Fugue in C minor, BWV 847", "dir": "bach-bwv847", "len": 115.9, "prop": false, "now": ["Exposition: the subject in the alto, C minor (bars 1–2).", "Exposition: the answer in the soprano, G minor (bars 3–4).", "Exposition: bridge (bars 5–6).", "Exposition: the subject in the bass, C minor (bars 7–8).", "Episode 1 (bars 9–10).", "The subject in the soprano, E♭ major (bars 11–12).", "Episode 2 (bars 13–14).", "The subject in the alto, G minor (bars 15–16).", "Episode 3 (bars 17–19).", "The subject in the soprano, C minor (bars 20–21).", "Episode 4 (bars 22–26).", "The subject in the bass, C minor (bars 26–28).", "Coda over a tonic pedal: the subject in the soprano (bars 29–31)."], "src": "assets/audio/forms/bach-bwv847-fugue-ishizaka.mp3", "srcLabel": "Bach, Fugue in C minor, BWV 847, played by Kimiko Ishizaka", "g": [[434, 213, 379, 4, 1196], [292, 69, 236, 4, 1196], [292, 69, 236, 4, 1196], [292, 69, 236, 4, 1196], [289, 69, 233, 4, 1196], [300, 69, 245, 4, 1196], [298, 69, 242, 4, 1196], [299, 69, 243, 4, 1196], [318, 69, 262, 4, 1196], [296, 69, 241, 4, 1196]], "s": [["Subject", "alto, C minor", "C minor", 0.0, [0, 37], [0, 796], "The subject alone, in the alto.", "A", "1–2"], ["Answer", "soprano, G minor", "G minor", 7.4, [0, 796], [1, 430], "The answer in the soprano, in G minor (the dominant). It's a tonal answer: the subject's opening leap is adjusted. Meanwhile the alto plays the countersubject.", "A", "3–4"], ["Bridge", "", "—", 14.2, [1, 430], [1, 1164], "A short link in sequence that leads back to C minor for the third entry.", "B", "5–6"], ["Subject", "bass, C minor", "C minor", 21.0, [2, 38], [2, 739], "The third voice enters with the subject in the bass, completing the exposition.", "A", "7–8"], ["Episode 1", "", "—", 27.8, [2, 739], [3, 507], "Sequences built from pieces of the subject, leading to E♭ major.", "B", "9–10"], ["Subject", "soprano, E♭ major", "E♭ major", 34.6, [3, 507], [3, 1165], "The subject in the soprano, in E♭ major (the relative major).", "A", "11–12"], ["Episode 2", "", "—", 41.2, [4, 34], [4, 838], "Another sequential episode, leading to G minor.", "B", "13–14"], ["Subject", "alto, G minor", "G minor", 47.8, [4, 838], [5, 429], "The subject in the alto, in G minor (the dominant minor).", "A", "15–16"], ["Episode 3", "", "—", 54.8, [5, 429], [6, 504], "A longer episode that brings the music back toward C minor.", "B", "17–19"], ["Subject", "soprano, C minor", "C minor", 64.6, [6, 504], [6, 1157], "The subject back home in C minor, in the soprano.", "A", "20–21"], ["Episode 4", "", "—", 71.6, [7, 45], [8, 665], "The longest episode, leading into the last full entry.", "B", "22–26"], ["Subject", "bass, C minor", "C minor", 86.5, [8, 665], [9, 398], "The last full entry, in the bass, C minor.", "A", "26–28"], ["Coda", "soprano, over a pedal C", "C minor → C major", 96.6, [9, 398], [9, 1160], "Coda over a tonic pedal (the bass holds a low C): the subject one last time in the soprano, ending on a C-major chord (a Picardy third).", "C", "29–31"]], "credit": "Score: J. S. Bach, <i>Das wohltemperirte Clavier</i> I, Fuga II, Bach-Gesellschaft Ausgabe, Band 14, ed. Franz Kroll, Breitkopf &amp; Härtel, 1866 (<a href=\"https://imslp.org/wiki/Prelude_and_Fugue_in_C_minor,_BWV_847_(Bach,_Johann_Sebastian)\" target=\"_blank\" rel=\"noopener\">IMSLP<span class=\"sr-only\"> (opens in a new tab)</span></a>, public domain). Recording: Kimiko Ishizaka, piano, from <i>The Open Well-Tempered Clavier</i> (IMSLP, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0<span class=\"sr-only\"> (opens in a new tab)</span></a>). Subject entries found by searching the notes of the Mutopia Project edition."};
  const FECOL = { A: "rgba(255,214,10,.42)", B: "rgba(64,190,90,.36)", C: "rgba(60,140,255,.34)" };
  const feClock = t => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  const feSys = (F, n) => { const [f, e] = F.s[n].slice(4, 6); const out = []; for (let i = f[0]; i <= e[0]; i++) out.push(i); return out; };
  function feHTML(F) {
    const ends = F.s.map((x, n) => (F.s[n + 1] ? F.s[n + 1][3] : F.len));
    const chart = F.s.map(([l, sub, k, t, , , , c], n) => `<button type="button" class="fe-seg fe-${c}" data-fe="${n}" ${F.prop ? ` style="flex:${(ends[n] - t).toFixed(1)} 1 0"` : ""}><b>${l}</b>${sub ? `<span>${sub}</span>` : ""}<span class="fe-t">${feClock(t)}</span><span class="sr-only">: play from here</span></button>`).join("");
    const systems = F.g.map(([h, sy, ey, x0, x1], i) => {
      let tags = "";
      const marks = F.s.map(([l, , , , f, e, , c], n) => {
        if (i < f[0] || i > e[0]) return "";
        const a = i === f[0] ? f[1] : x0, z = i === e[0] ? e[1] : x1;
        if (i === f[0]) tags += `<span class="fe-tag fe-${c}" data-sec="${n}" aria-hidden="true" style="${a > 1000 ? `right:${((1200 - z) / 12).toFixed(2)}%` : `left:${(a / 12).toFixed(2)}%`}">${l}</span>`;
        return `<span class="fe-hl" data-sec="${n}" style="left:${(a / 12).toFixed(2)}%;width:${((z - a) / 12).toFixed(2)}%;top:${(sy / h * 100).toFixed(2)}%;height:${((ey - sy) / h * 100).toFixed(2)}%;background:${FECOL[c]}"></span>`;
      }).join("");
      return `<div class="fe-sys" data-sys="${i}"><div class="fe-tags">${tags}</div><div class="fe-im"><img data-lb="1" src="assets/img/${F.dir}/system-${String(i + 1).padStart(2, "0")}.png" width="1200" height="${h}" alt="${F.name}, system ${i + 1} of ${F.g.length}" loading="lazy">${marks}</div></div>`;
    }).join("");
    return `<style>
      .fe-box{border:1px solid var(--line,#ccc);border-radius:10px;padding:.75rem;background:var(--surface,#fff);margin:.75rem 0}
      .fe-chart{display:flex;flex-wrap:wrap;gap:3px;margin:.25rem 0 .6rem}.fe-chart.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(5.6rem,1fr))}@media (min-width:640px){.fe-chart.grid{grid-template-columns:repeat(7,1fr)}}
      .fe-box .fe-seg{min-width:0;border:2px solid transparent;border-radius:10px!important;padding:.45rem .7rem!important;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;text-align:left;font:inherit;font-size:.8rem;line-height:1.2;color:#1c1a16}
      .fe-seg b,.fe-seg span{max-width:100%;overflow-wrap:normal;word-break:normal;hyphens:none}.fe-seg b{font-size:1.1rem}.fe-seg .fe-t{opacity:.75}
      .fe-A{background:#ffe680}.fe-B{background:#a6e3b0}.fe-C{background:#acd2ff}
      .fe-seg[aria-current="true"]{border-color:#1c1a16;box-shadow:0 0 0 2px #fff inset}
      .fe-seg:focus-visible{outline:3px solid #1c1a16;outline-offset:2px}
      .fe-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem;margin:.4rem 0}.fe-now{font-size:.9rem;min-height:1.3em;margin:0}.fe-box .fe-whole{font:inherit;font-size:.85rem;padding:.3rem .7rem!important;border-radius:8px!important}
      .fe-score{background:#fff;border-radius:6px;padding:.25rem 0}
      .fe-sys{position:relative}.fe-im{position:relative;line-height:0}.fe-im img{width:100%;height:auto;display:block}.fe-tags{position:relative;height:1.35rem}.fe-tag{position:absolute;bottom:2px;font:700 .75rem/1.1 sans-serif;color:#1c1a16;border-radius:4px;padding:2px 6px;white-space:nowrap}
      .fe-sys[hidden]{display:none}
      .fe-hl{position:absolute;mix-blend-mode:multiply;border-radius:3px;pointer-events:none}
            .fe-score.playing .fe-hl:not(.on){opacity:.25}.fe-score.playing .fe-tag:not(.on){background:#f1efe8;color:#4a463f;font-weight:400}
    </style><div class="fe-box" data-f="${F.id}">
      <div class="fe-chart${F.prop ? "" : " grid"}" role="group" aria-label="Form chart of ${F.name}: play a section">${chart}</div>
      <audio controls preload="none" class="fe-audio" src="${F.src}" aria-label="${F.srcLabel}" style="width:100%"></audio>
      <div class="fe-bar"><p class="fe-now" aria-live="polite"></p><button type="button" class="fe-whole" aria-pressed="false">Show the whole score</button></div>
      <div class="fe-score">${systems}</div>
      <p class="small">${F.credit}</p></div>`;
  }
  function feWire(root) { const ALL = { fe: FE, mz: MZ, bach: BACH }; root.querySelectorAll(".fe-box").forEach(box => feWire1(box, ALL[box.dataset.f])); }
  function feWire1(box, F) {
    if (box.dataset.wired) return; box.dataset.wired = 1;
    const au = box.querySelector(".fe-audio"), score = box.querySelector(".fe-score"), now = box.querySelector(".fe-now");
    const segs = [...box.querySelectorAll(".fe-seg")], sys = [...box.querySelectorAll(".fe-sys")];
    let cur = -1, whole = false, T = F.s.map(x => x[3]);
    const secAt = t => { let n = 0; T.forEach((x, i) => { if (t >= x - 0.05) n = i; }); return n; };
    if (F.backup) au.addEventListener("error", () => { if (au.dataset.fb) return; au.dataset.fb = 1; T = F.p; const resume = !au.paused || au.dataset.want === "1"; au.src = F.backup; au.setAttribute("aria-label", F.backupLabel); if (resume) au.play().catch(() => {}); box.querySelector(".fe-backup").hidden = false; segs.forEach((b, i) => { b.querySelector(".fe-t").textContent = feClock(T[i]); }); });
    function show(n, playing) {
      segs.forEach((b, i) => b.setAttribute("aria-current", playing && i === n ? "true" : "false"));
      box.querySelectorAll(".fe-hl,.fe-tag").forEach(h => h.classList.toggle("on", playing && +h.dataset.sec === n));
      score.classList.toggle("playing", playing);
      const idle = !playing && (au.currentTime < 0.2 || au.ended), keep = whole ? null : idle ? [0, 1, 2] : feSys(F, n);
      sys.forEach((s, i) => { s.hidden = !!keep && !keep.includes(i); });
      const [l, sub, k] = F.s[n];
      now.textContent = playing && F.now ? "Now playing: " + F.now[n] : playing ? `Now playing: ${F.prop ? l + ", " + sub : (n ? "Variation " + l : "Theme") + (sub && n ? ", " + sub : "")} (${k}).` : "";
    }
    box.querySelector(".fe-whole").addEventListener("click", function () { whole = !whole; this.setAttribute("aria-pressed", String(whole)); this.textContent = whole ? "Show only this section" : "Show the whole score"; show(secAt(au.currentTime), !au.paused); });
    function tick() { const n = secAt(au.currentTime); if (n !== cur || score.classList.contains("playing") === au.paused) { cur = n; show(n, !au.paused); } }
    au.addEventListener("timeupdate", tick); au.addEventListener("play", () => { cur = -1; tick(); document.querySelectorAll(".fe-audio").forEach(o => { if (o !== au) o.pause(); }); });
    au.addEventListener("pause", () => { if (!au.dataset.fb || au.currentTime > 0.5) au.dataset.want = ""; show(secAt(au.currentTime), false); }); au.addEventListener("ended", () => show(0, false));
    show(0, false);   // on load: the title and the first three systems
    segs.forEach(b => b.addEventListener("click", () => {
      // play() is called right in the click, as iPhone and iPad Safari require; the jump happens as soon as the file can seek
      const n = +b.dataset.fe; cur = -1;
      if (au.readyState >= 1) au.currentTime = T[n];
      else { au.preload = "auto"; au.addEventListener("loadedmetadata", () => { au.currentTime = T[n]; }, { once: true }); }
      au.dataset.want = "1"; au.play().catch(() => {});
      box.scrollIntoView({ block: "nearest" });
    }));
  }
  const { icon, BIG, CARDS, TIP } = window.LV;
  // ---------- Play by play: Beethoven, Symphony No. 5, movement 1 (Adam's walk-through, moved from adambsilverman.com) ----------
  // one recording (assets/audio/forms/beethoven5-i.mp3); each passage plays [start, end] of it (times found by matching Adam's 16 clips)
  const B5 = [
    ["h", "The exposition"],
    ["p", "The exposition is the first section of a sonata form movement and “exposes” the main musical themes, beginning in the key that gives the music its title. In this case, the music begins in C minor and the primary theme is heard."],
    ["x", 1, 0, 28.11, "Primary theme, C minor"],
    ["p", "This primary theme leads to a transition. Transitional music in a sonata movement tends to be less “shapely” than a melodic theme, relying more on scales and arpeggios, fragments and gestures. Transitions also include the key change. In this case, the music moves from the home key to a strange chord (remember it… this will be important again in about 5 minutes): Adim7/C."],
    ["x", 2, 28.11, 37.46, "Transition to Adim7/C"],
    ["p", "So, what is the function of Adim7/C? In C minor, it sounds like a transformation of our tonic chord since it has a tonic bass note (a common-tone dim7 chord?). It could function as a secondary leading-tone chord, and the most likely candidate would be vii°⁶₅/V, which would be spelled as F♯dim7/C. This is an enharmonic variant of that — the same sound, but spelled differently."],
    ["p", "Since we have the notation, we know that it’s an Adim7/C, but a listener with no score isn’t privy to that information. The notation shows that the Adim7/C indeed leads us to the correct place: it is vii°7/V in the key of E♭ major. This relative major key — our secondary key — is the common modulation for the exposition of a minor-mode sonata form."],
    ["p", "The secondary theme that follows is lyrical in nature, which is also common in sonata form movements."],
    ["x", 3, 37.46, 59.72, "Secondary theme, E♭ major"],
    ["p", "It moves quickly to the closing theme (sometimes at this point there may be a “closing group,” or series of themes)."],
    ["x", 4, 59.72, 77.77, "Closing theme"],
    ["h", "The exposition repeated"],
    ["p", "At this point, the exposition is repeated. Sometimes in a sonata form there is a tonal transition added at this point to set up the return of the original key. This piece has a special feature, though; since the first notes of its famous motive are common to both C minor and E♭ chords, the transition is already smooth."],
    ["p", "But that’s not how it progresses at the end of the repeat of the exposition."],
    ["x", 5, 155.13, 158.11, "End of the repeated exposition"],
    ["h", "The development"],
    ["p", "Beethoven moves to the development section by shifting these same notes up a third, and using them as part of a C7 chord, beginning the development in yet a third key: F minor. From a thematic standpoint, the development begins entirely based around the primary theme."],
    ["x", 6, 158.11, 168.14, "Development begins, F minor"],
    ["p", "And then moves to C minor."],
    ["x", 7, 168.14, 173.60, "C minor"],
    ["p", "And then to G minor."],
    ["x", 8, 173.60, 176.06, "G minor"],
    ["p", "At this point, a grand crescendo begins, continuing in the key of G minor…"],
    ["x", 9, 176.06, 188.94, "Crescendo in G minor"],
    ["p", "…eventually culminating with the return of the secondary theme, now in a more forceful guise (and in the minor mode). This theme dominates the next section, progressing in a reverse-circle-of-fifths to pass through several keys: G minor, C minor and F minor, then side-stepping via an enharmonic shift to F♯ minor…"],
    ["x", 10, 188.94, 220.11, "Secondary theme through G, C, F and F♯ minor"],
    ["p", "…settling on a D major triad, moving through an outburst on that chord, and finally settling quietly on a Bdim7 chord, which functions now as vii°7 in the original key of C minor."],
    ["x", 11, 220.11, 237.74, "D major, then Bdim7 (vii°7 in C minor)"],
    ["h", "The recapitulation"],
    ["p", "The recapitulation brings back the primary theme, almost exactly the same as it was before (this piece has an intriguing digression – a small oboe “cadenza” has been inserted where there was none before)."],
    ["x", 12, 237.74, 266.16, "Primary theme returns, with the oboe cadenza"],
    ["p", "The transition in the recapitulation is always a pivotal point in the sonata form. Remember: this was the point in the exposition when a modulation occurred, bringing the music to its secondary key. But in the recapitulation, both themes are in the same key."],
    ["p", "Because of this, many sonata form movements have an interesting “feint” at this point, using harmonies that sound like they are modulating, but that in fact return to the primary key."],
    ["x", 13, 266.16, 280.97, "The transition in the recapitulation"],
    ["p", "And, as the excerpt shows, this music is just like what we had before (the piano transcription has some textural differences, but the melody and harmony are identical)."],
    ["p", "But examine that last chord… what originally was Adim7/C is now spelled as F♯dim7/C. These two chords are enharmonically the same; remember that this chord in the exposition had a dual “meaning” – it could have been used as a leading-tone chord to G (V in the primary key), but instead was used as the leading-tone chord to B♭ (V in the secondary key)."],
    ["x", 14, 280.97, 284.29, "F♯dim7/C moves to G/B"],
    ["p", "Here in the recapitulation, the dim7 chord progresses to G/B, which is the dominant chord in the primary key. The music is staying in C minor…"],
    ["p", "…or so we expected! Beethoven decided at this point to not only maintain the primary key’s tonic, but also the secondary theme’s mode. The music actually progresses in C major."],
    ["x", 15, 284.29, 324.31, "Secondary theme in C major"],
    ["p", "And this brings the symphony to (what sounds like) a conclusion."],
    ["p", "But the music actually continues for quite a bit more, back in the key of C minor, leading to an emphatic conclusion."],
    ["x", 16, 324.31, 409.70, "Coda, C minor"],
  ];
  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  // ?sonata=about shows only the text and chart, ?sonata=b5 only the walk-through (MTC 501 13.5 embeds the step twice, with a video between)
  const SONATA_PART = (() => { try { return new URLSearchParams(location.search).get("sonata") || ""; } catch (e) { return ""; } })();
  function b5HTML(alone) {
    return `<style>.b5-box p{margin:0 0 .9em}.b5-box h4{margin:1.4em 0 .5em}.b5-box .b5-fig{margin:.4em 0 1.1em}</style><section class="b5-box">${alone ? "" : "<h3>Play by play: Beethoven, Symphony No. 5, movement 1</h3>"}
      <p>The first movement of Beethoven’s Symphony No. 5 is a great example of the classic structure of sonata form. Let’s begin by enjoying the whole thing before delving deeply into how this piece embodies that form so well.</p>
      <audio controls preload="none" class="b5-audio" src="assets/audio/forms/beethoven5-i.mp3" aria-label="Beethoven, Symphony No. 5 in C minor, movement 1 (whole movement)" style="width:100%"></audio>
      ${B5.map(([k, a, t0, t1, cap]) => k === "h" ? `<h4>${a}</h4>` : k === "p" ? `<p>${a}</p>`
        : `<figure class="lfig b5-fig"><img data-lb="1" loading="lazy" src="assets/img/beethoven5-i/${String(a).padStart(2, "0")}.png" width="1240" style="max-width:100%;height:auto;display:block;margin:0 auto" alt="Beethoven, Symphony No. 5, movement 1, piano transcription: ${cap}"><figcaption><button type="button" class="play b5-play" data-t0="${t0}" data-t1="${t1}" aria-pressed="false">▶ Play ${mmss(t0)}–${mmss(t1)}</button> ${cap}</figcaption></figure>`).join("")}</section>`;
  }
  function b5Wire(root) {
    const box = root.querySelector(".b5-box"); if (!box || box.dataset.wired) return; box.dataset.wired = 1;
    const au = box.querySelector(".b5-audio"), btns = [...box.querySelectorAll(".b5-play")];
    let stop = null, on = null;
    const reset = () => { btns.forEach(b => { b.setAttribute("aria-pressed", "false"); b.textContent = b.textContent.replace(/^■ Stop/, "▶ Play").replace(/^■/, "▶"); }); on = null; stop = null; };
    const label = (b, playing) => { b.setAttribute("aria-pressed", String(playing)); b.textContent = (playing ? "■ Stop " : "▶ Play ") + b.textContent.replace(/^(▶ Play|■ Stop) /, ""); };
    const check = () => { if (stop != null && au.currentTime >= stop) { au.pause(); if (on) label(on, false); reset(); } };
    au.addEventListener("timeupdate", check); setInterval(() => { if (!au.paused) check(); }, 20);   // timeupdate alone fires only about every 0.25 s
    au.addEventListener("pause", () => { if (on && (stop == null || au.currentTime < stop - 0.3)) { label(on, false); on = null; stop = null; } });
    btns.forEach(b => b.addEventListener("click", () => {
      if (on === b && !au.paused) { au.pause(); return; }
      if (on) label(on, false);
      on = b; stop = +b.dataset.t1 - 0.1; label(b, true);
      const go = () => { au.currentTime = +b.dataset.t0; au.play().catch(() => {}); };
      if (au.readyState >= 1) go(); else { au.preload = "auto"; au.addEventListener("loadedmetadata", go, { once: true }); au.load(); }
    }));
  }
  // Sonata form at a glance: sections, parts, and the keys in a major-key and a minor-key movement (drawn, so it follows the page theme)
  function sonataChart() {
    const pw = 52.5, ex = [0, 1, 2, 3].map(i => 82 + i * (pw + 4)), rc = ex.map(x => x + 374), c = x => x + pw / 2;
    const box = (x, y, w, h, opt, acc) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${acc ? "var(--c, #c0392b)" : "none"}" fill-opacity="${acc ? .14 : 1}" stroke="${acc ? "var(--c, #c0392b)" : "currentColor"}" stroke-opacity="${acc ? 1 : .55}" stroke-width="${acc ? 2 : 1.25}"${opt ? ' stroke-dasharray="4 3"' : ""}/>`;
    const tx = (x, y, w, size = 13, bold) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}"${bold ? ' font-weight="700"' : ""}>${w}</text>`;
    const two = (x, y, a, b) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="11.5"><tspan x="${x}">${a}</tspan><tspan x="${x}" dy="14">${b}</tspan></text>`;
    const secs = [[24, 52, "Intro", 1], [82, 222, "Exposition"], [310, 140, "Development"], [456, 222, "Recapitulation"], [684, 52, "Coda", 1]];
    const parts = [["First", "theme"], ["Tran-", "sition"], ["Second", "theme"], ["Closing", "theme"]];
    const keyRow = (y, label, intro, e, d, r, coda) => `<line x1="24" x2="736" y1="${y - 18}" y2="${y - 18}" stroke="currentColor" stroke-opacity=".25"/><text x="24" y="${y - 24}" font-size="11.5" font-weight="700" opacity=".7">${label}</text>`
      + tx(50, y, intro) + e.map((v, i) => tx(c(ex[i]), y, v)).join("") + tx(352, y, d[0]) + tx(424, y, d[1]) + r.map((v, i) => tx(c(rc[i]), y, v)).join("") + tx(710, y, coda);
    return `<figure class="lfig" style="margin:14px 0"><svg viewBox="0 40 760 262" role="img" aria-labelledby="sfT" style="width:100%;max-width:760px;color:var(--ink,#222);font-family:inherit" fill="currentColor"><title id="sfT">Sonata form: introduction (optional), exposition (first theme in the tonic, transition, second theme and closing theme in the dominant, or the relative major in minor), development (themes in fragments through various keys, retransition over a dominant pedal), recapitulation (everything in the tonic) and coda (optional, final V–I cadences).</title>
      ${secs.map(([x, w, n, o]) => box(x, 52, w, 32, o) + tx(x + w / 2, 73, n, 13, 1)).join("")}
      ${box(24, 92, 52, 40, 1)}${two(50, 109, "slow", "tempo")}
      ${parts.map(([a, b], i) => box(ex[i], 92, pw, 40, 0, i === 2) + two(c(ex[i]), 109, a, b) + box(rc[i], 92, pw, 40, 0, i === 2) + two(c(rc[i]), 109, a, b)).join("")}
      ${box(310, 92, 84, 40)}${two(352, 109, "Themes in", "fragments")}${box(398, 92, 52, 40)}${two(424, 109, "Retran-", "sition")}
      ${box(684, 92, 52, 40, 1)}${two(710, 109, "Final", "V–I")}
      ${keyRow(184, "Keys in a major-key movement", "→ V", ["I", "I → V", "V", "V"], ["various", "V pedal"], ["I", "I", "I", "I"], "I")}
      ${keyRow(238, "Keys in a minor-key movement", "→ V", ["i", "i → III", "III", "III"], ["various", "V pedal"], ["i", "i", "i", "i"], "i")}
      <text x="24" y="274" font-size="11.5" opacity=".7">Dashed boxes are optional. The exposition is usually repeated.</text>
      <text x="24" y="292" font-size="11.5" opacity=".7">Highlighted: the second theme, first in a new key, then in the tonic.</text></svg></figure>`;
  }
  const lesson = { intro: { kick: "The shape of a piece", html: "<p>Form is the shape of a piece over time: which sections come back, which are new, and in what order. Listeners rely on it to know where they are, and composers and songwriters use it to balance repetition, which makes music familiar, with contrast, which keeps it interesting.</p><p>The lesson moves from small forms (binary, ternary and strophic) to larger ones, including sonata form, and then to the verses, choruses and bridges of popular songs. Letters such as A and B label the sections.</p>" }, steps: [
    { title: "Binary and rounded binary", kick: "Two parts", render: () => `${BIG("map", `<b>Binary form</b> has two contrasting sections, A and B.`)}<p>A introduces an idea; B contrasts and usually ends more decisively. Each section is usually repeated: <b>||: A :||: B :||</b>. It's common in Baroque dances (minuet, allemande) and in European and American folk music, which may repeat differently (for instance, looping the whole tune with only the second part repeated, varying ornaments and octaves each time).</p>
      <figure class="lfig"><img src="assets/img/Nancy%20Blevins.png" alt="Nancy Blevins, a fiddle tune in D major in cut time, 14 bars. Part A is bars 1 to 6, mostly in the upper register; part B, bars 7 to 14, is in a low register and is enclosed in repeat signs. Note: repeat entire tune again and again." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">
      <figcaption><b>Simple binary:</b> <i>Nancy Blevins</i>, a traditional old-time fiddle tune. A (bars 1–6) and a contrasting, lower B (bars 7–14, repeated); players loop the whole tune again and again. Listen for the change of register at B, and notice that A never comes back inside the tune.</figcaption></figure>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/76zNOeTh6Lg" title="Nancy Blevins performance (YouTube)" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>

      <p><b>Rounded binary</b> returns to the A material at the end of B: <b>||: A :||: B A′ :||</b>, with B usually shorter. It bridges binary and ternary forms and is common in Classical music. Its essential features:</p>
      <ul><li>a first part that is repeated, then a second part (the contrasting “digression” plus the return), also repeated;</li><li>an <b>open cadence</b> at the end of the digression;</li><li>the <b>a</b> melody both starting and ending the piece.</li></ul>
      <figure class="lfig"><img src="assets/img/Mozart%20-%20Quartet%20minuet.png" alt="Menuetto, Allegretto, in D minor, 3/4: the first violin part. The first section, about ten bars, ends with repeat signs. The second section wanders through other keys, comes to rest on an open cadence on A, then brings back the opening melody, marked forte, and ends with repeat signs." loading="lazy" style="width:100%;height:auto;background:#fff;border-radius:8px">
      <figcaption><b>Rounded binary:</b> Mozart, String Quartet in D minor, K. 421, Menuetto (first violin). ||: A :||: B (a digression through other keys, ending on an open half cadence on A) then A′ (the opening melody returns, forte) :||.</figcaption></figure>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/03cxqYUY10s?start=860&amp;end=957" title="Mozart String Quartet in D minor, K. 421, Menuetto (YouTube)" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      <p class="small">The clip plays just the Menuetto (14:20–15:57).</p>` },
    { title: "Ternary and strophic", kick: "Three parts, many verses", render: () => `${BIG("map", `<b>Ternary form</b> has three parts, typically A, B and a return to A (||: A :||: B :||: A :||); ABC also counts.`)}<p><b>Simple ternary</b> divides a piece or section with one phrase or phrase pair per part. <b>Compound ternary</b> has larger sections, as in a <b>minuet and trio</b> (da capo form): often both minuet and trio are rounded binaries, and “M.D.C.” (menuetto da capo) brings back the whole minuet as the third part.</p>
      <p><b>Strophic form</b> (AAA) uses the same music for every verse: folk songs, hymns, ballads. Each verse of a hymn is often a period or double period.</p>
      <p><b>32-bar song form</b> (AABA) is a variant of rounded binary with one 8-bar phrase per section: A (main theme), A (repeated), B (the <b>bridge</b> or <b>middle eight</b>, contrasting and ending with a half cadence), A. It's common in early 20th-century American popular song and in jazz standards.</p>` },
    { title: "Minuet and trio", kick: "Larger forms built from small ones", render: () => `${BIG("layers", `Larger forms build long movements out of the small ones: repeated and returning sections, contrasting episodes, or a theme transformed again and again.`)}
      <p><b>Minuet and trio</b> is a ternary (A–B–A) form, the usual third movement of a Classical symphony, sonata or string quartet. A <b>minuet</b> in binary form is followed by a <b>trio</b>, also binary, and then the minuet again (da capo). Each part usually has two repeated phrases, and the trio contrasts in texture, key or instrumentation. Later composers often replaced the minuet with a <b>scherzo</b>: the same structure, quicker and more playful. More: <a href="https://elliotthauser.com/openmusictheory/minuet.html" target="_blank" rel="noopener">Open Music Theory, “Minuet and trio”<span class="sr-only"> (opens in a new tab)</span></a>.</p>` },
    { title: "Rondo", kick: "A refrain between episodes: Für Elise", after: (root) => feWire(root), render: () => `<p><b>Rondo</b> alternates a main theme (A) with contrasting <b>episodes</b> (B, C…): ABACA or ABACABA. The returning A gives familiarity and the episodes give variety, usually with new keys and characters; the returns of A may be shortened. Rondos are common as light or final movements.</p>
      <p>Beethoven's <i>Für Elise</i> (WoO 59) is a well-known five-part rondo, A B A C A. The chart is colored like the score: <b>yellow</b> for A, <b>green</b> for B, <b>blue</b> for C. Click a section to hear it from its start; while the music plays, the score shows just the systems of the section playing. <b>Show the whole score</b> opens all of it.</p>
      ${feHTML(FE)}
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Bars</th><th scope="col">Section</th><th scope="col">Key</th><th scope="col">What happens</th></tr></thead><tbody>${FE.s.map(([l, b, k, t, f, e, w], n) => `<tr><td style="white-space:nowrap">${b.replace("bars ", "")}</td><td><b>${l}</b>${n === 1 ? " (first episode)" : n === 3 ? " (second episode)" : n ? "" : " (theme)"}</td><td>${k}</td><td>${w}</td></tr>`).join("")}</tbody></table></div>` },
    { title: "Through-composed", kick: "New music all the way", render: () => `<p><b>Through-composed</b> music (ABCD…) is continuous, with new material in each section and no sections repeated. It suits songs and pieces whose text or mood keeps changing. Schubert's <i>Erlkönig</i> is a classic example: the music follows the story's narrative without repeating sections. Through-composed doesn't mean “without form”; its sections just don't repeat and transform the way the other forms do.</p>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/m0Wwr582RGs?rel=0" title="Schubert, Erlkönig (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` },
    { title: "Theme and variations", kick: "One tune, transformed: Mozart", after: (root) => feWire(root), render: () => `<p><b>Theme and variations</b> states a theme (A) and then a series of variations (A¹, A², A³…), each changing it in some way, such as rhythm, harmony or instrumentation, while keeping it recognizable. Perhaps the best-known Classical set is Mozart's Twelve Variations on “Ah, vous dirai-je, maman” (K. 265), the tune of “Twinkle, Twinkle, Little Star.” Notice that:</p>
      <ul><li>the theme is in rounded binary form, and so is every variation;</li><li>they are <b>sectional variations</b>: each ends with a closed cadence. Older, Baroque <b>continuous variations</b> flow together as a connected set, often melodies over a repeating bass (a ground bass) whose statements may end on open cadences, as in Corelli's <a href="https://youtu.be/VHRdFILo_Yw" target="_blank" rel="noopener"><i>La Folia</i><span class="sr-only"> (video, opens in a new tab)</span></a>.</li></ul>
      <p>Follow the whole set below. The chart is colored like the score: <b>yellow</b> for the theme, then <b>green</b> and <b>blue</b> in turn for the variations. Click a variation to hear it from its start; while the music plays, the score shows just that variation. <b>Show the whole score</b> opens all of it. For a video performance, <a href="https://www.youtube.com/watch?v=NO-ecxHEPqI" target="_blank" rel="noopener">watch it on YouTube<span class="sr-only"> (opens in a new tab)</span></a>.</p>
      ${feHTML(MZ)}
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Section</th><th scope="col">Key</th><th scope="col">What changes</th></tr></thead><tbody>${MZ.s.map(([l, sub, k, , , , w], n) => `<tr><td style="white-space:nowrap"><b>${n ? "Var. " + l : l}</b>${sub && n ? ` <i>${sub}</i>` : ""}</td><td>${k}</td><td>${w}</td></tr>`).join("")}</tbody></table></div>` },
    { title: "Fugue", kick: "Contrapuntal forms: Bach", after: (root) => feWire(root), render: () => `<p><b>Contrapuntal forms</b> are built on <b>counterpoint</b>, independent melodic lines (voices) of equal importance, unlike a melody with accompaniment. Especially associated with the Baroque, they usually begin with a <b>subject</b> stated alone and then add voices and <b>episodes</b>, using devices such as:</p>
      <ul><li><b>Stretto</b>: overlapping entries; a new voice enters with the subject before the previous voice has finished it.</li><li><b>Modulation</b>: the music moves through a series of keys, usually returning to the home key at the end.</li><li><b>Layering</b>: the subject set against itself or other material, in canon (at the same pitch or transposed), against a <b>countersubject</b>, over a pedal point, in sequence and so on.</li></ul>
      <p>These pieces have their own names: the <b>fugue</b>, a Baroque form whose influence runs through 20th-century music, the <b>invention</b>, and improvisatory forms like the organ <b>prelude</b>. Fugues and their relatives tend to be through-composed or episodic, but many contrapuntal pieces are arranged in sectional patterns such as binary or ternary.</p>
      <p>Follow a whole fugue: Bach's Fugue in C minor from Book I of <i>The Well-Tempered Clavier</i> (BWV 847), in three voices. Every entry of the subject is <b>yellow</b>, the episodes between them are <b>green</b>, and the closing coda is <b>blue</b>. The first four sections, three entries and a short bridge, make up the <b>exposition</b>. An <b>episode</b> is a passage between entries where no voice plays the whole subject. Episodes usually spin out short fragments of the subject (or its countersubject) in <b>sequence</b>, the same little figure repeated a step higher or lower, and they <b>modulate</b>, carrying the music to the key of the next entry. To tell which is playing, listen for the subject's head: an entry starts with the subject's recognizable opening (here the quick C–B–C turn and the drop to G) and states the whole tune, about two bars, in one voice and one clear key. An episode has only pieces of it, passed between the voices and repeated at new pitch levels, and the music feels on the move rather than settled in a key. Click any section to hear it; while the music plays, the score shows just that part, and the line under the player names the voice and key of each entry.</p>
      ${feHTML(BACH)}
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Bars</th><th scope="col">Section</th><th scope="col">Voice and key</th><th scope="col">What happens</th></tr></thead><tbody>${BACH.s.map(([l, sub, k, , , , w, , b]) => `<tr><td style="white-space:nowrap">${b}</td><td><b>${l}</b></td><td>${sub || "—"}</td><td>${w}</td></tr>`).join("")}</tbody></table></div>
      <p>Sonata form, the largest of the Classical forms, has a step of its own next.</p>` },
    { title: "Sonata form", kick: "Exposition, development, recapitulation", after: (root) => b5Wire(root), render: () => SONATA_PART === "b5" ? b5HTML(true) : `<p>Over the centuries, the word “sonata” has meant many different things, but <b>sonata form</b> almost always means one thing: the plan of a single movement, as composers of the Classical period used it (roughly from Mozart’s birth in 1756 to Beethoven’s death in 1827).</p>
      <p>A Classical sonata (for one or two instruments) or symphony (for orchestra) has several movements, usually three or four. Normally only the first is in sonata form.</p>
      <p>A sonata-form movement has three main sections, sometimes preceded by a slow introduction and followed by a coda:</p>
      <ul>
      <li><b>Introduction (optional).</b> Some movements, especially first movements of symphonies, begin with a slow introduction. It usually avoids stating the first theme and often ends on V, so that the exposition begins with a strong arrival on the tonic.</li>
      <li><b>Exposition.</b> Presents two contrasting themes (or <b>theme groups</b>, since each area can hold several ideas; a few sonatas even use the same theme for both). The themes usually differ in character: the first is often assertive and rhythmically driven, the second more lyrical and song-like. The first theme is in the tonic. A modulating <b>transition</b> leads to the second theme in a new key: the dominant in a major key, the relative major in a minor key. A closing theme confirms the new key, and the exposition is usually repeated.</li>
      <li><b>Development.</b> Fragments and recombines the themes, moves through keys other than the tonic, and often shifts between major and minor with increased dissonance. It often ends with a <b>retransition</b> over a dominant pedal: the bass holds or repeats scale degree 5 while the harmony and texture above it build tension, so the return of the tonic and the first theme is strongly anticipated.</li>
      <li><b>Recapitulation.</b> Restates the exposition with changes. The first theme returns in the tonic; the transition is altered so that it does not modulate, and the second theme also returns in the tonic, resolving the key contrast of the exposition.</li>
      <li><b>Coda.</b> An optional closing section that confirms the tonic through repeated authentic cadences (V–I), a tonic pedal in the bass, fragments of the first theme, and final statements of the tonic chord.</li>
      </ul>
      ${sonataChart()}
      <p>Composers frequently depart from this outline.</p>
      ${SONATA_PART === "about" ? "" : b5HTML()}` },
    { title: "Popular song sections", kick: "Verse, chorus, bridge…", render: () => `<div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Section</th><th scope="col">Role</th></tr></thead><tbody>${POP.map(([d, a]) => `<tr><td><b>${a}</b></td><td>${d}</td></tr>`).join("")}</tbody></table></div>
      <p>A song may have a refrain or a chorus, and some have both. The intro and link often use the same music.</p>` },
    { title: "Larger units in songs", kick: "Repeating groups of sections", render: () => `${BIG("repeat", `Pop songs usually group sections into larger repeating units.`)}<p>A typical plan: intro; verse – pre-chorus – chorus; verse – pre-chorus – chorus; link – bridge; chorus – outro. Some songs open with the chorus before the first verse.</p>
      <p>Very few songs have every section type; a song that does might add a post-chorus (often a vamp on the chorus's first chords), an instrumental link and a bridge on dominant harmony. Some songs are <b>through-composed</b>, developing continuously without repeating sections.</p>` },
    { title: "Form patterns", kick: "All the plans in one place", render: () => `${BIG("repeat", `Letters stand for sections: the same letter means the same music, a prime (A′) means a varied return, and ||: :|| are repeat signs.`)}
      <div class="ltable-wrap"><table class="ltable"><thead><tr><th scope="col">Form</th><th scope="col">Plan</th><th scope="col">What to listen for</th></tr></thead><tbody>${[
        ["Binary", "||: A :||: B :||", "two contrasting parts, each repeated; A doesn't come back"],
        ["Rounded binary", "||: A :||: B A′ :||", "B is a short digression ending on an open cadence, then A returns"],
        ["Ternary", "A B A", "a complete, contrasting middle section, then a full return of A"],
        ["Compound ternary", "minuet – trio – minuet", "each part is itself binary or rounded binary"],
        ["Strophic", "A A A …", "the same music for every verse of the text"],
        ["32-bar song form (AABA)", "A A B A", "an 8-bar tune twice, an 8-bar bridge, the tune again"],
        ["Verse–chorus", "verse – chorus – verse – chorus – (bridge) – chorus", "the chorus repeats words and music; verses change words"],
        ["Rondo", "A B A C A (or A B A C A B A)", "a refrain that keeps returning between contrasting episodes"],
        ["Theme and variations", "A A′ A″ A‴ …", "one theme, changed each time (melody, harmony, rhythm or texture)"],
        ["Through-composed", "A B C D …", "new music throughout, with little or no return"],
        ["Sonata form", "exposition – development – recapitulation", "two key areas, a development, then both themes in the home key"]].map(([f, p, w]) => `<tr><td><b>${f}</b></td><td>${p}</td><td>${w}</td></tr>`).join("")}</tbody></table></div>` },
    { title: "Quick check", kick: "Before the drills", render: (H) => H.check("Which form is this? ||: A :||: B A′ :||", "Rounded binary", ["Binary", "Ternary", "Rondo"], "The A material returns at the end of the second part.") + H.check("A B A C A:", "Rondo", ["Ternary", "Theme and variations", "Strophic"], "A main theme alternating with episodes.") + H.check(SONATA[6][0], SONATA[6][1], SONW.filter(x => x !== SONATA[6][1]).slice(0, 3), "The retransition prepares the recapitulation.") + H.check("A transitional passage connecting the verse to the chorus:", "Pre-chorus", ["Bridge", "Post-chorus", "Link"], "It often builds tension toward the chorus.") },
  ] };

  return {
    key: "silverapps-forms-v1", lesson, make, reference,
    modes: [{ id: "scheme", kicker: "Name the form" }, { id: "sonata", kicker: "Sonata & larger forms" }, { id: "pop", kicker: "Song sections" }],
    topics: [],
  };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [{"s": 1, "q": "In simple binary form, ||: A :||: B :||, does A come back at the end?", "a": "No: A doesn't return", "w": ["Yes, always", "Only in minor keys", "Only if B is short"], "hint": "If A comes back inside B, the form has another name.", "why": "Binary is two contrasting parts. A returning at the end of B makes it rounded binary."}, {"s": 1, "q": "In rounded binary, how does the digression (B) usually end?", "a": "on an open cadence, such as a half cadence", "w": ["on a perfect authentic cadence in the home key", "without any cadence", "on the same chord it started on"], "hint": "It sets up the return of A.", "why": "The open cadence at the end of the digression leads into A′."}, {"s": 2, "q": "A hymn uses the same music for every verse. That's…", "a": "strophic form (AAA)", "w": ["through-composed", "ternary", "rondo"], "hint": "Folk songs and ballads work this way too.", "why": "Strophic form repeats the same music for each verse of text."}, {"s": 2, "q": "In 32-bar song form (AABA), what is the B section usually called?", "a": "the bridge (or middle eight)", "w": ["the chorus", "the coda", "the exposition"], "hint": "It's contrasting and usually ends with a half cadence.", "why": "A A B A: the 8-bar bridge contrasts, then A returns."}, {"s": 4, "q": "ABACABA is a…", "a": "rondo", "w": ["theme and variations", "strophic song", "compound ternary"], "hint": "A main theme alternates with contrasting episodes.", "why": "Rondo: A keeps returning between episodes B and C."}, {"s": 5, "q": "An art song that follows a story with no repeated sections is…", "a": "through-composed", "w": ["strophic", "binary", "rounded binary"], "hint": "ABCD…", "why": "Through-composed music doesn't repeat sections; that's still a form."}, {"s": 8, "q": "In a major-key sonata form, what key is the second theme in during the exposition?", "a": "the dominant", "w": ["the tonic", "the subdominant", "the parallel minor"], "hint": "In minor, it's usually the relative major.", "why": "Exposition: first theme in the tonic, transition, second theme in the dominant."}, {"s": 8, "q": "In the recapitulation, the second theme returns in…", "a": "the home key", "w": ["the dominant", "a new key", "the relative minor"], "hint": "That's the big difference from the exposition.", "why": "Both themes come back in the tonic."}, {"s": 9, "q": "What's the difference between a refrain and a chorus?", "a": "A refrain is a short repeated line at the end of each verse; a chorus is its own section", "w": ["They're the same thing", "A chorus has different lyrics each time", "A refrain is always instrumental"], "hint": "Check the song-section table.", "why": "A refrain lives inside the verse; a chorus is a separate recurring section, usually the main hook."}, {"s": 9, "q": "A contrasting section, usually heard once before familiar material returns, is the…", "a": "bridge", "w": ["verse", "pre-chorus", "outro"], "hint": "It's the B of AABA, too.", "why": "The bridge contrasts and then leads back."}, {"s": 1, "q": "||: A :||: B A′ :|| is…", "a": "rounded binary", "w": ["simple binary", "ternary", "rondo"], "hint": "A comes back at the end of the second part.", "why": "Rounded binary returns to A's material at the end of B."}, {"s": 1, "q": "Simple binary form is common in…", "a": "Baroque dances and folk tunes", "w": ["Classical first movements", "fugues", "through-composed art songs"], "hint": "Minuets, allemandes, fiddle tunes.", "why": "Binary is typical of Baroque dances and of folk music."}, {"s": 2, "q": "A minuet and trio ending with “M.D.C.” is an example of…", "a": "compound ternary form", "w": ["simple binary form", "strophic form", "sonata form"], "hint": "Each part is itself a binary form.", "why": "Minuet – trio – minuet, with larger sections, is compound ternary."}, {"s": 2, "q": "In 32-bar song form (AABA), the B section usually ends with…", "a": "a half cadence", "w": ["a perfect authentic cadence", "a deceptive cadence", "a plagal cadence"], "hint": "It has to lead back to A.", "why": "The bridge contrasts and ends open, on a half cadence."}, {"s": 6, "q": "How are sectional variations different from Baroque continuous variations?", "a": "the theme and each new version are complete and end closed", "w": ["they have no theme", "they use a repeating bass line", "they change key every time"], "hint": "Continuous variations run over a ground bass.", "why": "Sectional variations are self-contained units; continuous ones flow over a repeating bass."}, {"s": 7, "q": "Fugues, inventions and organ preludes are…", "a": "contrapuntal forms", "w": ["strophic forms", "rondo forms", "binary dances"], "hint": "Independent lines added to a subject.", "why": "They present a subject and add independent lines: contrapuntal forms."}, {"s": 8, "q": "In a minor-key sonata form, the exposition's second theme is usually in…", "a": "the relative major", "w": ["the dominant minor", "the parallel major", "the subdominant"], "hint": "Major-key pieces go to the dominant instead.", "why": "In minor the second theme area is usually the relative major."}, {"s": 8, "q": "What leads from the development back to the tonic?", "a": "the retransition", "w": ["the transition", "the coda", "the introduction"], "hint": "Re-, as in returning.", "why": "The retransition prepares the return of the home key for the recapitulation."}, {"s": 9, "q": "A passage that connects the verse to the chorus, often building tension, is the…", "a": "pre-chorus", "w": ["post-chorus", "link", "bridge"], "hint": "It comes before the chorus.", "why": "The pre-chorus links verse to chorus and builds toward it."}, {"s": 9, "q": "A brief connecting passage, often instrumental, between larger sections is a…", "a": "link", "w": ["refrain", "pre-chorus", "coda"], "hint": "Short and connecting.", "why": "A link connects larger sections; it often shares music with the intro."}, {"s": 10, "q": "Which plan is typical of a pop song?", "a": "intro; verse–pre-chorus–chorus; verse–pre-chorus–chorus; bridge; chorus–outro", "w": ["A A B A, with an 8-bar bridge", "exposition – development – recapitulation", "A B A C A B A"], "hint": "Sections grouped into larger repeating units.", "why": "Pop songs repeat verse–pre-chorus–chorus units, then a bridge and a final chorus."}, {"s": 10, "q": "A post-chorus is often…", "a": "a vamp on the chorus's first chords", "w": ["a second bridge", "a key change", "a spoken introduction"], "hint": "It extends the chorus.", "why": "The post-chorus extends the chorus, often repeating a hook over its opening chords."}, {"s": 11, "q": "In form letters, what does a prime (A′) mean?", "a": "a varied return of A", "w": ["a brand-new section", "a repeat sign", "the first ending"], "hint": "Same letter, small change.", "why": "The same letter means the same music; a prime marks a varied version."}, {"s": 11, "q": "A A′ A″ A‴ … describes…", "a": "theme and variations", "w": ["rondo", "strophic form", "rounded binary"], "hint": "One theme, changed each time.", "why": "Each prime is the theme changed again: theme and variations."}];
