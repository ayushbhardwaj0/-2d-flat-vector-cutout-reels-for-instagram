"""Goddess face and hair: soft V chin, bright skin, lotus eyes, thin brows, small nose and lips. Same pivots as body.head(). Use for every devi, rishi-patni or queen; pick the skin with SKIN."""
from body import *
import puff
SKIN='#FFCB9C'; WARM='#D98A6A'
def use(skin): puff.SOFT.add(skin); return skin
def face():
    return sym([(0,-4),(12,-6),(30,-21),(48,-47),(61,-80),(66,-116),(63,-156),(50,-193),(25,-212),(0,-217)],1.0)
def hair_back(k,H,hi='#8A5A7A'):
    p=Part(k+'_hairL',-200,-260,200,330,2.2)
    p.shape(smooth([(0,-226),(50,-214),(84,-172),(96,-110),(104,-30),(116,60),(110,140),(60,170),(0,150),(-60,170),(-110,140),(-116,60),(-104,-30),(-96,-110),(-84,-172),(-50,-214)]),H,puff=40,spec=.2)
    for sx in(-1,1):
        for i in range(6):
            a=34+i*13; pts=[(sx*(20+i*9),-206+i*5),(sx*(66+i*6),-140),(sx*(62+i*9),-50),(sx*(72+i*9),40),(sx*(56+i*11),130),(sx*(66+i*12+8*(i%2)),226+16*(i%3))]
            p.shape(tube(pts,24,3,46,4),H,puff=11,line=1.4,spec=.3); p.line([(x-sx*3,y) for x,y in pts[:-1]],hi,1.5,.5)
        for i in range(9): p.shape(ell(sx*(96+3*math.sin(i)),-110+i*15,6.5),'#FFF8EE' if i%3 else '#FF9A3C',puff=5,line=1)
    p.save()
def head(k,skin,H,crown=None,neckw=22,nath=True):
    d=hx(WARM); p=Part(k+'_head',-140,-400,140,60,4)
    p.shape(smooth([(-neckw*.86,-30),(neckw*.86,-30),(neckw*.9,10),(neckw*1.25,38),(0,54),(-neckw*1.25,38),(-neckw*.9,10)],k=.8),skin,puff=16,line=0); p.flat(ell(0,6,neckw,14),d,.55,6)
    for sx in(-1,1):
        p.shape(ell(sx*62,-104,9,19,sx*8),skin,puff=8,line=1.6)
        p.shape(ell(sx*66,-74,11,12),GOLD,puff=6); p.gem(sx*66,-74,5,RUBY); p.shape(svg_bell(sx*66,-56),GOLD,puff=7,line=1.6); p.beads([(sx*66-10,-41),(sx*66,-39),(sx*66+10,-41)],2.8,PEARL)
    f=face(); p.shape(f,skin,puff=40,line=2.2); p.clip(f)
    for sx in(-1,1):
        p.flat(ell(sx*34,-70,19,13),'#FF7F86',.34,8); p.flat(ell(sx*55,-60,9,40,sx*24),d,.30,8); p.flat(ell(sx*30,-122,24,11),'#E58A7E',.24,6)
        p.flat(ell(sx*27,-82,13,7),'#ffffff',.30,6)
    p.flat(ell(0,-180,36,16),'#ffffff',.28,10); p.flat(ell(0,-100,4,24),'#ffffff',.42,3); p.flat(ell(0,-15,9,5),'#ffffff',.34,3); p.flat(ell(0,-27,11,3),d,.35,3)
    # small nose: tip light, two soft wings
    p.flat(ell(0,-66,11,5),d,.34,3); p.flat(ell(0,-74,7,6),'#ffffff',.45,3)
    for sx in(-1,1): p.line([(sx*8,-77),(sx*11.5,-72),(sx*9,-67.5)],d*.75,1.7,.85); p.flat(ell(sx*4.6,-67,2.7,1.5,sx*-15),hx('#8A3F38'),.8)
    p.line([(-4,-65),(0,-64),(4,-65)],d*.75,1.3,.6); p.unclip()
    # hair parted in the middle, close to the face
    for sx in(-1,1):
        p.shape(smooth([(0,-224),(sx*42,-212),(sx*68,-168),(sx*70,-112),(sx*62,-84),(sx*59,-124),(sx*46,-164),(sx*22,-190),(0,-201)]),H,puff=11,line=1.8)
        for j in range(1,6): p.line([(0,-216),(sx*(14+j*6),-207+j*3),(sx*(34+j*6),-184+j*8),(sx*(56+j*2),-140+j*8)],'#8A5A7A',1,.5)
    p.shape(tube([(0,-222),(0,-198)],6,3),RUBY,puff=3,line=.8)
    p.beads([(-54,-172),(-30,-188),(0,-190),(30,-188),(54,-172)],3.2,PEARL); p.gem(0,-180,6.5,RUBY,ry=8); p.shape(ell(0,-167,3.4),PEARL,puff=3,line=.9)
    if crown: crown(p)
    p.shape(ell(0,-147,5.4),RUBY,puff=4,line=1)
    if nath:
        p.shape(skia.Op(ell(-12,-61,8),ell(-12,-61,6.5),skia.PathOp.kDifference_PathOp),GOLD,puff=2,line=.8); p.shape(ell(-14,-53.5,2.2),RUBY,puff=2,line=.8)
    p.save()
def feet(p,skin,y=350,x=48,k=1.0,ink='#5A1420'):
    """Front half of both feet peeping out below the hem: alta, anklet, toe ring. Draw BEFORE the cloth; y = hem line, needs about 36*k units below it."""
    d=lum(skin)<.35; nail='#E8364E' if not d else '#F2566A'
    for sx in(-1,1):
        X=lambda u:sx*(x+u*k); Y=lambda v:y+v*k
        p.shape(smooth([(X(-19),Y(-30)),(X(17),Y(-30)),(X(27),Y(-2)),(X(33),Y(17)),(X(20),Y(25)),(X(-20),Y(27)),(X(-29),Y(18)),(X(-25),Y(-4))]),skin,puff=13*k,line=2)
        p.line([(X(-29),Y(14)),(X(-10),Y(10)),(X(14),Y(9)),(X(33),Y(14))],'#D8142E',3.4*k,.85)      # alta
        for i in range(5):                                                                            # big toe on the inner side
            r=(9.6,7.6,7.1,6.5,5.8)[i]*k; cx=X((-20,-5,7.5,19,29)[i]); cy=Y((24,25.5,24,21,16.5)[i]); p.shape(ell(cx,cy,r*.86,r*1.12),skin,puff=6*k,line=1.7,ink=ink if not d else '#08060C'); p.flat(ell(cx,cy+r*.45,r*.5,r*.48),nail,.95); p.flat(ell(cx-r*.15,cy+r*.28,r*.17),'#ffffff',.8)
        p.shape(tube([(X(-12),Y(20)),(X(-5),Y(18)),(X(2),Y(20))],4.4*k,4.4*k,10),GOLD,puff=2,line=.9)  # toe ring
        p.beads([(X(-27),Y(1)),(X(0),Y(8)),(X(28),Y(1))],3.4*k,GOLD,1.8)
def svg_bell(x,y): return smooth([(x-4,y-8),(x+4,y-8),(x+10,y+4),(x+12,y+12),(x,y+14),(x-12,y+12),(x-10,y+4)],k=.9)
def eyes(name,state='open',y=-109,x=30,w=23,iris='#6B3414',kajal='#2A1018',lid='#F2A98E',sc=5,lash=True,white='#FFFDF8'):
    p=Part(name,-85,-165,85,-65,sc); pu=Part(name.replace('eyes','pupil'),-85,-165,85,-65,sc) if state!='closed' else None
    h={'open':13,'wide':15.5,'tiny':16.5,'half':8,'angry':13,'closed':0}[state]
    for sx in(-1,1):
        Q=lambda u,v:(sx*x+sx*u,y+v)
        if state=='closed':
            p.shape(smooth([Q(-w,1),Q(-w*.4,-10),Q(w*.4,-11),Q(w*1.02,-2),Q(w*.4,7),Q(-w*.4,8)],k=1.0),lid,puff=9,line=0,depth=.5); p.flat(tube([Q(-w,1),Q(-w*.35,8),Q(w*.4,7),Q(w*1.25,-5)],1.4,3.4,24,2.6),kajal)
            for u in(.35,.65,.95): p.line([Q(w*u,8-u*7),Q(w*u+5,12-u*8)],kajal,1.3)
            continue
        A=[Q(-w,4),Q(-w*.5,-h*.62),Q(w*.12,-h),Q(w*.7,-h*.6),Q(w,-4)]; B=[Q(w,-4),Q(w*.45,h*.52),Q(-w*.3,h*.7),Q(-w,4)]
        if state=='angry': A=[Q(-w,5),Q(-w*.45,-h*.18),Q(w*.12,-h*.62),Q(w*.68,-h*.86),Q(w*1.04,-9)]; B[0]=A[-1]
        # upper lid colour, then the white
        state!='angry' and p.flat(tube([Q(-w,0),Q(-w*.4,-h*1.05),Q(w*.25,-h*1.35),Q(w*1.05,-9)],3,4,30,6),lid,.75,1.2)
        e=poly([(a,b) for a,b,_,_ in spline(A,20)]+[(a,b) for a,b,_,_ in spline(B,20)])
        p.shape(e,white,puff=9,line=0,grain=0,depth=.35); p.clip(e); p.flat(tube(A,7,7),'#8A5A6A',.34,2.5); p.unclip()
        q=Q(0,-1.5); r={'open':11.8,'half':10.8,'tiny':6.4}.get(state,11)
        pu.c.save(); pu.c.clipPath(e,True); pu.shape(ell(*q,r),iris,puff=r*.8,line=1.4,ink='#2a0f10',grain=0); pu.flat(ell(q[0],q[1]+r*.45,r*.62,r*.36),'#E39A4A',.6,1.5); pu.flat(ell(*q,r*.48),'#140608'); pu.flat(ell(q[0]-r*.32,q[1]-r*.38,r*.3),'#ffffff'); pu.flat(ell(q[0]+r*.34,q[1]+r*.36,r*.15),'#ffffff',.85); pu.c.restore()
        p.flat(tube([Q(-w-1.5,5),Q(-w*.5,-h*.68),Q(w*.15,-h*1.06),Q(w*.75,-h*.68),Q(w*1.32,-9)] if state!='angry' else [Q(-w-3,6),Q(-w*.45,-h*.26),Q(w*.12,-h*.72),Q(w*.7,-h*.98),Q(w*1.5,-19)],1.6,1.6,34,3.6 if state!='angry' else 5.5),kajal); p.flat(tube([Q(-w,5),Q(-w*.3,h*.78),Q(w*.45,h*.6),Q(w*1.05,-4)],.8,1.2,24,1),kajal,.85)
        if lash:
         for u,l in((.62,5),(.86,6),(1.08,6)): p.line([Q(w*u,-h*(1.0-u*.42)),Q(w*u+l*.9,-h*(1.0-u*.42)-l*.8)],kajal,1.4)
    p.save(); pu and pu.save()
def brows(name,col,mood='soft',y=-137,sc=5):
    p=Part(name,-85,-185,85,-95,sc); s={'soft':[(12,1),(26,-7),(41,-8),(56,2)],'fear':[(11,-8),(26,-9),(42,-4),(55,6)],'angry':[(9,8),(26,-1),(42,-9),(57,-6)]}[mood]
    for sx in(-1,1): p.flat(tube([(sx*a,y+b) for a,b in s],2.6,1.2,28,3.4),col,.95,.3)
    p.save()
def mouth(name,state,lip='#DE4A5E',y=-43,sc=5):
    p=Part(name,-60,-75,60,25,sc)
    if state=='closed':
        p.shape(smooth([(-17,y-2),(-7,y-6),(0,y-4),(7,y-6),(17,y-2),(0,y+2)],k=1.0),lip,puff=4,line=0,depth=.7); p.shape(smooth([(-15,y),(0,y+2),(15,y),(7,y+8),(-7,y+8)],k=1.0),mix(lip,'#ffffff',.2),puff=5,line=0,depth=.7); p.flat(ell(0,y+4.5,5,1.6),'#ffffff',.45,1)
        p.line([(-20,y-4),(-10,y),(0,y+1.4),(10,y),(20,y-4)],hx(lip)*.42,1.5)
    elif state=='smile':      # lips together, corners lifted
        p.shape(smooth([(-21,y-6),(-8,y-5),(0,y-3),(8,y-5),(21,y-6),(10,y+1),(0,y+3),(-10,y+1)],k=1.0),lip,puff=4,line=0,depth=.7); p.shape(smooth([(-18,y-3),(0,y+3),(18,y-3),(9,y+7),(0,y+9.5),(-9,y+7)],k=1.0),mix(lip,'#ffffff',.2),puff=5,line=0,depth=.7); p.flat(ell(0,y+5.5,6,1.6),'#ffffff',.45,1)
        p.line([(-25,y-9),(-12,y-1),(0,y+2),(12,y-1),(25,y-9)],hx(lip)*.42,1.6)
    elif state=='sad':
        p.shape(smooth([(-20,y+5),(-8,y-5),(0,y-4),(8,y-5),(20,y+5),(9,y+2),(0,y+1),(-9,y+2)],k=1.0),lip,puff=4,line=0,depth=.7); p.shape(smooth([(-15,y+3),(0,y+1),(15,y+3),(8,y+9),(-8,y+9)],k=1.0),mix(lip,'#ffffff',.2),puff=5,line=0,depth=.7)
        p.line([(-23,y+8),(-11,y+2),(0,y+.6),(11,y+2),(23,y+8)],hx(lip)*.42,1.6)
    elif state=='cry':        # open, corners pulled down
        o=smooth([(-24,y+14),(-19,y-1),(-7,y-7),(0,y-6),(7,y-7),(19,y-1),(24,y+14),(11,y+15),(0,y+13),(-11,y+15)]); p.shape(o,lip,puff=5,line=0,depth=.7); p.stroke(o,hx(lip)*.5,1.2,.7)
        i=smooth([(-19,y+11),(-15,y+1),(-6,y-3),(0,y-2),(6,y-3),(15,y+1),(19,y+11),(9,y+11),(0,y+9.5),(-9,y+11)]); p.flat(i,'#5A0F22'); p.clip(i); p.flat(ell(0,y+12,10,4.5),'#F0707F'); p.flat(smooth([(-19,y-6),(19,y-6),(15,y+2),(0,y+1),(-15,y+2)]),'#FFFDF8'); p.unclip()
    else:
        w,h={'open':(15,11),'shout':(18,19),'scared':(14,13)}[state]; c=-3 if state!='scared' else 5
        o=smooth([(-w-3,y+c),(-w*.45,y-6),(0,y-4.5),(w*.45,y-6),(w+3,y+c),(w*.7,y+h*.75),(0,y+h+3),(-w*.7,y+h*.75)],k=1.0); p.shape(o,lip,puff=5,line=0,depth=.7); p.stroke(o,hx(lip)*.5,1.1,.7)
        i=smooth([(-w,y+c*.6+1),(-w*.45,y-1.5),(0,y-.5),(w*.45,y-1.5),(w,y+c*.6+1),(w*.6,y+h*.6),(0,y+h-1.5),(-w*.6,y+h*.6)],k=1.0); p.flat(i,'#5A0F22'); p.clip(i); p.flat(ell(0,y+h*.95,w*.6,h*.42),'#F0707F'); p.flat(smooth([(-w,y-5),(w,y-5),(w*.75,y+2.6),(0,y+3.6),(-w*.75,y+2.6)],k=.6),'#FFFDF8'); p.unclip()
    p.save()
def face_set(k,H,iris='#6B3414',lip='#DE4A5E'):
    for m in('open','closed','wide'): eyes(f'{k}_eyes_{m}',m,iris=iris,sc=4)
    for m in('soft','fear','angry'): brows(f'{k}_brows_{m}',H,m,sc=4)
    for m in('closed','open','shout','scared','smile'): mouth(f'{k}_mouth_{m}',m,lip,sc=4)
# ---------- gentle male gods and rishis: soft oval face, small nose, hair close to the face ----------
def soft_head(p,skin,H,warm,ear=True,hair=True,j=1.0):
    d=hx(warm); nw=26
    p.shape(smooth([(-nw*.9,-30),(nw*.9,-30),(nw*.95,10),(nw*1.3,38),(0,54),(-nw*1.3,38),(-nw*.95,10)],k=.8),skin,puff=16,line=0); p.flat(ell(0,6,nw,15),d,.5,6)
    for sx in(-1,1):
        p.shape(ell(sx*66*j,-102,10,20,sx*8),skin,puff=8,line=1.6)
        if ear: p.shape(ell(sx*70,-72,12,13),GOLD,puff=6); p.gem(sx*70,-72,6,RUBY); p.shape(ell(sx*70,-48,7,11),GOLD,puff=6,line=1.5); p.shape(ell(sx*70,-32,4),PEARL,puff=3,line=1)
    f=sym([(0,-2),(15*j,-4),(36*j,-18),(54*j,-44),(66*j,-78),(70*j,-114),(66*j,-156),(52,-193),(26,-212),(0,-217)],1.0); p.shape(f,skin,puff=44,line=2.2); p.clip(f)
    for sx in(-1,1):
        p.flat(ell(sx*37,-68,20,14),'#FF8FB0',.36,9); p.flat(ell(sx*60,-58,9,42,sx*22),d,.28,9); p.flat(ell(sx*30,-122,24,11),d,.16,6); p.flat(ell(sx*28,-81,14,7),'#ffffff',.28,6)
    p.flat(ell(0,-180,38,16),'#ffffff',.26,10); p.flat(ell(0,-100,4.5,24),'#ffffff',.38,3); p.flat(ell(0,-14,10,5),'#ffffff',.30,3); p.flat(ell(0,-27,12,3),d,.35,3)
    p.flat(ell(0,-66,12,5),d,.34,3); p.flat(ell(0,-74,8,6),'#ffffff',.42,3)
    for sx in(-1,1): p.line([(sx*9,-77),(sx*12.5,-72),(sx*10,-67.5)],d*.8,1.8,.85); p.flat(ell(sx*5,-67,2.8,1.5,sx*-15),d*.6,.8)
    p.line([(-4,-65),(0,-64),(4,-65)],d*.8,1.3,.6); p.unclip()
    if not hair: return f
    for sx in(-1,1):
        p.shape(smooth([(0,-224),(sx*44,-212),(sx*72,-168),(sx*75,-112),(sx*68,-86),(sx*63,-124),(sx*50,-164),(sx*24,-188),(0,-198)]),H,puff=11,line=1.8)
        for j in range(1,6): p.line([(0,-216),(sx*(14+j*6),-207+j*3),(sx*(36+j*6),-184+j*8),(sx*(60+j*2),-140+j*8)],mix(H,'#8A7AAA' if lum(H)<.5 else '#7A6A80',.55),1,.5)
    return f
def lum(c): return float(np.mean(hx(c)))/(255 if np.max(hx(c))>1.01 else 1)
def soft_faces(k,skin,brow='#1E1228',iris='#5A2E14',lip='#D8506E',eye=('open','closed','wide'),bro=('calm','fear','angry'),mo=('closed','open','shout'),smile=False):
    for m in eye: eyes(f'{k}_eyes_{m}',m,y=-110,x=31,w=24,iris=iris,lid=hx(skin)*.86,sc=4,lash=False)
    for m,q in(('calm',[(12,-2),(27,-9),(43,-9),(58,1)]),('fear',[(11,-8),(26,-9),(42,-4),(56,6)]),('angry',[(10,6),(26,-1),(42,-8),(58,-5)])):
        if m not in bro: continue
        b=Part(f'{k}_brows_{m}',-85,-185,85,-95,4)
        for sx in(-1,1): b.flat(tube([(sx*a,-138+c) for a,c in q],2.8,1.3,28,3.8),brow,.95,.3)
        b.save()
    for m in mo: mouth(f'{k}_mouth_{m}',m,lip,y=-42,sc=4)
    if smile: mouth(k+'_mouth_smile','closed',lip,y=-42,sc=4)
