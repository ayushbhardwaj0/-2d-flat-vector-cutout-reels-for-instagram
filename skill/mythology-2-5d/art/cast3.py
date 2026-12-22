"""Third cast (Hanuman reel): Hanuman with tail and gada, Tulsidas, a thirsty preta, an old man in a shawl, a frightened boy in bed."""
from body import *
import devi, puff, sys, cast2
from cast import crown,curls,male_torso,dhoti
from cast2 import rishi,join,tilak
def hanuman():
    k='hanu'; s=devi.use('#FF9E5C'); fc=devi.use('#FFC79A'); mz=devi.use('#FFDDBB'); F='#C9501E'; d=hx('#C8683A')
    p=Part(k+'_hairL',-330,-420,330,360,2)      # tail, drawn behind the body
    T=[(30,300),(150,310),(238,230),(232,90),(186,-40),(206,-170),(268,-236),(292,-300),(250,-346),(206,-318)]
    p.shape(tube(T,30,25,90,5),s,puff=15,line=2.2,col2='#E06A2A'); 
    for i,(x,y,_,_) in enumerate(spline(T,34)): 
        if i%2==0: p.line([(x-9,y-4),(x,y+3),(x+9,y-3)],'#B8501E',1.5,.45)
    for a in range(7): p.tuft(206,-318,200+a*24,34,17,F,curl=4,line=1.3)
    p.save()
    p=Part(k+'_head',-150,-420,150,90,3.4); curls(p,'#4A1E14',lo=-150,hi=10,n=7,w=18)
    p.shape(smooth([(-26,-30),(26,-30),(27,10),(38,38),(0,54),(-38,38),(-27,10)],k=.8),s,puff=16,line=0); p.flat(ell(0,6,28,15),d,.5,6)
    for sx in(-1,1):
        p.shape(ell(sx*82,-112,17,24,sx*12),s,puff=10,line=1.8); p.flat(ell(sx*83,-112,9,15,sx*12),'#FF8F86',.55,3)
        p.shape(ell(sx*84,-78,12,13),GOLD,puff=6); p.gem(sx*84,-78,6,RUBY); p.shape(ell(sx*84,-55,7,11),GOLD,puff=6,line=1.5); p.shape(ell(sx*84,-39,4),PEARL,puff=3,line=1)
    f=sym([(0,2),(20,0),(46,-12),(66,-38),(78,-76),(80,-116),(72,-160),(54,-195),(26,-213),(0,-217)],1.0); p.shape(f,s,puff=46,line=2.2)
    for sx in(-1,1):                              # soft cheek fur
        for i in range(5): p.tuft(sx*(70-i*5),-84+i*17,(12+i*13) if sx>0 else (168-i*13),24,15,'#F0843E',curl=sx*2,line=1.1)
    h=sym([(0,-8),(24,-12),(46,-30),(60,-62),(66,-104),(60,-146),(36,-170),(12,-164),(0,-154)],1.0); p.shape(h,fc,puff=34,line=1.1); p.clip(h)
    for sx in(-1,1): p.flat(ell(sx*44,-74,18,13),'#FF7F86',.36,8); p.flat(ell(sx*30,-84,14,7),'#ffffff',.3,6)
    p.unclip(); m=smooth([(0,-84),(22,-78),(43,-56),(45,-32),(28,-10),(0,-3),(-28,-10),(-45,-32),(-43,-56),(-22,-78)]); p.shape(m,mz,puff=30,line=0); p.stroke(m,d,1.3,.45)
    p.flat(ell(0,-100,5,22),'#ffffff',.4,3); p.shape(smooth([(-16,-72),(0,-82),(16,-72),(10,-62),(0,-59),(-10,-62)]),'#F0906A',puff=9,line=1.4); [p.flat(ell(sx*6,-65,3,2),'#7A2A1A',.9) for sx in(-1,1)]; p.flat(ell(0,-76,6,3),'#ffffff',.5,2); p.line([(0,-59),(0,-49)],d*.8,1.6,.8)
    p.flat(ell(0,-16,11,5),'#ffffff',.35,3)
    for sx in(-1,1): p.shape(smooth([(0,-226),(sx*46,-214),(sx*80,-168),(sx*84,-128),(sx*66,-160),(sx*40,-184),(0,-190)]),'#4A1E14',puff=10,line=1.6)
    crown(p,base=RUBY,h=1.0); p.stroke(smooth([(-10,-182),(-8,-150),(0,-139),(8,-150),(10,-182)],closed=False),'#FFF3D0',5); p.line([(0,-176),(0,-148)],RUBY,4.4); p.save()
    devi.soft_faces(k,s,brow='#5A2010',iris='#7A3A10',lip='#D8505A',smile=True)
    male_torso(k,s,None,'#E8352E',RUBY); arm(k,s,gold_bands(RUBY),w=1.12); leg(k,s,None,['#E8352E','#FF5A46']); dhoti(k,['#E8352E','#FF5A46'],gem=EMER,sash='#F6B62C'); join(k,s)
    p=Part('gada',-90,-330,90,70,3); p.shape(tube([(0,60),(0,-190)],17,15,16),GOLD,puff=8,col2=GOLD2); [p.shape(tube([(-12,y),(0,y+4),(12,y)],8,8),RUBY,puff=3,line=1) for y in(40,-40,-120)]; p.shape(ell(0,62,15,12),GOLD,puff=8)
    p.shape(ell(0,-238,68,62),GOLD,puff=44,col2=GOLD2); [p.stroke(smooth([(x*.25,-298),(x,-238),(x*.25,-178)],closed=False),'#A8641A',3,.75) for x in(-54,-24,24,54)]
    p.shape(tube([(-66,-238),(0,-222),(66,-238)],15,15),RUBY,puff=6,line=1.4); [p.gem(x,-224-abs(x)*.16,6,EMER if x else SAPH) for x in(-44,-22,0,22,44)]; p.shape(tube([(-30,-184),(0,-178),(30,-184)],14,14),GOLD,puff=6); p.shape(poly([(-13,-296),(0,-328),(13,-296)]),GOLD,puff=6); p.save()
def tulsidas(): rishi('tulsi','#F0B68C','#ECE6DC',['#FFE9A8','#FFF6D8'],'#F08A2C','vishnu'); join('tulsi','#F0B68C','#7A3A1C')
def old():
    k='budh'; rishi(k,'#C99470','#CFC8BE',['#8A7460','#A08A74'],'#5A4638','x'); H='#7A6250'
    p=Part(k+'_hairL',-190,-280,190,330,2.2); v=smooth([(0,-250),(60,-238),(98,-190),(112,-110),(120,0),(140,120),(130,260),(60,300),(0,296),(-60,300),(-130,260),(-140,120),(-120,0),(-112,-110),(-98,-190),(-60,-238)]); p.shape(v,H,puff=34,col2='#4A382E'); p.save()
    # shawl worn over the head
    q=Part(k+'_hood',-150,-330,150,120,3.2); o=smooth([(0,-298),(52,-276),(94,-190),(104,-110),(100,-20),(112,70),(84,96),(66,30),(72,-60),(74,-130),(56,-176),(0,-196),(-56,-176),(-74,-130),(-72,-60),(-66,30),(-84,96),(-112,70),(-100,-20),(-104,-110),(-94,-190),(-52,-276)],k=.9); q.shape(o,'#8E7460',puff=20,col2='#5E483A')
    for sx in(-1,1):
        for i in range(3): q.line([(sx*(20+i*12),-236+i*6),(sx*(66+i*9),-170+i*8),(sx*(82+i*7),-60),(sx*(80+i*9),50)],'#4A382E',1.8,.6)
    q.shape(poly([(46,-222),(74,-206),(66,-180),(38,-194)]),'#A8683E',puff=5,line=1.3); q.save()
    p=Part('lathi',-30,-240,30,330,2.6); p.shape(tube([(2,-220),(-3,-60),(4,120),(0,316)],17,13,30,1),'#8A5A30',puff=8,col2='#5A3418'); [p.shape(ell(0,y,11,7),'#7A4A26',puff=5,line=1.3) for y in(-150,-20,110,220)]; p.save(); join(k,'#C99470','#5A4638')
def preta():
    k='pret'; s=devi.use('#A9C6D6'); H='#DCE8F2'; D='#33485E'; d=hx('#4A6A86')
    p=Part(k+'_hairL',-240,-280,240,380,2)
    p.shape(smooth([(0,-236),(56,-222),(92,-170),(100,-90),(92,40),(50,110),(0,90),(-50,110),(-92,40),(-100,-90),(-92,-170),(-56,-222)]),'#8FA6BC',puff=30,col2=D)
    for sx in(-1,1):
        for i in range(8): p.shape(tube([(sx*(8+i*9),-222+i*4),(sx*(64+i*7),-150),(sx*(70+i*12),-30),(sx*(60+i*16),100),(sx*(80+i*15+12*(i%2)),200+34*(i%3))],19,1.5,40,3),H if i%2 else '#B4C8DA',puff=8,line=1.3)
    p.save()
    p=Part(k+'_head',-140,-330,140,110,3.2)
    p.shape(smooth([(-20,-30),(20,-30),(20,14),(32,40),(0,52),(-32,40),(-20,14)],k=.8),s,puff=14,line=0); [p.line([(x,-6),(x*1.2,40)],d,2.4,.6) for x in(-10,10)]
    for sx in(-1,1): p.shape(poly([(sx*62,-122),(sx*92,-142),(sx*76,-92),(sx*62,-84)]),s,puff=7,line=1.7)
    f=sym([(0,6),(14,3),(28,-14),(40,-44),(58,-70),(68,-104),(68,-150),(54,-194),(26,-214),(0,-218)],1.0); p.shape(f,s,puff=44,line=2.2); p.clip(f)
    for sx in(-1,1):
        p.flat(ell(sx*31,-108,28,27),'#1E2E48',.78,6); p.flat(ell(sx*46,-52,14,26,sx*22),d,.7,6); p.flat(ell(sx*46,-78,17,7,sx*-12),'#ffffff',.35,4); p.line([(sx*10,-150),(sx*30,-157),(sx*48,-150)],d,1.8,.6)
    p.shape(smooth([(-5,-84),(0,-98),(5,-84),(10,-66),(0,-60),(-10,-66)]),s,puff=7,line=0); [p.flat(ell(sx*5,-65,3.2,3.6),'#1E2E48',.9) for sx in(-1,1)]
    p.line([(8,-206),(2,-184),(12,-172)],d,1.8,.6); p.unclip()
    for i in range(-5,6): p.shape(tube([(i*4,-226),(i*12,-206),(i*13+(-1)**i*6,-170+abs(i)*12),(i*14,-128+abs(i)*14)],15,1.5,24),H if i%2 else '#B4C8DA',puff=6,line=1.2)
    p.save()
    for m,(rx,ry,r) in dict(open=(19,14,8.5),wide=(22,22,6.5),closed=(18,0,0)).items():
        e=Part(f'{k}_eyes_{m}',-85,-165,85,-60,4); u=Part(f'{k}_pupil_{m}',-85,-165,85,-60,4) if r else None
        for sx in(-1,1):
            c=(sx*31,-108)
            if not r: e.shape(ell(*c,18,11),hx(s)*.8,puff=8,line=0); e.line([(c[0]-17,-106),(c[0],-99),(c[0]+17,-106)],'#1E2E48',3.4); continue
            e.shape(ell(*c,rx,ry),'#FFF7C8',puff=9,line=1.8,col2='#FFC84A'); u.shape(ell(*c,r),'#8A2A10',puff=4,line=1.2); u.flat(ell(c[0],c[1],r*.45),'#140608'); u.flat(ell(c[0]-2.5,c[1]-3,2.2),'#ffffff')
        e.save(); u and u.save()
    for m,q in dict(sad=[(10,-14),(28,-5),(54,8)],fear=[(10,-20),(28,-14),(54,2)],angry=[(9,10),(28,-3),(56,-12)]).items():
        b=Part(f'{k}_brows_{m}',-85,-190,85,-90,4); [b.flat(tube([(sx*a,-134+c) for a,c in q],4.5,1.5,24,5),'#5A708A',1,.3) for sx in(-1,1)]; b.save()
    for m,(w,h) in dict(closed=(17,0),open=(15,13),scared=(19,24)).items():
        b=Part(f'{k}_mouth_{m}',-60,-75,60,40,4)
        if not h: b.line([(-w,-28),(-7,-35),(7,-35),(w,-28)],'#1E2E48',3.6)
        else:
            o=smooth([(-w,-34),(0,-42),(w,-34),(w*.8,-36+h),(0,-34+h*1.25),(-w*.8,-36+h)]); b.shape(o,'#1A1020',puff=4,line=2); b.clip(o); [b.shape(poly([(x-3.5,-42),(x+3.5,-42),(x,-31)]),'#FFF9E0',puff=2,line=.8) for x in(-9,0,9)]; b.unclip()
        b.save()
    p=Part(k+'_torso',-150,-330,150,70,3)
    t=smooth([(0,-300),(26,-292),(60,-280),(98,-266),(108,-236),(84,-190),(70,-130),(46,-70),(54,-10),(66,24),(0,34),(-66,24),(-54,-10),(-46,-70),(-70,-130),(-84,-190),(-108,-236),(-98,-266),(-60,-280),(-26,-292)]); p.shape(t,s,puff=34,col2='#6E90AA')
    for sx in(-1,1):
        p.line([(sx*8,-262),(sx*50,-270),(sx*88,-256)],d,3,.7); [p.line([(sx*7,-214+i*27),(sx*36,-222+i*26),(sx*(66-i*6),-200+i*24)],d,3.2,.62) for i in range(5)]
    p.line([(0,-250),(0,-90)],d,2.4,.6); p.pleats([(-104,-262),(-50,-180),(20,-80),(50,0)],[(-62,-284),(0,-200),(50,-110),(64,-20)],5,['#5E7892','#7A94AC'],puff=7); p.save()
    p=Part(k+'_skirt',-170,-50,170,400,2.4)
    for i in range(-6,7): x=i*10; p.shape(tube([(x,-20),(x*1.5,90),(x*1.7+(-1)**i*14,200),(x*2+(-1)**i*8,300+44*((i*5)%3))],34,1.5,44,4),'#6E88A2' if i%2 else '#8CA6BE',puff=11,line=1.4,col2='#2E425C')
    p.shape(tube([(-68,-14),(0,2),(68,-14)],24,24,16),'#4E667E',puff=9); p.save()
    arm(k,s,lambda p,kk,w:None,w=.66)
def boy():
    s=devi.use('#F2B68C'); H='#241622'; p=Part('boy_head',-140,-330,140,90,3.2); devi.soft_head(p,s,H,'#C87A5A',ear=False,j=1.06)
    for i in range(-5,6): p.shape(tube([(i*4,-222),(i*13,-232+abs(i)*2),(i*15,-196+abs(i)*7),(i*14+7,-166+abs(i)*6)],22,3,24,3),H,puff=8,line=1.2)
    p.save(); devi.soft_faces('boy',s,iris='#4A2410',eye=('open','closed','wide'),bro=('calm','fear'),mo=('closed','open'))
    join('boy',s,'#D8342E')
    p=Part('boy_bed',-420,-190,420,330,2.2)
    p.shape(smooth([(-300,-180),(-60,-170),(60,-170),(300,-180),(330,-60),(300,60),(-300,60),(-330,-60)]),'#F4ECFF',puff=40,col2='#A89AD0')
    p.save()
    p=Part('boy_quilt',-420,-120,420,420,2.2); q=smooth([(-60,-34),(0,-26),(60,-34),(130,-10),(200,70),(330,130),(400,240),(410,400),(-410,400),(-400,240),(-330,130),(-200,70),(-130,-10)]); p.shape(q,'#4A6AD8',puff=60,col2='#2A2A88'); p.clip(q)
    for i in range(-7,8): p.line([(i*16,-30),(i*34,120),(i*60,420)],'#1E2A78',2.4,.6)
    for y in range(40,420,62): p.line([(-420,y+60),(0,y),(420,y+60)],'#1E2A78',2.4,.6)
    for i in range(-6,7):
        for j in range(6): p.shape(ell(i*56+28*(j%2),40+j*66+abs(i)*9,8),'#FFD25A',puff=4,line=1)
    p.unclip(); p.shape(tube([(-140,-6),(-60,-30),(0,-22),(60,-30),(140,-6)],36,36,30),'#EAE4FF',puff=14,col2='#A89AD0'); p.save()
    p=Part('boy_fist',-40,-40,40,40,3.4); p.shape(ell(0,4,22,17),s,puff=11,line=1.9); [p.shape(ell(-15+i*10,-6,6.4,11),s,puff=5,line=1.5) for i in range(4)]; p.save()
J=dict(hanu=hanuman,tulsi=tulsidas,budh=old,pret=preta,boy=boy)
if __name__=='__main__': J[sys.argv[1]](); flush('c3_'+sys.argv[1])
