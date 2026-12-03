"""Write README.md (the page GitHub shows for this repository) from build/apps.json, so the list of apps never goes stale.
Run by build/build_all.sh after the index is built. Don't edit README.md by hand: change apps.json or the INTRO/FEATURES text here."""
import json, re, html
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SITE = "https://adambsilverman.github.io/SilverApps/"
d = json.loads((ROOT / "build" / "apps.json").read_text(encoding="utf-8"))
plain = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s or "")).replace("|", "/").strip()
INTRO = f"""# SilverApps Interactive Music Training

Free, interactive web apps for learning music: step-by-step lessons, practice drills, creative tools and instruments, by [Adam Silverman](https://adambsilverman.com).

**Open the site: {SITE}**

"""
FEATURES = """## What's here

- **Lessons** walk through a topic one step at a time, with interactive examples, sound and short checks.
- **Test Yourself** quizzes (open notes) follow many lessons; each question links back to the step that covers it.
- **Drills** give endless practice with instant feedback; missed items come back for review, and progress is saved in the browser with a printable completion report.
- **Class game:** any drill can be run live with a whole class: the instructor projects each question and students answer anonymously on their own devices.
- **Creative tools** (Multitrack Studio, Game Scoring Lab, Groove Maker, Melody Maker, synths and more) let students make music, then export their work, and a report for grading, to hand in.
- **Course mode:** apps opened from a learning management system (LMS) such as D2L show only what that course needs, and can report quiz scores to the gradebook (SCORM).

Designed to meet WCAG 2.1 AA, and to work on phones, tablets and computers.

"""
out = [INTRO, FEATURES, "## The apps\n"]
total = 0
for sec in d["sections"]:
    rows = []
    for t in sec.get("topics", []):
        links = []
        if t.get("lesson"): links.append(f"[Lesson]({SITE}{t['lesson']})")
        if t.get("quiz"): links.append(f"[Test Yourself]({SITE}{t['quiz']})")
        if t.get("drills"): links.append(f"[Drills]({SITE}{t['drills']})")
        if t.get("open"): links.append(f"[{plain(t.get('open_label')) or 'Open'}]({SITE}{t['open']})")
        rows.append(f"| **{plain(t['name'])}** | {plain(t.get('blurb') or t.get('topic'))} | {' · '.join(links)} |")
        total += 1
    if not rows: continue
    out.append(f"\n### {plain(sec['title'])}\n")
    if sec.get("intro"): out.append(plain(sec["intro"]) + "\n")
    out.append("\n| App | What it covers | Open |\n|---|---|---|\n" + "\n".join(rows) + "\n")
out.append(f"""
{total} apps in all.

## For developers

The pages are generated from `build/` (run `sh build/build_all.sh`); see `HANDOFF.md`. This README is generated too, from `build/apps.json` by `build/build_readme.py`.

## License

© 2025–2026 Adam Silverman. Licensed CC BY-NC-SA 4.0: see `LICENSE.md`. Keep the “Made by Adam Silverman” credit if you share or adapt these apps.
""")
(ROOT / "README.md").write_text("".join(out), encoding="utf-8")
print("README.md:", total, "apps")
