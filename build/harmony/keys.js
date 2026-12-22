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
