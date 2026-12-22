from body import *
from shiva import dread
def crown(p,col=GOLD,base=RUBY,h=1.0,style='dome'):
    y=-196
    if style=='flame':
        for i in range(-6,7): p.tuft(i*11,-186+abs(i)*4,-90+i*11,(120-abs(i)*7)*(1 if i%2 else .82),30,'#E8481C','#FFC23A',curl=(-1)**i*12)
        p.shape(tube([(-68,-168),(0,-196),(68,-168)],24,24),GOLD,puff=9)
        for x in(-44,-22,0,22,44): p.gem(x,-190+abs(x)*.26,6,(RUBY,EMER)[x%4==0])
        return
    if style=='spikes':
        for i in(-3,3,-2,2,-1,1,0): p.shape(sym([(0,-292+abs(i)*16),(11,-250),(13,-206),(0,-190)]),col,puff=9,col2=GOLD2) if i==0 else p.shape(poly([(x+i*18,yy+abs(i)*5) for x,yy in[(-12,-200),(-11,-246),(i*3,-284+abs(i)*9),(11,-246),(12,-200)]]),col,puff=9,col2=GOLD2)
        for i in(-2,-1,0,1,2): p.gem(i*18,-232+abs(i)*5,5,(SAPH,RUBY)[i%2])
    else:
        for i in range(5):
            w=(62,50,37,25,13)[i]*1.0; yy=-206-i*27*h; p.shape(ell(0,yy,w,20*h),col,puff=16,col2=GOLD2)
            for k in range(-2,3):
                if i<3: p.gem(k*w*.36,yy+3-abs(k)*1.5,4.6-i*.7,(base,EMER,SAPH)[(k+i)%3])
        p.shape(sym([(0,-206-5*27*h-34),(7,-206-5*27*h-4),(0,-206-4*27*h)]),col,puff=6)
    p.shape(tube([(-71,-166),(0,-200),(71,-166)],30,30),col,puff=11,col2=GOLD2); p.beads([(-71,-152),(0,-184),(71,-152)],4.4,PEARL)
    p.gem(0,-197,10,base,ry=12)
    for x in(-48,-26,26,48): p.gem(x,-190+abs(x)*.3,5.4,(EMER,SAPH)[abs(x)>30])
def curls(p,col,lo=-150,hi=30,x=62,n=9,w=20):
    for sx in(-1,1):
        for r in range(3):
            pts=[(sx*(x-10+r*10),lo),(sx*(x+12+r*13),lo+70),(sx*(x+r*14),lo+130),(sx*(x+14+r*15),hi+r*10)]; t=tube(pts,w,w*.45,30); p.shape(t,col,puff=w*.5); p.line([(a+4*sx,b) for a,b in pts],mix(col,'#ffffff',.3),1.2,.5)
def beard(p,col,full=True,mus=True):
    if full:
        for i in range(-6,7): p.tuft(i*8.5,-34+abs(i)*-4.6,90-i*7,50-abs(i)*2.5,16,col,curl=(-1)**i*3,line=1.4)
        for i in range(-4,5): p.tuft(i*8,-24-abs(i)*2,90-i*7,32,14,mix(col,'#ffffff',.12),curl=(-1)**i*2,line=1.2)
    if mus:
        for sx in(-1,1): p.shape(tube([(sx*2,-58),(sx*18,-57),(sx*32,-50),(sx*44,-62)],11,2,22,2),col,puff=5,line=1.3)
def male_torso(name,skin,cloth,sash,gem=RUBY,robe=False,bare=False):
    p=Part(name+'_torso',-170,-330,170,60,3)
    t=smooth([(0,-300),(34,-294),(70,-282),(114,-266),(124,-232),(106,-186),(88,-110),(82,-40),(84,20),(0,30),(-84,20),(-82,-40),(-88,-110),(-106,-186),(-124,-232),(-114,-266),(-70,-282),(-34,-294)])
    p.shape(t,skin,puff=46); 
    if robe:
        p.clip(t); p.pleats([(-128,-262),(-104,-170),(-90,-60),(-90,36)],[(128,-262),(104,-170),(90,-60),(90,36)],11,cloth); p.unclip(); p.stroke(t,'#2a1022',2.6)
    else:
        d=hx(skin)*.5
        for sx in(-1,1): p.line([(sx*8,-186),(sx*42,-176),(sx*82,-198)],d,2.2,.7); [p.line([(sx*5,-134+k*32),(sx*26,-129+k*32),(sx*36,-138+k*32)],d,1.8,.55) for k in range(3)]
        p.hatch(t,d,50,.8,.25)
    p.pleats([(-116,-262),(-70,-170),(10,-60),(56,10)],[(-66,-284),(-14,-190),(62,-90),(88,-40)],4,[sash,mix(sash,'#ffffff',.16)],puff=8)
    p.shape(smooth([(-70,-286),(0,-262),(70,-286),(84,-252),(48,-214),(0,-196),(-48,-214),(-84,-252)]),GOLD,puff=12,col2=GOLD2)
    for x,y,r in((0,-222,11),(-34,-236,6.5),(34,-236,6.5),(-60,-256,5.5),(60,-256,5.5)): p.gem(x,y,r,gem if x==0 else (EMER if abs(x)<40 else SAPH))
    p.beads([(-74,-250),(-44,-206),(0,-186),(44,-206),(74,-250)],4.6,PEARL)
    p.save()
def dhoti(name,cols,belt=GOLD,gem=RUBY,sash='#7A2FD0'):
    p=Part(name+'_skirt',-130,-50,130,220,3)
    p.pleats([(-40,0),(-38,90),(-30,165)],[(40,0),(38,90),(30,165)],7,cols,trim=GOLD,wave=8)
    p.pleats([(-16,0),(-16,90),(-12,190)],[(16,0),(16,90),(12,190)],4,[sash,mix(sash,'#ffffff',.18)],trim=GOLD,wave=6)
    p.shape(tube([(-86,-14),(0,2),(86,-14)],36,36,20),belt,puff=14,col2=GOLD2); p.beads([(-86,4),(0,21),(86,4)],4,PEARL)
    for x in(-62,-34,34,62): p.gem(x,-3-abs(x)*.12,5.4,(EMER,SAPH)[abs(x)>40])
    p.shape(ell(0,0,25,20),belt,puff=9); p.gem(0,0,10,gem); p.save()
def halo(name,c1,c2,R=150):
    p=Part(name,-R-60,-R-60,R+60,R+60,2)
    for i in range(24):
        a=i*math.pi/12; P=lambda r,o:(math.cos(a)*r-math.sin(a)*o,math.sin(a)*r+math.cos(a)*o); p.shape(poly([P(R-8,-13),P(R+20,-10),P(R+(48 if i%2 else 30),0),P(R+20,10),P(R-8,13)]),c1,puff=8,col2=c2)
    p.shape(skia.Op(ell(0,0,R),ell(0,0,R-18),skia.PathOp.kDifference_PathOp),GOLD,puff=8)
    p.beads([(math.cos(i*math.pi/8)*(R-24),math.sin(i*math.pi/8)*(R-24)) for i in range(17)],4,PEARL,2.6); p.save()
def face_set(k,skin,brow,iris,lip,lid,moods=('open','wide','closed'),brm=('fear',),mo=('closed','shout'),fang=False,white='#FFF9EC'):
    for m in moods: eyes(f'{k}_eyes_{m}',m,lid=lid,iris=iris,sc=4,white=white)
    for m in brm: brows(f'{k}_brows_{m}',brow,m,sc=4)
    mouth_scared(f'{k}_mouth_scared',lip,fang=fang)
    for m in mo: mouth(f'{k}_mouth_{m}',m,lip,fang=fang,sc=4)
def deva(k,skin,cloth,sash,hair,cst,brd,gem):
    p=Part(k+'_head',-140,-420,140,60,3.2); curls(p,hair); head(p,skin,jaw=1.02)
    if brd: beard(p,hair,brd=='full')
    p.shape(sym([(0,-150),(4,-142),(0,-128)]),RUBY,puff=3,line=1); crown(p,base=gem,style=cst); p.save()
    face_set(k,skin,hair,'#7A3B12','#A8444E',hx(skin)*.75)
    male_torso(k,skin,cloth,sash,gem,robe=True); arm(k,skin,gold_bands(gem),hands=('open','fist')); leg(k,skin,None,cloth); dhoti(k,cloth,gem=gem,sash=sash)
def asura(k,skin,cloth,sash,hair,horn,iris):
    p=Part(k+'_hairL',-300,-330,300,200,2)
    for i in range(30):
        a=-200+i*220/29; p.tuft(math.cos(math.radians(a))*40,-120+math.sin(math.radians(a))*50,a,170+30*(i%3),42,hair,mix(hair,'#C0392B',.45),curl=(-1)**i*22)
    p.save()
    p=Part(k+'_head',-190,-380,190,70,3.2)
    for sx in(-1,1):
        s=spline([(sx*44,-186),(sx*92,-214),(sx*122,-268),(sx*104,-326)],16)
        for i,(x,y,tx,ty) in enumerate(s): r=25*(1-i/17)+3; p.shape(ell(x,y,r*.55,r,math.degrees(math.atan2(ty,tx))),horn,puff=r*.6,line=1.6)
    head(p,skin,jaw=1.14); 
    for i in range(-7,8): p.tuft(i*9.5,-196+abs(i)*5.2,-90+i*13,58,24,hair,mix(hair,'#C0392B',.45),curl=(-1)**i*8)
    beard(p,hair,True); 
    p.shape(tube([(-74,-172),(0,-198),(74,-172)],22,22),GOLD,puff=8)
    for x in(-46,0,46):
        y=-196+abs(x)*.2; p.shape(ell(x,y,13,13),'#F5EBDD',puff=9); p.shape(ell(x,y+11,8,6),'#F5EBDD',puff=5); [p.flat(ell(x+q*5,y+1,3.4,4),'#24101c') for q in(-1,1)]
    p.line([(-14,-140),(0,-118),(14,-140)],RUBY,5); p.save()
    face_set(k,skin,'#1A0A14',iris,'#5A1F3A',hx(skin)*.6,moods=('angry','wide'),brm=('angry','fear'),mo=('closed','shout'),fang=True,white='#FFE9A8')
    male_torso(k,skin,cloth,sash,EMER); arm(k,skin,gold_bands(EMER),w=1.12); leg(k,skin,None,cloth); dhoti(k,cloth,gem=EMER,sash=sash)
def parvati():
    k='parv'; SKN='#F2B98C'; H='#2A1424'; S=['#E0305E','#F0587E']; G2='#12A06A'
    p=Part(k+'_hairL',-200,-260,200,330,2.2)
    for sx in(-1,1):
        for i in range(8): x=sx*(8+i*11); pts=[(x,-190),(sx*(60+i*8),-90),(sx*(58+i*11),40),(sx*(40+i*14),210+20*(i%2))]; p.shape(tube(pts,32,3,40),H,puff=13); p.line([(a+3,b) for a,b in pts],'#7a4a6a',1.2,.5)
    p.save()
    p=Part(k+'_head',-140,-400,140,60,4)
    f=head(p,SKN,jaw=.9,neckw=25)
    for sx in(-1,1): p.shape(smooth([(0,-222),(sx*46,-206),(sx*70,-160),(sx*70,-104),(sx*58,-138),(sx*34,-176),(0,-196)]),H,puff=11)
    for k2 in range(1,7): [p.line([(0,-208+0),(sx*k2*6,-200+k2*2),(sx*(20+k2*7),-184+k2*9)],'#7a4a6a',1,.45) for sx in(-1,1)]
    p.shape(tube([(0,-222),(0,-194)],7,4),RUBY,puff=3,line=1); p.beads([(-52,-176),(-26,-192),(0,-190),(26,-192),(52,-176)],3.6,PEARL); p.gem(0,-176,7.5,RUBY,ry=9); p.shape(ell(0,-160,4),PEARL,puff=3,line=1)
    crown(p,h=.9); p.shape(ell(0,-148,6.5),RUBY,puff=5,line=1.2)
    p.shape(skia.Op(ell(-17,-60,12),ell(-17,-60,9.4),skia.PathOp.kDifference_PathOp),GOLD,puff=2,line=1); p.shape(ell(-22,-50,3),RUBY,puff=3,line=1); p.save()
    face_set(k,SKN,H,'#5A2A10','#D22A50','#C97A9A',('open','closed','wide'),('soft','fear'),('closed','open'))
    p=Part(k+'_torso',-140,-330,140,60,3.2)
    t=smooth([(0,-300),(28,-292),(60,-280),(92,-264),(100,-234),(84,-190),(66,-130),(56,-90),(70,-30),(84,24),(0,32),(-84,24),(-70,-30),(-56,-90),(-66,-130),(-84,-190),(-100,-234),(-92,-264),(-60,-280),(-28,-292)]); p.shape(t,SKN,puff=36)
    p.clip(t); b=smooth([(-104,-268),(-46,-262),(0,-236),(46,-262),(104,-268),(100,-190),(74,-138),(0,-128),(-74,-138),(-100,-190)]); p.shape(b,G2,puff=26); 
    for i in range(26): p.shape(ell(-84+rng.uniform(0,168),rng.uniform(-226,-146),3),GOLD,puff=2,line=.8)
    p.shape(tube([(-74,-136),(0,-126),(74,-136)],11,11),GOLD,puff=5); p.unclip(); p.stroke(t,'#4a1a2a',2.4); p.line([(0,-66),(0,-58)],'#8a4a3a',3)
    p.pleats([(58,-274),(20,-190),(-40,-90),(-90,-10)],[(102,-256),(80,-180),(20,-60),(-70,30)],6,S,puff=8); p.line([(102,-256),(80,-180),(20,-60),(-70,30)],GOLD,6)
    p.beads([(-48,-284),(-30,-236),(0,-216),(30,-236),(48,-284)],5,GOLD); p.gem(0,-206,8,RUBY); p.beads([(-56,-280),(-40,-200),(0,-160),(40,-200),(56,-280)],4.2,PEARL); p.save()
    p=Part(k+'_skirt',-230,-50,230,390,2.6)
    p.pleats([(-74,-14),(-112,120),(-142,250),(-164,350)],[(74,-14),(112,120),(142,250),(164,350)],15,S,trim=GOLD,wave=6)
    for i in range(70): y=rng.uniform(30,330); w=70+y*.26; p.shape(ell(rng.uniform(-w,w),y,3.6),GOLD,puff=3,line=.9)
    p.pleats([(-18,0),(-26,150),(-34,340)],[(18,0),(26,150),(34,340)],5,[G2,'#2BC48A'],trim=GOLD)
    p.shape(tube([(-78,-14),(0,4),(78,-14)],28,28,20),GOLD,puff=11); [p.gem(x,-3-abs(x)*.13,6,RUBY if x==0 else EMER) for x in(-54,-27,0,27,54)]; p.beads([(-78,2),(0,22),(78,2)],3.8,PEARL); p.save()
    arm(k,SKN,gold_bands(EMER),w=.8); 
def vish():
    """Halahal: poison personified, a smoke demon head"""
    p=Part('vish_back',-460,-460,460,380,1.8)
    for ring in range(3):
        n=30-ring*5
        for i in range(n):
            a=-210+i*240/(n-1)+ring*4; R=210-ring*34; L=(210-ring*40)*(1 if i%2 else .72); p.tuft(math.cos(math.radians(a))*R*.75,math.sin(math.radians(a))*R*.72-20,a,L,86-ring*10,('#0B5A3A','#13935A','#2BCB74')[ring],('#25C06A','#6BF58E','#D6FF8A')[ring],curl=(-1)**i*40,puff=26)
    p.save()
    p=Part('vish_face',-260,-300,260,300,2.6)
    f=sym([(0,250),(60,226),(120,150),(170,60),(196,-50),(176,-160),(110,-224),(0,-246)]); p.shape(f,'#1C8F58',puff=90,col2='#0A4636'); p.clip(f)
    for sx in(-1,1): p.flat(ell(sx*84,-46,74,50,sx*14),'#041a16',.75,14); p.flat(ell(sx*120,70,36,70,sx*16),'#041a16',.5,16)
    p.hatch(f,'#8affb0',120,1.6,.35,80,46); p.unclip()
    for sx in(-1,1):
        e=smooth([(sx*28,-22),(sx*70,-66),(sx*148,-92),(sx*126,-34),(sx*80,-8)]); p.flat(e,'#C8FF5A',.8,16); p.shape(e,'#F4FFB0',puff=20,col2='#A6F03A'); p.shape(ell(sx*88,-46,10,20,sx*10),'#123a10',puff=6,line=0)
        p.shape(tube([(sx*14,-36),(sx*66,-92),(sx*130,-124),(sx*190,-150)],34,8),'#07382C',puff=14); p.shape(tube([(sx*30,250),(sx*120,196),(sx*176,96)],8,26),'#0B5A3A',puff=10)
        p.flat(ell(sx*20,34,10,17,sx*20),'#03120f')
        for s0 in range(2):
            h=spline([(sx*(96+s0*50),-190+s0*50),(sx*(170+s0*50),-240+s0*50),(sx*(176+s0*60),-296+s0*40)],12)
            for i,(x,y,tx,ty) in enumerate(h): r=27*(1-i/13)+3; p.shape(ell(x,y,r*.6,r,math.degrees(math.atan2(ty,tx))),'#D8F0B0',puff=r*.6,line=1.8)
    m=smooth([(-112,84),(-50,66),(0,74),(50,66),(112,84),(84,176),(0,214),(-84,176)]); p.shape(m,'#052018',puff=12,line=6,ink='#0B5A3A'); p.flat(ell(0,170,54,36),'#4CFF8A',.6,18)
    for i in range(-4,5): l=62 if abs(i) in(2,) else 32; p.shape(poly([(i*23-11,74+abs(i)*2),(i*23+11,74+abs(i)*2),(i*22,74+l)]),'#F4FFE0',puff=8,line=2)
    for i in range(-3,4): p.shape(poly([(i*23-10,198-abs(i)*9),(i*23+10,198-abs(i)*9),(i*22,162-abs(i)*8)]),'#F4FFE0',puff=8,line=2)
    p.save()
def vasuki():
    p=Part('vasuki',-230,-260,230,200,2.6); G='#E9A62E'
    for i in(-3,3,-2,2,-1,1,0):
        x=i*46; y=-60+abs(i)*30; s=1-abs(i)*.1; hd=smooth([(x,y-96*s),(x+34*s,y-74*s),(x+44*s,y-16*s),(x+24*s,y+50*s),(x,y+76*s),(x-24*s,y+50*s),(x-44*s,y-16*s),(x-34*s,y-74*s)]); p.shape(hd,G,puff=24,col2='#C8501E'); p.shape(smooth([(x,y-28*s),(x+22*s,y-6*s),(x+14*s,y+60*s),(x,y+74*s),(x-14*s,y+60*s),(x-22*s,y-6*s)]),'#FFF0BE',puff=10,line=1.6)
        for k in range(5): p.line([(x-15*s,y+k*13*s),(x,y+4+k*13*s),(x+15*s,y+k*13*s)],'#b98a30',1.4)
        for q in(-1,1): p.shape(ell(x+q*16*s,y-52*s,9*s),'#fff6c8',puff=5,line=1.8); p.shape(ell(x+q*16*s,y-51*s,4*s,7*s),'#c01020',puff=3,line=.8)
        p.gem(x,y-78*s,7*s,(RUBY,EMER,SAPH)[abs(i)%3])
    p.shape(tube([(0,20),(0,190)],90,80),G,puff=34,col2='#C8501E')
    for k in range(8): p.line([(-38,40+k*20),(0,52+k*20),(38,40+k*20)],'#7a3410',2.2,.7)
    p.save()
if __name__=='__main__':
    import sys
    J=dict(parv=parvati,misc=lambda:(vish(),vasuki(),halo('halo_deva','#FFD76A','#F59B3A'),halo('halo_parv','#FF9CC0','#E0305E',165)),
     indra=lambda:deva('indra','#EFB48A',['#F0A23A','#E88428'],'#D9307A','#33160F','dome','mus',RUBY),
     agni=lambda:deva('agni','#EE6A4A',['#C8283C','#E04A3A'],'#F2A63A','#7A1F14','flame','full',EMER),
     varun=lambda:deva('varun','#4FC0C4',['#2B7FD0','#35A0E0'],'#7A4AD0','#123A52','spikes','full',SAPH),
     asur=lambda:asura('asur','#A04A6E',['#4A2A7A','#6A3AA0'],'#1F9A6A','#22101E','#E8C890','#D01818'),
     asurb=lambda:asura('asurb','#5E8A4A',['#7A2A22','#A03C2A'],'#D08A2A','#1C140E','#D8D0C0','#D05A00'))
    n=sys.argv[1]; J[n](); flush(n)
