"""Site search index: assets/search-index.js (window.SA_SEARCH = [[url, title, where, text], ...]).
Every page's visible text, and for each lesson one entry per step (deep link #step=N) plus its Test Yourself questions.
Lesson text is rendered from the lesson's data file by build/search_extract.js (Node). Run after externalize.py."""
import html, json, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP = {"404.html", "search.html", "verify.html", "index.html"}
TAG = re.compile(r"<[^>]+>")
DROP = re.compile(r"<(script|style|svg|noscript|template)\b.*?</\1>", re.S | re.I)
MARK = re.compile(r"\{(?:rn|sym):([^}]*)\}")

def clean(s, cap=8000):
    s = MARK.sub(r"\1", s)
    s = DROP.sub(" ", s)
    s = re.sub(r"<br\s*/?>|</(p|li|h\d|td|th|div|figcaption|caption)>", " ", s, flags=re.I)
    s = html.unescape(TAG.sub(" ", s))
    s = re.sub(r"\$\{[^}]*\}", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s[:cap]

def page_title(src):
    m = re.search(r"<title>(.*?)</title>", src, re.S)
    t = html.unescape(m.group(1)).strip() if m else ""
    return re.sub(r"\s*·\s*SilverApps.*$", "", t)

entries = []
for f in sorted(ROOT.glob("*.html")):
    if f.name in SKIP: continue
    src = f.read_text(encoding="utf-8", errors="ignore")
    if 'http-equiv="refresh"' in src[:2000]: continue
    title = page_title(src) or f.stem
    body = src.split("<body", 1)[-1]
    body = re.sub(r'<header class="site-strip".*?</header>', " ", body, flags=re.S)
    body = re.sub(r'<footer class="fi-credit".*?</footer>', " ", body, flags=re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', src)
    text = (html.unescape(desc.group(1)) + " " if desc else "") + clean(body)
    dm = re.search(r'assets/shared/(data-[\w-]+\.[0-9a-f]+\.js)', src)
    data = None
    if dm and (f.name.endswith("-lesson.html") or f.name.endswith("-quiz.html")):
        try:
            r = subprocess.run(["node", str(ROOT / "build" / "search_extract.js"), str(ROOT / "assets" / "shared" / dm.group(1))], capture_output=True, text=True, timeout=30)
            data = json.loads(r.stdout or "{}")
        except Exception as e:
            data = None
    if f.name.endswith("-lesson.html") and data and data.get("steps"):
        entries.append([f.name, title, "", text[:1500]])
        n = 0
        if data.get("intro"):
            n = 1; entries.append([f.name + "#step=1", title, "Introduction", clean(data["intro"][1])])
        for k, (st, kick, h) in enumerate(data["steps"]):
            entries.append([f"{f.name}#step={k + 1 + n}", title, st, clean(kick + " " + h)])
    elif f.name.endswith("-quiz.html") and data and data.get("quiz"):
        entries.append([f.name, title, "Test Yourself", clean(text[:600] + " " + " ".join(data["quiz"]))])
    else:
        entries.append([f.name, title, "", text])

out = "window.SA_SEARCH = " + json.dumps(entries, ensure_ascii=False, separators=(",", ":")) + ";\n"
(ROOT / "assets" / "search-index.js").write_text(out, encoding="utf-8")
print(f"search index: {len(entries)} entries, {len(out) // 1024} KB")
