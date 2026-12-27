"""Sixth cast (Kali and the crying child reel): Maa Kali (black skin, eight arms, weapons parashu bhala dhanush dhal khadga, seated with a lap), the demon Daruka, the crying infant of the cremation ground, swaddled infant, khadga."""
from body import *
import devi, puff, sys
import cast
from cast import crown,GOLD2
from cast2 import devi_body,baby
from shiva import dread
KS='#34333F'; KH='#17101C'
def moods(k,s,brow,iris,lip,y=-109,yb=-137,x=30,w=23,fierce=None,mouths=('closed','open','shout','scared','smile','sad','cry'),my=-43,brw=4.0):
    for m in('open','closed','wide','half'): devi.eyes(f'{k}_eyes_{m}',m,y=y,x=x,w=w,iris=iris,lid=hx(s)*.8,sc=4)
    if fierce:
        for m in('angry','rage'): devi.eyes(f'{k}_eyes_{m}','angry' if m=='angry' else 'wide',y=y,x=x,w=w+1,iris=fierce,lid=hx(s)*.6,sc=4,white='#FFE3D6')
    for m,q in dict(soft=[(12,0),(26,-8),(41,-9),(57,1)],angry=[(8,12),(25,2),(42,-9),(60,-10)],fear=[(10,-11),(26,-11),(42,-5),(56,6)],sad=[(9,-9),(25,-6),(41,1),(56,10)]).items():
        b=Part(f'{k}_brows_{m}',-85,-190,85,-80,4)
        for sx in(-1,1): b.flat(tube([(sx*a*x/30,yb+c) for a,c in q],brw,1.4,28,brw),brow,.97,.3)
        if m=='angry': [b.line([(q*4,yb-10),(q*6,yb+4)],hx(s)*.55,1.6,.7) for q in(-1,1)]
        b.save()
    for m in mouths: devi.mouth(f'{k}_mouth_{m}',m,lip,y=my,sc=4)
def eye3(k,y,sc=1.0):
    p=Part(k+'_eye3',-34,y-36,34,y+36,6); e=smooth([(0,y-24*sc),(12*sc,y),(0,y+24*sc),(-12*sc,y)],k=.8); p.flat(ell(0,y,20*sc,29*sc),'#FF7A1A',.5,7); p.shape(e,'#FFF3CF',puff=5,line=2,ink='#7a2a10'); p.shape(ell(0,y,6*sc,9*sc),'#F2501A',puff=5,line=1); p.flat(ell(0,y,2.3*sc,4.6*sc),'#FFFBE0'); p.save()
    p=Part(k+'_eye3c',-30,y-30,30,y+30,6); p.shape(sym([(0,y-21*sc),(4.8*sc,y),(0,y+19*sc)],1.0),RUBY,puff=4,line=1.5); p.save()
def hibiscus(p,x,y,r,a=0):
    for i in range(5): t=math.radians(a+i*72); p.shape(ell(x+math.cos(t)*r*.55,y+math.sin(t)*r*.55,r*.62,r*.46,a+i*72),'#E8203A',puff=r*.35,line=1.2,col2='#B00E2C')
    p.shape(ell(x,y,r*.26),'#7A0A1E',puff=3,line=.8); p.shape(ell(x+r*.12,y-r*.1,r*.13),'#FFD24A',puff=2,line=.6)
def kali():
    k='kali'; s=devi.use(KS); devi.WARM='#0E0A18'
    # wild open hair, long matted strands, two layers
    p=Part(k+'_hairL',-430,-330,430,520,2)
    r=np.random.default_rng(11)
    def lock(x0,y0,a,L,w,c1,c2):
        ca,sa=math.cos(a),math.sin(a); nx,ny=-sa,ca; q=r.uniform(.6,1)*(-1)**r.integers(0,2)
        dread(p,[(x0,y0)]+[(x0+ca*L*u+nx*q*o,y0+sa*L*u+ny*q*o+L*.10*u*u) for u,o in((.28,-16),(.52,14),(.76,-15),(1,20))],w,6,c1,c2)
    for j in range(2):          # outer locks first, thick inner ones on top, all falling down and outward
        if j: p.shape(smooth([(0,-228),(58,-218),(96,-172),(104,-96),(92,-10),(56,30),(0,40),(-56,30),(-92,-10),(-104,-96),(-96,-172),(-58,-218)]),KH,puff=44,line=0,spec=.2)
        for i in range(17 if j==0 else 13):
            t=i/(16 if j==0 else 12); a=math.radians(172-t*164); a=math.pi/2+(a-math.pi/2)*(1 if j==0 else .72); fl=abs(t-.5)*2
            lock(math.cos(a)*(62 if j==0 else 50),(-150 if j==0 else -176)+20*math.sin(a)-(30 if j==0 else 14)*fl,a,(430-150*fl if j==0 else 400-120*fl)+r.uniform(-34,34),30 if j else 27,KH if j else '#0E0812','#7A3226' if j else '#4A1C20')
    p.save()
    def top(p):
        # third eye mark place is left free; matted top knot, moon, small gold crown, hibiscus
        for r in range(4):
            y=-222-r*25; w=46-r*8
            for sx in((1,-1) if r%2 else (-1,1)): dread(p,[(sx*w,y+10),(sx*w*.5,y-10),(0,y-14),(-sx*w*.6,y-4),(-sx*w,y+8)],25-r*2,20-r*2,KH,KH)
        m=skia.Op(ell(30,-288,26),ell(40,-300,24),skia.PathOp.kDifference_PathOp); p.flat(ell(30,-286,30),'#cfe6ff',.5,12); p.shape(m,'#FFF7D6',puff=7,line=1.8,ink='#6b5a8a')
        p.shape(tube([(-60,-196),(-32,-216),(0,-222),(32,-216),(60,-196)],20,20),GOLD,puff=8,col2=GOLD2)
        for i in range(-3,4):
            x=i*17; y=-222+abs(i)*7; h=34-abs(i)*5; p.shape(poly([(x-9,y+4),(x,y-h),(x+9,y+4)]),GOLD,puff=6,line=1.5,col2=GOLD2); p.gem(x,y-1,4.2,RUBY if i%2==0 else EMER)
        for sx in(-1,1): hibiscus(p,sx*66,-184,19,sx*20)
    devi.head(k,s,KH,top); eye3(k,-160,.95)
    moods(k,s,'#07050B','#8A4A1C','#D8405C',fierce='#E01A12')
    devi_body(k,s,['#C01234','#E0284A'],'#F0A22E',RUBY,panel=['#F0A22E','#FFC04E'])
    # garland of red hibiscus and rudraksha lies over the chest
    p=Part(k+'_mala',-110,-310,110,70,3); pts=[(-62,-284),(-60,-210),(-44,-110),(0,-40),(44,-110),(60,-210),(62,-284)]; S=spline(pts,17)
    p.beads([(-48,-288),(-38,-226),(0,-190),(38,-226),(48,-288)],6,'#7A3A1C',1.8)
    for i,(x,y,_,_) in enumerate(S): hibiscus(p,x,y,15,i*31)
    p.save()
    seat(k,s,['#C01234','#7E0A24'],['#F0A22E','#FFC04E'],'#7E0A24')
    weapons()
    # khadga: grip at the origin, blade up
    p=Part('khadga',-90,-420,90,90,2.6); p.shape(smooth([(-15,-56),(-20,-150),(-30,-250),(-10,-350),(46,-400),(34,-300),(30,-200),(17,-56)],k=.9),'#DCE6F4',puff=13,col2='#8FA2C4'); p.line([(0,-70),(-4,-180),(-4,-280),(18,-360)],'#ffffff',4,.8); p.line([(10,-70),(16,-200),(24,-320)],'#5A6A90',2,.6)
    p.shape(tube([(-38,-52),(0,-44),(38,-52)],17,17,20,6),GOLD,puff=8,col2=GOLD2); p.gem(0,-46,8,RUBY); p.shape(tube([(0,-40),(0,46)],16,16),'#8A1A2E',puff=7); [p.line([(-8,y),(8,y+5)],GOLD,3) for y in range(-30,44,13)]; p.shape(ell(0,56,14),GOLD,puff=9); p.save()
def weapons():      # all with the grip at the origin, pointing up
    def shaft(p,y0,y1,w=13,c='#8A4A22'):
        p.shape(tube([(0,y0),(0,y1)],w,w),c,puff=6); [p.shape(tube([(-w*.62,y),(w*.62,y)],8,8,3),GOLD,puff=4,line=1.3) for y in range(int(y0)+24,int(y1),52)]
    p=Part('parashu',-110,-260,150,200,2.6); shaft(p,-220,180)
    p.shape(smooth([(8,-196),(50,-214),(92,-250),(122,-190),(126,-140),(112,-84),(88,-46),(52,-88),(8,-104)],k=.9),'#DCE6F4',puff=14,col2='#8295BC'); p.line([(98,-238),(118,-180),(118,-120),(92,-58)],'#ffffff',4,.85); p.shape(poly([(-8,-186),(-56,-150),(-8,-118)]),'#DCE6F4',puff=8,col2='#8295BC'); p.shape(tube([(0,-206),(0,-94)],25,25),GOLD,puff=8,col2=GOLD2); p.gem(0,-150,10,RUBY); p.shape(ell(0,-226,11,15),GOLD,puff=8); p.save()
    p=Part('bhala',-60,-330,60,330,2.4); shaft(p,-200,310,12); p.shape(poly([(a,b) for a,b,_,_ in spline([(0,-322),(30,-262),(26,-220),(0,-186)],16)]+[(-a,b) for a,b,_,_ in spline([(0,-322),(30,-262),(26,-220),(0,-186)],16)][::-1]),'#E4ECF8',puff=12,col2='#8295BC'); p.line([(0,-310),(0,-196)],'#6A7AA0',2.4,.8); p.shape(tube([(-18,-186),(18,-186)],15,15),GOLD,puff=6); [p.shape(tube([(sx*4,-176),(sx*16,-150),(sx*10,-124)],10,4),'#D8243A',puff=4,line=1.2) for sx in(-1,0,1)]; p.save()
    p=Part('dhanush',-110,-250,60,250,2.4); p.line([(-84,-226),(-84,226)],'#FFF3D0',3); B=[(-84,-228),(-58,-196),(-18,-120),(0,-44),(-6,0),(0,44),(-18,120),(-58,196),(-84,228)]
    p.shape(tube(B,9,9,60,12),'#B3432B',puff=8,col2='#7A1F1F'); [p.shape(tube([(x-10,y-4),(x+10,y+4)],9,9,3),GOLD,puff=4,line=1.3) for x,y in((-38,-160),(-10,-90),(-10,90),(-38,160))]; p.shape(tube([(-3,-30),(-6,0),(-3,30)],22,22),GOLD,puff=8,col2=GOLD2); [p.shape(ell(-86,q*230,9),GOLD,puff=6) for q in(-1,1)]; p.save()
    p=Part('dhal',-120,-120,120,120,2.8); p.shape(ell(0,0,108),GOLD,puff=16,col2=GOLD2); p.shape(ell(0,0,90),'#A8142C',puff=60,col2='#5E0A1C')
    p.stroke(ell(0,0,62),GOLD,5); [p.gem(math.cos(i*math.pi/4)*76,math.sin(i*math.pi/4)*76,6,EMER if i%2 else SAPH) for i in range(8)]
    for i in range(8): a=i*math.pi/4; p.shape(ell(math.cos(a)*36,math.sin(a)*36,19,9,math.degrees(a)),GOLD,puff=6,line=1.4)
    p.gem(0,0,17,RUBY); p.save()
def seat(k,s,C,pan,dk):
    p=Part(k+'_seat',-330,-60,330,230,2.6); devi.feet(p,s,y=170,x=62,k=.95)
    p.shape(smooth([(-84,-20),(0,-28),(84,-20),(150,60),(120,150),(0,170),(-120,150),(-150,60)]),C[0],puff=30,col2=C[1])
    p.shape(smooth([(0,-26),(70,-18),(150,14),(232,62),(284,116),(286,152),(240,174),(140,180),(0,186),(-140,180),(-240,174),(-286,152),(-284,116),(-232,62),(-150,14),(-70,-18)]),C[0],puff=46,col2=C[1])
    for sx in(-1,1):
        for q in range(7): p.line([(sx*(40+q*9),-4+q*3),(sx*(96+q*23),44+q*8),(sx*(120+q*22),120+q*4),(sx*(96+q*14),168)],dk,1.9,.6)
        p.stroke(smooth([(sx*270,164),(sx*180,178),(sx*60,184)],closed=False),GOLD,7)
    p.pleats([(-16,-6),(-34,70),(-58,176)],[(16,-6),(34,70),(58,176)],7,pan,trim=GOLD,wave=4)
    p.shape(tube([(-78,-14),(0,4),(78,-14)],26,26,18),GOLD,puff=10); [p.gem(x,-3-abs(x)*.13,5.6,RUBY if x==0 else EMER) for x in(-54,-27,0,27,54)]; p.save()
def daruka(): cast.asura('daruk','#7C6A5A',['#3A1420','#5E1C2C'],'#C8641E','#120C12','#EDE0C8','#E03A00')
def bal():
    k='bal'; s='#A8C8F0'; H='#33203F'; off=puff
    baby(k,s,H,['#F4EFE4','#CDBFA8'],'plain')
    # plain child of the cremation ground: soft tuft of hair, no crown, a little ash
    for m,q in(('fear',[(12,-13),(28,-11),(44,-4),(58,7)]),('sad',[(12,-9),(28,-7),(44,-1),(58,8)])):
        b=Part(f'{k}_brows_{m}',-100,-165,100,-60,4); [b.flat(tube([(sx*a*1.3,-117+c) for a,c in q],3.6,1.4,28,4.2),H,.95,.3) for sx in(-1,1)]; b.save()
    # crying eyes: squeezed shut, lids slanting
    p=Part(k+'_eyes_cry',-100,-140,100,-50,4)
    for sx in(-1,1):
        p.flat(ell(sx*41,-84,30,17),'#FF8F96',.35,7); p.flat(tube([(sx*20,-90),(sx*34,-80),(sx*50,-80),(sx*66,-88)],2,2,24,4.4),'#2A1018')
        for u in(0,1): p.line([(sx*(62+u*3),-92-u*4),(sx*(72+u*2),-99-u*5)],'#2A1018',1.6,.8)
    p.save()
    p=Part(k+'_mouth_cry',-60,-75,60,40,4); o=smooth([(-27,-22),(-22,-40),(-8,-47),(8,-47),(22,-40),(27,-22),(17,-4),(0,0),(-17,-4)]); p.shape(o,'#E0607A',puff=5,line=1.2); i=smooth([(-21,-22),(-17,-36),(-6,-41),(6,-41),(17,-36),(21,-22),(13,-9),(0,-6),(-13,-9)]); p.flat(i,'#5A0F22'); p.clip(i); p.flat(ell(0,-8,15,9),'#F0707F'); p.flat(ell(0,-42,13,5),'#F7A6B0'); p.unclip(); p.save()
    devi.mouth(f'{k}_mouth_smile','smile','#E0607A',y=-32,sc=4)
    eye3(k,-138,.8)
    # swaddled infant lying in the arms: origin = neck, body runs to the right
    p=Part('bal_wrap',-90,-110,300,130,3); b=smooth([(-30,-50),(24,-78),(110,-80),(190,-58),(236,-14),(226,34),(170,64),(90,76),(10,72),(-36,46),(-46,0)])
    p.shape(b,'#FFF1D2',puff=52,col2='#E8B870'); p.clip(b)
    for A,B,C in(((-40,-30),(60,-6),(236,-34)),((-30,6),(80,26),(220,6)),((0,50),(90,54),(190,40)),((120,-80),(150,-30),(214,-8))): p.line([A,B,C],'#B07A34',2.2,.5); p.line([(A[0],A[1]+5),(B[0],B[1]+5),(C[0],C[1]+5)],'#ffffff',3,.45)
    p.flat(smooth([(-46,-60),(40,-84),(250,40),(250,90),(150,10)]),'#F08A2C',.0); p.unclip()
    f=smooth([(-34,-46),(30,-30),(110,10),(196,50),(150,70),(60,56),(-20,40),(-44,4)]); p.shape(f,'#F8A23C',puff=20,col2='#D9701E',line=1.6); p.stroke(smooth([(-32,-44),(30,-28),(110,12),(192,50)],closed=False),GOLD,6)
    [p.gem(x,y,3.6,RUBY) for x,y in((-2,-37),(48,-20),(98,6),(148,30))]
    p.shape(smooth([(20,-38),(34,-62),(54,-70),(66,-56),(56,-36),(40,-24)]),s,puff=11,line=1.6); [p.shape(ell(48+i*7,-72+i*5,4.6,6.5,30),s,puff=4,line=1.1) for i in range(3)]
    p.save()
J=dict(kali=kali,daruk=daruka,bal=bal)
if __name__=='__main__': J[sys.argv[1]](); flush('c6_'+sys.argv[1])
