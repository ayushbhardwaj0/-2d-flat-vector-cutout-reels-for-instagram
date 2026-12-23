"""Fourth cast (Tulsi reel): Tulsi devi, Ganesh (standing and seated), the danav king Shankhachud, tulsi plant on its altar, ankush, modak."""
from body import *
import devi, puff, sys
from cast import crown,curls,male_torso,asura
from cast2 import devi_body,join
LEAF=['#1F9A4C','#36B862','#157A3E']
def leaf(p,x,y,a,L,col):
    r=math.radians(a); ca,sa=math.cos(r),math.sin(r); P=lambda u,v:(x+ca*u*L-sa*v*L,y+sa*u*L+ca*v*L)
    p.shape(smooth([P(0,0),P(.3,-.27),P(.68,-.22),P(1,0),P(.68,.22),P(.3,.27)]),col,puff=L*.2,line=1.2); p.line([P(.08,0),P(.9,0)],'#D8FFB0',1,.6)
def manjari(p,x,y,a,L):
    r=math.radians(a)
    for i in range(9): t=i/8; p.shape(ell(x+math.cos(r)*L*t+(-1)**i*3.4*(1-t),y+math.sin(r)*L*t,5.2*(1-t*.55)),'#B45AD8' if i%2 else '#E39AF2',puff=4,line=.9)
def vrin():
    k='vrin'; s=devi.use('#FFCFA6'); H='#2A1424'; devi.hair_back(k,H,'#5A7A5A')
    def band(p):          # small gold tiara wreathed in tulsi leaves
        p.shape(tube([(-66,-170),(0,-203),(66,-170)],13,13),GOLD,puff=6)
        for i in range(-5,6): x=i*12.5; leaf(p,x,-205+abs(i)**1.6*2.6,-90+i*13,30-abs(i)*1.2,LEAF[i%3])
        for i in(-3,0,3): manjari(p,i*13,-222+abs(i)*5,-90+i*13,34 if i else 44)
        p.gem(0,-200,8,RUBY,ry=10); [p.gem(x,-194+abs(x)*.27,4.6,EMER) for x in(-40,-21,21,40)]
    devi.head(k,s,H,band); devi.face_set(k,H,iris='#3E6A2E'); devi_body(k,s,['#17A05A','#35C67C'],'#E0407E',RUBY,cover=True,panel=['#E0407E','#F77AA8']); join(k,s,'#E0407E'); p=Part(k+'_pallu',-60,-30,280,400,2.6); p.pleats([(-26,0),(-20,150),(20,345)],[(34,0),(100,140),(215,310)],6,['#17A05A','#35C67C'],trim=GOLD,wave=9); p.save()
def ganesh():
    k='gan'; s=devi.use('#FFBE98'); PK=devi.use('#FF9E98'); d=hx('#D07A5E')
    p=Part(k+'_ear',-70,-160,200,250,2.8); X=-50; Y=130        # ears, swaying gently behind the head
    for sx in(1,):
        o=smooth([(-10,-50),(42,-86),(106,-76),(146,-20),(142,46),(110,100),(72,148),(48,120),(20,86),(-4,60)]); p.shape(o,s,puff=24,line=2.3)
        i=smooth([(12,-38),(52,-62),(100,-52),(126,-10),(120,40),(92,86),(70,114),(46,84),(16,50)]); p.flat(i,'#FF8F92',.55,7)
        for q in range(4): p.line([(30+q*4,-10+q*22),(66+q*4,-28+q*30),(104-q*4,-20+q*32)],'#E07A78',1.6,.5)
        p.shape(ell(74,144,12,13),GOLD,puff=6); p.gem(74,144,5.5,RUBY); p.shape(ell(74,166,6,10),GOLD,puff=5,line=1.4); p.shape(ell(74,182,4),PEARL,puff=3,line=1)
    p.save()
    p=Part(k+'_head',-160,-420,160,90,3.2)
    p.shape(smooth([(-40,-40),(40,-40),(44,20),(56,44),(0,58),(-56,44),(-44,20)],k=.8),s,puff=20,line=0); p.flat(ell(0,12,44,15),d,.45,7)
    f=sym([(0,8),(30,2),(58,-18),(76,-52),(82,-92),(90,-134),(78,-180),(48,-208),(20,-208),(0,-202)],1.0); p.shape(f,s,puff=52,line=2.3); p.clip(f)
    for sx in(-1,1):
        p.flat(ell(sx*56,-70,22,16),'#FF7F86',.42,9); p.flat(ell(sx*40,-168,30,20),'#ffffff',.26,9); p.flat(ell(sx*42,-92,18,8),'#ffffff',.28,6); p.flat(ell(sx*24,-84,6,34),d,.3,6)
    p.unclip()
    # tusks: the one on his right side is broken
    p.shape(smooth([(40,-52),(60,-50),(72,-30),(92,-14),(84,-6),(60,-14),(44,-32)]),'#FFF8E4',puff=9,line=1.7,col2='#F0D9A8'); p.shape(smooth([(-40,-54),(-62,-52),(-73,-34),(-64,-27),(-54,-26),(-44,-34)],k=.8),'#FFF8E4',puff=7,line=1.7,col2='#F0D9A8'); p.shape(ell(-65,-30,7.5,4.6,30),'#EBCF9C',puff=3,line=1.3)
    for sx in(-1,1): p.shape(tube([(sx*38,-60),(sx*52,-58),(sx*64,-52)],12,12,8),GOLD,puff=4,line=1.2)
    crown(p,base=RUBY,h=1.0)
    for y in(-158,-150,-142): p.line([(-22,y),(0,y+3),(22,y)],'#FFF6E0',3,.95)
    p.shape(ell(0,-149,6,7),RUBY,puff=4,line=1); p.save()
    p=Part(k+'_trunk',-110,-150,130,170,3.4)
    T=[(0,-122),(0,-84),(-3,-40),(-12,10),(-14,58),(10,98),(48,102),(66,74),(52,54)]; t=tube(T,58,22,80,6); p.shape(t,s,puff=24,line=2.1); 
    for i,(x,y,tx,ty) in enumerate(spline(T,26)):
        if 4<i<25: w=(25*(1-i/26)+10*i/26); p.line([(x-ty*-w,y+tx*-w),(x+tx*4,y+ty*4),(x-ty*w,y+tx*w)],d,1.5,.42)
    for x,y in((-6,-70),(6,-56),(-8,-44),(4,-34)): p.flat(ell(x,y,2.2),'#E8705A',.45)
    p.flat(ell(53,56,8,5,-40),'#B0504A',.7,1)
    g=skia.Paint(BlendMode=skia.BlendMode.kDstIn,Shader=skia.GradientShader.MakeLinear([skia.Point(0,-122),skia.Point(0,-74)],[0x00000000,0xFF000000])); p.c.saveLayer(None,g) if False else p.c.drawRect(skia.Rect.MakeLTRB(-110,-150,130,170),g); p.save()
    for m in('open','closed','wide'): devi.eyes(f'{k}_eyes_{m}',m,y=-104,x=46,w=22,iris='#5A2E14',lid=hx('#FFBE98')*.86,sc=4,lash=False)
    for m,q in dict(calm=[(26,-4),(42,-12),(58,-11),(72,-2)],fear=[(26,-14),(42,-13),(58,-6),(72,4)],angry=[(24,5),(42,-5),(58,-10),(72,-7)]).items():
        b=Part(f'{k}_brows_{m}',-85,-185,85,-90,4); [b.flat(tube([(sx*a,-130+c) for a,c in q],3,1.4,28,4),'#8A3E22',.95,.3) for sx in(-1,1)]; b.save()
    for m in('closed','smile','open'):
        b=Part(f'{k}_mouth_{m}',-70,-70,70,40,4); 
        if m=='open':
            o=smooth([(-46,-34),(0,-30),(46,-34),(34,-4),(0,8),(-34,-4)]); b.shape(o,'#5A0F22',puff=4,line=1.8); b.clip(o); b.flat(ell(0,4,26,12),'#F0707F'); b.unclip()
        else: u=8 if m=='smile' else 2; b.line([(-50,-32-u),(-34,-22),(0,-14),(34,-22),(50,-32-u)],'#A04A3E',2.6); b.flat(ell(0,-6,22,5),'#ffffff',.25,3)
        b.save()
    p=Part(k+'_torso',-180,-330,180,70,3)
    t=smooth([(0,-300),(38,-294),(76,-282),(116,-264),(124,-228),(112,-180),(118,-120),(128,-66),(118,-12),(84,28),(0,40),(-84,28),(-118,-12),(-128,-66),(-118,-120),(-112,-180),(-124,-228),(-116,-264),(-76,-282),(-38,-294)]); p.shape(t,s,puff=62,line=2.4); p.clip(t)
    p.flat(ell(-30,-96,46,40),'#ffffff',.26,16); p.flat(ell(0,-40,5,7),d*.7,.8,.8); [p.line([(sx*8,-184),(sx*44,-172),(sx*84,-190)],d,2.2,.55) for sx in(-1,1)]; p.unclip()
    p.pleats([(-116,-262),(-84,-170),(-30,-50),(20,34)],[(-70,-284),(-30,-190),(40,-80),(84,24)],4,['#E03A4E','#F2606E'],puff=8); p.line([(-70,-284),(-30,-190),(40,-80),(84,24)],GOLD,5)
    p.shape(smooth([(-70,-286),(0,-262),(70,-286),(84,-252),(48,-214),(0,-196),(-48,-214),(-84,-252)]),GOLD,puff=12,col2=GOLD2)
    for x,y,r in((0,-222,11),(-34,-236,6.5),(34,-236,6.5),(-60,-256,5.5),(60,-256,5.5)): p.gem(x,y,r,RUBY if x==0 else EMER)
    for i in range(23): a=math.pi*i/22; x=-86*math.cos(a); y=-256+118*math.sin(a); p.shape(ell(x,y,8.5),('#FF9A2C','#FFC23A','#F0483A')[i%3],puff=6,line=1.1)
    p.save()
    C=['#F6B62C','#FFD25A']; p=Part(k+'_skirt',-150,-60,150,230,3)
    p.pleats([(-60,0),(-50,90),(-34,160)],[(60,0),(50,90),(34,160)],8,C,trim=GOLD,wave=8); p.pleats([(-18,0),(-18,90),(-12,186)],[(18,0),(18,90),(12,186)],4,['#E03A4E','#F2606E'],trim=GOLD,wave=6)
    B=[(-112,-26),(-60,6),(0,16),(60,6),(112,-26)]; p.shape(tube(B,32,32,30),GOLD,puff=13,col2=GOLD2); [p.gem(x,14-(x/112)**2*38,5.6,EMER if x else RUBY) for x in(-84,-56,-28,28,56,84)]; p.shape(ell(0,16,24,19),GOLD,puff=9); p.gem(0,16,10,RUBY); p.save()
    p=Part(k+'_seat',-330,-70,330,210,2.6)
    lap=smooth([(0,-30),(90,-24),(170,14),(246,64),(284,112),(280,150),(230,170),(120,172),(0,168),(-120,172),(-230,170),(-280,150),(-284,112),(-246,64),(-170,14),(-90,-24)]); p.shape(lap,C[0],puff=50,col2='#E08A1E')
    for sx in(-1,1):
        for q in range(7): p.line([(sx*(50+q*10),-10+q*4),(sx*(110+q*21),40+q*8),(sx*(150+q*18),110+q*5)],'#B8761A',1.9,.5)
        p.shape(tube([(sx*200,148),(sx*110,150),(sx*34,142)],12,36,30,26),s,puff=18,line=2); p.shape(tube([(sx*78,130),(sx*72,148),(sx*78,164)],12,12),GOLD,puff=5,line=1.3)
        p.shape(smooth([(sx*66,130),(sx*20,124),(-sx*8,136),(-sx*14,152),(sx*10,166),(sx*66,166)]),s,puff=14,line=1.9); [p.shape(ell(-sx*(13-i*1),134+i*7,6.4-i*.5),s,puff=5,line=1.2) for i in range(5)]
    p.pleats([(-22,0),(-30,50),(-44,112)],[(22,0),(30,50),(44,112)],6,['#E03A4E','#F2606E'],trim=GOLD,wave=5); p.shape(tube(B,32,32,30),GOLD,puff=13,col2=GOLD2); [p.gem(x,14-(x/112)**2*38,5.6,EMER if x else RUBY) for x in(-84,-56,-28,0,28,56,84)]; p.save()
    arm(k,s,gold_bands(RUBY),w=1.12); leg(k,s,None,C)
    p=Part('ankush',-60,-260,70,80,3); p.shape(tube([(0,60),(0,-170)],13,11,16),GOLD,puff=6,col2=GOLD2); [p.shape(tube([(-9,y),(0,y+3),(9,y)],7,7),RUBY,puff=3,line=1) for y in(36,-40,-110)]; p.shape(poly([(-9,-168),(0,-236),(9,-168)]),'#DCE6F2',puff=6,line=1.6); p.shape(tube([(4,-164),(38,-176),(50,-144),(34,-118)],17,3,24),'#DCE6F2',puff=6,line=1.6); p.save()
    p=Part('modak',-70,-80,70,40,3.4); p.shape(smooth([(-54,-14),(54,-14),(42,16),(0,28),(-42,16)]),GOLD,puff=12,col2=GOLD2)
    for x,y in((-28,-24),(28,-24),(0,-20),(0,-48)): p.shape(smooth([(x,y-26),(x+8,y-12),(x+19,y+4),(x+12,y+15),(x,y+17),(x-12,y+15),(x-19,y+4),(x-8,y-12)]),'#FFF3DA',puff=11,line=1.5,col2='#F4D09A'); [p.line([(x,y-22),(x+q*8,y-2),(x+q*9,y+13)],'#D8A868',1.1,.7) for q in(-1,0,1)]
    p.shape(tube([(-56,-14),(0,-6),(56,-14)],9,9),GOLD,puff=4,line=1.4); p.save()
def shank():
    k='shank'; asura(k,'#5C6FC0',['#6A1E4A','#8E2E62'],'#E0A02E','#1A1030','#F0E0C0','#C02818'); p=Part(k+'_crown',-130,-400,130,-120,3.2); crown(p,base=RUBY,h=1.0); p.save()
def plant():
    G=np.random.default_rng(4); p=Part('tulsi_plant',-260,-480,260,30,2.6)
    p.shape(tube([(0,20),(-4,-120),(4,-250)],20,8),'#7A4A26',puff=8)
    for sx,y,x2,y2 in((-1,-60,120,-190),(1,-80,130,-210),(-1,-130,100,-290),(1,-150,95,-310),(-1,-200,40,-370),(1,-210,45,-375)): p.shape(tube([(0,y),(sx*x2*.5,(y+y2)/2+14),(sx*x2,y2)],11,4),'#8A5A30',puff=5,line=1.3)
    p.save(); L=[]
    for i in range(230): r=G.uniform(0,1)**.5; a=G.uniform(0,2*math.pi); L.append((math.cos(a)*r*168,-225+math.sin(a)*r*150,math.degrees(a)+G.uniform(-35,35),G.uniform(38,60)))
    M=[(math.cos(math.radians(a))*150,-230+math.sin(math.radians(a))*158,a,64) for a in np.linspace(200,340,7)]+[(x,y,-90+x*.3,42) for x,y in((-60,-250),(50,-300),(10,-190),(80,-200),(-90,-170),(-10,-330))]
    # seven leaf clumps, each its own part, so the wind can move them one by one
    for c,(cx,cy) in enumerate(CL):
        near=lambda x,y:min(range(7),key=lambda q:(x-CL[q][0])**2+(y-CL[q][1])**2)==c
        p=Part(f'tulsi_c{c}',-190,-230,190,170,2.6)
        for x,y,a in [m[:3] for m in M if near(*m[:2]) and m[3]>60]: manjari(p,x-cx/2,y-cy*.72,a,64)
        for i,(x,y,a,l) in enumerate(sorted([q for q in L if near(*q[:2])],key=lambda q:-(q[0]**2+(q[1]+225)**2))): leaf(p,x-cx/2,y-cy*.72,a,l,LEAF[i%3])
        for x,y,a in [m[:3] for m in M if near(*m[:2]) and m[3]<60]: manjari(p,x-cx/2,y-cy*.72,a,42)
        p.save()
    p=Part('tulsi_altar',-230,-20,230,330,2.6); R='#E8703A'
    p.shape(poly([(-120,0),(120,0),(104,60),(104,220),(-104,220),(-104,60)]),R,puff=22,col2='#B83E22')
    for y,w in((0,136),(214,140),(246,176),(280,212)): p.shape(tube([(-w,y),(w,y)],36,36,6),'#F5C75A' if y in(0,214) else '#F0E2CC',puff=11,col2='#C98A2E' if y in(0,214) else '#C8A98A')
    a=smooth([(-44,200),(-46,110),(0,60),(46,110),(44,200)],k=.8); p.shape(a,'#5A1220',puff=9); p.stroke(a,GOLD,6); p.shape(ell(0,184,22,10),'#C97A1C',puff=6,line=1.3)
    for sx in(-1,1): [p.shape(ell(sx*76+10*math.cos(q*1.047),124+10*math.sin(q*1.047),7),'#FFF1D8',puff=4,line=.9) for q in range(6)]; p.shape(ell(sx*76,124,5),RUBY,puff=3,line=.8)
    for i in range(-6,7): p.shape(ell(i*19,20+10*math.cos(i*math.pi/3),9),('#FF9A2C','#FFD23A')[i%2],puff=6,line=1.1)
    p.save()
CL=[(-120,-190),(125,-200),(-95,-300),(95,-310),(0,-370),(0,-240),(0,-120)]
def props():
    p=Part('diya',-60,-30,60,50,3); p.shape(smooth([(-46,0),(46,0),(30,24),(0,32),(-30,24)]),'#D8702A',puff=11,col2='#8E3A14'); p.shape(ell(0,0,44,8),'#F2A24A',puff=4,line=1.3); p.flat(ell(0,1,34,5),'#5A2208',.8,1); p.save()
    p=Part('patra',-110,-150,110,60,3.2); p.shape(tube([(0,50),(2,-30),(0,-90)],6,3),'#5A8A2E',puff=3,line=1)
    for y,l,sx in((10,74,-1),(4,74,1),(-30,60,-1),(-36,60,1),(-64,42,-1),(-68,42,1)): leaf(p,0,y,-90+sx*62,l,LEAF[(y//2)%3])
    leaf(p,0,-82,-90,46,LEAF[1]); manjari(p,2,-92,-86,46); p.save()
    p=Part('patti',-10,-30,70,30,3.4); leaf(p,0,0,0,58,LEAF[1]); p.save()
    p=Part('bhog',-230,-150,230,90,2.8); p.shape(ell(0,10,214,52),GOLD,puff=20,col2=GOLD2); p.shape(ell(0,0,184,36),'#C98A22',puff=8,line=1.6)
    def bowl(x,y,c):
        p.shape(smooth([(x-48,y-22),(x+48,y-22),(x+36,y+18),(x,y+28),(x-36,y+18)]),GOLD,puff=10,col2=GOLD2); p.shape(ell(x,y-22,46,12),c,puff=7,line=1.5)
    bowl(-108,-22,'#FFF6E0'); bowl(108,-22,'#FFB03A')
    for x,y in((-40,-20),(0,-24),(40,-20),(-20,-56),(20,-56),(0,-90)): p.shape(ell(x,y,25),'#FFB23A',puff=17,line=1.6,col2='#E0761A'); [p.flat(ell(x+q*8-4,y-6+(q%2)*9,2.6),'#C25A12',.7,.6) for q in range(3)]
    p.save()
J=dict(vrin=vrin,gan=ganesh,shank=shank,plant=plant,props=props)
if __name__=='__main__': J[sys.argv[1]](); flush('c4_'+sys.argv[1])
