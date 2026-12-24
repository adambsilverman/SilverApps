#!/usr/bin/env python3
"""SilverApps edit mode: a private, local-only editor for the site's text.

Run it with "Edit Mode.command" (double-click) or:  python3 build/editor/server.py
  - serves the built site at http://localhost:8000 (8001... if busy), on this Mac only
  - adds an Edit switch to every page: click a passage, change it, Save
  - writes the change into the matching source file under build/, keeps a backup,
    and rebuilds (it also rebuilds when you save a file in your own editor)

Only this Mac can reach it (it listens on 127.0.0.1), and every change needs the
random key this server prints into the pages it serves, so no other web page or
computer can write to your files. Standard library only.
"""
import hashlib, html, json, os, re, secrets, shutil, socket, subprocess, sys, threading, time, webbrowser
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, unquote

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
BUILD = os.path.join(ROOT, "build")
HERE = os.path.dirname(os.path.abspath(__file__))
BACKUPS = os.path.join(HERE, "backups")
TOKEN = secrets.token_hex(16)
SKIP_DIRS = {"gen", "__pycache__", "backups", "editor", "node_modules"}
SRC_EXT = (".js", ".html", ".json", ".py")
# Course mode:  server.py 8801 --root "<course folder>"  edits a folder of plain HTML pages (the MTC 110 D2L pages) in place:
# its .html files are their own sources, there is nothing to build or publish, and backups go to build/editor/backups/course.
COURSE = None
if "--root" in sys.argv:
    COURSE = os.path.abspath(os.path.expanduser(sys.argv[sys.argv.index("--root") + 1]))
    ROOT = BUILD = COURSE
    BACKUPS = os.path.join(HERE, "backups", "course")
    SKIP_DIRS = SKIP_DIRS | {"_archive", "_tools", "midterm", "Analysis Project Songs", "Weekly Check-ins", "images", "img"}
    SRC_EXT = (".html",)


# ---------------------------------------------------------------- source scanning
# Each source file is split into "segments": the text inside string literals and template
# literals of its JavaScript, and the markup of its HTML. Rendered page text is matched
# against a plain-text projection of those segments (tags removed, {rn:..}/{sym:..} unwrapped).

def _regex_ok(last):
    return last == "" or last in "(,=:[!&|?{};+-*%<>~^" or re.search(r"\b(return|typeof|case|in|of)$", last or "")

def scan_js(s, i0=0, i1=None):
    """Literal segments of JavaScript s[i0:i1]: (kind, a, b, lit_a, lit_b); kind dq | sq | tpl."""
    segs, n = [], (len(s) if i1 is None else i1)

    def code(i, nested):
        depth, last = 0, ""
        while i < n:
            c = s[i]
            if c in "\"'":
                q, j = c, i + 1
                while j < n and s[j] != q and s[j] != "\n":
                    j += 2 if s[j] == "\\" else 1
                segs.append(("dq" if q == '"' else "sq", i + 1, min(j, n), i, min(j + 1, n)))
                i, last = j + 1, "a"; continue
            if c == "`":
                i = tpl(i + 1); last = "a"; continue
            if c == "/" and i + 1 < n and s[i + 1] == "/":
                j = s.find("\n", i); i = n if j < 0 else j; continue
            if c == "/" and i + 1 < n and s[i + 1] == "*":
                j = s.find("*/", i + 2); i = n if j < 0 else j + 2; continue
            if c == "/" and _regex_ok(last):
                j, cls = i + 1, False
                while j < n and s[j] != "\n":
                    if s[j] == "\\": j += 2; continue
                    if s[j] == "[": cls = True
                    elif s[j] == "]": cls = False
                    elif s[j] == "/" and not cls: break
                    j += 1
                j += 1
                while j < n and s[j].isalpha(): j += 1
                i, last = j, "a"; continue
            if c == "{": depth += 1
            elif c == "}":
                if nested and depth == 0: return i + 1
                depth -= 1
            if not c.isspace():
                if c.isalnum() or c in "_$":
                    m = re.match(r"[\w$]+", s[i:i + 40]); w = m.group(0); i += len(w); last = w; continue
                last = c
            i += 1
        return i

    def tpl(i):
        lit_a, a = i - 1, i
        parts = []
        while i < n:
            c = s[i]
            if c == "\\": i += 2; continue
            if c == "`":
                parts.append((a, i)); break
            if c == "$" and i + 1 < n and s[i + 1] == "{":
                parts.append((a, i)); i = code(i + 2, True); a = i; continue
            i += 1
        lit_b = min(i + 1, n)
        for (pa, pb) in parts:
            segs.append(("tpl", pa, pb, lit_a, lit_b))
        return i + 1

    code(i0, False)
    return segs

def scan_py(s):
    """String segments of Python source: triple-quoted strings become "py3" (split at f-string {...} parts), others dq/sq."""
    segs, i, n = [], 0, len(s)
    while i < n:
        c = s[i]
        if c == "#":
            j = s.find("\n", i); i = n if j < 0 else j; continue
        m = re.match(r"([rRbBfFuU]{0,2})('''|\"\"\"|'|\")", s[i:i + 6]) if (c in "'\"" or (c.isalpha() and (i == 0 or not (s[i - 1].isalnum() or s[i - 1] == "_")))) else None
        if not m:
            i += 1; continue
        pre, q = m.group(1).lower(), m.group(2)
        a = i + len(m.group(0)); j = a
        while j < n and not s.startswith(q, j):
            if s[j] == "\\" and "r" not in pre: j += 2; continue
            if len(q) == 1 and s[j] == "\n": break
            j += 1
        if len(q) == 3:
            parts, pa, k = [], a, a
            while "f" in pre and k < j:
                if s.startswith("{{", k) or s.startswith("}}", k): k += 2; continue
                if s[k] == "{":
                    e = s.find("}", k); e = j if e < 0 or e > j else e
                    parts.append((pa, k)); pa = k = e + 1; continue
                k += 1
            parts.append((pa, j))
            segs += [("py3", x, y, i, j + 3) for x, y in parts]
        else:
            segs.append(("dq" if q == '"' else "sq", a, j, i, j + 1))
        i = j + len(q)
    return segs

def scan_file(path, s):
    if path.endswith(".py"):
        return scan_py(s)
    if path.endswith(".html"):
        segs, pos = [], 0
        for m in re.finditer(r"(?is)<(script|style)\b[^>]*>(.*?)</\1\s*>", s):
            segs.append(("html", pos, m.start(), pos, m.start()))
            if m.group(1).lower() == "script":
                segs += scan_js(s, m.start(2), m.end(2))
            pos = m.end()
        segs.append(("html", pos, len(s), pos, len(s)))
        return segs
    return scan_js(s)

INLINE = {"b", "i", "em", "strong", "span", "sup", "sub", "a", "small", "code", "u", "abbr", "mark", "q"}
ENT = {"amp": "&", "lt": "<", "gt": ">", "quot": '"', "apos": "'", "nbsp": " ", "rsquo": "’", "lsquo": "‘", "ldquo": "“", "rdquo": "”", "mdash": "—", "ndash": "–", "hellip": "…", "#39": "'"}

def project(s, a, b, kind, lower=True):
    """Plain text of s[a:b] as a reader would see it, plus a map from each output char to its source index."""
    out, idx, i = [], [], a
    def emit(ch, at):
        if ch.isspace():
            if out and out[-1] == " ": return
            ch = " "
        out.append(ch.lower() if lower else ch); idx.append(at)
    while i < b:
        c = s[i]
        if c == "<" and i + 1 < b and (s[i + 1].isalpha() or s[i + 1] in "/!"):
            j = s.find(">", i)
            if j < 0 or j >= b: j = b - 1
            name = re.match(r"</?([a-zA-Z0-9]+)", s[i:j + 1])
            if not (name and name.group(1).lower() in INLINE): emit(" ", i)
            i = j + 1; continue
        if c == "{" and s.startswith(("{rn:", "{sym:"), i):
            i = s.find(":", i) + 1; continue
        if c == "}" and kind not in ("html", "py3"):
            i += 1; continue
        if c == "&":
            m = re.match(r"&(#?\w+);", s[i:i + 10])
            if m and m.group(1) in ENT:
                emit(ENT[m.group(1)], i); i += len(m.group(0)); continue
        if c == "\\" and kind not in ("html",) and i + 1 < b:
            nx = s[i + 1]; emit(" " if nx == "n" else nx, i); i += 2; continue
        emit(c, i); i += 1
    return "".join(out), idx

_cache = {}
def sources():
    """[(relpath, text, segments, projection, map)] for every source file under build/ (cached by mtime)."""
    res = []
    for dp, dns, fns in os.walk(BUILD):
        dns[:] = [d for d in dns if d not in SKIP_DIRS and not d.startswith(".")]
        for fn in fns:
            if not fn.endswith(SRC_EXT): continue
            p = os.path.join(dp, fn)
            try: mt = os.path.getmtime(p)
            except OSError: continue
            hit = _cache.get(p)
            if not hit or hit[0] != mt:
                try: s = open(p, encoding="utf-8").read()
                except (OSError, UnicodeDecodeError): continue
                segs = scan_file(p, s)
                proj, idx = [], []
                for k, sa, sb, la, lb in segs:
                    t, m = project(s, sa, sb, k)
                    proj.append(t); idx += m; proj.append("￿"); idx.append(sb)
                hit = _cache[p] = (mt, s, segs, "".join(proj), idx)
            res.append((os.path.relpath(p, ROOT), hit[1], hit[2], hit[3], hit[4]))
    return res

def norm(t):
    return re.sub(r"\s+", " ", (t or "").replace(" ", " ")).strip().lower()

def seg_at(segs, p):
    for sg in segs:
        if sg[1] <= p < sg[2] or (sg[1] == p == sg[2]): return sg
    return None

def unit(s, segs, p, tag):
    """The editable slice around source index p: the clicked element's inner markup if the source
    has it, otherwise the string (or template text) the passage lives in."""
    sg = seg_at(segs, p)
    if not sg: return None
    kind, a, b, la, lb = sg
    if tag and kind in ("tpl", "html", "py3") and re.fullmatch(r"[a-z][a-z0-9]*", tag):
        lo, hi = (la, lb)
        opens = [m for m in re.finditer(r"<%s[\s>]" % tag, s[lo:p], re.I)]
        for m in reversed(opens):
            o = lo + m.start()
            between = s[o:p]
            if re.search(r"</%s\s*>" % tag, between, re.I): break
            gt = s.find(">", o)
            close = re.compile(r"</%s\s*>" % tag, re.I).search(s, p, hi)
            if gt < 0 or not close: break
            if close.start() - gt < 4000:
                return (kind, gt + 1, close.start())
            break
    if kind == "html":   # plain text between tags
        a2 = s.rfind(">", a, p) + 1 or a
        b2 = s.find("<", p, b); b2 = b if b2 < 0 else b2
        return (kind, max(a, a2), b2)
    return (kind, a, b)

_pages = {}
def page_text(page):
    """Plain text of a built page plus the local scripts it loads, to tell which source a passage on that page came from."""
    rel = unquote(urlparse(page or "").path).lstrip("/") or "index.html"
    fs = os.path.realpath(os.path.join(ROOT, rel))
    if os.path.isdir(fs): fs = os.path.join(fs, "index.html")
    if not fs.startswith(ROOT) or not os.path.isfile(fs): return ""
    key = (fs, os.path.getmtime(fs))
    if key in _pages: return _pages[key]
    h = open(fs, encoding="utf-8", errors="replace").read(); parts = [h]
    for src in re.findall(r'<script[^>]+src="([^"#?]+\.js)', h):
        p = os.path.realpath(os.path.join(os.path.dirname(fs), src))
        if p.startswith(ROOT) and os.path.isfile(p): parts.append(open(p, encoding="utf-8", errors="replace").read())
    t = "\n".join(parts); t = project(t, 0, len(t), "tpl")[0]
    _pages.clear(); _pages[key] = t
    return t

def locate(text, tag, page=""):
    t = norm(text)
    if not t: return []
    words = t.split(" ")
    found = {}   # (file, a, b) -> score
    srcs = sources()
    if len(words) < 3:
        for rel, s, segs, proj, idx in srcs:
            start = 0
            while True:
                j = proj.find(t, start)
                if j < 0: break
                start = j + 1
                u = unit(s, segs, idx[j], tag)
                if not u: continue
                up, _ = project(s, u[1], u[2], u[0])
                if norm(up) == t: found[(rel, u)] = found.get((rel, u), 0) + 10
    else:
        for w in (12, 8, 5, 3):
            if len(words) < w and w != 3: continue
            wins = [" ".join(words[i:i + w]) for i in range(0, max(1, len(words) - w + 1))]
            for rel, s, segs, proj, idx in srcs:
                for win in wins:
                    if len(win) < 8: continue
                    start = 0
                    while True:
                        j = proj.find(win, start)
                        if j < 0: break
                        start = j + 1
                        u = unit(s, segs, idx[j], tag)
                        if u and u[2] - u[1] < 20000: found[(rel, u)] = found.get((rel, u), 0) + w
            if found: break
    pt = page_text(page)
    if pt and found:   # prefer the sources whose text actually ends up on this page
        onpage = {}
        for (rel, u), sc in found.items():
            s = next(x[1] for x in srcs if x[0] == rel)
            words = [w for w in re.findall(r"[a-z’'\-]+", project(s, u[1], u[2], u[0])[0]) if len(w) > 1]
            chunk = " ".join(words[:8])
            if len(chunk) > 12 and chunk in re.sub(r"[^a-z’'\- ]+", " ", pt).replace("  ", " "):
                onpage[(rel, u)] = sc + 1000
        if onpage: found = onpage
    out = []
    for (rel, (kind, a, b)), score in sorted(found.items(), key=lambda kv: -kv[1])[:8]:
        s = next(x[1] for x in srcs if x[0] == rel)
        raw = s[a:b]
        out.append({"file": rel, "start": a, "end": b, "kind": kind, "line": s.count("\n", 0, a) + 1,
                    "raw": raw, "text": unesc(raw, kind), "score": score, "sha": hashlib.sha1(raw.encode()).hexdigest()})
    return out

def unesc(raw, kind):
    if kind not in ("dq", "sq"): return raw
    return re.sub(r"\\(.)", lambda m: {"n": "\n", "t": "\t"}.get(m.group(1), m.group(1)), raw)

def esc(text, kind):
    if kind == "py3":
        return text
    if kind in ("dq", "sq"):
        q = '"' if kind == "dq" else "'"
        return text.replace("\\", "\\\\").replace(q, "\\" + q).replace("\n", "\\n")
    if kind == "tpl":
        return re.sub(r"(?<!\\)`", r"\\`", text)
    return text


# ---------------------------------------------------------------- checks, saving, undo
def js_check(path, real=None):
    """'' if the file parses, otherwise the error. JavaScript: node if installed, else macOS's own engine. Python and JSON too."""
    real = real or path
    if real.endswith(".py"):
        r = subprocess.run([sys.executable, "-c", "import ast,sys; ast.parse(open(sys.argv[1], encoding='utf-8').read())", path], capture_output=True, text=True)
        return "" if r.returncode == 0 else (r.stderr.strip().splitlines() or ["syntax error"])[-1]
    if real.endswith(".json"):
        try: json.load(open(path, encoding="utf-8")); return ""
        except ValueError as e: return str(e)
    if not real.endswith(".js"): return ""
    if not path.endswith(".js"):
        shutil.copy(path, path + ".js"); path = path + ".js"; cleanup = True
    else: cleanup = False
    try: return _js_check(path)
    finally:
        if cleanup: os.remove(path)

def _js_check(path):
    if shutil.which("node"):
        r = subprocess.run(["node", "--check", path], capture_output=True, text=True)
        if r.returncode == 0: return ""
        lines = [l for l in r.stderr.splitlines() if l.strip()]
        return next((l for l in lines if "Error" in l), lines[-1] if lines else "syntax error")
    if shutil.which("osascript"):
        jxa = ('function run(argv){ObjC.import("Foundation");const s=$.NSString.stringWithContentsOfFileEncodingError(argv[0],4,null).js;'
               'try{new Function(s);return ""}catch(e){if(/regular expression/i.test(e.message))return "";return e.message+(e.line?" (near line "+e.line+")":"")}}')
        r = subprocess.run(["osascript", "-l", "JavaScript", "-e", jxa, path], capture_output=True, text=True)
        return r.stdout.strip()
    return ""

LOCK = threading.Lock()
UNDO = []   # each entry: [(path, backup_path), ...] restored together

def save(d):
    rel, a, b = d["file"], int(d["start"]), int(d["end"])
    path = os.path.realpath(os.path.join(ROOT, rel))
    if not path.startswith(BUILD + os.sep) or not path.endswith(SRC_EXT) or "/gen/" in path:
        return {"ok": False, "error": "That file can't be edited here."}
    with LOCK:
        s = open(path, encoding="utf-8").read()
        if hashlib.sha1(s[a:b].encode()).hexdigest() != d["sha"]:
            return {"ok": False, "error": "This passage changed since you opened it (another edit or a build). Close the panel and click it again."}
        new = esc(d["text"], d["kind"])
        if d["kind"] == "tpl" and new.count("${") != s[a:b].count("${"):
            return {"ok": False, "error": "Please don't add or remove ${...} parts: they're code that fills in the example."}
        s2 = s[:a] + new + s[b:]
        os.makedirs(BACKUPS, exist_ok=True)
        bk = os.path.join(BACKUPS, time.strftime("%Y%m%d-%H%M%S-") + rel.replace(os.sep, "__"))
        shutil.copy2(path, bk)
        tmp = path + ".sa-edit.tmp"
        open(tmp, "w", encoding="utf-8").write(s2)
        err = js_check(tmp, path)
        if err:
            os.remove(tmp)
            return {"ok": False, "error": "Not saved: that change would break the page's code. " + err}
        os.replace(tmp, path)
        UNDO.append([(path, bk)])
        BUILDER.snap = BUILDER.scan()   # the watcher shouldn't queue a second build for this save
        BUILDER.kick()
        return {"ok": True, "file": rel, "gen": BUILDER.gen}

def undo():
    with LOCK:
        if not UNDO: return {"ok": False, "error": "Nothing to undo in this session."}
        batch = UNDO.pop()
        for path, bk in reversed(batch):
            shutil.copy2(bk, path)
            os.utime(path)
        BUILDER.snap = BUILDER.scan()
        BUILDER.kick()
        return {"ok": True, "file": ", ".join(sorted({os.path.relpath(p, ROOT) for p, _ in batch})), "gen": BUILDER.gen}


# ---------------------------------------------------------------- split editor (/edit): apply many edits at once
# The editor sends, for each changed paragraph, the text it showed (old) and the edited text (new).
# The old text is found in the sources (locate), aligned with that source passage's own text, and
# only the changed words are replaced, so markup, {rn:..} and ${...} code around them stay as they are.
import difflib
PROTECT = re.compile(r"<[^>]*>|\$\{[^}]*\}|\{(?:rn|sym):|\}")
TOK = re.compile(r"\w+|\s+|[^\w\s]")

def _char_end(s, p, kind):
    if s[p] == "&":
        m = re.match(r"&#?\w+;", s[p:p + 10])
        if m: return p + len(m.group(0))
    if s[p] == "\\" and kind != "html": return min(p + 2, len(s))
    return p + 1

def _tok_offsets(t):
    out, i = [], 0
    for m in TOK.finditer(t): out.append((m.start(), m.end()))
    return out

def _put(s, a, b, rep, kind):
    """Replace the reader-visible text in s[a:b] with rep, keeping any tags or code inside that range."""
    mid = s[a:b]
    pieces, pos = [], 0
    for m in PROTECT.finditer(mid):
        pieces.append(("t", mid[pos:m.start()])); pieces.append(("p", m.group(0))); pos = m.end()
    pieces.append(("t", mid[pos:]))
    out, done = [], False
    for k, v in pieces:
        if k == "p": out.append(v)
        elif not done and (v or all(x[0] == "t" for x in pieces)): out.append(esc(rep, kind)); done = True
    if not done: out.insert(0, esc(rep, kind))
    return s[:a] + "".join(out) + s[b:]

FMT_OK = re.compile(r"<(?!/?(?:b|strong|i|em|br)\b)", re.I)

def edit_text(s, a, b, kind, old, new):
    """New file text with the passage s[a:b] changed from old to new (both as the reader sees them), or raises ValueError."""
    proj, idx = project(s, a, b, kind, lower=False)
    sm = difflib.SequenceMatcher(None, old.lower(), proj.lower(), autojunk=False)
    m = {}
    for i, k, n in sm.get_matching_blocks():
        for d in range(n): m[i + d] = k + d
    ot, nt = TOK.findall(old), TOK.findall(new)
    oo, no = _tok_offsets(old), _tok_offsets(new)
    ops = difflib.SequenceMatcher(None, ot, nt, autojunk=False).get_opcodes()
    for tag, i1, i2, j1, j2 in reversed(ops):
        if tag == "equal": continue
        c1 = oo[i1][0] if i1 < len(oo) else len(old)
        c2 = oo[i2 - 1][1] if i2 > i1 else c1
        n1 = no[j1][0] if j1 < len(no) else len(new)
        n2 = no[j2 - 1][1] if j2 > j1 else n1
        rep = new[n1:n2]
        if c2 > c1:
            if c1 not in m or (c2 - 1) not in m:
                raise ValueError("part of it is filled in by the page as it runs")
            sa, sb = idx[m[c1]], _char_end(s, idx[m[c2 - 1]], kind)
        elif c1 in m:
            sa = sb = idx[m[c1]]
        elif c1 > 0 and (c1 - 1) in m:
            sa = sb = _char_end(s, idx[m[c1 - 1]], kind)
        else:
            raise ValueError("the spot you typed at is filled in by the page as it runs")
        s = _put(s, sa, sb, rep, kind)
    return s

def to_src_html(h):
    h = re.sub(r"<(/?)b>", r"<\1strong>", h); h = re.sub(r"<(/?)i>", r"<\1em>", h)
    return h

_LAST_PULL = [0.0]
def catch_up(force=False):
    """Bring this copy up to date with GitHub before editing, so edits made on another Mac (iMac / MacBook Air)
    are here and publishing doesn't conflict. Quiet and harmless when offline. At most once a minute."""
    if COURSE or not os.path.isdir(os.path.join(ROOT, ".git")): return ""
    if not force and time.time() - _LAST_PULL[0] < 60: return ""
    _LAST_PULL[0] = time.time()
    try:
        r = subprocess.run(["git", "pull", "-q", "--rebase", "--autostash"], cwd=ROOT, capture_output=True, text=True, timeout=90)
        if r.returncode != 0:
            subprocess.run(["git", "rebase", "--abort"], cwd=ROOT, capture_output=True)
            print(time.strftime("%H:%M:%S"), "couldn't update from GitHub:", (r.stderr or r.stdout).strip()[:300], flush=True)
            return "couldn't update from GitHub"
        print(time.strftime("%H:%M:%S"), "up to date with GitHub", flush=True)
    except Exception as e:
        print(time.strftime("%H:%M:%S"), "update from GitHub skipped:", e, flush=True)
    return ""

def apply_edits(d):
    catch_up()
    page, items, publish = d.get("page", ""), d.get("items", []), bool(d.get("publish"))
    results, batch, seen = [], [], set()
    with LOCK:
        for it in items:
            old, new, tag = norm_keep(it.get("old", "")), norm_keep(it.get("new", "")), (it.get("tag") or "").lower()
            r = {"id": it.get("id")}
            try:
                hits = locate(old, tag, page)
                if not hits: raise ValueError("this text is made by the page's code as it runs, so it can't be edited here")
                h = hits[0]
                path = os.path.realpath(os.path.join(ROOT, h["file"]))
                if not path.startswith(BUILD + os.sep) or "/gen/" in path: raise ValueError("that file can't be edited here")
                s = open(path, encoding="utf-8").read()
                a, b, kind = h["start"], h["end"], h["kind"]
                if s[a:b] != h["raw"]: raise ValueError("the source changed while saving; try again")
                note = ""
                if it.get("fmt"):
                    raw = s[a:b]
                    if not re.search(r"\$\{|\{rn:|\{sym:", raw) and not FMT_OK.search(raw) and norm(project(s, a, b, kind)[0]) == norm(old):
                        s2 = s[:a] + esc(to_src_html(it.get("html", "")), kind) + s[b:]
                    else:
                        s2 = edit_text(s, a, b, kind, old, new); note = "Bold/italic changes couldn't be made in this passage (it contains code); the wording was saved."
                else:
                    s2 = edit_text(s, a, b, kind, old, new)
                if s2 == s: raise ValueError("nothing changed in the source")
                tmp = path + ".sa-edit.tmp"
                open(tmp, "w", encoding="utf-8").write(s2)
                err = js_check(tmp, path)
                if err:
                    os.remove(tmp); raise ValueError("that change would break the page's code (" + err + ")")
                if path not in seen:
                    os.makedirs(BACKUPS, exist_ok=True)
                    bk = os.path.join(BACKUPS, time.strftime("%Y%m%d-%H%M%S-") + h["file"].replace(os.sep, "__"))
                    shutil.copy2(path, bk); batch.append((path, bk)); seen.add(path)
                os.replace(tmp, path)
                r.update(ok=True, file=h["file"], line=h["line"], note=note)
            except ValueError as e:
                r.update(ok=False, error=str(e)[:1].upper() + str(e)[1:] + ".")
            results.append(r)
        okids = {r["id"] for r in results if r.get("ok")}
        newtext = {it.get("id"): norm_keep(it.get("new", "")) for it in items if it.get("id") in okids}
        if d.get("ops"): results += structure_ops(d["ops"], d.get("refs", {}), newtext, page, batch, seen)
        if batch:
            UNDO.append(batch)
            BUILDER.snap = BUILDER.scan()
            if publish: BUILDER.publish = True
            BUILDER.kick()
    return {"ok": any(r.get("ok") for r in results), "results": results, "gen": BUILDER.gen}


# ---------------------------------------------------------------- paragraphs: add / delete / move (split editor)
# A paragraph is either an element in markup (<p>…</p>, <li>…</li> in HTML, a template literal or a
# Python page string) or a string that is one item of a list in code (["…", "…"]). Ops find each
# paragraph by its text (locate), work on its whole source, and every changed file is syntax-checked.
FAMILY = {"li": "li", "dt": "dl", "dd": "dl"}
def _fam(tag): return FAMILY.get(tag, "flow")
NO_STRUCT = {"td", "th", "caption", "summary", "legend", "figcaption"}

def _prev_ns(s, i):
    i -= 1
    while i >= 0 and s[i].isspace(): i -= 1
    return i
def _next_ns(s, i):
    while i < len(s) and s[i].isspace(): i += 1
    return i
def _own_line(s, o, e):
    ls = s.rfind("\n", 0, o) + 1
    le = s.find("\n", e); le = len(s) if le < 0 else le
    return (s[ls:o].strip() == "" and s[e:le].strip() == ""), ls, le

def _prime(path, s):
    """Make locate() see s as the text of path (a change not yet written)."""
    segs = scan_file(path, s); proj, idx = [], []
    for k, sa, sb, la, lb in segs:
        t, m = project(s, sa, sb, k); proj.append(t); idx += m; proj.append("\uffff"); idx.append(sb)
    _cache[path] = (os.path.getmtime(path), s, segs, "".join(proj), idx)

def _element(text, tag, page, override=None):
    """(path, s, info) for the paragraph whose text is `text`; info = dict(t='el'|'lit', o, e, kind, open).
    override=(path, text): look in that unsaved text of path instead of the file."""
    if override: _prime(*override)
    if tag in NO_STRUCT: raise ValueError("table cells, captions and summaries can't be added, deleted or moved here")
    hits = locate(text, tag, page)
    if not hits: raise ValueError("this paragraph is made by the page's code as it runs, so it can't be changed here")
    h = hits[0]
    path = os.path.realpath(os.path.join(ROOT, h["file"]))
    if not path.startswith(BUILD + os.sep) or "/gen/" in path: raise ValueError("that file can't be edited here")
    s = override[1] if override and override[0] == path else open(path, encoding="utf-8").read()
    if override and override[0] != path: raise ValueError("a paragraph can only be moved within its own part of the site (it and that spot come from different source files)")
    a, b, kind = h["start"], h["end"], h["kind"]
    if s[a:b] != h["raw"]: raise ValueError("the source changed while saving; try again")
    if kind in ("tpl", "html", "py3") and tag:
        o = s.lower().rfind("<" + tag, 0, a)
        m = re.match(r"<%s\b[^<>]*>$" % re.escape(tag), s[o:a], re.I) if o >= 0 else None
        c = re.match(r"</%s\s*>" % re.escape(tag), s[b:], re.I)
        inner = s[a:b]
        if m and c and len(re.findall(r"<%s[\s>]" % tag, inner, re.I)) == len(re.findall(r"</%s\s*>" % tag, inner, re.I)):
            return path, s, {"t": "el", "o": o, "e": b + c.end(), "kind": kind, "open": s[o:a]}
    for r, s2, segs, proj, idx in sources():
        if os.path.realpath(os.path.join(ROOT, r)) == path:
            segs = scan_file(path, s)
            sg = seg_at(segs, a)
            if sg and sg[0] in ("dq", "sq", "tpl") and sg[1] == a and sg[2] == b:
                la, lb = sg[3], sg[4]
                if s[la:la + 1] == s[lb - 1:lb] and s[la] in "\"'`" and s[_prev_ns(s, la)] in "[," and s[_next_ns(s, lb):][:1] in (",", "]"):
                    return path, s, {"t": "lit", "o": la, "e": lb, "kind": sg[0], "open": s[la]}
            break
    raise ValueError("this paragraph is put together by the page's code, so it can't be added to, deleted or moved here")

def _cut(s, el):
    o, e = el["o"], el["e"]
    if el["t"] == "el":
        own, ls, le = _own_line(s, o, e)
        if own: return s[:ls] + s[min(le + 1, len(s)):], ls
        return s[:o] + s[e:], o
    n = _next_ns(s, e)
    if s[n:n + 1] == ",":
        own, ls, le = _own_line(s, o, n + 1)
        if own: return s[:ls] + s[min(le + 1, len(s)):], ls
        return s[:o] + s[_next_ns(s, n + 1):], o
    p = _prev_ns(s, o)
    if s[p] == ",": return s[:p] + s[e:], p
    return s[:o] + s[e:], o

def _put_near(s, el, where, pieces):
    """Insert the source pieces (whole elements, or whole literals) before or after paragraph el."""
    o, e = el["o"], el["e"]
    if el["t"] == "el":
        own, ls, le = _own_line(s, o, e)
        if own:
            ind = s[ls:o]; blob = "\n".join(ind + p for p in pieces)
            return s[:le] + "\n" + blob + s[le:] if where == "after" else s[:ls] + blob + "\n" + s[ls:]
        blob = "".join(pieces)
        return s[:e] + blob + s[e:] if where == "after" else s[:o] + blob + s[o:]
    n = _next_ns(s, e)
    own, ls, le = _own_line(s, o, n + 1 if s[n:n + 1] == "," else e)
    sep = (",\n" + s[ls:o]) if own and s[ls:o].strip() == "" else ", "
    blob = sep.join(pieces)
    return s[:e] + sep + blob + s[e:] if where == "after" else s[:o] + blob + sep + s[o:]

def _plain(h):
    return html.unescape(re.sub(r"<br\s*/?>", " ", re.sub(r"<(?!br)[^>]*>", "", h)))

def _new_piece(el, anchor_tag, html_in):
    h = to_src_html(html_in or "").strip()
    if not _plain(h).strip(): return None
    kind = el["kind"]
    if el["t"] == "lit":
        q = el["open"]
        body = _plain(h) if not re.search(r"<(?!br)", h) else h
        return q + esc(body, "dq" if q == '"' else "sq" if q == "'" else "tpl") + q
    tag = anchor_tag if anchor_tag in ("p", "li", "dt", "dd") else "p"
    if tag == "dt": tag = "dd"
    op = re.sub(r'\s+id="[^"]*"', "", el["open"]) if tag == anchor_tag else "<p>"
    if kind == "tpl": h = h.replace("`", "\\`").replace("${", "\\${")
    if kind == "py3" and re.search(r"[{}]", h): raise ValueError("please leave out { and } in a new paragraph on this page")
    return op + h + "</%s>" % tag

def structure_ops(ops, refs, newtext, page, batch, seen):
    """Run add/delete/move ops (see split.html) after the text edits. refs: id -> {text, tag}; newtext: id -> saved new text."""
    res = []
    def ref(i):
        r = refs[str(i)]
        return newtext.get(int(i), r["text"]), (r.get("tag") or "").lower()
    def write(path, s, s2):
        tmp = path + ".sa-edit.tmp"
        open(tmp, "w", encoding="utf-8").write(s2)
        err = js_check(tmp, path)
        if err: os.remove(tmp); raise ValueError("that change would break the page's code (" + err + ")")
        if path not in seen:
            os.makedirs(BACKUPS, exist_ok=True)
            bk = os.path.join(BACKUPS, time.strftime("%Y%m%d-%H%M%S-") + os.path.relpath(path, ROOT).replace(os.sep, "__"))
            shutil.copy2(path, bk); batch.append((path, bk)); seen.add(path)
        os.replace(tmp, path); _cache.pop(path, None)
    for op in ops:
        r = {"op": op.get("op"), "id": op.get("id"), "rid": op.get("rid")}
        try:
            kind = op.get("op")
            if kind == "delete":
                t, tag = ref(op["id"]); path, s, el = _element(t, tag, page)
                write(path, s, _cut(s, el)[0])
            elif kind == "move":
                t, tag = ref(op["id"]); path, s, el = _element(t, tag, page)
                aid = op.get("before", op.get("after")); where = "before" if "before" in op else "after"
                at, atag = ref(aid)
                if _fam(tag) != _fam(atag): raise ValueError("a %s can only be moved among other %s" % ({"li": "list item", "dt": "term", "dd": "definition"}.get(tag, "paragraph"), {"li": "list items", "dt": "terms and definitions", "dd": "terms and definitions"}.get(tag, "paragraphs")))
                piece = s[el["o"]:el["e"]]
                s1, _ = _cut(s, el)
                try: _, _, el_a = _element(at, atag, page, (path, s1))
                finally: _cache.pop(path, None)
                if el_a["t"] != el["t"] or (el["t"] == "el" and el_a["kind"] != el["kind"]): raise ValueError("it can't be moved to that spot (a different kind of text there)")
                write(path, s, _put_near(s1, el_a, where, [piece]))
            elif kind == "add":
                aid = op.get("after", op.get("before")); where = "after" if "after" in op else "before"
                at, atag = ref(aid); path, s, el = _element(at, atag, page)
                pieces = [p for p in (_new_piece(el, atag, h) for h in op.get("paras", [])) if p]
                if not pieces: raise ValueError("the new paragraph is empty")
                write(path, s, _put_near(s, el, where, pieces))
            else: raise ValueError("unknown change")
            r["ok"] = True
        except ValueError as e:
            r.update(ok=False, error=str(e)[:1].upper() + str(e)[1:] + ".")
        res.append(r)
    return res


def norm_keep(t):
    return re.sub(r"\s+", " ", (t or "").replace(" ", " ")).strip()

def page_list():
    out = []
    for fn in sorted(os.listdir(ROOT)):
        if not fn.endswith(".html"): continue
        try: h = open(os.path.join(ROOT, fn), encoding="utf-8", errors="replace").read(4000)
        except OSError: continue
        if 'http-equiv="refresh"' in h: continue
        m = re.search(r"<title>(.*?)</title>", h, re.S)
        out.append({"file": fn, "title": html.unescape(re.sub(r"\s+", " ", m.group(1)).strip()) if m else fn})
    return out

# ---------------------------------------------------------------- watch + build
class Builder:
    def __init__(self):
        self.gen, self.state, self.msg, self.dirty = 0, "idle", "", False
        self.publish, self.pub_gen, self.pub_msg = False, -1, ""
        self.cv = threading.Condition()
        self.snap = self.scan()
    def scan(self):
        m = {}
        for dp, dns, fns in os.walk(BUILD):
            dns[:] = [d for d in dns if d not in SKIP_DIRS and not d.startswith(".")]
            for fn in fns:
                if fn.startswith(".") or fn.endswith(("~", ".swp", ".tmp", ".pyc")): continue
                p = os.path.join(dp, fn)
                try: m[p] = os.path.getmtime(p)
                except OSError: pass
        return m
    def kick(self):
        with self.cv: self.dirty = True; self.cv.notify()
    def watch(self):
        while True:
            time.sleep(1)
            snap = self.scan()
            if snap != self.snap:
                changed = [os.path.relpath(p, ROOT) for p in set(snap) | set(self.snap) if snap.get(p) != self.snap.get(p)]
                self.snap = snap
                print(time.strftime("%H:%M:%S"), "saved:", ", ".join(sorted(changed))[:200], flush=True)
                time.sleep(1); self.snap = self.scan(); self.kick()
    def run(self):
        while True:
            with self.cv:
                while not self.dirty: self.cv.wait()
                self.dirty = False
            if COURSE:   # nothing to build: the saved page is the page
                self.snap = self.scan(); self.msg = ""; self.state = "idle"; self.gen += 1; self.publish = False
                print(time.strftime("%H:%M:%S"), "saved", flush=True); continue
            self.state = "building"
            out, ok = "", True
            for _ in range(3):
                r = subprocess.run(["bash", "build/build_all.sh"], cwd=ROOT, capture_output=True, text=True)
                out = r.stdout + r.stderr
                ok = not re.search(r"Traceback|Error", out)
                if ok or "PermissionError" not in out: break
                time.sleep(3)
            self.snap = self.scan()
            self.msg = "" if ok else "\n".join(out.splitlines()[-12:])
            self.state = "idle" if ok else "failed"
            self.gen += 1
            print(time.strftime("%H:%M:%S"), "build", "done" if ok else "FAILED:\n" + self.msg, flush=True)
            if self.publish and ok and not self.dirty:
                self.publish = False; self.state = "publishing"
                r = subprocess.run(["bash", os.path.join(os.path.dirname(ROOT), "sync.sh")], cwd=ROOT, capture_output=True, text=True)
                lines = [l for l in (r.stdout + r.stderr).splitlines() if os.path.basename(ROOT) in l]
                self.pub_msg = "\n".join(lines) or "Nothing new to publish."
                self.pub_gen = self.gen; self.state = "idle"
                print(time.strftime("%H:%M:%S"), "publish:", self.pub_msg, flush=True)
            notify("Rebuilt" if ok else "Build failed", "Reload the page." if ok else "See the Edit Mode window.")

def notify(title, text):
    if shutil.which("osascript"):
        subprocess.run(["osascript", "-e", 'display notification "%s" with title "SilverApps" subtitle "%s"' % (text, title)], capture_output=True)

BUILDER = Builder()


# ---------------------------------------------------------------- HTTP
def course_links(t):
    """Course mode: D2L quick links (?rcode=PASSHE-n) only work inside D2L, and their target="_top" would replace the
    whole editor. Point the ones the course's _tools/d2l_nav_links.py knows at the local pages, and keep every page
    link inside the preview."""
    rc = {}
    try:
        src = open(os.path.join(COURSE, "_tools", "d2l_nav_links.py"), encoding="utf-8").read()
        env = {}
        for line in src.splitlines():
            if line.startswith(("RC = ", "RC.update(")): exec(line, env)
        rc = {v: k + ".html" for k, v in env.get("RC", {}).items()}
    except Exception: pass
    def fix(m):
        a = m.group(0); n = re.search(r"rcode=PASSHE-(\d+)", a)
        if n and int(n.group(1)) in rc:
            a = re.sub(r'href="[^"]*"', 'href="/%s"' % rc[int(n.group(1))], a)
        if re.search(r'href="/?[\w.-]+\.html(#[^"]*)?"', a) or n: a = re.sub(r'\s+target="_(top|blank)"', "", a)
        return a
    return re.sub(r"<a\b[^>]*>", fix, t)

INJECT = ('<link rel="stylesheet" href="/__edit/editor.css"><script>window.__SAE={token:"%s"}</script>'
          '<script src="/__edit/editor.js" defer></script>')

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def host_ok(self):
        h = (self.headers.get("Host") or "").split(":")[0]
        return h in ("localhost", "127.0.0.1")
    def send_json(self, obj, code=200):
        b = json.dumps(obj).encode()
        self.send_response(code); self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        if not self.host_ok(): return self.send_error(403)
        path = unquote(urlparse(self.path).path)
        if path.startswith("/__edit/"):
            name = path[len("/__edit/"):]
            if name == "status":
                return self.send_json({"gen": BUILDER.gen, "state": BUILDER.state, "dirty": BUILDER.dirty, "msg": BUILDER.msg, "undo": len(UNDO), "publish": BUILDER.publish, "pub_gen": BUILDER.pub_gen, "pub_msg": BUILDER.pub_msg})
            if name == "pages":
                return self.send_json(page_list())
            if name in ("editor.js", "editor.css"):
                b = open(os.path.join(HERE, name), "rb").read()
                self.send_response(200); self.send_header("Content-Type", "text/javascript" if name.endswith(".js") else "text/css"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
            return self.send_error(404)
        if path in ("/edit", "/edit/"):
            t = open(os.path.join(HERE, "split.html"), encoding="utf-8").read().replace("__TOKEN__", TOKEN)
            if COURSE:   # the same editor, worded for the course pages
                name = os.path.basename(COURSE)
                t = t.replace("SilverApps Page Editor", "Course Page Editor").replace('<input type="checkbox" id="pub" checked>', '<input type="checkbox" id="pub">')
                t = t.replace("Rebuilding the site…", "Saving…").replace("</head>", "<style>label:has(#pub),#live{display:none!important}</style></head>", 1)
                t = t.replace("<h1>✎ Course Page Editor</h1>", "<h1>✎ Course Page Editor</h1><p style=\"margin:2px 0 0;font-size:13px\">%s · changes are saved in this folder (OneDrive); upload changed pages to D2L.</p>" % html.escape(name))
            b = t.encode()
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
        fs = os.path.join(ROOT, path.lstrip("/"))
        if os.path.isdir(fs): fs = os.path.join(fs, "index.html")
        if fs.endswith(".html") and os.path.isfile(fs):
            t = open(fs, encoding="utf-8", errors="replace").read()
            if COURSE: t = course_links(t)
            inj = INJECT % TOKEN
            t = re.sub(r"(?i)</body>", inj + "</body>", t, count=1) if re.search(r"(?i)</body>", t) else t + inj
            b = t.encode()
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
        return super().do_GET()
    def do_POST(self):
        if not self.host_ok() or self.headers.get("X-Edit-Token") != TOKEN: return self.send_error(403)
        try: d = json.loads(self.rfile.read(int(self.headers.get("Content-Length") or 0)) or b"{}")
        except ValueError: return self.send_error(400)
        path = urlparse(self.path).path
        try:
            if path == "/__edit/locate": return self.send_json({"hits": locate(d.get("text", ""), (d.get("tag") or "").lower(), d.get("page", ""))})
            if path == "/__edit/save": return self.send_json(save(d))
            if path == "/__edit/undo": return self.send_json(undo())
            if path == "/__edit/apply": return self.send_json(apply_edits(d))
        except Exception as e:
            return self.send_json({"ok": False, "error": "Edit mode error: %s" % e})
        return self.send_error(404)

def main():
    nums = [a for a in sys.argv[1:] if a.isdigit()]
    port = int(nums[0]) if nums else 8000
    while True:
        with socket.socket() as so:
            if so.connect_ex(("127.0.0.1", port)) != 0: break
        if "--fixed-port" in sys.argv:
            print("Port %d is already in use (the editor is probably already running)." % port, flush=True); sys.exit(0)
        port += 1
    srv = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    threading.Thread(target=catch_up, kwargs={"force": True}, daemon=True).start()
    threading.Thread(target=BUILDER.watch, daemon=True).start()
    threading.Thread(target=BUILDER.run, daemon=True).start()
    url = "http://localhost:%d/" % port
    if "--service" in sys.argv: url += "edit"
    if COURSE: print("Course pages: %s" % COURSE, flush=True)
    print("SilverApps edit mode: %s  (this Mac only)\nTurn on Edit in the page's corner, click any text, change it, Save.\nClose this window or press Ctrl+C to stop." % url, flush=True)
    if "--no-open" not in sys.argv: threading.Timer(1, lambda: webbrowser.open(url)).start()
    try: srv.serve_forever()
    except KeyboardInterrupt: print("\nStopped.")

if __name__ == "__main__":
    main()
