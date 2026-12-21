window.FAM = (() => {
  // ===== Understanding Piano Accompaniment: lesson only (practice: the Groove Maker). Examples: Adam's settings of Brother, Can You Spare a Dime? (build/harmony/dime.js). Engine: build/harmony/engine.js =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const C = s => `{sym:${s}}`;
  const SIG = { 2: -1, 5: -1, 6: -1 };   // C minor / E♭ major: letter indices (C = 0)
  const SHOW = `<p class="small">The chord symbols are hidden. Work out which chord each part of the accompaniment spells, then press <b>Show the chords</b> to check: each chord's region is shaded.</p>`;
  // a grand-staff figure of single chords: each column { t, b, lab }
  const gfig = (H, U, cols, cap) => U.fig({ type: "grand", vf: "Eb", sig: SIG, cols: cols.map(c => Object.assign({ labNear: true }, c)) }, cap, { play: { chords: cols.map(c => (c.t || []).concat(c.b || []).map(s => H.midi(H.parse(s)))), gap: 1.3, dur: .95 } });
  // boom-chuck-chuck in 3/4: Cm, Fm, G7, Cm
  const N = (k, d, sym) => Object.assign({ k, d }, sym ? { sym } : {}), R = d => ({ k: [], d });
  const WALTZ = { type: "score", clefs: ["treble", "bass"], time: "3/4", vf: "Eb", sig: SIG, bpm: 132, final: true, rowW: 900, bars: [
    { t: [[R("q"), N(["G3", "C4", "E♭4"], "q", "Cm"), N(["G3", "C4", "E♭4"], "q")]], b: [[N(["C3"], "q"), R("q"), R("q")]] },
    { t: [[R("q"), N(["A♭3", "C4", "F4"], "q", "Fm"), N(["A♭3", "C4", "F4"], "q")]], b: [[N(["F2"], "q"), R("q"), R("q")]] },
    { t: [[R("q"), N(["G3", "B3", "F4"], "q", "G7"), N(["G3", "B3", "F4"], "q")]], b: [[N(["G2"], "q"), R("q"), R("q")]] },
    { t: [[R("q"), N(["G3", "C4", "E♭4"], "q", "Cm"), N(["G3", "C4", "E♭4"], "q")]], b: [[N(["C3"], "q"), R("q"), R("q")]] }] };

  // ----- Try it: drag right-hand chord tones up or down an octave until the top notes make a smooth line (each move a 3rd or less) -----
  const VL = "CDEFGAB", VPC = [0, 2, 4, 5, 7, 9, 11], VACC = { "-1": "♭", "0": "", "1": "♯" };
  const vn = s => { const m = s.match(/^([A-G])(♭|♯)?(\d)$/); return { l: VL.indexOf(m[1]), a: m[2] === "♭" ? -1 : m[2] === "♯" ? 1 : 0, o: +m[3] }; };
  const vmid = n => (n.o + 1) * 12 + VPC[n.l] + n.a, vdn = n => n.o * 7 + n.l, vname = n => VL[n.l] + VACC[n.a] + n.o;
  const VPROG = [["Cm", "C3", "C4 E♭4 G4"], ["Fm", "F2", "F4 A♭4 C5"], ["B♭", "B♭2", "B♭3 D4 F4"], ["E♭", "E♭3", "E♭4 G4 B♭4"], ["A♭", "A♭2", "A♭3 C4 E♭4"], ["Fm", "F2", "F4 A♭4 C5"], ["G", "G2", "G3 B3 D4"], ["Cm", "C3", "C4 E♭4 G4"]];
  const VLO = 52, VHI = 81;   // the right hand stays between E3 and A5
  const VX = { cols: null, msg: "" };
  const vxReset = () => { VX.cols = VPROG.map(([s, b, t]) => ({ s, b: vn(b), t: t.split(" ").map(vn) })); VX.msg = ""; };
  const vtop = c => c.t.reduce((a, n) => vmid(n) > vmid(a) ? n : a);
  function vint(a, b) {   // interval between two notes, by letters: { gen, name }
    const d = vdn(b) - vdn(a), s = vmid(b) - vmid(a), gen = Math.abs(d) + 1, st = Math.abs(s), g7 = (gen - 1) % 7, base = [0, 2, 4, 5, 7, 9, 11][g7] + 12 * Math.floor((gen - 1) / 7), dev = (d < 0 ? -s : s) - base;
    const perf = [0, 3, 4].includes(g7), q = perf ? { "-1": "d", 0: "P", 1: "A" }[dev] : { "-2": "d", "-1": "m", 0: "M", 1: "A" }[dev];
    const nm = gen === 1 ? (st ? "A1" : "same note") : (q || "?") + (gen === 8 ? "8" : gen);
    return { gen, name: nm, up: s > 0, st };
  }
  // the smoothest solution (for "Show me one"): close-position voicings in range, top-note steps of a 3rd or less, least top-line motion
  function vxSolve() {
    const cands = VX.cols.map(c => { const out = [];
      for (let o = 3; o <= 6; o++) c.t.forEach(tn => { const top = Object.assign({}, tn, { o }), tm = vmid(top); if (tm > VHI || tm < VLO + 7) return;
        const rest = c.t.filter(x => x !== tn).map(x => { const y = Object.assign({}, x); y.o = 9; while (vmid(y) >= tm) y.o--; return y; });
        if (rest.some(x => vmid(x) < VLO)) return; out.push([top].concat(rest)); });
      return out; });
    let best = cands[0].map(v => ({ v, cost: Math.abs(vmid(v[0]) - 67) * .1, prev: null }));
    for (let i = 1; i < cands.length; i++) best = cands[i].map(v => { let b = null;
      best.forEach(p => { const it = vint(p.v[0], v[0]); if (it.gen > 3) return; const c = p.cost + it.st + Math.abs(vmid(v[0]) - 67) * .1; if (!b || c < b.cost) b = { v, cost: c, prev: p }; }); return b; }).filter(Boolean);
    let e = best.sort((a, b) => a.cost - b.cost)[0], path = []; while (e) { path.unshift(e.v); e = e.prev; } return path.length === VX.cols.length ? path : null;
  }
  const vxHTML = () => `<div class="toy vx" id="vxt"><h3>Try it: voice the chords so the top notes make a line</h3>
      <p class="small">Every right-hand chord starts as a block with its <b>root as the lowest note</b>, so the top notes leap. <b>Drag a note up or down</b> (or select it and press <b>↑</b> / <b>↓</b>) to move it an octave and change the chord's voicing. Goal: from each chord to the next, the <b>top note</b> moves by <b>a 3rd or less</b>. The left hand keeps the roots.</p>
      <div class="vx-staff"></div>
      <p class="vx-say" aria-live="polite"></p>
      <div class="toy-row"><button class="play" type="button" data-vxplay>▶ Play</button><button class="play" type="button" data-vxtop>▶ Play the top line</button><button class="play" type="button" data-vxsol>Show me one solution</button><button class="play" type="button" data-vxreset>Start over</button></div></div>`;
  function vxDraw(root) { const el = root.querySelector("#vxt"); if (!el) return; if (!VX.cols) vxReset();
    const X0 = 92, CW = 76, W = X0 + CW * VX.cols.length + 14, TB = 150, BB = 268, yT = dn => TB - (dn - 30) * 5, yB = dn => BB - (dn - 18) * 5;
    let s = "";
    for (let i = 0; i < 5; i++) { s += `<line x1="10" x2="${W - 6}" y1="${TB - i * 10}" y2="${TB - i * 10}" stroke="#555" stroke-width="1"/><line x1="10" x2="${W - 6}" y1="${BB - i * 10}" y2="${BB - i * 10}" stroke="#555" stroke-width="1"/>`; }
    s += `<line x1="10" x2="10" y1="${TB - 40}" y2="${BB}" stroke="#555" stroke-width="1.5"/><text x="16" y="${TB + 3}" font-size="52" fill="#333" aria-hidden="true">𝄞</text><text x="16" y="${BB - 8}" font-size="40" fill="#333" aria-hidden="true">𝄢</text>`;
    const tops = VX.cols.map(vtop), ok = []; let good = 0;
    for (let i = 1; i < tops.length; i++) { const it = vint(tops[i - 1], tops[i]); ok.push(it); if (it.gen <= 3) good++; }
    const hx = i => X0 + CW * i + 20;
    // the top line, green where the step is a 3rd or less
    for (let i = 1; i < tops.length; i++) { const it = ok[i - 1], c = it.gen <= 3 ? "#2e8b47" : "#C2381F", x1 = hx(i - 1) + 8, x2 = hx(i) - 8, y1 = yT(vdn(tops[i - 1])), y2 = yT(vdn(tops[i]));
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".75"/><text x="${(x1 + x2) / 2}" y="${Math.min(y1, y2) - 9}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">${it.name}${it.gen <= 3 ? " ✓" : " ✗"}</text>`; }
    VX.cols.forEach((c, i) => { const x = hx(i), span = vmid(c.t.reduce((a, n) => vmid(n) > vmid(a) ? n : a)) - vmid(c.t.reduce((a, n) => vmid(n) < vmid(a) ? n : a));
      s += `<text x="${x}" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#222">${c.s}</text>${span > 12 ? `<text x="${x}" y="56" text-anchor="middle" font-size="11" fill="#C2381F">wider than an octave</text>` : ""}`;
      const led = (dn, y) => { let t = ""; if (dn <= 28) for (let d = 28; d >= dn; d -= 2) t += `<line x1="${x - 11}" x2="${x + 11}" y1="${y(d)}" y2="${y(d)}" stroke="#555"/>`; if (dn >= 40) for (let d = 40; d <= dn; d += 2) t += `<line x1="${x - 11}" x2="${x + 11}" y1="${y(d)}" y2="${y(d)}" stroke="#555"/>`; return t; };
      c.t.forEach((n, j) => { const y = yT(vdn(n)), top = n === tops[i];
        s += led(vdn(n), yT) + `<g class="vx-n" data-c="${i}" data-n="${j}" tabindex="0" role="button" aria-label="${c.s}: ${vname(n).replace("♭", " flat").replace("♯", " sharp")}${top ? ", top note" : ""}. Up or down arrow moves it an octave." style="cursor:ns-resize">
          <rect x="${x - 22}" y="${y - 9}" width="38" height="18" fill="transparent"/>${n.a ? `<text x="${x - 13}" y="${y + 5}" text-anchor="end" font-size="17" fill="#222">${VACC[n.a]}</text>` : ""}<ellipse cx="${x}" cy="${y}" rx="7.5" ry="5.2" transform="rotate(-20 ${x} ${y})" fill="${top ? "#fde3a7" : "#fff"}" stroke="#111" stroke-width="2.4"/></g>`; });
      const b = c.b, yb = yB(vdn(b)); s += (vdn(b) <= 16 ? `<line x1="${x - 11}" x2="${x + 11}" y1="${yB(16)}" y2="${yB(16)}" stroke="#555"/>` : "") + `${b.a ? `<text x="${x - 13}" y="${yb + 5}" text-anchor="end" font-size="17" fill="#555">${VACC[b.a]}</text>` : ""}<ellipse cx="${x}" cy="${yb}" rx="7.5" ry="5.2" transform="rotate(-20 ${x} ${yb})" fill="#fff" stroke="#666" stroke-width="2.2"/>`; });
    el.querySelector(".vx-staff").innerHTML = `<svg viewBox="0 0 ${W} 292" style="width:100%;max-width:${W}px;display:block;touch-action:none;user-select:none" role="group" aria-label="Grand staff: right-hand chords you can move, left-hand roots">${s}</svg>`;
    const all = good === ok.length;
    el.querySelector(".vx-say").innerHTML = (all ? `<b class="sp-ok">Every top note moves by a 3rd or less: a smooth line.</b> Play it, then compare it with the block chords (Start over). The chords now change their voicing, and the right hand hardly moves.` : `<b>${good} of ${ok.length}</b> moves of the top note are a 3rd or less. Look for a red ✗ and move a note of either chord an octave.`) + (VX.msg ? " " + VX.msg : "");
    return all; }
  function vxMove(root, ci, ni, k) { const c = VX.cols[ci], n = c.t[ni], to = Object.assign({}, n, { o: n.o + k }), m = vmid(to);
    if (m < VLO || m > VHI) { VX.msg = `That would take ${vname(n)} out of the right hand's range.`; return false; }
    if (c.t.some((x, j) => j !== ni && vmid(x) === m)) { VX.msg = `${vname(to)} is already in the chord.`; return false; }
    c.t[ni] = to; VX.msg = ""; return true; }
  function vxWire(root, H, tools) { const el = root.querySelector("#vxt"); if (!el) return; const box = el.querySelector(".vx-staff");
    const chord = c => c.t.map(vmid).concat([vmid(c.b)]), redraw = () => vxDraw(root), focus = (c, n) => { const g = box.querySelector(`.vx-n[data-c="${c}"][data-n="${n}"]`); if (g) g.focus(); };
    let drag = null;
    box.addEventListener("pointerdown", e => { const g = e.target.closest(".vx-n"); if (!g) return; e.preventDefault(); drag = { c: +g.dataset.c, n: +g.dataset.n, y: e.clientY, k: 0 }; });
    window.addEventListener("pointermove", e => { if (!drag) return; const sv = box.querySelector("svg"), sc = sv.viewBox.baseVal.width / sv.getBoundingClientRect().width, k = Math.round((drag.y - e.clientY) * sc / 30);
      if (k !== drag.k && vxMove(root, drag.c, drag.n, k - drag.k)) { drag.k = k; redraw(); } });
    window.addEventListener("pointerup", () => { if (!drag) return; const d = drag; drag = null; if (d.k) { tools.play({ chords: [chord(VX.cols[d.c])], gap: 1, dur: .8 }); } redraw(); focus(d.c, d.n); });
    box.addEventListener("keydown", e => { const g = e.target.closest(".vx-n"); if (!g || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return; e.preventDefault(); const c = +g.dataset.c, n = +g.dataset.n;
      if (vxMove(root, c, n, e.key === "ArrowUp" ? 1 : -1)) tools.play({ chords: [chord(VX.cols[c])], gap: 1, dur: .8 }); redraw(); focus(c, n); });
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-vxplay")) tools.play({ chords: VX.cols.map(chord), gap: 1.1, dur: 1 });
      else if (b.hasAttribute("data-vxtop")) tools.play({ chords: VX.cols.map(c => [vmid(vtop(c))]), gap: .7, dur: .65 });
      else if (b.hasAttribute("data-vxreset")) { vxReset(); redraw(); }
      else if (b.hasAttribute("data-vxsol")) { const p = vxSolve(); if (p) { p.forEach((v, i) => { VX.cols[i].t = v; }); VX.msg = "This is one answer; others work too."; } redraw(); } });
    redraw(); }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "From lead sheet to piano part", kick: "One song, many accompaniments", render: () => `${BIG("lead", "A lead sheet gives melody, lyrics and chord symbols. The accompanist turns each symbol into notes, in a rhythm and texture that suit the song.")}<p>Most songs reach a pianist as a <a href="lead-sheets-lesson.html">lead sheet</a>: a melody, its lyrics, and chord symbols. Nothing on the page says what the piano should actually play. That's the accompanist's job: to turn each chord symbol into notes, in a rhythm and texture that suit the song.</p>
      <p>This lesson works from one lead sheet, the first eight bars of <i>Brother, Can You Spare a Dime?</i> (Jay Gorney and E. Y. Harburg, 1932):</p>
      <figure class="lfig lsfig"><img src="assets/img/dime/leadsheet.png" alt="Lead sheet of the first eight bars of Brother, Can You Spare a Dime? in C minor, 4/4, Medium Slow: melody with lyrics and chord symbols (Cm, G7/D, C7/E, F, B-flat/D, E-flat, G7, Dm7 flat 5, G7, Cm, A-flat 7, Fm6, G7, Cm, G7), ending with a first ending and a repeat sign." width="1600" height="553">
      <figcaption>${DIME.aud("leadsheet")}</figcaption></figure>
      <p>Every example that follows is an <b>expansion</b> of this page: the same melody and the same chords, written out for two hands in a different way: block chords, boom-chuck (shared between the hands, then in the left hand alone, and its big cousin, stride), Alberti bass, and an active bass line. Along the way you'll see how to fit the notes in your hands, keep the chords in one place, and decide where the bass goes.</p>
      <p>In each setting the chord symbols are hidden at first. Before you show them, try to work out which chord each part of the accompaniment spells, using the lead sheet above.</p>` },
    { title: "Three jobs for two hands", kick: "Melody, harmony, bass", render: () => `${BIG("layers", "Split the music into three layers: <b>melody</b> on top, <b>harmony</b> in the middle, <b>bass</b> at the bottom.")}<p>A lead sheet gives you a melody and chord symbols. To turn them into a piano part, split the music into three <b>layers</b>:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Melody</b><p>On top, in the right hand, where it's easiest to hear.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Harmony</b><p>The other tones of each chord, tucked <b>under the melody</b> in the right hand (or in the middle of the keyboard).</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Bass</b><p>The lowest note, in the left hand: the chord's root, or the note after the slash in a slash chord.</p></div></li></ul>
      <p>Here is the lead sheet set that way: the melody on top of the right hand with chord tones under it, and a bass line in the left hand.</p>
      ${DIME.fig("bassline", "Melody on top of the right hand, chord tones under it, bass in the left hand.", { g7d: true })}${SHOW}
      <p>When you accompany a <b>singer</b>, leave the melody out: the right hand plays only the chords (see “Keep the chords in one place”).</p>` },
    { title: "Fitting the notes in your hands", kick: "Span, spacing and register", render: (H, k, U) => `${BIG("ruler", "Every note has to be <b>playable</b>: each hand spans about an octave, and low notes need space.")}<p>Every note you write has to be playable. A few rules of thumb:</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("note")}</span><div><b>Each hand spans about an octave</b><p>In the right hand, keep the chord tones within an octave below the melody note, so one hand can hold them all. Two chord tones under the melody is plenty; three gets thick.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Low notes need space</b><p>Close chords low on the keyboard sound muddy. In the bass, play a single note, an octave, or an open 5th, and keep 3rds above about C3.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Leave a gap between the hands</b><p>So they don't collide, and so the chord tones don't bury the melody.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>You don't need every chord tone</b><p>The bass usually has the root; the right hand can leave out the 5th, and should avoid doubling the 3rd.</p></div></li></ul>
      ${gfig(H, U, [{ t: ["G4", "C5", "E♭5"], b: ["C2", "E♭2", "G2"], lab: "muddy" }, { t: ["G4", "C5", "E♭5"], b: ["C2", "G2"], lab: "clear" }, { t: ["G3", "C4", "E♭4", "G4", "C5"], b: ["C3"], lab: "too wide" }, { t: ["C5", "E♭5", "G5"], b: ["C3"], lab: "fits" }], "C minor four ways. A close triad low in the bass is muddy; an open 5th is clear. A right-hand chord wider than an octave doesn't fit one hand; three notes within an octave do.")}` },
    { title: "Keep the chords in one place", kick: "Inversions instead of leaps", render: (H, k, U) => `${BIG("target", "Choose the <b>nearest inversion</b> for each chord, so the right hand barely moves.")}<p>If you play every chord in <b>root position</b>, the right hand jumps around the keyboard and the harmony sounds disjointed. Instead, choose for each chord the <b>inversion</b> closest to the one before: keep common tones, and move the others by the smallest step. The chord shapes then stay in one comfortable <b>register</b>, and the left hand supplies the roots.</p>
      ${gfig(H, U, [{ t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }, { t: ["F4", "A♭4", "C5"], b: ["F2"], lab: "Fm" }, { t: ["G4", "B4", "D5", "F5"], b: ["G2"], lab: "G7" }, { t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }], "Root position every time: the right hand leaps.")}
      ${gfig(H, U, [{ t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }, { t: ["C4", "F4", "A♭4"], b: ["F2"], lab: "Fm" }, { t: ["B3", "D4", "F4", "G4"], b: ["G2"], lab: "G7" }, { t: ["C4", "E♭4", "G4"], b: ["C3"], lab: "Cm" }], "The nearest inversion each time: the same chords, in one place.")}
      <p>This is how a pianist accompanies a singer from a lead sheet: right-hand chords in the middle of the keyboard, left-hand bass notes, and the singer carries the melody (there's an example in “Boom-chuck and boom-chuck-chuck”).</p>
      <p>A good way to find those voicings is to listen to the <b>top notes</b> of the right-hand chords: they make a line of their own. When each top note moves by a 3rd or less, the chords connect smoothly.</p>${vxHTML()}`
      + H.check("Why play most right-hand chords in changing voicings rather than as blocks with the root as lowest note?", "so the top notes make a smooth line and the hand stays in one place", ["because root position is wrong on a lead sheet", "so the bass is always the 3rd", "to make the chords louder"], "Changing the voicing (which chord tone is on top and on the bottom) keeps common tones and small steps, so the top notes move by a 3rd or less and the hand barely moves."),
      after: (root, H, k, tools) => vxWire(root, H, tools) },
    { title: "The bass doesn't need every beat", kick: "Mark the changes, then get out of the way", render: () => `${BIG("stairs", "The bass marks the <b>chord changes</b> and strong beats, then gets out of the way.")}<p>The bass note tells the listener which chord is sounding. It's strongest on <b>beat 1</b> and on <b>chord changes</b>; after that it can ring, move to another chord tone, or rest. A full chord with its bass on every beat gets heavy fast:</p>
      ${DIME.fig("pulse", "Left-hand chords on every beat: steady, but thick.", { g7d: true })}
      ${DIME.fig("block", "The same chords held for each region: calm, with space for the melody.", { g7d: true })}${SHOW}
      <ul><li>Put bass notes where the chord changes and on strong beats; let them sustain (with the pedal on an acoustic piano).</li>
      <li>When the melody is busy, the accompaniment can be still, and when the melody holds or rests, the accompaniment can move.</li>
      <li>On a held chord, the bass can alternate <b>root and 5th</b> to keep it moving without changing the harmony.</li></ul>` },
    { title: "Block chords", kick: "The simplest texture", render: () => `${BIG("chord", "<b>Block chords</b> play all the chord tones together: the simplest texture.")}<p><b>Block chords</b> play all the chord tones together. Held for each chord's whole region, they suit hymns, slow ballads and the first time you read a song; repeated on the beats, they mark the pulse. Both settings in the step before are block chords: the held one changes only when the chord symbol changes, the other repeats each chord on every beat.</p>
      <p>When the left hand plays the chords, keep them compact and around the octave below middle C, so they don't get muddy. Slash chords such as ${C("G7/D")} and ${C("C7/E")} put their bass note at the bottom of the chord.</p>` },
    { title: "Boom-chuck and boom-chuck-chuck", kick: "Bass on the strong beats, chords on the weak ones", render: (H, k, U) => `${BIG("pulse", "Bass on the <b>strong</b> beats, chords on the <b>weak</b> ones.")}<p>In a <b>boom-chuck</b> pattern the bass (“boom”) takes the strong beats and the chords answer (“chuck”) on the weak ones. In 4/4 that's bass on 1 and 3, chords on 2 and 4; in 2/4, bass on 1, chord on 2. It's the basis of marches, polkas, country, folk and ragtime. The bass can be in the left hand with the chords in the right, as in this accompaniment for a singer:</p>
      ${DIME.fig("singer", "Boom-chuck shared between the hands: left-hand bass on 1 and 3, right-hand chords on 2 and 4.")}${SHOW}
      <p>In 3/4, <b>boom-chuck-chuck</b> is the waltz accompaniment: bass on beat 1, chords on beats 2 and 3.</p>
      ${U.fig(WALTZ, "Boom-chuck-chuck in 3/4: Cm, Fm, G7, Cm.", { follow: true })}`
      + H.check("In a 4/4 boom-chuck pattern, where do the chords usually go?", "beats 2 and 4", ["beats 1 and 3", "every beat", "only beat 1"], "The bass takes the strong beats (1 and 3), the chords the weak ones (2 and 4).") },
    { title: "Boom-chuck in the left hand", kick: "The left hand does both jobs", render: () => `${BIG("hand", "One hand does two jobs: bass and chords in the left, melody free in the right.")}<p>Boom-chuck can also go entirely into the left hand: a bass note on beats 1 and 3, then a chord just above it on 2 and 4. That frees the right hand for the melody, so one player covers melody, harmony and bass.</p>
      ${DIME.fig("stride", "Boom-chuck in the left hand: bass notes on 1 and 3, chords on 2 and 4; the melody in the right hand.")}${SHOW}
      <p>Keep the left-hand chords in one register (nearest inversions again) so the leap back to the bass is the only big move.</p>
      <h3>Stride piano</h3>
      <p><b>Stride</b> piano, from Harlem in the 1910s and 1920s (James P. Johnson, Fats Waller, Willie “The Lion” Smith), takes left-hand boom-chuck and stretches it. The bass notes drop toward the bottom of the keyboard, as single notes or octaves, and the chords sit around middle C, so the left hand leaps an octave or more on almost every beat. The right hand plays the melody in full chords and octaves on top.</p>
      <figure class="lfig ext-fig"><img src="assets/img/dime/waller-effervescent.jpg" width="605" height="558" loading="lazy" alt="Four systems of Fats Waller's Effervescent for solo piano, in E-flat major. The right hand plays the melody in chords and octaves; the left hand alternates low bass notes, many on ledger lines below the bass staff, with chords around middle C.">
        <figcaption>Fats Waller, <i>Effervescent</i>. The left hand leaps between low bass notes on 1 and 3 and chords around middle C on 2 and 4.<p class="note lcite fair-use" data-fair-use></p></figcaption></figure>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/_L5zjY8zV98?start=93&amp;end=127&amp;rel=0" title="Fats Waller, Effervescent, 1:33 to 2:07 (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      <p class="note">The video starts at 1:33 and stops at 2:07. Watch the left hand.</p>` },
    { title: "Alberti bass and broken chords", kick: "Low, high, middle, high", render: () => `${BIG("repeat", "Break each chord into a repeating figure: <b>low–high–middle–high</b>.")}<p>An <b>Alberti bass</b> (after Domenico Alberti, about 1710–1740) breaks each chord into a repeating figure: <b>low–high–middle–high</b>. It's everywhere in Classical keyboard music (Mozart, Haydn, early Beethoven). Keep it in close position, just above the bass, and let it run in steady eighths or sixteenths under the melody.</p>
      ${DIME.fig("alberti", "Alberti bass in eighth notes, with the melody alone in the right hand.", { g7d: true })}${SHOW}
      <p>Other <b>broken-chord</b> patterns spread the chord wider (bass, 5th, octave, then the 3rd above) for ballads; with the pedal they fill out the sound without getting thick.</p>` },
    { title: "Rhythmicized chords", kick: "A steady pattern for a singer", render: () => `${BIG("mic", "Keep the chords moving in a <b>steady rhythm</b>, so the singer doesn't have to supply the pulse.")}<p>Another way to accompany a singer is to keep the chords moving in a <b>steady rhythm</b>. Here the right hand plays each chord as a repeating eighth-note figure (two chord tones on each beat, answered by a single lower note in between), while the left hand holds the bass in <b>half notes</b>, changing only with the chords. The pedal changes with each chord, so the sound stays connected but never blurs two harmonies together.</p>
      ${DIME.fig("rhythm", "Voice (in the bass clef) and piano: right-hand chords in a steady eighth-note pattern, left-hand bass in half notes, pedal changing with each chord.")}${SHOW}
      <ul><li>The pattern gives the song a pulse without the singer having to supply it.</li>
      <li>The right-hand chords stay in one register (nearest inversions), so the figure barely moves as the harmony changes.</li>
      <li>In bar 8 the pattern climbs to lead back to the top of the song: an accompaniment can fill the gaps the melody leaves.</li></ul>` },
    { title: "An active bass line", kick: "Connect the chords", render: () => `${BIG("route", "Connect the chords with a moving <b>bass line</b> of chord tones and steps.")}<p>Instead of repeating roots, the left hand can play a <b>bass line</b>: the chord's bass note on each change, connected by chord tones and steps. A note a step away from the next chord's bass leads into it smoothly. Above it, the right hand keeps the melody on top with chord tones under it.</p>
      ${DIME.fig("bassline", "An active bass line in the left hand; melody and chord tones in the right.", { g7d: true })}${SHOW}
      <p>Slash chords already sketch a line: ${C("Cm")}–${C("G7/D")}–${C("C7/E")}–${C("F")} gives a rising bass C–D–E–F before any extra notes are added.</p>` },
    { title: "Choosing a pattern", kick: "Style, tempo and the melody", render: H => `${BIG("target", "Pick a pattern that fits the <b>style</b>, the <b>tempo</b> and the <b>melody</b>, and keep it for a whole section.")}${tbl("Accompaniment patterns", ["Pattern", "What it does", "Good for"], [
        ["Block chords", "all chord tones together, held or on the beats", "hymns, slow ballads, sight-reading"],
        ["Boom-chuck", "bass on strong beats, chords on weak beats", "marches, folk, country, polkas, upbeat songs"],
        ["Boom-chuck-chuck", "bass on 1, chords on 2 and 3", "waltzes and other songs in 3/4"],
        ["Left-hand boom-chuck", "bass and chords both in the left hand, melody in the right", "solo piano, playing a lead sheet alone"],
        ["Stride", "left-hand boom-chuck with wide leaps: low bass, chords around middle C", "ragtime, early jazz, solo piano"],
        ["Alberti bass", "low–high–middle–high broken chord", "Classical style, gentle songs"],
        ["Broken chords", "wide arpeggios from the bass", "ballads, slow and lyrical songs"],
        ["Rhythmicized chords", "chord tones in a steady repeating rhythm over a held bass", "ballads and accompanying a singer"],
        ["Active bass line", "bass moves between chord tones and steps", "jazz, pop, gospel; adding motion"]])}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>Start simple</b><p>Block chords first, then add rhythm.</p></div></li><li><span class="pp-cic">${icon("repeat")}</span><div><b>Pick one pattern for a section</b><p>And keep it; change pattern at a new section to mark the form.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Thin out under a busy melody</b><p>And fill in when the melody holds or rests.</p></div></li><li><span class="pp-cic">${icon("hand")}</span><div><b>Practice hands separately</b><p>Then together at a slow tempo.</p></div></li></ul>
      <p>To hear these patterns with any progression, try the <a href="groove-maker.html"><b>Groove Maker</b></a>.</p>`
      + H.check("Which pattern puts both the bass and the chords in the left hand?", "left-hand boom-chuck", ["Alberti bass", "block chords", "boom-chuck with chords in the right hand"], "The left hand alternates a bass note and a chord, leaving the right hand free for the melody.") },
  ] };
  return { key: "silverapps-accomp-v1", lesson, make: () => null, reference: () => "", modes: [], topics: [] };
})();
window.FAM.quiz = [
  {"s": 1, "q": "A lead sheet gives a pianist…", "a": "the melody, lyrics and chord symbols", "w": ["a fully written piano part", "only the bass line", "only the lyrics"], "hint": "Nothing says what the piano plays.", "why": "The accompanist turns the chord symbols into notes."},
  {"s": 2, "q": "In a solo piano setting, where does the melody usually go?", "a": "on top, in the right hand", "w": ["in the left hand, at the bottom", "in the middle voice", "nowhere"], "hint": "Easiest to hear.", "why": "Chord tones go under it; the bass goes in the left hand."},
  {"s": 2, "q": "In a slash chord such as G7/D, the bass plays…", "a": "D", "w": ["G", "B", "F"], "hint": "Read after the slash.", "why": "A slash chord names its bass note."},
  {"s": 2, "q": "When accompanying a singer, the pianist's right hand usually…", "a": "plays only the chords, leaving the tune to the voice", "w": ["doubles the singer's melody", "rests", "plays the bass line"], "hint": "The singer has the tune.", "why": "The right hand supplies harmony in the middle of the keyboard."},
  {"s": 3, "q": "Each hand spans about…", "a": "an octave", "w": ["a 3rd", "two octaves", "a 5th"], "hint": "One hand, one chord.", "why": "Keep right-hand chord tones within an octave below the melody note."},
  {"s": 3, "q": "In the bass register, what sounds clearest?", "a": "a single note, an octave or an open 5th", "w": ["a close triad", "a cluster of seconds", "a four-note chord"], "hint": "Low notes need space.", "why": "Close chords low down are muddy."},
  {"s": 3, "q": "Which chord tone should the right hand avoid doubling?", "a": "the 3rd", "w": ["the root", "the 5th", "the octave"], "hint": "It's the most prominent tone to double.", "why": "Doubling the 3rd makes the chord unbalanced."},
  {"s": 3, "q": "Which chord tone can the right hand usually leave out?", "a": "the 5th", "w": ["the 3rd", "the 7th of a dominant", "the melody note"], "hint": "It adds the least.", "why": "The bass has the root, so the 5th is the easiest to drop."},
  {"s": 3, "q": "In the bass, 3rds are best kept above about…", "a": "C3", "w": ["C1", "C5", "C6"], "hint": "Low 3rds blur.", "why": "Below that, a 3rd turns muddy."},
  {"s": 4, "q": "Choosing the nearest inversion for each chord keeps the right hand…", "a": "in one register, moving smoothly", "w": ["leaping around the keyboard", "always in root position", "an octave higher each time"], "hint": "Common tones, small steps.", "why": "The left hand supplies the roots."},
  {"s": 4, "q": "When moving from chord to chord, keep common tones and…", "a": "move the other notes by the smallest step", "w": ["leap every voice", "double every note", "move everything in parallel octaves"], "hint": "Minimum motion.", "why": "Small moves keep the harmony connected."},
  {"s": 5, "q": "The bass note matters most…", "a": "on beat 1 and where the chord changes", "w": ["on every offbeat", "only at the end", "never"], "hint": "It tells the listener which chord sounds.", "why": "After that it can ring, move or rest."},
  {"s": 5, "q": "When the melody is busy, the accompaniment should…", "a": "stay still", "w": ["get busier", "stop entirely", "double the melody"], "hint": "Fill gaps, don't compete.", "why": "When the melody holds or rests, the accompaniment can move."},
  {"s": 5, "q": "On a chord held for a long time, the bass can alternate…", "a": "root and 5th", "w": ["root and 2nd", "3rd and 7th", "two different chords"], "hint": "Motion without changing harmony.", "why": "Alternating keeps the part moving without implying new chords."},
  {"s": 6, "q": "Held block chords suit…", "a": "hymns, slow ballads and sight-reading", "w": ["fast stride piano", "Alberti figures", "only marches"], "hint": "The simplest texture.", "why": "All the chord tones sound together."},
  {"s": 6, "q": "Left-hand chords stay clear when kept…", "a": "compact, around the octave below middle C", "w": ["spread over three octaves", "at the very bottom of the keyboard", "above the melody"], "hint": "Not too low.", "why": "Low, spread chords get muddy."},
  {"s": 7, "q": "In a 4/4 boom-chuck pattern, the chords go on…", "a": "beats 2 and 4", "w": ["beats 1 and 3", "every beat", "beat 1 only"], "hint": "Bass on the strong beats.", "why": "Bass on 1 and 3, chords on 2 and 4."},
  {"s": 7, "q": "A waltz accompaniment in 3/4 puts the bass on…", "a": "beat 1, with chords on beats 2 and 3", "w": ["beats 1 and 3", "every beat", "beat 3 only"], "hint": "Boom-chuck-chuck.", "why": "One bass note, then two chords."},
  {"s": 7, "q": "In 2/4, boom-chuck puts…", "a": "the bass on 1 and the chord on 2", "w": ["the chord on 1 and the bass on 2", "both on beat 1", "the bass on both beats"], "hint": "Strong, then weak.", "why": "It's the basis of marches and polkas."},
  {"s": 8, "q": "Putting boom-chuck entirely in the left hand frees the right hand for…", "a": "the melody", "w": ["more bass notes", "the pedal", "rests only"], "hint": "One player, all three jobs.", "why": "Melody, harmony and bass from one pianist."},
  {"s": 8, "q": "Stride piano developed in…", "a": "Harlem in the 1910s and 1920s", "w": ["Vienna in the 1790s", "Nashville in the 1960s", "Naples in the 1700s"], "hint": "James P. Johnson, Fats Waller.", "why": "It stretches left-hand boom-chuck across the keyboard."},
  {"s": 8, "q": "In stride, the left hand…", "a": "leaps between low bass notes and chords around middle C", "w": ["holds whole notes", "plays the melody", "stays on one note"], "hint": "Big jumps every beat.", "why": "The right hand plays the melody in chords and octaves."},
  {"s": 9, "q": "An Alberti bass breaks a chord in the order…", "a": "low–high–middle–high", "w": ["high–low–high–low", "low–middle–high–middle", "all notes together"], "hint": "Four-note figure.", "why": "It runs in steady eighths or sixteenths."},
  {"s": 9, "q": "Alberti bass is typical of…", "a": "Classical keyboard music (Mozart, Haydn, early Beethoven)", "w": ["bebop", "stride piano", "gospel organ"], "hint": "Named after an eighteenth-century composer.", "why": "Domenico Alberti used it around 1710–1740."},
  {"s": 10, "q": "In a rhythmicized accompaniment, the pedal changes…", "a": "with each chord", "w": ["every beat", "never", "only at the end"], "hint": "Connected but not blurred.", "why": "Changing with the harmony keeps two chords from mixing."},
  {"s": 11, "q": "An active bass line leads smoothly into the next chord by…", "a": "approaching its bass note from a step away", "w": ["leaping an octave", "repeating the same root", "resting"], "hint": "Stepwise connection.", "why": "Chord tones and steps link one bass note to the next."},
  {"s": 11, "q": "Cm – G7/D – C7/E – F produces which bass line?", "a": "C–D–E–F", "w": ["C–G–C–F", "C–B–C–F", "C–F–C–F"], "hint": "Read the bass notes after the slashes.", "why": "Slash chords already sketch a rising line."},
  {"s": 12, "q": "Changing the accompaniment pattern at a new section…", "a": "marks the form", "w": ["confuses the singer", "changes the key", "should never happen"], "hint": "Pick one per section.", "why": "A new pattern signals a new section."},
  {"s": 12, "q": "Which pattern suits songs in 3/4?", "a": "boom-chuck-chuck", "w": ["stride", "boom-chuck in 2/4", "Alberti in 4/4"], "hint": "One bass, two chords.", "why": "It's the waltz accompaniment."}
];
