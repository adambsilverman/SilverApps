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
      <li><b>Host a class game</b>On the projector, open a drill and choose <i>Host a class game</i>. You pick each question; the class answers anonymously.</li>
      <li><b>Join from any device</b>On a phone, tablet or laptop, open the same drill, tap <i>Join a game</i>, and enter the room code (or scan the QR code).</li></ul>"""
def card(t, color):
    btns = []
    if t.get("lesson"): btns.append(f'<a class="btn" href="{e(t["lesson"])}">Lesson<span class="sr">: {e(t["name"])}</span></a>')
    if t.get("quiz"): btns.append(f'<a class="btn" href="{e(t["quiz"])}">Test Yourself<span class="sr">: {e(t["name"])}</span></a>')
    if t.get("drills"): btns.append(f'<a class="btn" href="{e(t["drills"])}">Drills<span class="sr">: {e(t["name"])}</span></a>')
    for k in t.get("skills", []):   # Skill Tests (build/shared/skilltest.js) on the card of the lesson they test: "Skill Test", or "Skill Test N" when a card has two
        btns.append(f'<a class="btn" href="{e(k["url"])}">Skill Test{" " + str(k["n"]) if len(t["skills"]) > 1 else ""}<span class="sr">: {e(k["title"])}</span></a>')
    if t.get("open"): btns.append(f'<a class="btn" href="{e(t["open"])}">{e(t.get("open_label", "Open"))}<span class="sr">: {e(t["name"])}</span></a>')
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
main{{max-width:1120px;margin:0 auto;padding:26px 16px 10px}}
.hero{{border-top:2px solid var(--fi-red);padding-top:16px}}
.hero h1{{font-family:var(--fi-title);font-weight:400;font-size:clamp(40px,6vw,72px);line-height:1.02;margin:0}}
.hero h1 span{{color:var(--fi-red-dk)}}
.hero p{{font-size:17px;max-width:70ch;line-height:1.5;margin:8px 0 0}}
.how{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 6px;padding:0;list-style:none}}
.how li{{background:var(--fi-card);border:1.5px solid var(--fi-line);border-radius:var(--fi-r);padding:14px 16px;line-height:1.5}}
.how b{{display:block;font-family:var(--fi-display);font-weight:400;font-size:28px;line-height:1;margin-bottom:4px}}
@media (max-width:760px){{.how{{grid-template-columns:1fr}}}}
.tools{{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin:22px 0 0;padding:14px 0;border-top:2px solid var(--fi-red);border-bottom:1px solid var(--fi-soft)}}
.jump{{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0;flex:1 1 520px}}
.jump a{{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:4px 14px;border:1.5px solid var(--fi-line);border-radius:var(--fi-pill);background:var(--fi-card);color:var(--fi-ink);font:700 15px var(--fi-ui);text-decoration:none}}
.jump a:hover{{background:var(--fi-gray)}}
.jump a:focus-visible,.find input:focus-visible,.btn:focus-visible,.inst summary:focus-visible{{outline:3px solid var(--fi-red-dk);outline-offset:2px}}
.dot{{display:inline-block;width:14px;height:14px;border-radius:50%;flex:none;border:1.5px solid var(--fi-ink)}}
.find{{display:flex;flex-direction:column;gap:4px;flex:0 1 300px}}
.sitesearch{{display:flex;flex-direction:column;gap:4px;max-width:620px;margin:14px 0 4px}}
.sitesearch label{{font:700 14px var(--fi-ui);text-transform:uppercase;letter-spacing:.04em}}
.sitesearch .ss-row{{display:flex;gap:8px}}
.sitesearch input{{flex:1;min-width:0;font:18px var(--fi-serif);padding:10px 16px;border:2px solid var(--fi-ink);border-radius:var(--fi-pill);background:var(--fi-card);color:var(--fi-ink);min-height:48px;box-sizing:border-box}}
.sitesearch .ss-go{{font:700 15px var(--fi-ui);text-transform:uppercase;letter-spacing:.04em;padding:0 22px;border:2px solid var(--fi-ink);border-radius:var(--fi-pill);background:var(--fi-ink);color:#fff;cursor:pointer;min-height:48px}}
.sitesearch input:focus-visible,.sitesearch .ss-go:focus-visible{{outline:3px solid var(--fi-red-dk);outline-offset:2px}}
@media (max-width:640px){{.find{{order:-1;flex:1 1 100%}}}}
.find label{{font:700 14px var(--fi-ui);text-transform:uppercase;letter-spacing:.04em}}
.find input{{font:17px var(--fi-serif);padding:9px 14px;border:1.5px solid var(--fi-ink);border-radius:var(--fi-pill);background:var(--fi-card);color:var(--fi-ink);min-height:44px;box-sizing:border-box;width:100%}}
.count{{margin:6px 0 0;min-height:1.2em;font-weight:700}}
.inst{{margin:14px 0 0;border:1.5px solid var(--fi-line);border-radius:var(--fi-r);background:var(--fi-card);padding:0 16px}}
.inst summary{{cursor:pointer;padding:12px 0;font:700 16px var(--fi-ui);text-transform:uppercase;letter-spacing:.03em}}
.inst p{{margin:4px 0 12px;line-height:1.5}}
.group{{border:1.5px solid var(--fi-line);border-radius:var(--fi-r);background:var(--fi-card);margin:10px 0 0}}
.group>summary{{display:flex;align-items:center;gap:12px;padding:10px 16px;cursor:pointer;list-style:none}}
.group>summary::-webkit-details-marker{{display:none}}
.group>summary:focus-visible{{outline:3px solid var(--fi-red-dk);outline-offset:2px}}
.group h2{{display:flex;align-items:center;gap:12px;font-family:var(--fi-display);font-weight:400;font-size:clamp(26px,3.2vw,34px);margin:0;line-height:1}}
.gcount{{margin-left:auto;font:700 13px var(--fi-ui);color:var(--fi-muted);text-transform:uppercase;letter-spacing:.04em}}
.chev{{width:10px;height:10px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg);margin:0 4px 4px 6px;transition:transform .15s}}
.group[open]>summary .chev{{transform:rotate(225deg);margin-bottom:-4px}}
.group[open]>summary{{border-bottom:1px solid var(--fi-soft)}}
.group>.tiles,.group>.sec-intro{{margin:10px 12px 12px}}
.group h2 .dot{{width:16px;height:16px}}
.group .sec-intro{{max-width:72ch;font:15px/1.45 var(--fi-serif)}}
.group .sec-intro a{{color:var(--fi-red-dk)}}
.group{{scroll-margin-top:90px}}
.tiles{{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}}
.card{{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 16px;padding:7px 14px;border-radius:calc(var(--fi-r) - 4px)}}
.cname{{display:flex;flex-direction:column;gap:2px}} .cinfo{{display:flex;flex-direction:column;gap:4px}}
@media (max-width:820px){{.card{{grid-template-columns:1fr;gap:8px}}}}
.card[hidden],.group[hidden]{{display:none}}
.chips{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;flex:1 1 420px}}
.chips span{{font:700 14px var(--fi-ui);text-transform:uppercase;letter-spacing:.04em}}
.chip,.allbtn{{min-height:38px;padding:0 16px;border:1.5px solid var(--fi-line);border-radius:var(--fi-pill);background:var(--fi-card);color:var(--fi-ink);font:700 15px var(--fi-ui);cursor:pointer}}
.chip[aria-pressed="true"]{{background:var(--fi-ink);color:#fff;border-color:var(--fi-ink)}}
.chip:focus-visible,.allbtn:focus-visible{{outline:3px solid var(--fi-red-dk);outline-offset:2px}}
.t-red{{background:var(--fi-red);color:#000}} .t-green{{background:var(--fi-green);color:#000}} .t-black{{background:var(--fi-navy);color:#fff}} .t-purple{{background:var(--fi-purple);color:#fff}}
.course{{font-size:13px;text-transform:uppercase}}
.tname{{font-family:var(--fi-display);font-weight:400;font-size:22px;line-height:1;margin:0}}
.blurb{{line-height:1.3;margin:2px 0 0;font-size:14px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
@media (max-width:820px){{.blurb{{white-space:normal}}}}
.cname{{min-width:0}}
.btns{{display:flex;flex-wrap:nowrap;gap:6px;justify-content:flex-end}} @media (max-width:1050px){{.btns{{flex-wrap:wrap}}}} @media (max-width:820px){{.btns{{justify-content:flex-start}}}}
.btn{{display:inline-flex;align-items:center;justify-content:center;min-height:32px;min-width:0;padding:0 11px;white-space:nowrap;border-radius:var(--fi-pill);border:2px solid currentColor;color:inherit;text-decoration:none;font:700 13px var(--fi-ui);text-transform:uppercase;letter-spacing:.03em;box-sizing:border-box}}
.btn:hover{{background:rgba(255,255,255,.35)}} .t-black .btn:hover,.t-purple .btn:hover{{background:rgba(255,255,255,.18)}}
.btn:first-child{{background:var(--fi-card);color:var(--fi-ink);border-color:var(--fi-card)}}
.note{{margin:0;font-size:13px;opacity:.9}}
.sr{{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}
.prof{{margin:34px 0 0;padding-top:12px;border-top:1px solid var(--fi-soft);color:var(--fi-muted)}}
.prof a{{color:var(--fi-red-dk);font-weight:700}}
</style>
</head>
<body>
{strip_html(full_screen=False, about=True)}
<main id="main">
  <section class="hero"><h1>SilverApps <span>Interactive Music Training</span></h1>
    <p>Apps for review, practice and skill building in music theory, ear training and performance. Each topic has an interactive lesson, drills with instant feedback, or both. Every drill can also run live as a class game on student devices.</p>
    <form class="sitesearch" role="search" action="search.html" method="get"><label for="siteQ">Search the whole site</label><span class="ss-row"><input id="siteQ" name="q" type="search" placeholder="any word or phrase: hemiola, Neapolitan, fermata…" autocomplete="off" required><button type="submit" class="ss-go">Search</button></span></form>
  </section>
  <div class="tools">
    <div class="chips"><button type="button" class="allbtn" id="allBtn">Expand all</button></div>
    <div class="find" role="search"><label for="find">Find a topic</label><input id="find" type="search" placeholder="e.g. cadence, modes, strings" autocomplete="off"></div>
  </div>
  <p class="count" id="findCount" aria-live="polite"></p>
  <details class="inst"><summary>For instructors: running a class game</summary>{HOW}<p>Students can also make a completion report in any drill (“Your progress” panel). <a href="verify.html">Check a student's report</a>.</p></details>
  {"".join(tiles)}
  <p class="prof">Privacy: this site may count visits anonymously (which app, and the approximate city, state and country) to see how it is used. It sets no cookies and records no names; progress and completion reports stay on your own device until you choose to send them.</p>
  <p class="prof">© 2025–2026 Adam Silverman. Shared under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" rel="license">CC BY-NC-SA 4.0</a>: free to use and adapt for non-commercial teaching with credit to Adam Silverman (adambsilverman.com). See LICENSE.md.</p>
</main>
{CREDIT}
{SEARCH_JS}
<script>
/* course mode (same rule as site.js): after a course link with ?course=1, or inside an LMS frame, the cards link to lessons only; ?course=0 turns it off */
(function () {{
  var K = "silverapps-course", m = /[?&]course=([01])(?![0-9])/.exec(location.search), on = false;
  try {{ localStorage.removeItem(K); if (m) {{ if (m[1] === "1") sessionStorage.setItem(K, "1"); else sessionStorage.removeItem(K); }} on = sessionStorage.getItem(K) === "1"; }} catch (e) {{ on = !!(m && m[1] === "1"); }}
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
