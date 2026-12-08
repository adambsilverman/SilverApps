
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
  // ===== Collaboration: roles, communication, process, and credit and agreements. =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const F = {
    roles: [
      ["At the start of a collaboration, it helps most to agree on…", "who does what, who makes final decisions, and the deadlines", ["the font for the score", "nothing; roles emerge later", "only the title"], "Unclear roles cause most collaboration conflicts."],
      ["An arranger…", "adapts existing music for particular voices or instruments", ["writes only lyrics", "masters recordings", "books concerts"], "Arrangers make decisions about voicing, texture, form and instrumentation."],
      ["A music director in a theater production usually…", "teaches and rehearses the music and conducts or leads the band", ["designs the lighting", "writes the script", "sells tickets"], "They're the musical link between the composer's score, the performers and the director."],
      ["A composer working with a choreographer should expect to…", "adjust music to the dance's timing and structure, and vice versa", ["never change anything", "decide all the steps", "avoid counting"], "Shared counts (\"5, 6, 7, 8\") and rehearsal recordings help."],
      ["In a co-writing session for songs, a topliner usually writes…", "melody and lyrics over an existing track", ["the drum programming", "the mastering", "the album artwork"], "The track producer makes the instrumental; the topliner writes the vocal line."],
    ],
    comm: [
      ["Which feedback is most useful in rehearsal?", "\"Bar 32: the horns cover the melody; try mp\"", ["\"It doesn't work\"", "\"Make it better\"", "\"I don't like it\""], "Specific location, problem and suggestion."],
      ["Rehearsal letters or bar numbers in parts…", "let everyone find the same place quickly", ["are only for the conductor", "are decoration", "replace the key signature"], "Number every bar, or at least the first bar of each system, and use letters at section starts."],
      ["'Yes, and…' as a collaboration habit means…", "build on another person's idea before judging it", ["agree with everything", "always add more instruments", "ignore feedback"], "Try ideas before rejecting them; you can still choose later."],
      ["When two collaborators disagree about a musical choice, a good first step is to…", "try both versions and listen", ["argue until someone gives up", "drop the section", "let the loudest person decide"], "Hearing both often settles it. If not, the agreed decision-maker decides."],
      ["In film, theater and game work, the composer should remember that…", "the music serves a shared project and a director's vision", ["the music matters most", "no revisions will be requested", "dialogue should be drowned out"], "Expect notes (requested changes) and revisions."],
      ["Working across cultures or traditions, a collaborator should…", "learn the tradition's terms, roles and expectations and credit sources fairly", ["assume every tradition works like their own", "borrow sounds without asking", "avoid all discussion"], "Respect and clear communication prevent misunderstanding."],
    ],
    proc: [
      ["Good file naming for shared audio files includes…", "song, part, version and date (e.g. Song_Bass_v3_2026-10-31.wav)", ["\"final\" on every file", "random names", "only the date"], "\"final_FINAL2\" is how projects get lost."],
      ["Stems are…", "submixes of groups of tracks (drums, bass, vocals…) exported for others to use", ["the first draft", "MIDI files only", "lyrics sheets"], "Export stems from the same start point, at the same sample rate and length."],
      ["Before sending a DAW project to a collaborator, you should…", "agree on tempo, sample rate and file formats, and include any audio files", ["delete the audio files", "change the tempo", "send only a screenshot"], "Collected projects or stems avoid missing files."],
      ["An efficient rehearsal usually…", "has a plan: what to run, what to fix, and how long each takes", ["runs everything top to bottom every time", "starts whenever people arrive", "has no breaks"], "Run, fix, run again; save easy sections for the end if time is short."],
      ["Real-time playing over the internet is difficult because of…", "latency (delay) between players", ["copyright law", "sample libraries", "key signatures"], "Many remote projects instead record parts one after another to a shared click."],
    ],
    biz: [
      ["A split sheet records…", "each songwriter's share of a song's composition", ["the band's tour schedule", "a mixing template", "the number of takes"], "Agree and sign it soon after the song is written, while everyone remembers who did what."],
      ["In US copyright law, a work made for hire is usually owned by…", "the employer or commissioning party (if agreed in writing), not the creator", ["the creator always", "the public", "the performers"], "Read contracts carefully; this site isn't legal advice."],
      ["A producer's 'points' are…", "a percentage of the recording's royalties", ["a rating scale", "the number of songs", "bar numbers"], "Producer deals vary: fees, points or both."],
      ["Why should collaborators register songs with a performing rights organization (such as ASCAP, BMI, SESAC or GMR in the US)?", "so performance royalties are collected and split correctly", ["to get a copyright", "to make the song longer", "to print sheet music"], "Each writer registers their share; the shares should match the split sheet."],
      ["Accurate credits and metadata matter because…", "royalties and recognition depend on them", ["streaming services require no credits", "they change the sound", "they set the tempo"], "Include writers, producers, performers, ISRCs and PRO details."],
      ["Using a sample of someone else's recording in a collaboration generally needs…", "permission (clearance) from both the recording owner and the song's publisher", ["no permission if it's short", "only the drummer's permission", "a credit line only"], "There's no automatic 'few seconds' exemption."],
    ],
  };
  const { icon, BIG, CARDS, TIP, STEPS, VS, CHIPS, FLOW, SHARE } = window.LV;
  const lesson = { steps: [
    { title: "Why and how musicians collaborate", kick: "Working together", render: () => `${BIG("people", "Most music is collaborative. Good collaborations combine different strengths, and they depend on <b>clear roles</b>, <b>communication</b> and <b>trust</b>.")}
      <p>Ensembles, bands, choirs, songwriting teams, composer–performer partnerships, producers and artists, and music for dance, theater, film and games are all collaborations.</p>
      <h3>Kinds of collaboration</h3>
      ${CARDS([["band", "Ensemble performance", "Players, with a conductor or leader."], ["pencil", "Co-writing", "Songwriters, topliners, track producers."], ["gift", "Commissions and premieres", "Composer, performers, presenter."], ["headphones", "Production", "Artist, producer, engineers, session musicians."], ["film", "Interdisciplinary", "Choreographers, directors, filmmakers, game designers, visual artists."]])}` },
    { title: "Roles and decisions", kick: "Who does what", render: () => `${BIG("clipboard", "Agree early, and <b>write it down</b>, even informally.")}
      <h3>Settle these four things first</h3>
      ${CARDS([["people", "Who does what", "Each person's job on the project."], ["crown", "Who has the final say", "On which decisions: arrangement, mix, lyrics, schedule."], ["calendar", "Schedule and deadlines", "When drafts, rehearsals and final versions are due."], ["coins", "Credit and money", "How credit and any income will be shared."]])}
      ${CHIPS("Roles that often need defining", ["leader or director", "composer", "lyricist", "arranger", "producer", "performers", "engineer", "the director whose vision the music serves (theater, dance, media)"])}` },
    { title: "Communication", kick: "Saying it clearly", render: () => `${BIG("chat", "Feedback works best when it says <b>where</b>, <b>what</b>, and offers a <b>suggestion</b>.")}
      ${VS("“Bar 32: the horns cover the melody. Try <i>mp</i>.”", "“The horns are too loud.”", "Specific", "Vague")}
      ${CARDS([["flag", "Shared reference points", "Bar numbers, rehearsal letters, timecode, lyric lines."], ["plus", "Build before judging", "“Yes, and…”: try ideas before rejecting them."], ["balance", "Disagreements", "Separate the idea from the person, try both versions, then let the agreed decision-maker decide."], ["globe", "Across traditions", "Learn the terms, roles and expectations of the tradition you're working in, and credit sources."]])}` },
    { title: "Rehearsals, sessions and files", kick: "Process", render: () => `${BIG("repeat", "Prepare before, work in a clear cycle during, and keep files organized after.")}
      ${FLOW("A rehearsal that works", [["file", "Share", "music in advance"], ["clipboard", "Plan", "what to run and fix"], ["band", "Run", "play it through"], ["pencil", "Fix", "the problem spots"], ["repeat", "Run again", "check the fixes"], ["clock", "Finish", "on time"]])}
      ${CARDS([["mic", "Recording sessions", "Confirm tempo, key, click, charts and the order of songs beforehand."], ["folder", "Files", "Agree on sample rate and formats; export <b>stems</b> from the same start point; keep a shared folder with versions."], ["wifi", "Remote work", "Latency makes real-time playing hard, so most remote projects pass parts along one at a time over a shared click and tempo map."]])}
      ${TIP("tag", "Name files with <b>song, part, version and date</b>, for example <code>NightDrive_Bass_v3_2027-04-20.wav</code>, so everyone can tell versions apart.")}` },
    { title: "Credit, splits and agreements", kick: "The business side", render: () => `${BIG("pie", "Talk about credit and money <b>early</b>, when it's easy.")}
      ${SHARE("An example split sheet for one song (made-up numbers)", [["Writer 1", 40], ["Writer 2", 40], ["Producer", 20]], "Co-writers agree on each person's share of the song and sign the split sheet. Any split is possible, as long as it's agreed.")}
      ${CARDS([["contract", "Songwriting splits", "Who owns what share of the composition. Record it on a signed <b>split sheet</b>."], ["percent", "Recording", "Producers may receive a fee, <b>points</b> (a share of royalties) or both; session musicians are usually paid a fee."], ["clipboard", "Work made for hire", "Under US law, the commissioning party may own the work if agreed in writing; read contracts."], ["register", "Registration", "Register songs and shares with a performing rights organization (in the US: ASCAP, BMI, SESAC or GMR), and keep credits and metadata accurate."], ["vinyl", "Samples and borrowed material", "Need clearance before release."]])}
      ${TIP("book", "This is general information, not legal advice. The Distribution and Rights app on this site explains these rights in more detail.")}` },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };
  const ALL = Object.values(F).flat();
  function make(mode, H) { const [q, a, w, y] = H.rnd(F[mode] || ALL); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Agree early</b>: roles, final say, schedule, credit and money.</li><li><b>Feedback</b>: where + what + suggestion. Try both versions before arguing.</li><li><b>Files</b>: same sample rate, clear names with versions, stems from the same start.</li><li><b>Business</b>: split sheets, points, work for hire, PRO registration, accurate metadata, sample clearance. Not legal advice.</li></ul>`;
  return { key: "silverapps-collab-v1", lesson, make, reference, modes: [{ id: "roles", kicker: "Roles" }, { id: "comm", kicker: "Communication" }, { id: "proc", kicker: "Process" }, { id: "biz", kicker: "Credit and agreements" }], topics: [] };
})();
window.FAM.quiz = [
  {"s": 1, "q": "A composer, a choreographer and a filmmaker working together is … collaboration.", "a": "interdisciplinary", "w": ["co-writing", "ensemble performance", "production"], "hint": "More than one art form.", "why": "Interdisciplinary work joins music with dance, theater, film, games or visual art."},
  {"s": 1, "q": "Songwriters, topliners and track producers working together are…", "a": "co-writing", "w": ["a commission", "interdisciplinary work", "ensemble performance"], "hint": "They share the writing.", "why": "Co-writing teams split the songwriting work between them."},
  {"s": 1, "q": "A composer, performers and a presenter usually work together on…", "a": "a commission and premiere", "w": ["a remix", "a cover recording", "a sample clearance"], "hint": "A new piece and its first performance.", "why": "The presenter commissions the work and the performers give its first performance."},
  {"s": 1, "q": "Good collaborations depend on clear roles, communication and…", "a": "trust", "w": ["identical skills", "one person doing everything", "avoiding feedback"], "hint": "Partners rely on each other.", "why": "Different strengths only combine well when people trust each other."},
  {"s": 2, "q": "At the start of a project, collaborators should agree on…", "a": "who does what, who decides, the deadlines and how credit and money are shared", "w": ["only the title", "nothing; roles emerge later", "the font for the score"], "hint": "Sort it out early.", "why": "Clear early agreements prevent most later disputes."},
  {"s": 2, "q": "Early agreements are best…", "a": "written down, even informally", "w": ["kept in memory only", "left until the project ends", "decided by the audience"], "hint": "Memories differ later.", "why": "A written note, even an email, avoids misunderstandings."},
  {"s": 2, "q": "In theater, dance and media work, the music usually serves the vision of…", "a": "the director", "w": ["the engineer", "the copyist", "the ticket office"], "hint": "Someone leads the whole production.", "why": "In those settings the director's vision guides every department, music included."},
  {"s": 3, "q": "Which gives collaborators a shared reference point?", "a": "bar numbers, rehearsal letters or timecode", "w": ["general impressions", "the color of the folder", "the performers' names"], "hint": "Everyone can find the same spot.", "why": "Precise locations let everyone look at the same place at once."},
  {"s": 3, "q": "The most useful rehearsal feedback names…", "a": "where, what, and a suggestion", "w": ["only a general feeling", "who made the mistake", "how long rehearsal has taken"], "hint": "Location, problem, fix.", "why": "For example: \"Bar 32: horns cover the melody; try mp.\""},
  {"s": 3, "q": "\"Yes, and…\" means…", "a": "building on an idea and trying it before judging it", "w": ["agreeing with everything forever", "rejecting ideas quickly", "letting one person talk"], "hint": "Add to it first.", "why": "Trying ideas before rejecting them keeps a session productive."},
  {"s": 3, "q": "When collaborators disagree, a good approach is to…", "a": "try both versions, then let the agreed decision-maker decide", "w": ["argue until someone leaves", "vote without listening", "drop both ideas"], "hint": "Hear it, then follow the agreed process.", "why": "Separate the idea from the person, test both, and use the decision process set at the start."},
  {"s": 3, "q": "Working in an unfamiliar musical tradition, a collaborator should…", "a": "learn its terms, roles and expectations, and credit sources", "w": ["ignore its conventions", "rename everything", "avoid asking questions"], "hint": "Respect how that tradition works.", "why": "Each tradition has its own expectations, and borrowed material deserves credit."},
  {"s": 4, "q": "A good rehearsal pattern is…", "a": "run, fix, run again", "w": ["run once and stop", "fix without ever running", "talk through every bar first"], "hint": "Hear it, improve it, check it.", "why": "Running a passage after fixing it confirms the fix worked."},
  {"s": 4, "q": "Before a recording session, confirm…", "a": "tempo, key, click, charts and song order", "w": ["only the lunch order", "the album cover", "nothing; decide in the room"], "hint": "Prepare so session time is spent recording.", "why": "Settling these beforehand saves expensive studio time."},
  {"s": 4, "q": "Stems exported for collaborators should…", "a": "all start from the same point", "w": ["start wherever each part begins", "be different lengths on purpose", "skip the silence at the start"], "hint": "So they line up when imported.", "why": "Stems that share a start point drop into another session in sync."},
  {"s": 4, "q": "Why do most remote projects pass parts along one at a time?", "a": "latency makes real-time playing hard", "w": ["it's required by law", "files can't be shared", "recording together is never allowed"], "hint": "Network delay.", "why": "Delays over the internet make it hard to play together live, so parts are recorded in turn over a shared click."},
  {"s": 5, "q": "A split sheet records…", "a": "each songwriter's share of the composition", "w": ["the tour schedule", "a mixing template", "the number of takes"], "hint": "Who owns how much of the song.", "why": "Sign it early, while everyone remembers who wrote what."},
  {"s": 5, "q": "Producers are often paid…", "a": "a fee, points (a share of royalties), or both", "w": ["nothing", "only in studio time", "only by the audience"], "hint": "Points are a percentage.", "why": "Producer deals combine upfront fees with a share of royalties."},
  {"s": 5, "q": "Session musicians are usually paid…", "a": "a fee", "w": ["points on every sale", "a share of the songwriting", "nothing"], "hint": "Hired for the session.", "why": "Session players are typically paid for their time and performance."},
  {"s": 5, "q": "Under US law, a work made for hire may belong to…", "a": "the commissioning party, if agreed in writing", "w": ["whoever performs it first", "the performing rights organization", "the audience"], "hint": "Read the contract.", "why": "With a written agreement, the party that commissioned the work may own it."},
  {"s": 5, "q": "Which are US performing rights organizations?", "a": "ASCAP, BMI, SESAC and GMR", "w": ["Spotify and Apple Music", "DistroKid and CD Baby", "Avid and Steinberg"], "hint": "They collect performance royalties for songwriters.", "why": "Songs and their shares are registered with a PRO."},
  {"s": 5, "q": "Using part of someone else's recording requires…", "a": "clearance", "w": ["nothing if it's short", "a new title", "a co-producer credit only"], "hint": "Permission first.", "why": "Samples and other borrowed material need permission from the rights owners."},
  {"s": 5, "q": "When is the easiest time to talk about credit and money?", "a": "early in the project", "w": ["after the release", "only if there's a dispute", "never"], "hint": "Before anything is at stake.", "why": "Discussing it before the work is valuable is far easier than afterwards."}
];
