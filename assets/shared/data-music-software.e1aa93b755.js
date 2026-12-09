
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
  // ===== About Music Software: digital audio, DAWs, synthesizers and virtual instruments, notation and production software. =====
  const tbl = (cap, head, rows) => `<div class="ltable-wrap" tabindex="0" role="region" aria-label="${cap}"><table class="ltable"><caption>${cap}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  // ===================== Interactive toys for the Music Software lesson =====================
  // MIDI playground, mini mixer (buses and sends), synthesizer and drum machine. State lives here so it survives step changes.
  let AC = null, OUT = null;
  function ac() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; if (!AC) { AC = new C(); OUT = AC.createGain(); OUT.gain.value = .8; OUT.connect(AC.destination); } if (AC.state === "suspended") AC.resume(); return AC; }
  const $q = s => document.querySelector(s);
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const NN = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], nn = m => NN[m % 12] + (Math.floor(m / 12) - 1);
  const hex = n => n.toString(16).toUpperCase().padStart(2, "0");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let NOISE = null; const noise = () => { if (!NOISE) { NOISE = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return NOISE; };

  // ---------- a small polyphonic voice used by the MIDI playground and the synth ----------
  // p: { wave, cutoff, res, a, d, s, r, lfoRate, lfoDepth, lfoTo, osc2 (cents or null) }
  function voice(m, vel, p, dest, bend) {
    const t = AC.currentTime, g = AC.createGain(), f = AC.createBiquadFilter(), oscs = [];
    f.type = "lowpass"; f.frequency.value = p.cutoff; f.Q.value = p.res; f.connect(g); g.connect(dest || OUT);
    const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = p.lfoRate; lg.gain.value = p.lfoTo === "pitch" ? p.lfoDepth * 100 : p.lfoTo === "filter" ? p.lfoDepth * p.cutoff * .9 : p.lfoDepth * .5; lfo.connect(lg); lfo.start(t);
    [0].concat(p.osc2 != null ? [p.osc2] : []).forEach(dc => { const o = AC.createOscillator(); o.type = p.wave; o.frequency.value = mtof(m); o.detune.value = dc + (bend || 0); if (p.lfoTo === "pitch") lg.connect(o.detune); o.connect(f); o.start(t); oscs.push(o); });
    if (p.lfoTo === "filter") lg.connect(f.frequency);
    const amp = .22 * (vel / 127) / Math.sqrt(oscs.length);
    if (p.lfoTo === "volume") { const vg = AC.createGain(); vg.gain.value = 1; g.disconnect(); g.connect(vg); vg.connect(dest || OUT); lg.connect(vg.gain); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + Math.max(.003, p.a)); g.gain.setTargetAtTime(amp * p.s, t + Math.max(.003, p.a), Math.max(.01, p.d) / 3);
    return { m, oscs, lfo, lg, g, setBend: c => oscs.forEach((o, i) => o.detune.setTargetAtTime((i ? p.osc2 : 0) + c, AC.currentTime, .01)), setLfo: v => lg.gain.setTargetAtTime(v, AC.currentTime, .02),
      stop() { const t2 = AC.currentTime; g.gain.cancelScheduledValues(t2); g.gain.setValueAtTime(g.gain.value, t2); g.gain.setTargetAtTime(0, t2, Math.max(.01, p.r) / 3); const end = t2 + Math.max(.05, p.r) * 1.5 + .05; oscs.forEach(o => o.stop(end)); lfo.stop(end); } };
  }

  // ---------- soft keyboard (shared) ----------
  const isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
  function keyboard(id, lo, hi) {
    const whites = []; for (let m = lo; m <= hi; m++) if (!isBlack(m)) whites.push(m);
    const w = 100 / whites.length;
    let h = `<div class="skb" data-kb="${id}" role="group" aria-label="Keyboard: click or tap keys; with the keyboard focused, the computer keys A W S E D F T G Y H U J K also play">`;
    whites.forEach((m, i) => { h += `<button class="wk" data-kbn="${m}" style="left:${i * w}%;width:${w}%" aria-label="${nn(m)}">${m % 12 === 0 ? `<span>${nn(m)}</span>` : ""}</button>`; });
    for (let m = lo; m <= hi; m++) if (isBlack(m)) { const i = whites.indexOf(m - 1); h += `<button class="bk" data-kbn="${m}" style="left:${(i + 1) * w - w * .3}%;width:${w * .6}%" aria-label="${nn(m)}"></button>`; }
    return h + "</div>";
  }
  const KEYMAP = "awsedftgyhujkolp;'".split("");
  const KB = {};   // id → { on(m, vel), off(m), base }
  const held = new Map();
  document.addEventListener("pointerdown", e => {
    const k = e.target.closest("[data-kbn]"); if (!k) return; const kb = k.closest("[data-kb]"), h = KB[kb.dataset.kb]; if (!h || !ac()) return;
    e.preventDefault();
    const r = k.getBoundingClientRect(), vel = Math.max(20, Math.min(127, Math.round(30 + 97 * (e.clientY - r.top) / r.height)));
    const m = +k.dataset.kbn; held.set(e.pointerId, { h, m, k }); k.classList.add("on"); h.on(m, vel);
  });
  document.addEventListener("click", e => {   // keyboard users: Enter or Space on a key plays a short note
    if (e.detail !== 0) return; const k = e.target.closest("[data-kbn]"); if (!k) return; const h = KB[k.closest("[data-kb]").dataset.kb]; if (!h || !ac()) return;
    const m = +k.dataset.kbn; k.classList.add("on"); h.on(m, 100); setTimeout(() => { k.classList.remove("on"); h.off(m); }, 400);
  });
  const release = e => { const x = held.get(e.pointerId); if (!x) return; held.delete(e.pointerId); x.k.classList.remove("on"); x.h.off(x.m); };
  document.addEventListener("pointerup", release); document.addEventListener("pointercancel", release);
  const downKeys = new Set();
  document.addEventListener("keydown", e => {
    const toy = document.activeElement && document.activeElement.closest && document.activeElement.closest("[data-toy]"); if (!toy || e.repeat || e.metaKey || e.ctrlKey) return;
    if (document.activeElement.matches("input[type=number],input[type=text],select")) return;
    const kb = toy.querySelector("[data-kb]"); if (!kb) return; const h = KB[kb.dataset.kb], i = KEYMAP.indexOf(e.key.toLowerCase()); if (!h || i < 0 || !ac()) return;
    e.preventDefault(); const m = h.base + i; if (downKeys.has(m)) return; downKeys.add(m); const el = kb.querySelector(`[data-kbn="${m}"]`); if (el) el.classList.add("on"); h.on(m, 100);
  });
  document.addEventListener("keyup", e => { const i = KEYMAP.indexOf(e.key.toLowerCase()); if (i < 0) return; Object.values(KB).forEach(h => { const m = h.base + i; if (downKeys.has(m)) { downKeys.delete(m); const el = document.querySelector(`[data-kbn="${m}"].on`); if (el) el.classList.remove("on"); h.off(m); } }); });

  // ================= MIDI playground =================
  const GM = [[0, "Acoustic Grand Piano", "triangle"], [4, "Electric Piano 1", "sine"], [16, "Drawbar Organ", "square"], [24, "Acoustic Guitar (nylon)", "triangle"], [32, "Acoustic Bass", "sine"], [40, "Violin", "sawtooth"], [48, "String Ensemble 1", "sawtooth"], [56, "Trumpet", "sawtooth"], [73, "Flute", "sine"], [80, "Lead 1 (square)", "square"]];
  const MS = { ch: 0, prog: 0, bend: 0, mod: 0, sus: false, log: [], voices: new Map(), sustained: new Set() };
  const midiPatch = () => { const w = (GM.find(g => g[0] === MS.prog) || GM[0])[2]; return { wave: w, cutoff: w === "sawtooth" ? 2600 : 5000, res: .7, a: w === "sawtooth" && MS.prog >= 40 && MS.prog < 72 ? .08 : .005, d: .6, s: MS.prog < 32 && MS.prog !== 16 ? .25 : .8, r: .35, lfoRate: 5.5, lfoDepth: 0, lfoTo: "pitch", osc2: null }; };
  function mlog(bytes, text) {
    MS.log.unshift({ bytes, text }); MS.log.length = Math.min(MS.log.length, 14);
    const el = $q("#midiLog"); if (el) el.innerHTML = MS.log.map(x => `<li><code>${x.bytes.map(hex).join(" ")}</code><span>${esc(x.text)}</span></li>`).join("");
  }
  function midiIn(bytes, fromDevice) {   // handle any MIDI message: from the soft controls or a real device
    const [st, d1 = 0, d2 = 0] = bytes, type = st & 0xF0, ch = (st & 15) + 1;
    if (type === 0x90 && d2 > 0) { mlog(bytes, `Note On · ch ${ch} · ${nn(d1)} (note ${d1}) · velocity ${d2}`); if (!ac()) return; const old = MS.voices.get(d1); if (old) old.stop(); MS.sustained.delete(d1); MS.voices.set(d1, voice(d1, d2, midiPatch(), null, MS.bend / 8192 * 200)); MS.voices.get(d1).setLfo(MS.mod / 127 * 60); }
    else if (type === 0x80 || (type === 0x90 && d2 === 0)) { mlog(bytes, `Note Off · ch ${ch} · ${nn(d1)} (note ${d1})${type === 0x90 ? " (Note On, velocity 0)" : ""}`); if (MS.sus) MS.sustained.add(d1); else { const v = MS.voices.get(d1); if (v) { v.stop(); MS.voices.delete(d1); } } }
    else if (type === 0xE0) { const v14 = (d2 << 7) | d1; MS.bend = v14 - 8192; mlog(bytes, `Pitch Bend · ch ${ch} · ${v14} (${MS.bend >= 0 ? "+" : ""}${MS.bend}; center = 8192)`); MS.voices.forEach(v => v.setBend(MS.bend / 8192 * 200)); }
    else if (type === 0xB0) { const names = { 1: "Modulation wheel", 7: "Channel volume", 10: "Pan", 11: "Expression", 64: "Sustain pedal" };
      mlog(bytes, `Control Change · ch ${ch} · CC${d1} ${names[d1] || ""} = ${d2}${d1 === 64 ? (d2 >= 64 ? " (down)" : " (up)") : ""}`);
      if (d1 === 1) { MS.mod = d2; MS.voices.forEach(v => v.setLfo(d2 / 127 * 60)); }
      if (d1 === 64) { MS.sus = d2 >= 64; if (!MS.sus) { MS.sustained.forEach(m => { const v = MS.voices.get(m); if (v) { v.stop(); MS.voices.delete(m); } }); MS.sustained.clear(); } } }
    else if (type === 0xC0) { MS.prog = d1; const g = GM.find(x => x[0] === d1); mlog(bytes, `Program Change · ch ${ch} · program ${d1} (shown to musicians as ${d1 + 1})${g ? ": " + g[1] : ""}`); }
    else mlog(bytes, `Other message (status ${hex(st)})`);
    if (fromDevice) { const s = $q("#midiSus"); if (s) s.setAttribute("aria-pressed", MS.sus); }
  }
  KB.midi = { base: 60, on: (m, v) => midiIn([0x90 | MS.ch, m, v]), off: m => midiIn([0x80 | MS.ch, m, 64]) };
  const midiToy = () => `<div class="toy hw" data-toy="midi" style="--hwc:#B5E61D;--hwt:#111;--hwf:'hw-share-tech-mono'"><div class="hwplate"><span class="hwname">MIDI Controller</span><span class="hwmodel">MC-16</span></div>
    <div class="toy-row"><label>Channel <select data-mt="ch">${Array.from({ length: 16 }, (_, i) => `<option value="${i}" ${i === MS.ch ? "selected" : ""}>${i + 1}</option>`).join("")}</select></label>
      <label>Program <select data-mt="prog">${GM.map(g => `<option value="${g[0]}" ${g[0] === MS.prog ? "selected" : ""}>${g[0] + 1}. ${g[1]}</option>`).join("")}</select></label>
      <button class="play" id="midiSus" data-mt="sus" aria-pressed="${MS.sus}">Sustain pedal</button>
      ${navigator.requestMIDIAccess ? `<button class="play" data-mt="dev">Use my MIDI keyboard</button>` : ""}</div>
    <div class="toy-row wheels"><label class="wheel">Pitch bend<input type="range" data-mt="bend" min="-8192" max="8191" value="0" step="1"></label><label class="wheel">Mod wheel (CC1)<input type="range" data-mt="mod" min="0" max="127" value="${MS.mod}"></label></div>
    <p class="lnote">Click lower on a key for a harder (louder) hit. The pitch bend springs back to the center when you let go.</p>
    ${keyboard("midi", 48, 72)}
    <div class="midimon"><p><b>MIDI monitor</b> (newest first): status byte, data bytes, meaning</p><ol id="midiLog" aria-live="polite" tabindex="0" aria-label="MIDI messages">${MS.log.map(x => `<li><code>${x.bytes.map(hex).join(" ")}</code><span>${esc(x.text)}</span></li>`).join("")}</ol></div></div>`;
  document.addEventListener("input", e => {
    const t = e.target.closest("[data-mt]"); if (!t) return; const k = t.dataset.mt;
    if (k === "bend") { const v = +t.value + 8192; midiIn([0xE0 | MS.ch, v & 127, v >> 7]); }
    if (k === "mod") midiIn([0xB0 | MS.ch, 1, +t.value]);
  });
  document.addEventListener("change", e => {
    const t = e.target.closest("[data-mt]"); if (!t) return; const k = t.dataset.mt;
    if (k === "ch") MS.ch = +t.value;
    if (k === "prog") midiIn([0xC0 | MS.ch, +t.value]);
    if (k === "bend") { t.value = 0; midiIn([0xE0 | MS.ch, 0, 64]); }
  });
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-mt]"); if (!t) return; const k = t.dataset.mt;
    if (k === "sus") { midiIn([0xB0 | MS.ch, 64, MS.sus ? 0 : 127]); t.setAttribute("aria-pressed", MS.sus); }
    if (k === "dev") connectMidi(t => mlog([], t));
  });

  // ================= drum and synth sounds =================
  function drum(kind, t, dest, vel = 1, note) {
    const g = AC.createGain(); g.connect(dest); const v = vel;
    const env = (a, d, peak) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak * v, t + a); g.gain.exponentialRampToValueAtTime(.001, t + a + d); };
    const nz = (type, f, q, len) => { const s = AC.createBufferSource(), fl = AC.createBiquadFilter(); s.buffer = noise(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(g); s.start(t, Math.random() * .5); s.stop(t + len); };
    const osc = (type, f0, f1, len, gg) => { const o = AC.createOscillator(), og = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + len * .6); og.gain.value = gg; o.connect(og); og.connect(g); o.start(t); o.stop(t + len); };
    if (kind === "kick") { env(.003, .45, 1); osc("sine", 150, 42, .5, 1); }
    if (kind === "snare") { env(.002, .22, .7); nz("bandpass", 2200, .8, .25); osc("triangle", 190, 160, .12, .5); }
    if (kind === "clap") { g.gain.setValueAtTime(0, t); [0, .01, .02].forEach(o => { g.gain.linearRampToValueAtTime(.7 * v, t + o + .001); g.gain.exponentialRampToValueAtTime(.2 * v, t + o + .008); }); g.gain.exponentialRampToValueAtTime(.001, t + .2); nz("bandpass", 1300, 1.2, .25); }
    if (kind === "chh") { env(.001, .05, .35); nz("highpass", 7500, .7, .08); }
    if (kind === "ohh") { env(.002, .32, .3); nz("highpass", 7000, .7, .4); }
    if (kind === "tom") { env(.003, .3, .8); osc("sine", 160, 95, .35, 1); }
    if (kind === "cow") { env(.001, .18, .35); const bp = AC.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 800; g.disconnect(); g.connect(bp); bp.connect(dest); osc("square", 540, 0, .2, .5); osc("square", 800, 0, .2, .5); }
    if (kind === "beep") { env(.004, .12, .22); osc("square", mtof(note), 0, .16, .6); }
    if (kind === "boop") { env(.004, .25, .5); osc("sine", mtof(note) * 1.5, mtof(note), .3, 1); }
  }

  // ================= drum machine (step sequencer) =================
  const ROWS = [["kick", "Kick"], ["snare", "Snare"], ["clap", "Clap"], ["chh", "Closed hi-hat"], ["ohh", "Open hi-hat"], ["tom", "Tom"], ["cow", "Cowbell"], ["beep", "Beep (pitched)"], ["boop", "Boop (pitched)"]];
  const DM = { beats: 4, div: 4, bpm: 100, swing: 0, brush: 72, grid: {}, playing: false, step: -1 };
  const steps = () => DM.beats * DM.div;
  function dmPreset(name) {
    DM.grid = {}; const set = (r, i, v = true) => { if (i < steps()) DM.grid[r + ":" + i] = v; };
    const D = DM.div, B = DM.beats;
    if (name === "rock") { for (let b = 0; b < B; b++) { set(b % 2 ? "snare" : "kick", b * D); for (let s = 0; s < D; s += Math.max(1, Math.floor(D / 2))) set("chh", b * D + s); } }
    if (name === "four") { for (let b = 0; b < B; b++) { set("kick", b * D); if (D % 2 === 0) set("ohh", b * D + D / 2); if (b % 2) set("clap", b * D); } }
    if (name === "clave") { DM.beats = 4; DM.div = 4; [0, 3, 6, 10, 12].forEach(i => set("cow", i)); [0, 8].forEach(i => set("kick", i)); }
    if (name === "melody") { const sc = [60, 62, 64, 67, 69, 72, 74, 76]; for (let i = 0; i < steps(); i += Math.max(1, Math.floor(D / 2))) if (Math.random() < .7) set("beep", i, sc[Math.floor(Math.random() * sc.length)]); for (let b = 0; b < B; b++) set("boop", b * D, [48, 43, 45, 41][b % 4]); }
  }
  const PITCHES = []; for (let m = 36; m <= 96; m++) PITCHES.push(m);
  const dmToy = () => {
    const n = steps(), cells = r => Array.from({ length: n }, (_, i) => { const v = DM.grid[r + ":" + i], beat = Math.floor(i / DM.div) + 1, d = i % DM.div + 1;
      return `<button class="dmc${i % DM.div === 0 ? " beat" : ""}${v ? " on" : ""}" data-dm="${r}:${i}" aria-pressed="${!!v}" aria-label="${r}, beat ${beat}${DM.div > 1 ? `, part ${d} of ${DM.div}` : ""}${typeof v === "number" ? ", " + nn(v) : ""}">${typeof v === "number" ? `<small>${nn(v)}</small>` : ""}</button>`; }).join("");
    return `<div class="toy hw" data-toy="dm" style="--hwc:#E23D28;--hwt:#fff;--hwf:'hw-black-ops-one'"><div class="hwplate"><span class="hwname">Drum Machine</span><span class="hwmodel">DR-8</span></div>
      <div class="toy-row"><button class="play" data-dmx="play">${DM.playing ? "■ Stop" : "▶ Play"}</button>
        <label>Tempo <input type="number" data-dmx="bpm" min="30" max="300" value="${DM.bpm}"> BPM</label>
        <label>Beats <input type="number" data-dmx="beats" min="1" max="16" value="${DM.beats}"></label>
        <label>Divisions per beat <input type="number" data-dmx="div" min="1" max="8" value="${DM.div}"></label>
        <label>Swing <input type="range" data-dmx="swing" min="0" max="60" value="${DM.swing}"></label></div>
      <div class="toy-row"><label>Pitch for beeps and boops <select data-dmx="brush">${PITCHES.map(m => `<option value="${m}" ${m === DM.brush ? "selected" : ""}>${nn(m)}</option>`).join("")}</select></label>
        <button class="play" data-dmx="share">Copy link to this pattern</button><span class="lnote" id="dmShareMsg" aria-live="polite"></span><button class="play" data-dmx="p:rock">Rock beat</button><button class="play" data-dmx="p:four">Four on the floor</button><button class="play" data-dmx="p:clave">Clave</button><button class="play" data-dmx="p:melody">Random melody</button><button class="play" data-dmx="p:clear">Clear</button></div>
      <div class="toy-row"><label>Export <select data-dmx="xloops">${[1, 2, 4, 8, 16].map(n => `<option value="${n}" ${n === (DM.xloops || 4) ? "selected" : ""}>${n} loop${n > 1 ? "s" : ""}</option>`).join("")}</select></label><label>as <select data-dmx="xfmt"><option value="wav">WAV</option><option value="mp3" ${DM.xfmt === "mp3" ? "selected" : ""}>MP3</option></select></label><button class="play" data-dmx="export">Export audio file</button><span class="lnote" id="dmX" aria-live="polite"></span></div>
      <div class="dmgrid" tabindex="0" role="region" aria-label="Drum machine grid" style="--n:${n}">${ROWS.map(([r, l]) => `<div class="dmrow"><span class="dml">${l}</span><div class="dmcells">${cells(r)}</div></div>`).join("")}</div>
      <p class="lnote">${DM.beats} beats × ${DM.div} division${DM.div > 1 ? "s" : ""} = ${n} steps per loop. Try 3 or 6 divisions for triplet and compound feels, 5 or 7 for something unusual.</p></div>`;
  };
  // share a pattern as a link (?dm=…), reopening this step
  try { const q = new URLSearchParams(location.search).get("dm"); if (q) { const o = JSON.parse(decodeURIComponent(escape(atob(q)))); Object.assign(DM, { beats: o.b, div: o.d, bpm: o.t, swing: o.s, grid: o.g || {} }); } } catch (e) {}
  function dmShare(btn) {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify({ b: DM.beats, d: DM.div, t: DM.bpm, s: DM.swing, g: DM.grid })))), url = location.href.split(/[?#]/)[0] + "?dm=" + encodeURIComponent(code) + "#step=" + ((document.querySelector(".lslide") && [...document.querySelectorAll("[data-lstep]")].findIndex(b => b.getAttribute("aria-current") === "step" || b.classList.contains("on") || b.getAttribute("aria-pressed") === "true") + 1) || 6);
    const done = t => { const s = $q("#dmShareMsg"); if (s) s.textContent = t; };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => done("Link copied: it opens this pattern."), () => done(url)); else done(url);
  }
  document.addEventListener("click", e => { const b = e.target.closest('[data-dmx="share"]'); if (b) dmShare(b); });
  const dmRedraw = () => { const t = $q('[data-toy="dm"]'); if (t) { t.outerHTML = dmToy(); } };
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-dm]"); if (c) { const [r] = c.dataset.dm.split(":"), key = c.dataset.dm, pitched = r === "beep" || r === "boop", cur = DM.grid[key];
      if (pitched) { if (cur === DM.brush) delete DM.grid[key]; else DM.grid[key] = DM.brush; } else { if (cur) delete DM.grid[key]; else DM.grid[key] = true; }
      const v = DM.grid[key]; c.classList.toggle("on", !!v); c.setAttribute("aria-pressed", !!v); c.innerHTML = typeof v === "number" ? `<small>${nn(v)}</small>` : "";
      if (v && ac()) drum(r, AC.currentTime + .01, OUT, .9, typeof v === "number" ? v : 60); return; }
    const x = e.target.closest("[data-dmx]"); if (!x) return; const k = x.dataset.dmx;
    if (k === "play") { DM.playing ? dmStop() : dmStart(); x.textContent = DM.playing ? "■ Stop" : "▶ Play"; }
    if (k === "export") dmExport();
    if (k.startsWith("p:")) { const p = k.slice(2); if (p === "clear") DM.grid = {}; else dmPreset(p); dmRedraw(); }
  });
  document.addEventListener("change", e => {
    const x = e.target.closest("[data-dmx]"); if (!x) return; const k = x.dataset.dmx, v = +x.value;
    if (k === "bpm") DM.bpm = Math.max(30, Math.min(300, v || 100));
    if (k === "beats" || k === "div") { const old = { b: DM.beats, d: DM.div }, ng = {}; DM[k] = Math.max(1, Math.min(k === "beats" ? 16 : 8, Math.round(v) || 1));
      Object.entries(DM.grid).forEach(([key, val]) => { const [r, i] = key.split(":"), b = Math.floor(i / old.d), s = i % old.d, frac = s / old.d, ns = Math.round(frac * DM.div); if (b < DM.beats && ns < DM.div) ng[r + ":" + (b * DM.div + ns)] = val; });
      DM.grid = ng; dmRedraw(); }
    if (k === "brush") DM.brush = v;
    if (k === "xloops") DM.xloops = v;
    if (k === "xfmt") DM.xfmt = x.value;
  });
  document.addEventListener("input", e => { const x = e.target.closest('[data-dmx="swing"]'); if (x) DM.swing = +x.value; });
  // render the pattern offline (the same drum() voices, swapped onto an OfflineAudioContext) and download it
  function wavBlob(b) {
    const ch = b.numberOfChannels, n = b.length, ab = new ArrayBuffer(44 + n * ch * 2), v = new DataView(ab), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + n * ch * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true); v.setUint32(24, b.sampleRate, true); v.setUint32(28, b.sampleRate * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * ch * 2, true);
    const cs = Array.from({ length: ch }, (_, c) => b.getChannelData(c)); let o = 44; for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { const x = Math.max(-1, Math.min(1, cs[c][i])); v.setInt16(o, x < 0 ? x * 32768 : x * 32767, true); o += 2; }
    return new Blob([ab], { type: "audio/wav" });
  }
  async function mp3Blob(b) {
    if (!window.lamejs) await new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "assets/lame.min.js"; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
    const enc = new lamejs.Mp3Encoder(2, b.sampleRate, 192), I = d => Int16Array.from(d, x => Math.max(-32768, Math.min(32767, x * 32767))), L = I(b.getChannelData(0)), R = I(b.getChannelData(b.numberOfChannels > 1 ? 1 : 0)), parts = [];
    for (let i = 0; i < L.length; i += 1152) { const x = enc.encodeBuffer(L.subarray(i, i + 1152), R.subarray(i, i + 1152)); if (x.length) parts.push(new Uint8Array(x)); }
    const e = enc.flush(); if (e.length) parts.push(new Uint8Array(e)); return new Blob(parts, { type: "audio/mpeg" });
  }
  async function dmExport() {
    if (!ac()) return; const loops = DM.xloops || 4, fmt = DM.xfmt || "wav", st = $q("#dmX"), stepDur = 60 / DM.bpm / DM.div, len = loops * steps() * stepDur;
    if (st) st.textContent = "Rendering…"; noise();
    const keep = { AC, OUT }; try {
      AC = new OfflineAudioContext(2, Math.ceil(44100 * (len + 1)), 44100); OUT = AC.createGain(); OUT.gain.value = .8; OUT.connect(AC.destination);
      for (let i = 0; i < loops * steps(); i++) { const p = i % steps(), sw = DM.div % 2 === 0 && p % 2 === 1 ? DM.swing / 100 * stepDur * .66 : 0, t = .02 + i * stepDur + sw; ROWS.forEach(([r]) => { const v = DM.grid[r + ":" + p]; if (v) drum(r, t, OUT, p % DM.div === 0 ? 1 : .8, typeof v === "number" ? v : 60); }); }
      const buf = await AC.startRendering(); AC = keep.AC; OUT = keep.OUT;
      const blob = fmt === "mp3" ? await mp3Blob(buf) : wavBlob(buf), url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = `drum-pattern-${DM.bpm}bpm.${fmt}`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (st) st.textContent = `Saved ${a.download} (${loops} loop${loops > 1 ? "s" : ""}, ${len.toFixed(1)} s).`;
    } catch (e) { AC = keep.AC; OUT = keep.OUT; if (st) st.textContent = "Export failed: " + e.message; }
  }
  let dmTimer = 0, dmNext = 0, dmI = 0, dmQ = [];
  function dmStart() { if (!ac()) return; DM.playing = true; dmI = 0; dmNext = AC.currentTime + .08; dmQ = []; dmTimer = setInterval(dmTick, 25); requestAnimationFrame(dmDraw); }
  function dmStop() { DM.playing = false; clearInterval(dmTimer); document.querySelectorAll(".dmc.now").forEach(c => c.classList.remove("now")); }
  function dmTick() {
    if (!$q('[data-toy="dm"]')) { dmStop(); return; }
    const stepDur = 60 / DM.bpm / DM.div;
    while (dmNext < AC.currentTime + .12) {
      const i = dmI % steps(), sw = DM.div % 2 === 0 && i % 2 === 1 ? DM.swing / 100 * stepDur * .66 : 0, t = dmNext + sw;
      ROWS.forEach(([r]) => { const v = DM.grid[r + ":" + i]; if (v) drum(r, t, OUT, i % DM.div === 0 ? 1 : .8, typeof v === "number" ? v : 60); });
      dmQ.push([t, i]); dmNext += stepDur; dmI++;
    }
  }
  function dmDraw() {
    if (!DM.playing) return; let cur = null; while (dmQ.length && dmQ[0][0] <= AC.currentTime) cur = dmQ.shift()[1];
    if (cur != null) { document.querySelectorAll(".dmc.now").forEach(c => c.classList.remove("now")); document.querySelectorAll(`[data-dm$=":${cur}"]`).forEach(c => c.classList.add("now")); }
    requestAnimationFrame(dmDraw);
  }

  // ================= synthesizer =================
  const SY = { sus: false, held: new Set(), bend: 0, wave: "sawtooth", osc2: 7, cutoff: 1800, res: 4, a: .01, d: .3, s: .6, r: .4, lfoRate: 5, lfoDepth: 0, lfoTo: "pitch", oct: 0, voices: new Map() };
  const SYP = { Bass: { wave: "sawtooth", osc2: null, cutoff: 600, res: 6, a: .005, d: .25, s: .4, r: .12, lfoDepth: 0, oct: -12 }, Pad: { wave: "sawtooth", osc2: 9, cutoff: 1400, res: 1, a: .9, d: 1, s: .8, r: 1.6, lfoRate: .3, lfoDepth: .3, lfoTo: "filter", oct: 0 },
    Pluck: { wave: "square", osc2: null, cutoff: 2500, res: 3, a: .002, d: .18, s: 0, r: .15, lfoDepth: 0, oct: 0 }, Lead: { wave: "square", osc2: 5, cutoff: 3500, res: 2, a: .01, d: .2, s: .8, r: .2, lfoRate: 5.5, lfoDepth: .25, lfoTo: "pitch", oct: 12 },
    Wobble: { wave: "sawtooth", osc2: 12, cutoff: 500, res: 12, a: .01, d: .2, s: .9, r: .2, lfoRate: 3, lfoDepth: .9, lfoTo: "filter", oct: -12 }, Flute: { wave: "sine", osc2: null, cutoff: 6000, res: .7, a: .08, d: .2, s: .9, r: .25, lfoRate: 5, lfoDepth: .1, lfoTo: "pitch", oct: 12 } };
  KB.synth = { base: 60, on: (m, v) => { const mm = m + SY.oct, old = SY.voices.get(m); if (old) old.stop(); SY.held.delete(m); SY.voices.set(m, voice(mm, v, SY, null, SY.bend)); }, off: m => { const x = SY.voices.get(m); if (x) { x.stop(); SY.voices.delete(m); } } };
  const envSVG = () => { const W = 260, H = 70, tot = SY.a + SY.d + .6 + SY.r, x = s => 6 + (W - 12) * s / tot, y = v => H - 6 - (H - 12) * v;
    return `<svg viewBox="0 0 ${W} ${H}" class="envsvg" role="img" aria-label="Envelope: attack ${SY.a} s, decay ${SY.d} s, sustain ${Math.round(SY.s * 100)}%, release ${SY.r} s"><polyline fill="none" stroke="currentColor" stroke-width="2.5" points="${x(0)},${y(0)} ${x(SY.a)},${y(1)} ${x(SY.a + SY.d)},${y(SY.s)} ${x(SY.a + SY.d + .6)},${y(SY.s)} ${x(tot)},${y(0)}"/><g font-size="11" fill="currentColor"><text x="${x(SY.a / 2) - 3}" y="${H - 1}">A</text><text x="${x(SY.a + SY.d / 2) - 3}" y="${H - 1}">D</text><text x="${x(SY.a + SY.d + .3) - 3}" y="${H - 1}">S</text><text x="${x(SY.a + SY.d + .6 + SY.r / 2) - 3}" y="${H - 1}">R</text></g></svg>`; };
  const sl = (k, label, min, max, step, fmt) => `<label class="syk">${label}<input type="range" data-sy="${k}" min="${min}" max="${max}" step="${step}" value="${SY[k]}"><output data-syo="${k}">${fmt(SY[k])}</output></label>`;
  const FMT = { cutoff: v => Math.round(v) + " Hz", res: v => (+v).toFixed(1), a: v => (+v).toFixed(2) + " s", d: v => (+v).toFixed(2) + " s", s: v => Math.round(v * 100) + "%", r: v => (+v).toFixed(2) + " s", lfoRate: v => (+v).toFixed(1) + " Hz", lfoDepth: v => Math.round(v * 100) + "%" };
  const synthToy = () => `<div class="toy hw" data-toy="synth" style="--hwc:#E8457C;--hwt:#fff;--hwf:'hw-monoton'"><div class="hwplate"><span class="hwname">Synthesizer</span><span class="hwmodel">SY-1</span></div>
    <div class="toy-row"><span>Presets:</span>${Object.keys(SYP).map(p => `<button class="play" data-syp="${p}">${p}</button>`).join("")}</div>
    <div class="toy-row">${navigator.requestMIDIAccess ? `<button class="play" data-sym="dev">Use my MIDI keyboard</button>` : ""}<span class="lnote" id="syMidi" aria-live="polite">${navigator.requestMIDIAccess ? "Connect a USB or Bluetooth MIDI keyboard, then press the button. Pitch bend, the mod wheel (LFO depth) and the sustain pedal work too." : "To play from a MIDI keyboard, open this page in Chrome, Edge or Opera on a computer."}</span></div>
    <div class="sygrid">
      <fieldset><legend>Oscillators</legend><label class="syk">Wave<select data-sy="wave">${["sine", "triangle", "square", "sawtooth"].map(w => `<option ${w === SY.wave ? "selected" : ""}>${w}</option>`).join("")}</select></label>
        <label class="syk">2nd oscillator<select data-sy="osc2"><option value="off" ${SY.osc2 == null ? "selected" : ""}>off</option>${[5, 7, 9, 12, 700, 1200].map(c => `<option value="${c}" ${SY.osc2 === c ? "selected" : ""}>${c < 100 ? `detuned ${c} cents` : c === 700 ? "a 5th up" : "an octave up"}</option>`).join("")}</select></label>
        <label class="syk">Octave<select data-sy="oct">${[-24, -12, 0, 12, 24].map(o => `<option value="${o}" ${SY.oct === o ? "selected" : ""}>${o > 0 ? "+" : ""}${o / 12}</option>`).join("")}</select></label></fieldset>
      <fieldset><legend>Filter (low-pass)</legend>${sl("cutoff", "Cutoff", 80, 8000, 1, FMT.cutoff)}${sl("res", "Resonance", .1, 20, .1, FMT.res)}</fieldset>
      <fieldset><legend>Envelope (ADSR)</legend>${sl("a", "Attack", 0, 2, .01, FMT.a)}${sl("d", "Decay", 0, 2, .01, FMT.d)}${sl("s", "Sustain", 0, 1, .01, FMT.s)}${sl("r", "Release", 0, 3, .01, FMT.r)}<div id="syEnv">${envSVG()}</div></fieldset>
      <fieldset><legend>LFO</legend>${sl("lfoRate", "Rate", .1, 15, .1, FMT.lfoRate)}${sl("lfoDepth", "Depth", 0, 1, .01, FMT.lfoDepth)}<label class="syk">Moves<select data-sy="lfoTo">${["pitch", "filter", "volume"].map(w => `<option ${w === SY.lfoTo ? "selected" : ""}>${w}</option>`).join("")}</select></label></fieldset>
    </div>
    <p class="lnote">Click the keyboard below, then use the computer keys A W S E D F T G Y H U J K. Hold a note while moving the sliders: new settings apply to the next note.</p>
    ${keyboard("synth", 48, 72)}</div>`;
  document.addEventListener("input", e => { const x = e.target.closest("[data-sy]"); if (!x || x.tagName !== "INPUT") return; const k = x.dataset.sy; SY[k] = +x.value; const o = $q(`[data-syo="${k}"]`); if (o) o.textContent = FMT[k](SY[k]); if ("adsr".includes(k)) { const ev = $q("#syEnv"); if (ev) ev.innerHTML = envSVG(); } });
  document.addEventListener("change", e => { const x = e.target.closest("[data-sy]"); if (!x || x.tagName !== "SELECT") return; const k = x.dataset.sy; SY[k] = k === "wave" || k === "lfoTo" ? x.value : x.value === "off" ? null : +x.value; });
  document.addEventListener("click", e => { if (e.target.closest('[data-sym="dev"]')) connectMidi(t => { const s = $q("#syMidi"); if (s) s.textContent = t; }); });
  document.addEventListener("click", e => { const p = e.target.closest("[data-syp]"); if (!p) return; Object.assign(SY, { lfoRate: 5, lfoTo: "pitch" }, SYP[p.dataset.syp]); const t = $q('[data-toy="synth"]'); if (t) t.outerHTML = synthToy(); const kb = $q('[data-toy="synth"] [data-kbn="60"]'); if (kb && ac()) { KB.synth.on(60, 100); setTimeout(() => KB.synth.off(60), 450); } });

  // ================= mini mixer: channels, buses, sends =================
  const TR = [["drums", "Drums"], ["bass", "Bass"], ["keys", "Keys"], ["lead", "Lead"]];
  const MX = { ch: {}, bus: 0.8, rev: 0.7, dly: 0.6, master: 0.85, busComp: false, playing: false };
  TR.forEach(([k]) => MX.ch[k] = { vol: .8, pan: k === "keys" ? -.4 : k === "lead" ? .4 : 0, mute: false, solo: false, send: k === "lead" ? .3 : 0, send2: k === "lead" ? .25 : 0, out: "master" });
  let G = null;
  function mixGraph() {
    if (G) return G; G = { ch: {} };
    G.master = AC.createGain(); G.mAn = AC.createAnalyser(); G.mAn.fftSize = 512; G.master.connect(G.mAn); G.mAn.connect(OUT);
    G.bus = AC.createGain(); G.comp = AC.createDynamicsCompressor(); G.comp.threshold.value = -24; G.comp.ratio.value = 4; G.busIn = AC.createGain(); G.bAn = AC.createAnalyser(); G.bAn.fftSize = 512;
    G.busIn.connect(G.bus); G.bus.connect(G.bAn); G.bAn.connect(G.master);
    const len = AC.sampleRate * 2.6, ir = AC.createBuffer(2, len, AC.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    G.revIn = AC.createGain(); G.conv = AC.createConvolver(); G.conv.buffer = ir; G.ret = AC.createGain(); G.rAn = AC.createAnalyser(); G.rAn.fftSize = 512; G.revIn.connect(G.conv); G.conv.connect(G.ret); G.ret.connect(G.rAn); G.rAn.connect(G.master);
    G.dlyIn = AC.createGain(); G.dl = AC.createDelay(2); G.dl.delayTime.value = 60 / MBPM * .75; G.dfb = AC.createGain(); G.dfb.gain.value = .38; G.dlp = AC.createBiquadFilter(); G.dlp.type = "lowpass"; G.dlp.frequency.value = 4000; G.dret = AC.createGain(); G.dAn = AC.createAnalyser(); G.dAn.fftSize = 512;
    G.dlyIn.connect(G.dl); G.dl.connect(G.dlp); G.dlp.connect(G.dfb); G.dfb.connect(G.dl); G.dlp.connect(G.dret); G.dret.connect(G.dAn); G.dAn.connect(G.master);   // a dotted-eighth echo, timed to the loop
    TR.forEach(([k]) => { const c = { in: AC.createGain(), fader: AC.createGain(), pan: AC.createStereoPanner(), mute: AC.createGain(), send: AC.createGain(), send2: AC.createGain(), an: AC.createAnalyser() };
      c.an.fftSize = 512; c.in.connect(c.fader); c.fader.connect(c.pan); c.pan.connect(c.mute); c.mute.connect(c.an); c.mute.connect(c.send); c.send.connect(G.revIn); c.mute.connect(c.send2); c.send2.connect(G.dlyIn); G.ch[k] = c; });
    mixApply(); return G;
  }
  function mixApply() {
    if (!G) return; const anySolo = TR.some(([k]) => MX.ch[k].solo);
    TR.forEach(([k]) => { const s = MX.ch[k], c = G.ch[k]; c.fader.gain.value = s.vol; c.pan.pan.value = s.pan; c.mute.gain.value = s.mute || (anySolo && !s.solo) ? 0 : 1; c.send.gain.value = s.send; c.send2.gain.value = s.send2; c.an.disconnect(); c.an.connect(s.out === "bus" ? G.busIn : G.master); });
    G.bus.gain.value = MX.bus; G.ret.gain.value = MX.rev; G.dret.gain.value = MX.dly; G.master.gain.value = MX.master;
    G.busIn.disconnect(); if (MX.busComp) { G.busIn.connect(G.comp); G.comp.connect(G.bus); } else G.busIn.connect(G.bus);
    const fl = $q("#mixFlow"); if (fl) fl.innerHTML = flowText();
  }
  const flowText = () => TR.map(([k, l]) => { const s = MX.ch[k]; return `${l} → ${s.out === "bus" ? "Bus 1 → " : ""}Master${((x) => x.length ? ` (and ${x.length > 1 ? "sends" : "a send"} → ${x.join(" and ")} → Master)` : "")([s.send > 0 ? "Reverb" : "", s.send2 > 0 ? "Delay" : ""].filter(Boolean))}`; }).join("<br>");
  // a 2-bar loop at 104 BPM
  const MBPM = 104, CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], BASS = [45, 41, 36, 43], LEAD = [76, 74, 72, 74, 76, 79, 76, 74, 72, 69, 72, 74, 72, 71, 67, 69];
  function mixNote(k, t, m, dur) {
    const c = G.ch[k].in;
    if (k === "drums") return;
    const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(); o.type = k === "bass" ? "sawtooth" : k === "keys" ? "triangle" : "square"; o.frequency.value = mtof(m); f.type = "lowpass"; f.frequency.value = k === "bass" ? 700 : k === "lead" ? 2600 : 3000;
    const pk = k === "bass" ? .28 : k === "keys" ? .1 : .07; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + .01); g.gain.setTargetAtTime(pk * .5, t + .02, .2); g.gain.setTargetAtTime(0, t + dur, .05);
    o.connect(f); f.connect(g); g.connect(c); o.start(t); o.stop(t + dur + .4);
  }
  let mxTimer = 0, mxNext = 0, mxI = 0;
  function mixTick() {
    if (!$q('[data-toy="mix"]') && !$q('[data-toy="ma"]')) { mixStop(); return; }
    const e8 = 60 / MBPM / 2;
    while (mxNext < AC.currentTime + .15) {
      const i = mxI % 32, bar = Math.floor(i / 8) % 4, t = mxNext;
      if (i % 4 === 0) drum("kick", t, G.ch.drums.in); if (i % 8 === 4) drum("snare", t, G.ch.drums.in); drum("chh", t, G.ch.drums.in, i % 2 ? .6 : .9);
      if (i % 8 === 0) CH[bar].forEach(m => mixNote("keys", t, m, e8 * 7)); if (i % 2 === 0) mixNote("bass", t, BASS[bar], e8 * 1.6);
      if (i % 2 === 0) mixNote("lead", t, LEAD[(i / 2) % 16], e8 * 1.8);
      mxNext += e8; mxI++;
    }
  }
  function mixStart() { if (!ac()) return; mixGraph(); MX.playing = true; mxNext = AC.currentTime + .1; mxI = 0; mxTimer = setInterval(mixTick, 25); requestAnimationFrame(meters); }
  function mixStop() { MX.playing = false; clearInterval(mxTimer); }
  const buf = new Float32Array(512);
  function level(an) { an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; return Math.sqrt(s / buf.length); }
  function meters() {
    if (!G) return; const set = (id, an) => { const el = document.getElementById(id); if (el) el.style.height = Math.min(100, Math.max(0, (20 * Math.log10(level(an) + 1e-6) + 48) / 48 * 100)) + "%"; };
    TR.forEach(([k]) => set("mtr-" + k, G.ch[k].an)); set("mtr-bus", G.bAn); set("mtr-rev", G.rAn); set("mtr-dly", G.dAn); set("mtr-master", G.mAn);
    if (MX.playing || level(G.mAn) > .001) requestAnimationFrame(meters);
  }
  const dB = v => v <= .001 ? "−∞" : (20 * Math.log10(v)).toFixed(1);
  const strip = (id, label, vol, extra) => `<div class="strip"><b>${label}</b>${extra || ""}<div class="fadebox"><input type="range" class="fader" data-mx="${id}:vol" min="0" max="1.4" step=".01" value="${vol}" aria-label="${label} fader" orient="vertical"><span class="meter" aria-hidden="true"><i id="mtr-${id}"></i></span></div><output data-mxo="${id}">${dB(vol)} dB</output></div>`;
  const mixToy = () => `<div class="toy hw" data-toy="mix" style="--hwc:#3AA6DD;--hwt:#111;--hwf:'hw-syncopate'"><div class="hwplate"><span class="hwname">Mixer</span><span class="hwmodel">MX-4</span></div>
    <div class="toy-row"><button class="play" data-mxb="play">${MX.playing ? "■ Stop" : "▶ Play the loop"}</button><span class="lnote">A 4-bar loop at ${MBPM} BPM in 4/4.</span></div>
    <div class="mixer" tabindex="0" role="region" aria-label="Mixer channels">${TR.map(([k, l]) => { const s = MX.ch[k]; return strip(k, l, s.vol, `
      <div class="ms"><button class="mbtn" data-mx="${k}:mute" aria-pressed="${s.mute}" aria-label="Mute ${l}">M</button><button class="mbtn" data-mx="${k}:solo" aria-pressed="${s.solo}" aria-label="Solo ${l}">S</button></div>
      <label class="mk">Pan<input type="range" data-mx="${k}:pan" min="-1" max="1" step=".05" value="${s.pan}"></label>
      <label class="mk">Send → Reverb<input type="range" data-mx="${k}:send" min="0" max="1" step=".01" value="${s.send}"></label>
      <label class="mk">Send → Delay<input type="range" data-mx="${k}:send2" min="0" max="1" step=".01" value="${s.send2}"></label>
      <label class="mk">Output<select data-mx="${k}:out"><option value="master" ${s.out === "master" ? "selected" : ""}>Master</option><option value="bus" ${s.out === "bus" ? "selected" : ""}>Bus 1</option></select></label>`); }).join("")}
      <span class="mixdiv" aria-hidden="true"></span>
      ${strip("bus", "Bus 1", MX.bus, `<label class="mk"><input type="checkbox" data-mx="bus:comp" ${MX.busComp ? "checked" : ""}> Compressor</label>`)}
      ${strip("rev", "Reverb return", MX.rev, `<p class="mk lnote">An aux (FX) bus fed by the sends.</p>`)}
      ${strip("dly", "Delay return", MX.dly, `<p class="mk lnote">A second aux bus: a dotted-eighth echo.</p>`)}
      ${strip("master", "Master", MX.master)}</div>
    <p class="lnote"><b>Signal flow:</b><br><span id="mixFlow">${flowText()}</span></p></div>`;
  document.addEventListener("input", e => { const x = e.target.closest("[data-mx]"); if (!x) return; const [id, k] = x.dataset.mx.split(":"), v = +x.value;
    if (k === "vol") { if (id === "bus") MX.bus = v; else if (id === "rev") MX.rev = v; else if (id === "dly") MX.dly = v; else if (id === "master") MX.master = v; else MX.ch[id].vol = v; const o = $q(`[data-mxo="${id}"]`); if (o) o.textContent = dB(v) + " dB"; }
    if (k === "pan" || k === "send" || k === "send2") MX.ch[id][k] = v; mixApply(); });
  document.addEventListener("change", e => { const x = e.target.closest("[data-mx]"); if (!x) return; const [id, k] = x.dataset.mx.split(":");
    if (k === "out") MX.ch[id].out = x.value; if (k === "comp") MX.busComp = x.checked; mixApply(); });
  document.addEventListener("click", e => { const x = e.target.closest("[data-mx]"); if (x && x.tagName === "BUTTON") { const [id, k] = x.dataset.mx.split(":"); MX.ch[id][k] = !MX.ch[id][k]; x.setAttribute("aria-pressed", MX.ch[id][k]); mixApply(); return; }
    const b = e.target.closest('[data-mxb="play"]'); if (b) { if (G && G.mc) { G.mc.out.gain.value = 0; G.mc.dry.gain.value = 1; } MX.playing ? mixStop() : mixStart(); b.textContent = MX.playing ? "■ Stop" : "▶ Play the loop"; } });
  // ================= external MIDI keyboards (Web MIDI), shared by the MIDI playground and the synth =================
  let midiAcc = null;
  function synthMidi(b) {
    const [st, d1 = 0, d2 = 0] = b, type = st & 0xF0;
    if (type === 0x90 && d2 > 0) { KB.synth.on(d1, d2); const el = $q(`[data-kb="synth"] [data-kbn="${d1}"]`); if (el) el.classList.add("on"); }
    else if (type === 0x80 || type === 0x90) { if (SY.sus) SY.held.add(d1); else KB.synth.off(d1); const el = $q(`[data-kb="synth"] [data-kbn="${d1}"]`); if (el) el.classList.remove("on"); }
    else if (type === 0xE0) { SY.bend = (((d2 << 7) | d1) - 8192) / 8192 * 200; SY.voices.forEach(v => v.setBend(SY.bend)); }
    else if (type === 0xB0 && d1 === 1) { SY.lfoDepth = d2 / 127; const s = $q('[data-sy="lfoDepth"]'), o = $q('[data-syo="lfoDepth"]'); if (s) s.value = SY.lfoDepth; if (o) o.textContent = FMT.lfoDepth(SY.lfoDepth); }
    else if (type === 0xB0 && d1 === 64) { SY.sus = d2 >= 64; if (!SY.sus) { SY.held.forEach(m => KB.synth.off(m)); SY.held.clear(); } }
    const st2 = $q("#syMidi"); if (st2 && type === 0x90 && d2 > 0) st2.textContent = `Last note from your keyboard: ${nn(d1)}, velocity ${d2}.`;
  }
  function connectMidi(report) {
    if (!navigator.requestMIDIAccess) { report("This browser can't use MIDI devices. Try Chrome, Edge or Opera on a computer."); return; }
    navigator.requestMIDIAccess().then(acc => { midiAcc = acc; const hook = () => { let n = 0; acc.inputs.forEach(inp => { n++; inp.onmidimessage = ev => { if (ev.data[0] >= 0xF0) return; if ((ev.data[0] & 0xf0) === 0x90 && ev.data[2] > 0 && (document.hidden || !document.hasFocus())) return;   // only the tab in use plays
 const b = [...ev.data]; if ($q('[data-toy="synth"]')) synthMidi(b); else if ($q('[data-toy="midi"]')) midiIn(b, true); }; }); return n; };
      const n = hook(); acc.onstatechange = () => hook(); report(n ? `Listening to ${n} MIDI input${n > 1 ? "s" : ""}. Play your keyboard.` : "No MIDI keyboard found. Connect one (USB or Bluetooth) and press the button again."); },
      () => report("MIDI access was blocked. Allow it in the browser's site settings and try again."));
  }

  // ================= pitch-correction simulator =================
  const AT = { take: null, speed: 20, key: "C major", amt: 100 };
  const SCALES = { "C major": [0, 2, 4, 5, 7, 9, 11], "A minor (natural)": [9, 11, 0, 2, 4, 5, 7], "C major pentatonic": [0, 2, 4, 7, 9], "Chromatic": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] };
  const MEL = [[60, .5], [62, .5], [64, .7], [65, .45], [67, 1.1], [65, .45], [64, .5], [62, .5], [60, 1.2]];
  function sing() {   // a slightly out-of-tune "take": scoops, wrong intonation, vibrato and drift; pitch in MIDI (fractional) every 10 ms
    const fr = 100, pts = []; let t = 0;
    MEL.forEach(([m, d], i) => { const off = (Math.random() * 2 - 1) * .38, scoop = -(.4 + Math.random() * .6), n = Math.round(d * fr), vibStart = .25 * fr;
      for (let k = 0; k < n; k++) { const tt = k / fr, sc = scoop * Math.exp(-tt / .06), vib = k > vibStart ? .22 * Math.sin(2 * Math.PI * 5.4 * tt) * Math.min(1, (k - vibStart) / 20) : 0, drift = .12 * Math.sin(2 * Math.PI * .7 * (t + tt) + i);
        pts.push(m + off + sc + vib + drift); }
      t += d; });
    return pts;
  }
  function correct(p) {
    const sc = SCALES[AT.key], a = 1 - Math.exp(-10 / Math.max(.001, AT.speed)), out = []; let c = 0;
    p.forEach(x => { if (x == null) { out.push(null); c = 0; return; } let best = 0, bd = 99; for (let o = -1; o <= 1; o++) sc.forEach(pc => { const cand = Math.round(x / 12 + o) * 12 + pc, d = Math.abs(cand - x); if (d < bd) { bd = d; best = cand; } });
      const want = (best - x) * AT.amt / 100; c = AT.speed <= 0 ? want : c + (want - c) * a; out.push(x + c); });
    return out;
  }
  function atGraph() {
    const p = AT.take, q = correct(p), W = 640, H = 220, v = p.filter(m => m != null), mid = v.length ? Math.round(v.slice().sort((a, b) => a - b)[v.length >> 1]) : 64,
      lo = Math.min(mid - 5.5, Math.floor(Math.min(...v, 99) - .5)), hi = Math.max(mid + 4.5, Math.ceil(Math.max(...v, 0) + .5)), x = i => 34 + (W - 40) * i / p.length, y = m => H - 14 - (H - 24) * (m - lo) / (hi - lo);
    let g = ""; for (let m = Math.ceil(lo); m <= hi; m++) { const pc = ((m % 12) + 12) % 12, inS = SCALES[AT.key].includes(pc); g += `<line x1="34" x2="${W - 6}" y1="${y(m)}" y2="${y(m)}" stroke="currentColor" stroke-opacity="${inS ? .35 : .1}" stroke-dasharray="${inS ? "" : "3 4"}"/>${inS ? `<text x="2" y="${y(m) + 4}" font-size="11" fill="currentColor">${nn(m)}</text>` : ""}`; }
    const path = a => a.map((m, i) => m == null ? "" : (i && a[i - 1] != null ? "L" : "M") + x(i).toFixed(1) + "," + y(m).toFixed(1)).join("");
    return `<svg viewBox="0 0 ${W} ${H}" class="atsvg" role="img" aria-label="Pitch graph: the sung pitch (grey) wavers and misses the notes; the corrected pitch (red) ${AT.speed < 5 ? "jumps straight onto each note" : "is pulled toward each note"}.">${g}<path d="${path(p)}" fill="none" stroke="#888" stroke-width="2"/><path d="${path(q)}" fill="none" stroke="#c0392b" stroke-width="2.5"/></svg>`;
  }
  // ----- your own voice: record from the microphone, track its pitch, then retune it -----
  function atTrack(buf) {   // pitch in MIDI every 10 ms (null where there is no clear pitch), from an ~11 kHz copy
    const sr0 = buf.sampleRate, d0 = buf.getChannelData(0), st = Math.max(1, Math.round(sr0 / 11025)), sr = sr0 / st, n = Math.floor(d0.length / st), x = new Float32Array(n);
    for (let i = 0; i < n; i++) { let a = 0; for (let k = 0; k < st; k++) a += d0[i * st + k]; x[i] = a / st; }
    let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(x[i]));
    const W = 512, hop = sr / 100, minL = Math.floor(sr / 1000), maxL = Math.ceil(sr / 70), out = [], df = new Float32Array(maxL + 2);
    for (let f = 0; f * hop + W + maxL < n; f++) { const s0 = Math.floor(f * hop); let e = 0; for (let i = 0; i < W; i++) e += x[s0 + i] * x[s0 + i];
      if (Math.sqrt(e / W) < Math.max(.006, pk * .05)) { out.push(null); continue; }
      let run = 0, best = -1; df[0] = 1;
      for (let L = 1; L <= maxL; L++) { let d = 0; for (let i = 0; i < W; i++) { const q = x[s0 + i] - x[s0 + i + L]; d += q * q; } run += d; df[L] = run ? d * L / run : 1;
        if (L >= minL && df[L] < .15 && df[L] <= df[L - 1] && best < 0) { while (L < maxL) { L++; let d2 = 0; for (let i = 0; i < W; i++) { const q = x[s0 + i] - x[s0 + i + L]; d2 += q * q; } run += d2; df[L] = d2 * L / run; if (df[L] > df[L - 1]) { best = L - 1; break; } } break; } }
      if (best < 0) { out.push(null); continue; }
      const a = df[best - 1], b = df[best], c = df[best + 1] ?? b, sh = (a - c) / (2 * (a - 2 * b + c) || 1), per = best + (Math.abs(sh) < 1 ? sh : 0);
      out.push(69 + 12 * Math.log2(sr / per / 440)); }
    for (let i = 1; i < out.length - 1; i++) if (out[i] != null && out[i - 1] == null && out[i + 1] == null) out[i] = null;   // drop single-frame blips
    return out;
  }
  function atShift(buf, from, to) {   // granular pitch shift: each 10 ms frame moves by its own ratio; the timing stays the same
    const sr = buf.sampleRate, x = buf.getChannelData(0), N = 1024, H = N / 4, y = new Float32Array(x.length), wsum = new Float32Array(x.length), win = Float32Array.from({ length: N }, (_, k) => .5 - .5 * Math.cos(2 * Math.PI * k / N));
    for (let c = 0; c + N < x.length; c += H) { const f = Math.min(from.length - 1, Math.round((c + N / 2) / sr * 100)), r = from[f] == null || to[f] == null ? 1 : Math.pow(2, (to[f] - from[f]) / 12), mid = c + N / 2;
      for (let k = 0; k < N; k++) { const pos = mid + (k - N / 2) * r, i = Math.floor(pos), fr = pos - i; if (i < 0 || i + 1 >= x.length) continue; y[c + k] += (x[i] * (1 - fr) + x[i + 1] * fr) * win[k]; wsum[c + k] += win[k]; } }
    for (let i = 0; i < y.length; i++) if (wsum[i] > .1) y[i] /= wsum[i];
    const b = AC.createBuffer(1, y.length, sr); b.getChannelData(0).set(y); return b;
  }
  let atSrc = null;
  function atPlayBuf(b) { if (atSrc) try { atSrc.stop(); } catch (e) {} atSrc = AC.createBufferSource(); atSrc.buffer = b; atSrc.connect(OUT); atSrc.start(); }
  async function atRecord(btn) {
    const say = t => { const e = $q("#atRecS"); if (e) e.textContent = t; };
    if (AT.rec) { AT.rec.stop(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { say("This browser can't record from a microphone."); return; }
    if (!ac()) return; let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }); }
    catch (e) { say("Microphone access was blocked. Allow the microphone for this site in the browser's settings, then try again."); return; }
    const chunks = [], rec = new MediaRecorder(stream); AT.rec = rec; btn.textContent = "■ Stop recording"; btn.setAttribute("aria-pressed", "true");
    say("Recording… sing a short phrase (up to 10 seconds), then press Stop. Headphones help.");
    const lim = setTimeout(() => rec.state === "recording" && rec.stop(), 10000);
    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = async () => { clearTimeout(lim); stream.getTracks().forEach(t => t.stop()); AT.rec = null; btn.textContent = "● Record your voice"; btn.setAttribute("aria-pressed", "false"); say("Analyzing the pitch…");
      try { const ab = await new Blob(chunks, { type: rec.mimeType }).arrayBuffer(), buf = await AC.decodeAudioData(ab), take = atTrack(buf);
        if (take.filter(m => m != null).length < 20) { say("I couldn't hear a clear pitch. Try singing a little louder and closer to the microphone, on a vowel like \"ah\"."); return; }
        AT.voice = buf; AT.take = take; AT.fixedBuf = null; const g = $q("#atG"); if (g) g.innerHTML = atGraph(); const ag = $q('[data-at="again"]'); if (ag) ag.textContent = "Back to the sample singer";
        say(`Recorded ${buf.duration.toFixed(1)} s of your voice. Press ▶ Corrected to hear it retuned to ${AT.key}; change the key, retune speed and amount, then play it again.`); }
      catch (e) { say("That recording couldn't be read: " + e.message); } };
    rec.start();
  }
  function atPlay(which) {
    if (!ac()) return;
    if (AT.voice) { if (which === "orig") { atPlayBuf(AT.voice); return; } const k = AT.key + AT.speed + "/" + AT.amt; if (!AT.fixedBuf || AT.fixedK !== k) { AT.fixedBuf = atShift(AT.voice, AT.take, correct(AT.take)); AT.fixedK = k; } atPlayBuf(AT.fixedBuf); return; } if (!AT.take) AT.take = sing(); const curve = which === "orig" ? AT.take : correct(AT.take), t0 = AC.currentTime + .05, T = curve.length / 100;
    const o = AC.createOscillator(), g = AC.createGain(), mix = AC.createGain(); o.type = "sawtooth";
    o.frequency.setValueCurveAtTime(Float32Array.from(curve, m => mtof(m)), t0, T);
    [[700, 8, 1], [1220, 10, .5], [2600, 12, .25]].forEach(([f, qv, a]) => { const bp = AC.createBiquadFilter(), ga = AC.createGain(); bp.type = "bandpass"; bp.frequency.value = f; bp.Q.value = qv; ga.gain.value = a * 2.2; o.connect(bp); bp.connect(ga); ga.connect(mix); });
    mix.connect(g); g.connect(OUT); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.35, t0 + .05);
    let t = 0; MEL.forEach(([, d]) => { g.gain.setValueAtTime(.35, t0 + t + .02); g.gain.linearRampToValueAtTime(.12, t0 + t + d - .02); g.gain.linearRampToValueAtTime(.35, t0 + t + d); t += d; });
    g.gain.linearRampToValueAtTime(0, t0 + T); o.start(t0); o.stop(t0 + T + .05);
  }
  const atToy = () => { if (!AT.take) AT.take = sing(); return `<div class="toy hw" data-toy="at" style="--hwc:#9B5DE5;--hwt:#fff;--hwf:'hw-krona-one'"><div class="hwplate"><span class="hwname">Pitch Correction</span><span class="hwmodel">AT-1</span></div>
    <div class="toy-row"><button class="play" data-at="orig">▶ Original take</button><button class="play" data-at="fixed">▶ Corrected</button><button class="play" data-at="again">${AT.voice ? "Back to the sample singer" : "Sing a new take"}</button></div>
    <div class="toy-row"><button class="play" data-at="rec" aria-pressed="false">● Record your voice</button><span class="small" id="atRecS" aria-live="polite">${AT.voice ? `Using your recording (${AT.voice.duration.toFixed(1)} s).` : "Or record yourself with the computer's microphone and auto-tune your own voice. It stays on this device."}</span></div>
    <div class="toy-row"><label>Key / scale <select data-atx="key">${Object.keys(SCALES).map(k => `<option ${k === AT.key ? "selected" : ""}>${k}</option>`).join("")}</select></label>
      <label>Retune speed <input type="range" data-atx="speed" min="0" max="400" step="5" value="${AT.speed}"><output id="atSpd">${AT.speed} ms</output></label>
      <label>Amount <input type="range" data-atx="amt" min="0" max="100" step="5" value="${AT.amt}"><output id="atAmt">${AT.amt}%</output></label></div>
    <div class="toy-row"><button class="play" data-atp="0,100">Robot (0 ms)</button><button class="play" data-atp="40,100">Firm (40 ms)</button><button class="play" data-atp="150,80">Natural (150 ms)</button><button class="play" data-atp="0,0">Off</button></div>
    <div id="atG">${atGraph()}</div>
    <p class="lnote">Grey: the singer's pitch (gaps are breaths and consonants). Red: after correction. Faint lines are scale notes. Fast retune speeds remove scoops and vibrato and make the jumps between notes sound stepped; slow speeds only nudge long notes into tune.</p></div>`; };
  document.addEventListener("click", e => { const b = e.target.closest("[data-at]"); if (b) { const k = b.dataset.at; if (k === "rec") { atRecord(b); return; } if (k === "again") { AT.voice = null; AT.fixedBuf = null; AT.take = sing(); const r = $q("#atRecS"); if (r) r.textContent = "Back to the sample singer."; b.textContent = "Sing a new take"; const g = $q("#atG"); if (g) g.innerHTML = atGraph(); atPlay("orig"); } else atPlay(k); return; }
    const pr = e.target.closest("[data-atp]"); if (pr) { const [s, a] = pr.dataset.atp.split(",").map(Number); AT.speed = s; AT.amt = a; const t = $q('[data-toy="at"]'); if (t) t.outerHTML = atToy(); atPlay("fixed"); } });
  document.addEventListener("input", e => { const x = e.target.closest("[data-atx]"); if (!x || x.tagName !== "INPUT") return; AT[x.dataset.atx] = +x.value; $q("#atSpd").textContent = AT.speed + " ms"; $q("#atAmt").textContent = AT.amt + "%"; $q("#atG").innerHTML = atGraph(); });
  document.addEventListener("change", e => { const x = e.target.closest('[data-atx="key"]'); if (!x) return; AT.key = x.value; $q("#atG").innerHTML = atGraph(); });

  // ================= mastering chain (on the mixer's master output) =================
  const MA = { on: true, low: 0, high: 0, thr: -18, ratio: 2, drive: 0, ceil: -1 };
  function masterChain() {
    mixGraph(); if (G.mc) return G.mc; const c = G.mc = {};
    c.in = AC.createGain(); c.low = AC.createBiquadFilter(); c.low.type = "lowshelf"; c.low.frequency.value = 100; c.high = AC.createBiquadFilter(); c.high.type = "highshelf"; c.high.frequency.value = 8000;
    c.comp = AC.createDynamicsCompressor(); c.comp.attack.value = .02; c.comp.release.value = .2; c.comp.knee.value = 6; c.drive = AC.createGain();
    c.lim = AC.createDynamicsCompressor(); c.lim.knee.value = 0; c.lim.ratio.value = 20; c.lim.attack.value = .001; c.lim.release.value = .08;
    c.out = AC.createGain(); c.clip = AC.createWaveShaper(); c.in.connect(c.low); c.low.connect(c.high); c.high.connect(c.comp); c.comp.connect(c.drive); c.drive.connect(c.lim); c.lim.connect(c.clip); c.clip.connect(c.out);   // the wave shaper is a final safety clip at the ceiling
    // K-weighting for an approximate loudness meter
    c.k1 = AC.createBiquadFilter(); c.k1.type = "highshelf"; c.k1.frequency.value = 1681; c.k1.gain.value = 4; c.k2 = AC.createBiquadFilter(); c.k2.type = "highpass"; c.k2.frequency.value = 38; c.kan = AC.createAnalyser(); c.kan.fftSize = 2048;
    c.pan = AC.createAnalyser(); c.pan.fftSize = 2048;
    G.master.disconnect(); G.master.connect(c.in); c.out.connect(G.mAn); c.out.connect(c.pan); c.out.connect(c.k1); c.k1.connect(c.k2); c.k2.connect(c.kan);
    c.dry = AC.createGain(); c.in.connect(c.dry); c.dry.connect(G.mAn); c.dry.connect(c.pan); c.dry.connect(c.k1);
    maApply(); return c;
  }
  function maApply() {
    const c = G && G.mc; if (!c) return;
    c.low.gain.value = MA.low; c.high.gain.value = MA.high; c.comp.threshold.value = MA.thr; c.comp.ratio.value = MA.ratio; c.drive.gain.value = Math.pow(10, MA.drive / 20); c.lim.threshold.value = MA.ceil - 1; { const cl = Math.pow(10, MA.ceil / 20), n = 2049, cu = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; cu[i] = Math.max(-cl, Math.min(cl, x)); } c.clip.curve = cu; }
    lufsAcc = [];
    c.out.gain.value = MA.on ? 1 : 0; c.dry.gain.value = MA.on ? 0 : 1;
  }
  const kbuf = new Float32Array(2048); var lufsAcc = []; let maRaf = 0;
  function maMeter() {
    const c = G && G.mc, el = $q("#maRead"); if (!c || !el) return;
    c.pan.getFloatTimeDomainData(kbuf); let pk = 0; for (let i = 0; i < kbuf.length; i++) pk = Math.max(pk, Math.abs(kbuf[i]));
    c.kan.getFloatTimeDomainData(kbuf); let ms = 0; for (let i = 0; i < kbuf.length; i++) ms += kbuf[i] * kbuf[i]; ms /= kbuf.length; lufsAcc.push(ms); if (lufsAcc.length > 60) lufsAcc.shift();
    const mean = lufsAcc.reduce((a, b) => a + b, 0) / lufsAcc.length, lufs = -0.691 + 10 * Math.log10(mean * 2 + 1e-12), gr = MA.on ? c.comp.reduction + c.lim.reduction : 0;
    if (!(maRaf % 6)) el.innerHTML = `<span>Peak <b>${pk > 0 ? (20 * Math.log10(pk)).toFixed(1) : "−∞"} dBFS</b></span><span>Loudness ≈ <b>${MX.playing ? lufs.toFixed(1) : "—"} LUFS</b></span><span>Gain reduction <b>${(-gr).toFixed(1)} dB</b></span>`;
    maRaf++; if (MX.playing) requestAnimationFrame(maMeter);
  }
  const maSl = (k, label, min, max, step, unit) => `<label class="syk">${label}<input type="range" data-ma="${k}" min="${min}" max="${max}" step="${step}" value="${MA[k]}"><output data-mao="${k}">${MA[k]} ${unit}</output></label>`;
  const maToy = () => `<div class="toy hw" data-toy="ma" style="--hwc:#C9A227;--hwt:#111;--hwf:'hw-turret-road'"><div class="hwplate"><span class="hwname">Mastering</span><span class="hwmodel">MA-2</span></div>
    <div class="toy-row"><button class="play" data-mab="play">${MX.playing ? "■ Stop" : "▶ Play the mix"}</button><button class="play" data-mab="ab" aria-pressed="${MA.on}">Mastering chain ${MA.on ? "on" : "off (bypassed)"}</button><button class="play" data-mab="loud">Preset: loud</button><button class="play" data-mab="gentle">Preset: gentle</button><button class="play" data-mab="flat">Reset</button></div>
    <div class="sygrid"><fieldset><legend>1. EQ</legend>${maSl("low", "Low shelf 100 Hz", -12, 12, .5, "dB")}${maSl("high", "High shelf 8 kHz", -12, 12, .5, "dB")}</fieldset>
      <fieldset><legend>2. Bus compressor</legend>${maSl("thr", "Threshold", -40, 0, 1, "dB")}${maSl("ratio", "Ratio", 1, 10, .5, ": 1")}</fieldset>
      <fieldset><legend>3. Limiter</legend>${maSl("drive", "Input gain", 0, 18, .5, "dB")}${maSl("ceil", "Ceiling", -6, 0, .1, "dBFS")}</fieldset></div>
    <p class="mameter" id="maRead" aria-live="off"><span>Peak <b>—</b></span><span>Loudness ≈ <b>— LUFS</b></span><span>Gain reduction <b>0.0 dB</b></span></p>
    <p class="lnote">This plays the loop from the Try a mixer step, with its current mix. Push the limiter's input gain up and compare with the chain bypassed: louder at first, but the drums lose their punch. The loudness reading is an approximation of short-term LUFS: the loud preset lands near −5 LUFS, about 9 dB above a −14 LUFS streaming target, so a streaming service would simply turn it down.</p></div>`;
  document.addEventListener("input", e => { const x = e.target.closest("[data-ma]"); if (!x) return; const k = x.dataset.ma; MA[k] = +x.value; const o = $q(`[data-mao="${k}"]`); if (o) o.textContent = MA[k] + " " + ({ low: "dB", high: "dB", thr: "dB", ratio: ": 1", drive: "dB", ceil: "dBFS" })[k]; maApply(); });
  document.addEventListener("click", e => { const b = e.target.closest("[data-mab]"); if (!b) return; const k = b.dataset.mab;
    if (k === "play") { if (MX.playing) mixStop(); else { if (!ac()) return; masterChain(); mixStart(); lufsAcc = []; requestAnimationFrame(maMeter); } b.textContent = MX.playing ? "■ Stop" : "▶ Play the mix"; return; }
    if (k === "ab") MA.on = !MA.on;
    if (k === "loud") Object.assign(MA, { on: true, low: 2, high: 2.5, thr: -24, ratio: 4, drive: 12, ceil: -0.3 });
    if (k === "gentle") Object.assign(MA, { on: true, low: 1, high: 1.5, thr: -16, ratio: 1.5, drive: 3, ceil: -1 });
    if (k === "flat") Object.assign(MA, { on: true, low: 0, high: 0, thr: -18, ratio: 2, drive: 0, ceil: -1 });
    if (G) { masterChain(); maApply(); } const t = $q('[data-toy="ma"]'); if (t) t.outerHTML = maToy(); });
  // ===================== end of toys =====================

  const F = {
    audio: [
      ["The sample rate of digital audio is…", "how many times per second the sound wave is measured", ["how loud the audio is", "how many bits each sample has", "how many tracks there are"], "CD audio uses 44,100 samples per second (44.1 kHz); video and most production work use 48 kHz."],
      ["The highest frequency a digital system can record is…", "half the sample rate (the Nyquist frequency)", ["the sample rate", "twice the sample rate", "20 Hz"], "At 44.1 kHz that's 22,050 Hz, just above the limit of human hearing."],
      ["Bit depth sets…", "how precisely each sample's level is stored, and so the dynamic range", ["the highest pitch", "the tempo", "the number of channels"], "Each bit adds about 6 dB: 16-bit ≈ 96 dB, 24-bit ≈ 144 dB in theory."],
      ["WAV and AIFF files are usually…", "uncompressed", ["lossy, like MP3", "MIDI files", "video files"], "FLAC and ALAC are lossless compressed; MP3, AAC and Ogg Vorbis are lossy."],
      ["A lossy format such as MP3 or AAC makes files smaller by…", "discarding detail that listeners are less likely to notice", ["lowering the pitch", "removing the drums", "storing only MIDI"], "Good for streaming and portable listening; keep lossless masters for production."],
      ["Latency in a recording setup is…", "the delay between a sound going in and coming back out", ["the length of a song", "a kind of distortion", "the tempo of the click"], "Smaller audio buffers lower the latency but work the computer harder."],
      ["Clipping happens when…", "a digital signal goes above 0 dBFS, the loudest level the system can store", ["the volume is too low", "the sample rate is too high", "a MIDI note is too long"], "The waveform's peaks are flattened and it distorts. Leave headroom when recording."],
      ["An audio interface…", "converts between analog sound (mics, speakers) and digital audio for the computer", ["is a kind of synthesizer", "prints sheet music", "is a streaming service"], "It contains the analog-to-digital and digital-to-analog converters, mic preamps and headphone outputs."],
      ["MIDI carries…", "performance instructions (which note, how hard, when), not sound", ["recorded audio", "MP3 files", "sheet music images"], "A synthesizer or sampler turns MIDI into sound."],
      ["MIDI note velocity runs from…", "0 to 127", ["0 to 100", "1 to 16", "0 to 255"], "Velocity usually controls loudness and brightness. MIDI 1.0 has 16 channels."],
    ],
    daw: [
      ["DAW stands for…", "digital audio workstation", ["digital audio waveform", "direct audio wiring", "dynamic audio window"], "Software for recording, editing, arranging and mixing audio and MIDI."],
      ["Editing in a DAW is usually non-destructive, meaning…", "the original recordings aren't changed; edits can be undone or adjusted", ["edits permanently overwrite the files", "you can't cut audio", "only MIDI can be edited"], "Clips point to the audio files; trimming, fades and moves can be revised later."],
      ["An insert effect on a track…", "processes that track's whole signal (e.g. EQ, compression)", ["is shared by many tracks", "records new audio", "changes the tempo"], "Insert effects are in the signal chain; effects like reverb are often put on a shared bus and fed with sends."],
      ["A send…", "routes a copy of a track's signal to a bus, often with a shared reverb or delay", ["deletes the track", "exports the song", "quantizes MIDI"], "Several tracks can share one reverb, which saves processing and glues the mix together."],
      ["Automation in a DAW…", "records changes to settings (volume, pan, effect levels) over time", ["writes the melody", "adds a click track", "converts audio to MIDI"], "Drawn as lines or curves on a track's lane."],
      ["Quantizing MIDI notes…", "moves them toward the nearest grid position", ["changes their pitch", "makes them louder", "turns them into audio"], "Partial quantize or swing settings keep some human feel."],
      ["The piano roll shows…", "MIDI notes as bars on a grid of pitch against time", ["audio waveforms", "the mixer", "a printed score"], "Bar length = duration; vertical position = pitch."],
      ["Common plug-in formats are…", "VST3, AU and AAX", ["MP3, WAV and AIFF", "PDF, PNG and SVG", "MIDI, OSC and DMX"], "AU is Apple's; AAX is for Pro Tools; VST3 works in most DAWs."],
      ["'Bouncing' a mix means…", "rendering the tracks and effects into a single audio file", ["deleting the project", "speeding it up", "printing the score"], "Also called exporting or mixdown."],
      ["Which DAW layout is built around launching loops and clips in real time?", "a clip (session) view, as in Ableton Live or Bitwig", ["a notation view", "a cue sheet", "a tape machine"], "Most DAWs also have a linear timeline (arrangement) view."],
      ["A chorus effect works by…", "mixing in copies delayed by a few tens of milliseconds whose delay time slowly wobbles", ["repeating the sound every beat", "clipping the waveform", "turning down loud moments"], "The wobbling delay makes the copies drift slightly out of tune, like several players on one part."],
      ["A compressor with a 4:1 ratio…", "lets the signal rise only 1 dB for every 4 dB it goes above the threshold", ["makes the track 4 times louder", "cuts frequencies above 4 kHz", "repeats the sound 4 times"], "Compression reduces the level of whatever exceeds the threshold; makeup gain restores the overall level."],
      ["Tremolo is a regular change of…", "volume", ["pitch", "tempo", "stereo position only"], "Vibrato is a regular change of pitch; tremolo changes loudness."],
      ["Reverb differs from delay in that it…", "blends thousands of reflections into a smooth tail instead of distinct repeats", ["changes the pitch", "removes noise", "only works on drums"], "Delay gives audible echoes; reverb simulates the many reflections of a room."],
    ],
    synth: [
      ["In subtractive synthesis, the filter…", "removes some overtones from a bright oscillator wave", ["adds new notes", "changes the tempo", "records audio"], "A low-pass filter's cutoff sets how bright the sound is; resonance boosts the area near the cutoff."],
      ["ADSR stands for…", "attack, decay, sustain, release", ["audio, delay, sample, rate", "amplitude, distortion, sine, reverb", "attack, delay, sweep, reverse"], "An envelope shapes a sound over time from key-down to after key-up."],
      ["An LFO (low-frequency oscillator) is used to…", "move another setting slowly and repeatedly, e.g. vibrato or a filter wobble", ["make the bass notes", "record vocals", "set the sample rate"], "It runs below the audible range, typically under 20 Hz."],
      ["A sawtooth wave is…", "bright, containing all the harmonics", ["pure, with no harmonics", "only odd harmonics", "silent"], "Square waves have odd harmonics; sine waves have none."],
      ["FM synthesis makes tones by…", "using one oscillator to vary another's frequency very fast", ["filtering noise", "playing back recordings", "layering drum loops"], "Known for bells, metallic tones and electric pianos."],
      ["A sampler or sample library…", "plays recordings of real sounds, mapped across the keyboard", ["synthesizes sine waves only", "prints parts", "measures loudness"], "Orchestral libraries record each instrument at several dynamics and articulations."],
      ["Polyphony on a synthesizer means…", "how many notes it can play at once", ["how loud it is", "how many presets it has", "its tuning system"], "A monophonic synth plays one note at a time."],
      ["Wavetable synthesis…", "moves through a series of stored single-cycle waveforms", ["only uses sine waves", "needs a microphone", "is the same as sampling a whole song"], "Sweeping the wavetable position changes the timbre over time."],
      ["A virtual instrument is…", "software that makes sound inside the DAW from MIDI", ["a hardware keyboard", "an audio interface", "a microphone model"], "Also called a soft synth or instrument plug-in."],
    ],
    nota: [
      ["Retune speed in automatic pitch correction controls…", "how quickly a note is pulled to the target pitch (0 = instantly, the robotic effect)", ["the tempo", "the reverb length", "the key signature"], "Slower speeds keep natural scoops and vibrato."],
      ["Graphical pitch editors such as Melodyne show sung notes as…", "blobs you can move, re-center and reshape note by note", ["sheet music only", "waveforms that can't be changed", "MIDI controller lanes"], "They can even change the melody."],
      ["The last processor in a typical mastering chain is…", "a limiter", ["a reverb", "a de-esser", "a microphone preamp"], "It sets the final level and catches peaks below a ceiling."],
      ["Streaming services normalize loudness, so a very loud, squashed master…", "is turned down to the same level and mostly loses punch", ["always sounds louder to listeners", "is rejected", "plays in mono"], "Spotify's and YouTube's targets are about −14 LUFS."],
      ["Dither is added when…", "reducing bit depth, for example from 24-bit to 16-bit", ["adding reverb", "raising the sample rate", "recording vocals"], "It masks small distortion from rounding."],
      ["A condenser microphone usually needs…", "phantom power (+48 V)", ["a battery-free ribbon", "no power", "a MIDI cable"], "Dynamic microphones don't need it."],
      ["MusicXML is used to…", "exchange notated music between notation programs", ["compress audio", "control lights", "stream music"], "Most notation software can import and export it."],
      ["A free, open-source notation program is…", "MuseScore", ["Pro Tools", "Logic Pro", "Auto-Tune"], "Dorico and Sibelius are commercial; LilyPond is a free text-based engraver."],
      ["Step-time entry in notation software means…", "choosing a duration, then entering pitches one at a time", ["recording while a click plays", "singing into a microphone", "scanning paper music"], "Real-time entry records from a MIDI keyboard and needs cleanup."],
      ["Why do notation programs generate parts automatically?", "each player's part comes from the same score data, so changes stay consistent", ["parts are printed in the DAW", "parts are always handwritten", "to save audio space"], "Part layouts still need checking for page turns, cues and multi-bar rests."],
      ["Playback from notation software is…", "a useful check, but no substitute for real players' judgment", ["exactly how an orchestra will sound", "required for printing", "always in perfect balance"], "Libraries can make impossible or badly balanced writing sound fine."],
      ["Pitch-correction software such as Auto-Tune or Melodyne…", "adjusts the pitch of recorded audio, subtly or as an obvious effect", ["writes notation", "adds reverb", "converts MP3 to WAV"], "Fast retune settings give the well-known robotic effect."],
      ["A DAW known as a standard in professional recording studios is…", "Pro Tools", ["MuseScore", "Dorico", "Finale"], "Logic Pro, Ableton Live, Cubase, FL Studio, Studio One and Reaper are also widely used."],
      ["FL Studio became especially popular with…", "beat makers, for its pattern-based step sequencer", ["orchestral engravers", "church organists", "radio announcers"], "Many hip-hop and electronic producers started on it."],
    ],
  };
  const pick = (H, a) => H.rnd(a);
  const GEN = {
    audio: H => {
      const r = Math.random();
      if (r < .4) { const sr = pick(H, [22050, 32000, 44100, 48000, 88200, 96000]), ny = sr / 2; return H.mc(`At a sample rate of ${sr.toLocaleString("en-US")} Hz, what is the highest frequency that can be recorded?`, `${ny.toLocaleString("en-US")} Hz`, [sr, sr * 2, sr / 4, 20000].map(x => `${x.toLocaleString("en-US")} Hz`), `The Nyquist frequency is half the sample rate.`); }
      if (r < .7) { const buf = pick(H, [64, 128, 256, 512, 1024]), sr = pick(H, [44100, 48000]), ms = (buf / sr * 1000).toFixed(1); return H.mc(`A buffer of ${buf} samples at ${sr / 1000} kHz adds about how much delay?`, `${ms} ms`, [(buf / sr * 2000).toFixed(1), (buf / sr * 500).toFixed(1), (buf / 1000).toFixed(1), (buf / 10).toFixed(1)].map(x => `${x} ms`), `${buf} ÷ ${sr} = ${ms} thousandths of a second (each direction adds its own buffer).`); }
      const bits = pick(H, [8, 16, 20, 24]), db = bits * 6; return H.mc(`About how much dynamic range does ${bits}-bit audio have?`, `${db} dB`, [bits * 3, bits * 12, bits * 6 + 20, 120].filter(x => x !== db).map(x => `${x} dB`), `Each bit adds about 6 dB: ${bits} × 6 ≈ ${db} dB.`);
    },
    synth: H => {
      const names = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], n = 36 + Math.floor(Math.random() * 48), nm = names[n % 12] + (Math.floor(n / 12) - 1);
      return H.mc(`Middle C (C4) is MIDI note 60. What MIDI note number is ${nm}?`, String(n), [n + 1, n - 1, n + 12, n - 12].map(String), `One number per semitone: ${nm} is ${n - 60 >= 0 ? n - 60 + " above" : 60 - n + " below"} C4, so ${n}.`);
    },
  };
  // ================= effects rack: a source (built-in loop or the user's file) through a chain of classic effects =================
  const FXD = [   // [id, name, params [key, label, min, max, step, value, unit]]
    ["eq", "EQ", [["low", "Low shelf (100 Hz)", -15, 15, .5, 0, "dB"], ["mid", "Mid boost/cut", -15, 15, .5, 0, "dB"], ["midF", "Mid frequency", 200, 5000, 10, 1000, "Hz"], ["high", "High shelf (6 kHz)", -15, 15, .5, 0, "dB"]]],
    ["filter", "Filter / auto-wah", [["cut", "Cutoff", 100, 10000, 10, 1500, "Hz"], ["q", "Resonance", .5, 20, .1, 6, ""], ["rate", "LFO rate", 0, 8, .1, 2, "Hz"], ["depth", "LFO depth", 0, 100, 1, 60, "%"]]],
    ["dist", "Distortion", [["drive", "Drive", 1, 100, 1, 30, ""], ["tone", "Tone", 500, 12000, 50, 4000, "Hz"], ["mix", "Mix", 0, 100, 1, 100, "%"]]],
    ["lofi", "Lo-fi (bit crusher)", [["bits", "Bit depth", 2, 12, 1, 5, "bits"], ["lp", "Bandwidth", 800, 12000, 50, 4000, "Hz"]]],
    ["comp", "Compressor", [["thr", "Threshold", -60, 0, 1, -28, "dB"], ["ratio", "Ratio", 1, 20, .5, 6, ": 1"], ["atk", "Attack", 0, 200, 1, 5, "ms"], ["rel", "Release", 10, 1000, 10, 150, "ms"], ["makeup", "Makeup gain", 0, 24, .5, 8, "dB"]]],
    ["chorus", "Chorus", [["rate", "Rate", .05, 3, .05, .6, "Hz"], ["depth", "Depth", 0, 8, .1, 3, "ms"], ["mix", "Mix", 0, 100, 1, 50, "%"]]],
    ["flanger", "Flanger", [["rate", "Rate", .05, 3, .05, .25, "Hz"], ["depth", "Depth", 0, 5, .1, 2, "ms"], ["fb", "Feedback", 0, 90, 1, 60, "%"], ["mix", "Mix", 0, 100, 1, 50, "%"]]],
    ["phaser", "Phaser", [["rate", "Rate", .05, 4, .05, .5, "Hz"], ["depth", "Depth", 0, 100, 1, 70, "%"], ["mix", "Mix", 0, 100, 1, 50, "%"]]],
    ["trem", "Tremolo", [["rate", "Rate", .5, 15, .1, 6, "Hz"], ["depth", "Depth", 0, 100, 1, 60, "%"]]],
    ["delay", "Delay / echo", [["time", "Time", 20, 1000, 5, 375, "ms"], ["fb", "Feedback", 0, 90, 1, 40, "%"], ["mix", "Mix", 0, 100, 1, 35, "%"], ["pp", "Ping-pong", 0, 1, 1, 1, ""]]],
    ["reverb", "Reverb", [["size", "Decay", .3, 8, .1, 2.5, "s"], ["pre", "Pre-delay", 0, 150, 1, 20, "ms"], ["mix", "Mix", 0, 100, 1, 30, "%"]]],
  ];
  const FXS = { on: {}, p: {}, src: "drums", buf: {}, playing: false, bypass: false, upName: "" };
  FXD.forEach(([id, , ps]) => { FXS.on[id] = false; FXS.p[id] = Object.fromEntries(ps.map(q => [q[0], q[5]])); });
  // build one chain on any context; returns { input, output, update(), comp }
  function fxChain(C) {
    const node = (t) => C["create" + t](), G = v => { const g = C.createGain(); g.gain.value = v; return g; }, nodes = {};
    const input = G(1); let prev = input;
    const block = (id, build) => { const dry = G(1), wet = G(0), out = G(1), b = build(); prev.connect(dry); prev.connect(b.in); b.out.connect(wet); dry.connect(out); wet.connect(out); nodes[id] = Object.assign(b, { dry, wet }); prev = out; };
    const lfo = (rate, amt, target) => { const o = C.createOscillator(), g = G(amt); o.frequency.value = rate; o.connect(g); g.connect(target); o.start(); return { o, g }; };
    const curveDist = (k) => { const n = 2048, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); } return c; };
    const curveBits = (bits) => { const n = 4096, c = new Float32Array(n), st = Math.pow(2, bits - 1); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.round(x * st) / st; } return c; };
    const ir = (dec) => { const L = Math.floor(C.sampleRate * dec), b = C.createBuffer(2, L, C.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(10, -3 * i / L); } return b; };
    block("eq", () => { const lo = node("BiquadFilter"), mid = node("BiquadFilter"), hi = node("BiquadFilter"); lo.type = "lowshelf"; lo.frequency.value = 100; mid.type = "peaking"; mid.Q.value = 1; hi.type = "highshelf"; hi.frequency.value = 6000; lo.connect(mid); mid.connect(hi); return { in: lo, out: hi, lo, mid, hi }; });
    block("filter", () => { const f = node("BiquadFilter"); f.type = "lowpass"; const l = lfo(2, 0, f.frequency); return { in: f, out: f, f, l }; });
    block("dist", () => { const pre = G(1), ws = node("WaveShaper"), tone = node("BiquadFilter"), d = G(0), w = G(1), out = G(1); ws.oversample = "4x"; tone.type = "lowpass"; pre.connect(ws); ws.connect(tone); tone.connect(w); pre.connect(d); w.connect(out); d.connect(out); return { in: pre, out, ws, tone, d, w }; });
    block("lofi", () => { const lp1 = node("BiquadFilter"), ws = node("WaveShaper"), lp2 = node("BiquadFilter"); lp1.type = lp2.type = "lowpass"; lp1.connect(ws); ws.connect(lp2); return { in: lp1, out: lp2, ws, lp1, lp2 }; });
    block("comp", () => { const c = node("DynamicsCompressor"), mk = G(1); c.knee.value = 3; c.connect(mk); return { in: c, out: mk, c, mk }; });
    const mod = (id, n, fbOn) => block(id, () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), ds = [], fbs = []; inp.connect(dryG); dryG.connect(out);
      for (let i = 0; i < n; i++) { const d = C.createDelay(.1); const fb = G(0); inp.connect(d); d.connect(wetG); if (fbOn) { d.connect(fb); fb.connect(d); } const l = lfo(.5, 0, d.delayTime); ds.push({ d, l }); fbs.push(fb); } wetG.connect(out); return { in: inp, out, ds, fbs, dryG, wetG }; });
    mod("chorus", 3, false); mod("flanger", 1, true);
    block("phaser", () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), aps = []; let p = inp; for (let i = 0; i < 4; i++) { const a = node("BiquadFilter"); a.type = "allpass"; a.frequency.value = 800; a.Q.value = .7; p.connect(a); p = a; aps.push(a); } p.connect(wetG); inp.connect(dryG); dryG.connect(out); wetG.connect(out); const ls = aps.map(a => lfo(.5, 0, a.frequency)); return { in: inp, out, aps, ls, dryG, wetG }; });
    block("trem", () => { const g = G(1); const l = lfo(6, 0, g.gain); return { in: g, out: g, g, l }; });
    block("delay", () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), dl = C.createDelay(2), dr = C.createDelay(2), fbL = G(0), fbR = G(0), mg = C.createChannelMerger(2), x = G(0), y = G(0);
      inp.connect(dryG); dryG.connect(out); inp.connect(dl); dl.connect(fbL); fbL.connect(dr); dr.connect(fbR); fbR.connect(dl); dl.connect(mg, 0, 0); dr.connect(mg, 0, 1); dl.connect(x); x.connect(mg, 0, 1); dr.connect(y); y.connect(mg, 0, 0); mg.connect(wetG); wetG.connect(out); return { in: inp, out, dl, dr, fbL, fbR, x, y, dryG, wetG }; });
    block("reverb", () => { const inp = G(1), out = G(1), dryG = G(1), wetG = G(0), pd = C.createDelay(1), cv = C.createConvolver(); inp.connect(dryG); dryG.connect(out); inp.connect(pd); pd.connect(cv); cv.connect(wetG); wetG.connect(out); return { in: inp, out, pd, cv, dryG, wetG, size: 0 }; });
    const output = prev;
    function update() {
      const P = FXS.p, now = C.currentTime || 0, set = (prm, v) => prm.setTargetAtTime(v, now, .02);
      Object.keys(nodes).forEach(id => { const on = FXS.on[id] && !FXS.bypass; set(nodes[id].wet.gain, on ? 1 : 0); set(nodes[id].dry.gain, on ? 0 : 1); });
      let n = nodes.eq; set(n.lo.gain, P.eq.low); set(n.mid.gain, P.eq.mid); set(n.mid.frequency, P.eq.midF); set(n.hi.gain, P.eq.high);
      n = nodes.filter; set(n.f.frequency, P.filter.cut); set(n.f.Q, P.filter.q); set(n.l.o.frequency, P.filter.rate); set(n.l.g.gain, P.filter.rate ? P.filter.cut * P.filter.depth / 100 * .9 : 0);
      n = nodes.dist; if (n.k !== P.dist.drive) { n.ws.curve = curveDist(P.dist.drive / 5); n.k = P.dist.drive; } set(n.tone.frequency, P.dist.tone); set(n.w.gain, P.dist.mix / 100 * .7); set(n.d.gain, 1 - P.dist.mix / 100);
      n = nodes.lofi; if (n.b !== P.lofi.bits) { n.ws.curve = curveBits(P.lofi.bits); n.b = P.lofi.bits; } set(n.lp1.frequency, P.lofi.lp); set(n.lp2.frequency, P.lofi.lp);
      n = nodes.comp; set(n.c.threshold, P.comp.thr); set(n.c.ratio, P.comp.ratio); set(n.c.attack, P.comp.atk / 1000); set(n.c.release, P.comp.rel / 1000); set(n.mk.gain, Math.pow(10, P.comp.makeup / 20));
      n = nodes.chorus; n.ds.forEach(({ d, l }, i) => { set(d.delayTime, .012 + i * .007); set(l.o.frequency, P.chorus.rate * (1 + i * .23)); set(l.g.gain, P.chorus.depth / 1000); }); set(n.wetG.gain, P.chorus.mix / 100); set(n.dryG.gain, 1 - P.chorus.mix / 200);
      n = nodes.flanger; n.ds.forEach(({ d, l }) => { set(d.delayTime, .003 + P.flanger.depth / 2000); set(l.o.frequency, P.flanger.rate); set(l.g.gain, P.flanger.depth / 2000); }); n.fbs.forEach(f => set(f.gain, P.flanger.fb / 100)); set(n.wetG.gain, P.flanger.mix / 100); set(n.dryG.gain, 1 - P.flanger.mix / 200);
      n = nodes.phaser; n.ls.forEach(l => { set(l.o.frequency, P.phaser.rate); set(l.g.gain, 700 * P.phaser.depth / 100); }); set(n.wetG.gain, P.phaser.mix / 100); set(n.dryG.gain, 1 - P.phaser.mix / 200);
      n = nodes.trem; set(n.l.o.frequency, P.trem.rate); set(n.l.g.gain, P.trem.depth / 200); set(n.g.gain, 1 - P.trem.depth / 200);
      n = nodes.delay; set(n.dl.delayTime, P.delay.time / 1000); set(n.dr.delayTime, P.delay.time / 1000); set(n.fbL.gain, P.delay.pp ? Math.sqrt(P.delay.fb / 100) : P.delay.fb / 100); set(n.fbR.gain, P.delay.pp ? Math.sqrt(P.delay.fb / 100) : 0); set(n.x.gain, P.delay.pp ? 0 : 1); set(n.y.gain, 0); set(n.wetG.gain, P.delay.mix / 100); set(n.dryG.gain, 1);
      n = nodes.reverb; if (n.size !== P.reverb.size) { n.cv.buffer = ir(P.reverb.size); n.size = P.reverb.size; } set(n.pd.delayTime, P.reverb.pre / 1000); set(n.wetG.gain, P.reverb.mix / 100 * 1.4); set(n.dryG.gain, 1 - P.reverb.mix / 250);
    }
    update(); return { input, output, update, comp: nodes.comp.c };
  }
  // built-in sources, rendered once into buffers
  async function fxSource(kind) {
    if (FXS.buf[kind]) return FXS.buf[kind];
    const sr = 44100, bpm = 100, beat = 60 / bpm, D = beat * 8, C = new OfflineAudioContext(2, Math.ceil(sr * D), sr), out = C.createGain(); out.connect(C.destination);
    const keep = { AC, OUT }; AC = C; OUT = out; noise();
    const note = (type, m, t, dur, amp, cut, a = .005, r = .1) => { const o = C.createOscillator(), f = C.createBiquadFilter(), g = C.createGain(); o.type = type; o.frequency.value = mtof(m); f.type = "lowpass"; f.frequency.setValueAtTime(cut * 3, t); f.frequency.setTargetAtTime(cut, t, .08); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + a); g.gain.setTargetAtTime(amp * .4, t + a, .3); g.gain.setTargetAtTime(0, t + dur, r); o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + dur + r * 6); };
    if (kind === "drums") for (let i = 0; i < 32; i++) { const t = i * beat / 4; if (i % 8 === 0 || i === 22) drum("kick", t, out); if (i % 8 === 4) drum("snare", t, out); if (i % 2 === 0) drum("chh", t, out, i % 4 ? .6 : .9); if (i === 30) drum("ohh", t, out); }
    if (kind === "guitar") [[52, 59, 64, 67, 71], [48, 55, 60, 64, 67], [50, 57, 62, 66, 69], [55, 59, 62, 67, 71]].forEach((ch, bar) => [0, 1.5, 2, 3].forEach(bt => ch.forEach((m, k) => note("sawtooth", m, (bar * 2 + bt / 2) * beat + k * .012, beat * .45, .07, 1800, .002, .15))));
    if (kind === "pad") [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]].forEach((ch, bar) => ch.forEach(m => note("sawtooth", m, bar * 2 * beat, 2 * beat - .05, .05, 1400, .3, .4)));
    if (kind === "bass") [40, 40, 43, 45, 36, 36, 38, 43].forEach((m, i) => { note("sawtooth", m, i * beat, beat * .6, .3, 500); note("sawtooth", m + 12, i * beat + beat / 2, beat * .3, .15, 700); });
    if (kind === "vocal") { const mel = [[64, 1], [67, 1], [69, 2], [67, .5], [64, .5], [62, 1], [60, 2]]; let t = 0; mel.forEach(([m, d]) => { const o = C.createOscillator(), g = C.createGain(), mix = C.createGain(), l = C.createOscillator(), lg = C.createGain(); o.type = "sawtooth"; o.frequency.value = mtof(m); l.frequency.value = 5.5; lg.gain.value = 18; l.connect(lg); lg.connect(o.detune); [[730, 10, 1], [1090, 12, .5], [2440, 14, .25]].forEach(([fq, q, a]) => { const bp = C.createBiquadFilter(), ga = C.createGain(); bp.type = "bandpass"; bp.frequency.value = fq; bp.Q.value = q; ga.gain.value = a * 2; o.connect(bp); bp.connect(ga); ga.connect(mix); }); mix.connect(g); g.connect(out); const s0 = t * beat, e = (t + d) * beat; g.gain.setValueAtTime(0, s0); g.gain.linearRampToValueAtTime(.25, s0 + .06); g.gain.setValueAtTime(.25, e - .08); g.gain.linearRampToValueAtTime(0, e - .01); o.start(s0); o.stop(e); l.start(s0); l.stop(e); t += d; }); }
    const b = await C.startRendering(); AC = keep.AC; OUT = keep.OUT; let pk = 0; for (let c = 0; c < 2; c++) b.getChannelData(c).forEach(x => { if (Math.abs(x) > pk) pk = Math.abs(x); }); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c), g = .6 / (pk || 1); for (let i = 0; i < d.length; i++) d[i] *= g; } FXS.buf[kind] = b; return b;
  }
  let fxRT = null, fxSrc = null, fxGR = 0;
  async function fxPlay() {
    if (!ac()) return; const b = FXS.src === "upload" ? FXS.buf.upload : await fxSource(FXS.src); if (!b) { fxStatus("Choose a file first."); return; }
    if (!fxRT) { fxRT = fxChain(AC); fxRT.output.connect(OUT); }
    fxStop(); fxSrc = AC.createBufferSource(); fxSrc.buffer = b; fxSrc.loop = true; fxSrc.connect(fxRT.input); fxSrc.start(); FXS.playing = true; fxBtn(); requestAnimationFrame(fxMeter);
  }
  function fxStop() { if (fxSrc) { try { fxSrc.stop(); } catch (e) {} fxSrc = null; } FXS.playing = false; fxBtn(); }
  const fxBtn = () => { const b = $q('[data-fxa="play"]'); if (b) b.textContent = FXS.playing ? "■ Stop" : "▶ Play"; };
  const fxStatus = t => { const s = $q("#fxStat"); if (s) s.textContent = t; };
  function fxMeter() { if (!FXS.playing || !fxRT) return; const el = $q("#fxGR"); if (el) el.textContent = FXS.on.comp && !FXS.bypass ? `Compressor gain reduction: ${(-fxRT.comp.reduction).toFixed(1)} dB` : ""; if (!$q('[data-toy="fx"]')) { fxStop(); return; } requestAnimationFrame(fxMeter); }
  async function fxExport() {
    const b = FXS.src === "upload" ? FXS.buf.upload : await fxSource(FXS.src); if (!b) return; fxStatus("Rendering…");
    const loops = FXS.src === "upload" ? 1 : 2, tail = 3, C = new OfflineAudioContext(2, Math.ceil(b.sampleRate * (b.duration * loops + tail)), b.sampleRate), ch = fxChain(C); ch.output.connect(C.destination);
    for (let i = 0; i < loops; i++) { const s = C.createBufferSource(); s.buffer = b; s.connect(ch.input); s.start(i * b.duration); }
    const out = await C.startRendering(), fmt = (($q('[data-fxa="fmt"]') || {}).value) || "wav", blob = fmt === "mp3" ? await mp3Blob(out) : wavBlob(out), url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `${FXS.src === "upload" ? FXS.upName || "clip" : FXS.src}-effects.${fmt}`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); fxStatus(`Saved ${a.download}.`);
  }
  const fxToy = () => `<div class="toy hw" data-toy="fx" style="--hwc:#7BC043;--hwt:#111;--hwf:'hw-rubik-mono-one'"><div class="hwplate"><span class="hwname">Effects Chain</span><span class="hwmodel">FX-5</span></div>
    <div class="toy-row"><label>Sound <select data-fxa="src">${[["drums", "Drum loop"], ["guitar", "Strummed chords"], ["pad", "Synth pad"], ["bass", "Bass line"], ["vocal", "Synthetic voice"], ["upload", "My own file…"]].map(([v, l]) => `<option value="${v}" ${FXS.src === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      <label ${FXS.src === "upload" ? "" : "hidden"}>File <input type="file" accept="audio/*" data-fxa="file"></label>
      <button class="play" data-fxa="play">${FXS.playing ? "■ Stop" : "▶ Play"}</button><button class="play" data-fxa="bypass" aria-pressed="${FXS.bypass}">Bypass all (compare)</button></div>
    <div class="fxgrid">${FXD.map(([id, name, ps]) => `<fieldset class="fxcard${FXS.on[id] ? " on" : ""}"><legend><label><input type="checkbox" data-fxon="${id}" ${FXS.on[id] ? "checked" : ""}> ${name}</label></legend>
      ${ps.map(([k, l, mn, mx, st, , u]) => `<label class="syk">${l}<input type="range" data-fxp="${id}.${k}" min="${mn}" max="${mx}" step="${st}" value="${FXS.p[id][k]}"><output data-fxo="${id}.${k}">${k === "pp" ? (FXS.p[id][k] ? "on" : "off") : FXS.p[id][k] + " " + u}</output></label>`).join("")}</fieldset>`).join("")}</div>
    <p class="lnote" id="fxGR" aria-live="off"></p>
    <div class="toy-row"><label>Export as <select data-fxa="fmt"><option value="wav">WAV</option><option value="mp3">MP3</option></select></label><button class="play" data-fxa="export">Export with effects</button><span class="lnote" id="fxStat" aria-live="polite"></span></div>
    <p class="lnote">Effects run in this order, as in a typical chain: EQ → filter → distortion → lo-fi → compressor → chorus → flanger → phaser → tremolo → delay → reverb. Your file stays on your device.</p></div>`;
  document.addEventListener("change", async e => {
    const on = e.target.closest("[data-fxon]"); if (on) { FXS.on[on.dataset.fxon] = on.checked; on.closest(".fxcard").classList.toggle("on", on.checked); if (fxRT) fxRT.update(); return; }
    const a = e.target.closest("[data-fxa]"); if (!a) return;
    if (a.dataset.fxa === "src") { FXS.src = a.value; fxStop(); const t = $q('[data-toy="fx"]'); if (t) t.outerHTML = fxToy(); }
    if (a.dataset.fxa === "file" && a.files[0]) { const f = a.files[0];
      try { const data = await f.arrayBuffer(); FXS.buf.upload = await new Promise((ok, no) => ac().decodeAudioData(data, ok, no)); FXS.upName = f.name.replace(/\.[^.]+$/, ""); fxStatus(`Loaded ${f.name} (${FXS.buf.upload.duration.toFixed(1)} s).`); } catch (x) { fxStatus("This browser couldn't read that file."); } }
  });
  document.addEventListener("input", e => { const p = e.target.closest("[data-fxp]"); if (!p) return; const [id, k] = p.dataset.fxp.split("."), v = +p.value; FXS.p[id][k] = v; const d = FXD.find(x => x[0] === id)[2].find(q => q[0] === k), o = $q(`[data-fxo="${id}.${k}"]`); if (o) o.textContent = k === "pp" ? (v ? "on" : "off") : v + " " + d[6];
    if (!FXS.on[id]) { FXS.on[id] = true; const c = $q(`[data-fxon="${id}"]`); if (c) { c.checked = true; c.closest(".fxcard").classList.add("on"); } } if (fxRT) fxRT.update(); });
  document.addEventListener("click", e => { const a = e.target.closest("button[data-fxa]"); if (!a) return; const k = a.dataset.fxa;
    if (k === "play") FXS.playing ? fxStop() : fxPlay();
    if (k === "bypass") { FXS.bypass = !FXS.bypass; a.setAttribute("aria-pressed", FXS.bypass); if (fxRT) fxRT.update(); }
    if (k === "export") fxExport(); });

  const { icon, BIG, CARDS, TIP } = window.LV;
  const lesson = { steps: [
    { title: "Sound becomes numbers", kick: "Sampling", render: () => `${BIG("wave", `A microphone turns air-pressure waves into a changing voltage.`)}<p>An <b>analog-to-digital converter</b> (in an audio interface) measures that voltage thousands of times per second and stores each measurement as a number. Playing back reverses the process.</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("wave")}</span><div><b>Sample rate</b><p>Measurements per second. 44.1 kHz (CD), 48 kHz (video and most production), 96 kHz (some high-resolution work). A system can capture frequencies up to half its sample rate, the <b>Nyquist frequency</b>; higher frequencies must be filtered out first or they fold back as false tones (<b>aliasing</b>).</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Bit depth</b><p>How finely each measurement is stored. Each bit adds about 6 dB of dynamic range: 16-bit (CD) ≈ 96 dB, 24-bit (recording) ≈ 144 dB in theory.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>dBFS</b><p>(decibels relative to full scale): 0 dBFS is the loudest possible level. Anything above <b>clips</b>, so leave headroom when recording.</p></div></li></ul>
      ${tbl("Common audio formats", ["Kind", "Formats", "Use"], [["Uncompressed", "WAV, AIFF", "recording, editing, masters"], ["Lossless compressed", "FLAC, ALAC", "archiving, hi-fi listening"], ["Lossy compressed", "MP3, AAC, Ogg Vorbis, Opus", "streaming, portable files"]])}` },
    { title: "MIDI", kick: "Instructions, not sound", render: () => `${BIG("tag", `<b>MIDI</b> (Musical Instrument Digital Interface, 1983) sends performance data: <i>note on</i> (which key, how hard), <i>note off</i>, and controller messages.`)}<p>It contains no sound; a synthesizer or sampler turns it into sound, so the same MIDI part can be played by a piano, strings or a synth.</p>
      <ul><li>Note numbers 0–127, one per semitone: 60 = middle C (C4), 69 = A4.</li><li>Velocity 0–127; 16 channels per connection.</li><li>Continuous controllers (CC): 1 = mod wheel, 7 = volume, 11 = expression, 64 = sustain pedal.</li><li>MIDI 2.0 (2020) adds higher resolution and two-way communication between devices.</li></ul>
      <p>Because MIDI is just data, it's easy to edit: fix wrong notes, change the tempo or the instrument, quantize the timing, or print it as notation.</p>
      <h3>MIDI playground</h3><p>Play the keyboard, bend the pitch, move the mod wheel, press the sustain pedal or change the program, and watch the messages a MIDI controller would send. Each message starts with a <b>status byte</b> (in hexadecimal: 9 = Note On, 8 = Note Off, B = Control Change, C = Program Change, E = Pitch Bend; the second digit is the channel, 0–F for channels 1–16), followed by one or two <b>data bytes</b> (0–127).</p>${midiToy()}` },
    { title: "The digital audio workstation", kick: "Tracks, clips and the mixer", render: () => `${BIG("mic", `A <b>DAW</b> combines a multitrack recorder, an editor, a MIDI sequencer and a mixing desk.`)}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("mic")}</span><div><b>Tracks</b><p>Audio tracks hold recordings; instrument (MIDI) tracks play virtual instruments; <b>buses</b> (aux tracks) combine or process groups of tracks.</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Clips (regions)</b><p>Pieces of audio or MIDI on the timeline. Editing is <b>non-destructive</b>: trimming, moving and fading don't change the original files.</p></div></li><li><span class="pp-cic">${icon("flag")}</span><div><b>Mixer</b><p>Each channel has level, pan, <b>inserts</b> (effects in the channel's path, such as EQ and compression) and <b>sends</b> (copies of the signal to a shared bus, often with reverb or delay).</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Automation</b><p>Recorded or drawn changes over time to any setting.</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Views</b><p>A linear arrangement timeline; a piano roll for MIDI; in some DAWs a clip or session grid for launching loops live.</p></div></li><li><span class="pp-cic">${icon("gear")}</span><div><b>Plug-ins</b><p>Add instruments and effects: VST3 (most DAWs), AU (Apple), AAX (Pro Tools).</p></div></li></ul>
      ${tbl("Some widely used DAWs", ["DAW", "Known for"], [['<a href="https://www.avid.com/pro-tools" target="_blank" rel="noopener">Pro Tools</a> (Avid)', "professional studio recording and editing; film and TV post-production"], ['<a href="https://www.apple.com/logic-pro/" target="_blank" rel="noopener">Logic Pro</a> (Apple)', "Mac songwriting and production with many built-in instruments"], ['<a href="https://www.ableton.com/" target="_blank" rel="noopener">Ableton Live</a> (Ableton)', "clip-based composing and live performance"], ['<a href="https://www.image-line.com/" target="_blank" rel="noopener">FL Studio</a> (Image-Line)', "pattern-based beat making"], ['<a href="https://www.steinberg.net/cubase/" target="_blank" rel="noopener">Cubase</a> (Steinberg)', "long-established all-round production; strong MIDI editing"], ['<a href="https://www.fender.com/" target="_blank" rel="noopener">Fender Studio Pro</a> (formerly PreSonus Studio One)', "all-round production with drag-and-drop workflow"], ['<a href="https://www.reaper.fm/" target="_blank" rel="noopener">Reaper</a> (Cockos)', "inexpensive and very customizable"], ['<a href="https://www.bitwig.com/" target="_blank" rel="noopener">Bitwig Studio</a> (Bitwig)', "clip-based, with a built-in modular system"], ['<a href="https://www.apple.com/mac/garageband/" target="_blank" rel="noopener">GarageBand</a> (Apple)', "free on Apple devices; a gentle start"]])}
      <h3>DAW tools and other SilverApps</h3>
      ${tbl("Where DAW ideas connect to other lessons", ["In the DAW", "Musical idea", "Learn it in"], [
        ["Tempo (BPM), tempo changes", "how fast the beat goes", '<a href="note-values-lesson.html#step=8">Note Values: Tempo</a> · <a href="metronome.html">Metronome</a>'],
        ["Bars and beats ruler, time signature", "meter", '<a href="meter-lesson.html">Understanding Meter and Beaming</a>'],
        ["Grid and quantize values (1/4, 1/8, 1/16, triplets)", "beat, division, subdivision; tuplets", '<a href="note-values-lesson.html#step=6">Note Values: Beat, division and subdivision</a> · <a href="note-values-lesson.html#step=8">Triplets and tuplets</a>'],
        ["Swing / groove settings", "uneven divisions, feel", '<a href="rhythm-notation-lesson.html">Rhythm Notation</a>'],
        ["Click track and count-in", "playing in time", '<a href="rhythm-performance.html">Ear Training – Rhythm</a>'],
        ["Piano roll (pitch on a vertical grid)", "pitch and the staff", '<a href="reading-pitch-lesson.html">Clefs and Pitch Reading</a>'],
        ["Key and scale settings, transpose", "keys and scales", '<a href="keys-and-scale-degrees-lesson.html">Keys and Scale Degrees</a> · <a href="major-and-minor-scales-lesson.html">Major and Minor Scales</a>'],
        ["Chord tracks and chord detection", "chord symbols", '<a href="chord-figures-and-symbols.html">Chord Figures and Symbols</a>'],
        ["Tuning reference (A = 440 Hz), MIDI note numbers", "frequency and pitch", '<a href="introduction-to-pitch-lesson.html">Introduction to Pitch</a> · <a href="drone.html">Drone</a>'],
        ["Arranger track, markers (verse, chorus)", "form", '<a href="forms-lesson.html">Forms</a>'],
        ["Track list and instrument plug-ins", "orchestration and ranges", '<a href="orchestration-strings.html">Orchestration apps</a>'],
        ["Mixing and mastering", "production", '<a href="pop-production-lesson.html">How Pop Music Is Produced</a>']])}
      <p>To try editing real audio (trimming, normalizing, reverb, converting formats), open the <a href="audio-clip-editor.html">Audio Clip Editor</a>.</p>` },
    { title: "Try a mixer", kick: "Channels, buses and sends", render: () => `<p>This mixer plays a short loop through four channels. Each channel has a <b>fader</b> (level), <b>pan</b>, <b>mute</b> and <b>solo</b>, a <b>send</b> to a shared reverb, and an <b>output</b> that goes either straight to the master or to <b>Bus 1</b>, a group bus with its own fader and an optional compressor.</p>
      <ol><li>Play the loop. Solo the bass, then un-solo it.</li><li>Route Drums and Bass to Bus 1. Now Bus 1's fader turns both down together. Switch on its compressor.</li><li>Raise the Keys' reverb send: the keys gain space without the other tracks changing. Then lower the Reverb return to change the reverb on everything at once.</li><li>Pan Keys and Lead apart and listen to the stereo picture widen.</li><li>Watch the meters: keep the master out of the red.</li></ol>
      ${mixToy()}` },
    { title: "Synthesizers and virtual instruments", kick: "Making sound from scratch", render: () => `${BIG("wave", `A synthesizer generates sound electronically.`)}<p>The classic <b>subtractive</b> design chains a few modules:</p>
      <ul><li><b>Oscillators</b> make the raw tone (sine, triangle, square, sawtooth, noise) at a pitch set by the keyboard.</li>
      <li>A <b>filter</b> removes some overtones. Low-pass <b>cutoff</b> = brightness; <b>resonance</b> emphasizes the cutoff region.</li>
      <li>An <b>amplifier</b> shaped by an <b>envelope</b>: <b>ADSR</b> (attack, decay, sustain level, release).</li>
      <li><b>LFOs</b> (slow oscillators) move other settings repeatedly: vibrato, tremolo, filter wobble.</li></ul>
      <p>Other methods: <b>FM</b> (one oscillator modulates another's frequency: bells, electric pianos), <b>wavetable</b> (sweeping through stored waveforms), <b>granular</b> (clouds of tiny sound grains), <b>physical modeling</b> (simulating a vibrating string or tube), and <b>sampling</b> (playing back recordings). Modular synthesizers let the user patch modules together freely.</p>
      <p>A <b>virtual instrument</b> (soft synth) runs inside the DAW. Orchestral <b>sample libraries</b> record each instrument at many pitches, dynamics and articulations (legato, staccato, pizzicato…), switched with <b>keyswitches</b> or controllers.</p>
      <h3>Try a synthesizer</h3><p>A two-oscillator subtractive synth. Start from a preset, then change one thing at a time and listen.</p>${synthToy()}` },
    { title: "Drum machine", kick: "Step sequencing", render: () => `${BIG("stairs", `Drum machines and step sequencers divide a loop into a grid of <b>steps</b>: beats, each split into equal divisions.`)}<p>Switch steps on to place sounds; pitched rows (beeps and boops) take the pitch chosen in the menu. Every DAW has a version of this, often called a step sequencer or drum rack.</p>
      ${dmToy()}
      <ul><li>4 divisions per beat = sixteenth-note steps (the classic drum-machine grid); 3 or 6 = triplets; 2 = eighths.</li><li><b>Swing</b> delays every second step slightly, for a shuffled feel.</li><li>The beat, division and subdivision are explained in <a href="note-values-lesson.html#step=6">Note Values: Beat, division and subdivision</a>.</li></ul>` },
    { title: "Notation software", kick: "Scores and parts", render: () => `${BIG("spark", `Notation programs produce printed or digital scores and parts.`)}<p>Widely used ones include <a href="https://www.steinberg.net/dorico/" target="_blank" rel="noopener">Dorico</a> (Steinberg), <a href="https://www.avid.com/sibelius" target="_blank" rel="noopener">Sibelius</a> (Avid) and <a href="https://musescore.org/" target="_blank" rel="noopener">MuseScore</a> (free and open source), the text-based engraver <a href="https://lilypond.org/" target="_blank" rel="noopener">LilyPond</a>, and browser-based editors such as <a href="https://www.noteflight.com/" target="_blank" rel="noopener">Noteflight</a> and <a href="https://flat.io/" target="_blank" rel="noopener">Flat</a>. Finale, long an industry standard, was discontinued by its publisher in 2024.</p>
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Input</b><p>Step-time (choose a duration, enter pitches from the computer or a MIDI keyboard), real-time (play along to a click, then clean up), or importing MIDI or MusicXML.</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Parts</b><p>Are generated from the score, so edits stay consistent; check page turns, cues and multi-bar rests.</p></div></li><li><span class="pp-cic">${icon("ear")}</span><div><b>Playback</b><p>With sample libraries is a good proof-listening tool, but balance and playability still need a musician's judgment.</p></div></li><li><span class="pp-cic">${icon("map")}</span><div><b>MusicXML</b><p>Moves notation between programs; <b>MIDI</b> moves performance data between notation software and DAWs.</p></div></li></ul>` },
    { title: "Recording", kick: "Capturing sound", render: () => `${BIG("mic", `Production software covers everything between an idea and a finished master: recording, editing, mixing and mastering.`)}<p>It starts with capturing good sound, because no plug-in fully fixes a poor recording.</p>
      ${tbl("Microphones", ["Type", "Character", "Typical uses"], [["Dynamic", "rugged, handles loud sources, less detail", "guitar amps, snare, live vocals"], ["Condenser (large diaphragm)", "detailed and sensitive; needs phantom power (+48 V)", "studio vocals, acoustic instruments"], ["Small-diaphragm condenser", "accurate, clear transients", "acoustic guitar, overheads, choirs"], ["Ribbon", "smooth, warm high end; fragile", "brass, guitar amps, room sound"]])}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("repeat")}</span><div><b>Polar patterns</b><p>Cardioid (front only), figure-8 (front and back), omni (all around). They decide how much room and bleed you capture.</p></div></li><li><span class="pp-cic">${icon("mic")}</span><div><b>Gain staging</b><p>Set the preamp so peaks land around −12 to −6 dBFS. Recording at 24-bit leaves plenty of room; clipping can't be undone.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Monitoring</b><p>Headphones for performers; small buffer sizes (64–256 samples) keep latency low while recording; raise them while mixing.</p></div></li><li><span class="pp-cic">${icon("mic")}</span><div><b>Takes and playlists</b><p>Record several passes so the best moments can be combined later.</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Room</b><p>Blankets, rugs and bookshelves tame reflections in home studios.</p></div></li></ul>` },
    { title: "Editing and pitch correction", kick: "Comping, timing and tuning", render: () => `<ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("route")}</span><div><b>Comping</b><p>Assembling the best phrases from several takes, joined with short <b>crossfades</b> so the edits don't click.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Timing correction</b><p>Moving notes or slicing and quantizing audio (Pro Tools Beat Detective, Logic Flex Time, Ableton warping).</p></div></li><li><span class="pp-cic">${icon("spark")}</span><div><b>Cleanup</b><p>Removing breaths, clicks, hum and noise (for example with iZotope RX).</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Pitch correction</b><p>Nudging out-of-tune notes toward the right pitch. Two kinds of tool:
        <ul><li><b>Automatic (real-time)</b>, like <a href="https://www.antarestech.com/" target="_blank" rel="noopener">Antares Auto-Tune</a>: you set the key or scale and a <b>retune speed</b>. Gentle settings fix small slips invisibly; a speed of 0 snaps every note instantly, removing scoops and vibrato. That's the stepped, robotic sound made famous in late-1990s pop and now a standard vocal style in hip-hop, pop and many other genres.</p></div></li><li><span class="pp-cic">${icon("note")}</span><div><b>Graphical (note-by-note)</b><p>Like <a href="https://www.celemony.com/" target="_blank" rel="noopener">Celemony Melodyne</a>, Logic's Flex Pitch or Cubase's VariAudio: each sung note appears as a blob you can move, re-center, flatten or re-shape by hand, even changing the melody. Melodyne can also edit single notes inside chords.</p></div></li></ul>
        Free tools for trying it in a DAW include <a href="https://www.meldaproduction.com/MAutoPitch" target="_blank" rel="noopener">MAutoPitch</a> (MeldaProduction) and the free edition of <a href="https://www.auburnsounds.com/products/Graillon.html" target="_blank" rel="noopener">Graillon</a> (Auburn Sounds); <a href="https://www.celemony.com/" target="_blank" rel="noopener">Melodyne</a> has a free trial.</li></ul>
      <p><b>Try it on a real voice:</b> the <a href="vocal-tuner.html">Vocal Tuner</a> tunes your own recording to a key, with amount and speed controls, and adds harmonies and voice effects.</p>
      <h3>Try it: a pitch-correction simulator</h3>
      <p>Here is a synthetic singer with realistic flaws: scooping up into notes, landing a little sharp or flat, wobbling with vibrato. Choose a key, set the retune speed and compare. (It's a simulation of the idea, not a real vocal processor.)</p>
      ${atToy()}` },
    { title: "Mixing", kick: "Balance, tone, dynamics, space", render: () => `${BIG("spark", `Mixing turns many tracks into one balanced, clear whole.`)}<p>Typical order of work:</p>
      <ol><li><b>Balance and panning</b> with faders first; most of the mix is here.</li>
      <li><b>EQ</b>: cut what's muddy or harsh, high-pass tracks that don't need low end, and give each part its own frequency range. Parametric EQ sets frequency, gain and width (Q); shelves lift or cut the lows or highs.</li>
      <li><b>Compression</b>: threshold, ratio, attack, release and makeup gain even out dynamics and add punch. Parallel compression blends a heavily squashed copy with the original.</li>
      <li><b>Space</b>: reverb (room, plate, hall) and delay (often timed to the tempo) on sends.</li>
      <li><b>Color</b>: saturation, tape and amp emulation, chorus and other effects.</li>
      <li><b>Automation</b>: rides on vocals, effect throws, builds and drops.</li>
      <li><b>Check</b>: compare with reference tracks at matched loudness; listen on headphones, small speakers, a phone and a car.</li></ol>
      <p>Try buses, sends and compression in the <b>Try a mixer</b> step. Widely used plug-in makers include <a href="https://www.fabfilter.com/" target="_blank" rel="noopener">FabFilter</a>, <a href="https://www.waves.com/" target="_blank" rel="noopener">Waves</a>, <a href="https://www.uaudio.com/" target="_blank" rel="noopener">Universal Audio</a>, <a href="https://www.izotope.com/" target="_blank" rel="noopener">iZotope</a> and <a href="https://www.soundtoys.com/" target="_blank" rel="noopener">Soundtoys</a>; every DAW also includes good EQs, compressors and reverbs.</p>` },
    { title: "Audio effects", kick: "Chorus, delay, distortion, reverb and more", render: () => `<p>Effects (plug-ins in a DAW, pedals for a guitarist, outboard gear in a studio) change a sound in a few basic ways:</p>
      ${tbl("Families of audio effects", ["Family", "Effects", "What they change"], [["Tone (frequency)", "EQ, filters, auto-wah", "boost or cut ranges of frequencies; a moving filter makes the sound 'talk'"], ["Dynamics", "compressor, limiter, gate, expander", "the difference between loud and soft moments"], ["Distortion and color", "overdrive, distortion, fuzz, saturation, bit crusher", "adds harmonics by clipping or reshaping the wave; a bit crusher lowers resolution for a lo-fi, digital grit"], ["Modulation", "chorus, flanger, phaser, tremolo, vibrato", "something moves slowly, controlled by an LFO (low-frequency oscillator): a short delay time, a filter's phase, or the volume"], ["Time and space", "delay (echo), reverb", "adds copies of the sound later in time: distinct repeats (delay) or thousands of blurred reflections (reverb)"]])}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("chord")}</span><div><b>Chorus</b><p>Mixes the sound with copies delayed by about 10–30 ms whose delay time slowly wobbles, so they drift slightly out of tune: like several players on one part. (Compare the harmonic beating in the Introduction to Pitch.)</p></div></li><li><span class="pp-cic">${icon("repeat")}</span><div><b>Flanger</b><p>Uses one very short delay (1–5 ms) with feedback; the moving comb filter gives a jet-plane sweep. A <b>phaser</b> sweeps a few all-pass filters for a gentler, swirling notch pattern.</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Tremolo</b><p>Is a regular change of volume (on a guitar amp it's often mislabeled "vibrato", which is properly a change of pitch).</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Delay</b><p>Repeats the sound; <i>feedback</i> sets how many repeats, and <i>ping-pong</i> bounces them between left and right. Delay times are often set to the beat (375 ms is a dotted eighth at 120 bpm).</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Reverb</b><p>Simulates a room: a short <i>pre-delay</i>, then a dense tail whose <i>decay</i> time suggests the room's size. This one is a convolution reverb using a synthetic impulse response.</p></div></li><li><span class="pp-cic">${icon("clock")}</span><div><b>Compression</b><p>Turns down whatever rises above the <i>threshold</i> by the <i>ratio</i>; <i>attack</i> and <i>release</i> set how fast it reacts, and <i>makeup gain</i> restores the level. It evens out a performance and can add punch.</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Order matters</b><p>Distortion after reverb sounds very different from reverb after distortion. Effects can also go on a <b>send</b> (shared, mixed in parallel) rather than an <b>insert</b> (in the channel's own chain); see Try a mixer.</p></div></li></ul>
      <h3>Try it: an effects rack</h3>
      <p>Pick a built-in sound or load your own file, press Play, then switch effects on (moving a slider switches its effect on too). Use <b>Bypass all</b> to compare with the original, and export the result.</p>
      ${fxToy()}` },
    { title: "Mastering", kick: "The final polish", render: () => `${BIG("stairs", `<b>Mastering</b> is the last creative and technical step: a fresh set of ears makes the mix sound its best on every system and prepares it for release.`)}
      ${tbl("Mastering tools", ["Tool", "What it does in mastering"], [["EQ", "small, broad tonal corrections (often under 2 dB); linear-phase EQs avoid phase shifts"], ["Bus compression", "gentle 'glue': low ratio (1.5:1–2:1), a few dB of gain reduction"], ["Multiband compression", "controls separate frequency ranges, e.g. a boomy low end only when it builds up"], ["Stereo imaging", "widens or narrows; low frequencies are often kept in mono"], ["Saturation / exciters", "harmonic color and perceived loudness"], ["Limiter", "the last processor: raises the level and catches peaks at a ceiling (often −1 dBTP)"], ["Dither", "low-level noise added when reducing bit depth (e.g. 24-bit to 16-bit for CD)"], ["Meters", "LUFS loudness, true peak, dynamic range, spectrum and phase correlation"]])}
      <ul class="pp-cards ly-cards"><li><span class="pp-cic">${icon("stairs")}</span><div><b>Loudness</b><p>Streaming services normalize playback to a target (about −14 LUFS integrated for Spotify and YouTube, −16 for Apple Music), so squashing a master to be louder mostly costs punch. Peaks are usually kept at or below −1 dBTP (true peak) so lossy encoding doesn't distort.</p></div></li><li><span class="pp-cic">${icon("wave")}</span><div><b>Album work</b><p>Consistent tone and level across songs, track order, spacing and fades.</p></div></li><li><span class="pp-cic">${icon("stairs")}</span><div><b>Delivery</b><p>High-resolution WAV for distributors, DDP images for CD manufacturing, separate masters for vinyl (whose low end and sibilance need care), and metadata such as ISRC codes.</p></div></li><li><span class="pp-cic">${icon("pulse")}</span><div><b>Software</b><p><a href="https://www.izotope.com/en/products/ozone.html" target="_blank" rel="noopener">iZotope Ozone</a> (an all-in-one suite with AI assistant), <a href="https://www.fabfilter.com/products/pro-l-2-limiter-plug-in" target="_blank" rel="noopener">FabFilter Pro-L 2</a> (limiter), <a href="https://www.waves.com/" target="_blank" rel="noopener">Waves</a> L-series limiters, and online or AI mastering services such as <a href="https://www.landr.com/" target="_blank" rel="noopener">LANDR</a>. Your DAW's own limiter and loudness meter are enough to learn with.</p></div></li></ul>
      <h3>Try it: a mastering chain</h3>
      <p>EQ → bus compressor → limiter on the master output of the mixer loop, with peak, gain reduction and approximate loudness readings. Use the bypass button to compare.</p>
      ${maToy()}
      <p>To master or tidy a file of your own (trim, normalize, fade, export), use the <a href="audio-clip-editor.html">Audio Clip Editor</a>. The Pop Production and Film and Game Scoring apps go further into how these tools are used.</p>` },
    { title: "Quick check", kick: "Before the drills", render: H => Object.keys(F).map(m => { const [q, a, w, y] = F[m][0]; return H.check(q, a, w, y); }).join("") },
  ] };

  // condensed: related steps are combined, each later part under its own subheading
  lesson.steps = [["Sound becomes numbers", "", [0]], ["MIDI", "", [1]], ["The DAW and the mixer", "Where the music gets made", [2, 3]], ["Synths and the drum machine", "Virtual instruments", [4, 5]], ["Notation software", "", [6]], ["Recording and editing", "Including pitch correction", [7, 8]], ["Mixing, effects and mastering", "Finishing the sound", [9, 10, 11]], ["Quick check", "", [12]]]
    .map(([title, kick, ix]) => { const st = ix.map(i => lesson.steps[i]), base = Object.assign({}, st[0], { title, kick: kick || st[0].kick }); if (st.length === 1) return base;
      return Object.assign(base, { render: (...a) => st.map((x, j) => (j ? `<h3 class="nv-part">${x.title}</h3>` : "") + x.render(...a)).join(""), after: (...a) => st.forEach(x => x.after && x.after(...a)) }); });
  const ALL = Object.values(F).flat();
  function make(mode, H) { if (GEN[mode] && Math.random() < .4) return GEN[mode](H); const [q, a, w, y] = H.rnd(F[mode] || ALL); return H.mc(q, a, w, y); }
  const reference = () => `<ul><li><b>Sample rate</b> ÷ 2 = highest recordable frequency. 44.1 kHz (CD), 48 kHz (video).</li><li><b>Bit depth</b>: ≈ 6 dB per bit (16-bit ≈ 96 dB). 0 dBFS = maximum; above it clips.</li><li><b>Formats</b>: WAV/AIFF uncompressed; FLAC/ALAC lossless; MP3/AAC lossy.</li><li><b>MIDI</b>: data, not sound. Notes and velocity 0–127, 60 = C4, 16 channels, CC1 mod, CC7 volume, CC64 sustain.</li><li><b>DAW</b>: tracks, clips, buses, inserts vs sends, automation, piano roll, plug-ins (VST3, AU, AAX).</li><li><b>Synth</b>: oscillator → filter → amplifier, ADSR envelope, LFO. Also FM, wavetable, granular, sampling.</li><li><b>Notation</b>: Dorico, Sibelius, MuseScore, LilyPond; MusicXML for exchange.</li></ul>`;
  return { key: "silverapps-software-v1", lesson, make, reference, modes: [{ id: "audio", kicker: "Digital audio" }, { id: "daw", kicker: "The DAW" }, { id: "synth", kicker: "Synths and MIDI" }, { id: "nota", kicker: "Notation and production software" }], topics: [] };
})();
window.FAM.quiz = [
  {"s": 1, "q": "CD audio uses a sample rate of…", "a": "44.1 kHz", "w": ["48 kHz", "96 kHz", "22 kHz"], "hint": "Video uses 48 kHz.", "why": "44.1 kHz is the CD standard."},
  {"s": 1, "q": "The Nyquist frequency is…", "a": "half the sample rate", "w": ["twice the sample rate", "the bit depth", "the loudest level"], "hint": "The highest frequency that can be captured.", "why": "A 48 kHz system captures up to 24 kHz."},
  {"s": 1, "q": "Frequencies above the Nyquist frequency that aren't filtered out cause…", "a": "aliasing", "w": ["clipping", "dither", "latency"], "hint": "They fold back as false tones.", "why": "They must be filtered before conversion."},
  {"s": 1, "q": "Each bit of bit depth adds about … of dynamic range.", "a": "6 dB", "w": ["1 dB", "20 dB", "96 dB"], "hint": "16 bits ≈ 96 dB.", "why": "16 × 6 = 96 dB; 24 × 6 = 144 dB."},
  {"s": 1, "q": "0 dBFS is…", "a": "the loudest possible digital level", "w": ["silence", "the average level", "a recommended recording level"], "hint": "Full scale.", "why": "Anything above it clips."},
  {"s": 1, "q": "FLAC and ALAC are…", "a": "lossless compressed formats", "w": ["lossy formats", "uncompressed formats", "MIDI formats"], "hint": "Smaller, but nothing lost.", "why": "They archive audio without discarding information."},
  {"s": 1, "q": "MP3 and AAC are…", "a": "lossy compressed formats", "w": ["lossless formats", "uncompressed formats", "notation formats"], "hint": "Some data is discarded.", "why": "Used for streaming and portable files."},
  {"s": 1, "q": "WAV and AIFF are…", "a": "uncompressed formats", "w": ["lossy formats", "MIDI files", "notation files"], "hint": "Used for recording and masters.", "why": "They store every sample as is."},
  {"s": 2, "q": "MIDI carries…", "a": "performance data, not sound", "w": ["recorded audio", "sheet music images", "video"], "hint": "Instructions.", "why": "A synthesizer or sampler turns MIDI into sound."},
  {"s": 2, "q": "MIDI note number 60 is…", "a": "middle C (C4)", "w": ["A4", "the lowest piano key", "C5"], "hint": "69 is A4.", "why": "One number per semitone, 0–127."},
  {"s": 2, "q": "MIDI controller 64 is…", "a": "the sustain pedal", "w": ["the mod wheel", "volume", "expression"], "hint": "1 = mod wheel, 7 = volume, 11 = expression.", "why": "CC 64 is the sustain pedal."},
  {"s": 2, "q": "MIDI velocity represents…", "a": "how hard a key is struck", "w": ["the pitch", "the tempo", "the channel"], "hint": "0–127.", "why": "Velocity usually controls loudness and tone."},
  {"s": 2, "q": "How many channels does one MIDI connection carry?", "a": "16", "w": ["4", "8", "128"], "hint": "Status byte's second hex digit.", "why": "Channels 1–16 are encoded as 0–F."},
  {"s": 2, "q": "A MIDI status byte starting with 9 means…", "a": "Note On", "w": ["Note Off", "Control Change", "Pitch Bend"], "hint": "8 is Note Off.", "why": "B = Control Change, C = Program Change, E = Pitch Bend."},
  {"s": 3, "q": "Non-destructive editing means…", "a": "trimming, moving and fading don't change the original files", "w": ["edits can't be undone", "files are deleted after editing", "only MIDI can be edited"], "hint": "The originals stay intact.", "why": "The DAW plays the files back according to the edits."},
  {"s": 3, "q": "An insert effect…", "a": "sits in the channel's own signal path", "w": ["sends a copy to a shared bus", "records MIDI", "sets the tempo"], "hint": "In line.", "why": "EQ and compression are typical inserts."},
  {"s": 3, "q": "A send…", "a": "copies the signal to a shared bus, often with reverb or delay", "w": ["replaces the channel's audio", "mutes the channel", "changes the sample rate"], "hint": "Shared processing.", "why": "Several tracks can feed one reverb."},
  {"s": 3, "q": "Recorded or drawn changes to a setting over time are called…", "a": "automation", "w": ["quantization", "comping", "dither"], "hint": "Moves the mixer for you.", "why": "Any setting can be automated."},
  {"s": 3, "q": "AAX plug-ins run in…", "a": "Pro Tools", "w": ["Logic Pro only", "every notation program", "web browsers"], "hint": "VST3 is for most DAWs; AU for Apple.", "why": "AAX is Avid's plug-in format."},
  {"s": 3, "q": "Routing several tracks to a group bus lets you…", "a": "change their level together with one fader", "w": ["record them all at once", "delete them", "change their pitch"], "hint": "A bus combines signals.", "why": "The bus can have its own processing too."},
  {"s": 4, "q": "In subtractive synthesis, a low-pass filter's cutoff controls…", "a": "brightness", "w": ["pitch", "tempo", "stereo width"], "hint": "Overtones above it are removed.", "why": "Lower cutoff = darker; resonance emphasizes the cutoff region."},
  {"s": 4, "q": "ADSR stands for…", "a": "attack, decay, sustain, release", "w": ["amplitude, delay, sample, rate", "audio, digital, stereo, record", "attack, delay, swing, reverb"], "hint": "An envelope.", "why": "It shapes how the sound starts, holds and fades."},
  {"s": 4, "q": "An LFO…", "a": "moves other settings repeatedly, as in vibrato, tremolo or filter wobble", "w": ["records audio", "sets the sample rate", "makes the raw tone at the keyboard pitch"], "hint": "Low-frequency oscillator.", "why": "It's a slow oscillator used to modulate."},
  {"s": 4, "q": "FM synthesis is especially good for…", "a": "bells and electric pianos", "w": ["only drums", "recording vocals", "pitch correction"], "hint": "One oscillator modulates another.", "why": "Frequency modulation creates complex, bright spectra."},
  {"s": 4, "q": "Granular synthesis builds sound from…", "a": "very short fragments layered into clouds", "w": ["stacked sine waves only", "a physical string model", "MIDI notes"], "hint": "Very short pieces.", "why": "Grains are layered and rearranged."},
  {"s": 4, "q": "Orchestral sample libraries switch between legato, staccato and pizzicato with…", "a": "keyswitches or controllers", "w": ["different sample rates", "a new DAW", "a microphone"], "hint": "Notes or controls outside the playing range.", "why": "Each articulation is recorded separately."},
  {"s": 4, "q": "A 4/4 loop with 4 divisions per beat has how many steps?", "a": "16", "w": ["4", "8", "12"], "hint": "Beats × divisions.", "why": "4 × 4 = 16 sixteenth-note steps."},
  {"s": 4, "q": "Swing in a step sequencer…", "a": "delays every second step slightly", "w": ["speeds up the tempo", "adds reverb", "removes steps"], "hint": "A shuffled feel.", "why": "Uneven divisions give swing."},
  {"s": 4, "q": "3 or 6 divisions per beat give…", "a": "triplet and compound feels", "w": ["straight sixteenths", "no rhythm", "only quarter notes"], "hint": "Divide the beat in three.", "why": "2 gives eighths; 4 gives sixteenths."},
  {"s": 5, "q": "MusicXML is used to…", "a": "move notation between programs", "w": ["compress audio", "control synthesizers live", "master albums"], "hint": "Scores, not sound.", "why": "MIDI moves performance data instead."},
  {"s": 5, "q": "Which notation program was discontinued by its publisher in 2024?", "a": "Finale", "w": ["Dorico", "Sibelius", "MuseScore"], "hint": "A long-time industry standard.", "why": "Many users moved to Dorico, Sibelius or MuseScore."},
  {"s": 5, "q": "Generating parts from the score means…", "a": "an edit made once appears everywhere it should", "w": ["parts must be copied by hand", "parts can't be printed", "the score is deleted"], "hint": "Linked.", "why": "Check page turns, cues and multi-bar rests."},
  {"s": 6, "q": "Condenser microphones need…", "a": "phantom power (+48 V)", "w": ["no power ever", "batteries in the cable", "a MIDI connection"], "hint": "Supplied by the interface or preamp.", "why": "They're detailed and sensitive."},
  {"s": 6, "q": "A cardioid microphone picks up mainly…", "a": "from the front", "w": ["from all around", "from front and back", "from the sides only"], "hint": "Heart-shaped pattern.", "why": "Omni hears all around; figure-8 hears front and back."},
  {"s": 6, "q": "Which microphone type is rugged and handles loud sources such as guitar amps?", "a": "dynamic", "w": ["ribbon", "small-diaphragm condenser", "large-diaphragm condenser"], "hint": "Live-stage workhorse.", "why": "Ribbons are fragile; condensers are more sensitive."},
  {"s": 6, "q": "When recording, peaks should land around…", "a": "−12 to −6 dBFS", "w": ["0 dBFS", "+6 dBFS", "−60 dBFS"], "hint": "Leave headroom.", "why": "Clipping can't be undone."},
  {"s": 6, "q": "Small buffer sizes while recording…", "a": "keep latency low", "w": ["raise the sample rate", "add reverb", "reduce the bit depth"], "hint": "Performers need to hear themselves without delay.", "why": "Raise the buffer for mixing."},
  {"s": 6, "q": "Comping is…", "a": "assembling the best phrases from several takes", "w": ["compressing a track", "composing on a computer", "adding a click"], "hint": "From \"compiling.\"", "why": "Short crossfades hide the edits."},
  {"s": 6, "q": "In automatic pitch correction, a retune speed of 0 gives…", "a": "the stepped, robotic effect", "w": ["no correction at all", "slower vibrato", "a lower pitch"], "hint": "Instant snapping.", "why": "Every note jumps straight to the target pitch."},
  {"s": 6, "q": "Graphical pitch-correction tools let you…", "a": "move and reshape each sung note by hand", "w": ["only set a key", "change the tempo", "record MIDI"], "hint": "Note by note.", "why": "Some can even edit single notes inside chords."},
  {"s": 7, "q": "Most of a mix is set with…", "a": "faders and panning", "w": ["reverb", "mastering limiters", "pitch correction"], "hint": "Balance first.", "why": "Get the balance right before reaching for effects."},
  {"s": 7, "q": "A high-pass filter on a track that doesn't need low end…", "a": "removes unneeded low frequencies", "w": ["removes the highs", "adds bass", "raises the volume"], "hint": "It lets the highs through.", "why": "This clears space for bass and kick."},
  {"s": 7, "q": "Parallel compression…", "a": "blends a heavily squashed copy with the original", "w": ["compresses two tracks in sequence", "removes all dynamics", "is used only in mastering"], "hint": "Side by side.", "why": "It adds density while keeping transients."},
  {"s": 7, "q": "In a parametric EQ, Q sets…", "a": "the width of the band", "w": ["the gain only", "the tempo", "the stereo position"], "hint": "Narrow or broad.", "why": "Frequency, gain and Q define each band."},
  {"s": 7, "q": "Chorus mixes a sound with copies delayed by about…", "a": "10–30 ms, with slowly wobbling delay time", "w": ["1 second", "exactly one beat", "0 ms"], "hint": "Like several players on one part.", "why": "The drift slightly detunes the copies."},
  {"s": 7, "q": "A flanger uses…", "a": "one very short delay (1–5 ms) with feedback", "w": ["a long echo", "a pitch shifter", "a gate"], "hint": "A jet-plane sweep.", "why": "The moving comb filter gives its sound."},
  {"s": 7, "q": "Tremolo is a regular change of…", "a": "volume", "w": ["pitch", "tempo", "key"], "hint": "Often mislabeled on guitar amps.", "why": "Vibrato properly means a change of pitch."},
  {"s": 7, "q": "At 120 bpm, a dotted-eighth delay lasts…", "a": "375 ms", "w": ["250 ms", "500 ms", "750 ms"], "hint": "A beat is 500 ms.", "why": "A dotted eighth is ¾ of a beat: 375 ms."},
  {"s": 7, "q": "Delay feedback sets…", "a": "how many repeats there are", "w": ["the pitch of the repeats", "the reverb's room size", "the sample rate"], "hint": "Repeats feeding back in.", "why": "More feedback, more repeats."},
  {"s": 7, "q": "Distortion adds…", "a": "harmonics by clipping or reshaping the wave", "w": ["silence", "a delay", "lower volume only"], "hint": "Overdrive, fuzz, saturation.", "why": "Clipping creates new overtones."},
  {"s": 7, "q": "The last processor in a mastering chain is usually…", "a": "a limiter", "w": ["a reverb", "a chorus", "a gate"], "hint": "It catches peaks at a ceiling.", "why": "It raises the level and sets the final peak."},
  {"s": 7, "q": "Dither is added when…", "a": "reducing bit depth, as from 24-bit to 16-bit", "w": ["raising the sample rate", "adding reverb", "recording MIDI"], "hint": "Low-level noise.", "why": "It masks the distortion of reducing resolution."},
  {"s": 7, "q": "Spotify and YouTube normalize playback to about…", "a": "−14 LUFS", "w": ["0 LUFS", "−30 LUFS", "−5 LUFS"], "hint": "Apple Music is about −16.", "why": "A louder master is simply turned down."},
  {"s": 7, "q": "In mastering, low frequencies are often kept…", "a": "in mono", "w": ["in wide stereo", "removed entirely", "boosted by 12 dB"], "hint": "Stereo imaging.", "why": "Mono lows translate better to all systems."},
  {"s": 7, "q": "Mastered peaks are usually kept at or below…", "a": "−1 dBTP", "w": ["+3 dBTP", "−20 dBTP", "0 dBFS exactly"], "hint": "True peak.", "why": "This leaves room so lossy encoding doesn't distort."},
  {"s": 7, "q": "Mastering EQ moves are usually…", "a": "small and broad, often under 2 dB", "w": ["large boosts of 10 dB or more", "narrow notches everywhere", "never used"], "hint": "Gentle corrections.", "why": "Mastering polishes a finished mix."}
];
