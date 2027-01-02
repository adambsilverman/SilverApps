
window.FAM = (() => {
  // ===== Musical expectation: how listeners predict what comes next (pulse, rhythmic patterns, key, melodic tendencies,
  // sequences, phrase lengths), with "rhyme" as the running analogy. Every example is original or generated. =====
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const sc = (bars, o = {}) => Object.assign({ type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 96, minBar: 170, bars: bars.map(b => ({ t: [b] })) }, o);
  const n = (k, d, x = {}) => Object.assign({ k: k ? [k] : [], d }, x);
  const seq = (s, d = "q") => s.split(" ").map(t => t === "r" ? n(null, d) : n(t, d));
  const HC = () => window.__harm && window.__harm.H;

  // ---------- the expectation model (used by the game and the drills) ----------
  // Probe-tone profiles (Krumhansl & Kessler 1982): how well each of the 12 pitch classes "fits" after a key is set up, tonic = 0.
  const KK = { major: [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], minor: [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17] };
  // weights for every candidate next pitch, after Narmour's implication-realization model as simplified by Schellenberg (proximity, reversal),
  // Huron's melodic tendencies (step inertia, step declination, regression after a leap), the tonal hierarchy, and pattern continuation.
  function model(ctx, T, mode, implied) {
    const last = ctx[ctx.length - 1], prev = ctx[ctx.length - 2], L = prev == null ? 0 : last - prev, out = [];
    for (let c = Math.max(52, last - 12); c <= Math.min(88, last + 12); c++) {
      const d = c - last, r = [], pcRel = ((c - T) % 12 + 12) % 12;
      let w = Math.exp(-Math.abs(d) / 3); if (Math.abs(d) <= 2 && d) r.push("a small step (pitch proximity)");
      if (d === 0) w *= .45;
      const kk = KK[mode][pcRel]; w *= (kk * kk) / 40; if (pcRel === 0) r.push("the tonic, the most stable note in the key"); else if (pcRel === 7) r.push("the 5th of the key, very stable");
      if (Math.abs(L) >= 5 && d) { if (Math.sign(d) === -Math.sign(L)) { w *= 2.2; r.push("it turns back after a leap (gap fill)"); } else w *= .4; }
      else if (Math.abs(L) >= 1 && Math.abs(L) <= 2 && Math.sign(d) === Math.sign(L) && Math.abs(d) <= 2) { w *= 1.35; r.push("it keeps going the same way (step inertia)"); }
      if (d < 0 && d >= -2) w *= 1.1;
      const lastRel = ((last - T) % 12 + 12) % 12;
      if (lastRel === 11 && d === 1) { w *= 2.6; r.push("the leading tone pulls up to the tonic"); }
      if (lastRel === 5 && pcRel === 4 && d < 0 && d >= -2) { w *= 1.4; r.push("scale degree 4 tends to fall to 3"); }
      if (implied != null && c === implied) { w *= 8; r.push("it continues the pattern"); }
      out.push({ m: c, w, r });
    }
    const sum = out.reduce((s, x) => s + x.w, 0); out.forEach(x => x.p = x.w / sum);
    return out.sort((a, b) => b.p - a.p);
  }
  // keys for the game: tonic as a note, octave chosen so the tunes sit around the treble staff
  const GKEYS = [["C", "major"], ["G", "major"], ["F", "major"], ["D", "major"], ["B♭", "major"], ["A", "minor"], ["E", "minor"], ["D", "minor"]];
  function gkey(H, name, mode) { const k = H.key(name, mode), o = k.tonic.l >= 4 ? 3 : 4; const sh = o - k.tonic.o; k.scale = k.scale.map(s => ({ l: s.l, a: s.a, o: s.o + sh })); k.tonic = Object.assign({}, k.tonic, { o }); return k; }
  const at = (k, di) => { const s = k.scale[((di % 7) + 7) % 7]; return { l: s.l, a: s.a, o: s.o + Math.floor(di / 7) }; };
  // name a MIDI pitch in a key: its scale spelling if it's in the scale, otherwise the raised 7th (minor) or a sharp/flat that matches the key
  function spellIn(H, k, m) {
    for (let di = -14; di <= 21; di++) { const x = at(k, di); if (H.midi(x) === m) return x; }
    if (k.mode === "minor") for (const i of [5, 6]) for (let o = -2; o <= 3; o++) { const x = at(k, i + 7 * o); const y = { l: x.l, a: x.a + 1, o: x.o }; if (H.midi(y) === m) return y; }
    const flat = Object.values(k.sig).some(a => a < 0), pcs = [0, 2, 4, 5, 7, 9, 11], o = Math.floor(m / 12) - 1, p = m % 12;
    if (pcs.includes(p)) return { l: pcs.indexOf(p), a: 0, o };
    if (flat) { const l = pcs.indexOf(p + 1); if (l >= 0) return { l, a: -1, o: p + 1 === 12 ? o + 1 : o }; }
    const l = pcs.indexOf(p - 1); return l >= 0 ? { l, a: 1, o } : { l: pcs.indexOf(p), a: 0, o };
  }
  // the game's situations, written in scale steps from the tonic (0); "next" is the continuation the pattern or the tendencies point to
  const SITS = [
    { id: "run", label: "a scale climbing toward the tonic", steps: () => [2, 3, 4, 5, 6], rhythm: "q q q q h", implied: null },
    { id: "close", label: "a phrase ending", steps: () => [4, 4, 3, 2, 3, 1], rhythm: "q q q q q q", implied: null },
    { id: "leap", label: "a leap up", steps: () => [0, 1, 2, 0, 5], rhythm: "q q q q h", implied: null },
    { id: "seq", label: "a falling sequence", steps: () => [3, 5, 4, 2, 4, 3, 1, 3], rhythm: "q q h q q h q q", implied: 2 },
    { id: "rep", label: "a repeated figure", steps: () => [0, 4, 2, 0, 4, 2, 0, 4], rhythm: "q q h q q h q q", implied: 2 },
    { id: "arch", label: "a melody at its high point", steps: () => [0, 2, 4, 7, 6], rhythm: "q q q q h", implied: null },
  ];
  function makeRound(H, sit) {
    const [name, mode] = H.rnd(GKEYS), k = gkey(H, name, mode), S = sit || H.rnd(SITS), st = S.steps();
    const notes = st.map(d => at(k, d)), ctx = notes.map(H.midi), T = H.midi(k.tonic);
    const implied = S.implied != null ? H.midi(at(k, S.implied)) : null;
    // minor keys: a climb to the tonic uses the raised 7th (the leading tone)
    if (mode === "minor" && S.id === "run") { const i = notes.length - 1; notes[i] = Object.assign({}, notes[i], { a: notes[i].a + 1 }); ctx[i] += 1; }
    return { k, S, notes, ctx, T, mode, implied, rank: model(ctx, T, mode, implied) };
  }
  // the context as notation: durations from the situation's rhythm, bars of 4/4 (the last note ends where the question begins)
  function roundSpec(H, R, extra) {
    const durs = R.S.rhythm.split(" "), ev = R.notes.map((x, i) => [H.nmO(x), durs[i] || "q"]); if (extra) ev.push([H.nmO(extra), "q", true]);
    const len = { q: 1, h: 2, w: 4, "8": .5 }, bars = [[]]; let t = 0;
    ev.forEach(([k, d, hi]) => { if (t >= 4) { bars.push([]); t = 0; } bars[bars.length - 1].push(n(k, d)); t += len[d]; });
    const fill = 4 - t; if (fill > 0) bars[bars.length - 1].push(...(fill >= 2 ? [n(null, "h")] : []).concat(fill % 2 ? [n(null, "q")] : []));
    return sc(bars, { vf: R.k.vf, sig: R.k.sig, bpm: 88 });
  }
  const pNm = (H, R, m) => H.nm(spellIn(H, R.k, m)) + (Math.floor(m / 12) - 1);

  // ---------- the game: hear a tune, guess the next pitch ----------
  const G = { R: null, pick: null, score: 0, rounds: 0, done: false, sit: "any" };
  function gameHTML() {
    const H = HC(); if (!H) return "";
    if (!G.R) G.R = makeRound(H, G.sit === "any" ? null : SITS.find(s => s.id === G.sit));
    const R = G.R, last = R.ctx[R.ctx.length - 1], lo = last - 7, hi = last + 7, keys = [];
    for (let m = lo; m <= hi; m++) keys.push(m);
    const whites = keys.filter(m => [0, 2, 4, 5, 7, 9, 11].includes(m % 12)), W = 100 / whites.length;
    const kcls = m => (G.pick === m ? " pick" : "") + (G.done && R.rank[0].m === m ? " best" : "");
    const kb = whites.map(m => `<button type="button" class="eg-w${kcls(m)}" data-egk="${m}" aria-label="${esc(pNm(H, R, m))}"${G.done ? " disabled" : ""}>${m % 12 === 0 ? "C" + (Math.floor(m / 12) - 1) : ""}</button>`).join("")
      + keys.filter(m => !whites.includes(m)).map(m => { const i = whites.findIndex(w => w > m); return `<button type="button" class="eg-b${kcls(m)}" data-egk="${m}" aria-label="${esc(pNm(H, R, m))}" style="left:calc(${i * W}% - ${W * .3}%);width:${W * .6}%"${G.done ? " disabled" : ""}></button>`; }).join("");
    let res = "";
    if (G.done) {
      const ri = R.rank.findIndex(x => x.m === G.pick), pts = ri === 0 ? 3 : ri === 1 ? 2 : ri === 2 ? 1 : 0;
      res = `<div class="eg-res"><p><b>${pts ? `${pts} point${pts > 1 ? "s" : ""}.` : "No points this time."}</b> Chosen: ${esc(pNm(H, R, G.pick))}${ri >= 0 && ri < 12 ? `, the ${["most", "2nd most", "3rd most"][ri] || (ri + 1) + "th most"} expected note` : ""}.</p>
        <ol>${R.rank.slice(0, 3).map(x => `<li><b>${esc(pNm(H, R, x.m))}</b> (${Math.round(x.p * 100)}%): ${x.r.length ? x.r.join("; ") : "possible, but less likely"}.</li>`).join("")}</ol>
        <p class="lnote">Percentages come from the model described in this lesson: real listeners vary, and composers often choose the less likely note on purpose.</p></div>`;
    }
    return `<div class="eg" id="egGame"><div class="toy-row">
      <label>Situation <select id="egSit"><option value="any"${G.sit === "any" ? " selected" : ""}>Any</option>${SITS.map(s => `<option value="${s.id}"${G.sit === s.id ? " selected" : ""}>${s.label[0].toUpperCase() + s.label.slice(1)}</option>`).join("")}</select></label>
      <span class="eg-score" aria-live="polite">Score: <b>${G.score}</b> in ${G.rounds} round${G.rounds === 1 ? "" : "s"}</span></div>
      <p class="lnote">${esc(R.k.label)}: ${esc(R.S.label)}. Listen, then choose the expected next note on the keyboard.</p>
      <div class="staff wide" id="egStaff" role="img" aria-label="The tune so far, in ${esc(R.k.label)}: ${R.notes.map(x => esc(H.nmSpoken(x))).join(", ")}"></div>
      <div class="toy-row"><button type="button" class="play" data-eg="play">▶ Play the tune</button><button type="button" class="pr-btn" data-eg="try"${G.pick == null || G.done ? " disabled" : ""}>▶ Tune + my note</button>
        <button type="button" class="pr-btn primary" data-eg="guess"${G.pick == null || G.done ? " disabled" : ""}>That's my guess</button>${G.done ? `<button type="button" class="pr-btn" data-eg="best">▶ Tune + most expected</button><button type="button" class="pr-btn primary" data-eg="next">Next round</button>` : ""}</div>
      <div class="eg-kb" role="group" aria-label="Keyboard: choose the next note">${kb}</div>
      <p class="lnote" aria-live="polite">${G.pick != null && !G.done ? `Note chosen: <b>${esc(pNm(H, R, G.pick))}</b>.` : ""}</p>${res}</div>`;
  }
  function gameDraw() { const H = HC(), el = document.getElementById("egStaff"); if (!H || !el || !G.R) return; el.innerHTML = ""; try { H.drawStaff(el, roundSpec(H, G.R, G.done ? spellIn(H, G.R.k, G.R.rank[0].m) : null)); } catch (e) {} }
  function gameRedraw() { const el = document.getElementById("egGame"); if (!el) return; const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.eg || (document.activeElement.dataset.egk && "k" + document.activeElement.dataset.egk) : null; el.outerHTML = gameHTML(); gameDraw(); if (f) { const b = document.querySelector(f[0] === "k" ? `[data-egk="${f.slice(1)}"]` : `[data-eg="${f}"]`); if (b && !b.disabled) b.focus(); } }
  function gamePlay(extra) { const H = HC(), R = G.R; if (!H || !R) return; const len = { q: .62, h: 1.24, w: 2.48, "8": .31 }, durs = R.S.rhythm.split(" "), ev = []; let t = 0;
    R.ctx.forEach((m, i) => { const d = len[durs[i] || "q"]; ev.push([m, t, d * .95, .8]); t += d; }); if (extra != null) ev.push([extra, t + .08, 1.1, .85]); H.play({ ev }); }
  function wireGame() {
    if (window.__egWired) return; window.__egWired = true;
    document.addEventListener("click", e => {
      const k = e.target.closest("[data-egk]"), b = e.target.closest("[data-eg]"); const H = HC(); if (!H) return;
      if (k && !G.done) { G.pick = +k.dataset.egk; H.play({ ev: [[G.pick, 0, .7, .85]] }); gameRedraw(); return; }
      if (!b) return; const a = b.dataset.eg;
      if (a === "play") gamePlay(null);
      else if (a === "try") gamePlay(G.pick);
      else if (a === "best") gamePlay(G.R.rank[0].m);
      else if (a === "guess" && G.pick != null) { const ri = G.R.rank.findIndex(x => x.m === G.pick); G.score += ri === 0 ? 3 : ri === 1 ? 2 : ri === 2 ? 1 : 0; G.rounds++; G.done = true; gameRedraw(); gamePlay(G.R.rank[0].m); }
      else if (a === "next") { G.R = null; G.pick = null; G.done = false; gameRedraw(); }
    });
    document.addEventListener("change", e => { if (e.target.id === "egSit") { G.sit = e.target.value; G.R = null; G.pick = null; G.done = false; gameRedraw(); } });
  }

  // ---------- the surprise meter: a one-bar pattern (melody and drums) plays three times, then the student's own bar 4;
  // every note is scored with the same expectation model as the game, so a graph shows where listeners would be surprised ----------
  const SMROWS = ["E5", "D5", "C5", "B4", "B♭4", "A4", "G4", "F♯4", "F4", "E4", "D4", "C4"];
  const SMDR = [["kick", "Kick"], ["snare", "Snare"], ["hat", "Hi-hat"]];
  const SMDEF = () => ({ mel: ["C4", null, "E4", "G4", "A4", "G4", "E4", null], kick: [1, 0, 0, 0, 1, 0, 0, 0], snare: [0, 0, 1, 0, 0, 0, 1, 0], hat: [1, 1, 1, 1, 1, 1, 1, 1] });
  const smCopy = p => ({ mel: p.mel.slice(), kick: p.kick.slice(), snare: p.snare.slice(), hat: p.hat.slice() });
  const SM = { bpm: 96, pat: SMDEF(), brk: SMDEF(), loop: false, on: false, t0: 0, raf: 0, timer: 0 };
  const smOut = nm => /♯|♭/.test(nm);   // F♯ and B♭ are outside C major
  const beatName = i => i % 2 ? `the “and” of beat ${Math.floor(i / 2) + 1}` : `beat ${i / 2 + 1}`;
  // surprise of each eighth in bits (each extra bit = the listener's model gave it half the chance): pitch from the model,
  // timing from the pattern (a note where it had silence, or silence where it had a note), plus changed drums
  function smScore() {
    const H = HC(), out = [], ctx = [], mid = nm => H.midi(H.parse(nm)), kkSum = KK.major.reduce((a, b) => a + b, 0);
    for (let b = 0; b < 4; b++) { const P = b < 3 ? SM.pat : SM.brk;
      for (let i = 0; i < 8; i++) { const nm = P.mel[i], m = nm ? mid(nm) : null, exp = b ? SM.pat.mel[i] : undefined;
        let pS = 0, rhy = 0, miss = 0, dr = 0;
        if (b === 0) { if (m != null) rhy = i === 0 ? .2 : i % 2 ? 1.1 : .5; }
        else if (m != null && !exp) rhy = i % 2 ? 2.6 : 1.6;
        else if (m == null && exp) miss = 2;
        else if (m != null) rhy = .1;
        if (m != null) {
          let p; if (!ctx.length) p = KK.major[((m - 60) % 12 + 12) % 12] / kkSum;
          else { const hit = model(ctx, 60, "major", exp ? mid(exp) : null).find(x => x.m === m); p = hit ? hit.p : .002; }
          pS = Math.min(8, -Math.log2(p)); ctx.push(m); }
        if (b) SMDR.forEach(([k]) => { if (!!P[k][i] !== !!SM.pat[k][i]) dr += k === "hat" ? .4 : 1.2; });
        out.push({ b, i, nm, exp, pS, rhy, miss, dr, tot: pS + rhy + miss + dr });
      } }
    return out;
  }
  const smBar = (S, b) => S.filter(x => x.b === b).reduce((a, x) => a + x.tot, 0);
  function smChallenges(S) {
    const b3 = smBar(S, 2), b4 = smBar(S, 3), d = b4 - b3, B4 = S.filter(x => x.b === 3), notes = B4.filter(x => x.nm);
    const last = notes[notes.length - 1], patP = new Set(SM.pat.mel.filter(Boolean));
    return [
      ["A small twist: bar 4 adds 3 to 9 bits of surprise, using only notes in the key", d >= 3 && d <= 9 && notes.every(x => !smOut(x.nm))],
      ["A big surprise: bar 4 adds at least 15 bits", d >= 15],
      ["Surprise, then home: a big surprise (4+ bits) in the first half of bar 4, and bar 4's last note a C on a beat, at least 2 bits calmer than that surprise", (() => { const big = B4.filter(x => x.i < 4).sort((p, q) => q.tot - p.tot)[0]; return !!big && big.tot >= 4 && !!last && last.i >= 4 && /^C/.test(last.nm) && last.i % 2 === 0 && last.tot <= big.tot - 2; })()],
      ["Rhythm alone: bar 4 uses only the pattern's pitches, but its timing adds 4+ bits", notes.length > 0 && notes.every(x => patP.has(x.nm)) && B4.reduce((a, x) => a + x.rhy + x.miss, 0) - .1 * notes.length >= 4],
    ];
  }
  function smWhy(x) {
    const r = [];
    if (x.nm && !x.exp && x.b) r.push(`a note (${x.nm}) where the pattern had silence, on ${beatName(x.i)}`);
    if (!x.nm && x.exp) r.push(`silence on ${beatName(x.i)}, where the pattern had ${x.exp}`);
    if (x.nm && smOut(x.nm)) r.push(`${x.nm} is outside the key`);
    else if (x.nm && x.exp && x.nm !== x.exp) r.push(`${x.nm} where the pattern had ${x.exp}`);
    if (x.dr >= 1) r.push("the drums change");
    return r.join("; ");
  }
  function smSummary(S) {
    const t = [0, 1, 2, 3].map(b => smBar(S, b)), d = t[3] - t[2], top = S.filter(x => x.b === 3).sort((a, b) => b.tot - a.tot)[0];
    let s = `Surprise per bar: ${t.map(v => v.toFixed(1)).join(", ")} bits. Bar 1 is all new. By bars 2 and 3 the pattern has been learned, so they're far less surprising. `;
    s += Math.abs(d) < 1 ? "Bar 4 is about as predictable as bar 3: the expectation is simply met." : d > 0 ? `Bar 4 adds ${d.toFixed(1)} bits over bar 3.` : `Bar 4 is even more predictable than bar 3.`;
    if (top && top.tot >= 2.5) s += ` Its biggest surprise is ${beatName(top.i)} (${top.tot.toFixed(1)} bits): ${smWhy(top) || (top.nm ? `${top.nm} is an unlikely next note` : "")}.`;
    return s;
  }
  function smGrid(which) {
    const P = SM[which], who = which === "pat" ? "Pattern" : "Bar 4", head = `<div></div>${Array.from({ length: 8 }, (_, i) => `<div class="sm-h" aria-hidden="true">${i % 2 ? "&amp;" : i / 2 + 1}</div>`).join("")}`;
    const mel = SMROWS.map(r => `<div class="sm-l${smOut(r) ? " out" : ""}" aria-hidden="true">${r}</div>` + Array.from({ length: 8 }, (_, i) => `<button type="button" class="sm-c${P.mel[i] === r ? " on" : ""}${i % 2 ? "" : " beat"}${smOut(r) ? " out" : ""}" data-smc="${which},${i},${r}" data-col="${i}" aria-pressed="${P.mel[i] === r}" aria-label="${who}, ${beatName(i)}: ${r}"></button>`).join("")).join("");
    const dr = SMDR.map(([k, lab]) => `<div class="sm-l dr" aria-hidden="true">${lab}</div>` + Array.from({ length: 8 }, (_, i) => `<button type="button" class="sm-c dr${P[k][i] ? " on" : ""}${i % 2 ? "" : " beat"}" data-smd="${which},${i},${k}" data-col="${i}" aria-pressed="${!!P[k][i]}" aria-label="${who}, ${beatName(i)}: ${lab}"></button>`).join("")).join("");
    return `<div class="sm-gw"><h4 class="sm-gh" id="smH${which}">${which === "pat" ? "The pattern: bars 1–3" : "Bar 4 (to write)"}</h4><div class="sm-grid" data-g="${which}" role="group" aria-labelledby="smH${which}">${head}${mel}${dr}</div></div>`;
  }
  function smGraph(S) {
    const t = [0, 1, 2, 3].map(b => smBar(S, b)), MAX = 10;
    const col = x => { const lv = x.tot < 1.5 ? "lo" : x.tot < 4 ? "mid" : "hi", hp = Math.min(100, x.pS / MAX * 100), ht = Math.min(100 - hp, (x.rhy + x.miss + x.dr) / MAX * 100);
      return `<div class="sm-col${x.b === 3 ? " b4" : ""}" data-st="${x.b * 8 + x.i}"><span class="t" style="height:${ht}%"></span><span class="p ${lv}" style="height:${hp}%"></span></div>`; };
    return `<div class="sm-graph" role="img" aria-label="Surprise graph. Total surprise per bar: ${t.map((v, b) => `bar ${b + 1}, ${v.toFixed(1)} bits`).join("; ")}.">
      ${[0, 1, 2, 3].map(b => `<div class="sm-gbar"><div class="sm-cols">${S.filter(x => x.b === b).map(col).join("")}</div><div class="sm-gl">Bar ${b + 1}: <b>${t[b].toFixed(1)}</b></div></div>`).join("")}</div>
      <p class="sm-key" aria-hidden="true"><span class="k p lo"></span>expected note <span class="k p mid"></span>somewhat surprising <span class="k p hi"></span>surprising pitch <span class="k t"></span>timing or drums</p>`;
  }
  function smHTML() {
    const S = smScore(), ch = smChallenges(S);
    return `<div class="sm" id="smToy">
      <div class="toy-row"><button type="button" class="play" data-sm="play" aria-pressed="${SM.on}"><span aria-hidden="true">${SM.on ? "■" : "▶"} </span>${SM.on ? "Stop" : "Play the four bars"}</button>
        <label><input type="checkbox" id="smLoop"${SM.loop ? " checked" : ""}> Loop</label>
        <label>Tempo <input type="range" id="smBpm" min="60" max="140" step="4" value="${SM.bpm}"> <span id="smBpmV">${SM.bpm}</span> bpm</label></div>
      <div class="sm-grids">${smGrid("pat")}${smGrid("brk")}</div>
      <div class="toy-row"><button type="button" class="pr-btn" data-sm="copy">Copy the pattern into bar 4</button><button type="button" class="pr-btn" data-sm="rand">Random bar 4</button><button type="button" class="pr-btn" data-sm="reset">Start over</button></div>
      <h4 class="sm-gh">Surprise meter</h4>${smGraph(S)}
      <p class="lnote" id="smOut" aria-live="polite">${esc(smSummary(S))}</p>
      <h4 class="sm-gh">Challenges</h4><ul class="sm-ch">${ch.map(([t, ok]) => `<li class="${ok ? "ok" : ""}"><span aria-hidden="true">${ok ? "✓" : "○"}</span> ${esc(t)}<span class="sr-only">${ok ? " (done)" : " (not yet)"}</span></li>`).join("")}</ul>
      <div class="staff wide" id="smStaff" role="img" aria-label="The four bars of melody in notation"></div></div>`;
  }
  function smSpec() {
    const bars = [0, 1, 2, 3].map(b => { const mel = (b < 3 ? SM.pat : SM.brk).mel, bar = [];
      for (let i = 0; i < 8; i++) { const r = mel[i]; if (!r && i % 2 === 0 && !mel[i + 1]) { bar.push(n(null, "q")); i++; continue; } bar.push(r ? n(r, "8") : n(null, "8")); }
      return bar; });
    return sc(bars, { bpm: SM.bpm, minBar: 150 });
  }
  function smDraw() { const H = HC(), el = document.getElementById("smStaff"); if (!H || !el) return; el.innerHTML = ""; try { H.drawStaff(el, smSpec()); } catch (e) {} }
  function smRedraw() { const el = document.getElementById("smToy"); if (!el) return; const a = document.activeElement, f = a && a.dataset && (a.dataset.smc ? "data-smc" : a.dataset.smd ? "data-smd" : a.dataset.sm ? "data-sm" : null), fv = f && a.getAttribute(f);
    el.outerHTML = smHTML(); smDraw(); if (f) { const b = document.querySelector(`[${f}="${fv}"]`); if (b) b.focus(); } }
  function smStop() { SM.on = false; clearTimeout(SM.timer); cancelAnimationFrame(SM.raf); const H = HC(); if (H) H.play({ ev: [] }); smMark(-1); smRedraw(); }
  function smMark(st) { document.querySelectorAll("#smToy .now").forEach(e => e.classList.remove("now")); if (st < 0) return;
    const c = document.querySelector(`#smToy .sm-col[data-st="${st}"]`); if (c) c.classList.add("now");
    document.querySelectorAll(`#smToy .sm-grid[data-g="${st < 24 ? "pat" : "brk"}"] [data-col="${st % 8}"]`).forEach(e => e.classList.add("now")); }
  function smPlay() {
    const H = HC(); if (!H) return; const sp = 60 / SM.bpm / 2, ev = [];
    for (let b = 0; b < 4; b++) { const P = b < 3 ? SM.pat : SM.brk;
      for (let i = 0; i < 8; i++) { const t = (b * 8 + i) * sp; if (P.mel[i]) ev.push([H.midi(H.parse(P.mel[i])), t, sp * .9, .85]);
        if (P.kick[i]) ev.push([0, t, .1, .9, "kick"]); if (P.snare[i]) ev.push([0, t, .1, .7, "snare"]); if (P.hat[i]) ev.push([0, t, .05, i % 2 ? .45 : .6, "hat"]); } }
    SM.on = true; smRedraw();
    H.play({ ev }, () => { SM.t0 = performance.now() + 60; cancelAnimationFrame(SM.raf);
      const tick = () => { if (!SM.on) return; const st = Math.floor((performance.now() - SM.t0) / 1000 / sp); if (st >= 0 && st < 32) smMark(st); SM.raf = requestAnimationFrame(tick); }; tick();
      clearTimeout(SM.timer); SM.timer = setTimeout(() => { if (!SM.on) return; if (SM.loop) smPlay(); else smStop(); }, 32 * sp * 1000 + 60); });
  }
  function smRandom() {
    const B = smCopy(SM.pat), k = 1 + Math.floor(Math.random() * 3);
    for (let j = 0; j < k; j++) { const i = Math.floor(Math.random() * 8), x = Math.random();
      if (x < .45) B.mel[i] = SMROWS[Math.floor(Math.random() * SMROWS.length)]; else if (x < .7) B.mel[i] = B.mel[i] ? null : SMROWS[3 + Math.floor(Math.random() * 9)]; else if (x < .85) B.snare[i] = B.snare[i] ? 0 : 1; else B.kick[i] = B.kick[i] ? 0 : 1; }
    SM.brk = B;
  }
  function wireSm() {
    if (window.__smWired) return; window.__smWired = true;
    document.addEventListener("click", e => { const c = e.target.closest("[data-smc]"), d = e.target.closest("[data-smd]"), b = e.target.closest("[data-sm]"), H = HC();
      if (c) { const [w, i, r] = c.dataset.smc.split(","); const P = SM[w]; P.mel[+i] = P.mel[+i] === r ? null : r; if (P.mel[+i] && H && !SM.on) H.play({ ev: [[H.midi(H.parse(r)), 0, .3, .8]] }); smRedraw(); return; }
      if (d) { const [w, i, k] = d.dataset.smd.split(","); SM[w][k][+i] = SM[w][k][+i] ? 0 : 1; if (SM[w][k][+i] && H && !SM.on) H.play({ ev: [[0, 0, .1, .8, k]] }); smRedraw(); return; }
      if (!b) return; const a = b.dataset.sm;
      if (a === "play") { if (SM.on) smStop(); else smPlay(); }
      else if (a === "copy") { SM.brk = smCopy(SM.pat); smRedraw(); }
      else if (a === "rand") { smRandom(); smRedraw(); }
      else if (a === "reset") { SM.pat = SMDEF(); SM.brk = SMDEF(); smRedraw(); } });
    document.addEventListener("change", e => { if (e.target.id === "smLoop") SM.loop = e.target.checked; });
    document.addEventListener("input", e => { if (e.target.id === "smBpm") { SM.bpm = +e.target.value; const v = document.getElementById("smBpmV"); if (v) v.textContent = SM.bpm; } });
  }

  // ---------- lesson figures ----------
  const pulse = sc([seq("C5 C5 C5 C5"), seq("C5 C5 C5 C5"), seq("C5 C5 C5 C5"), [n("C5", "q"), n("C5", "8"), n("C5", "q"), n("C5", "8"), n("C5", "q")]], { bpm: 104 });
  const rhyPat = sc([[n("G4", "q"), n("G4", "8"), n("G4", "8"), n("G4", "h")], [n("A4", "q"), n("A4", "8"), n("A4", "8"), n("A4", "h")], [n("B4", "q"), n("B4", "8"), n("B4", "8"), n("B4", "h")], [n("C5", "w")]], { bpm: 100 });
  const keyAmb = sc([seq("E4 G4 E4 G4"), seq("D4 F4 D4 F4")], { bpm: 100 });
  const keyC = sc([seq("E4 G4 E4 G4"), seq("D4 F4 B3 D4"), [n("C4", "w")]], { bpm: 100 });
  const keyA = sc([seq("E4 G♯4 E4 G♯4"), seq("D4 F4 B3 D4"), [n("A3", "w")]], { bpm: 100 });
  const gapFill = sc([[n("C4", "q"), n("A4", "h"), n("G4", "q")], seq("F4 E4 D4 C4")], { bpm: 96 });
  const steps = sc([seq("E4 F4 G4 A4"), [n("B4", "h"), n("C5", "h")]], { bpm: 96 });
  const seqFig = sc([seq("E5 G5 F5 D5"), seq("F5 E5 C5 E5"), seq("D5 B4 D5 C5"), [n("C5", "w")]], { bpm: 96 });
  const period = sc([seq("E4 F4 G4 E4"), [n("F4", "h"), n("D4", "h")], seq("E4 G4 F4 D4"), [n("D4", "w")], seq("E4 F4 G4 E4"), [n("F4", "h"), n("D4", "h")], seq("E4 G4 D4 B3"), [n("C4", "w")]], { bpm: 108 });
  const deceptive = sc([seq("E4 F4 G4 E4"), [n("F4", "h"), n("D4", "h")], seq("E4 G4 D4 B3"), [n("A3", "w")]], { bpm: 108 });

  // ---------- graphics for the lesson (original SVG/HTML) ----------
  const exCard = (cls, title, body, svg) => `<div class="ex-card ${cls}">${svg ? `<div class="ex-pic" aria-hidden="true">${svg}</div>` : ""}<h4>${title}</h4><p>${body}</p></div>`;
  const exCards = (cards, n) => `<div class="ex-cards"${n ? ` style="--n:${n}"` : ""}>${cards.join("")}</div>`;
  const exSvg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" class="ex-svg" role="img" aria-label="${label}">${body}</svg>`;
  // the arc of an expectation: set up, wait, payoff
  const arcFig = () => `<figure class="ex-fig">${exSvg(600, 170, `
      <path d="M20 140 C120 140 160 60 300 45 S470 40 520 40" class="ex-line"/>
      <circle cx="520" cy="40" r="7" class="ex-dot"/>
      <path d="M520 40 L575 25" class="ex-branch ok"/><path d="M520 40 L575 70" class="ex-branch wait"/><path d="M520 40 L575 118" class="ex-branch bad"/>
      <text x="40" y="160" class="ex-t">1 · Set up</text><text x="230" y="160" class="ex-t">2 · Build and wait</text><text x="440" y="160" class="ex-t">3 · Payoff</text>
      <text x="300" y="30" class="ex-t sm" text-anchor="middle">tension rises as the moment gets closer</text>`, "A line rises from set up through waiting to the payoff, where it branches three ways: met, delayed or broken.")}
      <div class="ex-legend"><span class="ok">Met: it feels right, settled</span><span class="wait">Delayed: the tension grows</span><span class="bad">Broken: a surprise</span></div></figure>`;
  // pulse: dots for beats, with a note that lands between them
  const pulseFig = () => `<figure class="ex-fig">${exSvg(600, 110, [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="${40 + i * 72}" x2="${40 + i * 72}" y1="18" y2="70" class="ex-beat"/><circle cx="${40 + i * 72}" cy="70" r="${i % 4 ? 5 : 8}" class="ex-dot"/>`).join("")
      + `<circle cx="${40 + 5.5 * 72}" cy="44" r="9" class="ex-hit bad"/><text x="${40 + 5.5 * 72}" y="100" text-anchor="middle" class="ex-t sm">a note between the beats</text><text x="40" y="100" class="ex-t sm">expected beats</text>`, "Eight evenly spaced beats; one note lands between two beats.")}</figure>`;
  // three times, then change
  const threeFig = () => `<figure class="ex-fig">${exSvg(600, 90, [0, 1, 2].map(i => `<rect x="${20 + i * 145}" y="${50 - i * 12}" width="125" height="28" rx="6" class="ex-blk"/><text x="${82 + i * 145}" y="${69 - i * 12}" text-anchor="middle" class="ex-t sm light">pattern</text>`).join("")
      + `<rect x="455" y="10" width="125" height="64" rx="6" class="ex-blk bad"/><text x="517" y="47" text-anchor="middle" class="ex-t">change!</text>`, "Three identical pattern blocks, each a little higher, then a larger different block labeled change.")}</figure>`;
  // how well each note fits a major key (listeners' ratings), as bars
  const FIT = [["1 · tonic", "C", 6.35, "home"], ["5", "G", 5.19, ""], ["3", "E", 4.38, ""], ["4", "F", 4.09, ""], ["6", "A", 3.66, ""], ["2", "D", 3.48, ""], ["7", "B", 2.88, ""], ["outside the scale", "C♯, E♭…", 2.3, ""]];
  const fitFig = () => `<figure class="ex-fig"><div class="ex-bars">${FIT.map(([d, n, v, tag]) => `<div class="ex-brow"><span class="ex-blab">${d} <small>(${n})</small></span><span class="ex-btrack"><i style="width:${(v / 6.35 * 100).toFixed(0)}%"></i></span>${tag ? `<b class="ex-btag">${tag}</b>` : ""}</div>`).join("")}</div>
      <figcaption>How well each note “fits” after a C major key is set up, as listeners rated it in experiments.</figcaption></figure>`;
  // melodic tendencies as little contour pictures
  const ct = (pts, extra = "") => exSvg(120, 60, `<polyline points="${pts}" class="ex-contour"/>${pts.split(" ").map(p => `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="4" class="ex-dot"/>`).join("")}${extra}`, "");
  // sequences: the same shape stepping down, then a break
  const seqPic = () => `<figure class="ex-fig">${exSvg(600, 120, [0, 1, 2].map(i => { const x = 20 + i * 150, y = 20 + i * 22; return `<polyline points="${x},${y + 20} ${x + 35},${y} ${x + 70},${y + 12} ${x + 105},${y + 30}" class="ex-contour"/>`; }).join("")
      + `<line x1="470" x2="580" y1="100" y2="100" class="ex-contour bad"/><text x="525" y="88" text-anchor="middle" class="ex-t sm">breaks off</text>`, "The same four-note shape three times, each lower, then a long flat line where the chain breaks off.")}</figure>`;
  // a period as a rhyming couplet
  const coupletFig = () => `<figure class="ex-fig"><div class="ex-couplet">
      <div class="ex-cl"><span class="ex-ph">Phrase 1</span><span class="ex-end open">… ends open (half cadence)</span><span class="ex-rh">like a line waiting for its rhyme</span></div>
      <div class="ex-cl"><span class="ex-ph">Phrase 2</span><span class="ex-end closed">… ends closed on home (authentic cadence)</span><span class="ex-rh">the rhyme arrives</span></div>
      <div class="ex-cl"><span class="ex-ph">or…</span><span class="ex-end bad">… ends somewhere nearby (deceptive)</span><span class="ex-rh">a surprise word where the rhyme should be</span></div></div></figure>`;

  const lesson = { steps: [
    { title: "Listening is predicting", kick: "Expectation", render: (H, k, U) => { wireGame(); wireSm(); return `<p class="ex-lead">Listening is a constant guessing game in the brain: <b>what comes next?</b> It happens without notice, and it's a big part of why music stirs feelings.</p>
      ${arcFig()}
      <p>When a guess comes true, the music feels right. When the answer is delayed, the tension grows. When it's broken, the result is surprise, which can feel wrong for an instant and then delightful once it turns out to fit.</p>
      ${exCards([exCard("", "Learned from a lifetime", "Years of listening build knowledge of what usually happens in a style: which notes feel like home, how phrases end."), exCard("alt", "Learned from this piece", "As a piece repeats its ideas, it teaches its own patterns, and then it can play with them.")], 2)}
      <div class="ex-rhyme"><h3>Music rhymes</h3><p>Lyrics work the same way. Once a rhyme is set up, the ear waits for it:</p>
      ${exCards([exCard("ok", "Perfect rhyme", "The expectation is met."), exCard("wait", "Slant rhyme", "It's bent: close, but not quite."), exCard("bad", "No rhyme", "It's broken, and it stands out.")], 3)}
      <p>This lesson uses rhyme as a running comparison: music sets up patterns of beat, rhythm, pitch and phrase length, and then meets them, bends them or breaks them.</p></div>
      <!-- MUSIC-EXAMPLE: a recorded example that shows an expectation unfolding goes here (Adam will supply it) -->`
      + H.check("Much of music's emotional effect comes from…", "expectations being set up, delayed and resolved", ["the loudness of the music", "the number of instruments", "the key a piece is in"], "Tension builds while listeners wait for what they expect, and releases when it arrives (or surprises them when it doesn't)."); } },
    { title: "The pulse", kick: "Expecting the next beat", render: (H, k, U) => `<p class="ex-lead">After just a few beats, listeners lock onto the <b>pulse</b> and expect the next beat right on time. It's a physical feeling: the reason feet start tapping.</p>
      ${pulseFig()}
      <p>Because the beat is so strongly expected, anything that works against it jumps out: a note that starts between beats and holds through the next one (a <b>syncopation</b>), a rest where a beat should be, or an accent in an unexpected place.</p>`
      + U.fig(pulse, "Three bars of steady quarter notes set up the pulse; bar 4 pushes two notes off the beat.", { play: H.withClick(pulse) })
      + H.check("Why does a syncopation stand out?", "the listener expects notes to start on the beat", ["it is always louder", "it changes the key", "it is played by a different instrument"], "Syncopation works only because the pulse is expected.") },
    { title: "Rhythmic patterns", kick: "Twice, three times, then change", render: (H, k, U) => `<p class="ex-lead">Hear a rhythm twice and a third time is expected. Hear it three times and a fourth seems certain, which gives the composer a choice: deliver it, or switch it up.</p>
      ${threeFig()}
      <p>A favorite plan: state a pattern three times and change it the fourth time, often to end the phrase. Like the setup lines before a punch line, the repetitions make the change land.</p>`
      + U.fig(rhyPat, "The same rhythm three times (each a step higher), then a whole note that ends the pattern.", { play: H.withClick(rhyPat) })
      + H.check("A rhythm is heard three times in a row. What do listeners expect next?", "the same rhythm again", ["silence", "a key change", "a slower tempo"], "Repetition creates the expectation of more repetition, which a change can then break.") },
    { title: "Hearing the key", kick: "Which note is home?", render: (H, k, U) => `<p class="ex-lead">No key signature is needed to know which note is <b>home</b>. The ear finds it, from which notes are used, how long they last, and where phrases land.</p>
      ${fitFig()}
      ${exCards([exCard("", "Notes that show up most", "Melodies spend extra time on home, the 5th and the 3rd."), exCard("alt", "Where phrases end", "Long notes and phrase endings tend to land on stable notes, especially home."), exCard("wait", "Telltale moves", "A half step rising to a strong note (B to C) points straight at home.")], 3)}`
      + `<div class="lfigs">${U.fig(keyAmb, "Ambiguous: E–G and D–F could belong to several keys.", { small: true })}${U.fig(keyC, "B rising to C at the end settles it: C major.", { small: true })}${U.fig(keyA, "The same shape with G♯ points instead to A minor.", { small: true })}</div>`
      + H.check("Which note fits best once a key is established?", "the tonic", ["the 7th", "a note outside the scale", "the 2nd"], "Home fits best, then the 5th and 3rd, then the other scale notes, and notes outside the scale least.") },
    { title: "Where melodies go", kick: "Five habits of melodies", render: (H, k, U) => `<p class="ex-lead">Melodies have habits, and after years of listening, they're known by heart. Here are five:</p>
      ${exCards([exCard("", "Small steps", "The next note is usually close to the last one. Steps are far more common than leaps.", ct("10,40 35,32 60,40 85,32 110,24")),
        exCard("alt", "Steps drift down", "Steps go down more often than up.", ct("10,14 35,22 60,30 85,38 110,46")),
        exCard("wait", "Keep going", "After a small step, a melody tends to keep moving the same way.", ct("10,48 35,40 60,32 85,24 110,16")),
        exCard("bad", "Leap, then turn back", "After a big leap, it tends to turn around and fill in the gap by step.", ct("10,52 35,10 60,18 85,26 110,34")),
        exCard("ok", "Up, then down", "Phrases often rise and then fall, in an arch.", ct("10,50 35,30 60,14 85,30 110,50"))])}`
      + `<div class="lfigs">${U.fig(gapFill, "A leap up of a 6th, then steps down that fill the gap.", { small: true })}${U.fig(steps, "Steps keep going up, and the leading tone B pulls to C.", { small: true })}</div>`
      + `<p>The key adds its own pulls: the 7th (the leading tone) leans up to home, the 4th leans down to the 3rd, and phrases like to end on stable notes.</p>`
      + H.check("After a large leap upward, a melody most often…", "turns back down, usually by step", ["leaps up again", "stops", "repeats the high note many times"], "It fills in the gap it skipped over.") },
    { title: "Sequences", kick: "Patterns at new pitch levels", render: (H, k, U) => `<p class="ex-lead">A <b>sequence</b> repeats a melodic idea at a new pitch level, usually a step higher or lower each time. After two, the third can be sung before it sounds.</p>
      ${seqPic()}
      <p>Sequences usually run for about three statements and then break off, often heading to a cadence, so the break is part of the expectation too.</p>`
      + U.fig(seqFig, "A four-note idea stated three times, each a step lower, then a long C that ends the chain.", { play: H.withClick(seqFig) })
      + H.check("A melodic idea has been heard twice, the second time a step lower. What do listeners expect?", "a third statement, another step lower", ["the first statement again, at the same pitch", "a long rest", "a leap up an octave"], "The pattern and the distance between statements predict the next one.") },
    { title: "Phrase lengths and cadences", kick: "Rhymes at the ends of lines", render: (H, k, U) => `<p class="ex-lead">Phrases usually come in regular lengths, most often 4 and 8 bars. After a few 4-bar phrases, the next ending is expected about 4 bars later, and a phrase that runs long or stops short stands out.</p>
      <p>Groups of bars even feel strong and weak, like giant beats (<b>hypermeter</b>). And phrase endings, the <b>cadences</b>, are where music rhymes:</p>
      ${coupletFig()}`
      + U.fig(period, "A period in C major: phrase 1 ends on D over a half cadence (open); phrase 2 begins the same way and ends on C (closed). Like a couplet, the second line completes the rhyme.", { play: H.withClick(period) })
      + `<p>Now a denied rhyme: the same second phrase, but the last note goes to A, where a deceptive cadence would put the vi chord. The ear expects C and gets a near miss, and that makes listeners want to hear the phrase again.</p>`
      + U.fig(deceptive, "The expected arrival on C is replaced by A.", { play: H.withClick(deceptive) })
      + H.check("In a period, the first phrase usually ends with a half cadence. In the rhyme comparison, it's like…", "a line that sets up a rhyme the next line completes", ["the end of the poem", "a word that doesn't rhyme with anything", "the title"], "The open ending leaves the expectation unresolved until the second phrase.") },
    { title: "Try it: set up and break a pattern", kick: "Surprise meter", render: (H, k, U) => { wireSm(); setTimeout(smDraw, 0); return `<p>Build a one-bar pattern of melody and drums. It plays three times, then the bar 4 written here. The <b>surprise meter</b> scores every eighth note: the higher the bar, the less expected that moment was (measured in <b>bits</b>; each extra bit means half as likely).</p>
      <p>Watch the graph. Bar 1 is all new, so it's surprising. By bars 2 and 3 the pattern is learned and the surprise drops. Bar 4 is the moment of choice: keep the rhyme or swerve. Notes in the shaded rows (F♯ and B♭) are outside the key. Then try the challenges below the graph.</p>${smHTML()}`; } },
    { title: "Play: what comes next?", kick: "The expectation game", render: (H, k, U) => { wireGame(); setTimeout(gameDraw, 0); return `<p>Listen to a short tune and guess the next note on the keyboard. Each guess is scored by a model built from this lesson's ideas: small steps, keep going, turn back after a leap, the pull of home and the leading tone, and the pattern itself. The most expected note earns 3 points, the next 2, then 1. After each guess, the top three appear, with reasons.</p>${gameHTML()}`; } },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };

  // ---------- drills ----------
  const F = {
    ideas: [
      ["Much of the emotion in music comes from…", "expectations that are set up, delayed and resolved", ["the composer's biography", "the loudness of the music", "the length of the piece"], "Tension comes from delayed or denied expectations."],
      ["Learning which patterns are common simply by hearing them often is called…", "statistical learning", ["entrainment", "hypermeter", "gap fill"], "Even babies pick up which sound patterns are common just by hearing them."],
      ["Locking onto a steady pulse so attention peaks on each beat is called…", "entrainment", ["statistical learning", "regression", "modulation"], "Attention lines up with the beat and peaks as each beat is due."],
      ["A surprise can feel bad at first and good a moment later because…", "a fast first reaction is followed by a slower appraisal", ["surprises are always pleasant", "listeners forget the surprise", "the music gets louder"], "Prediction, reaction and appraisal happen at different speeds."],
      ["Expectations that come from the piece itself (not from the style) are built mostly by…", "repetition within the piece", ["the title", "the key signature", "the instrument list"], "Once a piece repeats an idea, listeners expect it again."],
    ],
    melody: [
      ["After a small step, a melody tends to…", "keep going in the same direction", ["leap an octave", "stop", "repeat the note many times"], "Step inertia."],
      ["After a leap, a melody tends to…", "turn back toward the middle of its range", ["leap again in the same direction", "stay on the high note", "move up by step"], "Melodic regression, often heard as gap fill."],
      ["Which is the most common melodic motion in Western melodies?", "a step", ["a leap of a 6th", "a leap of an octave", "a tritone"], "Pitch proximity: small intervals are far more common."],
      ["Steps in melodies more often go…", "down", ["up", "neither: always sideways", "only between phrases"], "Step declination."],
      ["Phrases tend to rise and then fall, a tendency called the…", "melodic arch", ["sequence", "hemiola", "cadence"], "One of the five habits of melodies."],
      ["Which two habits explain most of what listeners expect a melody to do next?", "small steps, and turning back after a leap", ["meter and tempo", "harmony and timbre", "dynamics and articulation"], "Closeness and turning back cover most melodic predictions."],
    ],
    key: [
      ["Which note fits best once a major key has been set up?", "the tonic", ["the 7th", "the 2nd", "a note outside the scale"], "Home fits best (the tonal hierarchy)."],
      ["After the tonic, which notes fit best?", "the 5th and the 3rd", ["the 2nd and the 7th", "notes outside the scale", "the 4th and the 6th"], "The tonic triad tops the hierarchy."],
      ["A computer can guess the key of a passage by comparing its note durations with…", "listeners' ratings of how well each note fits a key", ["the tempo marking", "the time signature", "the number of bars"], "Key-finding programs work this way."],
      ["Why does a single tritone (like F–B) help listeners find a major key?", "a major scale contains only one", ["every scale has six tritones", "it always ends the piece", "it's the tonic"], "Rare intervals narrow down the key."],
      ["The leading tone tends to move…", "up a half step to the tonic", ["down a step", "up a 4th", "nowhere: it's stable"], "One of the strongest tonal tendencies."],
    ],
    form: [
      ["A sequence repeats a melodic idea…", "at a different pitch level", ["at exactly the same pitch", "backward", "in a different meter"], "Usually a step up or down each time."],
      ["Sequences usually run for about…", "three statements, then break off", ["one statement", "twelve statements", "the whole piece"], "Listeners expect the chain to end."],
      ["In a period, the first phrase usually ends with…", "a half cadence", ["an authentic cadence", "a key change", "silence"], "It sets up the second phrase."],
      ["In the rhyme comparison, an authentic cadence at the end of a period is like…", "the rhyme arriving at the end of the second line", ["a line with no rhyme", "the title", "a slant rhyme"], "It completes what the first phrase set up."],
      ["Feeling groups of bars as strong and weak, like large-scale beats, is called…", "hypermeter", ["syncopation", "entrainment", "tessitura"], "Phrases of 4 and 8 bars make it easy to feel."],
      ["A deceptive cadence, in the rhyme comparison, is most like…", "a surprise word where the rhyme was expected", ["a perfect rhyme", "the first line of a poem", "a repeated line"], "The expected arrival is replaced by something near it."],
    ],
  };
  const GEN = {
    next: H => { const R = makeRound(H), best = R.rank[0], SC = R.mode === "minor" ? [0, 2, 3, 5, 7, 8, 10, 11] : [0, 2, 4, 5, 7, 9, 11], inK = x => SC.includes(((x.m - R.T) % 12 + 12) % 12) && x.m !== R.ctx[R.ctx.length - 1];
      const others = R.rank.slice(3).filter(inK).slice(0, 5).map(x => pNm(H, R, x.m));   // distractors: notes in the key, but well down the ranking
      return H.mc(`In ${R.k.label} (${R.S.label}), which note is most expected next?`, pNm(H, R, best.m), others, `${pNm(H, R, best.m)}: ${best.r.join("; ") || "the closest stable note"}.`, { kicker: "What comes next?", staff: roundSpec(H, R), playQ: { ev: R.ctx.map((m, i) => [m, i * .6, .57, .8]) }, order: "shuffle" }); },
    key: H => { const [name, mode] = H.rnd(GKEYS.filter(x => x[1] === "major")), k = gkey(H, name, mode), d = H.rnd([[2, 4, 2, 0, 1, 3, 2, 0], [4, 2, 3, 1, 4, 6, 7, 7], [0, 2, 4, 7, 6, 4, 1, 0]]);
      const ns = d.map(x => at(k, x)), last = ns.length - 1, spec = sc([ns.slice(0, 4).map(x => n(H.nmO(x), "q")), [...ns.slice(4, 7).map(x => n(H.nmO(x), "q")), n(H.nmO(ns[last]), "q")]], { vf: k.vf, sig: k.sig, bpm: 92 });
      const nm = x => H.nm(at(k, x)), wrong = [nm(4), nm(1), nm(3), nm(5)];
      return H.mc("Which note sounds like home (the tonic) in this melody?", nm(0), wrong, `The melody is in ${k.label}: ${nm(0)} is the tonic${d[last] === 0 ? ", where it ends" : ""}; ${nm(6)} leads up to it.`, { kicker: "Hearing the key", staff: spec, playQ: H.scorePlay(spec) }); },
    pattern: H => { const cell = H.rnd([["q", "8", "8"], ["8", "8", "q"], ["q.", "8"]]), bad = 2 + Math.floor(Math.random() * 3), pit = H.rnd(["G4", "A4", "E4"]);
      const len = { q: 1, "8": .5, "q.": 1.5 }, mk = cell => { const out = []; let t = 0; while (t < 4) { cell.forEach(d => { if (t < 4) { out.push(n(pit, d === "q." ? "qd" : d)); t += len[d]; } }); } return out; };
      const alt = [n(pit, "h"), n(pit, "q"), n(null, "q")], bars = [1, 2, 3, 4].map(b => b === bad ? alt : mk(cell)), spec = sc(bars, { bpm: 100 });
      return H.mc("A rhythmic pattern is set up and then broken. In which bar does it change?", `bar ${bad}`, ["bar 1", "bar 2", "bar 3", "bar 4"], `Bars before ${bad} set up the pattern; bar ${bad} replaces it with a half note, a quarter and a rest.`, { kicker: "Patterns", staff: spec, playQ: H.withClick(spec), order: ["bar 1", "bar 2", "bar 3", "bar 4"] }); },
  };
  const ALL = Object.values(F).flat();
  function make(mode, H) {
    if (mode === "next") return GEN.next(H);
    if (mode === "hearkey" && Math.random() < .6) return GEN.key(H);
    if (mode === "pattern" && Math.random() < .5) return GEN.pattern(H);
    const pool = { hearkey: F.key, pattern: F.form, ideas: F.ideas.concat(F.melody) }[mode] || ALL;
    const [q, a, w, y] = H.rnd(pool); return H.mc(q, a, w, y);
  }
  const reference = () => `<ul><li><b>Expectation</b>: music sets up predictions, then meets, delays or breaks them.</li><li><b>Pulse</b>: after a few beats, listeners expect the next one (entrainment); syncopations and rests work against it.</li><li><b>Patterns</b>: repetition creates expectation; three statements and a change is a common plan.</li><li><b>Key</b>: tonic fits best, then 5th and 3rd, then other scale notes, then notes outside the scale.</li><li><b>Melody</b>: steps more than leaps; steps continue; leaps turn back; steps tend down; phrases arch.</li><li><b>Sequences</b> run about three times; <b>phrases</b> come in 4 and 8 bars; <b>cadences</b> are the rhymes.</li></ul>`;
  return { key: "silverapps-expect-v1", lesson, make, reference, modes: [{ id: "next", kicker: "What comes next?" }, { id: "hearkey", kicker: "Hearing the key" }, { id: "pattern", kicker: "Patterns and phrases" }, { id: "ideas", kicker: "Ideas and tendencies" }], topics: [] };
})();

window.FAM.quiz = [
  {"s": 1, "q": "Much of music's emotional effect comes from…", "a": "expectations being set up, delayed and resolved", "w": ["the size of the ensemble", "the key a piece is in", "how loud it is"], "hint": "Think of the guessing game.", "why": "Tension comes from expectations that are delayed or denied, and resolution from their fulfillment."},
  {"s": 1, "q": "Expectations learned from a lifetime of hearing a style come from…", "a": "statistical learning", "w": ["entrainment", "hypermeter", "gap fill"], "hint": "Common patterns become expected.", "why": "The more often a pattern occurs in familiar music, the more it is expected."},
  {"s": 1, "q": "A quick reaction to whether a guess came true is followed by…", "a": "a slower appraisal", "w": ["a key change", "silence", "a faster tempo"], "hint": "Several responses at different speeds.", "why": "That's how a surprise can feel bad at first and good a moment later."},
  {"s": 2, "q": "Synchronizing attention with a steady beat is called…", "a": "entrainment", "w": ["statistical learning", "melodic regression", "modulation"], "hint": "Like a tapping foot.", "why": "Attention rises just as each beat is due."},
  {"s": 2, "q": "A syncopation stands out because listeners…", "a": "expect notes to start on the beat", "w": ["expect a key change", "expect silence", "expect a louder dynamic"], "hint": "It works against something.", "why": "Without an expected pulse, there would be nothing to push against."},
  {"s": 3, "q": "After a rhythm has been heard three times, listeners most likely expect…", "a": "a fourth statement", "w": ["a modulation", "a slower tempo", "the end of the piece"], "hint": "Repetition builds more expectation.", "why": "Which gives the composer the choice to meet the expectation or break it."},
  {"s": 4, "q": "In listeners' ratings, which note fits best in a major key?", "a": "the tonic", "w": ["the 7th", "the 2nd", "a note outside the scale"], "hint": "Home.", "why": "Then the 5th and 3rd, the other scale notes, and the notes outside the scale."},
  {"s": 4, "q": "Which notes fit least well once a key is established?", "a": "notes outside the scale", "w": ["the tonic", "the 5th", "the 3rd"], "hint": "Chromatic notes.", "why": "They sit at the bottom of the tonal hierarchy."},
  {"s": 4, "q": "Which clue helps listeners find the tonic?", "a": "which notes are heard most often and longest", "w": ["the key signature", "the title", "the time signature"], "hint": "Listeners don't see the score.", "why": "Melodies spend more time on stable notes; key-finding methods use this."},
  {"s": 4, "q": "A major scale contains how many tritones?", "a": "one", "w": ["none", "three", "six"], "hint": "In C major: F–B.", "why": "A rare interval like this narrows down the key quickly."},
  {"s": 5, "q": "Steps are much more common than leaps in melodies. This tendency is called…", "a": "pitch proximity", "w": ["step declination", "melodic arch", "hemiola"], "hint": "Close together.", "why": "Small intervals are the norm."},
  {"s": 5, "q": "After a leap, the melody's tendency to turn back is called…", "a": "melodic regression (gap fill)", "w": ["step inertia", "entrainment", "hypermeter"], "hint": "It fills in the space it skipped.", "why": "The melody heads back toward the middle of its range."},
  {"s": 5, "q": "After a small step, a melody tends to continue in the same direction. This is…", "a": "step inertia", "w": ["step declination", "melodic regression", "pitch reversal"], "hint": "Keeps going.", "why": "One of the five habits of melodies."},
  {"s": 5, "q": "Which way do steps in melodies more often go?", "a": "down", "w": ["up", "neither", "only up at cadences"], "hint": "Step declination.", "why": "Descending steps outnumber ascending ones."},
  {"s": 5, "q": "The leading tone most strongly tends to move…", "a": "up by half step to the tonic", "w": ["down a step to 6", "up a 3rd", "down a 5th"], "hint": "Scale degree 7.", "why": "It's the strongest pull in a major key."},
  {"s": 6, "q": "After two statements of a sequence, listeners can predict…", "a": "the third statement", "w": ["the end of the piece", "a key change", "a change of meter"], "hint": "Pattern plus distance.", "why": "The idea and the distance between statements give the next one away."},
  {"s": 6, "q": "Sequences usually break off after about…", "a": "three statements", "w": ["one statement", "ten statements", "twenty statements"], "hint": "A short chain.", "why": "Often heading to a cadence."},
  {"s": 7, "q": "Groups of bars felt as strong and weak, like large-scale beats, are called…", "a": "hypermeter", "w": ["syncopation", "tessitura", "statistical learning"], "hint": "Meter above the bar.", "why": "Regular 4- and 8-bar phrases make it easy to feel."},
  {"s": 7, "q": "In a period, the first phrase usually ends with…", "a": "a half cadence", "w": ["an authentic cadence", "a modulation", "a fermata"], "hint": "Open.", "why": "The second phrase then closes with an authentic cadence."},
  {"s": 7, "q": "In the rhyme comparison, an authentic cadence ending a period is like…", "a": "the rhyme arriving at the end of the second line", "w": ["an unrhymed line", "the title of the poem", "a repeated first line"], "hint": "The second line of a couplet.", "why": "It completes what the half cadence left open."},
  {"s": 7, "q": "A deceptive cadence, in the rhyme comparison, is most like…", "a": "a surprise word where the rhyme was expected", "w": ["a perfect rhyme", "the poem's first line", "a line repeated exactly"], "hint": "Near, but not what was expected.", "why": "The expected arrival on the tonic is replaced by something close to it."},
];
