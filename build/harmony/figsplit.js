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
  const SEVENTH_FIG = { title: "Figures for seventh chords", kick: "7, 6-5, 4-3, 4-2", render: (H, k, U) => `<p>Seventh chords are figured the same way: count up from the bass. With four notes there are more intervals to show, so figures name only the <b>essential</b> ones, the intervals that tell you the position.</p>`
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
      <p>To play or spell a chord symbol, start from the root and build the 3rd and 5th the quality calls for. The root doesn't have to be the lowest note you play, but for now, put it on the bottom. (A slash in a symbol, like ${C("C/E")}, names a different bass note; that comes in the <a href="inversions-and-figures-lesson.html">Inversions and Figures</a> lesson.)</p>`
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
      <p>You'll meet the different kinds of non-chord tones (passing tones, neighbor tones and more) later, in <a href="harmonization-lesson.html">Harmonization</a>.</p>`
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
      <p>Notice the pattern. When the melody note is the <b>root</b> or the <b>5th</b>, you can switch the chord between major and minor and the melody note stays put (F to Fm only changes A to A♭). When it's the <b>3rd</b>, the root moves instead: C is the minor 3rd of A minor and the major 3rd of A♭ major. The same works for any melody note: E, for example, fits C and C♯m (as the 3rd), E and Em (as the root), and A and Am (as the 5th).</p>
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
      ${tbl("Seventh-chord symbols (click a chord to hear it)", ["Symbol", "Means", "Notes"], [["△7", `${C("C△7")} (or ${C("Cmaj7")})`, "C major seventh", "C–E–G–B"], ["7", C("C7"), "C dominant seventh", "C–E–G–B♭"], ["m7", `${C("Cm7")} (or ${C("C–7")})`, "C minor seventh", "C–E♭–G–B♭"], ["ø7", `${C("Cø7")} (or ${C("Cm7♭5")})`, "C half-diminished seventh", "C–E♭–G♭–B♭"], ["°7", `${C("C°7")} (or ${C("Cdim7")})`, "C fully diminished seventh", "C–E♭–G♭–B𝄫"], ["mM7", C("Cm(△7)"), "C minor-major seventh", "C–E♭–G–B"], ["+7", C("C+7"), "C augmented seventh", "C–E–G♯–B♭"], ["+△7", `${C("C+△7")} (or ${C("C+maj7")})`, "C augmented major seventh", "C–E–G♯–B"]].map(([q, sym, means, notes]) =>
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
      <p><b>Speed method:</b> the chords share intervals, so you can fill in several at once. Major and augmented both have a <b>major 3rd</b>; minor and diminished both have a <b>minor 3rd</b>; major, minor and sus4 all have a <b>perfect 5th</b>. Only three notes are left: the 4th of the sus4, the diminished 5th and the augmented 5th. Choose <b>Speed method</b> in the tool to work this way.</p>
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
    triads: { intro: { kick: "The building blocks of harmony", html: "<p>Triads, three-note chords built in 3rds, are the basic building blocks of harmony in almost every style you'll hear, from hymns to rock to film music. Once you can build a triad on any note and recognize its quality, you can read chord symbols, accompany a song and start writing your own progressions.</p><p>This lesson covers the four triad qualities and sus4 chords, their symbols, how to spell them step by step, how melodies use chord tones, and quick ways to identify triads.</p>" }, key: "silverapps-triads-v2", steps: [withQC(byTitle("Triads"), "tri"), byTitle("Suspended chords (sus4)"), TRIAD_SYM0, TRIAD_SPELL, TRIAD_VOICE, TRIAD_MEL, TRIAD_ONE, TRIAD_ID0],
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
    sevenths: { intro: { kick: "One more 3rd", html: "<figure class=\"lfig\"><div class=\"lvideo\"><iframe src=\"https://wcupa.hosted.panopto.com/Panopto/Pages/Embed.aspx?id=b4c2e89b-c0fa-472f-8acf-b528015b7cae&amp;autoplay=false&amp;offerviewer=true&amp;showtitle=true&amp;showbrand=false&amp;captions=true&amp;interactivity=all\" title=\"Why Seventh Chords? (video)\" loading=\"lazy\" allow=\"autoplay; fullscreen\" allowfullscreen></iframe></div><figcaption><b>Why seventh chords?</b> Start here: a short video on what a seventh adds to a chord, then work through the steps below.</figcaption></figure><p>Add one more 3rd on top of a triad and you get a seventh chord. Sevenths give harmony extra tension and color: the dominant seventh pulls strongly toward home, while major and minor sevenths give jazz and R&amp;B much of their smooth sound.</p><p>This lesson covers the common seventh-chord qualities, their symbols, how to spell them step by step and how to identify them quickly. It builds on Understanding Triads.</p>" }, key: "silverapps-sevenths-v2", steps: [withQC(byTitle("Seventh chords"), "sev"), MORE7, SEVENTH_SYM0, SEVENTH_SPELL, SEVENTH_ID0],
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
