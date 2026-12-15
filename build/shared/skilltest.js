/* SilverApps Skill Tests (built from build/shared/skilltest.js into assets/skilltest.js).
   A Skill Test is a drills page opened with ?skill=<id>: a fixed set of fresh drill questions (20 by default), first tries count,
   and 80% or better means the skill is MASTERED. Retakes are unlimited; every try draws a new set.
   The drill engines run the questions (build/harmony/engine.js for the harmony drills, build/chordlab/src.html for chord spelling);
   this file holds the list of skills, the attempt log, the result screen, the professor report and the message to an LMS wrapper:
   {type: "silverapps-quiz-result", skill, pass, mastered, right, n, pct, questions} (see build/shared/scorm.js, mastery packages).
   Parts: each part is a drill mode with its own topics (practice-settings toggles) and options (H.test in the drill's make()),
   asked n times; the parts are shuffled together. Change a test here, then rebuild (sh build/build_all.sh). */
window.SAskill = (() => {
  const PASS = 80;
  const SIMPLE = [["2/4", 2], ["3/4", 3], ["4/4", 4]], COMPOUND = [["6/8", 3], ["9/8", 4.5], ["12/8", 6]];
  const SKILLS = [
    { id: "rhythm-units", n: 1, title: "Units of Rhythm", page: "note-values", lesson: "note-values-lesson",
      desc: "How long each note and rest lasts, and which values add up to which.",
      parts: [{ mode: "value", n: 10 }, { mode: "math", n: 10 }] },
    { id: "bar-completion", n: 2, title: "Bar Completion", page: "note-values", lesson: "note-values-lesson",
      desc: "Find the one note that completes a bar in simple meter (2/4, 3/4, 4/4) and in compound meter (6/8, 9/8, 12/8).",
      parts: [{ mode: "complete", n: 10, opts: { meters: SIMPLE } }, { mode: "complete", n: 10, opts: { meters: COMPOUND } }] },
    { id: "staff-notes", n: 3, title: "Notes on the Staff", page: "reading-pitch", lesson: "reading-pitch-lesson",
      desc: "Name notes in treble and bass clef, on the staff and on ledger lines.",
      parts: [{ mode: "name", n: 10, topics: ["treble", "staff", "ledger"] }, { mode: "name", n: 10, topics: ["bass", "staff", "ledger"] }] },
    { id: "intervals", n: 4, title: "Intervals", page: "intervals", lesson: "intervals-what-why-how",
      desc: "Name intervals on the staff (quality and number), and name the note a given interval above or below.",
      parts: [{ mode: "name", n: 10, topics: ["pmm", "ad"] }, { mode: "note", n: 10, topics: ["pmm", "ad"] }] },
    { id: "scales", n: 5, title: "Major and Minor Scales", page: "major-and-minor-scales", lesson: "major-and-minor-scales-lesson",
      desc: "Spell major scales and natural, harmonic and melodic minor scales, up to five sharps or flats.",
      parts: ["major", "natural", "harmonic", "melodic"].map(t => ({ mode: "spell", n: 5, topics: ["major", "minor"], opts: { types: [t], maxAcc: 5 } })) },
    { id: "key-signatures", n: 6, title: "Key Signatures", page: "major-and-minor-scales", lesson: "major-and-minor-scales-lesson",
      desc: "Name the major or minor key of a key signature, and the signature of a key, up to five sharps or flats.",
      parts: [{ mode: "keysig", n: 10, topics: ["major", "minor"], opts: { maxAcc: 5, minorP: 0 } }, { mode: "keysig", n: 10, topics: ["major", "minor"], opts: { maxAcc: 5, minorP: 1 } }] },
    { id: "triad-spelling", n: 7, title: "Triad Spelling", page: "chord-figures-and-symbols", lesson: "triads-lesson",
      desc: "Spell major, minor, augmented, diminished and sus4 triads from chord symbols.",
      parts: [{ mode: "triads", n: 20 }] },
    { id: "seventh-spelling", n: 8, title: "Seventh Chord Spelling", page: "chord-figures-and-symbols", lesson: "seventh-chords-lesson",
      desc: "Spell all eight kinds of seventh chord from chord symbols: major, dominant, minor, half-diminished, fully diminished, minor-major, augmented and augmented major sevenths.",
      parts: [{ mode: "sevenths", n: 20 }] },
    { id: "roman-numerals", n: 9, title: "Roman Numerals", page: "roman-numerals", lesson: "roman-numeral-analysis-lesson", alternate: true,
      desc: "Alternate between giving the Roman numeral for a chord in a major or minor key and finding which chord a Roman numeral stands for in a key. Every question offers all of the key's diatonic chords, in order.",
      parts: [{ mode: "name", n: 10, opts: { all: true, toks: { major: ["1", "2", "3", "4", "5", "6", "7", "57", "27"], minor: ["1", "2", "3", "4", "5", "6", "7", "57"] } } }, { mode: "build", n: 10, opts: { all: true, toks: { major: ["1", "2", "3", "4", "5", "6", "7", "57", "27"], minor: ["1", "2", "3", "4", "5", "6", "7", "57"] } } }] },
    // ---- second set: Music Theory Essentials (a graduate review), 15 tests; ids start with mte- ----
    { id: "mte-rhythm-beaming", set: "essentials", n: 1, title: "Rhythm and Beaming", page: "rhythm-notation-trainer", lesson: "rhythm-notation-lesson",
      desc: "Complete bars, choose meters, and fix and find beaming that hides the beat, in simple and compound meter.",
      parts: [{ mode: "complete", n: 5 }, { mode: "meter", n: 5 }, { mode: "fix", n: 5 }, { mode: "find", n: 5 }] },
    { id: "mte-scale-degrees", set: "essentials", n: 2, title: "Scale Degrees and Tendency Tones", page: "keys-and-scale-degrees", lesson: "keys-and-scale-degrees-lesson",
      desc: "Name the pitch on a scale degree, name the degree of a pitch, and say where tendency tones resolve, in major and minor keys.",
      parts: [{ mode: "pitch", n: 6 }, { mode: "name", n: 7 }, { mode: "tend", n: 7 }] },
    { id: "mte-modes", set: "essentials", n: 3, title: "Modes", page: "modes-trainer", lesson: "modes-the-simple-truth",
      desc: "Modal pitches, spelling modes and other scales, naming a scale from the staff, and finding a mode's key signature.",
      parts: [{ mode: "pitch", n: 5 }, { mode: "spell", n: 5 }, { mode: "name", n: 5 }, { mode: "keysig", n: 5 }] },
    { id: "mte-roman-numerals", set: "essentials", n: 4, title: "Chord Symbols and Roman Numerals", page: "roman-numerals", lesson: "roman-numeral-analysis-lesson",
      desc: "Give the Roman numeral for a chord in a key, build the chord a numeral stands for, and use the numerals of minor keys.",
      parts: [{ mode: "name", n: 7 }, { mode: "build", n: 7 }, { mode: "minor", n: 6 }] },
    { id: "mte-extended-chords", set: "essentials", n: 5, title: "Extended and Altered Chords", page: "chord-extension-practicer", lesson: "extended-and-altered-chords-lesson",
      desc: "Spell ninth, eleventh and thirteenth chords and altered dominants from chord symbols.",
      parts: [{ mode: "spell", n: 20 }] },
    { id: "mte-chromatic-chords", set: "essentials", n: 6, title: "Mixture, Neapolitan, Mediants and Augmented Sixths", page: "chromatic-chords", lesson: "chromatic-chords-lesson",
      desc: "Label, spell and recognize on the staff borrowed chords, the Neapolitan and augmented sixths, and name chromatic mediants.",
      parts: [{ mode: "label", n: 6 }, { mode: "spell", n: 5 }, { mode: "staff", n: 5 }, { mode: "med", n: 4 }] },
    { id: "mte-harmonic-succession", set: "essentials", n: 7, title: "Harmonic Succession", page: "harmonic-succession", lesson: "harmonic-succession-lesson",
      desc: "Chord function, progression and retrogression, the phrase model, and common harmonic patterns.",
      parts: [{ mode: "func", n: 6 }, { mode: "prog", n: 6 }, { mode: "area", n: 4 }, { mode: "pattern", n: 4 }] },
    { id: "mte-non-chord-tones", set: "essentials", n: 8, title: "Non-Chord Tones", page: "non-chord-tones", lesson: "non-chord-tones-lesson",
      desc: "Name non-chord tones by how they are approached and left, find them in a passage, and label suspensions with their figures.",
      parts: [{ mode: "name", n: 8 }, { mode: "find", n: 6 }, { mode: "sus", n: 6 }] },
    { id: "mte-secondary-function", set: "essentials", n: 9, title: "Secondary Function Chords", page: "secondary-function-chords", lesson: "secondary-function-chords-lesson",
      desc: "Function, labels and spelling of secondary dominants and leading-tone chords, on the staff and from Roman numerals.",
      parts: [{ mode: "func", n: 5 }, { mode: "label", n: 5 }, { mode: "staff", n: 5 }, { mode: "spell", n: 5 }] },
    { id: "mte-cadences", set: "essentials", n: 10, title: "Cadences", page: "cadences", lesson: "cadences-lesson",
      desc: "Name cadences on the staff, by ear and from lead sheets, including the open cadences of popular music.",
      parts: [{ mode: "staff", n: 8 }, { mode: "hear", n: 4 }, { mode: "symbols", n: 4 }, { mode: "pop", n: 4 }] },
    { id: "mte-phrases", set: "essentials", n: 11, title: "Motive, Sequence and Phrases", page: "phrases", lesson: "phrases-lesson",
      desc: "Motives, sequences and cadences on the staff, and how phrases combine into periods, sentences and groups.",
      parts: [{ mode: "staff", n: 10 }, { mode: "diagram", n: 10 }] },
    { id: "mte-modulation", set: "essentials", n: 12, title: "Modulation", page: "modulation-trainer", lesson: "modulation-lesson",
      desc: "Name the type of a modulation, find the pivot chord, label the passage in both keys, and measure how closely the keys are related.",
      parts: [{ mode: "type", n: 6 }, { mode: "find", n: 6 }, { mode: "label", n: 4 }, { mode: "keys", n: 4 }] },
    { id: "mte-voice-motion", set: "essentials", n: 13, title: "Texture and Voice Motion", page: "voice-motion-and-polyphony", lesson: "voice-motion-and-polyphony-lesson",
      desc: "Name the motion between two voices, find parallel fifths and octaves, and name a passage's texture.",
      parts: [{ mode: "motion", n: 7 }, { mode: "parallels", n: 6 }, { mode: "texture", n: 7 }] },
    { id: "mte-part-writing", set: "essentials", n: 14, title: "Part-Writing", page: "part-writing", lesson: "part-writing-lesson",
      desc: "Find part-writing errors, double and resolve tendency tones, and resolve the dominant seventh.",
      parts: [{ mode: "error", n: 8 }, { mode: "dtend", n: 6 }, { mode: "v7", n: 6 }] },
    { id: "mte-form", set: "essentials", n: 15, title: "Form", page: "forms", lesson: "forms-lesson",
      desc: "Name forms from their schemes, follow sonata and the larger forms, and label the sections of a song.",
      parts: [{ mode: "scheme", n: 8 }, { mode: "sonata", n: 6 }, { mode: "pop", n: 6 }] },
  ];
  // sets of tests: each set is one Skill Mastery package, numbered from 1 (the first set's tests have no set field)
  const SETS = [{ id: "basics", title: "Music fundamentals" }, { id: "essentials", title: "Music Theory Essentials" }];
  SKILLS.forEach(s => { s.set = s.set || "basics"; s.pass = s.pass || PASS; s.count = s.parts.reduce((t, p) => t + p.n, 0); s.url = s.page + ".html?skill=" + s.id; });

  const inSet = set => SKILLS.filter(s => s.set === (set || "basics"));
  const byId = id => SKILLS.find(s => s.id === id) || null;
  const here = () => (location.pathname.split("/").pop() || "").replace(/\.html?$/, "");
  // the Skill Test this page was opened for (?skill=<id>), or null
  function current() { let id = null; try { id = new URLSearchParams(location.search).get("skill"); } catch (e) {} const s = id && byId(id); return s && s.page === here() ? s : null; }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // one part per question, mixed so the same part rarely comes up three times in a row
  function plan(s) {
    if (s.alternate) { const P = shuffle(s.parts.slice()), out = []; for (let i = 0; out.length < s.count; i++) P.forEach(p => { if (i < p.n) out.push(p); }); return out; }
    for (let g = 0; g < 50; g++) {
      const out = shuffle(s.parts.flatMap(p => Array(p.n).fill(p)));
      if (s.parts.length < 2 || !out.some((p, i) => i > 1 && p === out[i - 1] && p === out[i - 2])) return out;
    }
    return shuffle(s.parts.flatMap(p => Array(p.n).fill(p)));
  }

  /* ---- attempts, kept in this browser (silverapps-skill-<id>): { attempts: [{ t, right, n, missed: [text] }] } ---- */
  const KEY = id => "silverapps-skill-" + id;
  function log(id) { try { return JSON.parse(localStorage.getItem(KEY(id)) || "null") || { attempts: [] }; } catch (e) { return { attempts: [] }; } }
  const pc = (r, n) => n ? Math.floor(r / n * 100) : 0;   // never rounds up to a pass
  function best(L) { return L.attempts.reduce((b, a) => !b || a.right / a.n > b.right / b.n ? a : b, null); }
  function status(id) { const s = byId(id), L = log(id), b = best(L); return { tries: L.attempts.length, best: b ? pc(b.right, b.n) : null, mastered: !!(b && pc(b.right, b.n) >= (s ? s.pass : PASS)) }; }
  const plain = h => { const d = document.createElement("div"); d.innerHTML = String(h); return (d.textContent || "").replace(/\s+/g, " ").trim(); };

  // a finished attempt: qs = [{ text, correct }]
  function finish(s, qs) {
    const right = qs.filter(q => q.correct).length, n = qs.length, pct = pc(right, n), L = log(s.id);
    L.attempts.push({ t: Date.now(), right, n, missed: qs.filter(q => !q.correct).map(q => plain(q.text).slice(0, 200)) });
    if (L.attempts.length > 50) L.attempts = L.attempts.slice(-50);
    try { localStorage.setItem(KEY(s.id), JSON.stringify(L)); } catch (e) {}
    const st = status(s.id), mastered = pct >= s.pass;
    if (window.parent !== window) try {
      window.parent.postMessage({ type: "silverapps-quiz-result", v: 1, page: here(), lesson: "Skill Test: " + s.title, skill: s.id, pass: s.pass, mastered,
        right, n, pct, questions: qs.map((q, i) => ({ id: s.id + "-" + (i + 1), text: plain(q.text).slice(0, 250), correct: !!q.correct })) }, "*");
    } catch (e) {}
    return { right, n, pct, mastered, best: st.best, everMastered: st.mastered, tries: st.tries };
  }

  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const need = s => Math.ceil(s.pass / 100 * s.count);
  function introHTML(s) {
    const st = status(s.id);
    return `<p class="sk-intro"><b>Skill Test ${s.n} of ${inSet(s.set).length}.</b> ${esc(s.desc)} ${s.count} questions, a fresh set every time. Get ${need(s)} or more right on the first try (${s.pass}%) and the skill is <b>mastered</b>. You see whether you were right after each answer, and you can take the test as often as you like.${st.tries ? ` Your best so far: ${st.best}%${st.mastered ? " (mastered)" : ""}.` : ""}</p>`;
  }
  function progressHTML(s, i, right) {
    return `<div class="sk-prog"><span>Question <b>${Math.min(i + 1, s.count)}</b> of ${s.count}</span><span>${right} right so far · ${need(s)} needed</span><span class="sk-bar" aria-hidden="true"><i style="width:${i / s.count * 100}%"></i></span></div>`;
  }
  function resultHTML(s, r) {
    const head = r.mastered ? "Skill mastered" : r.everMastered ? "Not this time, but you've already mastered it" : "Not yet";
    const msg = r.mastered ? `You got ${r.right} of ${r.n} (${r.pct}%): ${s.title} is mastered.${window.parent !== window ? " Your result goes to your course gradebook." : ""}`
      : `You got ${r.right} of ${r.n} (${r.pct}%). Mastery takes ${need(s)} of ${s.count} (${s.pass}%).${r.everMastered ? ` Your best, ${r.best}%, still counts.` : " Look over the explanations, practice a little, and take it again: every try draws new questions."}`;
    const lesson = s.lesson && window.parent === window ? `<a class="btn" href="${esc(s.lesson)}.html">Review the lesson</a>` : "";   // not inside a course (LMS): the test stays on its own page
    return `<div class="sk-result ${r.mastered ? "ok" : "no"}" role="status"><h2 tabindex="-1" id="skHead">${head}</h2><p class="sk-big">${r.right}<small> / ${r.n}</small></p><p>${msg}</p>
      <div class="sk-btns"><button class="btn primary" type="button" data-sk-again>${r.mastered ? "Take it again" : "Try again"}</button><button class="btn" type="button" data-sk-report>Report for my professor</button>${lesson}</div></div>`;
  }
  function reportBody(s, st) {
    const L = log(s.id), last = L.attempts[L.attempts.length - 1], b = best(L), when = t => new Date(t).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    return [
      "SilverApps Interactive Music Training — Quiz report",
      "Lesson: Skill Test: " + s.title,
      "Quiz: Skill Test (" + s.count + " questions, first tries count; mastery at " + s.pass + "%)",
      "Student: " + st.name, st.sid ? "Student ID or username: " + st.sid : null, st.course ? "Course or section: " + st.course : null,
      "Report created: " + when(Date.now()),
      "Attempts finished: " + L.attempts.length,
      "Latest attempt: " + when(last.t) + " — " + last.right + " of " + last.n + " (" + pc(last.right, last.n) + "%)",
      "Best attempt: " + when(b.t) + " — " + b.right + " of " + b.n + " (" + pc(b.right, b.n) + "%)",
      "Mastered: " + (pc(b.right, b.n) >= s.pass ? "yes" : "not yet"),
      "Score: " + b.right + " of " + b.n + " (" + pc(b.right, b.n) + "%)",
    ].filter(l => l !== null).join("\n");
  }
  function report(s) {
    const go = () => SAreport.open({ app: "Skill Test: " + s.title, kind: "quiz report", title: "Skill Test report for your professor",
      intro: "Your report shows this skill, your name, the date, how many tries you've finished, your best and latest scores and whether the skill is mastered, with a verification code your professor can check.",
      build: st => reportBody(s, st) });
    if (window.SAreport) return go();
    const me = document.querySelector('script[src*="assets/skilltest.js"]'), sc = document.createElement("script");
    sc.src = me ? me.src.replace(/skilltest\.js(\?.*)?$/, "progress.js") : "assets/progress.js"; sc.onload = go; document.head.appendChild(sc);
  }
  function wire(root, s, again) {
    const a = root.querySelector("[data-sk-again]"), r = root.querySelector("[data-sk-report]");
    if (a) a.onclick = again;
    if (r) r.onclick = () => report(s);
    const h = root.querySelector("#skHead"); if (h) h.focus();
  }
  // styles shared by both engines (each page has the SilverApps tokens)
  const CSS = `.sa-skilltest .modes,.sa-skilltest .wrap-aside,.sa-skilltest #views,.sa-skilltest .top .score,.sa-skilltest #refBtn,.sa-skilltest #lc,.sa-skilltest section.pr{display:none!important}
.sk-intro{font-size:1rem;line-height:1.5;margin:0 0 12px}
.sk-prog{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:center;font:600 .95rem/1.3 var(--fi-body,system-ui);margin:0 0 12px}
.sk-bar{flex:1 1 100%;height:8px;border-radius:4px;background:rgba(0,0,0,.1);overflow:hidden}.sk-bar i{display:block;height:100%;background:var(--fi-red-dk,#9b2a14)}
.sk-result{text-align:center;padding:8px 4px}.sk-result h2{display:block;border:0!important;background:none!important;padding:0!important;box-shadow:none!important;font-size:2rem;margin:.2em 0;text-transform:none;letter-spacing:0}.sk-result.ok h2{color:#1d6b2f}.sk-result.no h2{color:#8a2a14}
.sk-big{font-size:3.4rem;font-weight:700;margin:.1em 0;line-height:1}.sk-big small{font-size:1.4rem;opacity:.75}
.sk-btns{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}`;
  // inside an LMS (the Skill Mastery package shows the test in a frame): no way out to the rest of the site (Jump to…, lessons, other apps)
  const LMS_CSS = `.sa-skill-lms #saJump,.sa-skill-lms #saJumpSlot,.sa-skill-lms a.sa-off{display:none!important}.sa-skill-lms a.sa-logo-off{pointer-events:none;cursor:default}`;
  function lockLinks() {
    document.querySelectorAll("a[href]:not(.sa-off):not(.sa-logo-off)").forEach(a => { const h = a.getAttribute("href") || "";
      if (/^(#|mailto:|javascript:)/i.test(h)) return;
      if (a.querySelector("img")) { a.classList.add("sa-logo-off"); a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }   // the logo stays, but goes nowhere
      else a.classList.add("sa-off"); });
  }
  /* Skill Test runner for the hand-made trainers (build/src: Rhythm Notation, Modes, Chord Extensions, Modulation), which have their own
     question code. The trainer calls SAskill.trainer(o) at the end of its script and hooks three of its functions:
       score(q, correct): after its own first-try check, `if (SKT) return SKT.record(correct);` (no score, review list or saving)
       next(): first line `if (SKT && SKT.next()) return;` (moves through the test; no skipping a question)
       newQuestion(): no review questions while SKT is set; save(): nothing while SKT is set
     o = { ask(part): show a new question for this part (mode + opts), with the test's own settings;
           key(): optional text that identifies the question (default: the prompt's text), so a test doesn't repeat one;
           prompt: the question element; focus(): optional }. */
  function trainer(o) {
    const s = current(); if (!s) return null;
    const T = { s, plan: plan(s), i: 0, log: [], seen: new Set(), cur: null, done: false }, B = document.body;
    css(); B.classList.add("sa-skilltest");
    if (!document.getElementById("skCssT")) { const st = document.createElement("style"); st.id = "skCssT";
      st.textContent = ".sa-skilltest #hintBtn,.sa-skilltest #hintBox,.sa-skilltest #formulaBtn,.sa-skilltest #guideBtn,.sa-skilltest .kapp,.sk-wait #nextBtn,.sk-end .actions,.sk-end #work,.sk-end #feedback,.sk-end #answerBox,.sk-end #hintBox,.sk-end .field{display:none!important}";
      document.head.appendChild(st); }
    document.title = "Skill Test: " + s.title + " · SilverApps";
    const h1 = document.querySelector(".top .brand h1"), bp = document.querySelector(".top .brand p");
    if (h1) h1.innerHTML = `<span class="h1-pre">Skill Test</span> ${esc(s.title)}`;
    if (bp) bp.innerHTML = introHTML(s);
    o.prompt.insertAdjacentHTML("beforebegin", '<div id="skProg" aria-live="off"></div>');
    const prog = () => { document.getElementById("skProg").innerHTML = progressHTML(s, T.i, T.log.filter(x => x.correct).length); };
    const keyOf = () => o.key ? o.key() : (o.prompt.textContent || "").trim();
    function ask(focus) {
      const part = T.plan[T.i]; T.cur = null; B.classList.add("sk-wait");
      for (let k = 0; k < 15; k++) { o.ask(part); if (!T.seen.has(keyOf())) break; }
      T.seen.add(keyOf()); prog();
      if (focus) { if (o.focus) o.focus(); else { const h = document.getElementById("qHead"); if (h) h.focus(); } }
    }
    function end() {
      T.done = true; B.classList.remove("sk-wait"); B.classList.add("sk-end");
      const r = finish(s, T.log); document.getElementById("skProg").innerHTML = "";
      o.prompt.innerHTML = resultHTML(s, r); wire(o.prompt, s, start);
    }
    function start() { Object.assign(T, { plan: plan(s), i: 0, log: [], seen: new Set(), cur: null, done: false }); B.classList.remove("sk-end"); ask(true); window.scrollTo({ top: 0, behavior: "smooth" }); }
    T.record = correct => { if (T.done || T.cur) return; T.cur = { text: o.prompt.innerHTML, correct: !!correct }; T.log.push(T.cur); B.classList.remove("sk-wait"); prog(); };
    T.next = () => { if (T.done || !T.cur) return true; T.i++; if (T.i < s.count) ask(true); else end(); return true; };
    Object.assign(T, { plan: plan(s), i: 0 }); ask(false);
    return T;
  }
  function css() { if (document.getElementById("skCss")) return; const st = document.createElement("style"); st.id = "skCss"; st.textContent = CSS + (window.parent !== window ? LMS_CSS : ""); document.head.appendChild(st);
    if (window.parent !== window) { document.body.classList.add("sa-skill-lms"); lockLinks(); let t = 0; new MutationObserver(() => { if (t) return; t = setTimeout(() => { t = 0; lockLinks(); }, 50); }).observe(document.body, { childList: true, subtree: true }); } }
  return { SKILLS, SETS, PASS, byId, current, plan, finish, status, introHTML, progressHTML, resultHTML, wire, report, css, need, trainer, inSet };
})();
