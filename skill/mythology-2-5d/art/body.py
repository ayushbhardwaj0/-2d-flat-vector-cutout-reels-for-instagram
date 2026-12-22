"""Shared anatomy. Units: ~900 tall character. Every part's origin = its joint pivot, y down."""
from puff import *
GOLD='#EDB23B'; GOLD2='#C97A1C'; RUBY='#D3162A'; EMER='#12A06A'; SAPH='#2563D9'; PEARL='#FFF6E6'
def face_path(j=1.0,ch=0):
    return sym([(0,2+ch),(26,-3+ch),(47,-26),(60*j,-62),(68*j,-108),(67*j,-150),(54*j,-190),(26,-212),(0,-217)],1.0)
def head(p,skin,lip='#B8566A',jaw=1.0,ears=True,ear='gold',neckw=30):
    d=hx(skin)*np.array([.55,.42,.6])
    p.shape(tube([(0,40),(0,-20)],neckw*2.1,neckw*1.75,10),skin,puff=16,line=2.4)
    p.flat(ell(0,4,neckw,15),d,.55,6)
    if ears:
        for sx in(-1,1):
            p.shape(ell(sx*70*jaw,-108,13,24,sx*8),skin,puff=9); p.line([(sx*73*jaw,-120),(sx*77*jaw,-106),(sx*70*jaw,-94)],d,1.8,.8)
            if ear=='gold':
                p.shape(ell(sx*74*jaw,-70,13,15),GOLD,puff=6); p.gem(sx*74*jaw,-70,5,RUBY); p.shape(ell(sx*74*jaw,-46,7,10),EMER,puff=6); p.shape(ell(sx*74*jaw,-32,4),PEARL,puff=3,line=1)
    f=face_path(jaw); p.shape(f,skin,puff=34,line=2.8,depth=.95)
    p.clip(f)
    for sx in(-1,1):
        p.flat(ell(sx*31,-112,27,16),d,.34,7); p.flat(ell(sx*52*jaw,-52,16,34,sx*18),d,.42,9)
        p.flat(ell(sx*36,-78,14,9),'#ff6f7d',.20,7); p.flat(ell(sx*12,-86,5,22),d,.33,4)
    p.flat(ell(0,-98,6,30),'#ffffff',.30,4); p.flat(ell(0,-180,34,16),'#ffffff',.16,10); p.flat(ell(0,-28,17,5),d,.30,4); p.flat(ell(0,-12,14,7),'#ffffff',.16,4)
    p.unclip()
    # nose
    p.flat(ell(0,-68,17,9),hx(skin)*.86,.5,4); p.shape(sym([(0,-61),(8,-62),(17,-66),(18,-75),(11,-81),(5,-92),(0,-96)],1.0),skin,puff=9,line=0,depth=.8)
    for sx in(-1,1):
        p.line([(sx*11,-81),(sx*19,-75),(sx*17,-65),(sx*9,-63)],d,2,.9); p.flat(ell(sx*8,-64,4.6,2.6,sx*-15),d*.45,.95)
    p.line([(-9,-61),(0,-58),(9,-61)],d,1.8,.8); p.hatch(f,d,60,.6,.22,75,18)
    return f
def eyes(name,state='open',y=-114,x=32,w=25,iris='#7A3B12',white='#FFF9EC',kajal='#160A1E',lid='#5E79B8',tilt=0,sc=5):
    p=Part(name,-85,-165,85,-65,sc); pu=None
    if state!='closed': pu=Part(name.replace('eyes','pupil'),-85,-165,85,-65,sc)
    h={'open':11.5,'wide':17,'angry':9.5,'closed':0}[state]
    for sx in(-1,1):
        P=lambda u,v:(sx*x+sx*u,y+v-tilt*u/w*4)
        if state=='closed':
            p.shape(smooth([P(-w,2),P(-w*.4,-11),P(w*.4,-12),P(w*1.05,-2),P(w*.4,7),P(-w*.4,8)],k=1.0),lid,puff=9,line=1.6)
            p.flat(tube([P(-w,2),P(-w*.35,9),P(w*.4,8),P(w*1.3,-5)],2,5,24,4),kajal)
            for u in(.2,.55,.85): p.line([P(w*u,8-u*5),P(w*u+5,14-u*5)],kajal,1.6)
            continue
        A=[P(-w,3),P(-w*.45,-h*.8),P(w*.2,-h),P(w,-3)]; B=[P(w,-3),P(w*.35,h*.62),P(-w*.4,h*.72),P(-w,3)]
        e=poly([(a,b) for a,b,_,_ in spline(A,20)]+[(a,b) for a,b,_,_ in spline(B,20)])
        p.shape(e,white,puff=9,line=1,grain=0,depth=.7); p.clip(e); p.flat(tube(A,9,9),'#4a3560',.38,3); p.unclip()
        q=P(0,-1); r=h*.86 if state!='wide' else 9.5; r=max(r,8.5)
        pu.c.save(); pu.c.clipPath(e,True)
        pu.shape(ell(*q,r),iris,puff=r*.8,line=1.6,ink='#1a0a10',grain=0); 
        for k in range(18):
            a=k*math.pi/9; pu.line([(q[0]+math.cos(a)*r*.45,q[1]+math.sin(a)*r*.45),(q[0]+math.cos(a)*r*.88,q[1]+math.sin(a)*r*.88)],'#ffcf70',.6,.6)
        pu.flat(ell(*q,r*.45),'#0c0510'); pu.flat(ell(q[0]-r*.3,q[1]-r*.36,r*.25),'#ffffff'); pu.flat(ell(q[0]+r*.3,q[1]+r*.34,r*.12),'#ffffff',.8); pu.c.restore()
        p.flat(tube([P(-w-3,5),P(-w*.45,-h*.9),P(w*.25,-h*1.08),P(w*1.45,-9)],3,2.5,30,7),kajal); p.flat(tube([P(-w,4),P(-w*.35,h*.85),P(w*.4,h*.72),P(w*1.2,-5)],1.5,2,24,2.4),kajal)
        p.line([P(-w*.75,-h*.95),P(0,-h*1.65),P(w*.85,-h*1.15)],hx(lid)*.5,1.6,.8)
    p.save(); pu and pu.save()
def brows(name,col,mood='calm',y=-140,sc=5):
    p=Part(name,-85,-185,85,-95,sc)
    s={'calm':[(8,0),(26,-10),(48,-11),(66,1)],'angry':[(6,14),(26,2),(50,-12),(70,-13)],'fear':[(8,-16),(26,-14),(46,-5),(62,9)],'soft':[(11,-4),(28,-11),(46,-10),(62,1)]}[mood]
    for sx in(-1,1): p.shape(tube([(sx*a,y+b) for a,b in s],8,2,24,7),col,puff=4,line=1.2,spec=.2)
    p.save()
def mouth(name,state,lip='#B8566A',y=-41,fang=False,sc=5,dark='#4A0A1E',beard=False):
    p=Part(name,-60,-75,60,25,sc)
    if state=='closed':
        p.shape(smooth([(-22,y),(-9,y-6),(0,y-3.5),(9,y-6),(22,y),(0,y+2.5)],k=1.0),lip,puff=4,line=1.2); p.shape(smooth([(-20,y+1),(0,y+2.5),(20,y+1),(9,y+9.5),(-9,y+9.5)],k=1.0),mix(lip,'#ffffff',.14),puff=5,line=1.2)
        p.line([(-24,y-1),(-10,y+1),(0,y+2.4),(10,y+1),(24,y-1)],hx(lip)*.32,2)
    else:
        w,h={'open':(19,14),'shout':(27,31),'smile':(27,12)}[state]; up=-8 if state!='smile' else -1
        o=smooth([(-w-4,y-1+(-3 if state=='smile' else 0)),(-w*.5,y+up),(0,y+up+2),(w*.5,y+up),(w+4,y-1+(-3 if state=='smile' else 0)),(w*.75,y+h*.75),(0,y+h+4),(-w*.75,y+h*.75)],k=1.0)
        p.shape(o,lip,puff=5,line=2)
        i=smooth([(-w,y),(-w*.5,y+up+5),(0,y+up+6),(w*.5,y+up+5),(w,y),(w*.65,y+h*.62),(0,y+h-1),(-w*.65,y+h*.62)],k=1.0); p.flat(i,dark); p.clip(i)
        p.shape(ell(0,y+h*.95,w*.6,h*.42),'#E0526A',puff=7,line=1.2); p.shape(smooth([(-w,y-6),(w,y-6),(w*.8,y+3+h*.08),(0,y+4+h*.12),(-w*.8,y+3+h*.08)],k=.6),'#FFFBF0',puff=4,line=1)
        for k in range(-3,4): p.line([(k*w*.24,y-6),(k*w*.23,y+4)],'#8a7a80',.7,.6)
        p.unclip()
        if fang:
            for sx in(-1,1): p.shape(poly([(sx*w*.45,y-1),(sx*w*.82,y-1),(sx*w*.62,y+h*.62)]),'#FFFBF0',puff=4,line=1.4)
    p.save()
def mouth_scared(name,lip,y=-41,fang=False,sc=4):
    p=Part(name,-60,-75,60,25,sc)
    P=[(-25,y+17),(-20,y-1),(-8,y-9),(0,y-8),(8,y-9),(20,y-1),(25,y+17),(12,y+15),(0,y+13),(-12,y+15)]; o=smooth(P); p.shape(o,lip,puff=5,line=2)
    i=smooth([(a*.82,y+4+(b-y-4)*.72) for a,b in P]); p.flat(i,'#4A0A1E'); p.clip(i); p.shape(smooth([(-24,y-9),(24,y-9),(20,y+1),(0,y-1),(-20,y+1)]),'#FFFBF0',puff=4,line=1); [p.line([(k*5,y-8),(k*5,y)],'#8a7a80',.7,.6) for k in range(-3,4)]; p.shape(ell(0,y+15,12,5),'#E0526A',puff=4,line=1); p.unclip(); p.save()
def hand(p,skin,kind,x=0,y=0):
    """wrist at (x,y), fingers go down (+y)"""
    F=lambda a,l,w,ox,oy:p.shape(tube([(x+ox,y+oy),(x+ox+math.sin(a)*l*.5,y+oy+math.cos(a)*l*.5),(x+ox+math.sin(a*1.15)*l,y+oy+math.cos(a*1.15)*l)],w,w*.72,14,1.5),skin,puff=w*.5,line=1.9)
    if kind=='open':
        F(-1.05,30,12,-13,14)
        for a,l,ox in((-.34,36,-13),(-.1,42,-4),(.14,39,6),(.40,31,14)):
            F(a,l,11.5,ox,34); tx=x+ox+math.sin(a*1.15)*(l-2); ty=y+34+math.cos(a*1.15)*(l-2); p.flat(ell(tx,ty,3.4,4.4),'#FFD9DC',.85)
        p.shape(smooth([(x-14,y-6),(x+14,y-6),(x+20,y+18),(x+19,y+40),(x,y+46),(x-19,y+38),(x-20,y+14)],k=1.0),skin,puff=14,line=0)
        p.line([(x-14,y-6),(x-20,y+12)],hx(skin)*.35,2); p.line([(x+14,y-6),(x+21,y+18),(x+20,y+36)],hx(skin)*.35,2)
        p.flat(ell(x,y+22,13,12),'#ff6f8a',.30,5); p.line([(x-12,y+30),(x,y+24),(x+13,y+29)],hx(skin)*.45,1.4,.7); p.line([(x-9,y+10),(x-3,y+22),(x-2,y+36)],hx(skin)*.45,1.4,.7)
    elif kind=='fist':
        p.shape(smooth([(x-14,y-6),(x+14,y-6),(x+22,y+14),(x+20,y+36),(x,y+42),(x-20,y+36),(x-22,y+14)],k=1.0),skin,puff=14,line=2)
        for i in range(4): p.shape(ell(x-15+i*10,y+32,6.2,12),skin,puff=6,line=1.7)
        p.shape(tube([(x-20,y+12),(x-8,y+22),(x+8,y+21)],12,9),skin,puff=6,line=1.8)
def arm(name,skin,bands,sleeve=None,hands=('open','fist'),w=1.0,forearm_extra=None):
    p=Part(name+'_uarm',-60,-50,60,160,3); s=smooth([(-22*w,-14),(0,-30),(25*w,-12),(27*w,30),(20*w,80),(17*w,130),(0,140),(-17*w,130),(-21*w,80),(-26*w,30)],k=1.0)
    p.shape(s,skin,puff=17); skin in SOFT or p.hatch(s,hx(skin)*.5,26,.7,.25); bands(p,'u',w); p.save()
    for h in hands:
        p=Part(f'{name}_farm_{h}',-70,-40,70,210,3.4); hand(p,skin,h,0,120)
        s=smooth([(-17*w,-8),(0,-18),(17*w,-8),(21*w,25),(16*w,80),(13*w,122),(0,127),(-13*w,122),(-15*w,80),(-20*w,25)],k=1.0); p.shape(s,skin,puff=15); skin in SOFT or p.hatch(s,hx(skin)*.5,26,.7,.25); bands(p,'f',w); p.save()
def gold_bands(gc=RUBY,c=GOLD):
    def f(p,k,w):
        ys=((26,27*w),(48,24*w)) if k=='u' else ((92,17*w),(110,15.5*w))
        for i,(y,r) in enumerate(ys):
            p.shape(tube([(-r-3,y-3),(0,y+4),(r+3,y-3)],15-i*3,15-i*3),c,puff=6)
            for x in(-r*.6,0,r*.6): p.gem(x,y+(3 if x==0 else 0),3.6-i*.6,(gc,EMER)[(int(x)!=0)])
        if k=='u': p.beads([(-r,ys[1][0]+9),(0,ys[1][0]+17),(r,ys[1][0]+9)],2.6,PEARL)
    return f
def rudra_bands(p,k,w):
    ys=((34,26*w),(50,24*w)) if k=='u' else ((96,17*w),(111,16*w))
    for y,r in ys: p.beads([(-r,y-3),(0,y+4),(r,y-3)],6,'#7A3A1C',1.8)
    if k=='u':
        for y in(72,79,86): p.line([(-15*w,y-2),(0,y+2),(15*w,y-2)],'#ffffff',2.6,.75)
def foot(p,skin,x=0,y=150):
    p.shape(smooth([(x-18,y-24),(x+18,y-24),(x+25,y+4),(x+33,y+24),(x+10,y+33),(x-22,y+31),(x-28,y+18),(x-22,y)],k=1.0),skin,puff=13)
    for i in range(5): r=8.5-i*1.0; p.shape(ell(x-18+i*12.4,y+30-i*.6,r*.82,r),skin,puff=6,line=1.7); p.flat(ell(x-18+i*12.4,y+34-i*.6,r*.42,r*.4),'#FFE1DC',.85)
def leg(name,skin,cloth,cols,trim=GOLD,pants=True,anklet=GOLD,tiger=False,long=False):
    p=Part(name+'_shin',-75,-40,75,210,3)
    foot(p,skin); s=smooth([(-26,-10),(0,-22),(26,-10),(31,34),(24,90),(18,138),(0,146),(-18,138),(-24,90),(-31,34)],k=1.0); p.shape(s,skin,puff=19); p.hatch(s,hx(skin)*.5,30,.7,.25)
    if long:
        p.pleats([(-31,-26),(-42,30),(-36,90),(-24,124)],[(31,-26),(42,30),(36,90),(24,124)],6,cols,trim=trim)
        p.shape(tube([(-25,124),(0,130),(25,124)],14,14),trim,puff=6)
    if anklet:
        if anklet=='rudra': p.beads([(-20,132),(0,139),(20,132)],5.5,'#7A3A1C')
        else: p.shape(tube([(-20,130),(0,137),(20,130)],12,12),anklet,puff=5); p.beads([(-19,141),(0,148),(19,141)],3,PEARL)
    p.save()
    p=Part(name+'_thigh',-100,-50,100,235,3)
    A=[(-38,-22),(-62,45),(-70,115),(-52,180),(-36,202)]; B=[(38,-22),(60,45),(68,115),(52,180),(36,202)]
    if tiger:
        o=poly([(x,y) for x,y,_,_ in spline(A,24)]+[(x,y) for x,y,_,_ in spline(B[::-1],24)]); p.shape(o,cloth,puff=34,col2=cols[1]); tiger_marks(p,o,-70,-10,70,200); p.shape(tube([(-38,200),(0,212),(38,200)],16,16),cols[1],puff=7)
    else:
        p.pleats(A,B,7,cols); p.shape(tube([(-40,200),(0,211),(40,200)],18,18),trim,puff=8)
        for x in(-24,0,24): p.gem(x,205+(5 if x==0 else 0),4.4,RUBY if x==0 else EMER)
    p.save()
def tiger_marks(p,path,x0,y0,x1,y1,step=27):
    p.clip(path); i=0; y=y0
    while y<y1+20:
        for sx in(-1,1):
            L=(x1-x0)*rng.uniform(.26,.42); X=x1 if sx>0 else x0; yy=y+rng.uniform(-5,5)+(step/2 if sx>0 else 0)
            p.flat(tube([(X+sx*4,yy-10),(X-sx*L*.5,yy+3),(X-sx*L,yy+15)],13,.5,20,2),'#2A0E16')
        if i%2==0: xx=(x0+x1)/2+rng.uniform(-16,16); p.flat(tube([(xx-15,y),(xx,y+9),(xx+17,y+3)],1,1,16,9),'#2A0E16')
        i+=1; y+=step
    p.unclip(); p.hatch(path,'#5a2408',70,.8,.35,80,22)
