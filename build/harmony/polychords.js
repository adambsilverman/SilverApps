(window.FAMS = window.FAMS || {}).poly = (() => {
  // ===== Polychords and "improper" slash chords (part of Chromatic Chords; with its own drills). Engine: build/harmony/engine.js =====
  // examples from Dr. Silverman's course materials (assets/img|audio/chromatic), excerpts used for educational purposes
  const CX = (f, w, h, alt, cap, aud, max) => { if (aud && !Array.isArray(aud)) { max = aud; aud = null; } return `<figure class="lfig"${max ? ` style="max-width:${max}px;margin-inline:auto"` : ""}>${aud ? `<audio controls preload="none" src="assets/audio/chromatic/${aud[0]}.mp3" aria-label="${aud[1]}" style="width:100%">This browser can't play this audio clip.</audio>` : ""}<img src="assets/img/chromatic/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="width:100%;height:auto;background:#fff">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`; };
  // a polychord symbol: upper chord over a horizontal line over the lower chord
  const PC = (top, bot) => `<span class="polysym" role="img" aria-label="${top} over ${bot}"><span>${top}</span><span>${bot}</span></span>`;

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Polychords", kick: "Two chords at once", render: (H) => `${BIG("chord", `Stack one whole chord on top of another and you get a <b>polychord</b>.`)}<p>Jazz and 20th-century concert music use them for thick, bright sonorities. The symbol puts one chord over the other with a <b>horizontal</b> line: ${PC("D", "B")} means a D triad above a B triad.</p>`
      + CX("polychords.png", 1336, 392, "Three polychords on a treble staff: D over B, F-sharp over C-sharp, and D minor over C minor. Each shows a full triad stacked above another full triad.", "Three polychords: D over B, F♯ over C♯, Dm over Cm.", ["polychords", "Three polychords"], 760)
      + `<p>The lower chord, the one with the bass, usually sounds like the root. So a polychord can also be read as one extended chord. ${PC("Am", "Bm")} gives B–D–F♯ under A–C–E: B, D, F♯, A, C, E, which is {sym:Bm11(♭9)}.</p>`
      + `<div class="callout"><b>Two kinds of slash</b>A horizontal line stacks two whole chords. A diagonal slash, as in {sym:C/E}, names one chord and its bass note.</div>`
      + H.check("What does a D-over-B polychord (D above a horizontal line, B below) tell a player?", "play a D triad above a B triad", ["play a D chord with B in the bass only", "play a D chord, then a B chord", "play D minor"], "A horizontal line stacks two complete chords. With a diagonal slash ({sym:D/B}) only the bass note B would be added.") },
    { title: "“Improper” slash chords", kick: "A bass that isn't in the chord", render: () => `${BIG("stairs", `Normally the note after a slash is a chord tone in the bass: {sym:Cm/E♭} is a first-inversion C minor.`)}<p>Lead sheets also use the slash for a bass note that <i>isn't</i> in the chord at all. Then the bass becomes the root, and the chord above supplies the upper extensions.</p>
      <p><b>Sus chords.</b> Put IV or ii over 5̂. In C major, {sym:F/G} is G–F–A–C and {sym:Dm/G} is G–D–F–A: both work as a G chord with a 7th and 9th, the 3rd replaced by a 4th or left out. You'll see them called sus9 chords.</p>
      <p><b>Pedal chords.</b> Hold one bass note (often 1̂ or 5̂) and change the chords above it. The Who's “Pinball Wizard” keeps an F♯ pedal going while the chords move over it.</p>`
      + CX("pinball-wizard-intro.png", 2152, 1167, "Guitar introduction in B minor over a repeated F-sharp bass: Bm over F-sharp, Bm add 4 over F-sharp, F-sharp 7 sus 4, F-sharp 7, F-sharp m7, E add 2 over F-sharp, Em over G, F-sharp 7, then B sus 4 resolving to B. Annotations show E resolving to D-sharp, B to A-sharp and F-sharp up to G.", "The Who, “Pinball Wizard,” introduction. Notes above the staff show where the suspended tones resolve. {sym:E(add2)/F♯} is an add2 chord with the 2 in the bass.", ["pinball-wizard-intro", "Pinball Wizard, introduction"]) },
    { title: "A chord over a pedal", kick: "dim7 over the tonic", render: () => `${BIG("stairs", `A very old version of the same idea: a fully diminished 7th built a half step below the pedal note, sounding over it.`)}<p>In the opening of Bach's Toccata in D minor, a C♯°7 (C♯–E–G–B♭) sounds over a low D. Its C♯ and E pull toward D and F, so the chord leans on the tonic it's sitting on.</p>`
      + CX("bach-toccata.png", 819, 202, "Opening bars of Bach's Toccata in D minor for organ, with the long low D in the pedals under a diminished seventh chord in the manuals.", "J. S. Bach, Toccata and Fugue in D minor, BWV 565, opening.", ["bach-toccata", "Bach, Toccata in D minor, opening"], 820) },
    { title: "Try it yourself", kick: "Find the extended chord", render: (H) => `${BIG("chord", `A polychord is one extended chord in disguise: the bottom gives the root, and everything above is a chord tone or extension.`)}<p>Treat the lower chord, or the note after a diagonal slash, as the root. Then name every note above it as a chord tone or extension.</p>`
      + H.check("F over G (polychord): an F triad over a G triad. Which extended chord is it?", "G11", ["F9", "Gm7", "G7(♭9)"], "G–B–D under F–A–C stacks to G–B–D–F–A–C: root, 3rd, 5th, 7th, 9th, 11th.")
      + H.check("{sym:C/D}: a C triad over D. Which chord is it?", "D9(sus4)", ["Dm7", "C(add9)", "D7"], "D–C–E–G: C is the 7th, E the 9th, G the 4th (11th). There's no F♯, so no 3rd: a suspended chord with a 7th and 9th.")
      + H.check("F♯ over D (polychord): an F♯ triad over a D triad. Which chord is it?", "Dmaj7(♭13)", ["D9(♭13)", "F♯m7", "D7(♯9)"], "D–F♯–A plus F♯–A♯–C♯: C♯ is a major 7th and A♯, sitting above the A, is heard as a ♭13. There's no E, so no 9th.")
      + H.check("{sym:A♯°7/B}: an A♯ diminished 7th over B. What does B–A♯–C♯–E–G contain above the root?", "major 7th, 9th, 4th and ♭13", ["3rd, 5th and 7th", "minor 7th, ♭9 and ♯11", "only a 4th and 5th"], "A♯ = major 7th, C♯ = 9th, E = 4th (11th), G = ♭13. One way to write it: B sus△9(♭13).") },
  ] };
  // ---------- drills: is it an inversion or an improper slash chord? and spell a polychord from the bottom up ----------
  const ROOTS = ["C", "D", "E", "F", "G", "A", "B♭", "E♭"];
  const notes = (H, c) => c.tones.map(H.nm).join("–");
  function make(mode, H) {
    const q = H.rnd(["M", "M", "m"]), root = H.parse(H.rnd(ROOTS)), X = H.chord(root, q);
    if (mode === "slash") {
      const inv = Math.random() < .4, bass = inv ? H.rnd(X.tones.slice(1)) : H.rnd([H.up(root, 1, 2), H.up(root, -1, q === "M" ? -2 : -2), H.up(root, 3, 5), H.up(root, 5, q === "M" ? 9 : 8)]);
      const sym = X.sym + "/" + H.nm(bass);
      return H.mc(`Is {sym:${sym}} an inversion or an “improper” slash chord?`, inv ? "an inversion: the bass note is in the chord" : "an improper slash chord: the bass note isn't in the chord",
        [inv ? "an improper slash chord: the bass note isn't in the chord" : "an inversion: the bass note is in the chord", "a polychord: two complete chords stacked"],
        `{sym:${X.sym}} is ${notes(H, X)}. ${inv ? `${H.nm(bass)} is one of its notes, so {sym:${sym}} is simply an inversion.` : `${H.nm(bass)} isn't one of its notes, so the bass adds a new sound under the chord: an improper slash chord.`}`, { kicker: "Slash chords" });
    }
    // polychord: upper triad over lower triad, a step or a 3rd away
    const L = H.chord(root, "M"), U = H.chord(H.rnd([H.up(root, 1, 2), H.up(root, -1, -2), H.up(root, 2, 4), H.up(root, 5, 9)]), H.rnd(["M", "m"]));
    const right = notes(H, L) + " / " + notes(H, U);
    return H.mc(`From the bottom up, which notes make the polychord {sym:${U.sym}} over {sym:${L.sym}}?`, right,
      [notes(H, U) + " / " + notes(H, L), notes(H, L) + " / " + H.nm(U.tones[0]), H.nm(L.tones[0]) + " / " + notes(H, U)],
      `The chord under the line goes on the bottom: {sym:${L.sym}} (${notes(H, L)}), with all of {sym:${U.sym}} (${notes(H, U)}) above it. (A slash chord, {sym:${U.sym}/${H.nm(L.tones[0])}}, would put only the single note ${H.nm(L.tones[0])} in the bass.)`, { kicker: "Polychords" });
  }
  return { key: "silverapps-polychords-v1", lesson, make, reference: () => "", modes: [{ id: "slash", kicker: "Slash chords" }, { id: "poly", kicker: "Polychords" }], topics: [] };
})();
