#!/usr/bin/env python3
"""Standing rule (Adam, Dec 25 2026): page text doesn't address the reader as "you".
Write "A tie into beat 3 … also exposes the meter", not "… also tells you the meter".
Exempt: quotations (BIG("quote", …), text in quotation marks), titles ("Happy Birthday to You"), code comments.
Run: python3 build/check_voice.py            -> count per file
     python3 build/check_voice.py FILE ...   -> every hit in those files (fix the ones in text you touch)"""
import pathlib, re, sys
B = pathlib.Path(__file__).parent
WORD = re.compile(r"\b(you|your|yours|you're|you'll|you've|you'd|yourself|yourselves)\b", re.I)
SKIP = re.compile(r"Happy Birthday to You|BIG\(\"quote\"|^\s*(//|#|/\*|\*)", re.I)
def hits(p):
    out = []
    for n, line in enumerate(p.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
        if SKIP.search(line): continue
        for m in WORD.finditer(line):
            pre = line[:m.start()]
            if pre.count("“") > pre.count("”"): continue   # inside a quotation
            out.append((n, line[max(0, m.start() - 70):m.end() + 50].strip()))
    return out
files = [pathlib.Path(a) for a in sys.argv[1:]] or sorted(list((B / "harmony").glob("*.js")) + list((B / "pages").glob("*.html")) + list((B / "shared").glob("*.js")))
total = 0
for p in files:
    h = hits(p); total += len(h)
    if sys.argv[1:]:
        for n, t in h: print(f"{p.name}:{n}: …{t}…")
    elif h: print(f"{len(h):4d}  {p.relative_to(B)}")
print(f"{total} 'you' phrasings" + ("" if sys.argv[1:] else " left site-wide (standing rule: no 'you' phrasing; fix them in any text you touch)"))
