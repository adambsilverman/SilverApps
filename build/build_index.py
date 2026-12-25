"""Build the SilverApps front page (site/index.html) from build/apps.json.   Run: python3 build/build_index.py"""
import json, sys, pathlib, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *
cfg = json.loads((ROOT / "build" / "apps.json").read_text(encoding="utf-8"))
e = html.escape
QUIZ = quiz_map()   # lesson page -> Test Yourself page
for _sec in cfg["sections"]:
    for _t in _sec["topics"]:
        if _t.get("lesson") in QUIZ and not _t.get("quiz"): _t["quiz"] = QUIZ[_t["lesson"]]
HOW = """<ul class="how"><li><b>Practice solo</b>Open any drill and start: it explains each answer and brings missed items back for review.</li>
      <li><b>Host a class game</b>On the projector, open a drill and choose <i>Host a class game</i>. The instructor picks each question; the class answers anonymously.</li>
      <li><b>Join from any device</b>On a phone, tablet or laptop, open the same drill, tap <i>Join a game</i>, and enter the room code (or scan the QR code).</li></ul>"""
def card(t, color):
    btns = []
    if t.get("lesson"): btns.append(f'<a class="btn" href="{e(t["lesson"])}">Lesson<span class="sr">: {e(t["name"])}</span></a>')
    if t.get("quiz"): btns.append(f'<a class="btn" href="{e(t["quiz"])}">Test Yourself<span class="sr">: {e(t["name"])}</span></a>')
    if t.get("drills"): btns.append(f'<a class="btn" href="{e(t["drills"])}">Drills<span class="sr">: {e(t["name"])}</span></a>')
    for k in t.get("skills", []):   # Skill Tests (build/shared/skilltest.js) on the card of the lesson they test: "Skill Test", or "Skill Test N" when a card has two
        short = k["title"].split()[-1] if k["title"] == t["name"] else k["title"]   # two tests on one card are named, not numbered: "Skill Test: Scales", "Skill Test: Key Signatures"
        btns.append(f'<a class="btn" href="{e(k["url"])}">Skill Test{": " + e(short) if len(t["skills"]) > 1 else ""}<span class="sr">: {e(k["title"])}</span></a>')
    if t.get("open"): btns.append(f'<a class="btn" href="{e(t["open"])}">{e(t.get("open_label", "Open"))}<span class="sr">: {e(t["name"])}</span></a>')
    main = 0 if t.get("lesson") else next((i for i, b in enumerate(btns) if ">" + e(t.get("open_label", "Open")) + "<" in b and t.get("open")), 0)
    if btns: btns[main] = btns[main].replace('class="btn"', 'class="btn main"', 1)
    note = t.get("note") or ""   # the old default "Drills include a class game" note was dropped (Nov 2026)
    words = " ".join([t["name"], t["topic"], t["blurb"]]).lower()
    return f'''<li class="card t-{color}" data-q="{e(words)}"><div class="cname"><h3 class="tname">{e(t["name"])}</h3><p class="blurb">{e(t["blurb"])}</p></div>{f'<div class="cinfo"><p class="note">{e(note)}</p></div>' if note else ""}
        <div class="btns">{"".join(btns)}</div></li>'''

# ---- data for the site-wide "Jump to…" menu (assets/nav.js, loaded on demand by assets/site.js) ----
_nav = []
for sec in cfg["sections"]:
    items = []
    for t in sec["topics"]:
        links = [[{"quiz": "Test Yourself", "open": t.get("open_label", "Open")}.get(k, k.capitalize()), t[k]] for k in ("lesson", "quiz", "drills", "open") if t.get(k)] + [["Skill Test: " + k["title"], k["url"]] for k in t.get("skills", [])]
        if links: items.append([t["name"], links])
    if items: _nav.append([sec["title"], items])
(ROOT / "assets" / "nav.js").write_text("window.SA_NAV = " + json.dumps(_nav, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
tiles = []
for sec in cfg["sections"]:
    n = len(sec["topics"])
    tiles.append(f'''<details class="group" id="{sec["id"]}"{" open" if sec is cfg["sections"][0] else ""}><summary><h2 id="h-{sec["id"]}"><span class="dot t-{sec["color"]}" aria-hidden="true"></span>{e(sec["title"])}</h2><span class="gcount">{n} app{"s" if n != 1 else ""}</span><span class="chev" aria-hidden="true"></span></summary>{f'<p class="sec-intro">{sec["intro"]}</p>' if sec.get("intro") else ""}
      <ul class="tiles">{"".join(card(t, sec["color"]) for t in sec["topics"])}</ul></details>''')
jump = "".join(f'<li><a href="#{s["id"]}"><span class="dot t-{s["color"]}" aria-hidden="true"></span>{e(s["title"])}</a></li>' for s in cfg["sections"])
SEARCH_JS = """<script>
(function () {
  var box = document.getElementById("find"), out = document.getElementById("findCount"), G = [].slice.call(document.querySelectorAll(".group")), K = "silverapps-open";
  function save() { try { localStorage.setItem(K, JSON.stringify(G.filter(function (g) { return g.open; }).map(function (g) { return g.id; }))); } catch (e) {} }
  try { var o = JSON.parse(localStorage.getItem(K) || "null"); if (o) G.forEach(function (g) { g.open = o.indexOf(g.id) >= 0; }); } catch (e) {}
  var saved = null, all = document.getElementById("allBtn");
  function label() { if (all) all.textContent = G.every(function (g) { return g.open || g.hidden; }) ? "Collapse all" : "Expand all"; }
  G.forEach(function (g) { g.addEventListener("toggle", function () { if (!saved) save(); label(); }); });
  function apply() {
    var q = box ? box.value.trim().toLowerCase() : "", n = 0, filt = q;
    if (filt && !saved) saved = G.map(function (g) { return g.open; });
    document.querySelectorAll(".card").forEach(function (c) { var hit = (!q || c.getAttribute("data-q").indexOf(q) >= 0); c.hidden = !hit; if (hit) n++; });
    G.forEach(function (g, i) { var any = !!g.querySelector(".card:not([hidden])"); g.hidden = !any; if (filt) g.open = any; else if (saved) g.open = saved[i]; });
    if (!filt) saved = null;
    if (out) out.innerHTML = q ? (n ? n + (n === 1 ? " app matches." : " apps match.") : "No apps match.") + ' <a href="search.html?q=' + encodeURIComponent(box.value.trim()) + '">Search all the text on the site for “' + box.value.trim().replace(/[<>&"]/g, "") + '” →</a>' : "";
    label();
  }
  if (box) box.addEventListener("input", apply);
  if (all) all.addEventListener("click", function () { var open = all.textContent === "Expand all"; G.forEach(function (g) { if (!g.hidden) g.open = open; }); if (!saved) save(); label(); });
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t && t.tagName === "DETAILS") t.open = true; }
  label();
})();
</script>"""

page = f'''<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(cfg["site"])}</title>
<meta name="description" content="Apps for review, practice and skill building in music theory, ear training and performance, by Adam Silverman. Practice solo or play together as a live class game.">
{HEAD_ASSETS}
<style>
body{{margin:0;background:var(--fi-paper);color:var(--fi-ink);font-family:var(--fi-serif)}}
main{{max-width:1040px;margin:0 auto;padding:34px 20px 10px}}
.sr{{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}
.hero{{padding:6px 0 0}}
.hero h1{{font-family:var(--fi-title);font-weight:400;font-size:clamp(40px,5.6vw,64px);line-height:1.02;margin:0;letter-spacing:-.01em}}
.hero h1 span{{color:var(--fi-red-dk)}}
.hero p{{font-size:17px;max-width:64ch;line-height:1.55;margin:10px 0 0;color:var(--fi-muted)}}
.tools{{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:flex-start;margin:24px 0 0}}
.find{{flex:1 1 520px;display:flex;flex-direction:column;gap:6px;margin:0}}
.find-row{{display:flex;align-items:center;gap:8px;background:var(--fi-card);border:1px solid var(--fi-line);border-radius:14px;padding:5px 5px 5px 14px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 6px 18px rgba(0,0,0,.05)}}
.find-row:focus-within{{border-color:var(--fi-ink);box-shadow:0 0 0 3px rgba(0,0,0,.08)}}
.find-ic{{width:15px;height:15px;border:2px solid var(--fi-muted);border-radius:50%;position:relative;flex:none}}
.find-ic::after{{content:"";position:absolute;width:2px;height:7px;background:var(--fi-muted);right:-4px;bottom:-6px;transform:rotate(-45deg)}}
.find input{{flex:1;min-width:0;border:0;background:transparent;font:17px var(--fi-serif);color:var(--fi-ink);padding:9px 4px;outline:none}}
.find-go{{flex:none;font:600 14px var(--fi-ui);padding:0 16px;min-height:40px;border:0;border-radius:10px;background:var(--fi-ink);color:#fff;cursor:pointer}}
.find-go:focus-visible,.allbtn:focus-visible,.btn:focus-visible,.inst summary:focus-visible,.group>summary:focus-visible{{outline:3px solid var(--fi-red-dk);outline-offset:2px}}
.find-hint{{font:13px var(--fi-ui);color:var(--fi-muted);padding-left:4px}}
@media (max-width:560px){{.find-go{{padding:0 12px}} .find-hint{{display:none}}}}
.chips{{display:flex;align-items:center;flex:0 0 auto;padding-top:5px;order:2}}
.allbtn{{min-height:40px;padding:0 16px;border:1px solid var(--fi-line);border-radius:10px;background:var(--fi-card);color:var(--fi-ink);font:600 14px var(--fi-ui);cursor:pointer}}
.allbtn:hover{{background:var(--fi-gray)}}
.count{{margin:10px 0 0;min-height:1.2em;font:600 14px var(--fi-ui)}}
.count a{{color:var(--fi-red-dk)}}
.inst{{margin:14px 0 0;border:1px solid var(--fi-line);border-radius:14px;background:var(--fi-card);padding:0 18px}}
.inst summary{{cursor:pointer;padding:12px 0;font:600 14px var(--fi-ui);color:var(--fi-muted)}}
.inst p{{margin:4px 0 14px;line-height:1.5}}
.how{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:6px 0 10px;padding:0;list-style:none}}
.how li{{border-top:2px solid var(--fi-red);padding:10px 2px 0;line-height:1.5;font-size:15px}}
.how b{{display:block;font:600 15px var(--fi-ui);margin-bottom:3px}}
@media (max-width:760px){{.how{{grid-template-columns:1fr}}}}
.dot{{display:inline-block;width:10px;height:10px;border-radius:50%;flex:none}}
.dot.t-red{{background:var(--fi-red)}} .dot.t-green{{background:var(--fi-green)}} .dot.t-black{{background:var(--fi-navy)}} .dot.t-purple{{background:var(--fi-purple)}}
.group{{border:1px solid var(--fi-line);border-radius:16px;background:var(--fi-card);margin:12px 0 0;box-shadow:0 1px 2px rgba(0,0,0,.03)}}
.group>summary{{display:flex;align-items:center;gap:12px;padding:14px 20px;cursor:pointer;list-style:none;border-radius:16px}}
.group>summary::-webkit-details-marker{{display:none}}
.group>summary:hover{{background:rgba(0,0,0,.025)}}
.group h2{{display:flex;align-items:center;gap:12px;font-family:var(--fi-display);font-weight:400;font-size:clamp(24px,2.8vw,30px);margin:0;line-height:1}}
.gcount{{margin-left:auto;font:500 13px var(--fi-ui);color:var(--fi-muted)}}
.chev{{width:8px;height:8px;border-right:2px solid var(--fi-muted);border-bottom:2px solid var(--fi-muted);transform:rotate(45deg);margin:0 4px 4px 8px;transition:transform .18s}}
.group[open]>summary .chev{{transform:rotate(225deg);margin-bottom:-4px}}
.group[open]>summary{{border-bottom:1px solid var(--fi-soft);border-radius:16px 16px 0 0}}
.group .sec-intro{{max-width:72ch;margin:14px 20px 0;font:15px/1.5 var(--fi-serif);color:var(--fi-muted)}}
.group .sec-intro a{{color:var(--fi-red-dk)}}
.group{{scroll-margin-top:90px}}
.tiles{{list-style:none;margin:0;padding:4px 0 6px}}
.card{{display:flex;align-items:center;gap:8px 20px;padding:11px 20px;border-top:1px solid var(--fi-soft)}}
.card>.cname{{flex:1 1 auto}} .card>.cinfo{{flex:0 1 auto;text-align:right}} .card>.btns{{flex:0 0 auto}}
.card:first-child{{border-top:0}}
.card:hover{{background:rgba(0,0,0,.018)}}
.cname{{display:flex;flex-direction:column;gap:3px;min-width:0;border-left:3px solid var(--acc,var(--fi-line));padding-left:12px}}
.card.t-red{{--acc:var(--fi-red)}} .card.t-green{{--acc:var(--fi-green)}} .card.t-black{{--acc:var(--fi-navy)}} .card.t-purple{{--acc:var(--fi-purple)}}
.cinfo{{display:flex;flex-direction:column;gap:4px}}
@media (max-width:820px){{.card{{flex-wrap:wrap;padding:12px 16px}} .card>.cname{{flex:1 1 100%;min-width:0}} .card>.btns{{flex:1 1 100%;min-width:0}} .card>.cinfo{{text-align:left;padding-left:15px}}}}
.card[hidden],.group[hidden]{{display:none}}
.tname{{font:600 17px/1.2 var(--fi-ui);margin:0;letter-spacing:-.005em}}
.blurb{{line-height:1.4;margin:0;font-size:14.5px;color:var(--fi-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
@media (max-width:820px){{.blurb{{white-space:normal}}}}
.btns{{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}} @media (max-width:820px){{.btns{{justify-content:flex-start;padding-left:15px}}}}
.btn{{display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:0 12px;white-space:nowrap;border-radius:8px;border:1px solid var(--fi-line);color:var(--fi-ink);background:var(--fi-card);text-decoration:none;font:600 13px var(--fi-ui);box-sizing:border-box}}
.btn:hover{{background:var(--fi-gray)}}
.btn.main{{background:var(--fi-ink);color:#fff;border-color:var(--fi-ink)}}
.btn.main:hover{{opacity:.88}}
.note{{margin:0;font:500 13px var(--fi-ui);color:var(--fi-muted);white-space:nowrap}}
@media (max-width:820px){{.note{{white-space:normal}}}}
html.sa-course .card .btns:not(:has(a.btn:not(.sa-practice-link)))::after{{content:"Practice and quiz: in the course";display:inline-flex;align-items:center;min-height:32px;padding:0 12px;border:1px dashed var(--fi-line);border-radius:8px;font:500 13px var(--fi-ui);color:var(--fi-muted);opacity:1}}
.prof{{margin:34px 0 0;padding-top:14px;border-top:1px solid var(--fi-soft);color:var(--fi-muted);font-size:14px;line-height:1.55}}
.prof+.prof{{margin-top:8px;border-top:0;padding-top:0}}
.prof a{{color:var(--fi-red-dk);font-weight:600}}
</style>
</head>
<body>
{strip_html(full_screen=False, about=True)}
<main id="main">
  <section class="hero"><h1>SilverApps <span>Interactive Music Training</span></h1>
    <p>Apps for review, practice and skill building in music theory, ear training and performance. Each topic has an interactive lesson, drills with instant feedback, or both. Every drill can also run live as a class game on student devices.</p>
  </section>
  <div class="tools">
    <div class="chips"><button type="button" class="allbtn" id="allBtn">Expand all</button></div>
    <form class="find" role="search" action="search.html" method="get"><label for="find" class="sr">Search SilverApps</label><span class="find-row"><span class="find-ic" aria-hidden="true"></span><input id="find" name="q" type="search" placeholder="Search apps and lessons: cadence, modes, hemiola…" autocomplete="off" aria-describedby="findHint"><button type="submit" class="find-go">Search the site</button></span><span class="find-hint" id="findHint">Typing filters the apps below. Press Enter to search all the text on the site.</span></form>
  </div>
  <p class="count" id="findCount" aria-live="polite"></p>
  <details class="inst"><summary>For instructors: running a class game</summary>{HOW}<p>Students can also make a completion report in any drill (“Your progress” panel). <a href="verify.html">Check a student's report</a>.</p></details>
  {"".join(tiles)}
  <p class="prof">Privacy: this site may count visits anonymously (which app, and the approximate city, state and country) to see how it is used. It sets no cookies and records no names; progress and completion reports stay on the device until someone chooses to send them.</p>
  <p class="prof">© 2025–2026 Adam Silverman. Shared under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" rel="license">CC BY-NC-SA 4.0</a>: free to use and adapt for non-commercial teaching with credit to Adam Silverman (adambsilverman.com). See LICENSE.md.</p>
</main>
{CREDIT}
{SEARCH_JS}
<script>
/* course mode (same rule as site.js): after a course link with ?course=1, or inside an LMS frame, the cards link to lessons only; ?course=0 turns it off */
(function () {{
  var K = "silverapps-course", m = /[?&]course=([01])(?![0-9])/.exec(location.search), on = false;
  try {{ localStorage.removeItem(K); if (m) {{ if (m[1] === "1") sessionStorage.setItem(K, "1"); else sessionStorage.removeItem(K); }} }} catch (e) {{}}
  on = !!(m && m[1] === "1");   /* the public front page shows everything unless its own address asks for course view (or it is inside an LMS frame, below) */
  if (!on && window.parent !== window) {{ window.addEventListener("message", function (e) {{ if (e.data && e.data.type === "silverapps-lms" && e.source === window.parent) go(); }}); try {{ window.parent.postMessage({{ type: "silverapps-ready", page: "index" }}, "*"); }} catch (e) {{}} }}
  function go() {{ document.documentElement.classList.add("sa-course");
    document.querySelectorAll("a.btn").forEach(function (a) {{ var t = (a.getAttribute("aria-label") || a.textContent).trim(); if (/-quiz[.]html$/.test(a.getAttribute("href") || "") || /^(Drills|Test Yourself)/.test(t)) a.classList.add("sa-practice-link"); }}); }}
  if (on) {{ go(); if (window.parent === window) document.addEventListener("DOMContentLoaded", function () {{ var b = document.createElement("a"); b.className = "sa-course-note"; b.href = "index.html?course=0"; b.textContent = "Course view: drills and Test Yourself are hidden. Show everything"; document.body.appendChild(b); }}); }}
}})();
</script>
</body>
</html>
'''
(SITE_DIR / "index.html").write_text(page, encoding="utf-8")
print("built index.html")
