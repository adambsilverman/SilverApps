
window.FAM = (() => {
  // ===== Composition: finding ideas, developing them, form, texture and craft. =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const F = {
    ideas: [
      ["A motive is…", "a short, recognizable musical idea that can be developed", ["a whole movement", "a chord progression only", "a tempo marking"], "Often just a few notes with a distinctive rhythm or interval."],
      ["Why do many composers work with constraints (a limited set of notes, a fixed rhythm, one instrument)?", "limits force decisions and often spark more original ideas", ["constraints are required by copyright law", "to make the music shorter", "constraints make music easier to play only"], "A blank page offers too many choices; a constraint gives a starting point."],
      ["A quick, rough recording or notation of an idea is called…", "a sketch", ["a master", "a part", "an orchestration"], "Capture ideas fast; refine later."],
      ["Studying how other composers solved a problem is called working from…", "models", ["samples", "stems", "presets"], "Analyze form, texture and orchestration in pieces you admire, then make your own choices."],
      ["Improvising at an instrument while composing helps because…", "the hands and ears find ideas the planning mind might not", ["it replaces notation", "it always produces finished pieces", "it avoids revision"], "Record improvisations and pick out the best moments."],
      ["When setting a text, the music usually begins from…", "the words' rhythm, stresses and meaning", ["the key signature", "the instrument list", "the title page"], "Stressed syllables generally fall on stronger beats or longer notes."],
    ],
    develop: [
      ["Playing a motive upside down (each interval in the opposite direction) is called…", "inversion", ["retrograde", "augmentation", "sequence"], "Retrograde plays it backwards; retrograde inversion does both."],
      ["Doubling a motive's note values is called…", "augmentation", ["diminution", "fragmentation", "inversion"], "Diminution halves them."],
      ["Repeating a motive at a different pitch level, usually several times in a row, is…", "a sequence", ["a canon", "an ostinato", "a cadence"], "Sequences are a quick way to build momentum or move between keys."],
      ["Fragmentation means…", "developing just part of a motive", ["deleting the motive", "playing it in a new key", "doubling it in octaves"], "Often a sign of building tension toward a climax."],
      ["Why combine repetition and variation?", "repetition makes ideas memorable; variation keeps them interesting", ["repetition is always boring", "variation is never needed", "to make the piece longer only"], "Too much repetition can feel static; too much novelty, incoherent."],
      ["An ostinato is…", "a pattern repeated many times, often in the bass or accompaniment", ["a single long note", "a free cadenza", "a key change"], "Ostinatos give a stable ground for other parts to change over."],
    ],
    form: [
      ["A short introduction usually…", "sets up the tempo, groove, key and sound before the main idea arrives", ["states every idea in the piece", "is the loudest part", "ends the piece"], "It sets the scene; the middle carries the main material."],
      ["Ternary form is…", "A B A: statement, contrast, return", ["A A A", "A B only", "through-composed"], "The return gives a sense of closure."],
      ["Through-composed music…", "keeps presenting new material rather than repeating sections", ["repeats every verse", "uses only one chord", "has no melody"], "Common in art songs that follow a story."],
      ["Strophic form…", "repeats the same music for each verse of text", ["never repeats", "alternates A and B", "is always instrumental"], "Hymns and many folk songs are strophic."],
      ["Which of these creates contrast between sections?", "changes of key, texture, register, tempo or dynamics", ["exact repetition", "the same instrumentation and dynamics throughout", "a longer title"], "Contrast in several dimensions at once makes a new section clear."],
      ["Many pieces place their main climax…", "well past the middle, then wind down", ["in the first bar", "exactly at the start of the last bar", "nowhere"], "A late climax followed by release is a very common shape."],
      ["Rondo form has…", "a recurring main section alternating with contrasting episodes (A B A C A…)", ["two halves only", "no repetition", "only variations"], "The refrain's returns organize the piece."],
    ],
    layers: [
      ["An intro that starts with a beat and adds one layer at a time (bass, then chords, then melody) is built by…", "accumulation", ["subtraction", "modulation", "retrograde"], "Each new layer is easy to hear because it enters on its own; the energy grows with every entrance."],
      ["In a typical accumulation, which layer usually enters last?", "the melody (often the vocal)", ["the beat", "the bass", "the chords"], "The groove, key and harmony are set up first, so the melody arrives on a ready-made foundation."],
      ["Why does a bass line or riff usually enter right after the beat?", "it adds pitch and the key while staying low and rhythmic, leaving the middle and top free", ["it is always the loudest part", "it replaces the drums", "it carries the lyrics"], "Low register plus a catchy rhythm: groove and key in one layer."],
      ["Middle-ground parts such as piano or rhythm-guitar chords mainly supply…", "the harmony and rhythmic fill in the middle register", ["the main tune", "the kick drum", "the song's title"], "They fill the space between the bass and the melody."],
      ["New layers in an accumulation most often enter…", "at the start of a phrase, usually every 4 or 8 bars", ["at random moments", "in the middle of a bar", "only after the first chorus"], "Phrase-length entrances make each addition feel inevitable."],
      ["To keep an accumulation clear, each new layer should…", "differ from the others in register and rhythm", ["double the bass exactly", "play the same rhythm as the drums", "be in a different key"], "Low, middle and high layers with different rhythms stay distinct."],
      ["Taking layers away one at a time (for an outro or breakdown) is…", "the reverse of accumulation: subtraction", ["a modulation", "a hemiola", "an augmentation"], "Removing layers lowers the energy just as adding them raises it."],
    ],
    endings: [
      ["Which helps an ending sound final?", "landing on the tonic on a strong beat, often while slowing down", ["ending on the dominant", "speeding up and stopping on beat 4", "adding a new melody"], "A final cadence plus a ritardando or a held chord signals arrival."],
      ["Repeating the last line or phrase two or three times before stopping is called…", "a tag", ["a fade-out", "a bridge", "an accumulation"], "The last repeat is often slowed down."],
      ["Bringing back the introduction's music at the very end makes…", "a bookend ending that frames the piece", ["a modulation", "a fade-out", "a tag"], "Listeners recognize the opening, which tells them the piece is closing."],
      ["Gradually lowering the volume while the music keeps repeating is…", "a fade-out", ["a ritardando", "a button", "a coda"], "A studio ending: the music seems to keep going into the distance."],
      ["A short, sharp final chord or hit after the last phrase is…", "a button (or stinger)", ["a tag", "a coda", "a fermata"], "It punctuates the end with a clean stop."],
      ["Letting layers drop out one at a time until only one is left makes…", "a subtraction ending: accumulation in reverse", ["a fade-out", "a tag", "a bookend"], "It pairs naturally with an accumulation intro."],
      ["A short closing section after the main material, often over a held tonic, is a…", "coda", ["bridge", "pre-chorus", "verse"], "Coda is Italian for “tail.”"],
      ["Ending on an unexpected chord, or before the phrase resolves, gives…", "an open ending that leaves a question", ["the strongest possible closure", "a modulation", "a fade-out"], "Use it on purpose: listeners hear it as unfinished."],
    ],
    craft: [
      ["Writing idiomatically means…", "writing what suits the instrument and is comfortable for the player", ["using only whole notes", "copying another piece", "avoiding all difficult passages"], "Check ranges, breathing, bowing, hand position and page turns."],
      ["Close-position chords in a low register tend to…", "sound muddy", ["sound bright", "sound out of tune by themselves", "disappear"], "Spread low chords out (like the harmonic series) and keep close spacing higher up."],
      ["Why ask performers to read through drafts?", "they find problems and possibilities the score doesn't reveal", ["to fill time", "because software can't print", "it's required for copyright"], "Their feedback on playability, balance and notation is invaluable."],
      ["When revising, a useful first question is…", "does each section do its job, and is it the right length?", ["how many notes can be added?", "which font is best?", "how loud is the computer playback?"], "Cutting is often the most effective revision."],
      ["Software playback of a draft…", "can hide balance and playability problems", ["is exactly what live players will sound like", "is required before revising", "makes notation unnecessary"], "Imagine the real players: breath, bow changes, effort and blend."],
      ["Writer's block is often eased by…", "changing something: a constraint, an instrument, a time limit, or starting in the middle", ["waiting for inspiration only", "never sketching", "throwing away all drafts"], "Momentum matters more than perfection in early drafts."],
    ],
  };
  const LET = "CDEFGAB";
  const GEN = {
    develop: H => {
      const start = Math.floor(Math.random() * 3) + 7, steps = [start]; for (let i = 0; i < 3; i++) { let d; do d = H.rnd([-2, -1, 1, 1, 2, 3]); while (steps[i] + d < 3 || steps[i] + d > 13); steps.push(steps[i] + d); }
      const nm = s => s.map(x => LET[((x % 7) + 7) % 7]).join(" ");
      const inv = steps.map(x => 2 * steps[0] - x), ret = steps.slice().reverse(), seq = steps.map(x => x + 1);
      const ops = [["inversion", inv, "each step goes the opposite way from the same first note"], ["retrograde", ret, "the notes in reverse order"], ["a sequence a step higher", seq, "every note one scale step higher"]];
      const [name, res, why] = H.rnd(ops);
      return H.mc(`The motive ${nm(steps)} (in C major). Which is its ${name}?`, nm(res), ops.filter(o => o[0] !== name).map(o => nm(o[1])).concat([nm(steps.map(x => x - 1))]), `${name[0].toUpperCase() + name.slice(1)}: ${why}.`);
    },
  };
  const motif = { type: "score", clefs: ["treble"], time: "4/4", vf: "C", sig: {}, bpm: 96, minBar: 200, bars: [
    { t: [[{ k: ["E4"], d: "8", ly: "motive" }, { k: ["F4"], d: "8" }, { k: ["G4"], d: "q" }, { k: ["C5"], d: "h" }]] },
    { t: [[{ k: ["F4"], d: "8", ly: "sequence" }, { k: ["G4"], d: "8" }, { k: ["A4"], d: "q" }, { k: ["D5"], d: "h" }]] },
    { t: [[{ k: ["E5"], d: "8", ly: "inversion" }, { k: ["D5"], d: "8" }, { k: ["C5"], d: "q" }, { k: ["G4"], d: "h" }]] },
    { t: [[{ k: ["E4"], d: "q", ly: "augmentation" }, { k: ["F4"], d: "q" }, { k: ["G4"], d: "h" }]] },
    { t: [[{ k: ["E4"], d: "8", ly: "fragment" }, { k: ["F4"], d: "8" }, { k: ["G4"], d: "q" }, { k: ["F4"], d: "8" }, { k: ["G4"], d: "8" }, { k: ["A4"], d: "q" }]] }] };
  // ===== “The Hardest Geometry Problem in the World” (Mark Mothersbaugh, Rushmore): sections of the annotated-score video =====
  const HG = [[0, "First idea, at a brisk tempo", "the idea, the idea repeated, then started and extended; the extension is reflected downward"],
    [5.5, "Repetition, with harmony", "the first four bars again, with harmony added below"],
    [11, "Sequence", "a bar of two notes (chords) moves down a step each time; a bass line is added"],
    [16.5, "Sequence, adapted", "the sequence repeats but turns into a rising figure"],
    [22.5, "Second idea, at a slower tempo", "part 1, then part 2, then part 2 moved downward, and moved down again"],
    [30, "Second idea restarted, then free change", "it starts the same way, then goes somewhere new"]];
  function hgWire(root) {
    const f = root.querySelector(".hg-fig"); if (!f) return; const v = f.querySelector("video"), bs = [...f.querySelectorAll(".hg-ch button")];
    const set = () => { const x = v.currentTime; let i = -1; HG.forEach((h, k) => { if (h[0] <= x + .05) i = k; }); if (v.paused && x === 0) i = -1; bs.forEach((b, k) => { b.classList.toggle("on", k === i); if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); };
    ["timeupdate", "seeked", "pause", "play", "ended"].forEach(ev => v.addEventListener(ev, set));
    const go = t => { try { v.currentTime = t; } catch (e) {} const p = v.play(); if (p && p.catch) p.catch(() => {}); set(); };
    bs.forEach(b => b.addEventListener("click", () => { const t = +b.dataset.t; if (v.readyState >= 1) return go(t); v.addEventListener("loadedmetadata", () => go(t), { once: true }); v.load(); }));
  }
  // ===== “Billie Jean” (Michael Jackson, 1982): the opening as an accumulation, and its four layers as loops =====
  // In the recording (117 BPM, one bar = 2.05 s): drums alone from 0:00, bass from bar 3 (0:04), synth chords from bar 11 (0:20),
  // voice from bar 15 (0:29). The stems are loops: drums and bass one bar, synth and vocal two bars.
  const BJ = "assets/audio/billie-jean/", BJ_END = 34;
  const BJ_MARK = [[0, "Drums", "drums", "bar 1"], [4.1, "+ Bass line", "bass", "bar 3"], [20.5, "+ Synth chords", "synth", "bar 11"], [28.6, "+ Voice", "vocals", "bar 15"]];
  const BJ_COL = { drums: "#d9534f", bass: "#2f6fb5", synth: "#e0a21b", vocals: "#3d9a50" };
  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  const bjView = () => `<figure class="lfig bj-fig"><audio controls preload="none" src="${BJ}billie-jean-intro.mp3" aria-label="Michael Jackson, Billie Jean, opening (about 34 seconds)"></audio>
    <div class="bj-line" role="group" aria-label="Where each layer enters: click a section to hear the recording from there">${BJ_MARK.map(([t, nm, id, bar], i) => { const e = i + 1 < BJ_MARK.length ? BJ_MARK[i + 1][0] : BJ_END;
      return `<button type="button" class="bj-seg" data-t="${t}" style="left:${t / BJ_END * 100}%;width:${(e - t) / BJ_END * 100}%;--c:${BJ_COL[id]}" aria-label="${nm.replace("+ ", "")} enters at ${mmss(t)} (${bar}): play from here"></button>`; }).join("")}
      <span class="bj-head" aria-hidden="true"></span></div>
    <div class="bj-keys" role="group" aria-label="Layer entrances">${BJ_MARK.map(([t, nm, id, bar]) => `<button type="button" class="bj-key" data-t="${t}" style="--c:${BJ_COL[id]}" aria-label="${nm.replace("+ ", "")} enters at ${mmss(t)} (${bar}): play from here"><i aria-hidden="true"></i><span><b>${nm}</b><small>${mmss(t)} · ${bar}</small></span></button>`).join("")}</div>
    <p class="bj-now" aria-live="polite">Press play: the bar fills in as the layers arrive.</p>
    <figcaption>Michael Jackson, “Billie Jean” (1982), the opening. Drums alone for two bars, then the bass line (bar 3), the synth chords (bar 11) and the voice (bar 15): every entrance on a bar line, every layer in its own register.</figcaption></figure>`;
  function bjWire(root) {
    const f = root.querySelector(".bj-fig"); if (!f) return; const a = f.querySelector("audio"), segs = [...f.querySelectorAll(".bj-seg")], keys = [...f.querySelectorAll(".bj-key")], head = f.querySelector(".bj-head"), now = f.querySelector(".bj-now");
    let cur = -2, raf = 0;
    const set = () => { const x = a.currentTime; head.style.left = Math.min(100, x / BJ_END * 100) + "%"; let i = -1; BJ_MARK.forEach((m, k) => { if (m[0] <= x + .05) i = k; }); if (a.paused && x === 0) i = -1;
      [segs, keys].forEach(g => g.forEach((s, k) => { s.classList.toggle("past", k <= i); s.classList.toggle("on", k === i); }));
      if (i !== cur) { cur = i; now.textContent = i < 0 ? "Press play: the bar fills in as the layers arrive." : `${mmss(BJ_MARK[i][0])}: ${BJ_MARK.slice(0, i + 1).map(m => m[1].replace("+ ", "").replace(" alone", "").toLowerCase()).join(" + ")}${i ? " (new layer: " + BJ_MARK[i][1].replace("+ ", "").toLowerCase() + ")" : ""}.`; } };
    const loop = () => { set(); if (!a.paused && root.isConnected) raf = requestAnimationFrame(loop); };
    a.addEventListener("play", () => { cancelAnimationFrame(raf); loop(); }); ["pause", "seeked", "timeupdate", "ended"].forEach(ev => a.addEventListener(ev, set));
    const go = t => { try { a.currentTime = t; } catch (e) {} const p = a.play(); if (p && p.catch) p.catch(() => {}); set(); };
    segs.concat(keys).forEach(s => s.addEventListener("click", () => { const t = +s.dataset.t; if (a.readyState >= 1) return go(t); a.addEventListener("loadedmetadata", () => go(t), { once: true }); a.preload = "auto"; a.load(); }));
  }
  // the stem player: all four loops run together from Play; each layer fades in or out on the next bar line (or phrase)
  const ST_L = [["drums", "Drums"], ["bass", "Bass"], ["synth", "Synth chords"], ["vocals", "Voice"]];
  const stemView = () => `<div class="toy hw stp" style="--hwc:#1f1f24;--hwt:#f2f2f2;--hwf:'hw-michroma'"><div class="hwplate"><span class="hwname">Stem Player</span><span class="hwmodel">BJ-4</span></div>
    <div class="toy-row"><button type="button" class="play stp-go">▶ Play</button>
      <span class="stp-beats" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="stp-bar" aria-live="off">Bar –</span>
      <label class="stp-q">Changes land on <select class="stp-qs"><option value="1">the next bar</option><option value="2" selected>the next 2-bar phrase</option><option value="4">the next 4 bars</option></select></label></div>
    <div class="stp-ch" role="group" aria-label="Layers: press to bring a layer in or take it out">${ST_L.map(([id, nm]) => `<button type="button" class="stp-l" data-s="${id}" aria-pressed="false" style="--c:${BJ_COL[id]}"><span class="stp-led" aria-hidden="true"></span><b>${nm}</b><small class="stp-st">out</small></button>`).join("")}</div>
    <div class="toy-row"><button type="button" class="stp-auto">Build it for me (one layer every 2 bars)</button><button type="button" class="stp-all">All out</button></div>
    <p class="stp-now" aria-live="polite">Press Play, then bring in the drums.</p></div>`;
  const STP = { ctx: null, buf: null, src: [], g: {}, t0: 0, on: false, want: {}, live: {}, at: {}, raf: 0, L: 0 };
  async function stemLoad() {
    if (STP.buf) return STP.buf; const AC = window.AudioContext || window.webkitAudioContext; STP.ctx = STP.ctx || new AC();
    const raw = await Promise.all(ST_L.map(([id]) => fetch(BJ + id + ".wav").then(r => { if (!r.ok) throw new Error(id); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => STP.ctx.decodeAudioData(b, ok, no)))));
    // every loop becomes exactly two bars long (one-bar stems are copied twice), so they all stay in step
    const sr = raw[0].sampleRate, N = Math.max(...raw.map(b => b.length)), half = Math.round(N / 2), out = {};
    raw.forEach((b, i) => { const nb = STP.ctx.createBuffer(b.numberOfChannels, N, sr); for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c), o = nb.getChannelData(c);
      if (b.length < N * .75) { o.set(d.subarray(0, Math.min(d.length, half)), 0); o.set(d.subarray(0, Math.min(d.length, N - half)), half); } else o.set(d.subarray(0, N)); }
      out[ST_L[i][0]] = nb; });
    STP.L = N / sr / 2; STP.buf = out; return out;
  }
  function stemWire(root) {
    const box = root.querySelector(".stp"); if (!box) return; const $ = s => box.querySelector(s), go = $(".stp-go"), now = $(".stp-now"), barEl = $(".stp-bar"), beats = [...box.querySelectorAll(".stp-beats i")], chans = [...box.querySelectorAll(".stp-l")];
    ST_L.forEach(([id]) => { STP.want[id] = false; STP.live[id] = false; STP.at[id] = null; });
    const Q = () => +$(".stp-qs").value, barNow = () => (STP.ctx.currentTime - STP.t0) / STP.L;
    const nextLine = q => { const b = barNow(); return Math.max(0, Math.ceil((b + .02) / q) * q); };   // the next bar number (from 0) on a q-bar grid
    const draw = () => { chans.forEach(c => { const id = c.dataset.s, w = STP.want[id], l = STP.live[id], pend = STP.at[id] != null;
      c.setAttribute("aria-pressed", String(w)); c.classList.toggle("on", l); c.classList.toggle("wait", pend);
      c.querySelector(".stp-st").textContent = pend ? (w ? `in at bar ${STP.at[id] + 1}` : `out at bar ${STP.at[id] + 1}`) : l ? "in" : "out"; }); };
    const fade = (id, on, t) => { const g = STP.g[id].gain; g.cancelScheduledValues(t); g.setValueAtTime(on ? 0 : 1, t); g.linearRampToValueAtTime(on ? 1 : 0, t + .012); };
    const setLayer = (id, on, bar) => { STP.want[id] = on; if (!STP.on) { STP.live[id] = on; STP.at[id] = null; draw(); return; }
      const b = bar == null ? nextLine(Q()) : bar; STP.at[id] = b; fade(id, on, STP.t0 + b * STP.L); draw(); };
    const tick = () => { if (!STP.on || !root.isConnected) return; const b = barNow(), bi = Math.floor(b), beat = Math.floor((b - bi) * 4);
      barEl.textContent = "Bar " + (bi + 1); beats.forEach((x, k) => x.classList.toggle("on", k === beat));      let changed = false; ST_L.forEach(([id]) => { if (STP.at[id] != null && b >= STP.at[id]) { STP.live[id] = STP.want[id]; STP.at[id] = null; changed = true; } });
      if (changed) { draw(); const ins = ST_L.filter(([id]) => STP.live[id]).map(l => l[1].toLowerCase()); now.textContent = `Bar ${bi + 1}: ${ins.length ? ins.join(" + ") : "silence (bring a layer in)"}.`; }
      STP.raf = requestAnimationFrame(tick); };
    const stop = () => { STP.on = false; cancelAnimationFrame(STP.raf); STP.src.forEach(s => { try { s.stop(); } catch (e) {} }); STP.src = []; go.textContent = "▶ Play"; barEl.textContent = "Bar –"; beats.forEach(x => x.classList.remove("on"));
      ST_L.forEach(([id]) => { STP.live[id] = STP.want[id]; STP.at[id] = null; }); draw(); };
    const start = async () => { go.disabled = true; now.textContent = "Loading the stems…";
      try { const B = await stemLoad(); if (STP.ctx.state === "suspended") await STP.ctx.resume();
        const t0 = STP.ctx.currentTime + .15; STP.t0 = t0; STP.src = ST_L.map(([id]) => { const g = STP.g[id] = STP.ctx.createGain(); g.gain.value = STP.want[id] ? 1 : 0; g.connect(STP.ctx.destination);
          const s = STP.ctx.createBufferSource(); s.buffer = B[id]; s.loop = true; s.connect(g); s.start(t0); return s; });
        ST_L.forEach(([id]) => { STP.live[id] = STP.want[id]; STP.at[id] = null; });
        STP.on = true; go.textContent = "■ Stop"; now.textContent = ST_L.some(([id]) => STP.want[id]) ? "Playing." : "Playing (silently). Bring in a layer: the drums are a good start."; draw(); tick();
      } catch (e) { now.textContent = "The stems couldn't load. Check your connection and try again."; } go.disabled = false; };
    go.addEventListener("click", () => STP.on ? stop() : start());
    chans.forEach(c => c.addEventListener("click", () => { const id = c.dataset.s; setLayer(id, !STP.want[id]); if (STP.on) now.textContent = `${ST_L.find(l => l[0] === id)[1]} ${STP.want[id] ? "comes in" : "drops out"} at bar ${STP.at[id] + 1}.`; }));
    $(".stp-all").addEventListener("click", () => { ST_L.forEach(([id]) => { if (STP.want[id]) setLayer(id, false); }); now.textContent = STP.on ? "Everything drops out at the next line: subtraction all at once." : "All layers out."; });
    $(".stp-auto").addEventListener("click", async () => { ST_L.forEach(([id]) => { STP.want[id] = false; STP.live[id] = false; STP.at[id] = null; });
      if (STP.on) stop(); ST_L.forEach(([id]) => { STP.want[id] = false; }); await start(); if (!STP.on) return;
      ST_L.forEach(([id], i) => setLayer(id, true, 2 * i)); now.textContent = "Drums at bar 1, bass at bar 3, synth at bar 5, voice at bar 7. (In the record the synth waits until bar 11 and the voice until bar 15.)"; });
    draw();
  }
  // ===== Accumulation: a 16-bar build (beat, then bass hook, then piano chords, then melody), A minor, Am–F–C–G, 96 BPM =====
  let AC_BPM = 96, AC_SPB = 60 / AC_BPM, AC_BAR = 4 * AC_SPB; const AC_BARS = 16;
  const acTempo = b => { AC_BPM = b; AC_SPB = 60 / b; AC_BAR = 4 * AC_SPB; };
  const AC_L = [["beat", "Beat", "kick, snare, hi-hat"], ["bass", "Bass hook", "synth bass riff"], ["chords", "Chords", "piano: the middle ground"], ["mel", "Melody", "the tune (where a vocal would go)"]];
  const AC_ROOT = [45, 41, 48, 43], AC_CH = [[57, 60, 64], [57, 60, 65], [55, 60, 64], [55, 59, 62]];
  const AC_MEL = [[[76, 0, 1], [74, 1, .5], [72, 1.5, .5], [69, 2, 1.5]], [[72, 0, .5], [74, .5, .5], [72, 1, .5], [69, 1.5, 2]], [[67, 0, .5], [72, .5, .5], [76, 1, 1], [74, 2, .5], [72, 2.5, 1.5]], [[71, 0, 1], [74, 1, 1], [71, 2, .5], [67, 2.5, 1.5]]];
  function acBar(layer, bar, t) {   // events for one bar of one layer, starting at t seconds
    const ev = [], c = bar % 4, at = b => t + b * AC_SPB;
    if (layer === "beat") { [0, 2, 2.5].forEach(b => ev.push([0, at(b), 0, .9, "kick"])); [1, 3].forEach(b => ev.push([0, at(b), 0, .8, "snare"])); for (let b = 0; b < 4; b += .5) ev.push([0, at(b), 0, b % 1 ? .35 : .55, "hat"]); }
    if (layer === "bass") { const r = AC_ROOT[c]; [[0, 0, .75], [1.5, 0, .4], [2, 7, .4], [2.5, 12, .4], [3.5, 7, .4]].forEach(([b, iv, d]) => ev.push([r + iv, at(b), d * AC_SPB, .75, null, "reed"])); }
    if (layer === "chords") [[0, 1.4], [1.5, .9], [2.5, 1.4]].forEach(([b, d]) => AC_CH[c].forEach(m => ev.push([m, at(b), d * AC_SPB, .45, null, null, -.25])));
    if (layer === "mel") AC_MEL[c].forEach(([m, b, d]) => ev.push([m, at(b), d * AC_SPB * .95, .8, null, "voice", .2]));
    return ev;
  }
  const AC = { tok: 0 };
  function acBuild() {   // layer i plays from bar 4i to the end, then everything lands together on a final A minor chord
    const ev = []; for (let bar = 0; bar < AC_BARS; bar++) AC_L.forEach(([id], i) => { if (bar >= 4 * i) ev.push(...acBar(id, bar, bar * AC_BAR)); });
    const end = AC_BARS * AC_BAR; ev.push([0, end, 0, .9, "kick"], [45, end, 2, .8, null, "reed"], ...AC_CH[0].map(m => [m, end, 2, .5, null, null, -.25]), [69, end, 2, .8, null, "voice", .2]);
    return { ev };
  }
  const acSolo = id => { const ev = []; for (let bar = 0; bar < 4; bar++) ev.push(...acBar(id, bar, bar * AC_BAR)); return { ev }; };
  const acView = () => `<div class="toy acc hw" data-acc style="--hwc:#F5C400;--hwt:#111;--hwf:'hw-michroma'"><div class="hwplate"><span class="hwname">Layer Builder</span><span class="hwmodel">LB-16</span></div>
    <div class="acc-grid" role="img" aria-label="Arrangement of the 16-bar build: the beat plays all 16 bars; the bass hook enters at bar 5, the chords at bar 9 and the melody at bar 13.">
      <span></span>${Array.from({ length: AC_BARS }, (_, b) => `<span class="acc-n">${b % 4 === 0 ? b + 1 : ""}</span>`).join("")}
      ${AC_L.map(([id, nm], i) => `<span class="acc-lab">${nm}</span>${Array.from({ length: AC_BARS }, (_, b) => `<span class="acc-c${b >= 4 * i ? " on acc-" + id : ""}" data-b="${b}"></span>`).join("")}`).join("")}
    </div>
    <div class="toy-row"><button class="play" data-accx="build">▶ Play the build</button>
      <span class="acc-solo" role="group" aria-label="Hear one layer alone">Alone: ${AC_L.map(([id, nm]) => `<button class="play" data-accx="${id}">${nm}</button>`).join("")}</span></div>
    <label class="toy-row" for="accBpm" style="gap:10px">Tempo<input type="range" id="accBpm" min="60" max="160" step="1" value="${AC_BPM}" style="flex:1;min-width:160px"><output id="accBpmO">${AC_BPM} BPM</output></label>
    <p class="acc-now" id="accNow" aria-live="polite">Bars 1–4: the beat alone. Bars 5–8: + bass hook. Bars 9–12: + chords. Bars 13–16: + melody.</p></div>`;
  if (!window.__accWired) { window.__accWired = true;
    document.addEventListener("input", e => { if (e.target.id !== "accBpm") return; acTempo(+e.target.value); const o = document.getElementById("accBpmO"); if (o) o.textContent = AC_BPM + " BPM"; });
    document.addEventListener("change", e => { if (e.target.id !== "accBpm" || !AC.on) return; AC.on = false; const b = document.querySelector('[data-accx="build"]'); if (b) b.click(); });   // restart the build at the new tempo
    document.addEventListener("click", e => { const x = e.target.closest("[data-accx]"); if (!x || !window.__harm) return; const H = window.__harm.H, which = x.dataset.accx, me = ++AC.tok;
      const cells = document.querySelectorAll(".acc-c"), now = document.getElementById("accNow"), btn = document.querySelector('[data-accx="build"]');
      cells.forEach(c => c.classList.remove("now"));
      if (which === "build" && AC.on) { AC.on = false; H.play({ ev: [] }); btn.textContent = "▶ Play the build"; return; }
      AC.on = which === "build"; if (btn) btn.textContent = AC.on ? "■ Stop" : "▶ Play the build";
      const p = which === "build" ? acBuild() : acSolo(which), bars = which === "build" ? AC_BARS : 4;
      const say = b => which !== "build" ? `${AC_L.find(l => l[0] === which)[1]} alone (${AC_L.find(l => l[0] === which)[2]}), bar ${b + 1} of 4.` : `Bar ${b + 1}: ${AC_L.filter((_, i) => b >= 4 * i).map(l => l[1].toLowerCase()).join(" + ")}${b % 4 === 0 && b ? " (new layer!)" : ""}.`;
      H.play(p, (t0, ctx) => { let last = -1; const tick = () => { if (AC.tok !== me) return; const b = Math.floor((ctx.currentTime - t0) / AC_BAR);
        if (b !== last && b >= 0) { last = b; cells.forEach(c => c.classList.toggle("now", which === "build" && +c.dataset.b === b)); if (b < bars && now) now.textContent = say(b); }
        if (b <= bars) requestAnimationFrame(tick); else { cells.forEach(c => c.classList.remove("now")); if (which === "build") { AC.on = false; if (btn) btn.textContent = "▶ Play the build"; } } };
        requestAnimationFrame(tick); });
    }); }
  const lesson = { intro: { kick: "Making decisions", html: "<p>Composing is making decisions: where an idea comes from, how to make more of it, how long to keep it going and when to change, and how to end. Everyone who writes music, from a songwriter with a voice memo to a film composer, works through the same questions.</p><p>This lesson walks through the process: finding ideas, developing them, shaping a whole piece, choosing textures and instruments, building in layers, ending well, and the habits that get pieces finished.</p>" }, steps: [
    { title: "Finding ideas", kick: "Starting points", render: () => `<p>Composers start in many places, and most use several:</p>
      <ul><li><b>A motive</b>: a few notes with a distinctive rhythm or interval.</li><li><b>Improvising</b> at an instrument or with the voice, recording everything, and keeping the best moments.</li><li><b>A text</b>: its rhythm, sound and meaning suggest melody and form.</li><li><b>A sound or texture</b>: an unusual instrument technique, a drone, a rhythm loop.</li><li><b>A plan or constraint</b>: a form, a set of pitches, a time limit, a dramatic shape, or a performer's strengths.</li><li><b>Models</b>: studying how pieces you admire handle form, texture and orchestration, then making your own choices.</li></ul>
      <p>Write ideas down quickly as <b>sketches</b> (notation, voice memos, DAW clips). Judging comes later.</p>` },
    { title: "Developing material", kick: "Doing more with less", render: (H, k, U) => `<p>A piece rarely needs many ideas; it needs good things done with a few. Classic techniques:</p>
      <p>Mark Mothersbaugh's “The Hardest Geometry Problem in the World,” from the film <i>Rushmore</i> (1998), gets a whole cue out of two short ideas. Watch the score as it plays; the labels show what's being done to each idea. Click a section to jump to it.</p>
      <figure class="lfig hg-fig"><video controls preload="metadata" playsinline src="assets/video/Hardest%20Geometry%20Problem%20in%20the%20World.mp4" style="width:100%;height:auto;border-radius:8px;background:#000" aria-label="Mark Mothersbaugh, The Hardest Geometry Problem in the World, from Rushmore, with its annotated score"></video>
        <ol class="hg-ch" aria-label="Sections of the video: click one to play from there">${HG.map(([t, nm, what]) => `<li><button type="button" data-t="${t}"><span class="hg-t">${mmss(t)}</span><b>${nm}</b><small>${what}</small></button></li>`).join("")}</ol>
        <figcaption>Mark Mothersbaugh, “The Hardest Geometry Problem in the World,” from <i>Rushmore</i> (1998).</figcaption></figure>
      ${tbl("Development techniques", ["Technique", "What changes"], [["Repetition", "nothing, but context changes how we hear it"], ["Sequence", "the pitch level"], ["Inversion / retrograde", "the direction / the order"], ["Augmentation / diminution", "the note lengths"], ["Fragmentation", "only part of the idea is used"], ["Reharmonization", "the chords under it"], ["Re-orchestration", "instrument, register or texture"]])}
      <p>The Motive and Sequence app on this site practices these transformations.</p>`, after: root => hgWire(root) },
    { title: "Unity, variety and form", kick: "Shaping time", render: () => `<p>Listeners need enough <b>repetition</b> to recognize ideas and enough <b>contrast</b> to stay engaged. Form is how a piece balances the two over time.</p>
      <p>Whatever the form, most pieces have three jobs to do, in order:</p>
      <ul><li><b>Introduction</b>: set the scene before the main idea arrives. It establishes the tempo, the groove, the key and the sound world, often by building up layers (see <i>Building in layers</i>), or by hinting at the main idea without stating it fully.</li>
      <li><b>Middle</b> (the body): present the main material, then do something with it: repeat it, vary it, contrast it, develop it. This is where the form (verse–chorus, A B A…) lives, and usually where the climax is.</li>
      <li><b>Conclusion</b>: wind down or make a final statement, so the listener knows the piece is over (see <i>Endings</i>).</li></ul>
      <p>The introduction and conclusion are usually short compared with the middle, and they often mirror each other: a piece that builds up at the start can take its layers away at the end, or bring back its opening.</p>
      <ul><li><b>Strophic</b>: the same music for each verse. <b>Verse–chorus</b>: alternating sections, the chorus returning with the same words.</li><li><b>Binary</b> (A B) and <b>ternary</b> (A B A).</li><li><b>Rondo</b> (A B A C A…) and <b>theme and variations</b>.</li><li><b>Through-composed</b>: continuous new material, often following a text or story.</li></ul>
      <p>New sections are clearest when several things change at once: key or mode, texture, register, instrumentation, tempo, dynamics. Plan the large shape too: where is the climax, and how does the energy rise and fall around it? Many pieces put their main climax well past the midpoint.</p>` },
    { title: "Texture, spacing and instruments", kick: "How it sounds", render: () => `<ul><li><b>Texture</b>: a single line, melody with accompaniment, chords, independent lines (counterpoint), or layers that each have a role (melody, bass, harmony, rhythm, color).</li>
      <li><b>Spacing</b>: follow the harmonic series, with wide intervals low and closer ones high. Close chords in the bass sound muddy.</li>
      <li><b>Register and color</b>: the same melody sounds very different in a flute's low register and a trumpet's high one. Changing register is one of the simplest ways to vary an idea.</li>
      <li><b>Idiomatic writing</b>: know the ranges, breathing, bowing, hand positions and what's easy or awkward on each instrument (see the Orchestration apps).</li></ul>` },
    { title: "Building in layers: accumulation", kick: "How many songs begin", render: () => `<p>One of the most common ways to start a song is <b>accumulation</b>: the parts enter <b>one at a time</b>, each on top of the last, usually every 4 or 8 bars:</p>
      <ol><li><b>A beat</b>: the drums set the tempo and the groove.</li>
      <li><b>A low or hook layer</b>: a bass line, a guitar riff or a synth hook adds pitch and announces the key.</li>
      <li><b>The middle ground</b>: piano, rhythm guitars or a synth pad fill in the harmony.</li>
      <li><b>The melody</b>: usually the vocal, arriving on a foundation that's already in place.</li></ol>
      <p>It works because each new layer is easy to hear when it enters alone, the energy rises with every entrance, and listeners (and dancers, and DJs mixing from the last track) get the groove and the key before the tune asks for their attention. Michael Jackson's “Billie Jean” opens this way: drums alone, then the bass line, then the synth chords, then the voice. Ravel's <i>Boléro</i> stretches the same idea over a whole piece. Listen, and watch the bar under the player: each color is a new layer.</p>
      ${bjView()}
      <p>Now build it yourself. These are the four layers of the same song as separate loops (<b>stems</b>). Press <b>Play</b>, then bring each layer in (or take it out) when you think it should enter. Your change lands on the next bar line, or the next phrase if you choose.</p>
      ${stemView()}
      <p><b>Making it work:</b></p>
      <ul><li>Give each layer its own <b>register</b> (low bass, middle chords, high melody) and its own <b>rhythm</b>, so every entrance is noticeable and nothing gets crowded.</li>
      <li>Bring layers in at <b>phrase starts</b> (bar 5, 9, 13…). An entrance in the middle of a phrase sounds like a mistake.</li>
      <li>Leave <b>room for the melody</b>: the middle ground should support it, not compete in the same range.</li>
      <li>The reverse, <b>subtraction</b> (taking layers away one at a time), makes a natural breakdown or outro. A sudden drop to just one layer, then a full re-entry, is a powerful way to restart energy before a final chorus.</li></ul>
      <p>Try it in the Multitrack Studio: record a drum loop, add a bass or synth hook four bars later, then chords, then a melody.</p>`, after: root => { bjWire(root); stemWire(root); } },
    { title: "Endings", kick: "How pieces close", render: () => `<p>An ending has one job: to tell listeners the piece is over, in a way that fits everything before it. Decide on it early, while you still have room to set it up. These are the most common types:</p>`
      + tbl("Common endings", ["Ending", "What happens", "Effect"], [
        ["<b>Final cadence</b>", "The harmony closes on the tonic (V–I) on a strong beat, often with a slowing down (<i>ritardando</i>) and a held last chord (a fermata).", "The strongest, most traditional sense of arrival."],
        ["<b>Tag</b>", "The last line or phrase repeats two or three times, often slower the last time.", "Lingers on the main idea; common in songs."],
        ["<b>Bookend</b>", "The music of the introduction comes back at the end.", "Frames the piece: listeners recognize the opening and know it's closing."],
        ["<b>Subtraction</b>", "Layers drop out one at a time until one (or none) is left: accumulation in reverse.", "A gradual wind-down; the natural partner of an accumulation intro."],
        ["<b>Fade-out</b>", "The volume falls while the music keeps repeating.", "A studio ending: the music seems to go on into the distance."],
        ["<b>Button</b> (stinger)", "One short, sharp chord or hit right after the last phrase.", "A clean, punchy stop."],
        ["<b>Coda</b>", "A short new closing section after the main material, often over a held tonic (a pedal).", "Extra room to wind down or to make a final statement."],
        ["<b>Open ending</b>", "The music stops on an unexpected chord or before the phrase resolves.", "Leaves a question; heard as unfinished, so use it on purpose."]])
      + `<p><b>Making it work:</b></p>
      <ul><li><b>Slow things down</b> as you approach the end: longer notes, slower chord changes, or a <i>ritardando</i>.</li>
      <li><b>Land on the tonic on a strong beat.</b> Ending on V or on a weak beat sounds unfinished.</li>
      <li><b>Match the ending to the beginning.</b> An accumulation intro pairs naturally with a subtraction ending or a bookend; a punchy groove suits a button.</li>
      <li><b>Combine types</b>: a tag that slows into a final cadence, or a subtraction that ends with a button.</li></ul>
      <p>Try it in the Multitrack Studio: take a loop you've built and try ending it three ways (subtraction, a tag, and a final held tonic chord), then decide which fits best.</p>` },
    { title: "Choosing a musical language", kick: "Pitch and harmony", render: () => `<p>Composers choose (and sometimes mix) pitch languages: <b>tonal</b> (keys and functional harmony), <b>modal</b> (modes and drones), <b>chromatic</b> (many borrowed and altered chords), <b>post-tonal</b> (pitch-class sets, twelve-tone rows), <b>minimalist</b> (repetition and slow change) and <b>spectral</b> (harmony drawn from the overtones of sounds). Listeners follow a piece more easily when its language stays consistent. So a deliberate switch, say from tonal to atonal halfway through, lands as a structural event, as clearly as a new section.</p>` },
    { title: "Craft and process", kick: "Finishing pieces", render: () => `<ul><li><b>Draft fast, revise slowly.</b> Finish a rough version of the whole piece before polishing details.</li>
      <li><b>Revise</b> by asking what each section does and whether it's the right length. Cutting is often the best fix.</li>
      <li><b>Hear it.</b> Software playback helps, but real performers reveal balance, playability and notation problems. Ask players to read drafts.</li>
      <li><b>Notate clearly</b>: tempo, dynamics, articulations, and instructions for anything unusual. Prepare clean parts (see Score and Parts Preparation).</li>
      <li><b>Keep going</b>: deadlines, regular writing time and small constraints help with writer's block.</li></ul>` },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };
  const ALL = Object.values(F).flat();
  function make(mode, H) { if (GEN[mode] && Math.random() < .4) return GEN[mode](H); const [q, a, w, y] = H.rnd(F[mode] || ALL); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Ideas</b>: motive, improvisation, text, sound, constraint, models. Sketch fast.</li><li><b>Development</b>: repetition, sequence, inversion, retrograde, augmentation, diminution, fragmentation, reharmonization, re-orchestration.</li><li><b>Endings</b>: final cadence, tag, bookend, subtraction, fade-out, button, coda, open ending.</li><li><b>Form</b>: strophic, verse–chorus, binary, ternary, rondo, variations, through-composed. Contrast several elements at once.</li><li><b>Texture</b>: wide spacing low, close spacing high; write idiomatically.</li><li><b>Accumulation</b>: beat → bass or hook → middle-ground chords → melody, a new layer every 4 or 8 bars; subtraction reverses it.</li><li><b>Process</b>: draft the whole piece, then revise; get performers' feedback.</li></ul>`;
  return { key: "silverapps-composition-v1", lesson, make, reference, modes: [{ id: "ideas", kicker: "Finding ideas" }, { id: "develop", kicker: "Developing material" }, { id: "form", kicker: "Form" }, { id: "layers", kicker: "Building in layers" }, { id: "endings", kicker: "Endings" }, { id: "craft", kicker: "Craft and process" }], topics: [] };
})();
window.FAM.quiz = [
  {"s": 1, "q": "A motive is best described as…", "a": "a few notes with a distinctive rhythm or interval", "w": ["a complete movement", "a chord progression on its own", "a tempo marking"], "hint": "It's small but recognizable.", "why": "A motive is short enough to remember and distinctive enough to develop."},
  {"s": 1, "q": "When should early sketches be judged?", "a": "later: write ideas down quickly first", "w": ["before anything is written down", "only once the parts are printed", "while choosing the title"], "hint": "Speed first, evaluation after.", "why": "Sketch fast in notation, voice memos or DAW clips; judging comes later."},
  {"s": 1, "q": "A composer starts from a set form, a fixed group of pitches or a time limit. That starting point is…", "a": "a plan or constraint", "w": ["a motive", "a text", "a model"], "hint": "Limits can generate ideas.", "why": "Forms, pitch sets, time limits and a performer's strengths are all constraints that get a piece started."},
  {"s": 1, "q": "Studying how admired pieces handle form and orchestration, then making your own choices, is working from…", "a": "models", "w": ["constraints", "improvisation", "a text"], "hint": "Learning from other composers' work.", "why": "Models show how others solved problems; the composer then decides independently."},
  {"s": 2, "q": "In a sequence, what changes?", "a": "the pitch level", "w": ["the note lengths", "the order of the notes", "the instrument"], "hint": "The same shape, somewhere else.", "why": "A sequence repeats an idea starting on a different pitch."},
  {"s": 2, "q": "Augmentation changes…", "a": "the note lengths, making them longer", "w": ["the pitch level", "the direction of each interval", "the chords underneath"], "hint": "Its opposite is diminution.", "why": "Augmentation lengthens the durations; diminution shortens them."},
  {"s": 2, "q": "Playing a motive backward, last note first, is called…", "a": "retrograde", "w": ["inversion", "augmentation", "sequence"], "hint": "It reverses the order.", "why": "Retrograde reverses the order of the notes; inversion flips the direction of the intervals."},
  {"s": 2, "q": "Turning each interval of a motive in the opposite direction is called…", "a": "inversion", "w": ["retrograde", "diminution", "fragmentation"], "hint": "Upside down, not backward.", "why": "Inversion keeps the order but flips each interval's direction."},
  {"s": 2, "q": "Developing only part of an idea is called…", "a": "fragmentation", "w": ["inversion", "augmentation", "reharmonization"], "hint": "A piece of the whole.", "why": "Fragmentation takes a few notes of a motive and works with those alone."},
  {"s": 2, "q": "Keeping a melody but changing the chords under it is…", "a": "reharmonization", "w": ["sequence", "diminution", "fragmentation"], "hint": "What changes is underneath.", "why": "Reharmonization gives the same melody a new harmonic context."},
  {"s": 2, "q": "Moving an idea to another instrument, register or texture is…", "a": "re-orchestration", "w": ["retrograde", "sequence", "augmentation"], "hint": "Same notes, new color.", "why": "Re-orchestration changes how the idea sounds without changing its pitches or rhythm."},
  {"s": 3, "q": "Rondo form follows the pattern…", "a": "A B A C A", "w": ["A B A", "A A A", "A B"], "hint": "A refrain keeps coming back between contrasting sections.", "why": "Rondo alternates a returning A section with different episodes."},
  {"s": 3, "q": "Strophic form uses…", "a": "the same music for every verse", "w": ["continuously new music", "a statement, contrast and return", "alternating verse and chorus music"], "hint": "Think of a hymn.", "why": "In strophic form each verse is sung to the same music."},
  {"s": 3, "q": "Through-composed music…", "a": "keeps presenting new material, often following a text or story", "w": ["repeats one section many times", "always follows A B A", "has no melody"], "hint": "It doesn't loop back.", "why": "Through-composed music continues with new material instead of repeating sections."},
  {"s": 3, "q": "A new section is clearest to listeners when…", "a": "several things change at once, such as key, texture, register and tempo", "w": ["only the dynamics change", "nothing changes", "the melody repeats exactly"], "hint": "Many signals together.", "why": "When several elements change together, listeners hear a clear boundary."},
  {"s": 3, "q": "Where do many pieces place their main climax?", "a": "well past the midpoint", "w": ["at the very beginning", "exactly halfway", "in the first phrase"], "hint": "Energy usually builds for a while first.", "why": "Many pieces build for most of their length and peak well past the middle."},
  {"s": 3, "q": "In an introduction–middle–conclusion plan, where is the main material presented and developed?", "a": "the middle", "w": ["the introduction", "the conclusion", "only in the final bar"], "hint": "The body of the piece.", "why": "The introduction sets the scene and the conclusion closes; the middle carries the main ideas."},
  {"s": 3, "q": "Form is a balance between…", "a": "repetition and contrast", "w": ["loud and soft", "fast and slow tempos", "major and minor keys only"], "hint": "Recognition versus interest.", "why": "Listeners need repetition to recognize ideas and contrast to stay engaged."},
  {"s": 4, "q": "Following the harmonic series, a chord's spacing should have…", "a": "wide intervals low and closer ones high", "w": ["close intervals low and wide ones high", "equal intervals throughout", "every note within one octave"], "hint": "Look at how overtones are spaced.", "why": "The harmonic series is widely spaced at the bottom and closer at the top; chords spaced that way sound clear."},
  {"s": 4, "q": "Close chords low in the bass register tend to sound…", "a": "muddy", "w": ["bright", "thin", "piercing"], "hint": "Low intervals need space.", "why": "Close intervals low down blur together."},
  {"s": 4, "q": "Writing idiomatically means…", "a": "writing what suits the instrument and is comfortable for the player", "w": ["using only whole notes", "avoiding every difficult passage", "copying another piece"], "hint": "Know ranges, breathing, bowing and hand positions.", "why": "Idiomatic writing fits the way the instrument is actually played."},
  {"s": 4, "q": "A texture of independent lines is called…", "a": "counterpoint", "w": ["melody with accompaniment", "a single line", "block chords"], "hint": "Several melodies at once.", "why": "Counterpoint combines lines that each have their own shape and rhythm."},
  {"s": 4, "q": "One of the simplest ways to vary a returning idea is to change its…", "a": "register", "w": ["title", "time signature only", "key signature only"], "hint": "Low flute versus high trumpet.", "why": "The same melody sounds very different in another register."},
  {"s": 5, "q": "A song intro where drums start alone, then a bass line enters, then chords, then the melody, is built by…", "a": "accumulation", "w": ["subtraction", "modulation", "fragmentation"], "hint": "Layers pile up one at a time.", "why": "Accumulation adds parts one at a time, raising the energy with each entrance."},
  {"s": 5, "q": "In an accumulation, which layer usually comes in last?", "a": "the melody", "w": ["the beat", "the bass", "the chords"], "hint": "The foundation goes in first.", "why": "The groove, key and harmony are set up first; the melody (often the vocal) arrives on top."},
  {"s": 5, "q": "Piano or rhythm-guitar chords in the middle register are often called the…", "a": "middle ground", "w": ["hook", "downbeat", "bridge"], "hint": "Between the bass and the melody.", "why": "They fill the harmony between the low bass and the high melody."},
  {"s": 5, "q": "New layers in an accumulation usually enter…", "a": "at phrase starts, every 4 or 8 bars", "w": ["in the middle of a bar", "at random", "only after the chorus"], "hint": "Bars 5, 9, 13…", "why": "Entrances at phrase boundaries sound planned and inevitable."},
  {"s": 5, "q": "Why give each layer its own register and rhythm?", "a": "so every entrance is noticeable and the texture doesn't get crowded", "w": ["so the song changes key", "so the drums can stop", "so the melody can be left out"], "hint": "Low, middle, high.", "why": "Distinct layers stay clear even when all of them are playing."},
  {"s": 5, "q": "Removing layers one at a time, for a breakdown or an outro, is…", "a": "subtraction", "w": ["accumulation", "augmentation", "sequence"], "hint": "Accumulation in reverse.", "why": "Taking layers away lowers the energy, just as adding them raises it."},
  {"s": 6, "q": "Repeating the last line of a song two or three times before stopping is called…", "a": "a tag", "w": ["a bookend", "a button", "a coda"], "hint": "It lingers on the main idea.", "why": "A tag repeats the last line or phrase, often slowing the last time."},
  {"s": 6, "q": "Which ending pairs most naturally with an accumulation intro?", "a": "subtraction: layers drop out one at a time", "w": ["a modulation up a step", "a sudden key change", "an open ending on V"], "hint": "Accumulation in reverse.", "why": "Taking the layers away in reverse order mirrors the way they came in."},
  {"s": 6, "q": "Bringing back the introduction at the very end makes a…", "a": "bookend ending", "w": ["tag", "fade-out", "button"], "hint": "It frames the piece.", "why": "Listeners recognize the opening and hear that the piece is closing."},
  {"s": 6, "q": "What most helps an ending sound final?", "a": "landing on the tonic on a strong beat, often slowing down", "w": ["ending on the dominant", "speeding up into the last note", "adding a new melody"], "hint": "Think of a final cadence.", "why": "A cadence on the tonic, a ritardando or a held chord all signal arrival."},
  {"s": 6, "q": "A single short, sharp chord right after the last phrase is a…", "a": "button (stinger)", "w": ["coda", "tag", "fade-out"], "hint": "A clean, punchy stop.", "why": "A button punctuates the end."},
  {"s": 7, "q": "A musical language built on harmony drawn from the overtones of sounds is…", "a": "spectral", "w": ["minimalist", "modal", "tonal"], "hint": "Named after the spectrum of a sound.", "why": "Spectral composers derive harmony from the overtone content of sounds."},
  {"s": 7, "q": "Twelve-tone rows and pitch-class sets belong to … music.", "a": "post-tonal", "w": ["modal", "tonal", "spectral"], "hint": "After functional harmony.", "why": "Rows and sets organize pitch without keys or functional harmony."},
  {"s": 7, "q": "Modal music typically relies on…", "a": "modes and drones", "w": ["functional harmony", "tone rows", "constant modulation"], "hint": "A sustained note underneath helps define the color.", "why": "Modal music centers on a mode's color, often over a drone."},
  {"s": 7, "q": "Repetition with slow, gradual change is the hallmark of … music.", "a": "minimalist", "w": ["spectral", "chromatic", "post-tonal"], "hint": "Less material, more time.", "why": "Minimalism builds pieces from repetition and slow change."},
  {"s": 7, "q": "A deliberate switch from tonal to atonal language halfway through a piece is heard as…", "a": "a structural event, like a new section", "w": ["a mistake", "no change at all", "a change of tempo"], "hint": "Consistency makes change noticeable.", "why": "Because listeners expect a consistent language, a switch marks a formal boundary."},
  {"s": 8, "q": "\"Draft fast, revise slowly\" means…", "a": "finish a rough version of the whole piece before polishing details", "w": ["perfect each bar before writing the next", "never revise", "write the ending first and stop"], "hint": "The whole shape first.", "why": "A complete rough draft shows what each section needs before detail work starts."},
  {"s": 8, "q": "When revising, which fix often works best?", "a": "cutting", "w": ["adding more sections", "repeating everything twice", "changing the title"], "hint": "Ask whether each section is the right length.", "why": "Many drafts improve most when unnecessary material is removed."},
  {"s": 8, "q": "Why have performers read a draft?", "a": "they reveal balance, playability and notation problems that software playback misses", "w": ["software playback is always wrong", "to avoid notating dynamics", "so they can rewrite it"], "hint": "Real players, real problems.", "why": "Playback can't show what's awkward to play or unclear to read."},
  {"s": 8, "q": "Which of these helps with writer's block?", "a": "deadlines, regular writing time and small constraints", "w": ["waiting for inspiration only", "unlimited time", "starting a new piece every day"], "hint": "Structure keeps work moving.", "why": "Routine and limits make it easier to keep going."}
];
