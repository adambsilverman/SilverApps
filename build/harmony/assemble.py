import json
"""Assemble the harmony / voice-leading apps into build/gen/*.html (then build_trainers.py adds the site look + class game).
Each page = the Modes Trainer's CSS + transposition/extra.css + EXTRA below + a body with a Lesson view and a Drills view
+ VexFlow + <app>.js (content: lesson steps, question makers, reference) + engine.js (shared logic)."""
import pathlib, html, re
B = pathlib.Path(__file__).resolve().parent; SRC = B.parent / "src"; GEN = B.parent / "gen"; GEN.mkdir(exist_ok=True)
src = (SRC / "Modes Trainer.html").read_text(encoding="utf-8").split("\n")
HEAD = "\n".join(src[:229]); VEX = "\n".join(src[351:360])
assert HEAD.rstrip().endswith("</style>") and VEX.startswith("<script>")
HEAD = HEAD.replace(".modes button:first-child { grid-column: 1 / -1; }\n", "")
EXTRA = (B.parent / "transposition" / "extra.css").read_text(encoding="utf-8") + (B / "extra.css").read_text(encoding="utf-8")

NOCLASS = {"groove-maker.html", "triads-first-steps.html", "seventh-chords-first-steps.html"}   # pages a lesson links to that have no class game
APPS = [
  dict(src="Reading Pitch.html", drills="reading-pitch.html", lesson="reading-pitch-lesson.html", lesson_title="Understanding Clefs and Pitch Reading", lesson_desc="A step-by-step lesson: the staff, treble and bass clefs, the grand staff, alto and tenor clefs, clef history, reading strategies, alignment, accidentals (the bar-line rule, writing and stacking, enharmonics), writing music by hand (noteheads, stems, flags, beams, dots), guitar tablature, and pitch in a DAW piano roll.", data=["lesvis.js", "clefs.js"], title="Reading Pitch",
       desc="Name notes in treble, bass, alto and tenor clefs and on the grand staff, drag a pitch into another clef, and review memory devices and alignment principles.",
       modes=[("name", "Name the note", "letter name", "name a note on the staff"),
              ("octave", "Note + octave", "C4, G2…", "name a note with its octave number"),
              ("same", "New clef", "drag it", "drag a note to the same pitch in another clef"),
              ("devices", "Devices", "patterns · alignment", "memory devices, clef facts and alignment principles")],
       how=["<b>Treble</b> lines E G B D F, spaces F A C E. <b>Bass</b> lines G B D F A, spaces A C E G.",
            "<b>Alto</b> lines F A C E G (middle C on the middle line). <b>Tenor</b> lines D F A C E (middle C on the 4th line).",
            "<b>Landmarks:</b> G4 (treble clef's curl), F3 (bass clef's dots), middle C (C clef's center).",
            "<b>Alignment:</b> simultaneous notes line up vertically; seconds put the higher note to the right; accidentals sit just before the notehead, highest closest to the chord."]),
  dict(src="Note Values.html", drills="note-values.html", lesson="note-values-lesson.html", lesson_title="Understanding Units of Rhythm", lesson_desc="A step-by-step lesson: note values and rests, the parts of a note, dots and ties, simple and compound meter, tempo and tempo terms, triplets and other tuplets, counting, and lining rhythms up across staves.", data=["lesvis.js", "notevalues.js"], title="Units of Rhythm",
       desc="Note and rest values, dots and double dots, value math, completing bars, triplets and duplets, and meter.",
       modes=[("value", "Note values", "how many beats?", "how many beats a note or rest lasts"),
              ("math", "Value math", "equivalents", "how many of one value equal another"),
              ("complete", "Complete the bar", "missing value", "find the value that completes a bar"),
              ("tuplet", "Tuplets", "triplets · duplets", "how long tuplets last"),
              ("meter", "Meter & terms", "time signatures · names · principles", "time signatures, beat units, note-value terms and principles")],
       how=["Each value is <b>half</b> the one before: whole, half, quarter, eighth, sixteenth.",
            "A <b>dot</b> adds half the value; a second dot adds half of that. Ties join same-pitch notes.",
            "<b>Simple</b> meters divide the beat in two; <b>compound</b> meters (6/8, 9/8, 12/8) in three, with a dotted beat.",
            "<b>Triplet</b>: 3 in the time of 2. <b>Duplet</b>: 2 in the time of 3."]),
  dict(src="Meter.html", drills="meter.html", lesson="meter-lesson.html", lesson_title="Understanding Meter and Beaming", lesson_desc="A step-by-step lesson: a quick review of simple and compound meter (taught in Units of Rhythm), then asymmetrical and mixed meter, beaming that shows the beat, historical vocal beaming, pick-ups, syncopation and hemiola.", data=["lesvis.js", "meter.js"], title="Meter and Beaming",
       desc="Classify meters and learn the terms, find the meter of a rhythm, add bar lines to a row of notes, choose the clearest beaming and group asymmetrical meters, and name pick-ups, syncopation and hemiola.",
       modes=[("classify", "Kinds of meter and terms", "simple · compound · terms", "classify a time signature, and meter and beaming terms"),
              ("which", "Find the meter", "from the beaming", "find the meter of a notated rhythm"),
              ("bars", "Add the bar lines", "where bars end", "tap the gaps where each bar ends"),
              ("beam", "Beaming and asymmetrical", "show the beat · 2 + 3", "choose the clearest beaming and group asymmetrical meters"),
              ("device", "Rhythmic devices", "pick-ups · hemiola", "pick-ups, syncopation and hemiola")],
       how=["<b>Simple</b> meter: the beat divides in two. <b>Compound</b>: the beat is dotted and divides in three (6/8 = 2 beats).",
            "<b>Asymmetrical</b> meters (5/8, 7/8) have unequal beats of 2 and 3. <b>Mixed</b> meter changes time signature.",
            "<b>Beam by beat</b> so the beat is always visible; older vocal music flags each syllable and beams only melismas.",
            "<b>Pick-up</b>: notes before the first downbeat. <b>Syncopation</b>: accents against the beat. <b>Hemiola</b>: three against two."]),
  dict(src="Chord Figures Lesson.html", lesson_only=True, drills="chord-figures-and-symbols.html", drills_name="Chord Figures and Symbols drills", lesson="chord-figures-and-symbols-lesson.html", lesson_title="Understanding Chord Figures and Symbols", lesson_desc="A step-by-step lesson: triads and their qualities, seventh chords, inversions, figures from figured bass, accidentals in figures, chord symbols and slash chords, how a lead sheet works, suspended (sus4) chords, and a routine for identifying chords fast.", data=["lesvis.js", "figlesson.js"], title="Chord Figures and Symbols", desc="", modes=[], how=[]),
  dict(src="Triads Lesson.html", lesson_only=True, drills="triads-first-steps.html", drills_name="Triads: First Steps", lesson="triads-lesson.html", lesson_title="Understanding Triads", lesson_desc="A step-by-step lesson on triads: major, minor, diminished and augmented triads, suspended (sus4) chords, chord symbols, a step-by-step triad speller, how a melody uses the tones of the chord beneath it, how one melody note can be harmonized by several chords, and a step-by-step chord detective for identifying triads. Inversions and figures come in their own lesson.", data=["lesvis.js", "figlesson.js", "figsplit.js", "figsplit-triads.js"], title="Triads", desc="", modes=[], how=[]),
  dict(src="Seventh Chords Lesson.html", lesson_only=True, drills="seventh-chords-first-steps.html", drills_name="Seventh Chords: First Steps", lesson="seventh-chords-lesson.html", lesson_title="Understanding Seventh Chords", lesson_desc="A step-by-step lesson on seventh chords: the five common kinds, the three less common ones (minor-major, augmented, augmented major), chord symbols, a step-by-step seventh-chord speller, and a routine for identifying them fast. Inversions and figures come in their own lesson.", data=["lesvis.js", "figlesson.js", "figsplit.js", "figsplit-sevenths.js"], title="Seventh Chords", desc="", modes=[], how=[]),
  dict(src="Inversions and Figures Lesson.html", lesson_only=True, drills="chord-figures-and-symbols.html", drills_name="Chord Figures and Symbols drills", lesson="inversions-and-figures-lesson.html", lesson_title="Understanding Inversions and Figures", lesson_desc="A step-by-step lesson on inversions of triads and seventh chords, figures from figured bass (6, 6-4; 7, 6-5, 4-3, 4-2), accidentals in figures, slash chords, and a routine for identifying any chord and its position fast. After Triads and Seventh Chords.", data=["lesvis.js", "figlesson.js", "figsplit.js", "figsplit-figures.js"], title="Inversions and Figures", desc="", modes=[], how=[]),
  dict(src="More About Intervals Lesson.html", lesson_only=True, drills="intervals.html", drills_name="Interval drills", lesson="more-about-intervals-lesson.html", lesson_title="Intervals", lesson_desc="Consonance and dissonance, melodic and harmonic intervals, half steps and 2nds, intervals between notes that aren't neighbors (Over the Rainbow), compound intervals and chord extensions, intervals above the tonic in major and minor scales, and inversion by the rule of nine. Use the arrow keys or the buttons to move between steps.", data=["lesvis.js", "intervals2.js", "intlab.js"], title="Intervals", desc="", modes=[], how=[]),
  dict(src="Progressions In Class.html", lesson_only=True, drills="harmonic-succession.html", drills_name="Harmonic Succession drills", lesson="chord-progressions-in-real-songs.html", lesson_title="Chord Progressions in Real Songs", lesson_desc="An in-class study: listen to Betty, Wild World, In Bloom, Fast Car and Prelude to a Kiss, discuss the questions, then open each analysis. Use the arrow keys or the buttons to move between songs.", data=["lesvis.js", "progstudy.js"], title="Chord Progressions in Real Songs", desc="", modes=[], how=[]),
  dict(src="Lead Sheets Lesson.html", lesson_only=True, drills="chord-figures-and-symbols.html", drills_name="Chord Figures and Symbols drills", lesson="lead-sheets-lesson.html", lesson_title="Understanding Lead Sheets", lesson_desc="How a lead sheet works: what it includes (melody, lyrics, chord symbols, key, form) and what it leaves to the players, and how each chord symbol marks a region of harmony. Example: Brother, Can You Spare a Dime? Use the arrow keys or the buttons to move between steps.", data=["lesvis.js", "dime.js", "leadsheets.js"], title="Lead Sheets", desc="", modes=[], how=[]),
  dict(src="Piano Accompaniment Lesson.html", lesson_only=True, drills="groove-maker.html", drills_name="Groove Maker", lesson="piano-accompaniment-lesson.html", lesson_title="Understanding Piano Accompaniment", lesson_desc="Turn chord symbols into a piano part: melody, harmony and bass in two hands; fitting notes in the hands; keeping chords in one register; block chords, boom-chuck, boom-chuck-chuck, boom-chuck in the left hand, stride, Alberti bass, broken chords and an active bass line, with settings of Brother, Can You Spare a Dime? Use the arrow keys or the buttons to move between steps.", data=["lesvis.js", "dime.js", "accomp.js"], title="Piano Accompaniment", desc="", modes=[], how=[]),
  dict(src="Extended and Altered Chords Lesson.html", lesson_only=True, drills="chord-extension-practicer.html", drills_name="Chord Extensions drills", lesson="extended-and-altered-chords-lesson.html", lesson_title="Understanding Extended and Altered Chords", lesson_desc="A step-by-step lesson: seventh chords, added-tone and sus chords, 9ths, 11ths and 13ths, altered tones, how to write a chord symbol, omissions and N.C., with notated chords to hear, and a chord-by-chord look at the intro of Wayne Shorter's Armageddon.", data=["lesvis.js", "extlesson.js"], title="Extended and Altered Chords", desc="", modes=[], how=[]),
  dict(src="Modulation Lesson.html", lesson_only=True, drills="modulation-trainer.html", drills_name="Key Modulation drills", lesson="modulation-lesson.html", lesson_title="Understanding Modulation", lesson_desc="A step-by-step lesson: modulation vs. tonicization, closely related keys, finding and labeling modulations, pivot chords (diatonic, chromatic, enharmonic), common-tone, sequential and chord-quality-shift modulations, direct modulation and turnarounds.", data=["lesvis.js", "modlesson.js"], title="Modulation", desc="", modes=[], how=[]),
  dict(src="Rhythm Notation Lesson.html", lesson_only=True, drills="rhythm-notation-trainer.html", drills_name="Rhythm Notation drills", lesson="rhythm-notation-lesson.html", lesson_title="Understanding Rhythm Notation", lesson_desc="A step-by-step lesson: showing the beat, common notation errors, beaming in simple and compound meter, ties and slurs, time signatures and bar lines, rhythm terms from syncopation to metric modulation, and notating lyrics.", data=["lesvis.js", "rhythmlesson.js"], title="Rhythm Notation", desc="", modes=[], how=[]),
  dict(src="Forms.html", drills="forms.html", lesson="forms-lesson.html", lesson_title="Understanding Musical Forms", lesson_desc="A step-by-step lesson: binary, rounded binary, ternary, strophic and 32-bar song forms; minuet and trio, rondo, through-composed, theme and variations and contrapuntal forms; sonata form; and the sections of popular songs, with listening examples.", data=["lesvis.js", "forms.js"], title="Musical Forms",
       desc="Name forms from their plans, review sonata form and other large forms, and identify the sections of popular songs.",
       modes=[("scheme", "Name the form", "AB · ABA · AABA…", "name a form from its plan"),
              ("sonata", "Sonata & more", "exposition · development…", "sonata form and other larger forms"),
              ("pop", "Song sections", "verse · chorus · bridge", "sections of popular songs")],
       how=["<b>Binary</b> ||: A :||: B :||; <b>rounded binary</b> ||: A :||: B A′ :||; <b>ternary</b> ABA; <b>strophic</b> AAA; <b>32-bar</b> AABA.",
            "<b>Rondo</b> ABACA(BA); <b>theme and variations</b> A A¹ A²…; <b>through-composed</b> ABCD…",
            "<b>Sonata:</b> (intro) – exposition – development – recapitulation – (coda).",
            "<b>Songs:</b> intro, verse, pre-chorus, chorus, post-chorus, link, bridge, outro."]),
  dict(src="Phrases.html", drills="phrases.html", lesson="phrases-lesson.html", lesson_title="Understanding Phrases and Phrase Combinations", lesson_desc="A step-by-step lesson: what a phrase is, divided and indivisible phrases, the sentence, periods (parallel, contrasting, progressive), phrase groups, three-phrase and double periods, with notated examples.", data=["lesvis.js", "phrases.js"], title="Phrases and Phrase Combinations",
       desc="Hear and see two-phrase passages and name how they combine, read phrase diagrams, and review phrase structure terms.",
       modes=[("staff", "On the staff", "periods · phrase groups", "name how two notated phrases combine"),
              ("diagram", "Diagrams", "open · weak · closed", "name a combination from its phrase diagram"),
              ("terms", "Terms", "sentence · period", "phrase structure terms")],
       how=["<b>Phrase:</b> a complete musical thought ending with a cadence; label a, a′, b.",
            "<b>Period:</b> antecedent (open or weak) + consequent (closed); parallel or contrasting, balanced or asymmetrical, possibly progressive.",
            "<b>Phrase group:</b> phrases that belong together without antecedent/consequent (for example, both closed).",
            "<b>Sentence:</b> presentation (idea + repetition) and continuation to a cadence."]),
  dict(src="Motive and Sequence.html", drills="motive-and-sequence.html", lesson="motive-and-sequence-lesson.html", lesson_title="Understanding Motive and Sequence", lesson_desc="A step-by-step lesson: what a motive is and how it's labeled, how motives change (transposition, inversion, retrograde, augmentation, diminution, fragmentation), and tonal, real, modified and modulating sequences, with notated examples in any key.", data=["lesvis.js", "motive.js"], title="Motive and Sequence",
       desc="Name how a motive is changed (transposed, inverted, reversed, augmented, fragmented…) and tell tonal, real and modified sequences apart.",
       modes=[("perm", "Motive changes", "permutations", "name how a motive is changed"),
              ("seq", "Sequences", "tonal · real · modified", "name the kind of sequence"),
              ("terms", "Terms", "concepts", "terms for motive and sequence")],
       how=["<b>Motive:</b> a short, distinctive idea, labeled x, y, z.",
            "<b>Transposition:</b> real (exact intervals) or tonal (in the key). <b>Inversion:</b> upside down. <b>Retrograde:</b> backwards.",
            "<b>Augmentation / diminution:</b> longer / shorter values. <b>Fragmentation:</b> part of the motive, developed on its own.",
            "<b>Sequence:</b> a pattern repeated higher or lower; tonal, real, mixed or modified; melodic and/or harmonic."]),
  dict(src="Pitch.html", drills="introduction-to-pitch.html", lesson="introduction-to-pitch-lesson.html", lesson_title="Pitch", lesson_desc="A step-by-step lesson with sound: frequency and hertz, octaves, ratios and cents, beats and the chorus effect, overtones and the harmonic series, Shepard tones and the tritone paradox, how pulses turn into pitch and polyrhythms into intervals (a listening game), the dyads of touch-tone dialing (a keypad to play), absolute and relative pitch, how voices and instruments make pitch, and synthesis.", data=["lesvis.js", "pitch.js"], title="Pitch",
       desc="Work with frequencies and ratios, the harmonic series, pulses that become pitches, and the facts of how pitch is heard, sung, played and synthesized.",
       modes=[("freq", "Frequency", "Hz · octaves · ratios", "frequencies, octaves and interval ratios"),
              ("series", "Harmonic series", "partials", "the harmonic series"),
              ("pulse", "Pulses", "rhythm into pitch", "pulse streams that become intervals"),
              ("facts", "How pitch works", "voice · instruments · synths", "absolute and relative pitch, sound production and synthesis")],
       how=["<b>Octave</b> = frequency ×2. <b>3:2</b> = P5, <b>4:3</b> = P4, <b>5:4</b> = M3, <b>6:5</b> = m3.",
            "<b>Harmonic series</b> on C2: C2 C3 G3 C4 E4 G4 B♭4 C5 …; partial n = n × the fundamental.",
            "<b>Pulses</b> faster than about 20 per second fuse into pitch; a polyrhythm's ratio becomes an interval.",
            "<b>A4 = 440 Hz</b>; MIDI 69 = A4, 60 = middle C."]),
  dict(src="Music Software.html", drills="music-software.html", lesson="music-software-lesson.html", lesson_title="About Music Software", lesson_desc="A step-by-step lesson: how sound becomes digital audio (sample rate, bit depth, formats), MIDI, the digital audio workstation with a playable MIDI keyboard, mixer, synthesizer and drum machine, notation software, recording, editing and pitch correction (with a simulator), mixing, and mastering (with a mastering chain to try).", data=["lesvis.js", "software.js"], title="Music Software",
       desc="Digital audio numbers, DAW concepts, synthesizers and MIDI, and notation and production software.",
       modes=[("audio", "Digital audio", "sample rate · bits", "digital audio"),
              ("daw", "The DAW", "tracks · mixer", "digital audio workstations"),
              ("synth", "Synths & MIDI", "oscillators · ADSR", "synthesizers and MIDI"),
              ("nota", "Notation & production", "scores · plug-ins", "notation and production software")],
       how=["<b>Sample rate</b> ÷ 2 = highest recordable frequency; <b>bit depth</b> ≈ 6 dB per bit.",
            "<b>MIDI</b> is performance data, not sound: notes 0–127, middle C = 60.",
            "<b>Synth</b>: oscillator → filter → amplifier, shaped by envelopes (ADSR) and LFOs."]),
  dict(src="Composition.html", drills="composition.html", lesson="composition-lesson.html", lesson_title="Understanding Composition", lesson_desc="A step-by-step lesson: where musical ideas come from, developing a motive, unity and variety in form, building a song intro in layers (accumulation), types of endings, choosing a musical language, and the craft of drafting and revising.", data="composition.js", title="Composition",
       desc="Sources of ideas, motivic development, form, building in layers, texture and the process of drafting and revising.",
       modes=[("ideas", "Ideas", "starting points", "finding ideas"),
              ("develop", "Development", "motives", "developing material"),
              ("form", "Form", "unity · variety", "form"),
              ("layers", "Layers", "accumulation", "building in layers"),
              ("craft", "Craft", "revising", "craft and process")],
       how=["<b>Develop</b> a few ideas: sequence, inversion, retrograde, augmentation, fragmentation.",
            "<b>Form</b> balances repetition and contrast; contrast several elements at once.",
            "<b>Draft the whole piece</b>, then revise; get feedback from performers."]),
  dict(src="Improvisation.html", drills="improvisation.html", lesson="improvisation-lesson.html", lesson_title="Understanding Improvisation", lesson_desc="A step-by-step lesson: what improvisation is, starting simply, pentatonic and blues scales, playing over chord changes with target notes, guide tones and modes, improvising traditions around the world, thirteen approaches with recordings to hear (bebop, collective improvisation, modal jazz, free jazz, game pieces, gospel preaching chords, raga, taqsim, classical improvisation, solo concerts, free improvisation and deep listening, freestyle rap, jam bands), and how to practice.", data=["lesvis.js", "improvisation.js"], title="Improvisation",
       desc="Foundations of improvising, chord–scale relationships and guide tones, traditions of improvisation, and practice strategies.",
       modes=[("found", "Foundations", "phrasing · ideas", "improvising foundations"),
              ("harm", "Over harmony", "modes · guide tones", "playing over chords"),
              ("trad", "Traditions", "jazz · raga · Baroque", "improvising traditions"),
              ("prac", "Practice", "habits", "how to practice")],
       how=["<b>Guide tones</b> = 3rd and 7th of each chord.",
            "<b>Modes in major</b>: I Ionian, ii Dorian, iii Phrygian, IV Lydian, V Mixolydian, vi Aeolian, vii Locrian.",
            "<b>Blues scale</b> = minor pentatonic + ♭5."]),
  dict(src="Collaboration.html", drills="collaboration.html", lesson="collaboration-lesson.html", lesson_title="Understanding Musical Collaboration", lesson_desc="A step-by-step lesson: kinds of musical collaboration, agreeing on roles and decisions, giving useful feedback, rehearsals, sessions and shared files, and credit, splits and agreements.", data=["lesvis.js", "collaboration.js"], title="Collaboration",
       desc="Roles, communication, rehearsal and file workflows, and credit, splits and agreements in musical collaboration.",
       modes=[("roles", "Roles", "who does what", "roles in collaboration"),
              ("comm", "Communication", "feedback", "communication"),
              ("proc", "Process", "rehearsals · files", "rehearsals, sessions and files"),
              ("biz", "Credit", "splits · rights", "credit and agreements")],
       how=["<b>Agree early</b>: roles, final say, schedule, credit and money.",
            "<b>Feedback</b>: where + what + a suggestion.",
            "<b>Split sheets</b> record songwriting shares; register them with a PRO."]),
  dict(src="Lyrics.html", drills="lyrics.html", lesson="lyrics-lesson.html", lesson_title="Understanding Lyrics", lesson_desc="A step-by-step lesson: lyrics as sound, kinds of rhyme and rhyme schemes, prosody and word painting, song form and the hook, meaning and point of view, a checklist for analyzing lyrics musically, and whether lyrics or music come first.", data="lyrics.js", title="Lyrics",
       desc="Rhyme types, word stress and prosody, song form and hooks, and the ways songwriters combine words and music.",
       modes=[("sound", "Sound & rhyme", "rhyme types", "rhyme and sound"),
              ("prosody", "Prosody", "stress · setting", "prosody"),
              ("form", "Song form", "verse · chorus · hook", "song form"),
              ("first", "Which first?", "words or music", "writing process")],
       how=["<b>Rhyme</b>: perfect, two-syllable, slant, internal, eye.",
            "<b>Prosody</b>: stressed syllables on strong beats, long or high notes.",
            "<b>Hook</b>: the title, usually first or last line of the chorus."]),
  dict(src="Articulation and Phrasing.html", drills="articulation-and-phrasing.html", lesson="articulation-and-phrasing-lesson.html", lesson_title="Understanding Articulation, Dynamics and Phrasing", lesson_desc="A step-by-step lesson: articulation marks, dynamics, slurs, ties and phrase marks, shaping a phrase, and text setting: word stress and the beat, long notes on stressed syllables, and stresses pushed ahead of the beat, with a syllable-placement tool to hear the difference.", data=["lesvis.js", "artic.js"], title="Articulation and Phrasing",
       desc="Articulation marks, dynamics, slurs and ties, phrase shape, and where the stressed syllables of a lyric go.",
       modes=[("marks", "Marks", "staccato · accent", "articulation marks"),
              ("dyn", "Dynamics", "p · f · hairpins", "dynamics"),
              ("phrase", "Curves", "slur · tie · phrase", "slurs and phrases"),
              ("stress", "Word stress", "beat · length · push", "text setting"),
              ("shape", "Shape", "goal · breath", "phrase shape")],
       how=["<b>Articulation</b>: staccato short, tenuto full, accent stronger, marcato heavy, fermata held.",
            "<b>Dynamics</b>: pp p mp mf f ff, soft to loud; &lt; louder, &gt; softer; sfz one strong note.",
            "<b>Curves</b>: tie = same pitch; slur = different pitches; phrase mark = grouping.",
            "<b>Text setting</b>: stressed syllables on strong beats, long notes, or pushed early and held."]),
  dict(src="Musical Expectation.html", drills="musical-expectation.html", lesson="musical-expectation-lesson.html", lesson_title="Understanding Musical Expectation", lesson_desc="A step-by-step lesson on how listeners predict what comes next: the pulse, rhythmic patterns, hearing the key, melodic tendencies, sequences, phrase lengths and cadences, with rhyme as the running comparison, a pattern maker and a guess-the-next-note game.", data="expect.js", title="Musical Expectation",
       desc="How listeners predict what comes next in music: pulse, patterns, key, melodic tendencies, sequences and phrases.",
       modes=[("next", "Next note", "proximity · tonic", "what comes next"),
              ("hearkey", "Key", "which note is home?", "hearing the key"),
              ("pattern", "Patterns", "repeat · break · phrase", "patterns and phrases"),
              ("ideas", "Ideas", "Meyer · Huron · tendencies", "ideas and tendencies")],
       how=["<b>Next note</b>: steps are likelier than leaps; steps keep going; leaps turn back; the leading tone goes to the tonic.",
            "<b>Key</b>: the tonic fits best, then the 5th and 3rd; long, frequent and final notes point to it.",
            "<b>Patterns</b>: repetition sets up an expectation; the change is what you notice.",
            "<b>Ideas</b>: Meyer, Huron, statistical learning, entrainment, the tonal hierarchy."]),
  dict(src="Conducting.html", drills="conducting.html", lesson="conducting-lesson.html", lesson_title="What a Conductor Does", lesson_desc="A step-by-step lesson on conducting: preparation, ictus and rebound, beat patterns, fermatas and cutoffs, expressive gesture, leading an ensemble, choral and instrumental conductors, film scoring sessions and jazz bands, with an animated baton and a chorale you conduct yourself.", data=["lesvis.js", "conduct.js"], title="Conducting",
       desc="Beat patterns, preparation and cutoffs, fermatas, expressive gesture, and how conductors work with choirs, orchestras, film sessions and jazz bands.",
       modes=[("pattern", "Patterns", "2 · 3 · 4 · 5 · 6", "beat patterns"),
              ("gesture", "Gesture", "prep · ictus · fermata", "conducting gestures"),
              ("settings", "Settings", "choir · film · jazz", "conducting settings")],
       how=["<b>Patterns</b>: beat 1 goes down, the last beat up; in 4, down, in, out, up.",
            "<b>Gesture</b>: preparation, ictus, rebound; size shows dynamics, style shows articulation.",
            "<b>Settings</b>: choral conductors, film sessions (click, streamers, punches) and jazz band leaders."]),
  dict(src="Harmonization.html", drills="harmonization.html", lesson="harmonization-lesson.html", lesson_title="Understanding Harmonization", lesson_desc="A step-by-step lesson on writing a melody over chords and choosing chords for a melody: chord tones and non-chord tones, the two-in-a-row guideline, triads and seventh chords, secondary dominants and borrowed chords, and the melodic/harmonic divorce, with a harmonization lab that checks your work as you go.", data=["lesvis.js", "harmonize.js"], title="Harmonization",
       desc="Write a melody over chords, choose chords for a melody: chord tones, non-chord tones, seventh chords, chromatic chords and the melodic/harmonic divorce.",
       modes=[("fit", "Which chord?", "melody notes → chord", "which chord fits"),
              ("nct", "Non-chord tones", "PT · NT · APP · ET", "non-chord tones"),
              ("chrom", "Chromatic", "V/x · borrowed · ♭II", "chromatic chords"),
              ("ideas", "Ideas", "guidelines · divorce", "harmonizing ideas")],
       how=["<b>Which chord?</b>: find the chord that contains every melody note.",
            "<b>Non-chord tones</b>: passing and neighbor tones move by step; an appoggiatura is reached by leap; an escape tone leaves by leap.",
            "<b>Chromatic</b>: secondary dominants and borrowed chords bring a note from outside the key; the melody must agree.",
            "<b>Ideas</b>: no more than two non-chord tones in a row; the melodic/harmonic divorce (Temperley, Nobile)."]),
  dict(src="Pitch Sets.html", drills="pitch-sets.html", lesson="pitch-sets-lesson.html", lesson_title="Composing with Pitch Sets", lesson_desc="A step-by-step lesson for composers: why build music from pitch sets, pitch classes as numbers, transposition and inversion, the twelve trichords and their names, set 3-3 in Bartók's String Quartet No. 2, and writing melodies and chords from a set.", data=["lesvis.js", "pitchsets.js"], title="Pitch Sets",
       desc="Pitch-class numbers, transposing and inverting sets, naming trichords (3-3, 3-11…), and the ideas composers use to build music from pitch sets.",
       modes=[("pc", "Pitch classes", "C = 0 … B = 11", "pitch-class numbers"),
              ("tn", "Transpose & invert", "Tn · I", "transpose and invert pitch sets"),
              ("name", "Name the set", "prime form · Forte", "name trichord set classes"),
              ("concept", "Concepts", "sets for composers", "pitch-set concepts")],
       how=["<b>Pitch classes:</b> C = 0, C♯/D♭ = 1 … B = 11. Count on a 12-hour clock.",
            "<b>Transpose:</b> add n to every number. <b>Invert:</b> 12 − x, then transpose.",
            "<b>Name it:</b> find the most compact form starting on 0 (try the inversion): (014) = 3-3."]),
  dict(src="Contemporary Rhythm.html", drills="contemporary-rhythm.html", lesson="contemporary-rhythm-lesson.html", lesson_title="Contemporary Rhythmic Approaches", lesson_desc="A step-by-step lesson for composers: loosely coordinated and unmeasured music, propulsive beats, swing and uneven eighths, unbalanced and changing meters, metric modulation with a calculator, additive rhythm, and polyrhythm, polymeter and layered ostinati, with pieces by Messiaen, Reich, Stravinsky, the Beatles, Carter, Ives and others.", data=["lesvis.js", "contemprhythm.js"], title="Contemporary Rhythm",
       desc="Unbalanced and changing meters, metric modulation, additive rhythm and polyrhythm, with the pieces that use them.",
       modes=[("meter", "Meters", "5/8 · 7/8 · groupings", "unbalanced meters and groupings"),
              ("mod", "Metric modulation", "new tempo", "calculate metric modulations"),
              ("poly", "Polyrhythm", "tuplets · ostinati", "polyrhythms and layered ostinati"),
              ("concept", "Approaches", "pieces and ideas", "rhythmic approaches and pieces")],
       how=["<b>Unbalanced meters:</b> 5/8 = 2+3 or 3+2; 7/8 = 2+2+3, 2+3+2 or 3+2+2.",
            "<b>Metric modulation:</b> new tempo = old tempo × (new value ÷ old value), values in quarter notes.",
            "<b>Layered ostinati</b> realign after the least common multiple of their lengths."]),
  dict(src="Minimalism and Ambient.html", drills="minimalism-and-ambient.html", lesson="minimalism-and-ambient-lesson.html", lesson_title="Understanding Minimalist and Ambient Music", lesson_desc="A step-by-step lesson: what minimalism is, cells, additive process, phasing and close canon, layering and texture, drones, static harmony and tintinnabuli, ambient music, the two generations of minimalists with a listening list, and five decisions for writing your own minimalist piece.", data="minimal.js", title="Minimalism and Ambient",
       desc="Phasing, additive process, loops, drones, tintinnabuli, ambient and generative techniques, and the composers associated with them.",
       modes=[("proc", "Process", "phasing · additive", "process techniques"),
              ("harm", "Harmony", "drones · tintinnabuli", "harmony and listening"),
              ("amb", "Ambient", "loops · generative", "ambient techniques"),
              ("people", "Composers", "who’s who", "composers")],
       how=["<b>Phasing</b>: identical patterns shift out of alignment and back.",
            "<b>Additive</b>: 1; 1 2; 1 2 3… Loops of lengths a and b realign after their least common multiple.",
            "<b>Tintinnabuli</b>: stepwise melody + a voice on one triad."]),
  dict(src="Pop Production.html", drills="pop-production.html", lesson="pop-production-lesson.html", lesson_title="How Popular Music Is Produced", lesson_desc="A step-by-step lesson: meet the team behind a record, role by role: songwriter, lyricist and topliner, artist, producer, hip-hop beatmaker (and samples), session musicians, and recording, mix and mastering engineers.", data="popprod.js", title="Pop Production",
       desc="Production roles, stages, mixing tools (with compressor and delay-time calculations) and workflows from bedroom producers to songwriting camps.",
       modes=[("roles", "Roles", "producer · engineer", "production roles"),
              ("stages", "Stages", "track · mix · master", "stages of production"),
              ("tools", "Tools", "EQ · compression", "production tools"),
              ("flows", "Workflows", "teams · solo", "ways of working")],
       how=["<b>Stages</b>: write → pre-produce → track → edit → mix → master → release.",
            "<b>Compression</b>: over the threshold ÷ ratio. <b>Delay</b>: quarter note = 60,000 ÷ BPM ms.",
            "<b>Track and topline</b>: producer makes the track; topliners write melody and lyrics."]),
  dict(src="Film and Game Scoring.html", drills="film-and-game-scoring.html", lesson="film-and-game-scoring-lesson.html", lesson_title="Understanding Film and Game Scoring", lesson_desc="A step-by-step lesson: what film music does, the scoring process from temp track to dubbing, syncing to picture with timecode and hit points, adaptive music for games, and the music team.", data=["lesvis.js", "scoring.js"], title="Film and Game Scoring",
       desc="Film music functions, the scoring process, sync calculations (tempo to hit points, frames per beat), adaptive game music and the people involved.",
       modes=[("film", "Film music", "functions · terms", "film music"),
              ("sync", "Sync", "timecode · hits", "syncing to picture"),
              ("game", "Games", "adaptive music", "game music"),
              ("team", "Team", "who does what", "the music team")],
       how=["<b>Tempo to hit</b> = beats × 60 ÷ seconds.",
            "<b>Frames per beat</b> = fps × 60 ÷ BPM. Film 24 fps; PAL 25; NTSC 29.97.",
            "<b>Games</b>: loops, horizontal re-sequencing, vertical layering, stingers."]),
  dict(src="Distribution and Rights.html", drills="music-distribution-and-rights.html", lesson="music-distribution-and-rights-lesson.html", lesson_title="Understanding Music Distribution and Rights", lesson_desc="A step-by-step lesson: the two copyrights in every recorded song, how music reaches listeners, royalties, releasing your own music worldwide, promoting it, what record labels do, licensing covers and samples, and what happens when music is used without permission. US-focused general information, not legal advice.", data=["lesvis.js", "distribution.js"], title="Music Distribution and Rights",
       desc="Distribution channels, releasing and promoting music, record labels, covers and samples, and copyrights, licenses and royalties.",
       modes=[("dist", "Distribution", "streaming · physical", "distribution"),
              ("diy", "DIY & labels", "release · promote", "releasing and promoting your own music, and record labels"),
              ("arr", "Arrangements", "covers · PD", "arrangements and covers"),
              ("rights", "Rights", "licenses · royalties", "rights and royalties")],
       how=["<b>Two copyrights</b>: composition (ISWC) and recording (ISRC).",
            "<b>US royalties</b>: PROs (performance), The MLC (mechanical), SoundExchange (digital recording performance), sync.",
            "General information, not legal advice."]),
  dict(src="Intervals.html", drills="intervals.html", lesson="intervals-what-why-how.html", lesson_title="Intervals: Introduction", lesson_desc="", data=["lesvis.js", "intervals.js"], title="Intervals", quiz="intervals-quiz.html",   # lesson + quiz pages are build/pages
       drills_name="Interval drills",
       desc="Name intervals on the staff, write a note a given interval above or below, and count half steps. Open the keyboard to count on it and hear the notes.",
       modes=[("name", "Name it", "number · quality", "name the interval"),
              ("note", "Write the note", "above or below", "write the note a given interval above or below"),
              ("semis", "Half steps", "count 1–12", "count half steps")],
       how=["<b>Number</b>: count letter names, including both notes (C up to E = C D E = a 3rd).",
            "<b>Quality</b>: count half steps. Major 3rd = 4, perfect 5th = 7, octave = 12.",
            "Spelling matters: a 3rd always spans three letters, so C–E♭ is a minor 3rd but C–D♯ is an augmented 2nd."]),
  dict(src="Scales.html", drills="major-and-minor-scales.html", lesson="major-and-minor-scales-lesson.html", lesson_title="Understanding Major and Minor Scales", lesson_desc="A step-by-step lesson: what major and minor scales are, half and whole steps, the major scale, why we use key signatures and how to read them, the circle of fifths, natural, harmonic and melodic minor and why they differ, and solfège in major and minor (do-based and la-based minor, movable and fixed do).", data=["lesvis.js", "scales.js"], title="Major and Minor Scales",
       desc="Spell and identify major and minor scales, read key signatures, find relative and parallel keys, and know why each scale and key signature works the way it does.",
       modes=[("spell", "Spell the scale", "major · minor", "spell a major or minor scale"),
              ("type", "Name the scale", "on the staff", "name the kind of scale"),
              ("keysig", "Key signatures", "sharps · flats", "read and recall key signatures"),
              ("relpar", "Relative and parallel", "keys", "relative and parallel keys"),
              ("steps", "Steps", "W · H", "whole and half steps in scales"),
              ("why", "Why it works", "reasons", "why key signatures and minor scales work as they do")],
       how=["<b>Major:</b> W W H W W W H. <b>Natural minor:</b> W H W W H W W.",
            "<b>Harmonic minor</b> raises 7̂ (a leading tone); <b>melodic minor</b> raises 6̂ and 7̂ going up.",
            "<b>Key signatures</b> write a key's sharps or flats once, for every octave: sharps F C G D A E B, flats B E A D G C F.",
            "<b>Relative</b> keys share a key signature (C major, A minor); <b>parallel</b> keys share a tonic (C major, C minor)."]),
  dict(src="Keys and Scale Degrees.html", drills="keys-and-scale-degrees.html", lesson="keys-and-scale-degrees-lesson.html", lesson_title="Understanding Keys, Scale Degrees and Tendency Tones", lesson_desc="A step-by-step lesson: scale-degree names and numbers, the subtonic and leading tone, stable and tendency tones and how they resolve, chromatic tendencies, and how to tell a key from its relative major or minor.", data=["lesvis.js", "keys.js"], title="Keys, Scale Degrees and Tendency Tones",
       desc="Name scale degrees and their pitches in any key, resolve tendency tones, and decide whether a passage is in a major key or its relative minor.",
       modes=[("pitch", "Name the pitch", "degree → note", "name the pitch of a scale degree"),
              ("name", "Name the degree", "note → degree", "name the scale degree of a pitch"),
              ("tend", "Tendency tones", "where do they go?", "stable tones and how tendency tones resolve"),
              ("key", "Which key?", "major or relative minor", "decide the key of a passage"),
              ("concepts", "Concepts", "terms", "concepts of keys and tendency tones")],
       how=["<b>Degrees:</b> tonic, supertonic, mediant, subdominant, dominant, submediant, leading tone (raised 7̂) / subtonic (♭7̂ in minor).",
            "<b>Stable tones:</b> 1̂, 3̂, 5̂. <b>Tendencies:</b> 7̂ → 1̂, 4̂ → 3̂, chordal 7ths down, minor 6̂ → 5̂.",
            "<b>Chromatic tones</b> move in the direction of their inflection: raised up, lowered down.",
            "<b>Which key?</b> Check the ending (cadence), the beginning, V–I motion and a raised leading tone."]),
  dict(src="Part-Writing.html", drills="part-writing.html", lesson="part-writing-lesson.html", lesson_title="Understanding Part-Writing", lesson_desc="A step-by-step lesson: melodic principles, spacing and doubling, tendency tones, parallel and direct 5ths and octaves, connecting root-position triads, the five ways to resolve V⁷, V⁷ in inversion and vii°⁷, with four-voice examples in any key.", data=["lesvis.js", "partwriting.js"], title="Part-Writing",
       desc="Find the error in four-voice writing, choose doublings, resolve tendency tones, recognize the ways to resolve V⁷, and review the principles.",
       modes=[("error", "Find the error", "parallels · doubling · resolution", "find the part-writing error"),
              ("dtend", "Doubling & tendency tones", "which note? · 7̂ · 4̂ · 7ths", "choose which note to double and resolve tendency tones"),
              ("v7", "Resolving V⁷", "five ways", "recognize how a V7 to I resolution is written"),
              ("princ", "Principles", "rules", "part-writing principles and techniques")],
       how=["<b>Move each voice to the nearest chord tone</b>, favoring contrary motion.",
            "<b>Double</b> the root in root position; not the bass in first inversion; the bass in second inversion. Never double 7̂.",
            "<b>Resolve</b> 7̂ up to 8̂, 4̂ down to 3̂, and chordal 7ths down by step.",
            "<b>Avoid</b> parallel and consecutive P5s and P8s, direct 5ths/8ves in the outer voices, crossing, and gaps over an octave between upper voices."]),
  dict(src="Timbre.html", drills="timbre.html", lesson="timbre-lesson.html", lesson_title="Understanding Timbre", lesson_desc="A step-by-step lesson with sound: what timbre is, waveforms and spectra, building a timbre from partials, envelopes and attacks, brightness and filters, formants and vowels, noise and inharmonic sounds, timbre in performance, and combining timbres.", data=["lesvis.js", "timbre.js"], title="Timbre",
       drills_name="Timbre drills",
       desc="Identify waveforms, brightness and envelopes by ear, and review how timbre works.",
       modes=[("wave", "Waveforms", "sine · square · saw", "waveforms by ear"),
              ("bright", "Brightness and envelopes", "bright or dark · attack and decay", "brightness and envelopes by ear"),
              ("concepts", "Concepts", "facts", "concepts")],
       how=["<b>Spectrum</b>: which partials sound and how strongly (sawtooth: all; square: odd; sine: none).",
            "<b>Envelope</b>: attack, decay, sustain, release; the attack carries much of an instrument's identity.",
            "<b>Formants</b>: fixed resonances; they make vowels.",
            "These sounds are simple synthesized models, not recordings."]),
  dict(src="Texture.html", drills="texture.html", lesson="texture-lesson.html", lesson_title="Understanding Texture", lesson_desc="A step-by-step lesson with sound: a texture builder, monophony, heterophony, homophony (chordal and melody-and-accompaniment), polyphony (imitative and free), and density, layers and texture in popular music.", data=["lesvis.js", "texture.js"], title="Texture",
       drills_name="Texture drills",
       desc="Identify textures by ear in freshly generated examples, and from descriptions and definitions.",
       modes=[("listen", "Listen", "by ear", "textures by ear"),
              ("describe", "Describe and define", "scenarios · terms", "textures from descriptions, and texture vocabulary")],
       how=["<b>Monophony</b>: one line. <b>Heterophony</b>: variants of one line at once.",
            "<b>Homophony</b>: melody + accompaniment, or block chords. <b>Polyphony</b>: independent lines.",
            "Each listening example is generated fresh."]),
  dict(src="Roman Numerals.html", drills="roman-numerals.html", lesson="roman-numeral-analysis-lesson.html", lesson_title="Introduction to Roman Numeral Analysis", lesson_desc="A step-by-step lesson with four-voice examples in any key: what Roman numerals show, why we use them, inversions and seventh chords, two ways to label minor keys (III, VI, VII or ♭III, ♭VI, ♭VII), why numerals stay the same under transposition, borrowed and applied chords, other chromatic labels, pop and jazz conventions, and the Nashville Number System.", data=["lesvis.js", "romans.js"], title="Roman Numerals",
       drills_name="Roman numeral drills",
       desc="Name and build chords from Roman numerals in major and minor, label chromatic chords, compare the two minor-key systems, and transpose progressions.",
       modes=[("name", "Name the chord", "symbol → numeral", "naming diatonic chords"),
              ("build", "Build the chord", "numeral → symbol", "building diatonic chords"),
              ("minor", "Numerals in minor", "III or ♭III", "the two minor-key systems"),
              ("chrom", "Chromatic numerals", "♭VI · ♭VII", "borrowed chords and the Neapolitan"),
              ("trans", "Transposition", "same numerals", "transposing progressions"),
              ("concepts", "Concepts", "facts", "concepts")],
       how=["<b>Uppercase</b> = major, <b>lowercase</b> = minor, <b>°</b> diminished, <b>+</b> augmented.",
            "<b>Figures</b>: ⁶ and ⁶₄ for triad inversions; ⁷, ⁶₅, ⁴₃, ⁴₂ for seventh chords.",
            "<b>♭ / ♯ before the numeral</b>: root lowered or raised from the major scale.",
            "<b>Transposing</b> never changes the numerals."]),
  dict(src="Harmonic Succession.html", drills="harmonic-succession.html", lesson="harmonic-succession-lesson.html", lesson_title="Understanding Harmonic Succession", lesson_desc="A step-by-step lesson: tonic, pre-dominant and dominant functions, the progression chart, the phrase model, circle progressions, retrogressions and chord streams, and how to tell structural chords from embellishing ones, with four-voice examples in any key.", data=["lesvis.js", "harmsucc.js"], title="Harmonic Succession",
       desc="Chord functions, progression vs. retrogression, the phrase model, embellishing chords, and circle progressions, retrogressions and chord streams.",
       modes=[("func", "Function", "T · PD · D", "name a chord's function"),
              ("prog", "Progression?", "or retrogression", "decide whether two chords progress or retrogress"),
              ("area", "Phrase model", "which area?", "find the phrase-model area of a highlighted chord"),
              ("embel", "Embellishing", "passing · neighbor · pedal", "name the embellishing chord"),
              ("pattern", "Patterns", "circle · stream · retro", "name the kind of harmonic succession"),
              ("concepts", "Concepts", "terms", "concepts of harmonic succession")],
       how=["<b>Functions:</b> tonic (I), pre-dominant (IV, ii), dominant (V, vii°). T → PD → D → T.",
            "<b>Chart:</b> iii → vi → IV/ii → V/vii° → I; I goes anywhere. Exceptions: IV–I, vi–V.",
            "<b>Retrogression</b> moves backwards (V–IV, ii–vi, ♭VII–IV–I); a <b>chord stream</b> follows a stepwise bass.",
            "<b>Embellishing chords</b> are harmonized non-chord tones: passing, neighbor, arpeggiating, pedal (incl. the cadential ⁶₄)."]),
  dict(src="Cadences.html", drills="cadences.html", lesson="cadences-lesson.html", lesson_title="Understanding Cadences", lesson_desc="A step-by-step lesson: perfect and imperfect authentic, half, plagal, plagal half, deceptive and secondary half cadences, degrees of closure, where cadences fall in the phrase, open cadences ending on other chords (IV, ♭VII, ♭VI, II, iv, Vsus4), elision and turnarounds, taught through “Auld Lang Syne,” “America the Beautiful” and Bob Dylan's “Don't Think Twice, It's All Right.”", data=["lesvis.js", "cadences.js"], title="Cadences",
       desc="Name cadences on the staff and by ear, read them from chord symbols, name open cadences that end on IV, ♭VII, ♭VI and other chords, tell where cadences happen, and judge how open or closed each one sounds.",
       modes=[("staff", "Name it", "PAC · IAC · HC · PC · DC", "name the cadence in a four-voice phrase"),
              ("hear", "Hear it", "listen", "name the cadence by ear"),
              ("symbols", "Lead sheet", "chord symbols", "name the cadence from chord symbols"),
              ("pop", "Open cadences", "IV · ♭VII · ♭VI…", "open cadences ending on chords other than I or V"),
              ("where", "Where cadences happen", "phrase endings", "cadences only at phrase endings, and where they fall in the bar"),
              ("terms", "Closure", "open · weak · closed", "degrees of closure and cadence terms")],
       how=["<b>Authentic:</b> V(⁷)–I. <b>Perfect</b> (PAC) = both root position, tonic in the soprano; otherwise <b>imperfect</b> (IAC).",
            "<b>Half (HC):</b> ends on V. <b>Plagal half (PHC):</b> ends on IV.",
            "<b>Plagal (PC):</b> IV–I. <b>Deceptive (DC):</b> V–vi (a tonic substitute).",
            "<b>Closure:</b> open = half cadences; weak = DC, IAC; closed = PAC, PC.",
            "<b>Only at phrase endings:</b> a V–I inside a phrase isn't a cadence. Besides V, an open cadence can end on IV, ♭VII, ♭VI, II, iv or Vsus4."]),
  dict(src="Non-Chord Tones.html", drills="non-chord-tones.html", lesson="non-chord-tones-lesson.html", lesson_title="Understanding Non-Chord Tones", lesson_desc="Non-chord tones are the notes that don't belong to the chord sounding at that moment: passing tones, neighbors, appoggiaturas, suspensions and more. Step through the lesson, compare the techniques, and find how they are applied in musical examples. Use the arrow keys or the buttons to move between steps.", data=["lesvis.js", "nct.js"], title="Non-Chord Tones",
       desc="Name the circled non-chord tone, find the dissonance in a melody, label suspension figures, review how each type is approached and left, find and name every non-chord tone in real music (Mozart, Haydn, Tchaikovsky, “You Are My Sunshine,” “A Whole New World,” “I Wish I Knew How It Would Feel to Be Free,” “God Bless the Child”), and complete the chart.",
       modes=[("name", "Name it", "PT · NT · APP · SUS…", "name the circled non-chord tone"),
              ("find", "Find it", "which note?", "find the non-chord tone in a melody"),
              ("sus", "Suspensions", "4-3 · 7-6 · 9-8 · 2-3", "label suspension figures"),
              ("def", "Definitions", "approach · resolution", "how each non-chord tone is approached and left"),
              ("chart", "The chart", "fill in the blanks", "complete the non-chord-tone chart"),
              ("real", "Real music ▾", "choose a piece", "find and name non-chord tones in real music")],
       how=["<b>Spell each chord</b> and compare the melody notes to it; notes outside the chord are non-chord tones (dissonances).",
            "<b>Step–step:</b> same direction = passing tone (PT); back again = neighbor tone (NT).",
            "<b>Leap–step</b> = appoggiatura (APP); <b>step–leap</b> = escape tone (ET).",
            "<b>Held over</b> then down a step = suspension (SUS); up a step = retardation (RET). <b>Early</b> = anticipation (ANT)."]),
  dict(src="Secondary Function Chords.html", drills="secondary-function-chords.html", lesson="secondary-function-chords-lesson.html", lesson_title="Understanding Secondary Function Chords", lesson_desc="A step-by-step lesson in three parts: how to read any secondary chord (name it, read its quality, find its target), then secondary dominants and secondary leading-tone chords, with examples from real music and examples to play in any key, and three build-it-yourself toys: raise a 3rd to make a secondary dominant, raise a root to make a secondary leading-tone chord. Advanced Tonicization continues from here.", data=["lesvis.js", "secondary.js"], title="Secondary Function Chords",
       desc="Tell secondary dominants, secondary leading-tone chords and secondary pre-dominants apart: name the chord, read its quality, find its target and write the Roman numeral.",
       modes=[("func", "Function", "dominant · leading-tone · pre-dominant", "what kind of secondary chord is it?"),
              ("label", "Label it", "chord symbol → Roman numeral", "write the full Roman numeral for a chord symbol"),
              ("staff", "On the staff", "find the target", "label the highlighted chord in a progression"),
              ("spell", "Spell it", "Roman numeral → chord", "choose the chord a Roman numeral stands for")],
       how=["<b>Name the chord</b> (stack the notes in thirds; slash = bass note).",
            "<b>Read its quality:</b> major or 7 (dom7) → secondary dominant; °7 → secondary leading-tone; minor or ø7 → secondary pre-dominant.",
            "<b>Find its target:</b> dominant → a P4 above the root; leading-tone → a m2 above; pre-dominant → a M2 below.",
            "<b>Add the figures</b> for inversions: 6, 6/4 for triads; 7, 6/5, 4/3, 4/2 for seventh chords."]),
  dict(src="Advanced Tonicization Lesson.html", lesson_only=True, drills="secondary-function-chords.html", drills_name="Secondary Function Chords drills", lesson="advanced-tonicization-lesson.html", lesson_title="Understanding Advanced Tonicization", lesson_desc="A step-by-step lesson that continues Secondary Function Chords: common-tone diminished 7ths, secondary pre-dominants (ii–V of another chord), chains of tonicizations, and tonicizing chromatic chords such as ♭VI, ♭VII, ♭III and the Neapolitan ♭II, with examples from real music and examples to play in any key.", data=["lesvis.js", "secondary.js", "secondary2.js"], title="Advanced Tonicization", desc="", modes=[], how=[]),
  dict(src="Neapolitan Chord.html", drills="neapolitan-chord.html", lesson="neapolitan-chord-lesson.html", lesson_title="Understanding the Neapolitan Chord", lesson_desc="Part 2 of 5 on chromatic chords: the Neapolitan (♭II), a major chord on the lowered 2nd degree. Spell it in any key, voice it in first inversion, see where it goes, and tell it from look-alike chords.", data=["lesvis.js", "chr-nea.js", "mixture.js", "neapolitan.js", "aug6.js", "mediant.js", "polychords.js", "chromatic.js"], title="Neapolitan Chord",
       desc="The Neapolitan (♭II): build it in any key, label it, find it in a progression, and hear how it's voiced and where it goes.",
       modes=[("label", "Label it", "chord → Roman numeral", "label the Neapolitan"), ("spell", "Spell it", "Roman numeral → chord", "spell the Neapolitan in a key"), ("staff", "On the staff", "progressions", "label the highlighted chord in a progression"), ("use", "How it works", "voicing · resolution", "doubling, voicing and where the Neapolitan goes")],
       how=["<b>Neapolitan:</b> a major triad on ♭2̂, usually ♭II⁶ (its 3rd, 4̂, in the bass; root and 5th above, one doubled). It moves to V, often through i⁶₄ or vii°⁷/V.", "<b>In a major key</b> it needs two lowered notes, ♭2̂ and ♭6̂."]),
  dict(src="Augmented Sixth Chords.html", drills="augmented-sixth-chords.html", lesson="augmented-sixth-chords-lesson.html", lesson_title="Understanding Augmented Sixth Chords", lesson_desc="Part 3 of 5 on chromatic chords: the Italian, French and German augmented sixth chords, how they resolve to the dominant, and the German sixth's double identity with V⁷.", data=["lesvis.js", "chr-aug.js", "mixture.js", "neapolitan.js", "aug6.js", "mediant.js", "polychords.js", "chromatic.js"], title="Augmented Sixth Chords",
       desc="The Italian, French and German augmented sixth chords: build them in any key, label them, tell them apart, and hear them resolve.",
       modes=[("label", "Label it", "chord → Roman numeral", "label augmented sixth chords"), ("spell", "Spell it", "Roman numeral → chord", "spell an augmented sixth in a key"), ("staff", "On the staff", "progressions", "label the highlighted chord in a progression"), ("type", "Which +6?", "It · Fr · Ger", "tell the Italian, French and German sixths apart"), ("use", "How they work", "Ger+6 vs V⁷", "resolution and the German sixth's dominant-seventh twin")],
       how=["<b>Augmented sixths:</b> le (♭6̂) in the bass, fi (♯4̂) above, both resolving out to sol. Italian adds do; French adds do and re; German adds do and me.", "<b>German sixth vs. V⁷:</b> same sound; fi (raised 4̂) goes up to V, sol♭ (a 7th) goes down to ♭II."]),
  dict(src="Chromatic Mediants.html", drills="chromatic-mediants.html", lesson="chromatic-mediants-lesson.html", lesson_title="Understanding Chromatic Mediants", lesson_desc="Part 4 of 5 on chromatic chords: chromatic mediants, chords a 3rd apart that share a tone but not a key; how to find them and how film and Romantic composers use them.", data=["lesvis.js", "chr-med.js", "mixture.js", "neapolitan.js", "aug6.js", "mediant.js", "polychords.js", "chromatic.js"], title="Chromatic Mediants",
       desc="Chromatic mediants: find the chords a 3rd away that keep the same quality and share a common tone.",
       modes=[("med", "Mediants", "chromatic 3rd relations", "chromatic mediant chords")],
       how=["<b>Chromatic mediants:</b> same quality, roots a M3 or m3 apart, not in one key, sharing a common tone."]),
  dict(src="Polychords and Slash Chords.html", drills="polychords-and-slash-chords.html", lesson="polychords-and-slash-chords-lesson.html", lesson_title="Understanding Polychords and Slash Chords", lesson_desc="Part 5 of 5 on chromatic chords: polychords, “improper” slash chords and chords over a pedal, with examples to build and hear.", data=["lesvis.js", "chr-poly.js", "mixture.js", "neapolitan.js", "aug6.js", "mediant.js", "polychords.js", "chromatic.js"], title="Polychords and Slash Chords",
       desc="Polychords and slash chords: tell an inversion from an “improper” slash chord, and spell a polychord from the bottom up.",
       modes=[("slash", "Slash chords", "inversion or improper?", "tell inversions from improper slash chords"), ("poly", "Polychords", "upper over lower", "spell a polychord from the bottom up")],
       how=["<b>Slash chord:</b> chord/bass note. If the bass note is in the chord it's an inversion; if not, it's an “improper” slash chord.", "<b>Polychord:</b> a whole chord over a horizontal line over another whole chord. The lower chord goes on the bottom."]),
  dict(src="Chromatic Chords.html", drills="chromatic-chords.html", lesson="chromatic-chords-lesson.html", lesson_title="Understanding Borrowed Chords", lesson_desc="A step-by-step lesson, part 1 of 5 on chromatic chords: borrowed chords, also called mode mixture: chords from the parallel key, how to label them, how to tell them from secondary chords, and the Picardy and Mercury thirds, with examples from real music and examples to play in any key.", data=["lesvis.js", "chr-mix.js", "mixture.js", "neapolitan.js", "aug6.js", "mediant.js", "polychords.js", "chromatic.js"], title="Borrowed Chords",
       desc="Borrowed chords (mode mixture) from the parallel key and the Picardy third: label them, spell them, find them in a progression, and tell borrowed chords from secondary ones.",
       modes=[("label", "Label it", "chord → Roman numeral", "label borrowed chords"),
              ("spell", "Spell it", "Roman numeral → chord", "spell a borrowed chord in a key"),
              ("staff", "On the staff", "progressions", "label the highlighted chord in a progression"),
              ("kind", "Borrowed or secondary?", "sort chromatic chords", "decide whether a chromatic chord is borrowed, secondary or diatonic")],
       how=["<b>Borrowed chords</b> come from the parallel minor: i, ii°, iiø⁷, iv, v, ♭III, ♭VI, ♭VII (and vii°⁷) in a major key. A major chord made minor → mixture; a minor chord made major → secondary dominant.", "<b>Picardy third:</b> a major I at the end of a minor-key piece."]),
  dict(src="Voice Motion and Polyphony.html", drills="voice-motion-and-polyphony.html", lesson="voice-motion-and-polyphony-lesson.html", lesson_title="Understanding Voice Motion and Polyphony", lesson_desc="A step-by-step lesson: voice ranges, the four kinds of motion, smooth voice leading and forbidden parallels, spacing and crossing, and the textures of polyphony from drone and organum to canon, hocket and heterophony, with sound examples.", data=["lesvis.js", "voicemotion.js"], title="Voice Motion and Polyphony",
       desc="Contrary, oblique, similar and parallel motion; parallel 5ths and octaves; voice ranges, crossing and spacing; and the textures of polyphony, from drone and organum to canon and heterophony.",
       modes=[("motion", "Motion types", "contrary · oblique · similar · parallel", "name the motion between two voices"),
              ("parallels", "Parallels", "5ths and 8ves", "find forbidden parallel fifths and octaves"),
              ("satb", "Ranges & spacing", "SATB check", "voice ranges, crossing and spacing in four parts"),
              ("texture", "Textures", "hear it · name it", "monophony, homophony, polyphony, heterophony, organum, canon and more"),
              ("harm", "Harmonize the bass", "choose the voicing", "choose upper voices for a given bass and Roman numeral"),
              ("errs", "Find the error", "four-part check", "find the part-writing error in a harmonized bass")],
       how=["<b>Contrary:</b> opposite directions. <b>Oblique:</b> one voice holds or repeats. <b>Similar:</b> same direction, different intervals. <b>Parallel:</b> same direction, same interval.",
            "<b>Avoid</b> parallel perfect unisons, fifths and octaves, even at the expense of normal doubling or spacing.",
            "<b>Ranges</b> (SATB): soprano C4–G5, alto G3–D5, tenor C3–G4, bass E2–C4. No more than an octave between adjacent upper voices; don't cross voices.",
            "<b>Textures:</b> monophony (one line), homophony (melody + chords), polyphony (independent lines), heterophony (one melody, varied at once)."]),
]

def quiz_page(f):
    """Test Yourself page for a lesson: note-values-lesson.html -> note-values-quiz.html."""
    l = f["lesson"]
    return l[:-len("-lesson.html")] + "-quiz.html" if l.endswith("-lesson.html") else l.replace(".html", "-quiz.html")

def body(f, view):
    n = len(f["modes"])
    nav = "\n".join(f'    <button data-mode="{m}" aria-pressed="{"true" if i == 0 else "false"}"><b>{b}</b><small><span aria-hidden="true">{s}</span><span class="sr">: {html.escape(sr)}</span></small></button>' for i, (m, b, s, sr) in enumerate(f["modes"]))
    how = "".join(f"<li>{h}</li>" for h in f["how"])
    lesson, quiz = view == "lesson", view == "quiz"
    qz = f.get("_quiz")
    dname = html.escape(f.get("drills_name", f["title"] + " drills"))
    tq = f'<a href="{qz}">Test Yourself: open-note quiz →</a>' if qz else ""
    if quiz:
        other = f'<a href="{f["lesson"]}">← Lesson: {html.escape(f["lesson_title"])}</a><span class="sep" aria-hidden="true"> · </span><a href="{f["drills"]}">Practice: {dname} →</a>'
    elif lesson:
        other = (tq + '<span class="sep" aria-hidden="true"> · </span>' if tq else "") + f'<a href="{f["drills"]}">Practice: {dname} →</a>'
    else:
        other = f'<a href="{f["lesson"]}">New to this? Read the lesson: {html.escape(f["lesson_title"])} →</a>' + ('<span class="sep" aria-hidden="true"> · </span>' + tq if tq else "")
    lesson = lesson or quiz   # the quiz uses the lesson area
    lhide, dhide = ("", " hidden") if lesson else (" hidden", "")
    return f'''<body>
<a class="skip" href="{"#lessonView" if lesson else "#practice"}">Skip to the {"quiz" if quiz else "lesson" if lesson else "practice question"}</a>
<div class="wrap">
  <header class="top">
    <div class="brand">
      <h1>{"Test Yourself" if quiz else html.escape(f["lesson_title"] if lesson else f["title"])}</h1>
      {"" if lesson and not quiz else "<p>" + (f'An open-note quiz on <a href="{f["lesson"]}">{html.escape(f["lesson_title"])}</a>. Each question links back to the part of the lesson that covers it.' if quiz else f["desc"]) + "</p>"}
    </div>
    <div class="score"{' style="display:none"' if lesson else ''}>
      <div aria-hidden="true"><b><span id="scRight">0</span><span style="opacity:.45">/</span><span id="scTotal">0</span></b><small>correct / answered</small></div>
      <div aria-hidden="true"><b id="scStreak">0</b><small>streak</small></div>
      <p class="sr" id="scoreText" aria-live="polite"></p>
      <button class="score-reset" id="scoreReset">Reset<span class="sr"> score</span></button>
    </div>
  </header>
  <p class="other-page" id="views">{other}</p>
  <section class="lesson-view" id="lessonView" aria-label="{"Quiz" if quiz else "Lesson"}"{lhide}{f' data-sa-quiz="{html.escape(f["lesson_title"])}"' if quiz else ""}></section>
  <div id="drillView"{dhide}>
  <nav class="modes m{n}" aria-label="Practice mode">
{nav}
  </nav>
  <main class="card" id="practice" tabindex="-1">
    <div class="prompt" id="prompt"></div>
    <div id="work"></div>
    <div class="actions">
      <button class="btn" id="refBtn" aria-haspopup="dialog">Reference</button>
      <button class="btn ghost" id="nextBtn">Skip</button>
    </div>
    <div class="feedback" id="feedback" aria-live="polite" aria-atomic="true"></div>
    <div id="answerBox"></div>
  </main>
  <aside class="wrap-aside" aria-label="Settings and reference">
  <details class="panel" id="settingsPanel">
    <summary>Practice settings</summary>
    <div class="panel-body">
      <div class="set-row" role="group" aria-labelledby="grp1"><span id="grp1">Include</span>
        <div class="toggles" id="topicToggles"></div>
      </div>
      <div class="set-row" role="group" aria-labelledby="grp3"><span id="grp3">Sound</span>
        <div class="toggles" id="autoToggles">
          <button class="tog" data-auto="1">Play the music after each answer</button>
          <button class="tog" data-auto="0">Only when I tap Play</button>
        </div>
      </div>
      <button class="reset" id="resetBtn">Clear the review list</button>
    </div>
  </details>
  <details class="panel" id="refPanel">
    <summary>Quick reference</summary>
    <div class="panel-body"><div class="ref-slot"></div></div>
  </details>
  <details class="panel">
    <summary>Key ideas</summary>
    <div class="panel-body"><ol class="rules">{how}</ol></div>
  </details>
  </aside>
  </div>
  <footer class="credit">App by Adam Silverman</footer>
</div>
<dialog class="ref-dialog" id="refDialog" aria-labelledby="refTitle">
  <div class="dlg-head">
    <h2 id="refTitle">Quick reference</h2>
    <button class="btn" id="refClose">Close<span class="sr"> reference</span></button>
  </div>
  <div class="ref-slot"></div>
  <p class="legend">Your answer stays as you left it. Press Escape or Close to return.</p>
</dialog>
'''

MODES_CSS = """
@media (min-width: 640px) { .modes.m6 { grid-template-columns: repeat(3, 1fr); } .modes.m4 { grid-template-columns: repeat(4, 1fr); } .modes.m3 { grid-template-columns: repeat(3, 1fr); } .modes.m7 { grid-template-columns: repeat(4, 1fr); } .modes.m5 { grid-template-columns: repeat(3, 1fr); } .modes button { padding: 9px 4px; } .modes button b { font-size: 1.1rem; } .modes button small { font-size: .72rem; } }
"""
ENGINE = (B / "engine.js").read_text(encoding="utf-8")
QUIZZES = []   # Test Yourself pages, for build_trainers.py and build_index.py (build/gen/quizzes.json)
for f in APPS:
    f["_data"] = "\n".join((B / d).read_text(encoding="utf-8") for d in ([f["data"]] if isinstance(f["data"], str) else f["data"]))
    f["_hasquiz"] = "window.FAM.quiz" in f["_data"]
    f["_quiz"] = quiz_page(f) if f["_hasquiz"] else f.get("quiz")
for f, view in [(f, v) for f in APPS for v in (("lesson",) if f.get("lesson_only") else ("drills", "lesson")) + (("quiz",) if f["_hasquiz"] else ())]:
    ttl = f"Test Yourself: {f['lesson_title']}" if view == "quiz" else f['lesson_title'] if view == 'lesson' else f['title']
    head = HEAD.replace("<title>Modes Trainer</title>", f"<title>{html.escape(ttl)}</title>")
    if view == "lesson" and f.get("lesson_desc"): head = head.replace("</title>", '</title>\n<meta name="description" content="' + html.escape(re.sub(r"<[^>]+>", "", f["lesson_desc"])) + '">', 1)   # the summary stays out of the page itself (Adam, Dec 25), but search engines still get it
    head = head.replace("@media (min-width: 640px) { .modes { grid-template-columns: repeat(5, 1fr); } .modes button:first-child { grid-column: auto; } .modes button { padding: 9px 4px; } .modes button b { font-size: 1.1rem; } .modes button small { font-size: .72rem; white-space: nowrap; } }", "")
    head = head[:head.rstrip().rindex("</style>")] + EXTRA + MODES_CSS + "\n</style>"
    data = f["_data"]
    dname = f.get("drills_name") or (f["title"] + " drills")
    _oname = dname if view in ("lesson", "quiz") else f["lesson_title"]
    page = (f'<script>window.SA_PAGE = {{ view: "{view}", other: "{f["drills"] if view in ("lesson", "quiz") else f["lesson"]}", otherName: {json.dumps(_oname)}, '
            f'cls: {"true" if not f.get("lesson_only") or f["drills"] not in NOCLASS else "false"}, lesson: {json.dumps(f["lesson"])}, drills: {json.dumps(f["drills"])}, '
            f'drillsName: {json.dumps(dname)}, quiz: {json.dumps(f["_quiz"] if f["_hasquiz"] else None)} }};</script>\n')
    out = head + "\n</head>\n" + body(f, view) + VEX + "\n" + page + "<script>\n" + data + "</script>\n<script>\n" + ENGINE + "</script>\n\n</body>\n</html>\n"
    lsrc = f["src"] if f.get("lesson_only") else f["src"].replace(".html", " Lesson.html")
    src = f["src"] if view == "drills" else lsrc if view == "lesson" else lsrc.replace(".html", " Quiz.html")
    if view == "quiz": QUIZZES.append({"src": src, "out": f["_quiz"], "id": f["_quiz"][:-5], "name": ttl, "lesson": f["lesson"], "lesson_title": f["lesson_title"]})
    (GEN / src).write_text(out, encoding="utf-8"); print("assembled", src, len(out))
(GEN / "quizzes.json").write_text(json.dumps(QUIZZES, ensure_ascii=False, indent=1), encoding="utf-8"); print("quiz pages:", len(QUIZZES))
