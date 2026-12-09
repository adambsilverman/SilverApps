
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
  // ===== Music distribution (online, shops, sheet music), kinds of sheet music, arrangements and rights. US-focused; not legal advice. =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const F = {
    diy: [
      ["To get music onto Spotify, Apple Music and YouTube Music without a label, independent artists use…", "a digital distributor such as DistroKid, TuneCore or CD Baby", ["a performing rights organization", "the US Copyright Office", "a music library"], "Distributors deliver an artist's audio, artwork and metadata to the services and pass on what they pay."],
      ["YouTube's Content ID system…", "finds videos that use a registered recording and lets the owner take the ad money, track the video or block it", ["pays songwriters' performance royalties", "registers copyrights with the government", "removes every cover video automatically"], "Only fully owned music should be registered."],
      ["On Spotify, a track earns recording royalties only if it has…", "at least 1,000 streams in the past 12 months, from enough different listeners", ["a label", "a music video", "at least 1 million streams"], "So a release still needs promotion."],
      ["Spotify's editors accept a pitch for an unreleased song…", "at least 7 days before its release date", ["only after release", "only from major labels", "on the release day only"], "Pitch through Spotify for Artists."],
      ["Paying a service for “guaranteed” streams or followers…", "breaks the services' rules and can get tracks removed, royalties withheld and fees charged", ["is the usual way to promote music", "is required for playlists", "only affects the curator"], "Fake streams are detected and removed."],
      ["A record label's advance is…", "money up front that is paid back (recouped) out of the artist's royalties", ["a gift the artist keeps no matter what", "a loan the artist must always repay in cash", "a payment to the songwriter's PRO"], "Until it recoups, the artist gets no recording royalties."],
      ["A 360 deal gives the label…", "the masters plus a share of other income such as touring, merch and endorsements", ["only the right to sell CDs", "nothing but distribution fees", "the artist's songwriting only"], "It usually comes with more label support."],
      ["Which of these is usually NOT a record label's job?", "booking the artist's concerts and managing their career", ["paying for recordings and marketing", "distributing the music", "pitching to radio and streaming editors"], "Managers and booking agents are separate."],
    ],
    dist: [
      ["A digital distributor (aggregator) such as DistroKid, TuneCore or CD Baby…", "delivers an independent artist's releases to streaming and download services", ["owns the artist's songs", "prints sheet music", "collects performance royalties for songwriters"], "Labels have their own distribution deals."],
      ["An ISRC identifies…", "a specific sound recording", ["a composition", "a whole album", "a songwriter"], "ISWC identifies a musical work (composition); UPC or EAN identifies a release."],
      ["Streaming services pay royalties for…", "both the recording (to the label or artist) and the composition (to publishers and songwriters)", ["only the recording", "only the composition", "neither"], "The two copyrights are paid through different channels."],
      ["Sync licensing means…", "licensing music to be synchronized with images: film, TV, ads, games, online video", ["streaming audio only", "printing parts", "remixing a track"], "It needs permission for both the composition and the recording."],
      ["Large orchestral and operatic works are often…", "rented from the publisher, rather than sold", ["only sold as downloads", "always free", "never printed"], "Rental includes the score and parts for a set performance period."],
      ["Which physical format has had a major revival since the late 2000s?", "vinyl records", ["cassettes only", "8-track tapes", "MiniDiscs"], "Physical sales remain important for merchandise and fans."],
    ],
    arr: [
      ["Which of these is a cover that a US compulsory mechanical license allows?", "a new recording of a released song, with its melody and lyrics unchanged", ["new lyrics written to the song's melody", "a remix of the original recording", "a translation of the lyrics"], "Changing the lyrics or melody needs the publisher's permission."],
      ["An interpolation (replaying a melody instead of sampling the recording) needs permission from…", "the song's publisher only", ["the record label only", "both the label and the publisher", "nobody"], "The recording isn't copied, so the master owner isn't involved."],
      ["How long can a sample be before it needs clearance?", "there's no length that's automatically safe", ["up to 3 seconds", "up to 10 seconds", "any length, with credit"], "US courts have disagreed; clear every sample."],
      ["An arrangement of a song still under copyright…", "generally needs the copyright owner's permission to be printed, sold or distributed", ["never needs permission", "is automatically owned by the arranger alone", "is only legal if it's shorter"], "Publishers often license arrangements; arrangers may get a fee or a share."],
      ["In the US in 2026, music published in 1930 or earlier is…", "in the public domain", ["still protected", "owned by the government", "free only for schools"], "Each January another year's works enter the public domain. A new edition or arrangement of a public-domain work can have its own copyright."],
      ["In the US, a cover version of a released song can be recorded and distributed…", "without permission, by obtaining a compulsory mechanical license and paying the statutory rate", ["never", "only with the songwriter's personal approval", "only for free"], "This doesn't cover changing the song's basic character, or using it with video."],
      ["A transcription is…", "a written-out version of music heard on a recording (or adapted for another medium)", ["a remix", "a lyric translation only", "a sound recording"], "Publishing a transcription of a copyrighted song also needs permission."],
      ["Arranging for a different ensemble means…", "adapting the music's parts, voicing and range for new instruments or voices", ["copying the parts unchanged", "changing only the title", "transposing the whole score by a semitone only"], "A good arrangement makes the music idiomatic for its new performers."],
    ],
    rights: [
      ["A YouTube copyright strike…", "removes the video; three active strikes close the channel", ["only sends the ad money to the owner", "is the same as a Content ID claim", "never expires"], "A strike expires after 90 days."],
      ["Before suing for infringement of a US work, the owner must…", "register the copyright with the US Copyright Office", ["join a PRO", "release the song on vinyl", "wait 70 years"], "Registering early also makes statutory damages available."],
      ["Which of these can make using someone's song without a license legal?", "fair use, such as a short excerpt in a critical review", ["giving the artist credit", "writing “no copyright infringement intended”", "not making money from it"], "Fair use is decided case by case; credit, disclaimers and not earning money don't count."],
      ["Every recorded song involves two copyrights:", "the musical work (composition) and the sound recording (master)", ["the lyrics and the title", "the album and the cover", "the melody and the tempo"], "Songwriters and publishers own the composition; artists and labels usually own the recording."],
      ["Performance royalties for compositions are collected in the US by…", "performing rights organizations: ASCAP, BMI, SESAC and GMR", ["record labels", "streaming distributors only", "the Copyright Office"], "They license radio, venues, TV and streaming services."],
      ["Mechanical royalties are paid for…", "reproducing a composition (copies, downloads, on-demand streams)", ["live performances", "printing posters", "radio airplay of the recording"], "In the US, The MLC administers mechanicals for streaming and downloads."],
      ["SoundExchange collects royalties for…", "digital performance of sound recordings on non-interactive services (e.g. internet radio, satellite radio)", ["songwriters' sheet music sales", "live concerts", "film sync fees"], "It pays featured artists, non-featured performers and rights owners."],
      ["Using an existing recording in a film requires…", "a sync license for the composition and a master-use license for the recording", ["only a performance license", "no license if it's under 30 seconds", "only the artist's verbal OK"], "Music supervisors negotiate both."],
      ["In the US, copyright in a work created today usually lasts…", "the author's life plus 70 years", ["20 years", "50 years after publication", "forever"], "Works made for hire last 95 years from publication or 120 from creation, whichever ends first."],
      ["Copyright in music exists…", "automatically once the work is fixed (written down or recorded)", ["only after registration", "only after release", "only for published sheet music"], "Registering with the Copyright Office is still needed to sue for infringement in the US."],
    ],
  };
  const LIC = [["A TV show wants to use an existing hit recording in a scene.", "sync license (composition) + master-use license (recording)"], ["A band in the US wants to release its own recording of a song another artist released.", "mechanical license (compulsory license for a cover)"], ["A café plays music for customers.", "public performance license (from PROs)"], ["A choir director wants to print and sell an arrangement of a copyrighted song.", "permission (print/arrangement license) from the publisher"], ["A producer wants to use a sample of an old recording in a new track.", "clearance from both the recording owner and the song's publisher"]];
  const GEN = {
    rights: H => { const [d, t] = H.rnd(LIC); return H.mc(`${d} What is needed? (US, in general; not legal advice)`, t, LIC.map(x => x[1]), `Generally: ${t}.`); },
  };
  // ===== Lesson (redesigned 2026-12): cards, icons and small diagrams instead of long lists. Toys: release checklist, recoupment calculator, scenario choosers. =====
  const ICON = {
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    wave: '<path d="M2 12h3l2-6 3 12 3-9 2 6 2-3h5"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
    down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M8 5v4M16 5v4M8 15v4M16 15v4"/>',
    sheet: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 14h7M9 17h5"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.9-1.4-1.4-2.5-1.4-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1.1 0-2.1-.5-2.6-1.4M12 6.3v1.5M12 16.2v1.5"/>',
    mega: '<path d="M3 10v4h3l9 5V5L6 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    building: '<path d="M4 21V8l8-5 8 5v13z"/><path d="M9 21v-6h6v6M8 11h2M14 11h2"/>',
    key: '<circle cx="7.5" cy="12" r="4"/><path d="M11.5 12H21M18 12v3M21 12v2.5"/>',
    scissors: '<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5L20 18M8.5 15.5L20 6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    alert: '<path d="M12 3.5l9.5 17h-19z"/><path d="M12 10v5M12 17.8v.4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3.5-6 6.5-6s6 2 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3.3 2.7 3.5 6"/>',
    gavel: '<path d="M13.5 3.5l7 7M10.5 6.5l7 7M12 5l-3.5 3.5M19 12l-3.5 3.5M10 12l-7 7"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    radio: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8l9-5"/><circle cx="15" cy="14" r="3"/><path d="M6 12h3M6 15h3"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    loop: '<path d="M4 12a6 6 0 0 1 10.2-4.3L17 10.5M20 12a6 6 0 0 1-10.2 4.3L7 13.5"/><path d="M17 5.5v5h-5M7 18.5v-5h5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16"/><path d="M10 20v-6h4v6"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  };
  const ic = n => `<svg class="dr-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON[n]}</svg>`;
  const badge = (n, t = "") => `<span class="dr-ib ${t}">${ic(n)}</span>`;
  // card: [icon, title, body, tint?, tag?]
  const cards = (list, cls = "") => `<div class="dr-cards ${cls}${list.length % 2 ? "" : " c2"}">${list.map(([i, t, b, tint, tag]) => `<div class="dr-card">${badge(i, tint)}<h4>${t}</h4>${tag ? `<span class="dr-tag ${tint || ""}">${tag}</span>` : ""}<p>${b}</p></div>`).join("")}</div>`;
  const callout = (kind, icon, title, body) => `<div class="dr-call ${kind}">${ic(icon)}<div><b>${title}</b> ${body}</div></div>`;
  const road = (items, start = 1) => `<ol class="dr-road" start="${start}">${items.map(([t, b]) => `<li><b>${t}</b>${b ? `<span>${b}</span>` : ""}</li>`).join("")}</ol>`;
  // a little picture of each kind of sheet music (64 x 44)
  const staff = (y, x1 = 4, x2 = 60) => [0, 1, 2, 3, 4].map(i => `<line x1="${x1}" x2="${x2}" y1="${y + i * 2.4}" y2="${y + i * 2.4}"/>`).join("");
  const dots = (y, xs) => xs.map((x, i) => `<ellipse class="f" cx="${x}" cy="${y + [7, 4.8, 6, 3.6, 8.4, 6][i % 6]}" rx="1.9" ry="1.4"/>`).join("");
  const THUMB = {
    full: staff(3) + staff(13) + staff(23) + staff(33) + `<line x1="4" x2="4" y1="3" y2="42.6"/>` + dots(3, [14, 30, 46]) + dots(23, [18, 40]),
    short: staff(8) + staff(24) + dots(8, [12, 22, 32, 42, 52]) + dots(24, [16, 36, 52]),
    vocal: staff(4) + `<text x="10" y="21">la la</text>` + staff(24) + staff(34) + `<path d="M2 24c-2 3 0 6 0 9s-2 6 0 9"/>` + dots(4, [12, 26, 40]) + dots(24, [14, 30, 46]),
    pvg: `<rect x="5" y="2" width="9" height="9" rx="1"/><line x1="8" x2="8" y1="2" y2="11"/><line x1="11" x2="11" y1="2" y2="11"/><text x="17" y="10">G</text>` + staff(14) + staff(26) + staff(35) + dots(14, [22, 38, 52]),
    lead: `<text x="6" y="11">C</text><text x="32" y="11">Am</text>` + staff(15) + dots(15, [10, 18, 26, 36, 46, 54]) + `<text x="6" y="38" class="sm">I've got a...</text>`,
    chart: `<text x="2" y="18">| C / / / | G / / / |</text><text x="2" y="34">| Am / / | F / / / |</text>`,
    tab: [0, 1, 2, 3, 4, 5].map(i => `<line x1="4" x2="60" y1="${8 + i * 5}" y2="${8 + i * 5}"/>`).join("") + `<text x="12" y="15">3</text><text x="24" y="20">2</text><text x="36" y="25">0</text><text x="48" y="20">1</text>`,
    part: staff(16) + `<rect class="f" x="26" y="19.6" width="12" height="2.4"/><text x="29" y="13">4</text>` + dots(16, [48, 55]),
    octavo: `<rect x="12" y="2" width="40" height="41" rx="2"/><text x="17" y="16" class="sm">ANTHEM</text>` + staff(22, 16, 48) + staff(32, 16, 48),
  };
  const thumb = k => `<svg class="dr-thumb" viewBox="0 0 64 44" aria-hidden="true" focusable="false">${THUMB[k]}</svg>`;


  // US recorded-music revenue by format, 2025 (RIAA 2025 Year-End Revenue Report, wholesale, published March 2026). Single series, one color, direct labels.
  const FORMATS25 = [["play", "Streaming", 9470, "paid subscriptions, ad-supported and other streaming"], ["disc", "Physical", 1381, "vinyl $1.04 billion, CDs $312 million"], ["film", "Sync", 407.1, "licensing for film, TV, ads and games"], ["down", "Downloads", 221.8, "single tracks and albums"]];
  const formatChart = () => { const tot = 11535.3, max = FORMATS25[0][2], fmt = m => m >= 1000 ? "$" + (m / 1000).toFixed(2) + " billion" : "$" + Math.round(m) + " million";
    return `<figure class="dr-fig dr-bars"><h3 class="dr-h">Where the money came from in 2025</h3><p class="small">Share of US recorded-music revenue, by format (total: $11.5 billion)</p>
      <div class="dr-bars-rows">${FORMATS25.map(([i, t, m, note]) => { const pct = 100 * m / tot; return `<div class="dr-brow" title="${t}: ${fmt(m)} (${pct.toFixed(1)}%), ${note}" tabindex="0"><span class="dr-blab">${ic(i)} ${t}</span><span class="dr-btrack"><i style="width:${(100 * m / max).toFixed(1)}%"></i></span><span class="dr-bval"><b>${pct < 10 ? pct.toFixed(1) : Math.round(pct)}%</b> ${fmt(m)}</span></div>`; }).join("")}</div>
      <figcaption>Source: RIAA 2025 Year-End Recorded Music Revenue Report (wholesale revenue). Sheet music isn't included: it earns publishing income, which the RIAA doesn't count.</figcaption></figure>`; };
  // ---- step graphics ----
  const twoCopyrights = () => `<figure class="dr-fig" aria-label="One recorded song carries two copyrights: the song (composition) and the recording (master).">
      <div class="dr-song">${ic("music")} One recorded song</div>
      <svg class="dr-split" viewBox="0 0 600 46" preserveAspectRatio="none" aria-hidden="true"><path d="M300 0v14M300 14C300 30 150 22 150 46M300 14C300 30 450 22 450 46"/></svg>
      <div class="dr-two">
        <div class="dr-side a">${badge("pen")}<h4>The song</h4><p class="dr-sub">the musical work, or composition</p>
          <dl><dt>What it is</dt><dd>melody, harmony and lyrics as written</dd><dt>Owned by</dt><dd>songwriters and their publishers</dd><dt>ID code</dt><dd>ISWC</dd></dl></div>
        <div class="dr-side b">${badge("wave", "t-navy")}<h4>The recording</h4><p class="dr-sub">the sound recording, or master</p>
          <dl><dt>What it is</dt><dd>one particular recorded performance</dd><dt>Owned by</dt><dd>the artist or record label</dd><dt>ID code</dt><dd>ISRC</dd></dl></div>
      </div><figcaption>A cover band uses only the song. A sample uses both.</figcaption></figure>`;
  const moneyMap = () => `<figure class="dr-fig" aria-label="Where the money from a stream goes">
      <div class="dr-song">${ic("play")} Someone plays a track</div>
      <svg class="dr-split" viewBox="0 0 600 46" preserveAspectRatio="none" aria-hidden="true"><path d="M300 0v14M300 14C300 30 150 22 150 46M300 14C300 30 450 22 450 46"/></svg>
      <div class="dr-two">
        <div class="dr-side b"><h4>${ic("wave")} Recording money</h4>
          <div class="dr-pipe"><span>streaming service</span><i>↓</i><span>label or distributor</span><i>↓</i><span>artist</span></div>
          <p class="small">Internet and satellite radio pay recording owners and performers through <b>SoundExchange</b>.</p></div>
        <div class="dr-side a"><h4>${ic("pen")} Song money</h4>
          <div class="dr-pipes"><div class="dr-pipe"><span>performance royalty</span><i>↓</i><span>PRO: ASCAP, BMI, SESAC, GMR</span><i>↓</i><span>writer &amp; publisher</span></div>
          <div class="dr-pipe"><span>mechanical royalty</span><i>↓</i><span>The MLC</span><i>↓</i><span>publisher &amp; writer</span></div></div></div>
      </div></figure>`;
  const dealScale = () => `<figure class="dr-fig dr-scale" aria-label="Kinds of deals, from most artist control to most label control">
      <div class="dr-scale-ends"><span>${ic("users")} The artist keeps more control (and more of the risk)</span><span>The label gets more rights (and gives more support) ${ic("building")}</span></div>
      <div class="dr-scale-bar" aria-hidden="true"></div>
      <ol class="dr-scale-pts">
        <li><b>DIY</b><span>The artist keeps everything, and pays for everything.</span></li>
        <li><b>Distribution or label services</b><span>The artist keeps the masters; the company takes a percentage for services.</span></li>
        <li><b>Independent label</b><span>Often a 50/50 split of profits after costs.</span></li>
        <li><b>Traditional deal</b><span>Label owns the masters; artist royalty often around 15–25%, after recoupment.</span></li>
        <li><b>360 deal</b><span>The masters plus a share of touring, merch and more.</span></li></ol></figure>`;
  const pdLine = () => `<figure class="dr-fig" aria-label="The public-domain line in the US in 2026">
      <svg class="dr-pd" viewBox="0 0 640 112" role="img" aria-label="Timeline from 1900 to 2027. Compositions published in 1930 or earlier and recordings published in 1925 or earlier are in the US public domain in 2026.">
        <rect class="pdA" x="20" y="22" width="${(1930.99 - 1900) * 4.8}" height="22" rx="4"/><text x="${20 + 31 * 4.8 + 8}" y="38" class="lab">songs published 1930 or earlier</text>
        <rect class="pdB" x="20" y="52" width="${(1925.99 - 1900) * 4.8}" height="22" rx="4"/><text x="${20 + 26 * 4.8 + 8}" y="68" class="lab">recordings published 1925 or earlier</text>
        <line x1="20" x2="620" y1="88" y2="88" class="ax"/>
        ${[1900, 1925, 1950, 1975, 2000, 2026].map(y => `<line x1="${20 + (y - 1900) * 4.8}" x2="${20 + (y - 1900) * 4.8}" y1="84" y2="92" class="ax"/><text x="${20 + (y - 1900) * 4.8}" y="106" text-anchor="middle" class="yr">${y}</text>`).join("")}
        <text x="20" y="14" class="lab note">In the public domain (free to use) in 2026:</text>
      </svg><figcaption>US public domain in 2026. On January 1, 2027, songs from 1931 and recordings from 1926 join. A new arrangement or recording of an old song can have its own copyright.</figcaption></figure>`;
  const ladder = () => `<figure class="dr-fig" aria-label="From least to most serious responses to unlicensed use"><ol class="dr-ladder">
      <li style="--h:1">${ic("play")}<b>Content ID</b><span>YouTube matches it automatically: take the ad money, track it or block it</span></li>
      <li style="--h:2">${ic("x")}<b>Takedown notice</b><span>the platform removes the copy (a DMCA notice)</span></li>
      <li style="--h:3">${ic("mail")}<b>A letter</b><span>stop, or pay for a license</span></li>
      <li style="--h:4">${ic("shield")}<b>Copyright Claims Board</b><span>US small claims, up to $30,000; the other side can opt out</span></li>
      <li style="--h:5">${ic("gavel")}<b>Lawsuit</b><span>register first; statutory damages $750–$30,000 per work, up to $150,000 if willful</span></li>
    </ol><figcaption>Least serious → most serious. Most cases end at the first steps.</figcaption></figure>`;
  const keys = n => n ? Array.from({ length: n }, () => ic("key")).join("") : ic("check");

  const DIY = [
    ["Finish the master.", "A mixed and mastered WAV file (16- or 24-bit, 44.1 kHz or higher) for each track."],
    ["Make the cover art.", "A square image, at least 3000 × 3000 pixels, with no store logos, web addresses or prices on it."],
    ["Check that everything is owned or licensed.", "Co-writers have agreed on their splits (write them on a split sheet), every sample is cleared and every cover is licensed."],
    ["Choose a distributor.", "See the four kinds above."],
    ["Enter the metadata carefully.", "The same artist name every time, the songwriters' legal names, producers and featured artists, the explicit-content flag, language and lyrics. The distributor assigns the ISRCs and a UPC."],
    ["Pick a release date three to four weeks away.", "The services need time to process the release, and the artist needs time to pitch and promote it."],
    ["Claim the artist profiles.", "Spotify for Artists, Apple Music for Artists, Amazon Music for Artists and a YouTube Official Artist Channel."],
    ["Pitch to editorial playlists.", "Spotify for Artists accepts a pitch for one unreleased song, at least 7 days before its release date."],
    ["Register the songs so the songwriter money arrives.", "Join a PRO as a writer, register the songs with The MLC (directly or through a publishing administrator) and register with SoundExchange as an artist."],
    ["Release, promote and check the statistics.", "Royalties arrive in the distributor account, usually a couple of months after the streams."],
  ];
  const diyHTML = () => `<div class="toy dr-check"><h3>Try it: a release checklist</h3>
      <div class="dr-bar" aria-hidden="true"><i style="width:0"></i></div><p class="small dr-count" aria-live="polite">0 of ${DIY.length} done</p>
      <ol class="dr-list">${DIY.map((d, i) => `<li><label><input type="checkbox" data-ck="${i}"><span><b>${d[0]}</b> ${d[1]}</span></label></li>`).join("")}</ol></div>`;
  function diyWire(root) { const el = root.querySelector(".dr-check"); if (!el) return;
    const upd = () => { const n = el.querySelectorAll("input:checked").length; el.querySelector(".dr-bar i").style.width = (100 * n / DIY.length) + "%";
      el.querySelector(".dr-count").textContent = n === DIY.length ? `All ${n} done: the release is ready to go.` : `${n} of ${DIY.length} done`; };
    el.addEventListener("change", upd); upd(); }
  const money = x => "$" + Math.round(x).toLocaleString("en-US"), money4 = x => "$" + x.toFixed(5).replace(/0+$/, "");
  const recHTML = () => `<div class="toy dr-rec"><h3>Try it: how long until an advance recoups?</h3>
      <div class="toy-row"><label>Advance ($) <input type="number" data-r="adv" value="50000" min="0" step="5000" style="width:7em"></label>
        <label>Artist royalty (%) <input type="number" data-r="roy" value="20" min="1" max="100" step="1"></label></div>
      <div class="toy-row"><label>Paid to the label per stream <select data-r="pay"><option value="0.003">$0.003</option><option value="0.004" selected>$0.004</option><option value="0.005">$0.005</option></select></label>
        <label>Streams per month <input type="number" data-r="mon" value="500000" min="0" step="50000" style="width:7em"></label></div>
      <div class="dr-recbar" aria-hidden="true"><i class="lab"></i><i class="art"></i></div><p class="small dr-leg" aria-hidden="true"><span class="k lab"></span> label's share <span class="k art"></span> artist's share</p>
      <p class="dr-out" aria-live="polite"></p>
      <p class="small">A rough illustration: real per-stream payouts vary by service, country and subscription type, and contracts add other recoupable costs (recording, videos, some marketing).</p></div>`;
  function recWire(root) { const el = root.querySelector(".dr-rec"); if (!el) return;
    const v = k => Math.max(0, parseFloat(el.querySelector(`[data-r="${k}"]`).value) || 0);
    const upd = () => { const roy = Math.min(100, v("roy")), per = v("pay") * roy / 100, need = per ? v("adv") / per : 0, mon = v("mon"), months = mon ? need / mon : Infinity;
      el.querySelector(".dr-recbar .lab").style.width = (100 - roy) + "%"; el.querySelector(".dr-recbar .art").style.width = roy + "%";
      el.querySelector(".dr-out").innerHTML = per ? `Of each stream's payout, the label keeps ${100 - roy}% and the artist's share is about <b>${money4(per)}</b>. It takes about <b>${Math.round(need).toLocaleString("en-US")} streams</b> to earn back ${money(v("adv"))}. ${mon ? `At ${mon.toLocaleString("en-US")} streams a month, that's about <b>${months < 24 ? Math.ceil(months) + " months" : (months / 12).toFixed(1) + " years"}</b> before the artist sees any royalties.` : ""}` : "Enter a royalty above 0%."; };
    el.addEventListener("input", upd); el.addEventListener("change", upd); upd(); }
  const PICKS = {
    cover: { title: "Try it: what does this cover need?", opts: [
      ["A cover released on Spotify and Apple Music", "In the US, streaming services pay the songwriters' mechanical royalties through The MLC's blanket license. The track is still marked as a cover, with the original songwriters credited, and the distributor may require (or sell) a license before releasing it."],
      ["Selling downloads or pressing vinyl", "A <b>compulsory mechanical license</b>, paying the statutory rate (13.1¢ per song per copy in 2026, 13.6¢ in 2027, for songs up to 5 minutes) for every copy made or sold. It's available through a distributor, Easy Song Licensing or the Harry Fox Agency."],
      ["A video of someone singing it on YouTube", "Strictly, a <b>sync license</b> from the publisher, because the song is paired with pictures and there's no compulsory sync license. In practice YouTube has agreements with most large publishers, so the video usually stays up and its ad money goes to the publisher through a Content ID claim. A publisher can still block it."],
      ["Playing it at a gig", "Usually nothing extra: the venue's licenses from the PROs (ASCAP, BMI, SESAC, GMR) cover public performances."],
      ["Rewriting the lyrics as a parody", "Permission from the publisher. The compulsory license doesn't cover changing the lyrics, translating them or changing the melody, and the publisher can say no. (A parody can sometimes be fair use, but that's decided case by case.)"],
      ["Selling sheet music of an arrangement", "A <b>print license</b> from the publisher. Arrangements for print are never automatic."],
      ["“Danny Boy” (published 1913)", "No license: it's in the public domain. A modern arrangement or recording of it can still be copyrighted, so use an old edition or make a new arrangement."],
    ] },
    sample: { title: "Try it: what permission does this need?", opts: [
      ["Two seconds of a drum break from a 1970s funk record", "A <b>master-use license</b> from the recording's owner (usually the label) and permission from the song's publisher. There is no number of seconds that is automatically safe."],
      ["Replaying a famous riff on a keyboard", "That's an <b>interpolation</b>: the recording wasn't copied, so only the song's publisher has to give permission."],
      ["A loop from a royalty-free sample pack", "Already licensed for use in new music by the pack's terms. Those terms usually forbid reselling the loop by itself, and a track built mostly on it shouldn't be registered with Content ID, because other people use the same loop."],
      ["A 1920 recording of a 1910 song", "Both are in the US public domain in 2026: sound recordings published in 1925 or earlier and compositions published in 1930 or earlier. Other countries' rules differ."],
      ["A line of dialogue from a recent movie", "Permission from the film's owner: dialogue and soundtracks are copyrighted too."],
      ["A new recording of a Bach chorale", "Bach's music is in the public domain, but the new recording belongs to whoever made it, so using it needs a master-use license from them (or a new recording)."],
    ] },
    misuse: { title: "Try it: what happens next?", opts: [
      ["A stranger uploads an artist's song to their YouTube channel", "If the artist's distributor registered the recording with <b>Content ID</b>, YouTube matches it automatically: the artist can earn the video's ad money, just track it, or block it. Without Content ID the artist can send a <b>copyright removal request</b> (a DMCA takedown), which removes the video and gives the uploader a strike."],
      ["A creator's video gets a Content ID claim for a song it used", "Usually the video stays up, but its ad money goes to the claimant, or it's muted or blocked in some countries. A claim is not a strike. A creator who has a license (or owns the music) can dispute it and explain."],
      ["A channel gets a copyright strike", "The video is removed. Three active strikes and YouTube terminates the channel; a strike expires after 90 days. The channel owner can ask the claimant to retract it, or file a counter-notification if it's clearly a mistake: that's a legal statement, and the claimant can then sue."],
      ["A company uses an artist's song in an online ad without asking", "The artist collects evidence (links, screenshots, dates), then sends a takedown notice or a letter asking them to stop and pay for a license. If the song is registered with the US Copyright Office, the artist can sue for statutory damages; the Copyright Claims Board handles small claims up to $30,000 more cheaply."],
      ["A new song has the same four chords as a hit", "Not infringement by itself. Chord progressions, common rhythms, a genre or a ‘feel’ and short common phrases aren't protected on their own. Lawsuits are about copying distinctive melody, lyrics or recorded sound."],
      ["A distributor finds an uncleared sample on an album", "The release can be taken down, the royalties held back and, for repeat problems, the artist's account closed. The sample's owners can also sue the artist directly."],
    ] },
  };
  const pickHTML = id => { const p = PICKS[id]; return `<div class="toy dr-pick" data-pick="${id}"><h3>${p.title}</h3>
      <div class="toy-row" role="group" aria-label="${p.title.replace(/^Try it: /, "")}">${p.opts.map((o, i) => `<button class="play" type="button" data-pi="${i}" aria-pressed="false">${o[0]}</button>`).join("")}</div>
      <div class="dr-say" aria-live="polite"><p class="small">Choose a situation above. (US, in general terms; not legal advice.)</p></div></div>`; };
  function pickWire(root) { root.querySelectorAll(".dr-pick").forEach(el => { const p = PICKS[el.dataset.pick];
    el.addEventListener("click", e => { const b = e.target.closest("[data-pi]"); if (!b) return;
      el.querySelectorAll("[data-pi]").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      const o = p.opts[+b.dataset.pi]; el.querySelector(".dr-say").innerHTML = `<p><b>${o[0]}:</b> ${o[1]}</p>`; }); }); }

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { intro: { kick: "Why rights matter", html: "<p>Every time a song is streamed, sold, covered, sampled or played in a café, someone is owed money, and someone had to give permission. Knowing how that works protects musicians' work, and keeps them out of trouble when they use other people's music.</p><p>This lesson follows a song from its creation to its listeners: who owns it, how it reaches the services, who gets paid, how independent artists release and promote music, what record labels offer, and the rules for covers, samples and misuse. It describes the US system in general terms; it isn't legal advice, and other countries differ.</p>" }, steps: [
    { title: "Two copyrights", kick: "The song and the recording", render: () => `<p class="dr-lead">Here's the idea everything else in this lesson builds on: every recorded song is really <b>two</b> things, each with its own copyright, its own owners and its own money.</p>
      ${twoCopyrights()}
      ${cards([["check", "It's automatic", "Copyright exists as soon as music is written down or recorded. Registration isn't required, though registering with the US Copyright Office adds legal benefits.", "t-green"], ["cal", "It lasts a long time", "For works created today, usually the author's life plus 70 years. After that, the work enters the public domain.", "t-navy"]])}` },
    { title: "How music reaches listeners", kick: "Five roads to an audience", render: () => `<p class="dr-lead">Music reaches people in more ways than streaming. Most artists use several of these at once.</p>
      ${cards([["play", "Streaming", "Spotify, Apple Music, YouTube Music, Amazon Music… Independent artists get there through a digital distributor; labels have their own distribution.", ""], ["down", "Downloads", "Single tracks and albums bought from iTunes, Bandcamp or Amazon.", "t-navy"], ["disc", "Physical", "CDs and vinyl, sold online, in shops and at concerts. Vinyl has made a strong comeback.", "t-brass"], ["film", "Sync", "Music licensed for film, TV, ads, games and online video, often through music supervisors and music libraries.", "t-purple"], ["sheet", "Sheet music", "Printed and digital editions, self-published scores, and rentals of large orchestral works.", "t-green"]])}
      ${formatChart()}
      ${callout("dr-warn", "tag", "Money follows the metadata.", "Every release carries data: the writers, performers, publishers and ID codes. If it's wrong or missing, the royalties go to the wrong people, or nowhere.")}` },
    { title: "Royalties", kick: "Follow the money", render: () => `<p class="dr-lead">Because there are two copyrights, a single play of a song sends money down two separate pipes.</p>
      ${moneyMap()}
      ${cards([["film", "Sync fees", "Paid when music is put with pictures: negotiated deal by deal, for both the song and the recording.", "t-purple"], ["sheet", "Print royalties", "Paid on sheet music sales, through the publisher.", "t-green"], ["mic", "Live performance", "Venues pay the PROs for blanket licenses; the PROs pay the songwriters.", "t-brass"]])}` },
    { title: "DIY global distribution", kick: "Independent artists, worldwide reach", render: () => `<p class="dr-lead">Artists no longer need a record label to reach listeners around the world. A <b>digital distributor</b> delivers an artist's audio, artwork and metadata to 150 or more services, from Spotify and Apple Music to TikTok and Instagram, then collects what they pay and passes it on to the artist.</p>
      <h3 class="dr-h">Four ways distributors charge <span class="small">(prices as of late 2026)</span></h3>
      ${cards([["cal", "Yearly subscription", "Unlimited releases, and the artist keeps the store income. Releases can come down if the artist stops paying, and extras such as Content ID can cost more.", "", "DistroKid, TuneCore"], ["tag", "Pay per release", "A one-time fee plus a commission that lasts as long as the release is up. Suits artists who release rarely.", "t-navy", "CD Baby: about $10 a single, keeps 9%"], ["coin", "Free, with a bigger cut", "Nothing up front, a larger commission, fewer extras.", "t-green", "RouteNote's free tier: keeps 15%"], ["store", "Sell direct to fans", "Downloads, vinyl, merch and fan support. The store keeps a share of each sale.", "t-brass", "Bandcamp; SoundCloud uploads"]])}
      <div class="dr-two dr-yt"><div class="dr-side b">${badge("video", "t-navy")}<h4>YouTube, two ways</h4><p>The distributor sends the audio to YouTube Music, where each track gets an automatic “Art Track.” Artists can also upload their own music, lyric and visualizer videos. With an Official Artist Channel, both appear in one place.</p></div>
        <div class="dr-side a">${badge("shield")}<h4>Content ID</h4><p>A distributor can register an artist's recordings so YouTube finds other people's videos that use them and sends the artist their ad money. Only music the artist fully owns should be registered: not leased beats or sample-pack loops.</p></div></div>
      ${callout("dr-key", "chart", "The 1,000-stream rule.", "Spotify pays recording royalties only on tracks with at least 1,000 streams in the past 12 months (from enough different listeners). A release still needs promotion.")}
      ${diyHTML()}`, after: root => diyWire(root) },
    { title: "Promoting music", kick: "Social media and beyond", render: () => `<p class="dr-lead">Tens of thousands of new tracks reach the streaming services every day. Releasing a song doesn't mean anyone will hear it; for independent artists, getting heard is mostly their own job.</p>
      ${cards([["phone", "Short videos", "TikTok, Reels and Shorts. The first two seconds have to hook viewers: the making-of, the story behind the song, a live take. Posting regularly beats any single post.", ""], ["music", "Sound libraries", "Distributors can deliver songs to TikTok and Instagram so fans can use them in their own videos.", "t-purple"], ["link", "One link", "A smart link or pre-save page in an artist's bio sends fans to whichever service they use.", "t-navy"], ["radio", "Playlists and press", "Artists pitch Spotify's editors, independent curators, blogs, college radio and local press.", "t-brass"], ["mail", "A direct line to fans", "An email list, a Discord, Bandcamp followers. Algorithms change; an artist's own list of fans doesn't.", "t-green"], ["users", "Out in the world", "Live shows, open mics and collaborations: a feature with another artist reaches both audiences.", ""]])}
      ${callout("dr-bad", "alert", "Paid “guaranteed” streams, followers and playlist spots are a trap.", "Fake streams break every service's rules, and tracks can be removed, royalties withheld and fees charged.")}
      ${callout("dr-warn", "music", "Using other people's music in social posts?", "The platforms' music libraries are licensed for personal posts. Business accounts get a smaller commercial library, and paid ads need their own licenses.")}
      <h3 class="dr-h">A plan for one single</h3>
      <ol class="dr-tl">${[["4–6 weeks before", "Finish the master and art; upload to the distributor; plan the videos"], ["3 weeks before", "Pre-save link and teasers"], ["1–2 weeks before", "Pitch editors (7+ days ahead), curators and blogs"], ["Release day", "Post everywhere, go live, thank people who share"], ["The next month", "New clips, acoustic or live versions; check the statistics"], ["After that", "Start the next one: many artists release a single every month or two"]].map(([w, t]) => `<li><b>${w}</b><span>${t}</span></li>`).join("")}</ol>` },
    { title: "What record labels do (and don't do)", kick: "Signing a deal", render: () => `<p class="dr-lead">A record label invests money and know-how in an artist's recordings. In return it gets rights (usually ownership of the masters) and a large share of the income.</p>
      <div class="dr-two"><div class="dr-side dr-yes"><h4>${ic("check")} Labels usually…</h4><ul>
        <li>pay an <b>advance</b>: money up front</li><li>pay for recording, videos and marketing</li><li>distribute worldwide and pitch to editors, radio and press</li><li>help choose songs, producers and collaborators (A&amp;R)</li><li>bring staff for publicity, sync and other countries</li><li>own or control the masters, often for many years</li></ul></div>
        <div class="dr-side dr-no"><h4>${ic("x")} Labels usually don't…</h4><ul>
        <li>give money away: the advance is paid back (<b>recouped</b>) from the artist's royalties</li><li>own the artist's songwriting, unless the deal includes publishing</li><li>guarantee a hit, or keep pushing a release that isn't catching on</li><li>manage the artist's career: managers, agents and lawyers are separate</li><li>run the artist's social media</li><li>let artists leave easily: contracts run for several albums or years</li></ul></div></div>
      <h3 class="dr-h">Kinds of deals</h3>${dealScale()}
      ${callout("dr-key", "coin", "Recoupment.", "Until the advance and other recoupable costs are earned back from the artist's share, the artist receives no recording royalties. If a record never recoups, the artist usually doesn't have to repay it; the label takes the loss.")}
      ${callout("dr-warn", "gavel", "Before signing,", "artists should have a music lawyer read the contract, and check who owns the masters and whether they ever return to the artist. Taylor Swift re-recorded several of her early albums as “Taylor's Versions” after her first label's masters were sold, and in 2025 bought the originals back.")}
      ${recHTML()}`, after: root => recWire(root) },
    { title: "Arrangements, covers and the public domain", kick: "Using existing music", render: () => `<p class="dr-lead">Building on someone else's music is often possible. What's allowed depends on how the music is used.</p>
      ${cards([["sheet", "Arrangements", "Printing, selling or distributing an arrangement of a copyrighted song generally needs the publisher's permission. Publishers license arrangements all the time.", "t-green", "Ask the publisher"], ["mic", "Cover recordings", "In the US, anyone can release one without asking, through a compulsory mechanical license, as long as the song's basic character isn't changed. More in “Licensing a cover.”", "", "License, no permission"], ["scissors", "Samples", "Need clearance from both the recording owner and the publisher. More in “Using samples.”", "t-purple", "Two permissions"], ["users", "Performing live", "Usually covered by the venue's PRO licenses.", "t-brass", "Usually covered"]])}
      ${pdLine()}` },
    { title: "Licensing a cover", kick: "Recording someone else's song", render: () => `<p class="dr-lead">A <b>cover</b> is a new recording of a song that someone else wrote and has already released. In the US, a cover doesn't need the songwriter's permission, as long as the songwriters get paid through a <b>mechanical license</b> and the song's basic melody and character stay the same. (Using the original recording would be a sample.)</p>
      <div class="dr-cards">${[["play", "Streaming", "The services pay the songwriters through The MLC's blanket license. The track is marked as a cover, with the writers credited. Some distributors also require or sell a license (DistroKid: $12 a year per cover).", "ok", "Mostly handled"], ["disc", "Downloads, CDs, vinyl", "A compulsory mechanical license at the statutory rate: 13.1¢ per copy for songs up to 5 minutes in 2026 (13.6¢ in 2027). Through a distributor, Easy Song Licensing or the Harry Fox Agency.", "lic", "Buy a license"], ["video", "Videos", "Strictly a sync license from the publisher. In practice, platform deals usually let cover videos stay up, with the ad money going to the publisher.", "lic", "Sync license"], ["mic", "Live gigs", "The venue's PRO licenses cover it.", "ok", "Covered"], ["pen", "New lyrics, translation, parody, mashup", "Not covered by the compulsory license: ask the publisher, who can say no.", "ask", "Ask permission"], ["sheet", "Printed arrangement", "A print license from the publisher.", "ask", "Ask permission"], ["book", "Public-domain song", "Free to use, once it's confirmed to be in the public domain.", "ok", "Free"]].map(([i, t, b, st, tag]) => `<div class="dr-card">${badge(i, st === "ok" ? "t-green" : st === "lic" ? "t-brass" : "")}<h4>${t}</h4><span class="dr-tag ${st}">${tag}</span><p>${b}</p></div>`).join("")}</div>
      ${callout("dr-key", "tag", "Crediting the original songwriters accurately", "in the metadata makes sure the royalties reach them. Outside the US the systems differ (in the UK, for example, mechanical licenses come from MCPS).")}
      ${pickHTML("cover")}`, after: root => pickWire(root) },
    { title: "Using samples", kick: "Borrowing recorded sound", render: () => `<p class="dr-lead">A <b>sample</b> copies a piece of an existing recording into a new track. It borrows <i>both</i> copyrights, the recording and the song on it, so it needs two permissions. Unlike covers, there's no compulsory license: the owners can name their price or say no.</p>
      <div class="dr-keys">${[["Sample", "part of a recording", 2, "master-use license from the label + the publisher's permission"], ["Interpolation", "replaying the melody or lyrics in a new performance", 1, "the publisher only"], ["Sample packs and loops", "sounds sold for music-making", 0, "already licensed; read the terms"], ["Public domain", "recordings to 1925, songs to 1930 (US, 2026)", 0, "free"], ["Original recordings", "", 0, "free"]].map(([t, w, n, need]) => `<div class="dr-keyrow"><span class="dr-keyic ${n ? "" : "ok"}">${keys(n)}</span><div><b>${t}</b>${w ? ` <span class="small">(${w})</span>` : ""}<br><span>${need}</span></div></div>`).join("")}
        <p class="small">Each ${ic("key")} is one permission needed.</p></div>
      <h3 class="dr-h">Clearing a sample</h3>
      ${road([["Find the owners", "the label from the credits; the publishers from the PRO or MLC databases"], ["Ask before release", "describing exactly what was used and how (clearance services can do this for a fee)"], ["Expect to pay", "often a fee for the master, plus a share of the new song for the publisher"], ["Get it in writing", "and use only what the license covers"]])}
      ${callout("dr-bad", "alert", "No length is automatically safe.", "US courts have disagreed: one (Bridgeport v. Dimension Films, 2005) said any copying of a recording needs a license; another (VMG Salsoul v. Ciccone, 2016) allowed a tiny, unrecognizable piece.")}
      ${callout("dr-warn", "music", "A famous cautionary tale:", "The Verve's “Bitter Sweet Symphony” (1997) used more of a licensed orchestral recording of a Rolling Stones song than its deal allowed. The songwriting credit and royalties went to Mick Jagger and Keith Richards until they gave them back to Richard Ashcroft in 2019.")}
      ${pickHTML("sample")}`, after: root => pickWire(root) },
    { title: "When music is used without permission", kick: "Claims, takedowns and lawsuits", render: () => `<p class="dr-lead">Using copyrighted music without permission is <b>infringement</b>. Most cases are settled by the platforms' own systems or a letter, not in court. (US, in general terms; not legal advice.)</p>
      <h3 class="dr-h">When someone uses an artist's music</h3>${ladder()}
      <div class="dr-two"><div class="dr-side b">${badge("play", "t-navy")}<h4>Getting a claim</h4><p>A Content ID <b>claim</b> usually just sends a video's ad money to the music's owner, or mutes it. It isn't a strike, and someone with a license can dispute it.</p></div>
        <div class="dr-side a">${badge("alert")}<h4>Getting a strike</h4><p>A copyright <b>strike</b> removes the video. Three active strikes close a YouTube channel; each expires after 90 days. Distributors also take down releases with uncleared material.</p></div></div>
      <h3 class="dr-h">These don't make it legal</h3>
      <div class="dr-nope">${["giving credit", "“no copyright infringement intended”", "not making money", "owning a copy of the song", "using only a few seconds"].map(t => `<span>${ic("x")} ${t}</span>`).join("")}</div>
      <p><b>Fair use</b> allows limited uses for purposes such as criticism, commentary, teaching or parody, but courts decide it case by case.</p>
      ${callout("dr-key", "gavel", "“Sounds like” lawsuits go both ways.", "A jury found that “Blurred Lines” (2013) copied Marvin Gaye's “Got to Give It Up,” and its writers paid his family about $5 million. But Led Zeppelin (“Stairway to Heaven,” 2020 appeal) and Ed Sheeran (“Thinking Out Loud,” 2023) won: shared chord progressions and common musical building blocks aren't protected on their own.")}
      ${pickHTML("misuse")}`, after: root => pickWire(root) },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };
  const ALL = Object.values(F).flat();
  function make(mode, H) { if (GEN[mode] && Math.random() < .4) return GEN[mode](H); const [q, a, w, y] = H.rnd(F[mode] || ALL); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Two copyrights</b>: composition (songwriters, publishers; ISWC) and recording (artist, label; ISRC).</li><li><b>Royalties (US)</b>: performance (PROs: ASCAP, BMI, SESAC, GMR), mechanical (The MLC), master, digital performance (SoundExchange), sync, print.</li><li><b>Using music</b>: arrangements need permission; covers use a compulsory mechanical license; samples need two clearances; public domain = published 1930 or earlier (US, 2026).</li><li><b>DIY release</b>: a distributor (DistroKid, TuneCore, CD Baby…) gets music onto streaming services and YouTube Music; Content ID claims uses of registered recordings; Spotify pays recordings with 1,000+ streams a year.</li><li><b>Labels</b>: advances are recouped from the artist's royalties; labels usually own the masters; managers and agents are separate.</li><li><b>Misuse</b>: Content ID claims, takedowns and strikes; register with the Copyright Office before suing; credit and disclaimers don't make a use legal.</li><li>General information, not legal advice.</li></ul>`;
  return { key: "silverapps-distribution-v1", lesson, make, reference, modes: [{ id: "dist", kicker: "Distribution" }, { id: "diy", kicker: "DIY release and labels" }, { id: "arr", kicker: "Arrangements" }, { id: "rights", kicker: "Rights and royalties" }], topics: [] };
})();
window.FAM.quiz = [
  {"s": 1, "q": "An ISRC identifies…", "a": "a particular sound recording", "w": ["a musical work as written", "a songwriter", "a record label"], "hint": "Recording code.", "why": "The ISWC identifies the composition."},
  {"s": 1, "q": "An ISWC identifies…", "a": "a musical work (composition)", "w": ["a single recording", "a distributor", "a concert venue"], "hint": "Work code.", "why": "The ISRC identifies a recording of it."},
  {"s": 1, "q": "The master (sound recording) is usually owned by…", "a": "the artist or record label", "w": ["the songwriters' PRO", "the streaming service", "the venue"], "hint": "One particular performance.", "why": "The composition belongs to the songwriters and publishers."},
  {"s": 1, "q": "When does copyright in a piece of music begin?", "a": "automatically, once it's written down or recorded", "w": ["only after registration", "only after release", "after 70 years"], "hint": "Registration adds legal benefits.", "why": "Fixing the work in tangible form creates the copyright."},
  {"s": 1, "q": "For works created today, US copyright usually lasts…", "a": "the author's life plus 70 years", "w": ["10 years", "until the first performance", "forever"], "hint": "Tied to the author's lifetime.", "why": "After that, the work enters the public domain."},
  {"s": 2, "q": "DistroKid, TuneCore and CD Baby are…", "a": "digital distributors for independent artists", "w": ["performing rights organizations", "record labels that own masters", "sheet music publishers"], "hint": "They deliver releases to services.", "why": "Aggregators place independent releases on streaming and download platforms."},
  {"s": 2, "q": "Sync licensing places music in…", "a": "film, TV, advertising, games and online video", "w": ["only radio", "only live concerts", "only sheet music"], "hint": "Synchronized with images.", "why": "Music supervisors and libraries often handle sync deals."},
  {"s": 2, "q": "If a release's metadata is wrong or missing…", "a": "royalties go to the wrong people, or nowhere", "w": ["nothing happens", "the song is louder", "the release is free"], "hint": "Money follows the data.", "why": "Accurate writers, performers, ISRCs and publishers are essential."},
  {"s": 3, "q": "Performance royalties for compositions are collected in the US by…", "a": "ASCAP, BMI, SESAC and GMR", "w": ["SoundExchange", "the record label", "digital distributors"], "hint": "Radio, TV, venues and streaming.", "why": "PROs license public performance and pay songwriters and publishers."},
  {"s": 3, "q": "The MLC collects…", "a": "mechanical royalties from streaming and downloads", "w": ["sync fees", "ticket sales", "print royalties"], "hint": "Copies of the composition.", "why": "The Mechanical Licensing Collective handles US digital mechanicals."},
  {"s": 3, "q": "SoundExchange collects…", "a": "digital performance royalties for recordings on non-interactive services", "w": ["royalties for sheet music", "songwriting splits", "sync fees"], "hint": "Internet and satellite radio.", "why": "It pays recording owners and performers."},
  {"s": 3, "q": "Mechanical royalties are paid for…", "a": "copies, downloads and on-demand streams of a composition", "w": ["concerts in venues", "music in films only", "printed scores"], "hint": "Reproductions.", "why": "Each copy or stream of the song earns a mechanical."},
  {"s": 3, "q": "Sync royalties are…", "a": "negotiated license fees for music used with images", "w": ["fixed by law for every use", "paid by PROs only", "always free"], "hint": "Bargained case by case.", "why": "Each sync use is licensed directly."},
  {"s": 4, "q": "A digital distributor (aggregator) for independent artists…", "a": "delivers releases to streaming services and passes on what they pay", "w": ["owns the artist's masters", "collects songwriters' performance royalties", "books concerts"], "hint": "DistroKid, TuneCore, CD Baby.", "why": "The artist keeps ownership of the recordings."},
  {"s": 4, "q": "YouTube's Content ID lets the owner of a registered recording…", "a": "take the ad money from videos that use it, track them, or block them", "w": ["register a copyright with the government", "collect mechanical royalties for vinyl", "remove the song from Spotify"], "hint": "Distributors can register recordings.", "why": "Only fully owned music should be registered, not leased beats or sample-pack loops."},
  {"s": 4, "q": "Spotify pays recording royalties only on tracks with…", "a": "at least 1,000 streams in the past 12 months", "w": ["a label behind them", "a music video", "at least 100,000 followers"], "hint": "There's also a minimum number of listeners.", "why": "A release still needs promotion."},
  {"s": 5, "q": "Paying for “guaranteed” streams or playlist placements…", "a": "breaks the services' rules and can get tracks removed and royalties withheld", "w": ["is the standard way to promote", "is required by Spotify's editors", "has no risk"], "hint": "Fake streams are detected.", "why": "Pitch to real curators instead."},
  {"s": 5, "q": "Why build an email list or other direct way to reach fans?", "a": "platform algorithms change, but an artist's own list of fans doesn't", "w": ["it's required by distributors", "it raises the royalty rate", "it replaces releasing music"], "hint": "Owning the audience.", "why": "Social reach can disappear overnight."},
  {"s": 5, "q": "Spotify's editors accept a pitch for an unreleased song…", "a": "at least 7 days before release", "w": ["only after release", "only from labels", "on release day"], "hint": "Plan ahead.", "why": "That's why a release date three to four weeks away helps."},
  {"s": 6, "q": "A label's advance is…", "a": "money up front, recouped out of the artist's royalties", "w": ["a gift with no conditions", "always repaid in cash if the record fails", "paid to the PRO"], "hint": "Recoupment.", "why": "If it never recoups, the artist usually doesn't repay it."},
  {"s": 6, "q": "In a traditional record deal, the label usually owns…", "a": "the masters (the recordings)", "w": ["the artist's songwriting", "the artist's name", "the venue's license"], "hint": "One of the two copyrights.", "why": "Publishing is a separate deal."},
  {"s": 6, "q": "Which of these is usually NOT a record label's job?", "a": "managing the artist's career and booking shows", "w": ["paying for recordings", "distribution", "marketing and promotion"], "hint": "Separate professionals.", "why": "Managers and booking agents are hired separately."},
  {"s": 7, "q": "In the US, a cover recording can be released without the songwriter's permission through…", "a": "a compulsory mechanical license", "w": ["a sync license", "a work-for-hire agreement", "a PRO membership"], "hint": "Pay the statutory rate.", "why": "The song's basic character can't be changed; video uses still need permission."},
  {"s": 7, "q": "Samples need clearance from…", "a": "both the recording owner and the publisher", "w": ["only the streaming service", "nobody if under ten seconds", "only the artist's manager"], "hint": "Two copyrights are involved.", "why": "A sample uses both the master and the composition."},
  {"s": 7, "q": "In the US in 2026, music published in what years is in the public domain?", "a": "1930 or earlier", "w": ["1980 or earlier", "only before 1800", "none"], "hint": "Another year enters each January.", "why": "Anything published in 1930 or earlier is free to use in the US in 2026."},
  {"s": 7, "q": "A modern edition or recording of a public-domain work…", "a": "can have its own copyright", "w": ["is always free to copy", "cannot be sold", "becomes public domain immediately"], "hint": "The new contribution is protected.", "why": "Editors, arrangers and performers own their new work."},
  {"s": 7, "q": "Performing copyrighted music in a venue is usually covered by…", "a": "the venue's PRO licenses", "w": ["the performer's sync license", "the distributor", "nothing; it's always free"], "hint": "Blanket licenses.", "why": "Venues pay PROs, which pay songwriters."},
  {"s": 7, "q": "Printing and selling an arrangement of a copyrighted song generally needs…", "a": "permission from the rights owner, usually the publisher", "w": ["nothing if the key changes", "only a new title", "a cover license"], "hint": "Publishers license arrangements regularly.", "why": "Arrangements are derivative works of the composition."},
  {"s": 8, "q": "Releasing downloads or vinyl of a cover in the US needs…", "a": "a compulsory mechanical license, paying the statutory rate per copy", "w": ["the songwriter's personal approval", "a sync license", "nothing"], "hint": "13.1¢ a copy in 2026.", "why": "Distributors, Easy Song Licensing or the Harry Fox Agency can get it."},
  {"s": 8, "q": "A cover with rewritten lyrics or a translation needs…", "a": "the publisher's permission", "w": ["only a compulsory mechanical license", "nothing, since it's new", "a PRO membership"], "hint": "The compulsory license doesn't allow changes.", "why": "The publisher can say no."},
  {"s": 8, "q": "Strictly, a cover video on YouTube needs…", "a": "a sync license from the publisher", "w": ["only a mechanical license", "nothing at all", "a master-use license from the original label"], "hint": "Music paired with pictures.", "why": "In practice, platform deals usually send the ad money to the publisher."},
  {"s": 9, "q": "A sample of a recording needs permission from…", "a": "both the recording owner and the song's publisher", "w": ["only the streaming service", "nobody if it's short", "only the original performer's fans"], "hint": "Two copyrights.", "why": "There's no compulsory license for samples."},
  {"s": 9, "q": "Replaying a melody instead of sampling it (an interpolation) needs permission from…", "a": "the publisher only", "w": ["the label only", "both", "nobody"], "hint": "No recording was copied.", "why": "Only the composition is used."},
  {"s": 9, "q": "In the US, a sample shorter than three seconds…", "a": "can still need clearance: no length is automatically safe", "w": ["never needs clearance", "needs only a credit", "is always fair use"], "hint": "Courts have disagreed.", "why": "Clear every sample before release."},
  {"s": 10, "q": "A YouTube Content ID claim usually…", "a": "sends the video's ad money to the owner, or mutes or blocks it", "w": ["closes the channel immediately", "is a copyright strike", "means a lawsuit has been filed"], "hint": "Not a strike.", "why": "Someone with a license can dispute it."},
  {"s": 10, "q": "Before suing for infringement of a US work, the owner must…", "a": "register it with the US Copyright Office", "w": ["join a PRO", "release it on CD", "post it on YouTube"], "hint": "Register early.", "why": "Early registration also allows statutory damages."},
  {"s": 10, "q": "Which of these makes an unlicensed use legal?", "a": "none: credit, disclaimers and not making money don't count", "w": ["giving the artist credit", "writing “no copyright infringement intended”", "using only a few seconds"], "hint": "Permission, public domain or fair use.", "why": "Fair use is decided case by case."}
];
