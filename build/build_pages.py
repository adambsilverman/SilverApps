"""Build stand-alone lesson/tool pages from build/pages/*.html.
Each file starts with  <!-- title: … | sound: 1 | desc: … -->  then its <style> and body markup + script.
Run: python3 build/build_pages.py"""
import re, sys, pathlib, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *
import shutil
shutil.copyfile(ROOT / "build" / "shared" / "samplers.js", SITE_DIR / "assets" / "samplers.js")
shutil.copyfile(ROOT / "build" / "shared" / "scorm.js", SITE_DIR / "assets" / "scorm.js")
def APPHEAD(app, title):   # installable page: manifest, Home Screen icon, and full-screen launch on iPhone/iPad
    return (f'\n<link rel="manifest" href="assets/{app}.webmanifest"><link rel="apple-touch-icon" href="assets/{app}-180.png">'
            f'<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
            f'<meta name="apple-mobile-web-app-status-bar-style" content="black"><meta name="apple-mobile-web-app-title" content="Game Lab"><meta name="theme-color" content="#0c0c24">')
for f in sorted((ROOT / "build" / "pages").glob("*.html")):
    s = f.read_text(encoding="utf-8")
    m = re.match(r"<!--(.*?)-->\s*", s, re.S); meta = dict(kv.split(":", 1) for kv in m.group(1).split("|")); meta = {k.strip(): v.strip() for k, v in meta.items()}
    body = s[m.end():]
    if meta.get("vex") == "1":   # inline the same VexFlow build the trainers use (Bravura music font included)
        src = (ROOT / "build" / "src" / "Modes Trainer.html").read_text(encoding="utf-8").split("\n")
        vex = "\n".join(src[351:360]); assert vex.startswith("<script>") and "VexFlow" in vex
        body = vex + "\n" + body
    if meta.get("samp") == "1": body = '<script src="assets/samplers.js"></script>\n' + body
    page = f'''<!doctype html>
<html lang="en" data-theme="light">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1{", viewport-fit=cover" if meta.get("app") else ""}">
<title>{html.escape(meta["title"])} · {SITE}</title>{APPHEAD(meta.get("app"), meta["title"]) if meta.get("app") else ""}
<meta name="description" content="{html.escape(meta.get("desc", ""))}">
{HEAD_ASSETS}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
{strip_html(full_screen=meta.get("fs") == "1", sound=meta.get("sound") == "1")}
{body}
{CREDIT}
<script src="assets/sfx.js"></script>
<script src="assets/site.js"></script>
</body></html>
'''
    # cache-busting: asset files loaded by script get ?v=<content hash>, so browsers fetch a new copy whenever the file changes
    import hashlib
    page = re.sub(r'(assets/[\w.-]+\.js)(?=")', lambda m: m.group(1) + "?v=" + hashlib.md5((SITE_DIR / m.group(1)).read_bytes()).hexdigest()[:8] if (SITE_DIR / m.group(1)).exists() else m.group(1), page)
    (SITE_DIR / f.name).write_text(page, encoding="utf-8"); print("built", f.name, len(page))
    # meta  variants: name=Title; name2=Title2  -> extra copies of the page under those names (the page's script reads its own file name)
    for v in filter(None, (x.strip() for x in meta.get("variants", "").split(";"))):
        vname, vtitle = (t.strip() for t in v.split("=", 1))
        vp = page.replace(f"<title>{html.escape(meta['title'])} · ", f"<title>{html.escape(vtitle)} · ", 1)
        (SITE_DIR / (vname + ".html")).write_text(vp, encoding="utf-8"); print("built", vname + ".html (variant)", len(vp))
