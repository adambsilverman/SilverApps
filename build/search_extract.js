// Text of a lesson's steps and quiz, for the site search: node search_extract.js <data file>  →  JSON {steps:[[title, text]], intro, quiz:[text]}
// The data file is run in a sandbox with stand-ins for the browser and the lesson engine; each step's render() output is kept as text.
const fs = require("fs"), vm = require("vm");
const file = process.argv[2], src = fs.readFileSync(file, "utf8");
// a stand-in that can be called, read from, built or turned into text, and always gives back more of itself (or "")
const stub = () => { const f = function () { return S; }; const S = new Proxy(f, {
  get: (t, k) => k === Symbol.toPrimitive ? () => "" : k === "toString" || k === "valueOf" ? () => "" : k === "length" ? 0 : k === Symbol.iterator ? function* () {} : k === "then" ? undefined : S,
  apply: () => "", construct: () => S, has: () => true, set: () => true }); return S; };
const ST = stub();
const H = new Proxy({}, { get: (t, k) => k === "check" ? (q, a, w, y) => ` ${q} ${a} ${y || ""} ` : k === "mc" ? (q, a) => ` ${q} ${a} ` : k === "rnd" ? a => (Array.isArray(a) ? a[0] : ST) : k === "esc" ? x => String(x) : ST });
const U = new Proxy({}, { get: (t, k) => k === "fig" ? (o, cap) => ` ${cap || ""} ` : ST });
const sandbox = { console: { log() {}, warn() {}, error() {} }, Math, JSON, Date, Array, Object, String, Number, RegExp, Map, Set, Symbol, Promise, Error, parseInt, parseFloat, isNaN, Infinity, NaN, Uint8Array, Float32Array, Int16Array, encodeURIComponent, decodeURIComponent,
  document: ST, navigator: ST, localStorage: ST, sessionStorage: ST, location: ST, matchMedia: () => ({ matches: false, addEventListener() {} }), requestAnimationFrame: () => 0, cancelAnimationFrame() {}, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
  performance: { now: () => 0 }, AudioContext: ST, webkitAudioContext: ST, Image: ST, fetch: () => new Promise(() => {}), CSS: ST, getComputedStyle: ST, Event: ST, KeyboardEvent: ST, URL, TextEncoder, TextDecoder, crypto: ST, btoa: x => x, atob: x => x, Blob: ST, FileReader: ST, Worker: ST, XMLSerializer: ST, DOMParser: ST, MutationObserver: ST, ResizeObserver: ST, IntersectionObserver: ST };
Object.assign(sandbox, { addEventListener() {}, removeEventListener() {}, dispatchEvent() {}, devicePixelRatio: 1, innerWidth: 1000, innerHeight: 800, scrollTo() {}, getSelection: ST, speechSynthesis: ST });
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
const out = { steps: [], intro: null, quiz: [] };
try {
  vm.createContext(sandbox); vm.runInContext(src, sandbox, { timeout: 4000 });
  const F = sandbox.FAM || {}, L = F.lesson || {};
  if (L.intro) out.intro = [L.intro.kick || "", L.intro.html || ""];
  (L.steps || []).forEach((st, i) => { let html = ""; try { html = typeof st.render === "function" ? String(st.render(H, i, U) || "") : String(st.html || ""); } catch (e) { html = ""; } out.steps.push([st.title || "", st.kick || "", html]); });
  (F.quiz || []).forEach(q => out.quiz.push([q.q, q.a, q.why || ""].join(" ")));
} catch (e) { out.err = String(e && e.message || e); }
process.stdout.write(JSON.stringify(out));
