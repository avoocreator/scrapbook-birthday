# Melukis ulang latar: python3 scripts/make-art.py  (butuh: pip install playwright pillow)
import random, math, os, io
from playwright.sync_api import sync_playwright
from PIL import Image
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','art')
R=random.Random(11); U=R.uniform
def svg(w,h,body): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>'
def grain(w,h,freq,op,seed=3):
    return f'<filter id="g{seed}"><feTurbulence type="fractalNoise" baseFrequency="{freq}" numOctaves="4" seed="{seed}"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .24 0 0 0 0 .12 0 0 0 {op} 0"/></filter><rect width="{w}" height="{h}" filter="url(#g{seed})"/>'
def wood():
    w,h=1600,1000; s=''; cols=['#9a6440','#a66e47','#8f5a39','#b0774d']
    y=0
    while y<h:
        ph=R.randint(120,170); c=R.choice(cols)
        s+=f'<rect y="{y}" width="{w}" height="{ph}" fill="{c}"/>'
        for _ in range(26):
            yy=y+U(8,ph-8); x=U(-200,w); l=U(150,600)
            s+=f'<path d="M{x} {yy}q{l*.3} {U(-7,7)} {l*.6} 0t{l*.4} {U(-5,5)}" stroke="{R.choice(["#6e4127","#c08a5e"])}" stroke-width="{U(1,3):.1f}" opacity=".45" fill="none"/>'
        s+=f'<rect y="{y}" width="{w}" height="5" fill="#4f2e1b"/><rect y="{y+5}" width="{w}" height="3" fill="#d29b6c" opacity=".6"/>'
        y+=ph
    return svg(w,h,s+grain(w,h,'.01 .12',.35))
def paper():
    s='<rect width="600" height="600" fill="#f7eed6"/>'
    return svg(600,600,s+grain(600,600,'.8',.16,5)+grain(600,600,'.012',.14,9))
def cloud(cx,cy,s,light='#ffffff',shade='#cfe6f7'):
    pts=[(cx+U(-1.6,1.6)*s,cy+U(-.25,.3)*s,U(.35,.75)*s) for _ in range(14)]+[(cx+U(-.6,.6)*s,cy-U(.3,.8)*s,U(.35,.6)*s) for _ in range(7)]
    a=''.join(f'<circle cx="{x:.0f}" cy="{y+9:.0f}" r="{r:.0f}" fill="{shade}"/>' for x,y,r in pts)
    b=''.join(f'<circle cx="{x-5:.0f}" cy="{y-6:.0f}" r="{r*.86:.0f}" fill="{light}"/>' for x,y,r in pts)
    return a+b
def leaves(cx,cy,rx,ry,n,cols):
    s=''
    for i in range(n):
        a=U(0,6.28); d=math.sqrt(U(0,1)); x=cx+math.cos(a)*rx*d; y=cy+math.sin(a)*ry*d
        k=cols[min(len(cols)-1,int((1-(y-cy+ry)/(2*ry))*len(cols)+U(-.4,.4)) if y<cy+ry else 0)]
        s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{U(7,13):.0f}" ry="{U(3,6):.0f}" fill="{k}" transform="rotate({U(0,180):.0f} {x:.0f} {y:.0f})"/>'
    return s
def scene(sky1,sky2,cl,cs,hill,grass,leafcols,night=False,house=True):
    w,h=1000,700
    s=f'<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky1}"/><stop offset=".8" stop-color="{sky2}"/></linearGradient></defs><rect width="{w}" height="{h}" fill="url(#s)"/>'
    if night:
        s+=''.join(f'<circle cx="{U(0,w):.0f}" cy="{U(0,430):.0f}" r="{U(.8,2.6):.1f}" fill="#fff" opacity="{U(.4,1):.2f}"/>' for _ in range(170))
        s+='<circle cx="790" cy="130" r="52" fill="#fff6c9"/><circle cx="812" cy="114" r="46" fill="'+sky1+'"/>'
    for cx,cy,sz in [(180,330,80),(520,390,105),(880,300,90),(380,130,38),(720,200,30)]: s+=cloud(cx,cy,sz,cl,cs)
    s+=f'<path d="M0 470Q180 390 360 455T700 430T1000 445V700H0Z" fill="{hill[0]}"/><path d="M0 520Q250 455 500 515T1000 495V700H0Z" fill="{hill[1]}"/>'
    for x in range(40,1000,95): s+=leaves(x+U(-20,20),480+U(-8,20),48,30,70,leafcols[:3])
    if house:
        s+='<g stroke="#3f4a55" stroke-width="3" stroke-linejoin="round"><path d="M150 505h150v70H150Z" fill="#f3e3c3"/><path d="M128 512l40-48h112l42 48Z" fill="#c4574a"/><path d="M175 530h34v45h-34ZM232 528h46v28h-46Z" fill="#7fb0cf"/></g>'
        s+='<g stroke="#557" stroke-width="2.5" fill="none" opacity=".7"><path d="M640 500L668 300L696 500M646 460l44-40M690 460l-44-40M652 420l32-40M684 420l-32-40M640 340h56M648 312h40"/></g>'
    s+=f'<path d="M0 575Q260 535 520 580T1000 565V700H0Z" fill="{grass[0]}"/>'
    for _ in range(1100):
        x=U(0,w); y=U(575,712); l=U(14,40)
        s+=f'<path d="M{x:.0f} {y:.0f}q{U(-6,6):.0f} {-l*.6:.0f} {U(-12,12):.0f} {-l:.0f}q{U(0,7):.0f} {l*.6:.0f} 7 {l:.0f}Z" fill="{R.choice(grass[1:])}"/>'
    if not night:
        for _ in range(60):
            x=U(0,w);y=U(590,690); s+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{U(2.5,5):.1f}" fill="{R.choice(["#fff","#ffe07a","#f9b9cb"])}"/>'
    s+=leaves(950,40,200,130,700,leafcols)+leaves(1000,190,90,90,220,leafcols)+leaves(0,0,130,80,260,leafcols)
    s+=''.join(f'<ellipse cx="{U(300,900):.0f}" cy="{U(60,480):.0f}" rx="7" ry="3.5" fill="{leafcols[-1]}" transform-origin="center" />' for _ in range(16))
    return svg(w,h,s)
def mapbg():
    w,h=1200,720; s='<rect width="1200" height="720" fill="#efe3bd"/>'
    for x in range(0,w,60): s+=f'<path d="M{x} 0V{h}" stroke="#8aa3a0" opacity=".3"/>'
    for y in range(0,h,60): s+=f'<path d="M0 {y}H{w}" stroke="#8aa3a0" opacity=".3"/>'
    def blob(cx,cy,r):
        p=[(cx+math.cos(i/26*6.283)*r*U(.6,1.35),cy+math.sin(i/26*6.283)*r*.7*U(.6,1.35)) for i in range(26)]
        m=[((p[i][0]+p[i-1][0])/2,(p[i][1]+p[i-1][1])/2) for i in range(len(p))]
        return f'M{m[0][0]:.0f} {m[0][1]:.0f}'+''.join(f'Q{p[i][0]:.0f} {p[i][1]:.0f} {m[(i+1)%len(p)][0]:.0f} {m[(i+1)%len(p)][1]:.0f}' for i in range(len(p)))+'Z'
    for c in [(230,190,140),(900,160,170),(640,540,150),(1100,600,110),(100,620,100)]:
        d=blob(*c); s+=f'<path d="{d}" fill="#c9d6a4" stroke="#6d7f68" stroke-width="3" stroke-linejoin="round"/>'
    s+='<path d="M80 650C260 420 420 640 600 380S900 420 1130 110" stroke="#b5533f" stroke-width="4" stroke-dasharray="12 12" fill="none"/>'
    for x,y in [(80,650),(600,380),(1130,110),(330,170),(820,560)]: s+=f'<path d="M{x-10} {y-10}l20 20m0-20l-20 20" stroke="#4b4038" stroke-width="4"/>'
    s+='<path d="M600 0q-14 360 0 720" stroke="#a8966a" stroke-width="5" opacity=".35" fill="none"/>'
    return svg(w,h,s+grain(w,h,'.7',.14,4)+grain(w,h,'.008',.3,8))
jobs={'wood':(wood(),1600,1000),'paper':(paper(),600,600),'map':(mapbg(),1200,720),
 'day':(scene('#4f9fd8','#cdeefa','#ffffff','#bcdcf2',('#9fc9b0','#78ad79'),('#6fa350','#86bb55','#a8d066','#5c9148'),['#2f6b4a','#458757','#6aa65c','#a5cd69']),1000,700),
 'dusk':(scene('#6f78b8','#ffd3a6','#fff0dc','#f3b0a0',('#b98d9c','#8a7d86'),('#6c7d52','#839258','#a9a862','#58704a'),['#35544a','#4f6e50','#809058','#d1ac62'],house=False),1000,700),
 'night':(scene('#151f4a','#46609a','#66779f','#47577f',('#2e4a63','#24404e'),('#1e3d3a','#2b524a','#356256','#183230'),['#122c33','#1b3d40','#285350','#3d6d62'],night=True),1000,700)}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page()
    for n,(s,w,h) in jobs.items():
        pg.set_viewport_size({'width':w,'height':h}); pg.set_content(f'<body style="margin:0">{s}</body>')
        Image.open(io.BytesIO(pg.screenshot())).convert('RGB').save(f'{OUT}/{n}.webp',quality=86)
    b.close()
