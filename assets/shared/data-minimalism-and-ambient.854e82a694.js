
window.FAM = (() => {
  // ===== Minimalist and ambient music techniques. =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const F = {
    proc: [
      ["Process music is music in which…", "a gradual, audible process shapes the piece", ["every note is improvised freely", "the form is verse–chorus", "nothing repeats"], "Listeners can follow the process as it unfolds."],
      ["Phasing is…", "two identical patterns drifting or stepping out of alignment and back", ["a sudden key change", "a vocal technique", "playing in unison throughout"], "Steve Reich explored it with tape loops and then live performers."],
      ["Additive process means…", "a pattern grows by adding notes or units (1; 1 2; 1 2 3…)", ["notes are removed one at a time", "two melodies alternate", "the tempo doubles"], "Subtractive process removes them. Philip Glass used both in early works."],
      ["In many minimalist pieces, a steady pulse…", "runs underneath slowly changing patterns", ["is avoided", "changes every bar", "is replaced by silence"], "The pulse makes small changes easy to hear."],
      ["Modules that performers repeat and move through at their own pace…", "create ever-shifting overlaps between players", ["require strict unison", "are always written for solo piano", "remove repetition"], "Terry Riley used this idea in an influential 1960s ensemble piece."],
      ["Minimalism emerged as a recognized style in…", "the 1960s, in the United States", ["the 1830s, in Vienna", "the 1990s, in Japan", "the Renaissance"], "La Monte Young, Terry Riley, Steve Reich and Philip Glass are often named as founders."],
      ["In an additive process, a repeated pattern can start as a single note and then…", "fill in one note at a time, as each repetition adds a note", ["play backward", "change key every bar", "be improvised"], "Rests are replaced by notes until the pattern is complete."],
      ["Two performers clap the same 12-eighth pattern, and one keeps shifting it by one eighth note. The result is…", "a series of new alignments until, after twelve shifts, the parts line up again", ["the tempo doubling", "silence", "a brand-new pattern every bar"], "Each shift makes a new combination of the same pattern."],
      ["Several players playing the same line, each a single note behind the last, is…", "very close canon", ["a drone", "a twelve-tone row", "free improvisation"], "The players chase one line a note apart."],
      ["Slipping tiny pauses between the notes of a repeated pattern varies it by…", "permutation", ["changing key", "adding a drone", "speeding up"], "The notes stay; their rhythm keeps shifting."],
      ["In layered minimal music, layers that enter and drop out abruptly (instead of fading) make…", "clear, sudden section changes", ["no change at all", "a gradual blur", "an improvised texture"], "Fading layers blur the edges; abrupt ones mark sections."],
    ],
    harm: [
      ["A drone is…", "a sustained or repeated pitch (or pitches) under changing music", ["a fast scale", "a rest", "a type of cadence"], "Found in many traditions; La Monte Young built long works on drones in just intonation."],
      ["Slow harmonic rhythm in minimalist and ambient music…", "lets a single chord or mode last a long time so details come forward", ["means chords change every beat", "requires twelve-tone rows", "avoids all chords"], "Listeners focus on timbre, rhythm and small changes."],
      ["Arvo Pärt's tintinnabuli technique pairs…", "a melodic voice moving mostly by step with a voice using only the notes of one triad", ["two twelve-tone rows", "a drum and a drone", "random notes"], "From the Latin for little bells."],
      ["Just intonation is attractive for drone-based music because…", "pure intervals ring without beating against a sustained drone", ["it uses more notes", "it's easier to notate", "it requires electronic instruments"], "Try the Drone app's just-intonation settings."],
      ["In a mensuration canon, each lower voice…", "plays the same line more slowly, for example at half the speed of the voice above", ["plays a different melody", "plays twice as fast as the one above", "holds a single note"], "Layers at different speeds of one line."],
      ["In music built from steady repeating patterns, a change of key signature…", "becomes a major event while the patterns stay the same", ["stops the music", "changes the tempo", "adds a drone"], "The patterns stay similar while the key shifts under them."],
      ["Pauline Oliveros developed 'Deep Listening', a practice of…", "attentive listening to all sounds, including the environment and one's own", ["listening at high volume", "listening only to recordings", "transcribing solos"], "Influential in improvisation and ambient practice."],
    ],
    amb: [
      ["The term 'ambient music' was popularized by…", "Brian Eno in the late 1970s", ["Ludwig van Beethoven", "Hildegard of Bingen", "Scott Joplin"], "He described music that could be listened to closely or simply sit in the background."],
      ["Erik Satie's idea of 'furniture music' (musique d'ameublement) anticipated…", "music meant to be part of the environment rather than the focus", ["the symphony", "opera", "the march"], "An early precursor of ambient music."],
      ["Layering loops of different lengths (e.g. 7 and 9 seconds) produces…", "constantly changing combinations that repeat only after a long time", ["exact repetition every 7 seconds", "silence", "a key change"], "Eno used tape loops of unrelated lengths this way."],
      ["Generative music is…", "music produced by a system of rules or chance, so it may never repeat exactly", ["music written note by note", "only improvised jazz", "a film score"], "The composer designs the system rather than every note."],
      ["Long reverb and delay in ambient music…", "blur attacks and blend sounds into a continuous texture", ["make every note short", "remove the bass", "speed up the tempo"], "Sounds overlap and decay slowly."],
      ["Field recordings in ambient music are…", "recordings of environmental sounds (rain, birds, cities) used as material", ["recordings of orchestras only", "MIDI files", "metronome clicks"], "They place the music in a sense of place."],
      ["Éliane Radigue is known for…", "slowly evolving electronic drones", ["rapid piano études", "marching band music", "opera overtures"], "Her music changes so gradually that listeners notice shifts only over minutes."],
    ],
    people: [
      ["Steve Reich is closely associated with…", "phasing and rhythmic process", ["twelve-tone rows", "bebop", "Baroque opera"], "Also with pulse-based ensemble music and speech melody."],
      ["Philip Glass is known for…", "repeating arpeggios and additive and subtractive rhythmic processes", ["serialism", "atonal opera only", "Gregorian chant"], "He wrote for his own ensemble, for opera and for film."],
      ["La Monte Young is known for…", "very long durations, drones and just intonation", ["fast virtuosic études", "hip-hop production", "string quartets in sonata form"], "His work influenced drone, ambient and rock musicians."],
      ["Terry Riley is known for…", "repeating modules, tape-delay loops and improvisation", ["twelve-tone symphonies", "marching band arrangements", "church cantatas"], "He also drew on Indian classical music."],
      ["Julius Eastman was…", "a composer and performer whose minimalist works built up by accumulation and repetition", ["a Baroque organist", "a film editor", "a lute maker"], "His music has been widely rediscovered in recent years."],
      ["Meredith Monk is known for…", "extended vocal techniques and repetitive, layered vocal music", ["electric guitar solos", "serial piano music", "brass band marches"], "She works across music, theater and film."],
      ["Arvo Pärt is known for…", "tintinnabuli: triad-based bell-like voices with stepwise melody", ["phasing tape loops", "big-band jazz", "twelve-tone rows only"], "An Estonian composer whose style emerged in the 1970s."],
    ],
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const TRI = { A: "C", B: "C", C: "E", D: "E", E: "A", F: "A", G: "A" };
  const GEN = {
    proc: H => {
      if (Math.random() < .5) { const n = H.rnd([4, 5]), u = "1 2 3 4 5".split(" ").slice(0, n), k = 3 + Math.floor(Math.random() * (n - 2)); const stage = j => u.slice(0, j).join(" ");
        return H.mc(`An additive process grows the pattern ${u.join(" ")} like this: “${stage(1)}”, then “${stage(2)}”… What is stage ${k}?`, stage(k), [stage(k - 1), stage(k + 1 > n ? k - 2 || 1 : k + 1), u.slice(n - k).join(" "), u.slice(0, k).reverse().join(" ")], `Each stage adds the next unit: stage ${k} = ${stage(k)}.`); }
      const a = H.rnd([3, 4, 5, 6]), b = H.rnd([4, 5, 7, 8, 9].filter(x => x !== a)), l = a * b / gcd(a, b);
      return H.mc(`Two loops start together. One is ${a} beats long, the other ${b}. After how many beats do they start together again?`, `${l} beats`, [a + b, Math.max(a, b) * 2, a * b + a, l / 2 > Math.max(a, b) ? l / 2 : l + a].filter(x => x !== l).map(x => `${x} beats`), `The least common multiple of ${a} and ${b} is ${l}.`);
    },
    harm: H => { const m = H.rnd(Object.keys(TRI)); return H.mc(`Tintinnabuli in A minor: the triad voice uses only A, C and E, taking the nearest triad note above the melody note. If the melody note is ${m}, which note does the triad voice take?`, TRI[m], ["A", "C", "E"].filter(x => x !== TRI[m]).concat([m]), `The nearest A-minor triad note above ${m} is ${TRI[m]}.`); },
  };
  // additive process: each bar adds an eighth, so the meter grows (2/8, 3/8, 4/8, 5/8); each bar beamed as one group
  const ADD = ["C5", "G4", "E5", "G4", "D5"];
  const add = { type: "score", clefs: ["treble"], time: "2/8", vf: "C", sig: {}, bpm: 160, minBar: 60, final: true, bars: [2, 3, 4, 5].map((n, b) => Object.assign({ t: [ADD.slice(0, n).map((k, i) => Object.assign({ k: [k], d: "8" }, i === 0 ? { ly: String(b + 1) } : {}))], groups: [n + "/8"] }, b ? { time: n + "/8" } : {})) };
  // visual helpers (shared CSS with Understanding Lyrics: ly-*, pp-*); every diagram has visible text labels
  const IC = {
    repeat: '<path d="M4 9a5 5 0 0 1 5-5h9l-3-3M20 15a5 5 0 0 1-5 5H6l3 3"/>',
    pulse: '<path d="M3 12h3l2-5 3 10 3-8 2 3h5"/>',
    drone: '<path d="M3 12h18"/><path d="M3 8h18M3 16h18" opacity=".45"/>',
    chord: '<circle cx="8" cy="17" r="2"/><circle cx="8" cy="11" r="2"/><circle cx="8" cy="5" r="2"/><path d="M10 5v12"/><path d="M14 8h7M14 14h7"/>',
    slow: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    plus: '<rect x="3" y="14" width="4" height="6"/><rect x="10" y="10" width="4" height="10"/><rect x="17" y="5" width="4" height="15"/>',
    shift: '<path d="M3 8h12M3 16h12"/><path d="M15 5l3 3-3 3M9 13l3 3-3 3"/>',
    canon: '<path d="M3 7h10M7 12h10M11 17h10"/>',
    shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    cells: '<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17.5h7M17.5 14v7"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    still: '<path d="M4 12h16"/><circle cx="12" cy="12" r="2"/>',
    motor: '<path d="M3 15c2-6 3-6 5 0s3 6 5 0 3-6 5 0 2 4 3 2"/>',
    volume: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
    piano: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M8 5v9M12 5v9M16 5v9M7 14h2M11 14h2M15 14h2"/>',
    tune: '<path d="M12 3v14"/><path d="M12 3l5 3-5 3"/><circle cx="12" cy="19" r="2"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v3"/>',
    ear: '<path d="M8 9a5 5 0 1 1 9 3c-1 1.5-3 2-3 4a3 3 0 0 1-6 0"/><path d="M11 10a2 2 0 1 1 3 1.7"/>',
    loop: '<circle cx="12" cy="12" r="8"/><path d="M12 4v4M20 12h-4"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
    echo: '<path d="M4 12h3M9 8v8M13 6v12M17 9v6M20 11v2"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4M9 2h6"/>',
    score: '<path d="M3 6h18M3 10h18M3 14h18M3 18h18"/><circle cx="9" cy="14" r="1.6" fill="currentColor"/><circle cx="15" cy="10" r="1.6" fill="currentColor"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    seed: '<path d="M12 21V11"/><path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7zM12 14c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"/>',
    spark: '<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
  };
  const icon = (k, cls = "pp-ic") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
  const BIG = (k, t) => `<div class="ly-big"><span class="ly-bigic">${icon(k, "ly-ic28")}</span><p>${t}</p></div>`;
  const CARDS = items => `<ul class="pp-cards ly-cards">${items.map(([k, t, d, foot]) => `<li><span class="pp-cic">${icon(k)}</span><div><b>${t}</b><p>${d}</p>${foot ? `<p class="pp-foot">${foot}</p>` : ""}</div></li>`).join("")}</ul>`;
  const TIP = (k, t) => `<div class="pp-callout ly-try">${icon(k)}<div>${t}</div></div>`;
  const TL = (cap, items) => `<figure class="pp-tlwrap"><figcaption>${cap}</figcaption><ol class="pp-tl">${items.map(([y, t, d]) => `<li><span class="pp-yr">${y}</span><div><b>${t}</b>${d ? `<br>${d}` : ""}</div></li>`).join("")}</ol></figure>`;
  // a row of beat cells: "x" = a sound, "." = a rest
  const ROW = (lab, pat, cls = "") => `<div class="mn-row ${cls}"><span class="mn-lab">${lab}</span><span class="mn-cells">${[...pat].map(c => `<i class="${c === "x" ? "on" : ""}"></i>`).join("")}</span></div>`;
  const DIA = (cap, alt, rows, note) => `<figure class="ly-fig mn-dia"><figcaption>${cap}</figcaption><div role="img" aria-label="${alt}">${rows}</div>${note ? `<p class="ly-cap">${note}</p>` : ""}</figure>`;
  const CLAP = "xxx.xx.x.xx.";
  const rot = (p, n) => p.slice(n) + p.slice(0, n);
  const LOOPS = () => { const seg = (len, n) => Array.from({ length: n }, (_, i) => `<i style="flex:${len}">${i + 1}</i>`).join("");
    return `<figure class="ly-fig"><figcaption>Two loops that don't divide evenly</figcaption><div role="img" aria-label="A 7-second loop repeats 9 times and a 9-second loop repeats 7 times; they start together again only after 63 seconds."><div class="mn-loop"><span class="mn-lab">7-second loop</span><span class="mn-segs a">${seg(7, 9)}</span></div><div class="mn-loop"><span class="mn-lab">9-second loop</span><span class="mn-segs b">${seg(9, 7)}</span></div><div class="mn-axis"><span>0 s</span><span>start together again at 63 s</span></div></div><p class="ly-cap">Because 7 and 9 share no factor, the two loops line up only every 63 seconds, so the combined texture keeps changing.</p></figure>`; };

  // Clapping Music (Steve Reich, 1972): player 1 keeps the 12-beat pattern; player 2 shifts it one beat at a time
  // the performance on YouTube: start of each of the 12 patterns (seconds), as Adam timed it (Dec 22 2026); it ends at 3:14
  const CLAP_T = [23, 37, 51, 63, 74, 87, 103, 115, 143, 154, 169, 178];
  const CLAP_TOY = () => `<figure class="ly-fig mn-clap"><figcaption>Clapping Music: shifting one beat at a time</figcaption>
    <p class="ly-cap" style="margin:0 0 10px">Player 1 claps the same 12-beat pattern the whole time. Player 2 claps it too, but shifted one more beat to the left in each section, until after 12 shifts the two line up again. Press Play (it runs at 300 eighth notes a minute), then change the shift or let it move automatically.</p>
    <div class="mn-row p1"><span class="mn-lab">Player 1 (low clap)</span><span class="mn-cells" data-cl="1">${[...CLAP].map(c => `<i class="${c === "x" ? "on" : ""}"></i>`).join("")}</span></div>
    <div class="mn-row p2"><span class="mn-lab">Player 2 (high clap)</span><span class="mn-cells" data-cl="2"></span></div>
    <div class="mn-ctl"><button class="play" data-clap="play"><span aria-hidden="true">▶ </span>Play</button>
      <span class="mn-shift"><button class="lk" data-clap="-" aria-label="Shift back one beat">−</button><span><b data-clap="n">Shift 0</b> of 12</span><button class="lk" data-clap="+" aria-label="Shift ahead one beat">+</button></span>
      <label class="mn-auto"><input type="checkbox" data-clap="auto" checked> Shift automatically every 4 times through</label></div>
    <p style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap" aria-live="polite" data-clap="live"></p>
    <div class="mn-yt"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/FcFyl8amoEE?rel=0&amp;enablejsapi=1" title="Steve Reich, Clapping Music, performance (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
      <div class="mn-pats" role="group" aria-label="Jump the video to a pattern"><span class="mn-lab">Jump to pattern</span>${CLAP_T.map((t, i) => `<button type="button" class="lk" data-pat="${i}" title="${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}">${i + 1}</button>`).join("")}</div>
      <p class="ly-cap" style="margin:4px 0 0">Each button jumps the performance to the start of that pattern and shows its shift above. The piece ends at 3:14, back in unison.</p></div>
    <p class="ly-cap">Try it yourself in the Clapping Music modes of <a href="rhythm-performance.html">Ear Training – Rhythm</a> (Perform tab).</p></figure>`;
  // Glass, Two Pages: follow-along score (bar regions in % of the image; repetition times measured from the recording, Dec 19 2026)
  const GLASS = [
    { bar: 1, notes: "5", box: [10.5, 13.5, 17.2, 35], t0: 0, per: 0.9667 },
    { bar: 2, notes: "9 (5 + 4)", box: [27.5, 13.5, 30.6, 35], t0: 18.47, per: 1.6033 },
    { bar: 3, notes: "12 (5 + 4 + 3)", box: [58.0, 13.5, 40.2, 35], t0: 51.3, per: 2.1333 },
    { bar: 4, notes: "14 (5 + 4 + 3 + 2)", box: [10.5, 59, 47.6, 37], t0: 94.62, per: 2.5233 }];
  const GL_COL = ["#E8573F", "#2F6FB0", "#3F8A2E", "#8A4FB0", "#C98A00", "#0E8A8A"];
  const GLASS_FIG = () => `<figure class="lfig gl-fig"><figcaption><b>Additive rhythm: Philip Glass, <i>Two Pages</i> (1969)</b></figcaption>
      <div class="gl-score"><img src="assets/img/Glass%20-%20Two%20Pages.jpg" alt="Opening of Two Pages at 160 beats per minute, in four bars of steady eighth notes on G, C, D, E flat and F. Bar 1 is one five-note unit, repeated 34 times in the score. Bar 2 adds a four-note unit (9 notes), repeated 18 times. Bar 3 adds a three-note unit (12 notes), repeated 14 times. Bar 4 adds a two-note unit (14 notes), repeated 15 times." width="1760" height="622">
        ${GLASS.map(g => `<button type="button" class="gl-bar" data-gl="${g.bar - 1}" style="left:${g.box[0]}%;top:${g.box[1]}%;width:${g.box[2]}%;height:${g.box[3]}%" aria-label="Play from bar ${g.bar}"></button>`).join("")}</div>
      <audio controls preload="none" src="assets/audio/minimal/glass-two-pages.mp3" class="gl-audio">Your browser can't play this audio clip.</audio>
      <p class="gl-now" aria-hidden="true">Press play: the bar you're hearing lights up, and its color changes with every repetition.</p>
      <p class="sr-only gl-live" aria-live="polite"></p>
      <p class="small lcite">Philip Glass, <i>Two Pages</i> (1969), opening (recording excerpt). Tap a bar to hear it from its first repetition.</p><p class="note lcite fair-use" data-fair-use></p></figure>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("plus")}</span><div><b>Each bar adds a unit</b><p>Bar 1 is a five-note unit. Bar 2 plays it and adds a four-note unit; bar 3 adds a three-note unit; bar 4 a two-note unit. Every unit starts on the same low G and climbs the same few notes.</p></div></li>
      <li><span class="pp-cic">${icon("repeat")}</span><div><b>A trance of sameness</b><p>The notes are so alike that the ear stops following a melody. With nothing new in pitch, listening settles into the steady stream, almost a trance.</p></div></li>
      <li><span class="pp-cic">${icon("pulse")}</span><div><b>Rhythmic bumps</b><p>What you notice is the <b>restart</b> of each unit: a small bump every 5, then 5 + 4, then 5 + 4 + 3 notes. Adding a unit changes the pattern of bumps, so the rhythm keeps shifting while the pitches stay put.</p></div></li></ul>`;
  function glassWire(root) {
    const fig = root.querySelector(".gl-fig"); if (!fig) return;
    const au = fig.querySelector("audio"), bars = [...fig.querySelectorAll(".gl-bar")], now = fig.querySelector(".gl-now"), live = fig.querySelector(".gl-live");
    let raf = 0, lastBar = -1, lastRep = -1;
    const at = t => { let b = 0; GLASS.forEach((g, i) => { if (t >= g.t0) b = i; }); return [b, Math.floor((t - GLASS[b].t0) / GLASS[b].per + 1e-6)]; };
    const paint = () => {
      const [b, r] = at(au.currentTime || 0);
      if (b !== lastBar || r !== lastRep) {
        bars.forEach((el, i) => { el.classList.toggle("on", i === b && !au.paused); el.style.setProperty("--gl", GL_COL[r % GL_COL.length]); });
        now.innerHTML = `Bar ${b + 1} · repetition ${r + 1} · ${GLASS[b].notes} notes`;
        if (b !== lastBar && !au.paused) live.textContent = `Bar ${b + 1}: ${GLASS[b].notes} notes`;
        lastBar = b; lastRep = r;
      }
      if (!au.paused) raf = requestAnimationFrame(paint);
    };
    au.addEventListener("play", () => { lastBar = -1; cancelAnimationFrame(raf); paint(); });
    au.addEventListener("pause", () => { cancelAnimationFrame(raf); bars.forEach(el => el.classList.remove("on")); });
    au.addEventListener("seeked", () => { lastBar = -1; paint(); });
    bars.forEach(el => el.onclick = () => { au.currentTime = GLASS[+el.dataset.gl].t0; au.play(); });
  }
  function clapWire(root) {
    const f = root.querySelector(".mn-clap"); if (!f) return;
    const q = k => f.querySelector(`[data-clap="${k}"]`), c1 = f.querySelector('[data-cl="1"]'), c2 = f.querySelector('[data-cl="2"]');
    let shift = 0, ac = null, timer = null, next = 0, beat = 0, rep = 0, raf = 0; const marks = [];
    const draw = () => { c2.innerHTML = [...rot(CLAP, shift)].map(c => `<i class="${c === "x" ? "on" : ""}"></i>`).join(""); q("n").textContent = `Shift ${shift}`; };
    const setShift = (n, say) => { shift = (n + 12) % 12; draw(); if (say) q("live").textContent = `Shift ${shift} of 12`; };
    // a real clap sample, played with a round robin of small variations (pitch, level, brightness, timing) so no two claps are identical
    let clapBuf = null, rr = 0; const RR = [[1, 1, 0], [.96, .86, .004], [1.04, .93, -.003], [.99, .8, .006], [1.02, .97, .002], [.97, .9, -.004]];
    const clap = (t, hi) => { if (!clapBuf) return; const [rate, gain, dt] = RR[rr++ % RR.length];
      const src = ac.createBufferSource(); src.buffer = clapBuf; src.playbackRate.value = rate * (hi ? 1.12 : .94);
      const f = ac.createBiquadFilter(); f.type = hi ? "highshelf" : "lowshelf"; f.frequency.value = hi ? 3000 : 400; f.gain.value = 4;
      const g = ac.createGain(); g.gain.value = gain * .9; const pan = ac.createStereoPanner ? ac.createStereoPanner() : null;
      src.connect(f).connect(g); const out = pan ? (pan.pan.value = hi ? .45 : -.45, g.connect(pan)) : g; out.connect(ac.destination); out.connect(room());
      src.start(Math.max(ac.currentTime, t + dt)); };
    // a little room reverb: a short, decaying noise impulse, mixed in quietly
    let rv = null; const room = () => { if (rv) return rv; const n = Math.floor(ac.sampleRate * 1.1), ir = ac.createBuffer(2, n, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
      const cv = ac.createConvolver(); cv.buffer = ir; const wet = ac.createGain(); wet.gain.value = .22; cv.connect(wet).connect(ac.destination); rv = cv; return rv; };
    const sched = () => { const dur = 60 / 300; while (next < ac.currentTime + .12) {
        const p2 = rot(CLAP, shift); if (CLAP[beat] === "x") clap(next, false); if (p2[beat] === "x") clap(next, true);
        marks.push([next, beat]); beat++; next += dur;
        if (beat === 12) { beat = 0; rep++; if (q("auto").checked && rep % 4 === 0) setShift(shift + 1, true); } } };
    const paint = () => { const now = ac.currentTime; let cur = -1; while (marks.length && marks[0][0] <= now) cur = marks.shift()[1];
      if (cur >= 0) [c1, c2].forEach(c => [...c.children].forEach((el, i) => el.classList.toggle("now", i === cur))); raf = requestAnimationFrame(paint); };
    const stop = () => { clearInterval(timer); timer = null; cancelAnimationFrame(raf); marks.length = 0; [c1, c2].forEach(c => [...c.children].forEach(el => el.classList.remove("now"))); q("play").innerHTML = '<span aria-hidden="true">▶ </span>Play'; };
    q("play").addEventListener("click", async () => { if (timer) return stop();
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== "running") ac.resume();
      if (!clapBuf) { try { clapBuf = await ac.decodeAudioData(await (await fetch("assets/audio/drums/clap.mp3")).arrayBuffer()); } catch (e) {} if (timer) return; }
      beat = 0; rep = 0; next = ac.currentTime + .25; timer = setInterval(sched, 25); sched(); raf = requestAnimationFrame(paint); q("play").innerHTML = '<span aria-hidden="true">■ </span>Stop'; });
    // pattern buttons: seek the YouTube player through its postMessage API (enablejsapi=1), and follow along as it plays
    const yt = f.querySelector(".mn-yt iframe"), pats = [...f.querySelectorAll("[data-pat]")];
    const ytCmd = (func, args) => { try { yt.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: args || [] }), "*"); } catch (e) {} };
    const mark = i => pats.forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
    let ytPat = -1, ytAlive = false;
    pats.forEach((b, i) => b.addEventListener("click", () => {
      if (timer) stop(); ytPat = i; mark(i); setShift(i, true);
      // the player answers once its API is up; until then (or if it never does) load the video at that time instead
      if (ytAlive) { ytCmd("seekTo", [CLAP_T[i], true]); ytCmd("playVideo"); }
      else yt.src = "https://www.youtube-nocookie.com/embed/FcFyl8amoEE?rel=0&enablejsapi=1&autoplay=1&start=" + CLAP_T[i]; }));
    if (yt) {
      const listen = () => { try { yt.contentWindow.postMessage(JSON.stringify({ event: "listening", id: "mn-yt" }), "*"); } catch (e) {} };
      yt.addEventListener("load", () => { listen(); setTimeout(listen, 800); });
      window.addEventListener("message", e => {
        if (!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname) || e.source !== yt.contentWindow) return;
        let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (x) { return; }
        ytAlive = true;
        const t = d && d.info && d.info.currentTime; if (typeof t !== "number") return;
        let i = -1; CLAP_T.forEach((s, j) => { if (t >= s - .3) i = j; }); if (t >= 194) i = -1;
        if (i !== ytPat) { ytPat = i; mark(i); if (i >= 0 && !timer) setShift(i, false); }
      });
    }
    q("-").addEventListener("click", () => setShift(shift - 1, true)); q("+").addEventListener("click", () => setShift(shift + 1, true));
    new MutationObserver(() => { if (!document.body.contains(f)) stop(); }).observe(document.body, { childList: true, subtree: true });
    draw();
  }
  const lesson = { steps: [
    { title: "Less, slowly", kick: "What minimalism is", render: () => `${BIG("seed", "Minimalism limits its materials and lets a <b>process</b> unfold. Because so little changes, <b>each change becomes an event</b>: a new note, a shifted accent, a different instrument.")}
      <p>Minimalism began in the 1960s in New York's Downtown scene, in the work of La Monte Young, Terry Riley, Steve Reich and Philip Glass. It's a style, an aesthetic and a set of techniques, and its focus is a piece's internal process rather than motion toward a goal.</p>
      <h3>Typical features</h3>
      ${CARDS([["chord", "Consonant harmony", "Often one chord or mode for a long time."], ["pulse", "Steady pulse", "Or the opposite: an unmoving drone."], ["slow", "Stasis or gradual change", "Slow transformation instead of contrast and development."], ["repeat", "Repetition", "Phrases, figures, motives or short cells, over and over."]])}
      ${TIP("ear", "Pieces built on strict rules are often called <b>process music</b>; music built on phase shifting, <b>phase music</b>. The composer and critic Tom Johnson argued the idea is much larger: any music that limits its materials, whether to a few notes or words, a single long electronic rumble, a recording of a river or a tempo of two notes a minute, is minimalist in spirit.")}
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/wrmIxvRYFzA?rel=0" title="The History of Minimal Music (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption><i>The History of Minimal Music</i>, from Voltage Labs.</figcaption></figure>` },
    { title: "Processes", kick: "Cells, adding, phasing, canon", render: (H, k, U) => `${BIG("gear", "Short <b>cells</b> and ostinati take the place of a long melody, and a <b>process</b> decides how they change.")}
      ${CARDS([["cells", "Cells to move through", "In Terry Riley's <i>In C</i>, any number of players work through 53 short cells at their own pace over a pulsing C, so the overlaps keep changing.", "Glass's <i>Two Pages</i> repeats each figure a set number of times; Reich's <i>Nagoya Marimbas</i> repeats figures for open counts."], ["plus", "Additive and subtractive", "A pattern grows one unit at a time, or shrinks.", "Frederic Rzewski's <i>Les Moutons de Panurge</i> (1969): play note 1, then notes 1–2, then 1–2–3, and so on through the whole melody, then drop notes from the front (listen below)."], ["shuffle", "Permutation", "David Lang's <i>Cheating, Lying, Stealing</i> varies a repeated pattern by slipping tiny pauses between its notes."], ["canon", "Very close canon", "In Reich's <i>Clapping Music</i>, one performer shifts the pattern by one eighth note at a time; in Louis Andriessen's <i>Hout</i>, four players each follow one note behind the last."], ["shift", "Phasing", "Two players (or tape loops) play the same pattern while one gradually moves ahead, through every alignment until they meet again.", "Reich's <i>Piano Phase</i>."]])}
      ${DIA("Additive process", "A pattern grows by one note each time: 1 note, 2 notes, 3 notes, 4 notes, 5 notes.", ["x....", "xx...", "xxx..", "xxxx.", "xxxxx"].map((p, i) => ROW(`Time ${i + 1}`, p)).join(""), "Each repetition adds one note.")}
      ${GLASS_FIG()}
      ${CLAP_TOY()}
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/Q4Tm-1Wbe4M?rel=0" title="Frederic Rzewski: Les Moutons de Panurge, audio and score (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>Additive process: Frederic Rzewski&rsquo;s <i>Les Moutons de Panurge</i> (1969), with the score. Each pass through the melody adds one more note, then, after the full melody, the notes drop away from the front.</figcaption></figure>`, after: root => { clapWire(root); glassWire(root); } },
    { title: "Layers, motion and stillness", kick: "Texture, dynamics, instruments", render: () => `${BIG("layers", "With harmony standing still, <b>texture</b> does the storytelling: which layers are playing, how busy they are, and what they sound like.")}
      ${CARDS([["layers", "Layering", "Layers enter and drop out abruptly, as in Michael Gordon's <i>Trance</i>, or fade in and out, as in Reich's <i>Music for 18 Musicians</i>."], ["still", "Stillness…", "David Lang's <i>The Passing Measures</i> is slow and still."], ["motor", "…or motor energy", "John Adams's <i>Shaker Loops</i> never stops moving."], ["volume", "Dynamics", "Usually steady (uniformly loud or soft), or moving in one direction across the whole piece."], ["piano", "Instruments", "Early works were often for the composers' own ensembles: percussion and pianos for Reich; keyboards, voices and saxophones for Glass.", "Some pieces use one family of sounds, like Reich's <i>New York Counterpoint</i> (multi-tracked clarinets) or <i>Different Trains</i> (string quartets with recorded speech). Brian Eno's <i>Music for Airports</i> took the style into ambient electronic music."]])}
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/MOAS6ik796s?rel=0" title="Steve Reich: Electric Counterpoint, London Sinfonietta (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>Layering: Steve Reich&rsquo;s <i>Electric Counterpoint</i> (London Sinfonietta). A live guitarist plays against recorded layers of guitars, and the layers enter and drop out one by one.</figcaption></figure>
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/lTG4BVM8Pps?rel=0" title="Anna Thorvaldsdottir: Metacosmos (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>Stillness in a large orchestra: Anna Thorvaldsdottir&rsquo;s <i>Metacosmos</i> (Iceland Symphony Orchestra). Slow-moving masses of sound take the place of melody and pulse.</figcaption></figure>
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/CIvzV5ZdYis?rel=0" title="Hiroshi Yoshimura: Water Copy (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>Stillness: Hiroshi Yoshimura&rsquo;s <i>Water Copy</i>. A few gentle figures repeat with almost no change.</figcaption></figure>` },
    { title: "Harmony that stands still", kick: "Drones, triads, tintinnabuli", render: () => `${BIG("drone", "<b>Slow harmonic rhythm</b>, often one chord or mode for minutes, pushes timbre and rhythm to the front.")}
      ${CARDS([["tune", "Drones", "La Monte Young's <i>The Well-Tuned Piano</i> rests on tuning in <b>just intonation</b>, where pure intervals ring without beating.", "Julius Eastman's <i>Gay Guerrilla</i> builds up by repeating notes and fragments over a long span."], ["chord", "Triadic or pan-diatonic", "The norm, though chromatic harmony is possible. Glass leans on plain triads; Reich prefers extended, jazz-like chords."], ["key", "Key changes as events", "In Michael Torke's <i>The Yellow Pages</i> and Robert Maggio's <i>A Ring That Has No End</i> (from <i>Riddle</i>), a new key is one of the main ways the music moves."], ["ear", "Deep Listening", "Pauline Oliveros: attending to every sound, including the room and the listener's own body."]])}
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/eej1K-VCRv0?rel=0" title="La Monte Young: Composition 1960 #7 (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>La Monte Young&rsquo;s <i>Composition 1960 #7</i>, live: the whole score is one perfect fifth (B and F&sharp;), &ldquo;to be held for a long time.&rdquo; You don&rsquo;t need to hear it all the way through: listen for a minute or two and notice what you start to hear inside the sound.</figcaption></figure>
      <h3>${icon("bell", "ly-ic20")} Tintinnabuli (Arvo Pärt)</h3>
      <p>A melodic voice moves mostly by step while a second voice uses only the notes of one triad, like bells. In <i>Cantus in Memoriam Benjamin Britten</i>, a <b>mensuration canon</b>, each lower voice plays the same descending line at half the speed of the one above. In <i>Fratres</i>, a short chord sequence grows from the outside in, is answered by its inversion, and returns again and again at new transpositions.</p>
      ${tbl("Tintinnabuli in A minor: triad note above each melody note", ["Melody", "A", "B", "C", "D", "E", "F", "G"], [["Triad voice", ...["A", "B", "C", "D", "E", "F", "G"].map(m => TRI[m])]])}
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/TzqisNnFwMQ?rel=0" title="Pärt: Fratres, hr-Sinfonieorchester (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>Arvo Pärt&rsquo;s <i>Fratres</i> (hr-Sinfonieorchester, Frankfurt Radio Symphony, conducted by Stanislav Kochanovsky). Listen for the short chord sequence returning again and again at new transpositions.</figcaption></figure>` },
    { title: "Ambient music", kick: "Music as environment", render: () => `${BIG("leaf", "<b>Ambient music</b> rewards close listening but can also sit in the background, like part of the room.")}
      ${TL("From furniture music to ambient", [["c. 1917", "Erik Satie: furniture music", "Music imagined as part of a room's environment."], ["Late 1970s", "Brian Eno: ambient music", "Eno popularizes the term; <i>Music for Airports</i> (1978)."]])}
      <figure class="lfig"><div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/vNwYtllyt3Q?rel=0" title="Brian Eno, Ambient 1: Music for Airports, full album (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><figcaption>Brian Eno, <i>Ambient 1: Music for Airports</i> (1978), the full album. You don't need to hear all of it: listen to a few minutes, and notice how little changes and how the loops drift in and out of line.</figcaption></figure>
      ${CARDS([["loop", "Loops of different lengths", "Layered loops that don't divide evenly realign only rarely (see below)."], ["dice", "Generative systems", "Rules and chance produce the music, so it may never repeat exactly."], ["palette", "Texture and timbre", "Over melody; slow attacks and long releases."], ["echo", "Long reverb and delay", "Notes blur into a continuous wash."], ["leaf", "Field recordings", "Environmental sound as material."], ["drone", "Evolving drones", "As in Éliane Radigue's electronic music."]])}
      ${LOOPS()}` },
    { title: "Two generations", kick: "History and listening", render: () => `${BIG("timer", "Early minimalism let a simple process run; later minimalism mixes processes with intuition, color and big textures.")}
      <div class="mn-gens"><div><p class="mn-gh">${icon("gear")} Early, conceptual</p><p>A simple process runs with little intervention from the composer, usually in one or two layers, or one layer against a copy of itself.</p></div><div><p class="mn-gh">${icon("palette")} Later, progressive</p><p>Mixes those techniques with more intuitive choices, or runs several at once, and cares as much about static or expansive textures and vivid color as about the process.</p></div></div>
      ${TL("More listening (each title opens a recording on YouTube)", [["1974–76", "Steve Reich", "<a href=\"https://www.youtube.com/watch?v=u70iVBgZMfM\" target=\"_blank\" rel=\"noopener\"><i>Music for 18 Musicians</i></a>"], ["1976", "Philip Glass", "<a href=\"https://youtu.be/UFfe6R8qlPg\" target=\"_blank\" rel=\"noopener\"><i>Einstein on the Beach</i></a>"], ["1978/83", "John Adams", "<a href=\"https://youtu.be/7twYdU3CgGU\" target=\"_blank\" rel=\"noopener\"><i>Shaker Loops</i></a>"], ["1985", "Michael Torke", "<a href=\"https://www.youtube.com/watch?v=OI58iRWNgvM\" target=\"_blank\" rel=\"noopener\"><i>The Yellow Pages</i></a>"], ["1989", "Pauline Oliveros", "<a href=\"https://youtu.be/hydO1JjMlno\" target=\"_blank\" rel=\"noopener\"><i>A Woman Sees How the World Goes with No Eyes</i></a>"], ["1991", "David Lang", "<a href=\"https://youtu.be/iKeYa1KhNpg\" target=\"_blank\" rel=\"noopener\"><i>The Anvil Chorus</i></a>"], ["1997", "Michael Gordon", "<a href=\"https://youtu.be/i-dWgXyEHGo\" target=\"_blank\" rel=\"noopener\"><i>Weather</i></a>"], ["2012", "Nico Muhly", "<a href=\"https://youtu.be/GWC0GVIti_0\" target=\"_blank\" rel=\"noopener\"><i>Drones</i></a>"], ["2013", "Anna Thorvaldsdottir", "<a href=\"https://youtu.be/pA2rXALGSwk\" target=\"_blank\" rel=\"noopener\"><i>Ró</i></a>"]])}` },
    { title: "Writing a minimalist piece", kick: "Five decisions", render: () => `${BIG("spark", "Make five decisions, then let the process run.")}
      <ol class="ly-check">${[["palette", "Timbres", "Special instruments or effects, long tones or flurries, interlocking patterns, amplification, similar or contrasting families, spoken word, dense or sparse sound, chords and layers that fade in and out."], ["gear", "Process or style", "An <i>audible process</i> (additive or subtractive in the line, the texture or the harmony; phasing or canon; a gradual rotation of keys) or a <i>steady state</i> (polyrhythmic layers, or other unpredictable variety within a fixed texture)."], ["pulse", "Rhythm", "Consistent or changing phrase lengths, symmetrical or irregular meters (5/4, 7/8), a pulse or free time."], ["score", "Notation", "Fully written out; strict, with loose numbers of repeats; cells with repetition or improvisation; or written instructions."], ["timer", "Duration", "<i>Infinite</i> (cyclical) or <i>finite</i>: one complete cycle, sections of successive processes or new material, or rounded, with the opening returning at the end."]].map(([k, t, d], i) => `<li><span class="ly-cnode">${icon(k)}</span><div><span class="ly-cnum">Decision ${i + 1}</span><b>${t}</b><p>${d}</p></div></li>`).join("")}</ol>
      ${TIP("spark", "Try these ideas in the <a href=\"process-lab.html\">Minimalist Process Lab</a>: write a fragment and run canons, phasing, additive and subtractive processes, chord loops, swells and drones in several voices.")}` },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };
  const ALL = Object.values(F).flat();
  function make(mode, H) { if (GEN[mode] && Math.random() < .4) return GEN[mode](H); const [q, a, w, y] = H.rnd(F[mode] || ALL); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Minimalism</b> (1960s, US): repetition, pulse, gradual audible process, limited material.</li><li><b>Processes</b>: phasing, additive and subtractive process, modules, augmentation.</li><li><b>Harmony</b>: drones, just intonation, slow harmonic rhythm, modal collections, tintinnabuli.</li><li><b>Ambient</b>: furniture music (Satie), ambient music (Eno), loops of different lengths, generative systems, reverb and delay, field recordings, drones.</li><li><b>People</b>: La Monte Young, Terry Riley, Steve Reich, Philip Glass, Pauline Oliveros, Julius Eastman, Meredith Monk, Arvo Pärt, Brian Eno, Éliane Radigue.</li></ul>`;
  return { key: "silverapps-minimal-v1", lesson, make, reference, modes: [{ id: "proc", kicker: "Process" }, { id: "harm", kicker: "Harmony and listening" }, { id: "amb", kicker: "Ambient" }, { id: "people", kicker: "Composers" }], topics: [] };
})();
// ===== Test yourself quiz (engine adds it as the step before Practice; s = step to look back at) =====
window.FAM.quiz = [
  {"s": 1, "q": "Minimalism began in the 1960s in…", "a": "New York's Downtown scene", "w": ["Vienna's concert halls", "Nashville's recording studios", "the Paris Conservatoire"], "hint": "Young, Riley, Reich and Glass.", "why": "It grew out of the Downtown New York scene of the 1960s."},
  {"s": 1, "q": "Minimalist music typically focuses on…", "a": "a piece's internal process rather than motion toward a goal", "w": ["dramatic contrasts between sections", "constant modulation to distant keys", "virtuoso solos"], "hint": "What's the listener asked to follow?", "why": "Steady pulse, consonance, repetition and gradual change put the process in the foreground."},
  {"s": 2, "q": "Performers work through a list of short cells, each moving on at their own pace, over a steady pulse. What does that create?", "a": "overlaps that keep changing", "w": ["all the players in unison", "free improvisation without notation", "a conductor's bar-by-bar plan"], "hint": "Nobody moves on at the same moment.", "why": "Each player decides when to go to the next cell, so the combinations shift."},
  {"s": 2, "q": "Two players clap the same pattern, and one keeps shifting it by an eighth note. Is that change sudden or gradual?", "a": "sudden: one step at a time", "w": ["gradual: a slow drift in tempo", "there's no change", "it happens only once"], "hint": "A very close canon.", "why": "A fixed shift makes sudden steps; a slight tempo difference would make a gradual drift."},
  {"s": 3, "q": "In additive minimal music, a layer that fades in and out changes the texture…", "a": "gradually", "w": ["abruptly", "not at all", "once per bar"], "hint": "Compare a layer that just starts and stops.", "why": "Fading layers blur the edges; abrupt ones make clear section changes."},
  {"s": 4, "q": "A mensuration canon is one where…", "a": "each layer plays the same line at a different speed", "w": ["each layer plays a different melody", "the layers change key in turn", "the canon is improvised"], "hint": "Each lower voice is slower.", "why": "Every layer has the same line; only the rate changes."},
  {"s": 4, "q": "In a piece made of steady repeating patterns, what can bring important change without altering the patterns?", "a": "shifting key signatures", "w": ["metric modulation", "a drone", "silence"], "hint": "The patterns stay; the ground under them moves.", "why": "Key changes become events in an otherwise steady texture."},
  {"s": 5, "q": "Who popularized the term “ambient music”?", "a": "Brian Eno", "w": ["Erik Satie", "Philip Glass", "La Monte Young"], "hint": "An English composer and producer, in the late 1970s.", "why": "Satie's “furniture music” was an early precursor."},
  {"s": 6, "q": "Compared with early minimalism, later (progressive) minimalism tends to…", "a": "combine processes with intuitive choices and care about texture and color", "w": ["avoid repetition entirely", "use only one layer", "require tape loops"], "hint": "Less strict.", "why": "Early pieces let one simple process run; later ones mix techniques."},
  {"s": 7, "q": "Which is a duration choice for a minimalist piece?", "a": "cyclical, one complete cycle, sectional, or rounded", "w": ["always exactly three minutes", "verse–chorus only", "sonata form only"], "hint": "Infinite or finite.", "why": "Infinite pieces cycle; finite ones run one cycle, a series of sections or return to the opening."},
];
