#!/usr/bin/env python3
"""Standing rule (Adam, Dec 25 2026): page text doesn't address the reader as "you".
Write "A tie into beat 3 … also exposes the meter", not "… also tells you the meter".
Exempt: quotations, song lyrics and titles, the feature name "Test Yourself", jokes and game signs, vendored library code, code comments.
Run: python3 build/check_voice.py            -> count per file
     python3 build/check_voice.py FILE ...   -> every hit in those files (fix the ones in text you touch)"""
import pathlib, re, sys
B = pathlib.Path(__file__).parent
WORD = re.compile(r"\b(you|your|yours|you're|you'll|you've|you'd|yourself|yourselves)\b", re.I)
SKIP = re.compile(r"^\s*(//|#|/\*|\*)|LRU_CACHE|old browser support|Congratulations, you created|const you=", re.I)
# song titles, lyrics, quoted words and feature names that legitimately contain "you"
EXEMPT = re.compile(r'''Test Yourself|</span> Yourself|ON your sav-ior|Happy Birthday to You|Can You Spare a Dime|Innocent When You Dream|I Said Cool, You Said|Will You Love Me Tomorrow|I Bid You Goodnight|bid-you|You'll Be Back|You Keep Me Hangin|you-keep-me|I Will Always Love You|always-love-you|Do You Want to Build|You Birds|You Are My Sunshine|You Never Give Me Your Money|Have Yourself a Merry|have-yourself|Row Your Boat|will-you-love|innocent-when-you|You must remember this|Makes you think all the world|don't you want to go|second \(you\)|I, you, they|\\?"you\\?"|YOU'RE DOING|HONK IF YOU|EXPECTING YOU|"w":\s*"[^"]*"|\[[\d.]+,\s*[\d.]+,\s*\d+,\s*"[^"]*"\]|\["[A-G]\d",\s*"q",\s*"[^"]*"\]|LAY your|take your"|will you"|YOU, oh|loves you the|bid you good|so you see the fall|letter numbers you can place''', re.I)
def hits(p):
    out = []
    for n, line in enumerate(p.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
        if SKIP.search(line): continue
        ex = [(e.start(), e.end()) for e in EXEMPT.finditer(line)]
        for m in WORD.finditer(line):
            if any(a <= m.start() < b for a, b in ex): continue
            pre = line[:m.start()]
            if pre.count("“") > pre.count("”"): continue   # inside a quotation
            out.append((n, line[max(0, m.start() - 70):m.end() + 50].strip()))
    return out
files = [pathlib.Path(a) for a in sys.argv[1:]] or sorted(p for p in B.rglob("*") if p.suffix in (".js", ".html", ".py", ".json") and not {"gen", "editor", "backups", "node_modules"} & set(p.parts) and p.name not in ("check_voice.py", "jokes.json"))
total = 0
for p in files:
    h = hits(p); total += len(h)
    if sys.argv[1:]:
        for n, t in h: print(f"{p.name}:{n}: …{t}…")
    elif h: print(f"{len(h):4d}  {p.relative_to(B)}")
print(f"{total} 'you' phrasings" + ("" if sys.argv[1:] else " left site-wide (standing rule: no 'you' phrasing; fix any that appear)"))
