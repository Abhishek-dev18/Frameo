# MEME 14 — client demo, the whole dashboard suddenly turns black (CSS broke)
#          → me, deadpan: "ye bug nahi, dark mode hai" → client: "love it! bas ek toggle de do"
#          → now I'm deliberately bringing the bug back, with a toggle. Estimate: 2 sprints.
NAME = 'darkmode'
OUTNAME = 'meme14_bug_nahi_dark_mode'

YEL = hexc('#FDE047')
GREY = hexc('#8A8FA8')

def mix(a, b, k):
    return tuple(a[i] + (b[i] - a[i]) * k for i in range(4))

def dashboard(ctx, x, y, w, h, dk, lt):
    """Original little sales dashboard; dk 0 = light, 1 = 'dark mode' (broken)."""
    bg = mix(hexc('#F8FAFC'), hexc('#05060A'), dk)
    side = mix(hexc('#E2E8F0'), hexc('#0B0C12'), dk)
    cardc = mix(hexc('#FFFFFF'), hexc('#111318'), dk)
    ink = mix(hexc('#0F172A'), hexc('#1F2230'), dk)   # text vanishes into the dark (the bug)
    ctx.save(); rrect(ctx, x, y, w, h, 0); ctx.clip()
    ctx.set_source_rgba(*bg); ctx.rectangle(x, y, w, h); ctx.fill()
    ctx.set_source_rgba(*side); ctx.rectangle(x, y, 150, h); ctx.fill()
    for i in range(5):
        ctx.set_source_rgba(*mix(hexc('#94A3B8'), hexc('#1A1C25'), dk)); rrect(ctx, x + 30, y + 40 + i * 70, 90, 22, 11); ctx.fill()
    text(ctx, 'Sales Dashboard', x + 190, y + 70, 44, ink, align='left')
    for i, (lab, val, col) in enumerate((('Revenue', '₹4.2L', '#2563EB'), ('Orders', '1,284', '#16A34A'), ('Users', '9.1k', '#DB2777'))):
        cx = x + 190 + i * 205
        ctx.set_source_rgba(*cardc); rrect(ctx, cx, y + 110, 185, 150, 18); ctx.fill()
        text(ctx, lab, cx + 20, y + 155, 26, mix(hexc('#64748B'), hexc('#1A1C25'), dk), bold=False, align='left')
        text(ctx, val, cx + 20, y + 225, 46, mix(hexc(col), hexc('#1F2230'), dk * 0.9), align='left')
    ctx.set_source_rgba(*cardc); rrect(ctx, x + 190, y + 290, w - 230, h - 330, 18); ctx.fill()
    hs = [0.45, 0.7, 0.55, 0.85, 0.65, 0.95, 0.8]
    bw = (w - 290) / len(hs)
    for i, hh in enumerate(hs):
        bh = (h - 420) * hh * (0.92 + 0.08 * math.sin(lt * 3 + i))
        ctx.set_source_rgba(*mix(hexc('#6366F1'), hexc('#2A2D3E'), dk)); rrect(ctx, x + 220 + i * bw, y + h - 70 - bh, bw * 0.62, bh, 8); ctx.fill()
    ctx.restore()

def demo_window(ctx, x, y, w, h, dk, lt):
    card(ctx, x, y, w, h, 28, hexc('#1E2130'))
    ctx.set_source_rgba(*hexc('#2A2E42')); rrect(ctx, x, y, w, 70, 28); ctx.fill(); ctx.rectangle(x, y + 40, w, 30); ctx.fill()
    ctx.set_source_rgba(*CORAL); ctx.arc(x + 44, y + 36, 12 + 2 * math.sin(lt * 8), 0, 2 * math.pi); ctx.fill()
    text(ctx, 'Client Demo  ·  screen sharing', x + 72, y + 46, 28, hexc('#CBD5E1'), bold=False, align='left')
    text(ctx, '4 watching', x + w - 30, y + 46, 26, GREY, font=MONO, bold=False, align='right')
    dashboard(ctx, x + 16, y + 86, w - 32, h - 102, dk, lt)

def dm_s1(ctx, lt, L):
    grad_bg(ctx, hexc('#0EA5E9'), hexc('#4F46E5'), lt); blobs(ctx, lt, hexc('#A5F3FC'), 5, 3); confetti_dots(ctx, lt)
    k = spring(prog(lt, 0.0, 0.7), 7, 1.5)
    dk = ease_out_cubic(prog(lt, 1.0, 0.12))
    sx, sy = shake_xy(lt, 1.0, 18)
    ctx.save(); ctx.translate(540 + sx, 760 + sy); ctx.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); ctx.translate(-540, -760)
    demo_window(ctx, 80, 330, 920, 820, dk, lt)
    # flash at the moment it breaks
    fl = 1 - prog(lt, 1.0, 0.25)
    if 0 < fl < 1:
        ctx.set_source_rgba(1, 1, 1, 0.7 * fl); rrect(ctx, 96, 416, 888, 718, 0); ctx.fill()
    ctx.restore()
    ek = pop_scale(lt, 1.15, 0.5)
    if ek > 0:
        ctx.save(); ctx.translate(540, 1040); ctx.scale(ek, ek)
        pill(ctx, 0, 0, "TypeError: theme is undefined", 32, WHITE, CORAL, font=MONO, bold=False)
        ctx.restore()
    kk = ease_out_cubic(prog(lt, 0.15, 0.4))
    text(ctx, 'live client demo...', 540, 270 + 20 * (1 - kk), 54, WHITE, alpha=kk)
    bubble(ctx, 'ye bug nahi hai...', 990, 1290, True, hexc('#FFFFFF'), INK, lt, 1.6, 48, label='You')
    bubble(ctx, 'ye DARK MODE hai.', 990, 1450, True, hexc('#111318'), MINT, lt, 2.1, 54)
    pk = ease_out_cubic(prog(lt, 2.5, 0.4))
    if pk > 0:
        text(ctx, 'confidence: 100%   panic: 100%', 540, 1590, 34, hexc('#E0F2FE'), font=MONO, bold=False, alpha=pk)

def toggle(ctx, cx, cy, on_k, lt):
    w, h = 420, 190
    track = mix(hexc('#FDE68A'), hexc('#1E1B4B'), on_k)
    card(ctx, cx - w / 2, cy - h / 2, w, h, h / 2, track)
    kx = cx - w / 2 + h / 2 + (w - h) * on_k
    ctx.set_source_rgba(*WHITE); ctx.arc(kx, cy, h / 2 - 16, 0, 2 * math.pi); ctx.fill()
    # sun (light) / moon (dark) drawn inside the knob
    r = 34
    if on_k < 0.5:
        ctx.set_source_rgba(*hexc('#F59E0B')); ctx.arc(kx, cy, r, 0, 2 * math.pi); ctx.fill()
        ctx.set_line_width(7); ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        for i in range(8):
            a = i * math.pi / 4 + lt
            ctx.move_to(kx + math.cos(a) * (r + 10), cy + math.sin(a) * (r + 10)); ctx.line_to(kx + math.cos(a) * (r + 22), cy + math.sin(a) * (r + 22))
        ctx.stroke()
    else:
        ctx.set_source_rgba(*hexc('#6366F1')); ctx.arc(kx, cy, r + 6, 0, 2 * math.pi); ctx.fill()
        ctx.set_source_rgba(*WHITE); ctx.arc(kx + 20, cy - 14, r, 0, 2 * math.pi); ctx.fill()
    text(ctx, 'light', cx - w / 2 - 30, cy + 14, 40, WHITE, align='right')
    text(ctx, 'dark', cx + w / 2 + 30, cy + 14, 40, WHITE, align='left')

def dm_s2(ctx, lt, L):
    grad_bg(ctx, hexc('#EC4899'), hexc('#F97316'), lt); blobs(ctx, lt, hexc('#FDE68A'), 5, 6); confetti_dots(ctx, lt, 0.22)
    bubble(ctx, 'WOW. love it!', 90, 360, False, hexc('#FFFFFF'), INK, lt, 0.1, 62, label='Client')
    bubble(ctx, 'bas ek toggle de do', 90, 540, False, hexc('#FFFFFF'), INK, lt, 1.0, 52)
    bubble(ctx, 'light aur dark ke beech', 90, 700, False, hexc('#FFFFFF'), INK, lt, 1.35, 46)
    tk = pop_scale(lt, 1.7, 0.7)
    if tk > 0:
        on = 0.5 + 0.5 * math.sin((lt - 1.7) * 4.2 - math.pi / 2) if lt > 2.0 else 0.0
        ctx.save(); ctx.translate(540, 1020); ctx.scale(tk, tk); ctx.translate(-540, -1020)
        toggle(ctx, 540, 1020, on, lt)
        ctx.restore()
    s = pop_scale(lt, 2.45, 0.6)
    if s > 0:
        ctx.save(); ctx.translate(540, 1300); ctx.rotate(-0.04); ctx.scale(s, s)
        pill(ctx, 0, 0, '+ new ticket: FEAT-412', 44, INK, MINT, font=MONO)
        ctx.restore()
        text(ctx, '(mere muh se feature nikal gaya)', 540, 1440, 38, hexc('#FFF7ED'), bold=False, alpha=clamp(s))

def dm_s3(ctx, lt, L):
    grad_bg(ctx, hexc('#7C3AED'), hexc('#111827'), lt); blobs(ctx, lt, hexc('#C084FC'), 5, 2); confetti_dots(ctx, lt, 0.14)
    dk = spring(prog(lt, 0.0, 0.6), 8, 1.6)
    ctx.save(); ctx.translate(540, 420); ctx.rotate(-0.025); ctx.scale(0.8 + 0.2 * dk, 0.8 + 0.2 * dk); ctx.translate(-540, -420)
    card(ctx, 110, 260, 860, 330, 30, hexc('#FFFFFF'))
    text(ctx, 'FEAT-412  ·  Story  ·  P1', 150, 325, 32, hexc('#64748B'), font=MONO, align='left')
    text(ctx, 'Dark mode toggle', 150, 410, 60, INK, align='left')
    ctx.set_source_rgba(*hexc('#E2E8F0')); ctx.rectangle(150, 440, 780, 4); ctx.fill()
    text(ctx, 'Step 1: bug wapas laao', 150, 510, 42, hexc('#334155'), bold=False, align='left')
    text(ctx, 'Step 2: usko on/off karo', 150, 565, 42, hexc('#334155'), bold=False, align='left')
    ctx.restore()
    k = ease_out_cubic(prog(lt, 0.7, 0.35))
    if k > 0:
        ctx.save(); ctx.translate(0, 60 * (1 - k))
        cmd = typed('$ git revert fix-theme-crash', lt, 0.8, 34)
        lines = [(cmd, WHITE)]
        if lt > 1.75: lines.append(('# bug ko izzat se wapas laao', YEL))
        terminal(ctx, 90, 680, 900, 260, lines, 'feature/dark-mode')
        ctx.restore()
    sx, sy = shake_xy(lt, 2.1, 32)
    ctx.save(); ctx.translate(sx, sy)
    slam(ctx, 'BUG KA', 540, 1130, 150, WHITE, lt, 2.0)
    slam(ctx, 'TOGGLE.', 540, 1300, 180, YEL, lt, 2.25)
    ctx.restore()
    s = pop_scale(lt, 2.8)
    if s > 0:
        ctx.save(); ctx.translate(540, 1520); ctx.scale(s, s); ctx.rotate(-0.04)
        pill(ctx, 0, 0, 'estimate: 2 sprints', 50, WHITE, CORAL)
        ctx.restore()

def _sfx(tr, c):
    s1 = (c[1] - c[0]) / 3.0; s2 = (c[2] - c[1]) / 3.2; s3 = (c[3] - c[2] - 1.0) / 3.6
    a = lambda t: c[0] + t * s1; b = lambda t: c[1] + t * s2; d = lambda t: c[2] + t * s3
    tr.add(a(0), whoosh(0.5), 0.4); tr.add(a(0.15), pop(600, 1100), 0.4)
    tr.add(a(1.0), noise_burst(0.3), 0.6); tr.add(a(1.0), thump(80, 0.6), 1.0); tr.add(a(1.15), buzz(110, 0.5), 0.35)
    tr.add(a(1.6), pop(500, 1200), 0.55); tr.add(a(2.1), pop(450, 1300), 0.6)
    tr.add(b(0.1), chime((1046.5, 1318.5, 1568), 0.6), 0.45)
    tr.add(b(1.0), pop(650, 1200), 0.5); tr.add(b(1.35), pop(700, 1200), 0.5)
    tr.add(b(1.7), thump(170, 0.3), 0.7)
    for t0 in (2.0, 2.75): tr.add(b(t0), blip(1200, 0.05), 0.35)
    tr.add(b(2.45), chime((880, 1318.5), 0.7), 0.45)
    tr.add(d(0.0), pop(500, 900), 0.5)
    for i in range(0, 28, 2): tr.add(d(0.8) + i / 34 * s3, blip(1700, 0.02), 0.1)
    tr.add(d(2.0), thump(110, 0.5), 1.0); tr.add(d(2.0), noise_burst(0.2), 0.3)
    tr.add(d(2.25), thump(85, 0.6), 1.0); tr.add(d(2.25), buzz(98, 0.6), 0.35)
    tr.add(d(2.8), pop(900, 500, 0.2), 0.5)

M = dict(scenes=[dm_s1, dm_s2, dm_s3], default=[3.0, 3.2, 3.6], accent=hexc('#FDE047'), sfx=_sfx)
