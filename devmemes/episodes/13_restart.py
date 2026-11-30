# MEME 13 — 2 AM prod down, whole team on the war-room call staring at logs for 2 hours
#          → memory leak? race condition? DNS? ... intern: "restart karke dekhein?"
#          → all green. Postmortem root cause: "pata nahi". Now a cron job restarts the server every night.
NAME = 'restart'
OUTNAME = 'meme13_restart_karke_dekhein'

GREY = hexc('#8A8FA8')
YEL = hexc('#FDE047')
SKY = hexc('#7DD3FC')
KW = hexc('#C084FC')

PEOPLE = [('TL', 'Tech Lead', '#6366F1'), ('SD', 'Senior Dev', '#0EA5E9'), ('DO', 'DevOps', '#F59E0B'),
          ('BE', 'Backend', '#EC4899'), ('PM', 'Manager', '#14B8A6'), ('IN', 'Intern', '#22C55E')]

def tile(ctx, cx, cy, w, h, ini, name, col, lt, speaking=False, dim=0.0):
    card(ctx, cx - w / 2, cy - h / 2, w, h, 26, hexc('#161827'))
    if speaking:
        ctx.set_source_rgba(*MINT); ctx.set_line_width(8); rrect(ctx, cx - w / 2, cy - h / 2, w, h, 26); ctx.stroke()
    ctx.set_source_rgba(*hexc(col)); ctx.arc(cx, cy - 20, 62, 0, 2 * math.pi); ctx.fill()
    text(ctx, ini, cx, cy - 4, 46, WHITE)
    text(ctx, name, cx - w / 2 + 22, cy + h / 2 - 22, 26, hexc('#CBD5E1'), bold=False, align='left')
    if dim > 0:
        ctx.set_source_rgba(0, 0, 0, 0.5 * dim); rrect(ctx, cx - w / 2, cy - h / 2, w, h, 26); ctx.fill()

def rs_s1(ctx, lt, L):
    pulse = 0.5 + 0.5 * math.sin(lt * 10)
    grad_bg(ctx, hexc('#312E81'), hexc('#0F172A'), lt); blobs(ctx, lt, hexc('#818CF8'), 4, 7)
    slam(ctx, '2:00 AM', 540, 290, 130, WHITE, lt, 0.0)
    pk = pop_scale(lt, 0.4)
    if pk > 0:
        ctx.save(); ctx.translate(540, 450); ctx.scale(pk, pk)
        ctx.set_source_rgba(1, 0.48, 0.42, 0.25 + 0.3 * pulse); rrect(ctx, -250, -50, 500, 100, 50); ctx.fill()
        pill(ctx, 0, 0, '● PROD: DOWN', 46, WHITE, CORAL, font=MONO)
        ctx.restore()
    # war room call grid
    gk = ease_out_cubic(prog(lt, 0.75, 0.4))
    if gk > 0:
        mins = int(clamp((lt - 0.8) / 1.8) * 124)
        text(ctx, f'war-room call  ·  {mins // 60}h {mins % 60:02d}m', 540, 575, 34, hexc('#C7D2FE'), font=MONO, bold=False, alpha=gk)
    for i, (ini, nm, col) in enumerate(PEOPLE):
        k = pop_scale(lt, 0.8 + i * 0.1, 0.55)
        if k <= 0: continue
        cx = 220 + (i % 3) * 320; cy = 740 + (i // 3) * 270
        ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy)
        tile(ctx, cx, cy, 300, 250, ini, nm, col, lt)
        ctx.restore()
    # logs being stared at
    tk = ease_out_cubic(prog(lt, 1.6, 0.4))
    if tk > 0:
        logs = [('502 Bad Gateway', CORAL), ('upstream timed out (110)', CORAL), ('GET /api/orders  504', YEL),
                ('502 Bad Gateway', CORAL), ('connection reset by peer', CORAL), ('GET /health  504', YEL)]
        n = int(clamp((lt - 1.7) / 1.2) * 6) + 1
        vis = logs[max(0, n - 4):n]
        ctx.save(); ctx.translate(0, 80 * (1 - tk))
        terminal(ctx, 90, 1180, 900, 380, [(s, c) for s, c in vis], 'tail -f api.log')
        ctx.restore()

def thought(ctx, s, who, x, y, col, lt, t0, rot):
    k = pop_scale(lt, t0, 0.6, 8, 1.8)
    if k <= 0: return
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k)
    ctx.select_font_face('Inter Display', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); ctx.set_font_size(56)
    w = ctx.text_extents(s).width + 80
    card(ctx, -w / 2, -70, w, 140, 36, hexc('#FFFFFF'))
    text(ctx, s, 0, 30, 56, INK)
    pill(ctx, -w / 2 + 110, -70, who, 26, WHITE, hexc(col), pad=18)
    ctx.restore()

def rs_s2(ctx, lt, L):
    grad_bg(ctx, hexc('#C026D3'), hexc('#4338CA'), lt); blobs(ctx, lt, hexc('#F0ABFC'), 5, 4); confetti_dots(ctx, lt)
    pill(ctx, 540, 260, 'war-room call  ·  2h 47m', 38, WHITE, hexc('#1E1B4B'), font=MONO)
    fade = ease_out_cubic(prog(lt, 1.9, 0.3))
    ctx.push_group()
    theories = [('memory leak?', 'Senior Dev', '#0EA5E9', 340, 470, -0.04, 0.1),
                ('race condition!', 'Tech Lead', '#6366F1', 600, 680, 0.035, 0.55),
                ('DNS. hamesha DNS.', 'DevOps', '#F59E0B', 450, 890, -0.03, 1.0)]
    for s, who, col, x, y, r, t0 in theories:
        thought(ctx, s, who, x, y, col, lt, t0, r)
    ctx.pop_group_to_source(); ctx.paint_with_alpha(1 - 0.6 * fade)
    # the intern speaks
    ik = spring(prog(lt, 2.05, 0.6), 7, 1.6)
    if ik > 0:
        ctx.save(); ctx.translate(540, 1270); ctx.scale(0.6 + 0.4 * ik, 0.6 + 0.4 * ik)
        tile(ctx, -330, 0, 260, 250, 'IN', 'Intern', '#22C55E', lt, speaking=True)
        card(ctx, -170, -110, 560, 220, 40, MINT)
        ctx.set_source_rgba(*MINT); ctx.move_to(-170, -20); ctx.line_to(-205, 10); ctx.line_to(-170, 30); ctx.fill()
        msg = typed('restart karke dekhein?', lt, 2.2, 38)
        text(ctx, msg[:13], -140, -15, 54, INK, align='left')
        text(ctx, msg[13:].strip(), -140, 60, 54, INK, align='left')
        ctx.restore()
        text(ctx, 'intern  ·  day 3', 540, 1450, 32, WHITE, font=MONO, bold=False, alpha=clamp(ik))
    sk = ease_out_cubic(prog(lt, 2.9, 0.3))
    if sk > 0:
        text(ctx, '(sab chup.)', 540, 1560, 46, hexc('#F5D0FE'), bold=False, alpha=sk)

def rs_s3(ctx, lt, L):
    grad_bg(ctx, hexc('#F97316'), hexc('#DB2777'), lt); blobs(ctx, lt, hexc('#FDE68A'), 5, 2); confetti_dots(ctx, lt, 0.2)
    k = ease_out_cubic(prog(lt, 0.0, 0.35))
    ctx.save(); ctx.translate(0, 60 * (1 - k))
    cmd = typed('$ sudo systemctl restart api', lt, 0.0, 60)
    lines = [(cmd, WHITE)]
    if lt > 0.45: lines.append(('✓ all systems green', MINT))
    terminal(ctx, 90, 220, 900, 260, lines, 'prod-api-1')
    ctx.restore()
    # postmortem doc
    dk = spring(prog(lt, 0.6, 0.6), 8, 1.6)
    if dk > 0:
        ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.03); ctx.scale(0.8 + 0.2 * dk, 0.8 + 0.2 * dk); ctx.translate(-540, -700)
        ctx.translate(0, 100 * (1 - dk))
        card(ctx, 110, 540, 860, 320, 30, hexc('#FFFFFF'))
        text(ctx, 'POSTMORTEM  ·  INC-2047', 150, 610, 34, hexc('#64748B'), font=MONO, align='left')
        ctx.set_source_rgba(*hexc('#E2E8F0')); ctx.rectangle(150, 640, 780, 4); ctx.fill()
        text(ctx, 'Root cause:', 150, 730, 56, INK, align='left')
        sk = pop_scale(lt, 1.05, 0.55)
        if sk > 0:
            ctx.save(); ctx.translate(700, 712); ctx.rotate(-0.06); ctx.scale(sk, sk)
            pill(ctx, 0, 0, 'pata nahi.', 54, WHITE, CORAL)
            ctx.restore()
        text(ctx, 'Fix: restart kiya. chal gaya.', 150, 815, 38, hexc('#475569'), bold=False, align='left')
        ctx.restore()
    # crontab
    ck = ease_out_cubic(prog(lt, 1.6, 0.35))
    if ck > 0:
        ctx.save(); ctx.translate(0, 60 * (1 - ck))
        cron = typed('0 3 * * *  systemctl restart api', lt, 1.7, 40)
        terminal(ctx, 90, 950, 900, 200, [(cron, YEL)], 'crontab -e')
        ctx.restore()
    sx, sy = shake_xy(lt, 2.45, 32)
    ctx.save(); ctx.translate(sx, sy)
    slam(ctx, 'PERMANENT', 540, 1290, 150, WHITE, lt, 2.4)
    slam(ctx, 'FIX.', 540, 1450, 170, INK, lt, 2.65)
    ctx.restore()
    s = pop_scale(lt, 3.0)
    if s > 0:
        ctx.save(); ctx.translate(540, 1590); ctx.scale(s, s); ctx.rotate(-0.04)
        pill(ctx, 0, 0, '# DO NOT REMOVE. nobody knows why.', 34, WHITE, INK, font=MONO)
        ctx.restore()

def _sfx(tr, c):
    s1 = (c[1] - c[0]) / 3.0; s2 = (c[2] - c[1]) / 3.2; s3 = (c[3] - c[2] - 1.0) / 3.6
    a = lambda t: c[0] + t * s1; b = lambda t: c[1] + t * s2; d = lambda t: c[2] + t * s3
    tr.add(a(0), thump(90, 0.5), 0.9); tr.add(a(0.4), buzz(110, 1.2), 0.3)
    for i in range(3): tr.add(a(0.4) + i * 0.35, blip(988, 0.12, 'sine'), 0.45)
    for i in range(6): tr.add(a(0.8 + i * 0.1), pop(500 + i * 80, 1000), 0.3)
    for i in range(6): tr.add(a(1.7 + i * 0.2), blip(1400, 0.03), 0.18)
    for t0 in (0.1, 0.55, 1.0): tr.add(b(t0), pop(600, 1200), 0.55)
    tr.add(b(1.9), whoosh(0.5), 0.35)
    tr.add(b(2.05), chime((1046.5,), 0.5), 0.4)
    for i in range(0, 22, 2): tr.add(b(2.3) + i / 26 * s2, blip(1700, 0.02), 0.1)
    for i in range(0, 28, 3): tr.add(d(0.0) + i / 60 * s3, blip(1700, 0.02), 0.1)
    tr.add(d(0.45), chime((880, 1318.5), 0.8), 0.5)
    tr.add(d(0.6), whoosh(0.4), 0.35); tr.add(d(1.05), thump(150, 0.3), 0.8)
    for i in range(0, 32, 3): tr.add(d(1.7) + i / 40 * s3, blip(1700, 0.02), 0.1)
    tr.add(d(2.4), thump(110, 0.5), 1.0); tr.add(d(2.4), noise_burst(0.2), 0.3)
    tr.add(d(2.65), thump(85, 0.6), 1.0); tr.add(d(2.65), buzz(98, 0.6), 0.35)
    tr.add(d(3.0), pop(900, 500, 0.2), 0.5)

M = dict(scenes=[rs_s1, rs_s2, rs_s3], default=[3.0, 3.2, 3.6], accent=MINT, sfx=_sfx)
