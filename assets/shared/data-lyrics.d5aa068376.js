
window.FAM = (() => {
  // ===== Lyrics and lyric analysis from a musical perspective, including which comes first. =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const F = {
    sound: [
      ["A perfect rhyme matches…", "the stressed vowel and every sound after it, with different consonants before", ["only the first letter", "only the spelling", "the number of syllables only"], "night / light; falling / calling."],
      ["A slant (near) rhyme…", "has similar but not identical sounds", ["is spelled alike but sounds different", "repeats the same word", "has no vowels"], "home / alone, time / mine: very common in songs because it sounds natural."],
      ["An eye rhyme…", "looks like a rhyme on the page but doesn't sound like one", ["is a rhyme in the middle of a line", "rhymes two stressed syllables", "is only for poetry"], "love / move."],
      ["An internal rhyme is…", "a rhyme within a line, not just at line ends", ["a rhyme scheme of AABB", "a rhyme in a different language", "a rhyme hidden in the music"], "Common in rap, where many syllables per line rhyme."],
      ["Which vowels are easiest to sustain on high notes?", "open vowels such as 'ah' and 'oh'", ["closed vowels such as 'ee'", "words ending in many consonants", "silent letters"], "Singers often modify closed vowels up high."],
      ["A rhyme scheme of ABCB means…", "only lines 2 and 4 rhyme", ["every line rhymes", "lines 1 and 3 rhyme", "no lines rhyme"], "Common in ballads and many songs; AABB and ABAB rhyme more."],
    ],
    prosody: [
      ["Prosody in songwriting means…", "matching the words' natural rhythm, stress and meaning to the music", ["the singer's tone", "the number of verses", "the key of the song"], "Good prosody makes lyrics sound natural and emotionally right."],
      ["Stressed syllables usually work best on…", "strong beats, longer notes or higher notes", ["weak offbeats only", "rests", "the shortest notes"], "Setting 'to-MOR-row' as 'TO-mor-row' sounds wrong."],
      ["A melisma is…", "one syllable sung over several notes", ["one note per syllable", "a spoken lyric", "a rhyme"], "Syllabic setting gives one note per syllable."],
      ["Word painting is…", "music that imitates the meaning of the words (rising on 'up', a held note on 'forever')", ["printing words on the score", "writing lyrics first", "a kind of rhyme"], "Renaissance madrigal composers made it famous; songwriters still use it."],
      ["Why might a long, important word be placed at the melody's highest point?", "the peak draws attention and gives the word emotional weight", ["high notes are quieter", "it shortens the song", "rhymes require it"], "Climaxes in melody and meaning reinforce each other."],
    ],
    form: [
      ["In a verse–chorus song, the verses usually…", "have new words each time and tell the story or give details", ["repeat exactly", "contain the title every line", "are instrumental"], "The chorus usually repeats its words and states the main idea."],
      ["The hook is…", "the most memorable, repeated part, often containing the title", ["the final chord", "the bass line only", "the album cover"], "Hooks can be lyrical, melodic, rhythmic or instrumental."],
      ["A pre-chorus…", "builds anticipation between verse and chorus", ["ends the song", "repeats the bridge", "is always spoken"], "Often rises in melody or harmonic tension."],
      ["A bridge in a pop song usually…", "brings a new angle, musically and lyrically, before a final chorus", ["repeats the first verse", "is the introduction", "removes the vocals"], "New chords, a new perspective, or a turn in the story."],
      ["In AABA song form (32-bar form), the B section is called…", "the bridge (or release)", ["the hook", "the coda", "the verse"], "The title is often in the first or last line of the A sections."],
      ["A refrain is…", "a line that returns at the end of each verse", ["a long instrumental solo", "a change of key", "a silence"], "Strophic songs often use a refrain instead of a separate chorus."],
    ],
    first: [
      ["When composers set an existing poem (as in most art song), what comes first?", "the words", ["the music", "the arrangement", "the recording"], "The composer responds to a finished text."],
      ["A topliner writing over a producer's instrumental track usually works…", "music first: melody (often sung with placeholder syllables), then lyrics", ["lyrics first, then the track", "with no melody", "only on the drums"], "Placeholder or 'mumble' lyrics help find a natural rhythm and vowel sounds."],
      ["An advantage of writing lyrics first is…", "the music can shape itself to the words' meaning and rhythm", ["the melody is always catchier", "rhymes are unnecessary", "it's the only professional method"], "Text-first setting often gives strong prosody."],
      ["An advantage of writing music first is…", "a strong melody and groove are in place, and words can be fitted to them", ["lyrics never need revising", "prosody takes care of itself", "it guarantees a hit"], "The risk is awkward stresses or vague words filling space."],
      ["Many songwriting teams and singer-songwriters…", "write words and music together, going back and forth", ["never revise", "always write lyrics last", "always write music last"], "Often a title or hook line arrives with its melody at the same time."],
      ["Starting from a strong title is common because…", "the title often becomes the hook and focuses the song", ["titles are required by law", "titles set the tempo", "it avoids rhymes"], "Many writers build the chorus around the title, then write verses that lead to it."],
    ],
  };
  const RH = [["night / light", "perfect rhyme"], ["stone / bone", "perfect rhyme"], ["away / today", "perfect rhyme"], ["falling / calling", "two-syllable (feminine) perfect rhyme"], ["mother / brother", "two-syllable (feminine) perfect rhyme"], ["dancing / romancing", "two-syllable (feminine) perfect rhyme"],
    ["home / alone", "slant (near) rhyme"], ["time / mine", "slant (near) rhyme"], ["love / enough", "slant (near) rhyme"], ["heart / hard", "slant (near) rhyme"], ["love / move", "eye rhyme"], ["cough / though", "eye rhyme"], ["great / meat", "eye rhyme"]];
  const ST = [["tomorrow", 2, 3], ["forever", 2, 3], ["yesterday", 1, 3], ["beautiful", 1, 3], ["believe", 2, 2], ["morning", 1, 2], ["together", 2, 3], ["alone", 2, 2], ["river", 1, 2], ["December", 2, 3], ["imagine", 2, 3], ["remember", 2, 3], ["wonderful", 1, 3], ["tonight", 2, 2], ["promise", 1, 2], ["guitar", 2, 2], ["today", 2, 2], ["happen", 1, 2], ["understand", 3, 3], ["electric", 2, 3]];
  const ORD = ["", "1st", "2nd", "3rd"];
  const GEN = {
    sound: H => { const [p, t] = H.rnd(RH); return H.mc(`What kind of rhyme is “${p}”?`, t, ["perfect rhyme", "two-syllable (feminine) perfect rhyme", "slant (near) rhyme", "eye rhyme"], { "perfect rhyme": "The stressed vowel and everything after it match.", "two-syllable (feminine) perfect rhyme": "Both syllables after the stress match, with the stress on the next-to-last syllable.", "slant (near) rhyme": "The sounds are close but not identical.", "eye rhyme": "They look alike but sound different." }[t]); },
    prosody: H => { const [w, s, n] = H.rnd(ST); return H.mc(`Which syllable of “${w}” is stressed, and so belongs on a strong beat or longer note?`, `the ${ORD[s]} syllable`, [1, 2, 3].slice(0, Math.max(n, 2)).filter(x => x !== s).map(x => `the ${ORD[x]} syllable`).concat(n === 2 ? ["no syllable"] : []), `Say it aloud: the ${ORD[s]} syllable of “${w}” is the stressed one.`); },
  };
  const bcc = (b, ch, sym) => ({ b: [[{ k: [b], d: "q" }, { k: ch, d: "q" }, { k: ch, d: "q" }]] });
  const pros = { type: "score", clefs: ["treble", "bass"], time: "3/4", vf: "C", sig: {}, bpm: 100, minBar: 170, bars: [
    { t: [[{ k: [], d: "q" }, { k: [], d: "q" }, { k: ["E4"], d: "q", ly: "to-" }]], b: [[{ k: [], d: "hd" }]] },
    Object.assign({ t: [[{ k: ["G4"], d: "h", ly: "MOR-", sym: "C" }, { k: ["F4"], d: "q", ly: "row" }]] }, bcc("C3", ["E3", "G3", "C4"])),
    Object.assign({ t: [[{ k: ["G4"], d: "h", ly: "TO-", sym: "Am7" }, { k: ["E4"], d: "q", ly: "mor-" }]] }, bcc("A2", ["G3", "C4", "E4"])),
    Object.assign({ t: [[{ k: ["F4"], d: "h", ly: "row ✗", sym: "Dm7" }, { k: [], d: "q" }]] }, bcc("D3", ["F3", "A3", "C4"])),
    Object.assign({ t: [[{ k: [], d: "hd", sym: "G7" }]] }, bcc("G2", ["F3", "B3", "D4"]))] };

  // ---------- rhyme generator (CMU Pronouncing Dictionary, 22,000 common words: assets/rhymes.txt) ----------
  const RG = { data: null, loading: null, kind: "perfect", q: "" };
  const isV = p => /\d$/.test(p), base = p => { const b = p.replace(/\d/, ""); return b === "AO" ? "AA" : b; };   // AO and AA merged (most American speakers rhyme "caught" and "cot")
  function rgLoad() { if (RG.data) return Promise.resolve(RG.data); if (!RG.loading) RG.loading = fetch("assets/rhymes.txt").then(r => r.text()).then(t => { const W = [], P = new Map(); t.split("\n").forEach(l => { const [w, ph] = l.split("|"); if (w && ph) { W.push([w, ph.split(" ")]); if (!P.has(w)) P.set(w, ph.split(" ")); } }); RG.data = { W, P }; return RG.data; }); return RG.loading; }
  function rpart(ph) { let i = -1; for (let j = ph.length - 1; j >= 0; j--) if (/1$/.test(ph[j])) { i = j; break; } if (i < 0) for (let j = ph.length - 1; j >= 0; j--) if (/2$/.test(ph[j])) { i = j; break; } if (i < 0) for (let j = ph.length - 1; j >= 0; j--) if (isV(ph[j])) { i = j; break; } return i < 0 ? 0 : i; }
  const PAIR = [["P", "B"], ["T", "D"], ["K", "G"], ["F", "V"], ["TH", "DH"], ["S", "Z"], ["SH", "ZH"], ["CH", "JH"], ["M", "N"], ["N", "NG"], ["M", "NG"], ["L", "R"]];
  const VNEAR = [["IH", "IY"], ["EH", "AE"], ["AH", "AA"], ["AA", "AO"], ["AH", "AO"], ["UH", "UW"], ["OW", "AO"], ["EY", "EH"], ["AY", "OY"], ["AW", "OW"], ["ER", "AH"], ["IH", "EH"]];
  const near = (a, b, L) => a === b || L.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  function classify(q, w) {   // q, w: phone arrays → set of rhyme kinds
    const qi = rpart(q), wi = rpart(w), qr = q.slice(qi).map(base), wr = w.slice(wi).map(base), out = new Set();
    const same = qr.join(" ") === wr.join(" ");
    if (same) { const qo = qi ? base(q[qi - 1]) : "", wo = wi ? base(w[wi - 1]) : ""; if (qo !== wo) { out.add("perfect"); if (qr.filter(p => isV(p + "0") && /^[AEIOU]/.test(p)).length >= 2) out.add("multi"); } else out.add("identical"); return out; }
    const qv = qr.filter(p => /^[AEIOU]/.test(p)), wv = wr.filter(p => /^[AEIOU]/.test(p)), qc = qr.filter(p => !/^[AEIOU]/.test(p)), wc = wr.filter(p => !/^[AEIOU]/.test(p));
    // slant: same shape with one small difference (a near vowel, a near consonant, or one extra/missing final consonant)
    if (qr.length === wr.length) { let diff = 0, ok = true; qr.forEach((p, i) => { if (p !== wr[i]) { diff++; if (!(near(p, wr[i], VNEAR) || near(p, wr[i], PAIR))) ok = false; } }); if (ok && diff === 1) out.add("slant"); }
    else if (Math.abs(qr.length - wr.length) === 1) { const [a, b] = qr.length > wr.length ? [qr, wr] : [wr, qr]; if (a.slice(0, -1).join(" ") === b.join(" ") && !/^[AEIOU]/.test(a[a.length - 1])) out.add("slant2"); }
    if (qv.join() === wv.join() && qc.join() !== wc.join()) out.add("assonance");
    const tail = a => { const r = []; for (let j = a.length - 1; j >= 0 && !/^[AEIOU]/.test(a[j]); j--) r.unshift(a[j]); return r.join(" "); };
    if (tail(qr) && tail(qr) === tail(wr) && qv[0] !== wv[0]) out.add("consonance");
    return out;
  }
  const RKIND = { perfect: ["Perfect", "same sounds from the last stressed vowel to the end, with a different consonant before it"], multi: ["Two-syllable or more", "perfect rhymes that match across two or more syllables (feminine rhymes)"], slant: ["Slant (near)", "almost the same: one vowel or consonant is close but not identical"], assonance: ["Assonance", "same vowel sounds, different consonants"], consonance: ["Consonance", "same final consonant sound, different vowel"], identical: ["Identical", "same sounds including the consonant before the vowel (leave / believe)"], eye: ["Eye rhyme", "spelled alike but sounding different"] };
  async function rgRun() {
    const box = document.getElementById("rgOut"); if (!box) return; const q = (document.getElementById("rgQ").value || "").trim().toLowerCase(); RG.q = q;
    if (!q) { box.innerHTML = ""; return; } box.innerHTML = "<p class=\"lnote\">Looking…</p>";
    let D; try { D = await rgLoad(); } catch (e) { box.innerHTML = "<p class=\"lnote\">The word list couldn't be loaded.</p>"; return; }
    const qp = D.P.get(q); if (!qp) { box.innerHTML = `<p class="lnote">“${esc(q)}” isn't in this dictionary of common words. Try another spelling or a related word.</p>`; return; }
    const res = [], res2 = []; const end = q.length >= 4 ? q.slice(-3) : q.slice(-2);
    for (const [w, ph] of D.W) { if (w === q || w.includes("'") || !/[aeiouy]/.test(w)) continue;
      if (RG.kind === "eye") { if (w.length > 2 && end.length >= 2 && w.endsWith(end) && !classify(qp, ph).has("perfect") && rpart(ph) >= 0 && base(ph[rpart(ph)]) !== base(qp[rpart(qp)])) res.push(w); }
      else { const c = classify(qp, ph); if (c.has(RG.kind)) res.push(w); else if (RG.kind === "slant" && c.has("slant2") && res2.length < 40) res2.push(w); }
      if (res.length >= 80) break; }
    if (RG.kind === "slant") res.push(...res2.slice(0, Math.max(0, 80 - res.length)));
    const syl = w => D.P.get(w).filter(isV).length, groups = {};
    res.forEach(w => { const n = syl(w); (groups[n] = groups[n] || []).push(w); });
    box.innerHTML = res.length ? `<p class="lnote">${RKIND[RG.kind][0]}${/rhyme$/.test(RKIND[RG.kind][0]) ? "s" : /^(Assonance|Consonance)$/.test(RKIND[RG.kind][0]) ? " matches" : " rhymes"} for <b>${esc(q)}</b> (${qp.join(" ").replace(/\d/g, "")}), most common words first:</p>` + Object.keys(groups).sort((a, b) => a - b).map(n => `<p class="rgrow"><span class="rgn">${n} syllable${n > 1 ? "s" : ""}</span> ${groups[n].map(w => `<button class="rgw" data-rgw="${esc(w)}">${esc(w)}</button>`).join(" ")}</p>`).join("")
      : `<p class="lnote">No ${RKIND[RG.kind][0].toLowerCase()} rhymes found for “${esc(q)}” among common words.${RG.kind === "multi" ? " Two-syllable rhymes need a word stressed before its last syllable, like “tomorrow” or “table”." : ""}</p>`;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rgToy = () => `<div class="toy"><div class="toy-row"><label for="rgQ">Word <input type="text" id="rgQ" value="${esc(RG.q || "night")}" autocomplete="off" spellcheck="false"></label><button class="play" data-rg="go">Find rhymes</button></div>
    <div class="toy-row" role="group" aria-label="Kind of rhyme">${Object.entries(RKIND).map(([k, [l, d]]) => `<button class="play" data-rgk="${k}" aria-pressed="${RG.kind === k}" title="${d}">${l}</button>`).join("")}</div>
    <p class="lnote" id="rgDesc">${RKIND[RG.kind][0]}: ${RKIND[RG.kind][1]}.</p><div id="rgOut" aria-live="polite"></div>
    <p class="lnote">Pronunciations from the <a href="http://www.speech.cs.cmu.edu/cgi-bin/cmudict" target="_blank" rel="noopener">CMU Pronouncing Dictionary</a> (American English), limited to about 22,000 common words. Select a result to look up its rhymes.</p></div>`;
  if (!window.__rgWired) { window.__rgWired = true;
    document.addEventListener("click", e => { const k = e.target.closest("[data-rgk]"); if (k) { RG.kind = k.dataset.rgk; document.querySelectorAll("[data-rgk]").forEach(b => b.setAttribute("aria-pressed", String(b === k))); const d = document.getElementById("rgDesc"); if (d) d.textContent = `${RKIND[RG.kind][0]}: ${RKIND[RG.kind][1]}.`; rgRun(); return; }
      if (e.target.closest("[data-rg]")) { rgRun(); return; } const w = e.target.closest("[data-rgw]"); if (w) { document.getElementById("rgQ").value = w.dataset.rgw; rgRun(); document.getElementById("rgQ").focus(); } });
    document.addEventListener("keydown", e => { if (e.target.id === "rgQ" && e.key === "Enter") { e.preventDefault(); rgRun(); } });
  }

  // ---------- the "tomorrow" example: a synthetic singer, click track and boom-chuck-chuck piano ----------
  let PAC = null, pbus = null;
  function playPros() {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; if (!PAC) PAC = new C(); if (PAC.state === "suspended") PAC.resume();
    if (pbus) { const o = pbus; o.gain.setTargetAtTime(0, PAC.currentTime, .03); setTimeout(() => o.disconnect(), 300); } pbus = PAC.createGain(); pbus.connect(PAC.destination);
    const b = 60 / 100, t0 = PAC.currentTime + .1, mf = m => 440 * Math.pow(2, (m - 69) / 12);
    const VF = { u: [320, 870, 2250], o: [500, 860, 2450], ah: [700, 1150, 2600] };
    const nzb = PAC.createBuffer(1, PAC.sampleRate, PAC.sampleRate), nd = nzb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const sing = (m, t, d, v, cons) => {   // sawtooth "voice" through vowel formants, with a consonant at the start
      const o = PAC.createOscillator(), g = PAC.createGain(), mix = PAC.createGain(), l = PAC.createOscillator(), lg = PAC.createGain(); o.type = "sawtooth"; o.frequency.value = mf(m); l.frequency.value = 5.5; lg.gain.value = 12; l.connect(lg); lg.connect(o.detune);
      VF[v].forEach((f, i) => { const bp = PAC.createBiquadFilter(), ga = PAC.createGain(); bp.type = "bandpass"; bp.frequency.value = f; bp.Q.value = f / (70 + 40 * i); ga.gain.value = [2.6, 1.6, .7][i]; o.connect(bp); bp.connect(ga); ga.connect(mix); });
      mix.connect(g); g.connect(pbus); const tv = t + (cons === "t" ? .05 : .03);
      g.gain.setValueAtTime(0, t); if (cons === "m" || cons === "r") g.gain.linearRampToValueAtTime(.12, t + .05); g.gain.linearRampToValueAtTime(.3, tv + .04); g.gain.setValueAtTime(.3, t + d - .1); g.gain.linearRampToValueAtTime(0, t + d - .02);
      o.start(t); o.stop(t + d); l.start(t + .2); l.stop(t + d);
      if (cons === "t") { const n = PAC.createBufferSource(), hp = PAC.createBiquadFilter(), ng = PAC.createGain(); n.buffer = nzb; hp.type = "highpass"; hp.frequency.value = 3500; ng.gain.setValueAtTime(.25, t); ng.gain.exponentialRampToValueAtTime(.001, t + .05); n.connect(hp); hp.connect(ng); ng.connect(pbus); n.start(t); n.stop(t + .06); }
    };
    const clickAt = (t, hi) => { const o = PAC.createOscillator(), g = PAC.createGain(); o.frequency.value = hi ? 1600 : 1000; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(hi ? .28 : .17, t + .001); g.gain.exponentialRampToValueAtTime(.001, t + .05); o.connect(g); g.connect(pbus); o.start(t); o.stop(t + .06); };
    const piano = (m, t, d, v) => { const f = mf(m), g = PAC.createGain(), lp = PAC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = Math.min(6000, f * 6); lp.connect(g); g.connect(pbus); [[1, 1], [2, .4], [3, .15]].forEach(([h, a]) => { const o = PAC.createOscillator(), og = PAC.createGain(); o.type = "triangle"; o.frequency.value = f * h; og.gain.value = a; o.connect(og); og.connect(lp); o.start(t); o.stop(t + d + .5); }); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2 * v, t + .005); g.gain.setTargetAtTime(.06 * v, t + .01, .3); g.gain.setTargetAtTime(0, t + d, .08); };
    for (let i = 0; i < 15; i++) clickAt(t0 + i * b, i % 3 === 0);
    [[64, 2, 1, "u", "t"], [67, 3, 2, "o", "m"], [65, 5, 1, "o", "r"], [67, 6, 2, "u", "t"], [64, 8, 1, "o", "m"], [65, 9, 2, "o", "r"]].forEach(([m, bt, len, v, c]) => sing(m, t0 + bt * b, len * b * .97, v, c));
    [[48, [52, 55, 60]], [45, [55, 60, 64]], [50, [53, 57, 60]], [43, [53, 59, 62]]].forEach(([bass, ch], i) => { const bar = t0 + (3 + i * 3) * b; piano(bass, bar, b * .9, 1.1); [1, 2].forEach(k => ch.forEach(m => piano(m, bar + k * b, b * .5, .55))); });
  }
  if (!window.__tmWired) { window.__tmWired = true; let tmA = null, tmB = null;   // "tomorrow" sung three ways (Prosody step)
    document.addEventListener("click", e => { const b = e.target.closest("[data-tm]"); if (!b) return;
      if (tmA) { tmA.pause(); if (tmB) tmB.classList.remove("on"); if (tmB === b) { tmA = tmB = null; return; } }
      tmA = new Audio(`assets/audio/lyrics/tomorrow-${b.dataset.tm}.mp3`); tmB = b; b.classList.add("on");
      tmA.addEventListener("ended", () => { b.classList.remove("on"); tmA = tmB = null; }); tmA.play().catch(() => b.classList.remove("on")); }); }
  if (!window.__tmsWired) { window.__tmsWired = true; let au = null;   // "tomorrow": press a syllable to move the stress there and hear that take
    document.addEventListener("click", e => { const b = e.target.closest("[data-tms]"); if (!b) return; const fig = b.closest(".ly-pick"), k = +b.dataset.tms, S = ["to", "mor", "row"];
      fig.querySelectorAll("[data-tms]").forEach((x, i) => { const on = i === k; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); x.querySelector("b").textContent = on ? S[i].toUpperCase() : S[i]; x.querySelector("small").textContent = on ? "strong" : "weak"; });
      fig.querySelector(".ly-tmv").innerHTML = S.map((x, i) => i === k ? `<b>${x.toUpperCase()}</b>` : x).join("-") + (k === 1 ? ": the natural stress. It sounds right." : ": the stress is on the wrong syllable, so it sounds odd.");
      if (au) au.pause(); au = new Audio(`assets/audio/lyrics/tomorrow-${k + 1}.mp3`); au.play().catch(() => {}); }); }
  if (!window.__prWired) { window.__prWired = true; document.addEventListener("click", e => { if (e.target.closest("[data-pros]")) playPros(); }); }
  // ===== rhyme as rhythm: play-along charts. Each box is a bar (or a two-bar unit), with the time it starts in the recording;
  // the box being heard lights up. Add ?tap=1 to the page address to record new bar times while listening (T or the Tap button). =====
  const BG = [1.88, 3.69, 5.71, 7.83, 9.78, 11.68, 13.61, 15.49, 17.37, 19.23, 21.06, 22.83, 24.59, 26.4, 28.24];   // And I Bid You Goodnight: the 15 strong beats
  const rhSync = (id, file, label, cols, rows, cap) => `<figure class="lfig rh-fig rh-sync" data-rh="${id}">
      <audio controls preload="none" src="assets/audio/lyrics/${file}.mp3" aria-label="${label}" style="width:100%">Your browser can't play this audio clip.</audio>
      <div class="rh-grid" role="group" aria-label="${label}: one box per bar; the box you're hearing lights up. Click a box to play from there." style="--n:${cols}">
      ${rows.map(([lab, cells]) => `<span class="rh-lab">${lab}</span>${cells.map(([t, txt, k, span]) => `<button type="button" class="rh-c${k ? " " + k : ""}" data-t="${t}"${span ? ` style="grid-column:span ${span}"` : ""}>${txt}</button>`).join("")}${cells.reduce((n, c) => n + (c[3] || 1), 0) < cols ? `<span style="grid-column:span ${cols - cells.reduce((n, c) => n + (c[3] || 1), 0)}"></span>` : ""}`).join("")}
      </div><figcaption>${cap}</figcaption>${/[?&]tap=1/.test(location.search) ? `<p class="rh-tap"><button type="button" class="pr-btn" data-rhtap>Tap (T): mark a bar</button> <button type="button" class="pr-btn" data-rhclr>Clear</button><textarea readonly rows="2" style="width:100%"></textarea></p>` : ""}</figure>`;
  const rhEnd = () => rhSync("bid", "i-bid-you-goodnight", "And I Bid You Goodnight, excerpt", 5, [
      ["line 1", [[0, "Lay", "pk"], [BG[0], "DOWN my dear"], [BG[1], "MO-ther, lay"], [BG[2], "DOWN and take your"], [BG[3], "REST", "r"]]],
      ["line 2", [[+(BG[4] - .47).toFixed(2), "will you", "pk"], [BG[4], "LAY your"], [BG[5], "HEAD now up-"], [BG[6], "ON your sav-ior's"], [BG[7], "BREAST", "r"]]],
      ["line 3", [[+(BG[8] - .47).toFixed(2), "", "pk"], [BG[8], "I LOVE"], [BG[9], "YOU, oh but"], [BG[10], "JE-sus loves you the"], [BG[11], "BEST", "r"]]],
      ["line 4", [[+(BG[12] - .9).toFixed(2), "and I bid you good-", "pk"], [BG[12], "NIGHT, Lord, good-"], [BG[13], "NIGHT,"], [BG[14], "GOOD-NIGHT"]]]],
    "Traditional (public domain), “And I Bid You Goodnight.” Each box is a bar, starting on its strong beat (in capitals); the first column is the pickup. The rhymes, REST, BREAST and BEST, end every line.");
  // Mr. Brightside, chorus: each two-bar unit starts on its rhyming words (times from the recording); bar 2 of each unit is halfway to the next
  const MBT = [0, 3, 6.5, 9.5, 13, 16, 19.5, 24, 27.4], MB = ["JEALOUSY", "TO THE SEA", "LULLABIES", "ALIBIS", "PRICE I PAY", "CALLING ME", "EAGER EYES", "BRIGHTSIDE"], MBK = ["a", "a", "b", "b", "c", "a", "b", "b"];
  const rhStart = () => rhSync("mb", "mr-brightside", "Mr. Brightside, chorus excerpt", 4, [0, 1, 2, 3].map(r => [`units ${2 * r + 1}–${2 * r + 2}`, [0, 1].flatMap(h => { const u = 2 * r + h; return [[MBT[u], MB[u], "r rk-" + MBK[u]], [+((MBT[u] + MBT[u + 1]) / 2).toFixed(2), "…next line", "pk"]]; })]),
    "“Mr. Brightside” (the Killers, 2003), chorus. Each two-bar unit starts with its rhyming words on beat 1 (same color = same rhyme sound); the rest of the line is the pickup into the next unit.");
  // Animaniacs: one box per beat, two bars to a row (from the melody's notation). The rhymes come every two bars at first, on beat 1; then every bar, on beat 3.
  const AQ = .3715, AB = k => .19 + (k - 1) * 4 * AQ;   // a quarter note, and where bar k starts
  const AM = [   // per bar: four beats; "w" sung, "" rest, "s:x" a syllable of the title word, otherwise a rhyme word
    ["", "w", "w", "w"], ["s:AN-", "s:i-", "s:MAN-", "s:i-"], ["ACS", "", "", "w"], ["w", "w", "w", "w"], ["MAX", "", "", "w"],
    ["w", "w", "re-LAX", "w"], ["w", "w", "col-LAPSE", "w"], ["s:AN-", "s:i-", "s:MAN-", "s:i-"], ["ACS", "", "", ""]];
  const anCell = (c, t, k) => [t, c === "w" ? "♪" : c.startsWith("s:") ? c.slice(2) : c, (c === "w" || c.startsWith("s:") ? "w" : c ? "r" : "rest") + (k === 0 ? " bar" : "")];
  const rhPat = () => rhSync("an", "animaniacs", "Animaniacs theme, excerpt", 8, [[0, 1, "pickup"], [1, 3, "bars 2–3"], [3, 5, "bars 4–5"], [5, 7, "bars 6–7"], [7, 9, "bars 8–9"]].map(([b0, b1, lab]) => [lab,
      AM.slice(b0, b1).flatMap((bar, h) => bar.map((c, k) => anCell(c, +(AB(b0 + h + 1) + k * AQ).toFixed(2), k)))]),
    "The <i>Animaniacs</i> theme (music by Richard Stone, words by Tom Ruegger, 1993), one box per beat; the left column is always beat 1 (♪ = a sung syllable). The title word lands with AN- on a downbeat and -ACS on the next one; then the rhymes come on beat 1 every two bars, speed up to beat 3 of every bar, and the last one lands back on beat 1: a rhythm made of rhymes.");
  function rhWire(root) {
    root.querySelectorAll(".rh-sync").forEach(f => {
      const a = f.querySelector("audio"), bs = [...f.querySelectorAll(".rh-c[data-t]")], T = bs.map(b => +b.dataset.t); let cur = -1, raf = 0;
      const set = () => { const x = a.currentTime; let i = -1; T.forEach((t, k) => { if (t <= x + .03 && (i < 0 || t >= T[i])) i = k; }); if (a.paused && x === 0) i = -1;
        if (i !== cur) { bs.forEach((b, k) => { b.classList.toggle("on", k === i); if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); cur = i; } };
      const loop = () => { set(); if (!a.paused && f.isConnected) raf = requestAnimationFrame(loop); };
      a.addEventListener("play", () => { cancelAnimationFrame(raf); loop(); }); ["pause", "seeked", "timeupdate", "ended"].forEach(ev => a.addEventListener(ev, set));
      const go = t => { try { a.currentTime = t; } catch (e) {} const p = a.play(); if (p && p.catch) p.catch(() => {}); };
      bs.forEach((b, k) => b.addEventListener("click", () => { if (a.readyState >= 1) return go(T[k]); a.addEventListener("loadedmetadata", () => go(T[k]), { once: true }); a.preload = "auto"; a.load(); }));
      const tap = f.querySelector("[data-rhtap]"); if (tap) { const ta = f.querySelector("textarea"), L = [], add = () => { L.push(a.currentTime.toFixed(2)); ta.value = L.join(", "); };
        tap.addEventListener("click", add); f.querySelector("[data-rhclr]").addEventListener("click", () => { L.length = 0; ta.value = ""; });
        document.addEventListener("keydown", e => { if ((e.key === "t" || e.key === "T") && !a.paused) add(); }); }
    });
  }
  // visual helpers (icons, a big-idea banner, cards, diagrams); every diagram has visible text labels, not color alone
  const IC = {
    wave: '<path d="M2 12h3l2-6 3 12 3-9 2 5 2-2h5"/>',
    count: '<path d="M4 7h4M6 5v4M4 17h4M10 12h4M16 7h4M18 5v4M16 17h4"/>',
    accent: '<path d="M6 20l6-16 6 16M8.5 14h7"/><path d="M14 2l-2 2"/>',
    mouth: '<ellipse cx="12" cy="12" rx="8" ry="5"/><path d="M4 12h16"/>',
    spark: '<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    drum: '<ellipse cx="12" cy="8" rx="8" ry="3"/><path d="M4 8v8c0 1.7 3.6 3 8 3s8-1.3 8-3V8M7 10.5v8M17 10.5v8"/>',
    fit: '<path d="M4 12l5 5L20 6"/>',
    note: '<path d="M9 18V5l10-2v13"/><circle cx="7" cy="18" r="2.2"/><circle cx="17" cy="16" r="2.2"/>',
    melisma: '<path d="M3 16c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>',
    brush: '<path d="M14 4l6 6-8 8-6-6z"/><path d="M6 12l-3 7 7-3"/>',
    peak: '<path d="M3 19l6-9 4 5 3-4 5 8z"/><path d="M16 4v4M14 6h4"/>',
    hook: '<path d="M12 3v11a4 4 0 1 1-4-4"/><circle cx="12" cy="3" r="1.4"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
    wand: '<path d="M4 20L15 9M14 4v3M19 9h-3M18 5l-2 2"/>',
    chat: '<path d="M4 4h16v11H10l-5 4v-4H4z"/>',
    map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    abc: '<path d="M3 17l3-9 3 9M4 14h4M12 8h3a2 2 0 0 1 0 4h-3zM12 12h3.5a2.5 2.5 0 0 1 0 5H12zM22 9.5a3.5 3.5 0 1 0 0 6"/>',
    ruler: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    pencil: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 20a5 5 0 0 1 6.5-4.8"/>',
    quote: '<path d="M4 4h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  };
  const icon = (k, cls = "pp-ic") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
  const BIG = (k, t) => `<div class="ly-big"><span class="ly-bigic">${icon(k, "ly-ic28")}</span><p><span class="ly-label">Big idea</span>${t}</p></div>`;
  const CARDS = items => `<ul class="pp-cards ly-cards">${items.map(([k, t, d, foot]) => `<li><span class="pp-cic">${icon(k)}</span><div><b>${t}</b><p>${d}</p>${foot ? `<p class="pp-foot">${foot}</p>` : ""}</div></li>`).join("")}</ul>`;
  const TIP = (k, t) => `<div class="pp-callout ly-try">${icon(k)}<div>${t}</div></div>`;
  const R = s => `<span class="ly-rh">${s}</span>`;
  const STRESS = `<figure class="ly-fig"><figcaption>Natural stress in “tomorrow”</figcaption><div class="ly-sylls" role="img" aria-label="to, MOR, row: the middle syllable is stressed">${[["to", 0], ["MOR", 1], ["row", 0]].map(([s, on]) => `<span class="ly-syl${on ? " on" : ""}"><b>${s}</b><small>${on ? "strong" : "weak"}</small></span>`).join("")}</div></figure>`;
  const VOWELS = `<figure class="ly-fig"><figcaption>Vowels for long, high notes</figcaption><ol class="ly-vow" aria-label="From easiest to hardest to sustain on a high note: ah, oh, eh, oo, ee">${[["ah", "easiest", 5], ["oh", "", 4], ["eh", "", 3], ["oo", "", 2], ["ee", "hardest", 1]].map(([v, l, h]) => `<li><span class="ly-bar" style="height:${h * 12 + 8}px"></span><b>${v}</b><small>${l || "&nbsp;"}</small></li>`).join("")}</ol><p class="ly-cap">Open vowels (left) ring out on high, long notes; closed vowels (right) are harder, so singers often open them up.</p></figure>`;
  const SCHEME = (name, letters, note) => `<div class="ly-scheme"><b class="ly-sname">${name}</b><ol aria-label="${name}: lines end ${letters.split("").join(", ")}">${letters.split("").map((c, i) => `<li><span class="ly-line">Line ${i + 1}</span><span class="ly-let ly-${c}">${c}</span></li>`).join("")}</ol><p>${note}</p></div>`;
  const FORM = (cap, secs) => `<figure class="ly-fig"><figcaption>${cap}</figcaption><ol class="ly-form" aria-label="${cap}: ${secs.map(s => s[1]).join(", ")}">${secs.map(([c, n, hook]) => `<li class="ly-s-${c}" style="flex:${c === "c" || c === "a" ? 1.25 : 1}"><b>${n}</b>${hook ? `<span class="ly-hook">${icon("hook", "ly-ic14")}hook</span>` : ""}</li>`).join("")}</ol></figure>`;
  const ROUTES = items => `<ul class="ly-routes">${items.map(([k, t, how, plus, minus, who]) => `<li><div class="ly-rhead">${icon(k)}<b>${t}</b></div><p>${how}</p><p class="ly-plus"><span aria-hidden="true">＋</span> <b>Strength:</b> ${plus}</p><p class="ly-minus"><span aria-hidden="true">－</span> <b>Risk:</b> ${minus}</p><p class="pp-foot">${who}</p></li>`).join("")}</ul>`;
  const lesson = { steps: [
    { title: "Lyrics are sound", kick: "Syllables, stress and vowels", render: () => `${BIG("wave", "A lyric isn't only a poem. It's <b>sung</b>, so how the words <b>sound</b> matters as much as what they mean.")}
      ${CARDS([["count", "Syllables", "How many fit in a phrase: does the line feel crowded or spacious?"], ["accent", "Stress", "Which syllables are naturally strong when you say the word out loud."], ["mouth", "Vowels", "Open vowels (ah, oh) carry long, high notes; closed vowels (ee, oo) are harder up high."], ["spark", "Consonants", "Crisp consonants add rhythm and attack; clusters like “strengths” are hard to sing fast."]])}
      <div class="ly-two">${STRESS}${VOWELS}</div>` },
    { title: "Rhyme", kick: "Patterns of sound", render: () => `${BIG("link", "A rhyme is a sound that comes back. How closely it matches changes how <b>closed</b> or <b>conversational</b> a line feels.")}
      <h3>Kinds of rhyme</h3>
      ${CARDS([["link", "Perfect", `n${R("ight")} / l${R("ight")}`, "Strong, final-sounding closure."], ["melisma", "Two-syllable (feminine)", `f${R("alling")} / c${R("alling")}`, "Softer and flowing."], ["chat", "Slant (near)", `h${R("o")}me / al${R("o")}ne, t${R("i")}me / m${R("i")}ne`, "Natural and conversational: very common in songs."], ["drum", "Internal", "rhymes inside a line, not just at the end", "Momentum and density (common in rap)."], ["eye", "Eye rhyme", `l${R("ove")} / m${R("ove")}`, "Looks like a rhyme on the page, but doesn't sound like one."]])}
      <h3>Rhyme generator</h3>${rgToy()}
      <h3>Rhyme schemes</h3>
      <p>Label the end of each line with a letter; lines with the same letter rhyme.</p>
      <div class="ly-schemes">${SCHEME("AABB", "AABB", "Couplets: tight and bouncy.")}${SCHEME("ABAB", "ABAB", "Alternating: balanced.")}${SCHEME("ABCB", "ABCB", "Only lines 2 and 4 rhyme: looser, like speech.")}</div>
      ${TIP("bulb", "More rhyme sounds more tightly closed; less rhyme sounds looser and more conversational. Many songs rhyme strictly in the chorus and more loosely in the verses.")}` },
    { title: "Rhyme as rhythm", kick: "Where in the bar rhymes land", render: () => `${BIG("drum", "A rhyme happens <b>in time</b>. Where it lands in the bar shapes how a line moves and where it seems to arrive.")}
      <p>Play each example: the bar you're hearing lights up, and you can click any box to jump there.</p>
      <h3>${icon("fit", "ly-ic20")} Rhymes at the end of the line <span class="ly-tag">closing</span></h3>
      <p>Most lyrics put the rhyme at the <b>end</b> of each line. The line builds toward it, and the rhyme closes the phrase, often on a long note, like a little cadence. The traditional Bahamian spiritual “And I Bid You Goodnight” (also sung as “And We Bid You Goodnight”) works this way: each line ends on its rhyme (rest, breast, best), and the rhyme gets the longest note.</p>
      ${rhEnd()}
      <h3>${icon("spark", "ly-ic20")} Rhymes at the start of the unit <span class="ly-tag">driving</span></h3>
      <p>Some songs flip this around. In the chorus of the Killers' “Mr. Brightside,” the words of each line rush in as a <b>pickup</b>, and the rhyming word lands on <b>beat 1</b>, the start of each two-bar unit. The rest of the unit is held or filled by the band, and the next line rushes in again. The rhyme becomes the downbeat: it drives the song forward instead of closing it down.</p>
      ${rhStart()}
      <h3>${icon("drum", "ly-ic20")} Rhymes in a rhythmic pattern <span class="ly-tag">patterned</span></h3>
      <p>When rhymes come back at the <b>same spot in every bar</b>, they become a rhythm of their own, like a drum hit you can predict. The theme from <i>Animaniacs</i> uses one rhyme sound (“-ax”) over and over, placed in a pattern: first on the downbeat every two bars, then twice as often, on beat 3 of each bar, and finally back on a downbeat for the last word. The rhymes speed up like a drum fill, and the fun is hearing how many words the writers can find to land on them.</p>
      ${rhPat()}
      ${TIP("pencil", "<b>Try it:</b> write four short lines and decide where the rhyme goes: at the end (closing), at the start of the bar (driving), or on the same beat every bar (patterned). Sing each version over a beat and listen to how differently they move.")}`, after: root => rhWire(root) },
    { title: "Prosody", kick: "Words and music agree", render: (H, k, U) => `${BIG("fit", "<b>Prosody</b> is the fit between a lyric's natural rhythm, stress and meaning and the music it's set to. Stressed syllables belong on <b>strong beats, longer notes or higher notes</b>.")}
      <p>Listen to “tomorrow” sung three ways. Only one puts the stress where the word naturally has it.</p>
      <figure class="ly-fig ly-pick"><figcaption>Move the stress: press a syllable to stress it and hear it sung that way</figcaption><div class="ly-sylls" role="group" aria-label="Syllables of tomorrow. Press one to make it the stressed syllable and hear it sung">${["to", "mor", "row"].map((s, i) => `<button type="button" class="ly-syl${i === 1 ? " on" : ""}" data-tms="${i}" aria-pressed="${i === 1}"><b>${i === 1 ? s.toUpperCase() : s}</b><small>${i === 1 ? "strong" : "weak"}</small></button>`).join("")}</div><p class="ly-cap ly-tmv" role="status" aria-live="polite">to-<b>MOR</b>-row: the natural stress. Press another syllable to move it.</p></figure>
      <div class="ly-vs">${[["good", "✓ Fits", "to-<b>MOR</b>-row", "The stress is on the natural syllable.", 2], ["bad", "✗ Sounds wrong", "<b>TO</b>-mor-row", "The stress is pushed onto the first syllable.", 1], ["bad", "✗ Sounds wrong", "to-mor-<b>ROW</b>", "The stress is pushed onto the last syllable.", 3]].map(([c, h, w, d, n]) => `<div class="ly-${c}"><p class="ly-vh"><span aria-hidden="true">${h.slice(0, 1)}</span>${h.slice(1)}</p><p class="ly-word">${w}</p><p>${d}</p><button class="play ly-hear" data-tm="${n}" aria-label="Hear ${w.replace(/<\/?b>/g, "")}, ${c === "good" ? "natural stress" : "wrong stress"}"><span aria-hidden="true">▶ </span>Hear it</button></div>`).join("")}</div>
      ${U.fig(pros, "Good prosody (bars 1–2): the stressed syllable falls on a strong beat and a long note. Poor prosody (bars 3–4): the stress lands on the wrong syllable. The piano plays a boom-chuck-chuck accompaniment: bass note on beat 1, chord on beats 2 and 3.", { play: false })}
      <div class="lbtns"><button class="play" data-pros="1"><span aria-hidden="true">▶ </span>Play: sung, with click and piano</button></div>
      ${CARDS([["note", "Syllabic or melisma", "<b>Syllabic</b> setting gives one note per syllable; a <b>melisma</b> stretches one syllable over several notes."], ["brush", "Word painting", "The music imitates the words: rising on “up,” a long note on “forever,” a sudden silence on “stop.”", "Renaissance madrigal composers made it famous."], ["peak", "Emotional prosody", "The melody's peak, a surprising chord or a change in the arrangement can land on the most important words."]])}` },
    { title: "Song form and the hook", kick: "Where the words go", render: () => `${BIG("hook", "The <b>hook</b> is the most memorable part, often the title, placed where it's heard most: the first or last line of the chorus.")}
      ${FORM("A typical verse–chorus song", [["v", "Verse 1"], ["p", "Pre"], ["c", "Chorus", 1], ["v", "Verse 2"], ["p", "Pre"], ["c", "Chorus", 1], ["b", "Bridge"], ["c", "Chorus", 1]])}
      ${CARDS([["pencil", "Verse", "New words each time: the story, details and setting."], ["layers", "Pre-chorus", "Builds toward the chorus."], ["star", "Chorus", "Repeated words: the main idea, usually with the title."], ["map", "Bridge", "A new angle or turn before the last chorus."], ["clock", "Refrain", "A line returning at the end of each verse (in strophic songs, instead of a chorus)."]])}
      ${FORM("AABA (32-bar) form", [["a", "A", 1], ["a", "A", 1], ["b", "B (bridge)"], ["a", "A", 1]])}
      <p>In <b>AABA</b> form, the title usually sits in the first or last line of each A section, and the B section (the bridge, or release) contrasts.</p>` },
    { title: "Meaning and point of view", kick: "What the words say", render: () => `${BIG("heart", "Specific details let listeners <b>feel</b> an emotion instead of being told about it.")}
      ${CARDS([["people", "Point of view", "First person (I), second (you), third (she, they). A verse about “she” and a chorus to “you” changes who the song is talking to."], ["clock", "Tense and time", "Verses often move the story forward in time; the chorus stays fixed."], ["image", "Concrete images", "Objects, places and actions you can picture."], ["wand", "Figurative language", "Metaphor, simile, personification, repetition with a changed meaning."], ["chat", "Conversational tone", "Sung lyrics usually work best close to natural speech."]])}` },
    { title: "Analyzing a lyric musically", kick: "A checklist", render: () => `${BIG("search", "Work through a lyric in six passes, from the big shape down to single words and back out to the music.")}
      <ol class="ly-check">${[["map", "Map the form", "Label the sections and note which words repeat."], ["abc", "Mark the rhyme", "Write the rhyme scheme and the kinds of rhyme in each section."], ["ruler", "Measure the lines", "Count syllables and line lengths; notice where lines get longer or shorter."], ["fit", "Check prosody", "Are stressed syllables on strong beats? Where are the melismas?"], ["hook", "Find the hook", "Where does the title appear, and how often?"], ["heart", "Connect meaning and music", "What happens in the melody, harmony and arrangement on the key words (a high note, a surprising chord, a sudden drop in texture)?"]].map(([k, t, d], i) => `<li><span class="ly-cnode">${icon(k)}</span><div><span class="ly-cnum">Step ${i + 1}</span><b>${t}</b><p>${d}</p></div></li>`).join("")}</ol>` },
    { title: "Lyrics or music first?", kick: "Many ways in", render: () => `${BIG("bulb", "There's no single right order. Most professionals use several, and revise words and music together until they fit.")}
      ${ROUTES([["quote", "Words first", "A poem or finished lyric is set to music.", "strong prosody and meaning", "the melody may follow the words too closely", "Most art song; some lyricist–composer teams."], ["note", "Music first", "A melody or track comes first, sung on placeholder syllables; then the lyrics.", "strong melody and groove", "awkward stresses or filler words", "Common for topliners and producers."], ["people", "Together", "Lines arrive with their melodies and are revised back and forth.", "a natural fit", "can stall without a plan", "Many singer-songwriters and co-writing teams."], ["star", "Title first", "A strong title or hook line, then the chorus around it, then verses leading to it.", "focused songs", "can feel formulaic", "A favorite in commercial songwriting."]])}` },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };
  const ALL = Object.values(F).flat();
  function make(mode, H) { if (GEN[mode] && Math.random() < .5) return GEN[mode](H); const [q, a, w, y] = H.rnd(F[mode] || ALL); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Rhyme</b>: perfect, two-syllable (feminine), slant, internal, eye. Schemes: AABB, ABAB, ABCB.</li><li><b>Prosody</b>: stressed syllables on strong beats, long or high notes; syllabic vs melisma; word painting.</li><li><b>Form</b>: verse (details), pre-chorus (build), chorus (title, main idea), bridge (new angle), refrain; AABA.</li><li><b>Meaning</b>: point of view, tense, concrete images, figurative language.</li><li><b>Which first</b>: words first, music first, together, or title first.</li></ul>`;
  return { key: "silverapps-lyrics-v1", lesson, make, reference, modes: [{ id: "sound", kicker: "Sound and rhyme" }, { id: "prosody", kicker: "Prosody" }, { id: "form", kicker: "Song form" }, { id: "first", kicker: "Which comes first?" }], topics: [] };
})();
window.FAM.quiz = [
  {"s": 3, "q": "In most lyrics, the rhyming words land…", "a": "at the end of each line, often on a long note", "w": ["on the first word of each line", "on weak beats in the middle of the line", "anywhere, at random"], "hint": "Think of how a line closes.", "why": "An end rhyme closes the phrase, like a small cadence, and usually gets a long note."},
  {"s": 3, "q": "In “Mr. Brightside,” where do the rhyming words fall?", "a": "on beat 1, the start of each two-bar unit, after the line rushes in as a pickup", "w": ["on the last beat of each line", "only in the chorus, never in verses", "on off-beats between bars"], "hint": "The line drives toward the downbeat.", "why": "Putting the rhyme on the downbeat makes it a forward push instead of a close."},
  {"s": 3, "q": "Rhymes that land on the same beat in bar after bar (as in the Animaniacs theme) work like…", "a": "a rhythmic pattern the listener can predict, like a drum hit", "w": ["a key change", "a fade-out", "a slant rhyme"], "hint": "They line up in a column.", "why": "Regularly placed rhymes become a rhythm of their own."},
  {"s": 1, "q": "Which vowels carry long, high notes best?", "a": "open ones such as ah and oh", "w": ["closed ones such as ee and oo", "any vowel equally", "none: high notes need consonants"], "hint": "Think of how wide the mouth is.", "why": "Open vowels resonate freely; closed ones are harder up high."},
  {"s": 1, "q": "Consonant clusters, as in \"strengths,\" are…", "a": "hard to sing quickly", "w": ["the easiest sounds to sustain", "always on high notes", "never used in lyrics"], "hint": "Several consonants in a row.", "why": "Crisp single consonants add rhythm; clusters slow the singer down."},
  {"s": 1, "q": "In \"tomorrow,\" which syllable is stressed?", "a": "the middle one (-MOR-)", "w": ["the first one (to-)", "the last one (-row)", "none of them"], "hint": "Say it aloud.", "why": "to-MOR-row: the stress falls on the second syllable."},
  {"s": 1, "q": "A lyric line with many syllables in a short phrase feels…", "a": "crowded", "w": ["spacious", "silent", "slower"], "hint": "Count the syllables per beat.", "why": "Syllable count shapes how busy or open a line feels."},
  {"s": 2, "q": "night / light is a … rhyme.", "a": "perfect", "w": ["slant", "eye", "internal"], "hint": "Same sounds from the stressed vowel on.", "why": "The vowel and everything after match, with different consonants before."},
  {"s": 2, "q": "falling / calling is a…", "a": "two-syllable (feminine) rhyme", "w": ["slant rhyme", "eye rhyme", "single-syllable rhyme"], "hint": "The match spans more than the last syllable.", "why": "Both syllables after the stress match, giving a softer, flowing effect."},
  {"s": 2, "q": "home / alone is…", "a": "a slant (near) rhyme", "w": ["a perfect rhyme", "an eye rhyme", "a feminine rhyme"], "hint": "Close, but the final consonants differ.", "why": "Slant rhymes sound natural and conversational."},
  {"s": 2, "q": "love / move is…", "a": "an eye rhyme", "w": ["a perfect rhyme", "a feminine rhyme", "an internal rhyme"], "hint": "It only looks right.", "why": "The spellings match but the vowels sound different."},
  {"s": 2, "q": "Rhymes placed inside a line, common in rap, are…", "a": "internal", "w": ["eye rhymes", "slant rhymes", "end rhymes only"], "hint": "Not at the end.", "why": "Internal rhymes add momentum and density."},
  {"s": 2, "q": "The rhyme scheme ABCB means…", "a": "only lines 2 and 4 rhyme", "w": ["every line rhymes", "lines 1 and 3 rhyme", "no lines rhyme"], "hint": "Same letter, same rhyme sound.", "why": "A and C are unrhymed; the two Bs match."},
  {"s": 2, "q": "A rhyme scheme of AABB consists of…", "a": "couplets", "w": ["alternating rhymes", "no rhymes", "internal rhymes"], "hint": "Pairs of lines.", "why": "Each pair of neighboring lines rhymes."},
  {"s": 2, "q": "More rhyme makes a section sound…", "a": "more tightly closed", "w": ["looser", "more conversational", "slower"], "hint": "Many songs rhyme strictly in the chorus.", "why": "Dense rhyme sounds closed; sparse rhyme sounds looser."},
  {"s": 4, "q": "Prosody is…", "a": "the fit between words' natural rhythm, stress and meaning and the music", "w": ["the number of verses", "the singer's tone", "the key of the song"], "hint": "Words and music agreeing.", "why": "Good prosody makes the words sound natural when sung."},
  {"s": 4, "q": "Stressed syllables are usually set…", "a": "on strong beats, longer notes or higher notes", "w": ["on rests", "on the weakest beats", "always on the lowest note"], "hint": "Give them weight.", "why": "Musical emphasis should match the word's emphasis."},
  {"s": 4, "q": "One syllable sung across several notes is…", "a": "a melisma", "w": ["syllabic setting", "an eye rhyme", "a refrain"], "hint": "Many notes, one syllable.", "why": "Syllabic setting gives one note per syllable."},
  {"s": 4, "q": "Setting each word-sound to exactly one note is called … setting.", "a": "syllabic", "w": ["melismatic", "strophic", "through-composed"], "hint": "The opposite of a melisma.", "why": "Each syllable gets its own note."},
  {"s": 4, "q": "Music that imitates the text, such as rising on \"up,\" is…", "a": "word painting", "w": ["prosody", "a hook", "a slant rhyme"], "hint": "The music depicts the words.", "why": "Renaissance madrigal composers made it famous."},
  {"s": 4, "q": "Which composers made word painting famous?", "a": "Renaissance madrigal composers", "w": ["Romantic symphonists", "bebop players", "minimalists"], "hint": "Sixteenth-century vocal music.", "why": "Madrigals depicted their texts note by note."},
  {"s": 5, "q": "In a verse–chorus song, the chorus usually…", "a": "repeats its words and carries the main idea, often with the title", "w": ["has new words every time", "is instrumental", "comes only once"], "hint": "It returns.", "why": "Verses tell the story; the chorus states the main idea."},
  {"s": 5, "q": "The section that builds toward the chorus is the…", "a": "pre-chorus", "w": ["bridge", "refrain", "outro"], "hint": "Before the chorus.", "why": "It raises tension so the chorus lands."},
  {"s": 5, "q": "A bridge usually…", "a": "gives a new angle or turn before the last chorus", "w": ["repeats the first verse", "contains the title in every line", "ends the song"], "hint": "Something different near the end.", "why": "It contrasts before the final return of the chorus."},
  {"s": 5, "q": "A refrain is…", "a": "a line that returns at the end of each verse", "w": ["a section that builds tension", "an instrumental solo", "the first line of the song only"], "hint": "Found in strophic songs.", "why": "It repeats while the verse lines change."},
  {"s": 5, "q": "Where is a song's hook usually placed?", "a": "in the first or last line of the chorus", "w": ["in the middle of the second verse", "only in the intro", "only in the bridge"], "hint": "Where it's heard most.", "why": "The hook, often the title, goes where listeners will hear it repeatedly."},
  {"s": 5, "q": "In AABA (32-bar) form, the B section…", "a": "contrasts with the A sections", "w": ["repeats A exactly", "contains no melody", "is always the title"], "hint": "Also called the release.", "why": "The title usually sits in the A sections; B gives contrast."},
  {"s": 6, "q": "A lyric addressed to \"you\" is in the … person.", "a": "second", "w": ["first", "third", "fourth"], "hint": "I, you, they.", "why": "First person is I; third person is she, he or they."},
  {"s": 6, "q": "Specific objects, places and actions in a lyric are…", "a": "concrete images", "w": ["abstract statements", "slant rhymes", "refrains"], "hint": "Things you could see or touch.", "why": "Concrete details let listeners feel rather than be told."},
  {"s": 6, "q": "In many songs, the verses move the story forward in time while the chorus…", "a": "stays fixed", "w": ["changes tense every line", "tells a different story", "disappears"], "hint": "It returns with the same words.", "why": "The chorus is the constant point the story keeps returning to."},
  {"s": 6, "q": "Switching from \"she\" in a verse to \"you\" in the chorus changes…", "a": "who the song is talking to", "w": ["the key", "the tempo", "the rhyme scheme"], "hint": "Point of view.", "why": "A change of person changes the song's address."},
  {"s": 7, "q": "When checking prosody in a lyric analysis, look at whether…", "a": "stressed syllables fall on strong beats", "w": ["every line has the same rhyme", "the song is in a major key", "the title appears in the verse"], "hint": "Words versus beats.", "why": "Mismatched stresses are the most common prosody problem."},
  {"s": 8, "q": "Most art songs set an existing poem. What comes first?", "a": "the text", "w": ["the melody", "the arrangement", "the recording"], "hint": "The poem already exists.", "why": "Composers set the finished words to music."},
  {"s": 8, "q": "Topliners and producers often write…", "a": "music first, singing placeholder syllables before the words exist", "w": ["words first, always", "only instrumental music", "without any melody"], "hint": "The track comes before the lyric.", "why": "The lyric is then fitted to the melody."},
  {"s": 8, "q": "A risk of writing the music before the words is…", "a": "awkward stresses or filler words", "w": ["no melody", "too few chords", "a missing title"], "hint": "Fitting words to a fixed melody.", "why": "Words forced into a set rhythm can stress the wrong syllables."},
  {"s": 8, "q": "A risk of the title-first approach is…", "a": "songs that feel formulaic", "w": ["no hook", "no chorus", "too much rhyme"], "hint": "Built backward from the hook.", "why": "It focuses a song but can feel predictable."}
];
