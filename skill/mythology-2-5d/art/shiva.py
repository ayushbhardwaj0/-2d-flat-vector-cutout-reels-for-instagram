from body import *
import devi
SK='#8FB4F0'; HAIR='#33203F'; HAIR2='#7A4526'; ASH='#F6F4FF'; RUD='#7A3A1C'; RED='#C81E4A'
devi.use(SK)
def dread(p,pts,w0,w1,c1=HAIR,c2=HAIR2):
    n=200; s=spline(pts,n); L=skia.PathMeasure(smooth(pts,False,1.0),False).getLength(); d=0; i=0
    while d<L:
        t=d/L; x,y,tx,ty=s[int(t*n)]; w=w0*(1-t)+w1*t; a=math.degrees(math.atan2(ty,tx)); i+=1; d+=w*.55
        p.shape(ell(x,y,w*.66,w*.5,a+(34 if i%2 else 22)),mix(c1,c2,max(0,t-.45)*1.7),puff=w*.5,line=1.3,spec=.25,grain=0)
def hairback():
    for side,sx in(('L',-1),('R',1)):
        p=Part(f'shiva_hair{side}',-420,-260,420,420,2)
        for i in range(17):
            t=i/16; a=math.radians(-8+t*82); L=330-60*abs(t-.4)-30*(i%3); r=random_wob=(-1)**i*12
            x0,y0=sx*(18+30*(1-t)),-150+t*70
            pts=[(x0,y0),(x0+sx*math.cos(a)*L*.35,y0+math.sin(a)*L*.35+30),(x0+sx*math.cos(a)*L*.72+r,y0+math.sin(a)*L*.72+34+r),(x0+sx*math.cos(a)*L,y0+math.sin(a)*L+10-r)]
            dread(p,pts,25,8)
        p.save()
def headp():
    p=Part('shiva_head',-130,-400,130,50,4)
    for sx in(-1,1):
        for k in range(4): dread(p,[(sx*(48+k*6),-188+k*8),(sx*(72+k*5),-130+k*10),(sx*(70+k*8),-60+k*12),(sx*(66+k*13),10+k*4)],17,10,HAIR,HAIR)
    f=devi.soft_head(p,SK,HAIR,'#5A78C0',ear=False,hair=False)
    # hairline
    h=sym([(0,-190),(30,-186),(54,-160),(68,-120),(78,-130),(80,-176),(58,-214),(0,-232)],1.0)
    p.shape(h,HAIR,puff=16); 
    for k in range(-9,10): p.line([(k*7,-226+abs(k)*1.8),(k*7.4,-206+abs(k)*2.6),(k*7.6,-191+k*k*.55)],'#8a5a7a',1.1,.6)
    # jata bun
    for r in range(5):
        y=-222-r*27; w=54-r*8
        for sx in(1,-1) if r%2 else (-1,1): dread(p,[(sx*w,y+10),(sx*w*.5,y-10),(0,y-14),(-sx*w*.6,y-4),(-sx*w,y+8)],27-r*2,22-r*2)
    dread(p,[(-14,-352),(-4,-376),(16,-372)],20,8)
    p.beads([(-60,-212),(-30,-222),(0,-226),(30,-222),(60,-212)],7,RUD,1.8)
    p.beads([(-42,-276),(0,-288),(42,-276)],6,RUD,1.8); p.gem(0,-227,9,RUBY)
    # crescent
    m=skia.Op(ell(34,-296,31),ell(45,-310,28),skia.PathOp.kDifference_PathOp); p.flat(ell(34,-292,34),'#cfe6ff',.55,12); p.shape(m,'#FFF7D6',puff=8,line=2,ink='#6b5a8a')
    # tripund
    p.clip(f)
    for i,y in enumerate((-181,-172,-163)): p.line([(-46+i*2,y+5),(0,y-1),(46-i*2,y+5)],ASH,4.6,.92)
    p.unclip()
    p.save()
    p=Part('shiva_eye3',-30,-205,30,-135,6)
    e=smooth([(0,-193),(10,-171),(0,-149),(-10,-171)],k=.8); p.shape(e,'#FFF3CF',puff=5,line=2,ink='#7a2a10'); p.shape(ell(0,-171,5.2,8),'#F2701A',puff=5,line=1); p.flat(ell(0,-171,2,4.2),'#FFFBE0'); p.save()
    p=Part('shiva_eye3c',-30,-205,30,-135,6); p.shape(sym([(0,-193),(4.5,-171),(0,-151)],1.0),RUBY,puff=4,line=1.6); p.save()
    devi.soft_faces('shiva',SK,'#20122B','#7A3E16','#C4587E',eye=('open','closed'),bro=('calm',),mo=('closed','open'))   # peaceful form
    eyes('shiva_eyes_angry','angry',lid='#6E90D8',iris='#B5651D'); brows('shiva_brows_angry','#20122B','angry'); mouth('shiva_mouth_shout','shout','#9A5C9E')   # fierce form
def torso():
    p=Part('shiva_torso',-160,-340,160,40,3.4)
    t=smooth([(0,-300),(34,-296),(66,-280),(112,-268),(120,-236),(104,-190),(84,-120),(74,-50),(76,14),(0,24),(-76,14),(-74,-50),(-84,-120),(-104,-190),(-120,-236),(-112,-268),(-66,-280),(-34,-296)],k=1.0)
    p.shape(t,SK,puff=46,line=2.8); p.clip(t); d=hx(SK)*np.array([.5,.45,.68])
    for sx in(-1,1):
        p.flat(ell(sx*44,-214,38,26),'#ffffff',.16,9); p.line([(sx*8,-186),(sx*40,-178),(sx*76,-194),(sx*88,-216)],d,2.2,.75); p.line([(sx*8,-186),(sx*40,-176),(sx*76,-192)],d,9,.22,4)
        p.line([(sx*12,-276),(sx*46,-270),(sx*84,-258)],d,2,.6)
        for k in range(3): p.line([(sx*5,-134+k*34),(sx*26,-129+k*34),(sx*36,-138+k*34)],d,1.8,.6); p.flat(ell(sx*20,-150+k*34,14,11),'#ffffff',.12,4)
        p.line([(sx*48,-150),(sx*42,-80),(sx*50,-20)],d,2,.5); p.flat(ell(sx*46,-196,4.5),d,.8); p.hatch(t,d,50,.8,.25)
    p.line([(0,-262),(0,-190),(0,-46)],d,2.2,.6); p.flat(ell(0,-40,3.5,5),d,.9)
    for i in range(3): p.line([(-66,-116+i*10),(0,-108+i*10),(66,-116+i*10)],ASH,5,.62)
    p.line([(-86,-262),(-30,-150),(48,-20)],'#FFFDF4',3.4,.95); p.line([(-82,-262),(-26,-150),(52,-20)],'#caa24a',1.4,.8)
    p.unclip()
    p.beads([(-62,-288),(-54,-210),(-22,-150),(0,-132),(22,-150),(54,-210),(62,-288)],7.6,RUD,1.75)
    p.beads([(-48,-292),(-34,-226),(0,-190),(34,-226),(48,-292)],6.4,'#8F4A22',1.75); p.gem(0,-120,9,EMER); p.gem(0,-182,7,RUBY); p.save()
def naag():
    p=Part('shiva_naag',-120,-130,120,60,4); G='#2FA98A'; G2='#0F6E6A'
    def coil(pts,w0,w1):
        t=tube(pts,w0,w1,50); p.shape(t,G,puff=w0*.55,col2=G2); p.clip(t)
        for i,(x,y,tx,ty) in enumerate(spline(pts,46)):
            p.line([(x-ty*w0*.6,y+tx*w0*.6),(x+tx*6,y+ty*6),(x+ty*w0*.6,y-tx*w0*.6)],'#0a4a4c',1.2,.6)
            if i%4==0: p.shape(ell(x,y,4.4,3.4),'#F3C74B',puff=3,line=.9)
        p.unclip()
    coil([(56,-22),(30,10),(-10,18),(-48,6),(-62,-20)],25,25); coil([(62,-6),(34,30),(-6,40),(-52,24),(-74,-10),(-88,-50),(-84,-76)],27,20)
    h=smooth([(-84,-124),(-68,-116),(-54,-88),(-62,-58),(-80,-42),(-98,-56),(-110,-88),(-100,-116)],k=1.0); p.shape(h,G,puff=16); 
    p.shape(smooth([(-83,-94),(-70,-82),(-74,-56),(-82,-46),(-92,-56),(-96,-82)],k=1.0),'#F6E7B0',puff=8,line=1.4)
    for k in range(4): p.line([(-94+k,-80+k*9),(-83,-76+k*9),(-72-k,-80+k*9)],'#a8893f',1.2)
    for sx in(-1,1): p.shape(ell(-83+sx*10,-106,5.4),'#FFD23E',puff=4,line=1.4); p.flat(ell(-83+sx*10,-106,1.6,4),'#1a0a10')
    p.line([(-83,-96),(-83,-90),(-87,-84)],RUBY,2); p.line([(-83,-90),(-79,-84)],RUBY,2); p.save()
def skirt():
    T='#F0962E'; p=Part('shiva_skirt',-140,-50,140,250,3.2)
    A=[(-78,-18),(-88,60),(-84,140),(-74,196)]; B=[(78,-18),(88,60),(84,140),(74,196)]
    pts=[(x,y) for x,y,_,_ in spline(A,20)]; r=[(x,y) for x,y,_,_ in spline(B,20)]; zz=[(-74+i*148/14,196+(28 if i%2 else 4)+12*math.sin(i*2.1)) for i in range(1,14)]
    o=poly(pts+zz+r[::-1]); p.shape(o,'#F6A83A',puff=44,col2='#D9631C',line=2.8); tiger_marks(p,o,-86,-4,86,215,24)
    for x in(-44,-16,18,46): p.line([(x*.8,0),(x,90),(x*1.05,190)],'#7a2f0c',3,.35,1.5)
    # angvastra sash
    p.pleats([(-14,6),(-30,80),(-40,150)],[(12,6),(2,80),(-10,156)],3,[RED,'#E13A62'],trim=GOLD); p.pleats([(-8,6),(4,70),(10,124)],[(18,6),(34,70),(44,120)],3,['#E13A62',RED],trim=GOLD)
    p.shape(tube([(-84,-16),(0,0),(84,-16)],34,34,20),RED,puff=13); 
    for k in(-1,0,1): p.line([(-82,-20+k*8),(0,-4+k*8),(82,-20+k*8)],'#7a0f2c',1.6,.7)
    p.beads([(-84,-1),(0,16),(84,-1)],4.6,GOLD); p.shape(ell(0,0,23,19),GOLD,puff=9); p.gem(0,0,9.5,EMER); p.save()
def neel():
    p=Part('shiva_neel',-60,-20,60,70,4); t=smooth([(-31,-2),(0,6),(31,-2),(34,26),(40,48),(0,58),(-40,48),(-34,26)]); p.shape(t,'#1428A0',puff=20,line=0,col2='#1E46E0',spec=.6); p.clip(t)
    for x in(-16,-4,9,20): p.line([(x,2),(x*1.2+3,24),(x*1.3-2,52)],'#5FA8FF',1.6,.7)
    p.unclip(); p.save()
def misc():
    p=Part('trishul',-90,-250,90,520,2.6)
    p.shape(tube([(0,-60),(0,510)],13,13),'#B9772B',puff=6); 
    for y in range(-40,500,60): p.shape(tube([(-8,y),(8,y)],9,9,3),GOLD,puff=4,line=1.4)
    for sx in(-1,1): p.shape(poly([(a,b) for a,b,_,_ in spline([(0,-62),(sx*36,-84),(sx*50,-130),(sx*38,-186),(sx*58,-226)],30)]+[(a,b) for a,b,_,_ in spline([(sx*58,-226),(sx*76,-170),(sx*70,-96),(sx*36,-52),(0,-44)],30)]),GOLD,puff=9,col2=GOLD2)
    p.shape(sym([(0,-246),(16,-196),(20,-150),(9,-100),(9,-60),(0,-56)],.9),'#F6CC58',puff=9); p.gem(0,-62,12,SAPH)
    # damru
    p.shape(poly([(-26,-14),(26,-14),(6,8),(26,30),(-26,30),(-6,8)]),'#B3432B',puff=8); p.shape(tube([(-28,-14),(28,-14)],9,9,3),GOLD,puff=4); p.shape(tube([(-28,30),(28,30)],9,9,3),GOLD,puff=4); p.beads([(-8,8),(8,8)],3.4,PEARL)
    p.save()
    p=Part('halo_shiva',-330,-330,330,330,2)
    for i in range(32):
        a=i*math.pi/16; big=i%2==0; r0,r1,w=214,322 if big else 282,30 if big else 22; P=lambda r,o:(math.cos(a)*r-math.sin(a)*o,math.sin(a)*r+math.cos(a)*o)
        p.shape(poly([(x,y) for x,y,_,_ in spline([P(r0,-w),P((r0+r1)/2,-w*.75),P(r1,0)],12)]+[(x,y) for x,y,_,_ in spline([P(r1,0),P((r0+r1)/2,w*.75),P(r0,w)],12)]),'#FFB52E' if big else '#4FC3E8',puff=14,col2='#F0641E' if big else '#2B62D0',ang=math.degrees(a))
    def ring(r,w,c,c2=None): p.shape(skia.Op(ell(0,0,r),ell(0,0,r-w),skia.PathOp.kDifference_PathOp),c,puff=w*.5,col2=c2)
    ring(226,30,GOLD,GOLD2); ring(196,34,'#3D2A8C','#7A2FA8'); ring(162,14,GOLD)
    for i in range(24):
        a=i*math.pi/12; p.gem(math.cos(a)*211,math.sin(a)*211,6.5,(RUBY,EMER,SAPH)[i%3])
        a+=math.pi/24; p.shape(ell(math.cos(a)*179,math.sin(a)*179,13,7.5,math.degrees(a)),'#FF9CC0',puff=6)
    p.save()
    # shawl streamers
    for sx,n in((1,'R'),(-1,'L')):
        p=Part('scarf'+n,-20,-80,420,190,2) if sx>0 else Part('scarf'+n,-420,-80,20,190,2)
        C=[(0,0),(90,-34),(190,10),(290,70),(400,30)]; s=spline(C,60)
        for k in range(4):
            q=lambda i,o:(sx*(s[i][0]-s[i][3]*o),s[i][1]+s[i][2]*o); W=lambda i:18+26*math.sin(math.pi*min(1,i/60*.9+.05))
            L=[q(i,-W(i)+k*W(i)/2) for i in range(61)]; R=[q(i,-W(i)+(k+1)*W(i)/2) for i in range(61)]
            p.shape(poly(L+R[::-1]),(RED,'#E54168')[k%2],puff=7)
        p.shape(poly([q(i,W(i)-3) for i in range(61)]+[q(i,W(i)+6) for i in range(61)][::-1]),GOLD,puff=4,line=1.4); p.save()
    # poison cup (kapal)
    p=Part('cup',-70,-60,70,60,4); p.shape(smooth([(-54,-14),(54,-14),(44,24),(18,42),(-18,42),(-44,24)],k=.8),GOLD,puff=22,col2=GOLD2); p.shape(ell(0,-14,54,15),'#8A4A10',puff=5); p.shape(ell(0,-13,46,11),'#3BF07A',puff=8,line=1); p.shape(tube([(-20,46),(20,46)],13,13,4),GOLD,puff=5)
    for x in(-30,0,30): p.gem(x,14+(6 if x==0 else 0),7,RUBY if x==0 else EMER)
    p.save()
if __name__=='__main__':
    hairback();headp();torso();neel();naag();skirt();misc()
    arm('shiva',SK,rudra_bands); leg('shiva',SK,'#F6A83A',['#F6A83A','#D9631C'],tiger=True,anklet='rudra'); flush('shiva')
