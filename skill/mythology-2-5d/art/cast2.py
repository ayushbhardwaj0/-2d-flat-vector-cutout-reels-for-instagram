"""Second cast (Dattatreya reel): devis, rishis, Brahma, Vishnu, Dattatreya, three divine infants, hand-held items, cradle."""
from body import *
import cast, devi, puff, sys
from cast import crown,curls,beard,male_torso,dhoti,face_set,halo
WHITE='#F4F1EA'
def devi_body(k,skin,S,blouse,gem=EMER,cover=False,dots=GOLD,panel=None):
    p=Part(k+'_torso',-140,-330,140,60,3.2)
    t=smooth([(0,-300),(28,-292),(60,-280),(92,-264),(100,-234),(84,-190),(68,-130),(60,-90),(70,-30),(84,24),(0,32),(-84,24),(-70,-30),(-60,-90),(-68,-130),(-84,-190),(-100,-234),(-92,-264),(-60,-280),(-28,-292)]); p.shape(t,skin,puff=36)
    p.clip(t); lo=60 if cover else -128
    b=smooth([(-104,-268),(-46,-264),(0,-244),(46,-264),(104,-268),(110,-190),(100,lo-10),(0,lo),(-100,lo-10),(-110,-190)],k=.7); p.shape(b,blouse,puff=26)
    for i in range(34 if cover else 26): p.shape(ell(-84+rng.uniform(0,168),rng.uniform(-226,20 if cover else -146),3),dots,puff=2,line=.8)
    if not cover: p.shape(tube([(-74,-136),(0,-126),(74,-136)],11,11),GOLD,puff=5)
    p.unclip(); p.stroke(t,'#4a1a2a',2.2)
    p.pleats([(58,-274),(20,-190),(-40,-90),(-90,-10)],[(102,-256),(88,-180),(40,-60),(-60,34)],7,S,puff=8); p.line([(102,-256),(88,-180),(40,-60),(-60,34)],GOLD,6)
    p.beads([(-48,-284),(-30,-240),(0,-222),(30,-240),(48,-284)],5,GOLD if not cover else '#8A3A1C'); p.gem(0,-212,8,RUBY)
    p.beads([(-56,-280),(-40,-200),(0,-160),(40,-200),(56,-280)],4.4,PEARL if not cover else '#FF9A3C',cols=None); p.save()
    p=Part(k+'_skirt',-230,-50,230,390,2.6); devi.feet(p,skin)
    p.pleats([(-74,-14),(-112,120),(-142,250),(-164,350)],[(74,-14),(112,120),(142,250),(164,350)],15,S,trim=GOLD,wave=6)
    for i in range(70): y=rng.uniform(30,330); w=70+y*.26; p.shape(ell(rng.uniform(-w,w),y,3.4),dots,puff=3,line=.8)
    q=panel or [blouse,mix(blouse,'#ffffff',.2)]; p.pleats([(-18,0),(-26,150),(-34,340)],[(18,0),(26,150),(34,340)],5,q,trim=GOLD)
    p.shape(tube([(-78,-14),(0,4),(78,-14)],28,28,20),GOLD,puff=11); [p.gem(x,-3-abs(x)*.13,6,RUBY if x==0 else gem) for x in(-54,-27,0,27,54)]; p.beads([(-78,2),(0,22),(78,2)],3.8,PEARL); p.save()
    arm(k,skin,gold_bands(gem),w=.8)
def lakshmi():
    k='laks'; s=devi.use('#FFD0A0'); H='#2A1424'; devi.hair_back(k,H); devi.head(k,s,H,lambda p:crown(p,h=.8)); devi.face_set(k,H); devi_body(k,s,['#F0508E','#FF86B4'],'#E8A92E',RUBY,panel=['#E8A92E','#FFD56A'])
def saraswati():
    k='saras'; s=devi.use('#FFDDBE'); H='#33202E'; devi.hair_back(k,H); devi.head(k,s,H,lambda p:crown(p,base=SAPH,h=.8)); devi.face_set(k,H,iris='#3E4E8E'); devi_body(k,s,['#F7F3EA','#FFFFFF'],'#3F7FD8',SAPH,panel=['#8FC1F5','#C8E4FF'])
def anasuya():
    k='anas'; s=devi.use('#FFCB9C'); H='#2A1424'; C=['#F08A2C','#FFAE4E']
    p=Part(k+'_hairL',-220,-280,220,330,2.2)   # veil behind the hair
    v=smooth([(0,-262),(58,-250),(96,-206),(112,-130),(118,-30),(124,90),(116,210),(84,300),(0,300),(-84,300),(-116,210),(-124,90),(-118,-30),(-112,-130),(-96,-206),(-58,-250)])
    p.shape(v,C[0],puff=36,col2='#D9531E'); p.clip(v)
    for i in range(-6,7): p.line([(i*9,-250),(i*17,-60),(i*24,250)],'#B8461A',1.8,.55)
    p.unclip(); p.stroke(v,GOLD,9); p.stroke(v,'#7a3a10',1.4)
    p.shape(smooth([(0,-226),(46,-214),(78,-172),(86,-110),(92,-30),(96,60),(60,110),(0,120),(-60,110),(-96,60),(-92,-30),(-86,-110),(-78,-172),(-46,-214)]),H,puff=34,spec=.2)
    for sx in(-1,1):
        for i in range(4): pts=[(sx*(30+i*9),-200),(sx*(66+i*6),-130),(sx*(60+i*8),-40),(sx*(66+i*8),50),(sx*(54+i*9),120+10*(i%2))]; p.shape(tube(pts,22,4,40,4),H,puff=10,line=1.3); p.line([(x-sx*3,y) for x,y in pts[:-1]],'#8A5A7A',1.4,.5)
    p.save()
    def band(p):   # flower band and simple gold tika, no crown: an ashram mother
        for i in range(-6,7): x=i*11; p.shape(ell(x,-206+abs(i)**1.6*2.1,8.5),'#FFF8EE' if i%2 else '#FF9A3C',puff=6,line=1.1); p.shape(ell(x,-206+abs(i)**1.6*2.1,2.6),'#F2B93B',puff=2,line=0)
    devi.head(k,s,H,band); devi.face_set(k,H); devi_body(k,s,C,'#FFE9C0',RUBY,cover=True,dots='#E0702A',panel=['#C8402A','#E86A3A'])
    p=Part(k+'_seat',-330,-60,330,230,2.6); devi.feet(p,s,y=170,x=62,k=.95)   # sitting cross-legged under the sari
    p.shape(smooth([(-84,-20),(0,-28),(84,-20),(150,60),(120,150),(0,170),(-120,150),(-150,60)]),C[0],puff=30,col2='#C84E1A')
    lap=smooth([(0,-26),(70,-18),(150,14),(232,62),(284,116),(286,152),(240,174),(140,180),(0,186),(-140,180),(-240,174),(-286,152),(-284,116),(-232,62),(-150,14),(-70,-18)])
    p.shape(lap,C[0],puff=46,col2='#D9601E')
    for sx in(-1,1):
        for q in range(7): p.line([(sx*(40+q*9),-4+q*3),(sx*(96+q*23),44+q*8),(sx*(120+q*22),120+q*4),(sx*(96+q*14),168)],'#B8561A',1.9,.5)
        p.stroke(smooth([(sx*270,164),(sx*180,178),(sx*60,184)],closed=False),GOLD,7)
    p.pleats([(-16,-6),(-34,70),(-58,176)],[(16,-6),(34,70),(58,176)],7,['#C8402A','#E86A3A'],trim=GOLD,wave=4)
    p.shape(tube([(-78,-14),(0,4),(78,-14)],26,26,18),GOLD,puff=10); [p.gem(x,-3-abs(x)*.13,5.6,RUBY if x==0 else EMER) for x in(-54,-27,0,27,54)]; p.save()
def bun(p,col,cord='#8A3A1C',flower=False):
    for i,(y,r) in enumerate(((-214,40),(-240,32),(-262,21))): p.shape(ell(0,y,r,22),col,puff=14); [p.line([(-r*.8,y+j*6),(0,y+5+j*6),(r*.8,y+j*6)],mix(col,'#ffffff',.3),1.1,.5) for j in(-1,0,1)]
    p.beads([(-40,-206),(0,-196),(40,-206)],5.5,cord)
def tilak(p,kind):
    if kind=='shiva':
        for y in(-150,-160,-170): p.line([(-30,y),(0,y+3),(30,y)],'#ffffff',4,.95)
        p.shape(ell(0,-158,5),RUBY,puff=3,line=.8)
    elif kind=='vishnu': p.stroke(smooth([(-9,-178),(-7,-146),(0,-136),(7,-146),(9,-178)],closed=False),'#FFF3D0',4.5); p.line([(0,-172),(0,-144)],RUBY,3.6)
    else: p.shape(ell(0,-158,6,9),'#F08A2C',puff=3,line=.8)
def rishi(k,skin,hair,cloth,sash,tl,full=True):
    s=devi.use(skin); p=Part(k+'_head',-140,-420,140,90,3.2); curls(p,hair,lo=-140,hi=20,n=7,w=18); soft=k in('atri','tulsi','budh'); devi.soft_head(p,s,hair,'#C87A5A',ear=False) if soft else head(p,s,jaw=.98,ears=True,ear=None,lip='#B8566A')
    for i in range(-6,7): p.shape(tube([(i*9,-196+abs(i)*4.6),(i*6,-214),(i*3,-222)],15,9,14),hair,puff=6,line=1.2)
    bun(p,hair); beard(p,hair,True)
    for i in range(-3,4): p.tuft(i*8,-6-abs(i)*5,90-i*6,58-abs(i)*7,15,hair,curl=(-1)**i*3,line=1.3)
    tilak(p,tl); p.save()
    devi.soft_faces(k,s,'#A79B8C','#6B3414','#C8566A') if soft else face_set(k,s,hair,'#6B3414','#B8566A',hx(skin)*.8)
    p=Part(k+'_torso',-170,-330,170,60,3)
    t=smooth([(0,-300),(34,-294),(70,-282),(112,-266),(120,-232),(102,-186),(86,-110),(80,-40),(84,20),(0,30),(-84,20),(-80,-40),(-86,-110),(-102,-186),(-120,-232),(-112,-266),(-70,-282),(-34,-294)])
    p.shape(t,s,puff=42); d=hx(skin)*.6
    for sx in(-1,1): p.line([(sx*8,-186),(sx*42,-176),(sx*78,-196)],d,1.8,.5)
    p.pleats([(-118,-264),(-96,-150),(-88,-40),(-86,24)],[(-54,-288),(10,-170),(60,-60),(84,24)],9,cloth,puff=9); p.line([(-54,-288),(10,-170),(60,-60),(84,24)],sash,6)
    p.beads([(-52,-282),(-36,-210),(0,-176),(36,-210),(52,-282)],7,'#7A3A1C'); p.beads([(-40,-288),(-22,-250),(0,-238),(22,-250),(40,-288)],5.5,'#7A3A1C'); p.save()
    arm(k,s,rudra_bands); leg(k,s,None,cloth,trim=sash,anklet='rudra',long=True); dhoti(k,cloth,belt=sash,gem='#7A3A1C',sash=sash)
def brahma():
    k='brahma'; s=devi.use('#FFC49A'); H='#F2EEE6'; p=Part(k+'_head',-140,-420,140,90,3.2); curls(p,H,hi=0,w=18); devi.soft_head(p,s,H,'#D98A6A',j=1.03); beard(p,H,True)
    for i in range(-3,4): p.tuft(i*8,-6-abs(i)*5,90-i*6,50-abs(i)*7,15,H,curl=(-1)**i*3,line=1.3)
    crown(p,base=RUBY); tilak(p,'brahma'); p.save(); devi.soft_faces(k,s,'#A79B8C','#6B3414','#D0566A')
    male_torso(k,s,['#E03A3A','#F0584A'],'#F2A63A',RUBY); arm(k,s,gold_bands(RUBY)); leg(k,s,None,['#FFF3E0','#FFFFFF']); dhoti(k,['#E03A3A','#F0584A'],gem=RUBY,sash='#F2A63A')
SOFT={'vishnu':('#7CBEF6','#3E74B8'),'datta':('#96CCF6','#4A80BC')}
def vis_head(k,s,cst,tl,H='#1E1228'):
    p=Part(k+'_head',-140,-420,140,60,3.2); curls(p,H); devi.soft_head(p,s,H,SOFT[k][1])
    if cst: crown(p,base=EMER,h=.9)
    else:
        bun(p,'#3A2028','#F2B93B'); p.shape(tube([(-68,-168),(0,-198),(68,-168)],14,14),GOLD,puff=6); p.gem(0,-192,9,RUBY,ry=11)
    tilak(p,tl); p.save(); devi.soft_faces(k,s,smile=True)
def vishnu():
    k='vishnu'; s=devi.use(SOFT[k][0]); vis_head(k,s,True,'vishnu'); male_torso(k,s,None,'#F05A9A',EMER)
    arm(k,s,gold_bands(EMER)); leg(k,s,None,['#F6B62C','#FFD25A']); dhoti(k,['#F6B62C','#FFD25A'],gem=EMER,sash='#E0406E')
def datta():
    k='datta'; s=devi.use(SOFT[k][0]); vis_head(k,s,False,'vishnu'); male_torso(k,s,None,'#FF9A3C',RUBY)
    arm(k,s,gold_bands(RUBY)); leg(k,s,None,['#F08A2C','#FFAE4E']); dhoti(k,['#F08A2C','#FFAE4E'],gem=RUBY,sash='#D8342E')
    for kk in('brahma','shiva'): pass
def males():   # gentle eyes, calm brows and a speaking mouth for the sadhus
    for k,c,ir,sk in(('sad1','#E8E2D8','#6B3414','#F0B488'),('sad2','#3A2028','#5A2A10','#E0A070'),('sad3','#2E1A20','#4A2A12','#C98C64')):
        brows(k+'_brows_calm',c,'calm',sc=4); brows(k+'_brows_angry',c,'angry',sc=4); mouth(k+'_mouth_open','open','#B8566A',sc=4)
        for m in('open','closed','wide'): devi.eyes(f'{k}_eyes_{m}',m,y=-112,x=31,w=23,iris=ir,lid=hx(sk)*.8,sc=4,lash=False)
# ---------- infants: sitting, about 330 units tall ----------
def baby(k,skin,hair,wrap,kind):
    s=devi.use(skin); d=hx(skin)*np.array([.75,.5,.55])
    p=Part(k+'_body',-170,-190,170,60,3)
    for sx in(-1,1):
        p.shape(smooth([(sx*20,-30),(sx*66,-26),(sx*108,-8),(sx*128,20),(sx*118,44),(sx*88,54),(sx*50,54),(sx*22,36)]),s,puff=22,line=2); p.shape(ell(sx*46,38,28,17,sx*-10),s,puff=11,line=1.8); [p.shape(ell(sx*(24+i*3)-sx*0,29+i*6,5.4-i*.4),s,puff=4,line=1.2) for i in range(4)]
        p.shape(tube([(sx*86,14),(sx*94,24),(sx*88,38)],9,9),GOLD,puff=4,line=1.2)
    p.shape(smooth([(0,-170),(40,-160),(62,-110),(70,-50),(58,8),(0,24),(-58,8),(-70,-50),(-62,-110),(-40,-160)]),s,puff=40,line=2)
    p.shape(smooth([(-70,-36),(0,-24),(70,-36),(66,14),(30,34),(0,40),(-30,34),(-66,14)]),wrap[0],puff=18,col2=wrap[1]); [p.line([(i*14,-24),(i*11,8),(i*5,34)],hx(wrap[1])*.7,1.6,.6) for i in range(-3,4)]
    p.shape(tube([(-70,-36),(0,-22),(70,-36)],13,13),GOLD,puff=6); p.gem(0,-24,7,RUBY); p.flat(ell(0,-52,3,4.5),d,.8,.6)
    if kind in('shiva','plain'): p.beads([(-40,-150),(-26,-108),(0,-92),(26,-108),(40,-150)],6.5,'#7A3A1C')
    else: p.beads([(-40,-150),(-26,-112),(0,-98),(26,-112),(40,-150)],5,PEARL); p.gem(0,-90,8,RUBY if kind=='brahma' else EMER)
    p.save()
    p=Part(k+'_arm',-40,-30,40,130,3.4); p.shape(smooth([(-19,-4),(-10,-20),(8,-21),(21,-5),(23,24),(19,56),(14,86),(-13,86),(-14,56),(-18,26)]),s,puff=14,line=1.9); p.shape(ell(0,96,17,18),s,puff=10,line=1.8); [p.shape(ell(-11+i*7.4,110,5,7),s,puff=4,line=1.2) for i in range(4)]; p.shape(tube([(-15,74),(0,80),(15,74)],9,9),GOLD if kind not in('shiva','plain') else '#7A3A1C',puff=4,line=1.2); p.save()
    p=Part(k+'_head',-150,-330,150,40,3.6)
    for sx in(-1,1): p.shape(ell(sx*98,-86,18,24,sx*8),s,puff=10,line=1.8); p.flat(ell(sx*98,-86,9,14),d,.4,3); p.gem(sx*102,-58,6,GOLD)
    hb=smooth([(0,-206),(66,-194),(104,-146),(106,-104),(0,-150),(-106,-104),(-104,-146),(-66,-194)])
    f=smooth([(0,4),(40,-2),(76,-26),(98,-66),(102,-112),(88,-160),(50,-190),(0,-200),(-50,-190),(-88,-160),(-102,-112),(-98,-66),(-76,-26),(-40,-2)]); p.shape(f,s,puff=62,line=2.2); p.clip(f)
    for sx in(-1,1): p.flat(ell(sx*62,-46,25,17),'#FF7F86',.42,9); p.flat(ell(sx*40,-60,15,9),'#ffffff',.25,6)
    p.flat(ell(0,-150,50,18),'#ffffff',.25,12); p.flat(ell(0,-56,9,6),'#ffffff',.4,3); p.line([(-7,-50),(0,-47),(7,-50)],d,2,.8); p.unclip()
    p.shape(smooth([(0,-212),(60,-202),(100,-156),(104,-116),(84,-146),(52,-166),(20,-160),(0,-170),(-24,-160),(-52,-168),(-84,-146),(-104,-116),(-100,-156),(-60,-202)]),hair,puff=16,line=1.8); [p.line([(0,-206),(sx*i*16,-196+i*4),(sx*(18+i*17),-176+i*12)],mix(hair,'#ffffff',.3),1.3,.5) for sx in(-1,1) for i in range(1,5)]
    if kind=='shiva':
        bun(_Off(p,18),hair); [p.line([(-24,y),(0,y+3),(24,y)],'#ffffff',4.4,.95) for y in(-128,-137,-146)]; p.shape(ell(0,-136,5),RUBY,puff=3,line=.8)
        m=skia.Op(ell(46,-232,20),ell(54,-240,18),skia.PathOp.kDifference_PathOp); p.shape(m,'#FFF6D8',puff=5,line=1.2)
    elif kind=='plain':
        for i in range(-3,4): p.tuft(i*11,-196+abs(i)*4,-90+i*20,46-abs(i)*5,20,hair,mix(hair,'#8A5A7A',.4),curl=9*(-1)**i)
        [p.flat(ell(x,y,r,r*.6),'#F6F4FF',.55,3) for x,y,r in((-58,-34,11),(64,-70,8),(38,-18,7))]
    else:
        p.shape(tube([(-92,-150),(0,-190),(92,-150)],20,20),GOLD,puff=9,col2=GOLD2); [p.shape(sym([(0,-236+abs(i)*9),(9,-210+abs(i)*7),(0,-186+abs(i)*7)]) if i==0 else poly([(i*30-10,-182+abs(i)*8),(i*32,-226+abs(i)*11),(i*30+10,-182+abs(i)*8)]),GOLD,puff=7) for i in(-2,-1,0,1,2)]; p.gem(0,-186,10,RUBY if kind=='brahma' else EMER,ry=12); [p.gem(x,-176+abs(x)*.16,6,SAPH) for x in(-46,46)]
        if kind=='vishnu': p.stroke(smooth([(-9,-156),(-7,-128),(0,-118),(7,-128),(9,-156)],closed=False),'#FFF3D0',4.5); p.line([(0,-150),(0,-126)],RUBY,3.6)
        else: p.shape(ell(0,-136,6,9),'#F08A2C',puff=3,line=.8)
    p.save()
    for m in('open','closed','wide'): devi.eyes(f'{k}_eyes_{m}',m,y=-86,x=41,w=24,iris='#5A2A10',lid=hx(skin)*.86+.08,sc=4)
    devi.brows(f'{k}_brows_soft',hair if hair!='#F2EEE6' else '#8A6A4A','soft',y=-116,sc=4)
    for m in('closed','open'): devi.mouth(f'{k}_mouth_{m}',m,'#E0607A',y=-32,sc=4)
class _Off:   # shift drawing calls by dy (used to seat the infant's top-knot)
    def __init__(s,p,dy): s.p=p; s.dy=dy
    def shape(s,path,*a,**k): q=skia.Path(path); q.offset(0,s.dy); return s.p.shape(q,*a,**k)
    def line(s,pts,*a,**k): s.p.line([(x,y+s.dy) for x,y in pts],*a,**k)
    def beads(s,pts,*a,**k): s.p.beads([(x,y+s.dy) for x,y in pts],*a,**k)
# ---------- items: origin = grip point ----------
def items():
    p=Part('chakra',-70,-150,70,20,3.4)
    for i in range(16): a=i*math.pi/8; p.shape(poly([(math.cos(a-.12)*44,-78+math.sin(a-.12)*44),(math.cos(a+.1)*66,-78+math.sin(a+.1)*66),(math.cos(a+.16)*44,-78+math.sin(a+.16)*44)]),'#FFD45A',puff=4,line=1.2)
    p.shape(skia.Op(ell(0,-78,48),ell(0,-78,32),skia.PathOp.kDifference_PathOp),GOLD,puff=7); [p.shape(tube([(0,-78),(math.cos(i*math.pi/4)*34,-78+math.sin(i*math.pi/4)*34)],6,6,8),GOLD,puff=3,line=1) for i in range(8)]; p.gem(0,-78,11,RUBY); p.save()
    p=Part('shankh',-60,-110,60,30,3.4); b=smooth([(0,20),(-22,-4),(-38,-40),(-30,-74),(0,-92),(30,-76),(38,-42),(20,-6)]); p.shape(b,'#FFF4E4',puff=24,col2='#F2C9B4'); [p.line([(-30+i*4,-70+i*16),(0,-60+i*17),(30-i*4,-72+i*16)],'#C98F7A',2,.7) for i in range(4)]; p.shape(tube([(8,-60),(20,-36),(8,-8)],14,5),'#F0A090',puff=5,line=1.4); p.shape(ell(0,-94,12,9),GOLD,puff=6); p.shape(tube([(-14,0),(0,6),(14,0)],9,9),GOLD,puff=4); p.save()
    p=Part('kamandal',-70,-80,70,80,3.4); p.stroke(smooth([(-34,6),(-30,-44),(0,-60),(30,-44),(34,6)],closed=False),'#7A3A10',9); p.stroke(smooth([(-34,6),(-30,-44),(0,-60),(30,-44),(34,6)],closed=False),GOLD,6); p.shape(smooth([(-30,6),(30,6),(46,34),(34,66),(0,72),(-34,66),(-46,34)]),'#D98A3A',puff=22,col2='#A8541E'); p.shape(ell(0,6,33,9),GOLD,puff=6); p.shape(tube([(38,30),(56,18),(60,0)],13,8),'#D98A3A',puff=5); p.beads([(-44,36),(0,46),(44,36)],4,GOLD); p.save()
    p=Part('damruh',-50,-50,50,50,3.4); p.shape(poly([(-34,-32),(34,-32),(8,0),(34,32),(-34,32),(-8,0)]),'#C0402E',puff=12,col2='#8A2418'); [p.shape(ell(0,y,35,9),'#FFF0D8',puff=5) for y in(-32,32)]; p.shape(tube([(-11,0),(11,0)],11,11,8),GOLD,puff=5); p.save()
    p=Part('padma',-70,-90,70,30,3.4); p.shape(tube([(0,26),(2,-20)],8,7),'#3E9A4A',puff=3)
    for a,l in((-1.15,44),(1.15,44),(-.75,52),(.75,52),(-.35,58),(.35,58),(0,60)): x,y=math.sin(a)*l,-20-math.cos(a)*l; p.shape(smooth([(0,-16),(x*.5-12*math.cos(a),-20+(y+20)*.55-12*math.sin(a)*0),(x,y),(x*.5+12*math.cos(a),-20+(y+20)*.55)]),'#FF8FBE',puff=9,col2='#F0508E',line=1.6)
    p.save()
    p=Part('veda',-60,-60,60,40,3.4); [p.shape(poly([(-46,y),(46,y),(46,y+13),(-46,y+13)]),c,puff=5) for y,c in((-32,'#E8C48A'),(-17,'#F4DDB0'),(-2,'#E8C48A'),(13,'#F4DDB0'))]; p.shape(poly([(-9,-34),(9,-34),(9,28),(-9,28)]),RUBY,puff=4); p.shape(poly([(-50,-40),(50,-40),(50,-31),(-50,-31)]),GOLD,puff=4); p.save()
    p=Part('mala',-40,-10,40,120,3.4); p.beads([(0,0),(-24,34),(-18,84),(0,100),(18,84),(24,34),(0,0)],5.4,'#7A3A1C'); p.shape(tube([(0,100),(0,118)],9,14,8),RUBY,puff=3); p.save()
    p=Part('bowl',-60,-40,60,40,3.4); p.shape(smooth([(-46,-10),(46,-10),(34,24),(0,34),(-34,24)],k=.8),'#B8763A',puff=16,col2='#7A4418'); p.shape(ell(0,-10,47,11),'#E0A45A',puff=6); p.flat(ell(0,-9,38,7),'#4a2410',.9); p.save()
    # cradle: back and front, origin = hanging point
    p=Part('jhula_b',-330,-40,330,560,2)
    for sx in(-1,1): p.stroke(smooth([(sx*20,0),(sx*150,200),(sx*262,390)],closed=False),'#7A2A10',13); p.stroke(smooth([(sx*20,0),(sx*150,200),(sx*262,390)],closed=False),'#F2B93B',8); [p.shape(ell(sx*(20+242*u),390*u,12),'#FF9A3C' if i%2 else '#FFF8EE',puff=7,line=1.2) for i,u in enumerate(np.linspace(.05,.97,17))]
    p.shape(smooth([(-280,380),(0,350),(280,380),(250,470),(0,500),(-250,470)]),'#C8354E',puff=30,col2='#8A1C38'); p.save()
    p=Part('jhula_f',-330,350,330,580,2); f=smooth([(-292,392),(-150,430),(0,440),(150,430),(292,392),(262,500),(150,548),(0,560),(-150,548),(-262,500)],k=.9); p.shape(f,'#D98A2E',puff=34,col2='#9A4A18'); p.clip(f); [p.line([(x,420),(x*.95,480),(x*.86,560)],'#7A3410',2.4,.6) for x in range(-280,281,28)]; p.unclip()
    p.shape(tube([(-292,394),(-150,430),(0,441),(150,430),(292,394)],22,22),GOLD,puff=9); [p.gem(x,440-abs(x)**1.7*.0031,9,(RUBY,EMER,SAPH)[(x//62)%3]) for x in range(-248,249,62)]; [p.shape(ell(x,484-abs(x)**2*.0005,13),'#FF9A3C' if (x//44)%2 else '#FFF8EE',puff=7,line=1.2) for x in range(-220,221,44)]; p.save()
    p=Part('paduka',-130,-150,130,140,3)   # khadau: sole, toe peg, flowers
    for sx in(-1,1):
        X=lambda a:sx*62+sx*a
        sole=smooth([(X(-30),-96),(X(-4),-118),(X(24),-104),(X(37),-66),(X(30),-20),(X(25),30),(X(27),78),(X(6),106),(X(-20),98),(X(-30),62),(X(-24),18),(X(-28),-30),(X(-36),-66)]); q=skia.Path(sole); q.offset(0,13); p.shape(q,'#8A4A14',puff=10); p.shape(sole,'#FFCB4A',puff=20,col2='#D98A1E')
        p.stroke(smooth([(X(-22),-90),(X(-3),-106),(X(18),-94),(X(28),-64),(X(22),-18),(X(17),32),(X(18),72),(X(4),92),(X(-14),86),(X(-21),58),(X(-16),16),(X(-20),-32),(X(-27),-66)]),'#B8641A',2.6,.8)
        p.shape(ell(X(-8),-62,9,12),'#B8641A',puff=6); p.shape(ell(X(-8),-74,15,12),RUBY,puff=10); p.flat(ell(X(-12),-78,4,3),'#ffffff',.7,1)
        for a in range(8): p.shape(ell(X(-1)+math.cos(a*math.pi/4)*11,40+math.sin(a*math.pi/4)*11,6.5),'#FF9A3C' if a%2 else '#FFF3DC',puff=5,line=1)
        p.shape(ell(X(-1),40,6),'#D8342E',puff=4,line=1)
    p.save()
    p=Part('milk',-60,-40,60,40,3.4); p.shape(smooth([(-44,-10),(44,-10),(32,24),(0,32),(-32,24)],k=.8),'#F2C24A',puff=16,col2='#B8761E'); p.shape(ell(0,-10,45,12),'#FFE08A',puff=6); p.flat(ell(0,-10,37,8),'#FFFDF6'); p.save()
    # scales: beam and pan
    p=Part('tula_beam',-300,-70,300,60,2.4); p.shape(tube([(-270,10),(-140,-16),(0,-22),(140,-16),(270,10)],20,20,40,8),GOLD,puff=11,col2=GOLD2); p.gem(0,-22,20,RUBY); [p.shape(ell(sx*270,10,17),GOLD,puff=9) for sx in(-1,1)]; p.save()
    p=Part('tula_pan',-140,-10,140,260,2.4); [p.line([(0,0),(sx*112,190)],'#8A5A10',5) or p.line([(0,0),(sx*112,190)],'#FFD56A',2.6) for sx in(-1,1)]; p.shape(smooth([(-122,190),(122,190),(84,232),(0,246),(-84,232)],k=.8),GOLD,puff=18,col2=GOLD2); p.shape(ell(0,190,123,15),'#FFE08A',puff=7); p.save()
J=dict(laks=lakshmi,saras=saraswati,anas=anasuya,brahma=brahma,vishnu=vishnu,datta=datta,items=lambda:(items(),halo('halo_red','#FFB07A','#E0402E'),halo('halo_blue','#9ADCFF','#2F7FE0')),
 atri=lambda:rishi('atri','#F2B98C','#EFEAE0',['#FFFFFF','#F0E6D4'],'#F08A2C','x'),
 sad1=lambda:rishi('sad1','#F0B488','#E8E2D8',['#E0502E','#F07A3E'],'#F2B93B','x'),sad2=lambda:rishi('sad2','#E0A070','#3A2028',['#F0A22E','#FFC04E'],'#D8342E','vishnu'),sad3=lambda:rishi('sad3','#C98C64','#2E1A20',['#D9762A','#F0923E'],'#8A3A1C','shiva'),
 males=males, babies=lambda:(baby('babyb','#FFC49A','#7A4A2A',['#E03A3A','#B8202E'],'brahma'),baby('babyv','#7CBCF4','#1E1228',['#FFD25A','#F0A22E'],'vishnu'),baby('babys','#A8C8F0','#3A2028',['#F08A2C','#B8501E'],'shiva'))
)
# ---------- joined palms (pranam), origin on the chest centre, palms point up ----------
def join(k,skin,band=GOLD):
    s=devi.use(skin); p=Part(k+'_join',-60,-110,60,60,3.6); d=hx(skin)*np.array([.62,.36,.36])
    for sx in(-1,1): p.shape(tube([(sx*50,50),(sx*28,30),(sx*13,8)],36,29),s,puff=12,line=1.7)
    for sx in(1,-1):
        for i,(x,l) in enumerate(((21,60),(15,72),(8.5,76))): p.shape(tube([(sx*x,-8),(sx*(x-2),-l*.6),(sx*(x-6),-l-6)],11,7.5,14,1),s,puff=5,line=1.5)
        p.shape(smooth([(sx*1,14),(sx*17,16),(sx*27,-2),(sx*24,-30),(sx*4,-34)],k=1.0),s,puff=10,line=1.5); p.shape(tube([(sx*17,0),(sx*11,-22),(sx*5,-38)],11,8,14,1),s,puff=5,line=1.4)
    p.line([(0,12),(0,-78)],d,2,.85)
    for sx in(-1,1): p.shape(tube([(sx*39,17),(sx*28,32),(sx*20,45)],11,11),band,puff=5,line=1.4)
    p.save()
def joins():
    for k,c,b in(('anas',devi.SKIN,GOLD),('laks','#FFD0A0',GOLD),('saras','#FFDDBE',GOLD),('parv',devi.SKIN,GOLD),('indra','#EFB48A',GOLD),('agni','#EE6A4A',GOLD),('varun','#4FC0C4',GOLD)): join(k,c,b)
J['joins']=joins
if __name__=='__main__': J[sys.argv[1]](); flush('c2_'+('z_' if sys.argv[1]=='males' else '')+sys.argv[1])
