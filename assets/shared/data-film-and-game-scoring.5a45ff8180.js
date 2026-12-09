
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
  const BIG = (k, t) => `<div class="ly-big"><span class="ly-bigic">${icon(k, "ly-ic28")}</span><p><span class="ly-label">Big idea</span>${t}</p></div>`;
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
  // ===== Scoring for film, TV and video games. =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const F = {
    film: [
      ["A spotting session is when…", "the director and composer decide where music starts and stops and what it should do", ["the orchestra records", "the film is color-graded", "the music is mastered"], "The result is a list of cues with timings and notes."],
      ["Diegetic (source) music is…", "music the characters can hear, such as a radio or a band in the scene", ["the orchestral underscore", "music only in the trailer", "music played during the credits only"], "Non-diegetic music (underscore) is heard only by the audience."],
      ["A leitmotif is…", "a recurring musical idea associated with a character, place or idea", ["a sound effect", "a type of microphone", "the end credits song"], "Wagner developed the technique in opera; film composers use it widely."],
      ["Mickey-Mousing is…", "music that imitates every on-screen action closely", ["music with no rhythm", "silence under dialogue", "a type of credit roll"], "Named after early animated cartoons; used sparingly in live-action films."],
      ["A temp track is…", "existing music placed in an edit before the score is written", ["the final score", "a click track", "a timecode format"], "Directors can grow attached to it ('temp love'), which the composer then has to work with."],
      ["Underscore beneath dialogue usually…", "stays out of the voices' frequency range and avoids busy melody", ["is the loudest element", "uses only high trumpets", "doubles the actors' words"], "Low strings, pads and sparse textures leave room for speech."],
      ["Cues are often labeled like 3M2, meaning…", "reel 3, music cue 2", ["3 minutes 2 seconds", "the 3rd measure, 2nd beat", "3 musicians, 2 parts"], "The convention comes from film reels."],
    ],
    sync: [
      ["SMPTE timecode is written as…", "hours:minutes:seconds:frames", ["bars:beats:ticks", "minutes:seconds only", "reel:cue"], "It locks music to picture frame by frame."],
      ["The standard frame rate for film is…", "24 frames per second (often 23.976 in video work)", ["60", "12", "100"], "25 fps is used in PAL regions, 29.97 fps in NTSC television."],
      ["A hit point is…", "a moment in the picture the music should land on exactly", ["the loudest note", "the composer's fee", "the first bar"], "Cuts, impacts, entrances and reveals are common hit points."],
      ["Streamers and punches are…", "visual cues on screen that show a conductor when a hit is coming", ["types of percussion", "orchestral seating", "recording microphones"], "A streamer is a line moving across the screen; a punch is a flash at the moment."],
      ["Why do composers adjust tempo to fit a scene?", "so hit points fall on strong beats or bar lines", ["tempos must be multiples of 10", "picture can't be edited", "orchestras can't play at other tempos"], "Variable tempo maps or free-timed sections also help."],
      ["The final film mix balancing dialogue, effects and music is done by…", "the re-recording (dubbing) mixer", ["the orchestrator", "the music supervisor", "the copyist"], "Music may be turned down under dialogue, so compose with that in mind."],
    ],
    game: [
      ["Adaptive (interactive) game music…", "changes in response to what the player does", ["plays the same way every time", "is only used in menus", "has no loops"], "Combat, exploration, danger and success can each change the music."],
      ["Horizontal re-sequencing switches between…", "musical segments, at musically sensible points", ["instruments within one segment", "speakers in the room", "frame rates"], "E.g. moving from an exploration section to a combat section at the next bar line."],
      ["Vertical layering (remixing) changes the music by…", "adding or removing simultaneous layers (stems) as intensity changes", ["changing the key every bar", "playing it backwards", "removing all percussion"], "Layers are written to work in any combination."],
      ["A stinger in game music is…", "a short musical phrase triggered by an event", ["a long ambient loop", "a menu option", "a type of drum stick"], "Picking up an item, finding a secret, defeat or victory."],
      ["Game audio middleware such as FMOD and Wwise…", "lets composers and sound designers set how music and sound respond to the game", ["is a notation program", "is a microphone brand", "records orchestras"], "Designers connect game parameters (like danger level) to music behavior."],
      ["A loop in game music must…", "end so that it flows seamlessly back to its beginning", ["fade out", "end with a final cadence", "change key every time"], "Reverb tails and pickup notes need care at the loop point."],
    ],
    team: [
      ["A music supervisor…", "chooses and licenses existing songs for a film, show or game", ["conducts the orchestra", "writes the cue sheet only", "mixes dialogue"], "They work closely with the director and composer."],
      ["An orchestrator on a film score…", "turns the composer's sketches or MIDI mock-ups into full orchestral scores", ["chooses licensed songs", "edits picture", "writes the script"], "Often working under extreme time pressure."],
      ["A music editor…", "manages the music in the edit: syncing, temp tracks, conforming cues to picture changes", ["writes melodies", "plays in the orchestra", "designs costumes"], "They keep the score fitting as the edit keeps changing."],
      ["A cue sheet lists…", "every piece of music used, with timings, writers and publishers", ["the orchestra's seating", "the actors' lines", "the frame rate"], "It's how performance royalties are paid for media music."],
      ["MIDI mock-ups for directors are…", "realistic demos of the score made with sample libraries, before recording", ["final recordings in all cases", "sheet music", "storyboards"], "Many projects now release the mock-up itself or a hybrid with live players."],
    ],
  };
  const GEN = {
    sync: H => {
      const r = Math.random();
      if (r < .4) { const beats = H.rnd([8, 12, 16, 24, 32]), bpm = H.rnd([72, 80, 90, 96, 100, 120, 144]), sec = beats * 60 / bpm; if (Math.abs(sec - Math.round(sec * 10) / 10) > 1e-9) return GEN.sync(H);
        return H.mc(`A hit point comes ${sec} seconds after the cue starts. You want it exactly ${beats} beats in. What tempo do you need?`, `${bpm} BPM`, [bpm - 6, bpm + 6, bpm * 2, Math.round(bpm / 2), bpm + 12].map(x => `${x} BPM`), `${beats} beats in ${sec} s: ${beats} × 60 ÷ ${sec} = ${bpm} BPM.`); }
      if (r < .7) { const fps = H.rnd([24, 25, 30]), bpm = H.rnd([60, 72, 90, 100, 120, 150]), f = fps * 60 / bpm; if (f !== Math.round(f * 10) / 10) return GEN.sync(H);
        return H.mc(`At ${fps} frames per second and ${bpm} BPM, how many frames does one beat last?`, `${f} frames`, [f * 2, f / 2, fps, f + 2].map(x => `${+x.toFixed(1)} frames`), `One beat = 60 ÷ ${bpm} = ${+(60 / bpm).toFixed(3)} s; × ${fps} = ${f} frames.`); }
      const fps = H.rnd([24, 25]), s = H.rnd([1.5, 2, 2.5, 4, 6.5, 10]), fr = s * fps;
      return H.mc(`How many frames are in ${s} seconds at ${fps} fps?`, String(fr), [fr + fps, fr - fps, s * 30, s * 60].filter(x => x > 0).map(String), `${s} × ${fps} = ${fr} frames.`);
    },
  };
  // ===== Lesson (redesigned 2026-12): film topics wear a film-strip look, game topics a pixel (8-bit) look.
  // Toys: "In the story, or underscore?" sorter; a streamer-and-punch hit-point trainer; the AM-8 adaptive music machine (chiptune). =====
  // --- film-strip icons: a line drawing in a frame with sprocket holes ---
  const FI = {
    heart: '<path d="M16 22s-6-3.8-6-8a3.2 3.2 0 0 1 6-1.5 3.2 3.2 0 0 1 6 1.5c0 4.2-6 8-6 8z"/>',
    globe: '<circle cx="16" cy="15" r="6"/><path d="M10 15h12M16 9c2 2 2 10 0 12M16 9c-2 2-2 10 0 12"/>',
    link: '<path d="M14 17a3 3 0 0 0 4 0l2.3-2.3a3 3 0 0 0-4.2-4.2l-.8.8"/><path d="M18 13a3 3 0 0 0-4 0l-2.3 2.3a3 3 0 0 0 4.2 4.2l.8-.8"/>',
    pulse: '<path d="M8 15h4l2-5 3 10 2-6 1 1h4"/>',
    note: '<path d="M14 20v-9l7-2v8"/><circle cx="12.5" cy="20" r="1.8"/><circle cx="19.5" cy="17" r="1.8"/>',
    masks: '<path d="M9 10h7v4a3.5 3.5 0 0 1-7 0z"/><path d="M11 12.5h.5M13.5 12.5h.5M11 15.5c.8.7 2.2.7 3 0"/><path d="M16.5 12h6.5v4a3.5 3.5 0 0 1-6.5 1.6"/><path d="M18.5 14.3h.5M21 14.3h.5M18.5 18c.8-.7 2.2-.7 3 0"/>',
    clap: '<path d="M9 13h14v8H9z"/><path d="M9 13l1.5-4 13 0-1.5 4M12.5 9l-1.5 4M16.5 9l-1.5 4M20.5 9l-1.5 4"/>',
    eye: '<path d="M8 15s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z"/><circle cx="16" cy="15" r="2.2"/>',
    pen: '<path d="M10 21l1.5-4 8-8 2.5 2.5-8 8z"/>',
    redo: '<path d="M10 15a6 6 0 1 0 2-4.5"/><path d="M10 8v3h3"/>',
    score: '<path d="M9 10h14M9 13h14M9 16h14M9 19h14"/><circle cx="13" cy="16" r="1.3"/><circle cx="18" cy="13" r="1.3"/>',
    mic: '<rect x="14" y="8" width="4" height="8" rx="2"/><path d="M11.5 14a4.5 4.5 0 0 0 9 0M16 18.5V21"/>',
    slider: '<path d="M11 9v12M16 9v12M21 9v12"/><rect x="9.5" y="16" width="3" height="2" rx=".5"/><rect x="14.5" y="11" width="3" height="2" rx=".5"/><rect x="19.5" y="14" width="3" height="2" rx=".5"/>',
    list: '<path d="M12 11h10M12 15h10M12 19h10"/><circle cx="9.5" cy="11" r=".9"/><circle cx="9.5" cy="15" r=".9"/><circle cx="9.5" cy="19" r=".9"/>',
    reel: '<circle cx="16" cy="15" r="6.5"/><circle cx="16" cy="15" r="1.2"/><circle cx="16" cy="11" r="1.6"/><circle cx="16" cy="19" r="1.6"/><circle cx="12.3" cy="15" r="1.6"/><circle cx="19.7" cy="15" r="1.6"/>',
    clock: '<circle cx="16" cy="15" r="6"/><path d="M16 11.5V15l2.5 1.5"/>',
  };
  const holes = y => Array.from({ length: 6 }, (_, i) => `<rect x="${3.2 + i * 4.6}" y="${y}" width="2.4" height="2" rx=".5" fill="#f3ece2"/>`).join("");
  const film = n => `<svg class="sc-fi" viewBox="0 0 32 30" aria-hidden="true" focusable="false"><rect width="32" height="30" rx="2.5" fill="#1d1b1a"/>${holes(1.6)}${holes(26.4)}<rect x="3" y="5.5" width="26" height="19" rx="1" fill="#fbf3e4"/><g fill="none" stroke="#b3471b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${FI[n]}</g></svg>`;
  // --- pixel icons: one character per pixel; . is empty ---
  const PX = {
    worm: ["......K.", ".....K..", "....EEE.", "....EWEE", "EE.EEEEE", "EEEEEEE.", "EEEEEE..", ".K.K.K.."],
    beetle: ["K......K", ".K.KK.K.", "..PPPP..", ".PWPPWP.", "PPPPPPPP", "PPPKPPPP", "KPPKPPPK", "K..K...K"],
    coin: ["..GGGG..", ".GYYYYG.", "GYYGYYYG", "GYYGYYYG", "GYYGYYYG", "GYYGYYYG", ".GYYYYG.", "..GGGG.."],
    star: ["...YY...", "...YY...", "YYYYYYYY", ".YYYYYY.", "..YYYY..", ".YY..YY.", ".Y....Y.", "........"],
    heart: [".RR..RR.", "RRRRRRRR", "RRRRRRRR", "RRRRRRRR", ".RRRRRR.", "..RRRR..", "...RR...", "........"],
    loop: ["..CCCC..", ".C....CC", "C.....CC", "C......C", "C......C", "CC.....C", "CC....C.", "..CCCC.."],
    layers: ["MMMMMMMM", "........", "CCCCCCCC", "........", "GGGGGGGG", "........", "YYYYYYYY", "........"],
    arrows: ["...C....", "..CC....", ".CCCCCCC", "..CC....", "....MM..", "MMMMMMM.", "....MM..", "....M..."],
    dice: ["WWWWWWWW", "WB....BW", "W......W", "W..BB..W", "W..BB..W", "W......W", "WB....BW", "WWWWWWWW"],
    joy: ["...RR...", "...RR...", "....W...", "....W...", "....W...", "BBBBBBBB", "BWWWWWWB", "BBBBBBBB"],
    gear: ["...WW...", ".W.WW.W.", "..WWWW..", "WWW..WWW", "WWW..WWW", "..WWWW..", ".W.WW.W.", "...WW..."],
    trophy: ["GGGGGGGG", "GYYYYYYG", ".GYYYYG.", "..GYYG..", "...GG...", "...GG...", "..GGGG..", "..GGGG.."],
    sword: [".......W", "......W.", ".....W..", "W...W...", ".W.W....", "..G.....", ".G.G....", "G......."],
  };
  const PXC = { Y: "#ffd800", R: "#ff3b3b", W: "#f4f4f4", B: "#2b6bff", G: "#f0a020", C: "#3fe0e0", M: "#ff5fd2", E: "#5ad15a", K: "#1c1c1c", P: "#a46bff" };
  const pix = n => { const g = PX[n]; let r = ""; g.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PXC[c]}"/>`; }));
    return `<svg class="sc-px" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${r}</svg>`; };
  const fcards = list => `<div class="sc-cards film">${list.map(([i, t, b]) => `<div class="sc-card">${film(i)}<h4>${t}</h4><p>${b}</p></div>`).join("")}</div>`;
  const pcards = list => `<div class="sc-cards pix">${list.map(([i, t, b]) => `<div class="sc-card">${pix(i)}<h4>${t}</h4><p>${b}</p></div>`).join("")}</div>`;

  // ----- toy 1: in the story, or underscore? -----
  const DIE = [
    ["A band plays at the wedding reception, and the guests dance to it.", "story"],
    ["Strings swell as the hero sees her hometown for the first time in years.", "under"],
    ["A character switches on the car radio and sings along.", "story"],
    ["A low drone grows under a quiet hallway before the creature appears.", "under"],
    ["A busker's trumpet drifts in through the window; the detective slams it shut and the music stops.", "story"],
    ["The radio song keeps going after the character leaves the car, now loud and full, over a montage of the city.", "both"],
  ];
  const DIEL = { story: "In the story (diegetic)", under: "Underscore (non-diegetic)", both: "It moves from one to the other" };
  const DS = {};
  const dieHTML = () => `<div class="toy sc-die" id="scDie"><h3>Try it: in the story, or underscore?</h3><p class="small">For each scene, decide who can hear the music.</p>
    <ol class="sc-strip">${DIE.map(([t, a], i) => { const g = DS[i]; return `<li class="sc-frame${g ? (g === a ? " ok" : " no") : ""}"><p>${t}</p><div class="sc-ch" role="group" aria-label="Scene ${i + 1}">${Object.entries(DIEL).map(([k, l]) => `<button type="button" class="play sm" data-die="${i},${k}" aria-pressed="${g === k}">${l}</button>`).join("")}</div>${g ? `<p class="sc-fb" role="status">${g === a ? "Yes. " : "Not quite: "}${a === "story" ? "the characters can hear it, so it's source music." : a === "under" ? "only the audience hears it." : "it starts as source music and becomes underscore, a classic way to carry a song across a cut."}</p>` : ""}</li>`; }).join("")}</ol>
    <p class="sc-score" aria-live="polite">${Object.keys(DS).length ? `${DIE.filter((d, i) => DS[i] === d[1]).length} of ${Object.keys(DS).length} right so far.` : ""}</p></div>`;

  // ----- toy 2: streamer and punch: choose a tempo that lands the hit on a beat -----
  const HITS = [["The door slams", 6.0], ["The car crashes the gate", 7.5], ["The hero leaps", 5.2], ["The lights go out", 9.0], ["The dragon lands", 8.4]];
  const HP = { scene: 0, bpm: 100, on: false, ac: null, T0: 0, raf: 0, src: [] };
  const hpBeats = () => HITS[HP.scene][1] * HP.bpm / 60;
  function hpReadout() { const t = HITS[HP.scene][1], b = hpBeats(), n = Math.round(b), off = (b - n) * 60 / HP.bpm, ms = Math.round(Math.abs(off) * 1000);
    return ms <= 20 ? `<b class="ok">On the hit:</b> beat ${n + 1} (bar ${Math.floor(n / 4) + 1}, beat ${n % 4 + 1}) lands at ${t.toFixed(2)} s.` : `<b class="no">${ms} ms ${off > 0 ? "after" : "before"}</b> beat ${n + 1}: the hit at ${t.toFixed(2)} s falls between beats. Nudge the tempo, or press <b>Fit the tempo</b>.`; }
  function hpFit() { const t = HITS[HP.scene][1]; let best = null; /* bar lines only, so the hit lands on a downbeat */ for (let n = 4; n < 48; n += 4) { const bpm = n * 60 / t; if (bpm >= 60 && bpm <= 160) { const d = Math.abs(bpm - HP.bpm); if (!best || d < best.d) best = { bpm, d }; } } if (best) HP.bpm = Math.round(best.bpm * 100) / 100; }
  const hpHTML = () => { const t = HITS[HP.scene][1], beat = 60 / HP.bpm, total = Math.ceil((t + 1.2) / beat), W = 100 / (t + 1.2);
    const ticks = Array.from({ length: total }, (_, i) => `<i class="${i % 4 ? "" : "bar"}" style="left:${i * beat * W}%"></i>`).join("");
    return `<div class="toy sc-hp" id="scHP"><h3>Try it: hit the hit point</h3>
      <div class="toy-row"><label>Scene <select id="scHPs">${HITS.map(([n, s], i) => `<option value="${i}"${i === HP.scene ? " selected" : ""}>${n} (at ${s.toFixed(1)} s)</option>`).join("")}</select></label></div>
      <div class="sc-screen" aria-hidden="true"><div class="sc-streamer"></div><div class="sc-punch"></div><span class="sc-tc">00:00:00:00</span><span class="sc-scene">${HITS[HP.scene][0]}</span></div>
      <div class="sc-tl" aria-hidden="true">${ticks}<b class="sc-hit" style="left:${t * W}%"></b><span class="sc-ph" style="left:0"></span></div>
      <div class="toy-row"><label>Tempo <input type="range" id="scHPb" min="60" max="160" step="0.5" value="${HP.bpm}"> <output id="scHPv">${(+HP.bpm).toFixed(2).replace(/\.?0+$/, "")}</output> bpm</label>
        <button type="button" class="pr-btn" data-hp="fit">Fit the tempo</button><button type="button" class="play" data-hp="play" aria-pressed="${HP.on}"><span aria-hidden="true">${HP.on ? "■" : "▶"} </span>${HP.on ? "Stop" : "Play with click"}</button></div>
      <p class="sc-hpr" aria-live="polite">${hpReadout()}</p>
      <p class="small">The white line is a <b>streamer</b>: it sweeps across the screen in the 2 seconds before the hit. The flash is the <b>punch</b>, on the hit itself. Bar lines are the tall ticks; tempo = beats × 60 ÷ seconds.</p></div>`; };
  function hpStop() { HP.on = false; cancelAnimationFrame(HP.raf); HP.src.forEach(s => { try { s.stop(); } catch (e) {} }); HP.src = []; hpRedraw(); }
  function hpPlay() {
    const AC = HP.ac || (HP.ac = new (window.AudioContext || window.webkitAudioContext)()); AC.resume && AC.resume();
    const t = HITS[HP.scene][1], beat = 60 / HP.bpm, T0 = AC.currentTime + .15, end = t + 1.2, out = AC.createGain(); out.gain.value = .6; out.connect(AC.destination);
    const blip = (at, f, v, d) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(.001, at + d); o.connect(g); g.connect(out); o.start(at); o.stop(at + d + .02); HP.src.push(o); };
    for (let i = 0; i * beat < end; i++) blip(T0 + i * beat, i % 4 ? 1000 : 1600, i % 4 ? .35 : .6, .05);
    // the hit: a low thud and a noise burst
    const len = AC.sampleRate * .5, nb = AC.createBuffer(1, len, AC.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const ns = AC.createBufferSource(), ng = AC.createGain(); ns.buffer = nb; ng.gain.value = .8; ns.connect(ng); ng.connect(out); ns.start(T0 + t); HP.src.push(ns); blip(T0 + t, 55, .9, .45);
    HP.on = true; HP.T0 = T0; hpRedraw();
    const tick = () => { if (!HP.on) return; const el = document.getElementById("scHP"); if (!el) { hpStop(); return; }
      const now = AC.currentTime - (AC.outputLatency || AC.baseLatency || 0) - HP.T0, W = 100 / end, fps = 24;
      el.querySelector(".sc-ph").style.left = Math.max(0, Math.min(100, now * W)) + "%";
      const s = Math.max(0, now), tc = [Math.floor(s / 3600), Math.floor(s / 60) % 60, Math.floor(s) % 60, Math.floor((s % 1) * fps)].map(x => String(x).padStart(2, "0")).join(":"); el.querySelector(".sc-tc").textContent = tc;
      const st = el.querySelector(".sc-streamer"), lead = t - now; st.style.opacity = lead > 0 && lead < 2 ? 1 : 0; st.style.left = (lead > 0 && lead < 2 ? (1 - lead / 2) * 100 : 0) + "%";
      el.querySelector(".sc-punch").style.opacity = now >= t && now < t + .12 ? 1 : 0;
      if (now > end) { hpStop(); return; } HP.raf = requestAnimationFrame(tick); };
    HP.raf = requestAnimationFrame(tick);
  }
  function hpRedraw() { const el = document.getElementById("scHP"); if (!el) return; const a = document.activeElement, id = a && a.id, dh = a && a.dataset && a.dataset.hp; el.outerHTML = hpHTML(); const f = id ? document.getElementById(id) : dh ? document.querySelector(`[data-hp="${dh}"]`) : null; if (f) f.focus({ preventScroll: true }); }

  // ----- toy 3: AM-8, an adaptive music machine in four chip-sound channels (two pulse waves, a triangle and noise) -----
  const AM = { state: "explore", mode: "layer", seg: "explore", want: null, on: false, ac: null, out: null, next: 0, step: 0, timer: 0, raf: 0, bpm: 132, lights: [0, 0, 0, 0], log: "", hist: [] };
  const CHD = { C: [48, 0], Am: [45, 1], F: [41, 0], G: [43, 0], E: [40, 0], Dm: [50, 1] };   // bass root (MIDI), minor?
  const tones = (c, base) => { const [r, mi] = CHD[c]; let x = r; while (x < base) x += 12; return [x, x + (mi ? 3 : 4), x + 7, x + 12]; };
  // lead rhythms: [sixteenth step, chord tone]
  const LEAD = { explore: [[0, 2], [4, 1], [8, 0], [12, 1]], danger: [[0, 0], [6, 2], [12, 1]], combat: [[0, 2], [2, 2], [4, 1], [6, 2], [8, 3], [10, 2], [12, 1], [14, 0]] };
  const SEG = {   // horizontal re-sequencing: each state is its own segment
    explore: { prog: ["C", "Am", "F", "G"], lead: "explore", bass: "half", arp: false, hat: false, drums: false },
    danger: { prog: ["Am", "Am", "F", "E"], lead: "danger", bass: "pedal", arp: false, hat: true, drums: false },
    combat: { prog: ["Am", "F", "G", "E"], lead: "combat", bass: "drive", arp: true, hat: true, drums: true },
  };
  const LAYER = { explore: { arp: false, hat: false, drums: false }, danger: { arp: false, hat: true, drums: false }, combat: { arp: true, hat: true, drums: true } };   // vertical layering: one loop, layers on and off
  const LAYPROG = ["Am", "F", "C", "G"];
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function amAudio() { if (AM.ac) return AM.ac; const AC = AM.ac = new (window.AudioContext || window.webkitAudioContext)(); AM.out = AC.createGain(); AM.out.gain.value = .22; AM.out.connect(AC.destination);
    const n = 32, re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) re[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * .25); AM.pulse25 = AC.createPeriodicWave(re, im);
    const len = AC.sampleRate, b = AC.createBuffer(1, len, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; AM.noise = b; return AC; }
  function tone(at, m, dur, type, vol) { const AC = AM.ac, o = AC.createOscillator(), g = AC.createGain(); if (type === "p25") o.setPeriodicWave(AM.pulse25); else o.type = type; o.frequency.value = mtof(m);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .005); g.gain.setValueAtTime(vol, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AM.out); o.start(at); o.stop(at + dur + .02); }
  function noise(at, dur, vol, hp) { const AC = AM.ac, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = AM.noise; f.type = "highpass"; f.frequency.value = hp;
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.001, at + dur); s.connect(f); f.connect(g); g.connect(AM.out); s.start(at, Math.random() * .5); s.stop(at + dur + .02); }
  function kick(at) { const AC = AM.ac, o = AC.createOscillator(), g = AC.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(160, at); o.frequency.exponentialRampToValueAtTime(40, at + .12); g.gain.setValueAtTime(.9, at); g.gain.exponentialRampToValueAtTime(.001, at + .16); o.connect(g); g.connect(AM.out); o.start(at); o.stop(at + .2); }
  function amStep(at, s) {   // s = sixteenth step within a 4-bar phrase (0–63)
    const bar = Math.floor(s / 16) % 4, i = s % 16, sp = 15 / AM.bpm, horiz = AM.mode === "horiz";
    if (horiz && i === 0 && AM.want) { AM.seg = AM.want; AM.want = null; AM.log = `Switched to the ${AM.seg} segment on the bar line.`; const lg = AM.log; setTimeout(() => { if (AM.log === lg) amSay(); }, Math.max(0, (at - AM.ac.currentTime) * 1000)); }
    const S = horiz ? SEG[AM.seg] : Object.assign({ lead: "explore", bass: "drive" }, LAYER[AM.state]), c = (horiz ? S.prog : LAYPROG)[bar], lit = AM.lights;
    const ct = tones(c, 60), bs = tones(c, 33)[0];
    // pulse 1: lead
    const L = LEAD[S.lead].find(x => x[0] === i); if (L) { tone(at, ct[L[1]] + 12, sp * (S.lead === "combat" ? 1.8 : 3.6), "square", .32); lit[0] = performance.now(); }
    // triangle: bass
    const bp = S.bass === "half" ? i % 8 === 0 : S.bass === "pedal" ? i % 2 === 0 : i % 2 === 0;
    if (bp) { tone(at, S.bass === "drive" && i % 4 === 2 ? bs + 12 : S.bass === "pedal" ? 45 : bs, sp * (S.bass === "half" ? 7.5 : 1.7), "triangle", .55); lit[2] = performance.now(); }
    // pulse 2: arpeggio (vertical: a layer; horizontal: part of the combat segment)
    if (S.arp) { tone(at, ct[[0, 1, 2, 3, 2, 1][i % 6]] + 12, sp * .9, "p25", .16); lit[1] = performance.now(); }
    // noise: hats and drums
    if (S.hat && i % 2 === 0) { noise(at, .03, .18, 8000); lit[3] = performance.now(); }
    if (S.drums) { if (i % 4 === 0) kick(at); if (i === 4 || i === 12) noise(at, .14, .5, 1500); lit[3] = performance.now(); }
  }
  function amSched() { const AC = AM.ac, sp = 15 / AM.bpm; while (AM.next < AC.currentTime + .12) { amStep(AM.next, AM.step); AM.hist.push([AM.next, AM.step]); AM.next += sp; AM.step = (AM.step + 1) % 64; } if (AM.hist.length > 200) AM.hist.splice(0, 100); }
  function amStart() { const AC = amAudio(); AC.resume && AC.resume(); AM.on = true; AM.step = 0; AM.seg = AM.state; AM.want = null; AM.next = AC.currentTime + .1; AM.hist = []; amSched(); AM.timer = setInterval(amSched, 25); amRedraw(); amAnim(); }
  function amStop() { AM.on = false; clearInterval(AM.timer); cancelAnimationFrame(AM.raf); if (AM.out) { AM.out.disconnect(); const AC = AM.ac; AM.out = AC.createGain(); AM.out.gain.value = .22; AM.out.connect(AC.destination); } amRedraw(); }
  // stingers: short phrases that answer an event right away, on top of whatever is playing
  const STING = { coin: [[83, .07], [88, .35]], power: [[72, .06], [76, .06], [79, .06], [84, .06], [88, .06], [91, .2]], over: [[71, .16], [70, .16], [69, .16], [68, .5]], clear: [[72, .1], [76, .1], [79, .1], [84, .1], [79, .1], [84, .45]] };
  function sting(k) { const AC = amAudio(); AC.resume && AC.resume(); let t = AC.currentTime + .03; STING[k].forEach(([m, d]) => { tone(t, m, d, "square", .3); t += d; }); AM.log = `Stinger: ${{ coin: "coin", power: "power-up", over: "game over", clear: "level clear" }[k]}.`; amSay(); }
  function amSay() { const el = document.getElementById("amSay"); if (el) el.textContent = AM.log; }
  function amAnim() {
    const cv = document.getElementById("amCv"); if (!AM.on) return; if (!cv) { amStop(); return; }
    const x = cv.getContext("2d"), AC = AM.ac, now = AC.currentTime - (AC.outputLatency || AC.baseLatency || 0); let cur = null; for (const h of AM.hist) if (h[0] <= now) cur = h;
    const s = cur ? cur[1] : 0, W = 64, Hh = 24; x.fillStyle = "#0a0a2a"; x.fillRect(0, 0, W, Hh);
    x.fillStyle = "#2b6bff"; x.fillRect(0, 3, W, 1); x.fillRect(0, 20, W, 1);
    const pos = Math.floor(s / 2) % 32, px = 2 + pos * 2;   // the caterpillar munches one pea per eighth note
    x.fillStyle = "#7ee07e"; for (let i = 0; i < 32; i++) if (i * 2 + 2 > px + 3) x.fillRect(i * 2 + 2, 11, 1, 1);
    const step = s % 2 === 0, P = ["....EE.", "...EEWE", "EE.EEEE", "EEEEEE.", step ? ".K.K.K." : "K.K.K.."];
    const draw = (spr, ox, oy, col) => spr.forEach((r, yy) => [...r].forEach((c, xx) => { if (c !== ".") { x.fillStyle = col || PXC[c]; x.fillRect(ox + xx, oy + yy, 1, 1); } }));
    draw(P, px - 3, 9);
    const st = AM.mode === "horiz" ? AM.seg : AM.state, gh = ["K....K", ".KPPK.", "PPWPWP", "PPPPPP", s % 2 ? "K.KK.K" : ".K..K."];   // a beetle gives chase
    if (st !== "explore") draw(gh, Math.max(0, px - (st === "combat" ? 11 : 23)), 9, st === "combat" && s % 4 < 2 ? "#ff3b3b" : null);
    const now2 = performance.now(); document.querySelectorAll("#amLeds i").forEach((l, i) => l.classList.toggle("on", now2 - AM.lights[i] < 110));
    AM.raf = requestAnimationFrame(amAnim);
  }
  const AMSTATE = [["explore", "Explore", "worm"], ["danger", "Danger", "beetle"], ["combat", "Combat", "sword"]];
  const amHTML = () => `<div class="toy sc-am" id="scAM"><div class="sc-am-plate"><span class="sc-am-name">AM-8</span><span class="sc-am-sub">ADAPTIVE MUSIC MACHINE</span></div>
    <canvas id="amCv" width="64" height="24" class="sc-am-cv" role="img" aria-label="A little garden game: a caterpillar munches one pea per eighth note; a beetle chases it in danger and combat."></canvas>
    <div class="sc-am-row" role="group" aria-label="Technique"><span class="sc-am-l">TECHNIQUE</span><button type="button" data-am="layer" aria-pressed="${AM.mode === "layer"}">Vertical layering</button><button type="button" data-am="horiz" aria-pressed="${AM.mode === "horiz"}">Horizontal re-sequencing</button></div>
    <div class="sc-am-row" role="group" aria-label="Game state"><span class="sc-am-l">GAME STATE</span>${AMSTATE.map(([k, l, ic]) => `<button type="button" data-ams="${k}" aria-pressed="${AM.state === k}">${pix(ic)}${l}</button>`).join("")}</div>
    <div class="sc-am-row" role="group" aria-label="Stingers"><span class="sc-am-l">STINGERS</span>${[["coin", "Coin", "coin"], ["power", "Power-up", "star"], ["clear", "Level clear", "trophy"], ["over", "Game over", "heart"]].map(([k, l, ic]) => `<button type="button" data-amg="${k}">${pix(ic)}${l}</button>`).join("")}</div>
    <div class="sc-am-row"><button type="button" class="sc-am-go" data-am="go" aria-pressed="${AM.on}">${AM.on ? "■ STOP" : "▶ START"}</button><span class="sc-am-leds" id="amLeds" aria-hidden="true"><i></i><b>PULSE 1</b><i></i><b>PULSE 2</b><i></i><b>TRIANGLE</b><i></i><b>NOISE</b></span></div>
    <p class="sc-am-say" id="amSay" role="status" aria-live="polite">${esc(AM.log || (AM.mode === "layer" ? "Vertical layering: one loop keeps playing; each state turns layers on or off right away." : "Horizontal re-sequencing: each state is its own segment; the music switches at the next bar line."))}</p></div>`;
  function amRedraw() { const el = document.getElementById("scAM"); if (!el) return; const a = document.activeElement, k = a && a.dataset && (a.dataset.am ? ["data-am", a.dataset.am] : a.dataset.ams ? ["data-ams", a.dataset.ams] : a.dataset.amg ? ["data-amg", a.dataset.amg] : null); el.outerHTML = amHTML(); if (k) { const f = document.querySelector(`[${k[0]}="${k[1]}"]`); if (f) f.focus({ preventScroll: true }); } if (AM.on) { cancelAnimationFrame(AM.raf); amAnim(); } }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function wire() {
    if (window.__scWired) return; window.__scWired = true;
    document.addEventListener("click", e => {
      const d = e.target.closest("[data-die]"); if (d) { const [i, k] = d.dataset.die.split(","); DS[i] = k; const el = document.getElementById("scDie"); if (el) { el.outerHTML = dieHTML(); const f = document.querySelector(`[data-die="${i},${k}"]`); if (f) f.focus({ preventScroll: true }); } return; }
      const h = e.target.closest("[data-hp]"); if (h) { if (h.dataset.hp === "fit") { hpFit(); hpRedraw(); } else if (HP.on) hpStop(); else hpPlay(); return; }
      const a = e.target.closest("[data-am]"); if (a) { const v = a.dataset.am; if (v === "go") { if (AM.on) amStop(); else amStart(); return; } AM.mode = v; AM.seg = AM.state; AM.want = null; AM.log = ""; amRedraw(); return; }
      const s = e.target.closest("[data-ams]"); if (s) { AM.state = s.dataset.ams; if (AM.mode === "horiz" && AM.on) { AM.want = AM.state; AM.log = `The ${AM.state} segment will start at the next bar line…`; } else { AM.seg = AM.state; AM.log = AM.mode === "layer" ? `${{ explore: "Explore: bass and melody only.", danger: "Danger: the hi-hat layer comes in.", combat: "Combat: arpeggio and drums join; the melody and bass carry on." }[AM.state]}` : ""; } amRedraw(); return; }
      const g = e.target.closest("[data-amg]"); if (g) sting(g.dataset.amg);
    });
    document.addEventListener("change", e => { if (e.target.id === "scHPs") { if (HP.on) hpStop(); HP.scene = +e.target.value; hpRedraw(); } });
    document.addEventListener("input", e => { if (e.target.id === "scHPb") { HP.bpm = +e.target.value; const el = document.getElementById("scHP"); if (!el) return; el.querySelector("#scHPv").textContent = HP.bpm; el.querySelector(".sc-hpr").innerHTML = hpReadout();
      const t = HITS[HP.scene][1], beat = 60 / HP.bpm, end = t + 1.2, W = 100 / end, tl = el.querySelector(".sc-tl"); tl.querySelectorAll("i").forEach(x => x.remove()); for (let i = 0; i * beat < end; i++) tl.insertAdjacentHTML("afterbegin", `<i class="${i % 4 ? "" : "bar"}" style="left:${i * beat * W}%"></i>`); } });
  }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "What film music does", kick: "Functions", render: () => { wire(); return `<p>Music in a film is rarely just background. It does at least one of these jobs, often several at once:</p>`
      + fcards([["heart", "Emotion", "Tells the audience how to feel, or what a character feels but doesn't say."], ["globe", "Place and time", "Instruments, styles and scales that suggest where and when we are."], ["link", "Continuity", "Smooths cuts and montages and carries us across scenes."], ["pulse", "Pacing and tension", "Builds suspense, releases it, marks the climax."], ["note", "Identity: leitmotifs", "Recurring themes for characters, places or ideas, developed as the story changes. Wagner developed the technique in opera."], ["masks", "Irony", "Music that contrasts with the image can comment on it."]])
      + `<div class="sc-two"><div class="sc-side"><h4>${film("reel")} In the story: diegetic</h4><p>Source music the characters can hear: a car radio, a band on stage, someone humming.</p></div><div class="sc-side"><h4>${film("eye")} For the audience: non-diegetic</h4><p>Underscore heard only by us, outside the story world. Moving music from one to the other is a classic storytelling device.</p></div></div>`
      + dieHTML()
      + `<p><b>Watch:</b> an overview of the most important film-scoring concepts, from Cinematic Composing.</p>
      <div class="lvideo"><iframe src="https://www.youtube-nocookie.com/embed/2DT5WmvtB8w?rel=0" title="What is film scoring? Most important concepts, Cinematic Composing (YouTube)" loading="lazy" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`; } },
    { title: "The film scoring process", kick: "From spotting to the final mix", render: () => `<p>A score moves through the production like frames through a projector:</p>
      <ol class="sc-reel">${[["clap", "Temp track", "The editor places existing music to shape the edit."], ["eye", "Spotting", "Director and composer decide where cues start and stop, and what each one does."], ["pen", "Writing and mock-ups", "The composer writes to picture and makes MIDI demos for approval."], ["redo", "Revisions", "Notes from the director, while the edit keeps changing."], ["score", "Orchestration and copying", "Scores and parts are prepared from the composer's sketches."], ["mic", "Recording", "Musicians record to picture with click, streamers and punches."], ["slider", "Mixing and dubbing", "Music is mixed into stems, then balanced with dialogue and effects."], ["list", "Cue sheet", "Every cue is listed, so royalties reach the writers."]].map(([i, t, b], n) => `<li class="sc-cell"><span class="sc-num">${n + 1}</span>${film(i)}<b>${t}</b><span>${b}</span></li>`).join("")}</ol>
      <div class="sc-call">${film("reel")}<div><b>Cue names come from film reels.</b> <span class="sc-slate">3M2</span> means reel 3, music cue 2.</div></div>` },
    { title: "Syncing music to picture", kick: "Timecode, tempo and hits", render: () => { wire(); return `<div class="sc-tcbig" aria-label="Timecode example: 1 hour, 2 minutes, 15 seconds, 12 frames"><span>01</span>:<span>02</span>:<span>15</span>:<span>12</span><small>hours · minutes · seconds · frames</small></div>
      <p><b>Timecode</b> (SMPTE) labels every frame. Film runs at 24 frames per second (23.976 in video), PAL TV at 25, NTSC TV at 29.97.</p>`
      + fcards([["clock", "Hit points", "Cuts or actions the music should land on. Composers choose tempos (and meter changes) so hits fall on strong beats: tempo = beats × 60 ÷ seconds."], ["pulse", "Click tracks", "A metronome in the players' headphones keeps the music in sync with the picture."], ["eye", "Streamers and punches", "A streamer is a line sweeping across the screen toward a hit; a punch is a flash on it. Some cues are free-timed with these alone."], ["masks", "Mickey-Mousing", "Catching every action suits cartoons and comedy; drama uses it sparingly."], ["mic", "Under dialogue", "Keep textures sparse and out of the voice range; the mix will lower the music anyway."]])
      + hpHTML()
      + `<p>For a real clip, open the <a href="multitrack-studio.html?clip=steamboat" target="_blank" rel="noopener">Multitrack Studio<span class="sr-only"> (opens in a new tab)</span></a> and choose <b>File › Film clips to score</b>: the clip plays in sync with your song, the hit is marked on the timeline, and “Fit the tempo” puts it on a downbeat.</p>`; } },
    { title: "Music for games", kick: "Interactive and adaptive", render: () => { wire(); return `<div class="sc-pixhead">${pix("joy")}<p>A game has no fixed timeline: <b>the player</b> decides when things happen. So game music is built to <b>adapt</b>.</p></div>`
      + pcards([["loop", "Loops", "Sections that repeat seamlessly while the player explores."], ["arrows", "Horizontal re-sequencing", "Switching between segments (explore → combat) at the next bar line or phrase."], ["layers", "Vertical layering", "Adding or removing stems (percussion, brass…) as the intensity changes."], ["coin", "Stingers", "Short phrases triggered by events: a discovery, a victory, a defeat."], ["star", "Transitions", "Short bridges written to move between states smoothly."], ["dice", "Generative", "Rules or randomness recombine the material so it never repeats exactly."]])
      + `<div class="sc-pixcall">${pix("gear")}<p>Composers deliver stems and segments and set how they behave in <b>middleware</b> such as FMOD or Wwise, or in the game engine itself.</p></div>
      <p>Try both techniques on the AM-8. It plays in the four voices of an 8-bit game console: two pulse waves, a triangle wave and noise. Change the game state while it plays, and fire stingers on top.</p>`
      + amHTML() + `<p>Ready to score a whole game? The <a href="game-scoring-lab.html">Game Scoring Lab</a> has four vegetable-themed retro games for you to write adaptive music for, including a rhythm game whose chart you write yourself.</p>`; } },
    { title: "The team", kick: "Who else works on the music", render: () => `<h3 class="sc-sub">In film and TV</h3>`
      + fcards([["clap", "Director", "Whose vision the music serves."], ["list", "Music supervisor", "Chooses and licenses existing songs."], ["redo", "Music editor", "Syncs, temps and conforms the music as the edit changes."], ["score", "Orchestrators and copyists", "Turn sketches into scores and parts."], ["slider", "Score mixer and re-recording mixer", "Mix the music, then balance it with dialogue and effects."]])
      + `<h3 class="sc-sub">In games</h3>`
      + pcards([["joy", "Game designer and audio director", "Decide what the music should do in each part of the game."], ["gear", "Audio implementer", "Connects music to gameplay in the middleware or engine."], ["layers", "Composer", "Writes loops, layers, segments and stingers that work in any order."]]) },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };
  const ALL = Object.values(F).flat();
  function make(mode, H) { if (GEN[mode] && Math.random() < .5) return GEN[mode](H); const [q, a, w, y] = H.rnd(F[mode] || ALL); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Functions</b>: emotion, place, continuity, pacing, leitmotif, irony. Diegetic vs non-diegetic.</li><li><b>Process</b>: temp → spotting → writing and mock-ups → revisions → orchestration → recording → mixing → cue sheet.</li><li><b>Sync</b>: timecode HH:MM:SS:FF; 24 / 25 / 29.97 fps; tempo = beats × 60 ÷ seconds; frames per beat = fps × 60 ÷ BPM.</li><li><b>Games</b>: loops, horizontal re-sequencing, vertical layering, stingers, transitions, generative; FMOD, Wwise.</li></ul>`;
  return { key: "silverapps-scoring-v1", lesson, make, reference, modes: [{ id: "film", kicker: "Film music" }, { id: "sync", kicker: "Syncing to picture" }, { id: "game", kicker: "Game music" }, { id: "team", kicker: "The team" }], topics: [] };
})();
window.FAM.quiz = [
  {"s": 1, "q": "A leitmotif is…", "a": "a recurring theme for a character, place or idea", "w": ["a loud ending", "a type of microphone", "the film's credits music only"], "hint": "It returns and develops with the story.", "why": "Leitmotifs identify and track characters and ideas."},
  {"s": 1, "q": "Who developed the leitmotif technique in opera?", "a": "Wagner", "w": ["Mozart", "Bach", "Vivaldi"], "hint": "Nineteenth-century German music drama.", "why": "Wagner's operas built whole dramas from recurring themes."},
  {"s": 1, "q": "Diegetic (source) music…", "a": "exists in the story world, like a car radio or a band on stage", "w": ["is heard only by the audience", "is always sung", "plays only during credits"], "hint": "The characters can hear it.", "why": "Non-diegetic underscore is heard only by the audience."},
  {"s": 1, "q": "Underscore is…", "a": "non-diegetic: heard only by the audience", "w": ["music the characters hear", "the sound effects", "dialogue"], "hint": "Outside the story world.", "why": "Underscore comments on the scene without being part of it."},
  {"s": 1, "q": "Music that contrasts with the image to comment on it creates…", "a": "irony", "w": ["continuity", "a leitmotif", "a hit point"], "hint": "The music says something different from the picture.", "why": "A cheerful tune over a grim scene, for example, comments on it."},
  {"s": 1, "q": "Smoothing cuts and carrying the audience across scenes is music's … function.", "a": "continuity", "w": ["irony", "identity", "place and time"], "hint": "Holding things together.", "why": "Music can bind a montage or a series of cuts into one flow."},
  {"s": 2, "q": "A temp track is…", "a": "existing music the editor places to shape the edit", "w": ["the final score", "a click track", "the cue sheet"], "hint": "Temporary.", "why": "The composer later replaces it with original music."},
  {"s": 2, "q": "A spotting session is when…", "a": "the director and composer decide where cues start and stop and what they do", "w": ["the film is color-graded", "the orchestra records", "the music is mastered"], "hint": "Marking the spots for music.", "why": "Spotting sets the plan for every cue."},
  {"s": 2, "q": "Cue 3M2 is…", "a": "reel 3, music cue 2", "w": ["minute 3, measure 2", "track 3, mix 2", "the third movement"], "hint": "Reel, M, number.", "why": "Cues are named by reel and number."},
  {"s": 2, "q": "A cue sheet lists…", "a": "every cue, for royalties", "w": ["the actors' lines", "the shooting schedule", "the orchestra's seating"], "hint": "Who gets paid for what.", "why": "Cue sheets report each piece of music used so royalties reach the writers."},
  {"s": 2, "q": "Composers' MIDI demos made for approval are called…", "a": "mock-ups", "w": ["stems", "temp tracks", "cue sheets"], "hint": "A model of the final recording.", "why": "Mock-ups let the director hear the music before live recording."},
  {"s": 3, "q": "SMPTE timecode is written as…", "a": "hours:minutes:seconds:frames", "w": ["reel:cue", "bars:beats:ticks", "minutes:seconds only"], "hint": "Down to the frame.", "why": "Timecode locates any frame of picture."},
  {"s": 3, "q": "Film runs at…", "a": "24 frames per second", "w": ["30 frames per second", "60 frames per second", "12 frames per second"], "hint": "Video uses 23.976.", "why": "PAL TV is 25 and NTSC is 29.97."},
  {"s": 3, "q": "A hit is 4 seconds away and should land on the 8th beat. What tempo works?", "a": "120 bpm", "w": ["60 bpm", "90 bpm", "240 bpm"], "hint": "Tempo = beats × 60 ÷ seconds.", "why": "8 × 60 ÷ 4 = 120."},
  {"s": 3, "q": "Streamers and punches show…", "a": "conductors when hits are coming", "w": ["the audience where to look", "the editor where to cut", "the cue numbers"], "hint": "Moving lines and flashes on the picture.", "why": "They give a visual countdown to sync points."},
  {"s": 3, "q": "Catching every on-screen action with the music is…", "a": "Mickey-Mousing", "w": ["spotting", "temping", "layering"], "hint": "Cartoon style.", "why": "It suits cartoons and comedy and is used sparingly in drama."},
  {"s": 3, "q": "Under dialogue, music should…", "a": "stay sparse and out of the voice range", "w": ["get as loud as possible", "double the actors' words", "use the densest texture"], "hint": "Make room for speech.", "why": "Thin textures away from the voice's range keep words clear."},
  {"s": 4, "q": "Why is game music built to adapt?", "a": "the player decides when things happen", "w": ["games are always short", "games have no sound effects", "composers write no themes for games"], "hint": "No fixed timeline.", "why": "Music has to follow unpredictable gameplay."},
  {"s": 4, "q": "Horizontal re-sequencing…", "a": "switches between segments, such as exploring and combat, at the next bar or phrase", "w": ["adds and removes stems", "plays every segment at once", "slows the tempo to zero"], "hint": "Moving along the timeline.", "why": "Segments are chained according to the game's state."},
  {"s": 4, "q": "Vertical layering…", "a": "adds or removes stems as intensity changes", "w": ["switches to a new piece", "changes the key every bar", "repeats one note"], "hint": "Stacking.", "why": "Layers like percussion or brass come in and out with the action."},
  {"s": 4, "q": "Stingers are…", "a": "short phrases triggered by events such as discovery, victory or defeat", "w": ["long loops", "background ambience", "the main menu theme only"], "hint": "Brief and event-driven.", "why": "They react instantly to something the player does."},
  {"s": 4, "q": "FMOD and Wwise are…", "a": "audio middleware for setting how music behaves in a game", "w": ["notation programs", "microphones", "streaming services"], "hint": "Between the music and the game engine.", "why": "Composers deliver stems and segments and program their behavior there."},
  {"s": 5, "q": "A music supervisor…", "a": "chooses and licenses existing songs", "w": ["conducts the orchestra", "mixes the dialogue", "writes the underscore"], "hint": "Existing music, not new.", "why": "Supervisors find songs and clear the rights."},
  {"s": 5, "q": "A music editor…", "a": "syncs, temps and conforms the music as the edit changes", "w": ["writes the screenplay", "chooses the actors", "masters the soundtrack album"], "hint": "Keeps music and picture lined up.", "why": "When the cut changes, the editor adjusts the music to match."},
  {"s": 5, "q": "A re-recording mixer…", "a": "balances the music with dialogue and effects", "w": ["records the orchestra's parts", "writes the leitmotifs", "licenses songs"], "hint": "The final film mix.", "why": "Music stems are combined with dialogue and effects in the dub."},
  {"s": 5, "q": "In games, audio implementers…", "a": "connect the music to gameplay", "w": ["write the lyrics", "compose every theme", "design the characters"], "hint": "Wiring sound to events.", "why": "They set up how music responds in the game."}
];
