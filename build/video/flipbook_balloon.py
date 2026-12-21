"""The Balloon: an original pencil flip book (30 s) for the Multitrack Studio film clips.
Writes raw RGB frames to stdout (640x480, 24 fps); drawings change 12 times a second, like a flip book."""
import cairocffi as cairo, math, random, sys

W, H, FPS, DUR, DPS = 640, 480, 24, 30.0, 12
INK = (0.22, 0.22, 0.25)
GROUND = 368
HIT = 23.5

def ease(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def lerp(a, b, x): return a + (b - a) * x
def seg(t, a, b): return max(0.0, min(1.0, (t - a) / (b - a)))

class Pen:
    def __init__(s, g, seed): s.g = g; s.r = random.Random(seed)
    def j(s, k=1.3): return s.r.uniform(-k, k)
    def line(s, pts, w=2.4, closed=False, k=1.1):
        g = s.g
        for p in range(2):   # two passes, a little apart, like a pencil sketch
            q = [(x + s.j(k), y + s.j(k)) for x, y in pts]
            g.move_to(*q[0])
            for x, y in q[1:]: g.line_to(x, y)
            if closed: g.close_path()
            g.set_source_rgba(*INK, 0.9 if p == 0 else 0.35); g.set_line_width(w if p == 0 else w * 0.6)
            g.set_line_cap(cairo.LINE_CAP_ROUND); g.set_line_join(cairo.LINE_JOIN_ROUND); g.stroke()
    def ell(s, cx, cy, rx, ry, w=2.4, a0=0, a1=2 * math.pi, rot=0, fill=None):
        n = max(10, int((rx + ry) * abs(a1 - a0) / 6))
        pts = []
        for i in range(n + 1):
            a = a0 + (a1 - a0) * i / n; x, y = rx * math.cos(a), ry * math.sin(a)
            pts.append((cx + x * math.cos(rot) - y * math.sin(rot), cy + x * math.sin(rot) + y * math.cos(rot)))
        if fill:
            g = s.g; g.move_to(*pts[0]); [g.line_to(*p) for p in pts[1:]]; g.close_path(); g.set_source_rgba(*fill); g.fill()
        s.line(pts, w)
    def text(s, txt, x, y, size, rot=0):
        g = s.g; g.save(); g.translate(x + s.j(.8), y + s.j(.8)); g.rotate(rot + s.j(.01))
        g.select_font_face("Comic Relief", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); g.set_font_size(size)
        e = g.text_extents(txt); g.move_to(-e[2] / 2, 0); g.set_source_rgba(*INK, .9); g.show_text(txt); g.restore()

def rot_pts(pts, ox, oy, a):
    c, s_ = math.cos(a), math.sin(a)
    return [(ox + (x - ox) * c - (y - oy) * s_, oy + (x - ox) * s_ + (y - oy) * c) for x, y in pts]

def kid(P, t, pose):
    """pose: dict(fall=0..1 angle factor, look_up, blow, arm_up, sitting)"""
    fall = pose.get("fall", 0.0)
    ox, oy = 218, GROUND
    A = fall * math.radians(84)   # falls over (to the right)
    def R(pts): return rot_pts(pts, ox, oy, A)
    head = R([(218, 236)])[0]
    P.ell(head[0], head[1], 22, 22, fill=(1, 1, 1, 1))
    # hair tuft
    P.line(R([(206, 216), (210, 206), (216, 214), (222, 204), (226, 215)]), 2)
    # eyes
    lu = pose.get("look_up", 0)
    for ex in (212, 226):
        e = R([(ex, 232 - 4 * lu)])[0]; P.ell(e[0], e[1], 2.2, 2.6, w=2.6)
    if pose.get("blow"):
        c = R([(238, 242)])[0]; P.ell(c[0], c[1], 7 + 2 * pose["blow"], 6 + 2 * pose["blow"], w=2)   # puffed cheek
    elif pose.get("worried"):
        P.line(R([(212, 248), (218, 246), (224, 248)]), 2)
    elif pose.get("oh"):
        m = R([(220, 248)])[0]; P.ell(m[0], m[1], 3, 4, w=2)
    else:
        P.line(R([(210, 245), (218, 251), (227, 245)]), 2)   # smile
    # body and legs
    P.line(R([(218, 258), (218, 318)]))
    if pose.get("sit"):
        s_ = pose["sit"]
        P.line(R([(218, 318), (lerp(205, 250, s_), lerp(GROUND, GROUND - 4, s_)), (lerp(205, 268, s_), GROUND)]))
        P.line(R([(218, 318), (lerp(233, 256, s_), lerp(GROUND, GROUND - 10, s_)), (lerp(233, 276, s_), GROUND - 2)]))
    else:
        P.line(R([(218, 318), (205, GROUND)])); P.line(R([(218, 318), (233, GROUND)]))
    # arms
    au = pose.get("arm_up", 0)
    P.line(R([(218, 272), (198, 294), (190, 316)]))
    hand = (lerp(240, 254, au), lerp(296, 228, au))
    P.line(R([(218, 272), (lerp(234, 236, au), lerp(286, 250, au)), hand]))
    return R([hand])[0], R([(238, 242)])[0]

def balloon(P, cx, cy, r, wob=0.0):
    rx, ry = r * (1 + .06 * wob), r * 1.14 * (1 - .06 * wob)
    P.ell(cx, cy, rx, ry, fill=(1, 1, 1, 1))
    if r > 14: P.line([(cx - rx * .45, cy - ry * .35), (cx - rx * .3, cy - ry * .55)], 2)   # shine
    kn = (cx, cy + ry)
    P.line([(kn[0] - 4, kn[1] + 6), (kn[0], kn[1]), (kn[0] + 4, kn[1] + 6), (kn[0] - 4, kn[1] + 6)], 2)
    return (kn[0], kn[1] + 6)

def bird(P, x0, y0, t, flap=True, peck=0.0, face=1, sc=1.7):
    P.g.save(); P.g.translate(x0, y0); P.g.scale(sc, sc); x = y = 0
    wing = math.sin(t * 2 * math.pi * 5) if flap else -0.3
    P.ell(x, y, 15, 10, fill=(1, 1, 1, 1))
    hx, hy = x + face * 14, y - 9 + peck * 14
    P.ell(hx, hy, 7, 7, fill=(1, 1, 1, 1))
    P.line([(hx + face * 6, hy - 2), (hx + face * 15, hy + 1 + peck * 4), (hx + face * 6, hy + 3)], 2)
    P.ell(hx + face * 2, hy - 2, 1.2, 1.2, w=2.4)
    P.line([(x - face * 14, y - 2), (x - face * 26, y - 8), (x - face * 24, y + 2), (x - face * 14, y + 3)], 2)   # tail
    P.line([(x - 6, y - 3), (x - face * 2, y - 3 - 22 * wing), (x + 8, y - 4)], 2.2)                       # wing
    if not flap: P.line([(x - 3, y + 10), (x - 5, y + 16)], 2); P.line([(x + 4, y + 10), (x + 5, y + 16)], 2)
    P.g.restore()

def feather(P, x, y, a):
    pts = [(x + 9 * math.cos(a), y + 9 * math.sin(a)), (x - 9 * math.cos(a), y - 9 * math.sin(a))]
    P.line(pts, 1.8); P.ell(x, y, 10, 3.5, w=1.6, rot=a)

def scene(P, t):
    if t < 2.2:
        P.text("The Balloon", 320, 200, 54, -.04); P.text("a flip book", 320, 250, 26, .02)
        balloon(P, 470, 300, 26); P.line([(470, 336), (462, 360), (474, 384)], 1.8); return
    if t >= 28.4:
        P.text("The End", 320, 230, 60, -.03); return
    P.line([(80, GROUND + 2), (300, GROUND + 4), (560, GROUND)], 2)   # the ground
    pose = {}; hand = None
    # 1: blowing up the balloon (5 breaths, 4–14 s)
    if t < 14:
        b = 0.0 if t < 4 else min(5, (t - 4) / 2)
        k, ph = int(b), b - int(b)
        r = 7 + 13 * k + (13 * ease((ph - .3) / .7) if ph > .3 else 0) if t >= 4 else 7
        pose["blow"] = ease((ph - .3) / .2) if (t >= 4 and ph > .3) else 0
        if t >= 4 and ph <= .3: pose["oh"] = 1   # breathe in
        hand, mouth = kid(P, t, pose)
        if t < 4:
            P.line([(hand[0], hand[1]), (hand[0] + 6, hand[1] + 10), (hand[0] + 2, hand[1] + 20), (hand[0] + 8, hand[1] + 26)], 3)   # limp balloon
        else:
            cx, cy = mouth[0] + 8 + r * 1.05, mouth[1] - r * .25
            balloon(P, cx, cy, r)
            P.line([(mouth[0] + 4, mouth[1]), (cx - r * .9, cy + r * .5)], 2.2)
            if pose["blow"] > .3:   # puff lines
                for i in range(2): P.line([(cx + r + 10, cy - 8 + 12 * i), (cx + r + 22, cy - 10 + 12 * i)], 1.6)
        return
    # 2: tie it and let it float up on its string (14–16.5)
    u = ease(seg(t, 14, 16.5))
    look = ease(seg(t, 19.5, 20.5))
    fall = ease(seg(t, HIT + .05, HIT + .7)) if t < 26.6 else 1 - .75 * ease(seg(t, 26.6, 27.6))
    pose = {"arm_up": u if t < HIT else max(0, 1 - seg(t, HIT, HIT + .4)), "look_up": look if t < HIT else 0, "fall": fall}
    if 21.4 < t < HIT: pose["worried"] = 1
    if HIT <= t < 26.6: pose["oh"] = 1
    if t >= 26.6: pose["sit"] = 1
    hand, mouth = kid(P, t, pose)
    r = 72
    wob = 0.0
    for pk in (20.6, 21.6, 22.6, 23.15):
        if pk <= t < pk + .35: wob = math.sin((t - pk) / .35 * math.pi) * (1 if t < HIT else 0)
    bx, by = lerp(mouth[0] + 8 + r * 1.05, 340, u), lerp(mouth[1] - r * .25, 150, u)
    by += 4 * math.sin(t * 2.1) * u; bx += 3 * math.sin(t * 1.3) * u
    if t < HIT:
        kn = balloon(P, bx, by, r, wob)
        P.line([kn, ((kn[0] + hand[0]) / 2 + 8 * math.sin(t * 3), (kn[1] + hand[1]) / 2), hand], 1.6)
        if 21.4 < t < HIT and int(t * 6) % 2 == 0: P.text("!", hand[0] - 40, 190, 40)
    elif t < HIT + .6:   # POP
        e = seg(t, HIT, HIT + .6)
        for i in range(14):
            a = i / 14 * 2 * math.pi + .2
            r0, r1 = 30 + 60 * e, 70 + 90 * e
            P.line([(bx + r0 * math.cos(a), by + r0 * math.sin(a)), (bx + r1 * math.cos(a), by + r1 * math.sin(a))], 2.6)
        P.text("POP!", bx, by + 18, 64 + 30 * e, -.1)
    else:   # scraps on the string
        P.line([hand, (hand[0] + 6, hand[1] - 14), (hand[0] + 2, hand[1] - 24)], 1.6) if t >= 26.6 else None
        if t >= 26.6: P.line([(hand[0] + 2, hand[1] - 24), (hand[0] + 8, hand[1] - 30), (hand[0] + 3, hand[1] - 36)], 3)
    # 3: the bird
    if 15.8 <= t < HIT:
        f = ease(seg(t, 15.8, 19.0))
        land = (bx - 6, by - r * 1.14 - 22)
        x = lerp(40, land[0], f) - 20 * math.sin(f * math.pi); y = lerp(70, land[1], f) - 40 * math.sin(f * math.pi)
        peck = 0.0
        for pk in (20.4, 21.4, 22.4, 22.95):
            if pk <= t < pk + .45: peck = math.sin((t - pk) / .45 * math.pi)
        if 19.6 < t < 20.3: P.text("?", x + 40, y - 40, 34)
        bird(P, x, y, t, flap=f < 1, peck=peck)
    elif HIT <= t < 26.6:
        e = seg(t, HIT, 26.4)
        bird(P, lerp(bx, 700, ease(e)), lerp(by - 90, -60, e) - 40 * math.sin(e * math.pi), t, flap=True)
        for i, (dx, ph) in enumerate(((-30, 0), (10, 1.7), (40, 3.1))):   # feathers drift down
            fy = by - 60 + e * (GROUND - by + 50) * (0.9 + .1 * i); fx = bx + dx + 22 * math.sin(e * 6 + ph)
            feather(P, fx, min(GROUND - 6, fy), .5 * math.sin(e * 5 + ph))
    elif t >= 26.6:
        for i, dx in enumerate((-30, 10, 40)): feather(P, bx + dx + 22 * math.sin(6 + i * 1.5), GROUND - 6, .3)
        if t > 27.4: P.text("?", hand[0] + 34, hand[1] - 60, 34)

def draw(t, fi):
    d = int(t * DPS); first = int((t - 1 / FPS) * DPS) != d
    S = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); g = cairo.Context(S)
    g.set_source_rgb(.36, .25, .17); g.paint()   # desk
    for i in range(0, H, 9):
        g.set_source_rgba(.25, .17, .1, .35); g.move_to(0, i + 3 * math.sin(i * .07)); g.line_to(W, i + 3 * math.sin(i * .05 + 1)); g.set_line_width(1.2); g.stroke()
    rr = random.Random(d * 7919)
    g.save(); g.translate(rr.uniform(-1.6, 1.6), rr.uniform(-1.2, 1.2)); g.rotate(rr.uniform(-.004, .004))
    for k in range(6, 0, -1):   # the stack of pages under the top one
        g.set_source_rgb(.86 - k * .015, .84 - k * .015, .78 - k * .015); g.rectangle(62 + k * 1.2, 24 + k * 1.6, 516, 432); g.fill()
    g.set_source_rgb(.985, .975, .94); g.rectangle(62, 24, 516, 432); g.fill()
    g.set_source_rgb(.88, .62, .62); g.rectangle(62, 24, 4, 432); g.fill()   # binding
    P = Pen(g, d)
    g.save(); g.rectangle(62, 24, 516, 432); g.clip(); scene(P, t); g.restore()
    g.select_font_face("Comic Relief"); g.set_font_size(15); g.set_source_rgba(*INK, .6); g.move_to(540, 444); g.show_text(str(d + 1))
    if first and 1.0 < t < 29.5:   # the page flicking past the thumb
        g.move_to(578, 300); g.line_to(578, 456); g.line_to(470, 456); g.close_path(); g.set_source_rgba(.96, .95, .9, .95); g.fill()
        g.move_to(578, 300); g.line_to(470, 456); g.set_source_rgba(.5, .48, .44, .6); g.set_line_width(1.4); g.stroke()
    g.restore()
    g.set_source_rgb(.93, .74, .6); g.save(); g.translate(600, 455); g.rotate(-.5); g.scale(1, .62); g.arc(0, 0, 44, 0, 2 * math.pi); g.restore(); g.fill()   # thumb
    g.set_source_rgba(.6, .42, .32, .8); g.save(); g.translate(600, 455); g.rotate(-.5); g.scale(1, .62); g.arc(0, 0, 44, 0, 2 * math.pi); g.restore(); g.set_line_width(2); g.stroke()
    S.flush()
    return bytes(S.get_data())

if __name__ == "__main__":
    only = [float(x) for x in sys.argv[1:]]
    if only:
        for t in only:
            S = draw(t, 0); im = cairo.ImageSurface.create_for_data(bytearray(S), cairo.FORMAT_RGB24, W, H); im.write_to_png(f"/home/claude/flip/f_{t:05.2f}.png")
    else:
        out = sys.stdout.buffer
        for i in range(int(DUR * FPS)):
            b = draw(i / FPS, i)
            # BGRx -> RGB
            out.write(bytes(b))
