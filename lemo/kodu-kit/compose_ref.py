"""Reference compositing for the Kodu & Abhi kit (tested 21 Dec 2026): head swap for lip sync,
procedural Kodu face on blank visors, sprite placement. Technique only; tune positions per shot."""
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
import os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'assets')+'/'
BG=K+'bg/'
def L(p): im=Image.open(p).convert('RGBA'); return im.crop(im.getbbox())
def head_box(im, frac=0.32):
    a=np.array(im)[:,:,3]>40; h=int(im.height*frac)
    rows=a[:h]; cols=np.where(rows.any(0))[0]; return cols.min(), cols.max(), np.where(a.any(1))[0].min()
def swap_head(body, headimg, frac=0.32, cut=None):
    body=body.copy(); x0,x1,top=head_box(body,frac)
    hd=L(headimg); hx0,hx1,ht=head_box(hd,0.6)
    s=(x1-x0)/(hx1-hx0); hd=hd.resize((round(hd.width*s),round(hd.height*s)),Image.LANCZOS)
    # neck bottom: cut head sprite at its lower 18% to avoid neck stump showing over collar
    hd=hd.crop((0,0,hd.width,int(hd.height*0.86)))
    body.alpha_composite(hd,(int(x0-hx0*s),top))
    return body
def put(c,im,h,cx,by,flip=False,blur=0):
    if flip: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    s=h/im.height; im=im.resize((round(im.width*s),h),Image.LANCZOS)
    if blur: im=im.filter(ImageFilter.GaussianBlur(blur))
    c.alpha_composite(im,(int(cx-im.width/2),int(by-h)))
    return (int(cx-im.width/2),int(by-h),im.width,h)
def kodu_face(c,box,mood='talk',flip=False,open_=0.5):
    # draw face inside visor: visor approx at 18-62% height, 15-85% width of sprite box (front)
    x,y,w,h=box; d=ImageDraw.Draw(c)
    cx=x+w*0.5; cy=y+h*0.33
    ex=w*0.13; ey=h*0.0
    col=(240,245,255,255)
    for sx in(-1,1):
        if mood=='panic': d.ellipse([cx+sx*ex-w*0.05,cy-w*0.05,cx+sx*ex+w*0.05,cy+w*0.05],fill=(255,80,70,255))
        else: d.rounded_rectangle([cx+sx*ex-w*0.06,cy-w*0.018,cx+sx*ex+w*0.06,cy+w*0.018],radius=int(w*0.018),fill=col)
    mw=w*0.08; my=cy+h*0.09
    if open_>0.2: d.ellipse([cx-mw*0.6,my-h*0.02*open_*2,cx+mw*0.6,my+h*0.02*open_*2],fill=(120,230,255,255))
    else: d.arc([cx-mw,my-h*0.04,cx+mw,my+h*0.02],20,160,fill=(120,230,255,255),width=max(3,int(w*0.012)))
out=[]
# 1 wide
c=Image.open(BG+'bg_wide.png').convert('RGBA')
ab=swap_head(L(K+'abhi/abhi_34_right.png'),K+'abhi/heads/34_open.png')
put(c,ab,520,430,1390)
kb=put(c,L(K+'kodu/kodu_34_left.png'),230,840,1150)
kodu_face(c,(kb[0]-kb[2]*0.06,kb[1],kb[2],kb[3]),open_=0)
out.append(c)
# 2 close-up abhi front talking
c=Image.open(BG+'bg_ots_kodu.png').convert('RGBA').resize((1620,2880)).crop((270,300,1350,2220)).filter(ImageFilter.GaussianBlur(8))
ab=swap_head(L(K+'abhi/abhi_front.png'),K+'abhi/heads/front_open.png')
put(c,ab,2400,540,2700)
out.append(c)
# 3 reaction
c=Image.open(BG+'bg_side.png').convert('RGBA')
put(c,L(K+'abhi/abhi_shocked.png'),560,380,1420)
kb=put(c,L(K+'kodu/kodu_panic.png'),300,820,1180)
out.append(c)
S=Image.new('RGB',(3240,1920)); [S.paste(o.convert('RGB'),(i*1080,0)) for i,o in enumerate(out)]
S.resize((1620,960)).save(sys.argv[1] if len(sys.argv)>1 else 'kit_test.jpg')
