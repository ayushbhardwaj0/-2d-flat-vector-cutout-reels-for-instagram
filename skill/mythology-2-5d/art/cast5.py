"""Fifth cast (Kamakhya reel): King Naranarayan, the priest Kendukalai, the dancing shadow form of Maa, aarti thali, bell, ghungroo, tear, offering basket."""
from body import *
import devi, puff, sys
from cast import crown,curls,beard,male_torso,dhoti,GOLD2
from cast2 import bun,tilak,join,devi_body
def moods(k,s,brow,iris,lip,yb=-138):
    for m in('open','closed','wide','half','tiny'): devi.eyes(f'{k}_eyes_{m}',m,y=-110,x=31,w=24,iris=iris,lid=hx(s)*.84,sc=4,lash=False)
    B=dict(calm=[(12,-2),(27,-8),(43,-8),(58,1)],angry=[(9,8),(26,0),(42,-8),(58,-6)],fear=[(10,-11),(26,-11),(42,-5),(56,6)],sad=[(9,-9),(25,-6),(41,1),(56,10)])
    for m,q in {**B,'curious':None}.items():
        b=Part(f'{k}_brows_{m}',-85,-190,85,-95,4)
        for sx in(-1,1):
            v=q or ([(12,-12),(27,-19),(43,-18),(58,-6)] if sx>0 else B['calm']); b.flat(tube([(sx*a,yb+c) for a,c in v],4.4,1.6,28,4.6),brow,.97,.3)
        if m in('angry','fear'): [b.line([(x,yb-18),(x*1.25,yb-4)],hx(s)*.6,1.6,.6) for x in((-5,5) if m=='angry' else ())]; m=='fear' and [b.line([(-16,yb-22-j*7),(0,yb-19-j*7),(16,yb-22-j*7)],hx(s)*.62,1.4,.55) for j in(0,1)]
        b.save()
    for m in('closed','open','shout','scared','smile','sad','cry'): devi.mouth(f'{k}_mouth_{m}',m,lip,y=-40,sc=4)
def mus(p,H,w=1.0):
    for sx in(-1,1):
        p.shape(tube([(sx*1,-57),(sx*14,-59),(sx*28,-52),(sx*42,-54),(sx*50,-66)],11*w,2.5,24,3),H,puff=5,line=1.4); [p.line([(sx*3,-57+j*3),(sx*20,-56+j*3),(sx*38,-54+j)],mix(H,'#ffffff',.3),1,.5) for j in(-1,0,1)]
def king():
    k='raja'; s=devi.use('#E8AC7C'); H='#1E1420'; M='#8E1B3A'
    p=Part(k+'_head',-150,-420,150,80,3.2); curls(p,H,lo=-150,hi=0,n=8,w=18); devi.soft_head(p,s,H,'#C4714A',j=1.04)
    for i in range(-5,6): p.flat(ell(i*6,-14-abs(i)*1.4,5,4),'#6a4a48',.10,2)
    mus(p,H)
    # wrapped royal turban with a jewelled band and a feather plume
    p.shape(smooth([(-84,-172),(-92,-214),(-62,-262),(0,-282),(62,-262),(92,-214),(84,-172),(44,-200),(0,-208),(-44,-200)]),M,puff=30,col2='#5E0F28')
    for j,(a,b) in enumerate((((-86,-190),(40,-268)),((-80,-218),(8,-278)),((86,-190),(-40,-268)),((80,-218),(-8,-278)))):
        mx=(a[0]+b[0])/2; p.shape(tube([a,(mx,(a[1]+b[1])/2-10),b],17,13),('#B8294E','#D64468')[j%2],puff=8,line=1.5); p.line([a,(mx,(a[1]+b[1])/2-10),b],GOLD,2,.8)
    p.shape(tube([(-84,-170),(-44,-196),(0,-206),(44,-196),(84,-170)],25,25),GOLD,puff=10,col2=GOLD2); p.beads([(-84,-157),(-44,-183),(0,-192),(44,-183),(84,-157)],4.2,PEARL)
    for x in(-62,-34,34,62): p.gem(x,-201+abs(x)*.36,6,(EMER,RUBY)[abs(x)>40])
    for i,(dx,l) in enumerate(((-16,96),(16,96),(0,122))):
        q=[(dx*.3,-236),(dx*1.1,-236-l*.5),(dx*2.0,-236-l)]; p.shape(tube(q,8,26,24,6),'#FFF6E4',puff=7,line=1.6,col2='#E8D2B8'); p.line(q,'#C99A5A',1.6,.8); p.shape(ell(q[2][0],q[2][1]+8,8,11),'#2F8F7A',puff=5,line=1.2); p.gem(q[2][0],q[2][1]+8,4,SAPH)
    p.shape(sym([(0,-262),(17,-236),(20,-212),(0,-190)]),GOLD,puff=9,col2=GOLD2); p.gem(0,-220,11,EMER,ry=14)
    p.shape(sym([(0,-160),(4,-150),(0,-134)]),RUBY,puff=3,line=.8); p.save()
    moods(k,s,H,'#5A2E14','#B8566A')
    male_torso(k,s,['#A8234A','#C23A5E'],'#F2B63A',EMER,robe=True); 
    def slv(p,w,m):
        gold_bands(EMER)(p,w,m)
        if w=='u':
            p.shape(smooth([(-29,-20),(0,-36),(31,-18),(31,34),(26,72),(0,80),(-25,72),(-31,34)]),'#B42C52',puff=16,col2='#7E1636'); p.shape(tube([(-26,72),(0,79),(26,72)],13,13),GOLD,puff=5); [p.shape(ell(x,y,3.4),GOLD,puff=2,line=.8) for x,y in((-12,0),(12,2),(0,26),(-13,46),(13,48))]
    arm(k,s,slv); leg(k,s,None,['#FFF3DC','#FFFFFF']); robe(k,['#A8234A','#C23A5E'],'#F2B63A',EMER)
    join(k,'#E8AC7C')
    for x in('',): pass
def robe(k,C,sash,gem):      # knee-long royal robe
    p=Part(k+'_skirt',-150,-50,150,250,3)
    p.pleats([(-80,-12),(-98,90),(-112,186)],[(80,-12),(98,90),(112,186)],11,C,trim=GOLD,wave=5)
    for i in range(44): y=rng.uniform(26,170); w=74+y*.18; p.shape(ell(rng.uniform(-w,w),y,3.3),GOLD,puff=2,line=.8)
    p.pleats([(-17,0),(-20,100),(-22,214)],[(17,0),(20,100),(22,214)],4,[sash,mix(sash,'#ffffff',.2)],trim='#A8234A',wave=6)
    p.shape(tube([(-84,-14),(0,3),(84,-14)],34,34,20),GOLD,puff=13,col2=GOLD2); p.beads([(-84,3),(0,20),(84,3)],4,PEARL); [p.gem(x,-3-abs(x)*.12,5.4,(EMER,RUBY)[abs(x)>40]) for x in(-62,-34,34,62)]; p.gem(0,2,11,gem); p.save()
def priest():
    k='puj'; s=devi.use('#D99A6A'); H='#E9E3DA'; C=['#FFF4E2','#FFFFFF']; R='#C8242E'
    p=Part(k+'_head',-150,-330,150,140,3.2); curls(p,H,lo=-140,hi=26,n=7,w=18); devi.soft_head(p,s,H,'#B8683E',ear=False)
    bun(p,H,R); beard(p,H,True,False); mus(p,H,1.15)
    for i in range(-3,4): p.tuft(i*8,-6-abs(i)*5,90-i*6,62-abs(i)*7,15,H,curl=(-1)**i*3,line=1.3)
    p.shape(sym([(0,-186),(8,-170),(7,-142),(0,-130)]),R,puff=4,line=.9); [p.line([(-30,y),(0,y+3),(30,y)],'#FFE9A8',3,.9) for y in(-160,-170)]
    for sx in(-1,1): p.line([(sx*50,-104),(sx*60,-100)],hx(s)*.6,1.3,.7); p.line([(sx*50,-100),(sx*58,-93)],hx(s)*.6,1.3,.7)
    p.save(); moods(k,s,'#B8AEA2','#5A3216','#B8566A')
    p=Part(k+'_torso',-170,-330,170,60,3)
    t=smooth([(0,-300),(34,-294),(70,-282),(110,-266),(118,-232),(100,-186),(86,-110),(80,-40),(84,20),(0,30),(-84,20),(-80,-40),(-86,-110),(-100,-186),(-118,-232),(-110,-266),(-70,-282),(-34,-294)]); p.shape(t,s,puff=42)
    d=hx(s)*.6
    for sx in(-1,1): p.line([(sx*8,-186),(sx*42,-176),(sx*78,-196)],d,1.8,.5)
    p.line([(62,-284),(20,-170),(-50,-60),(-82,-20)],'#FFF6D8',3.4)
    p.pleats([(-118,-264),(-96,-150),(-88,-40),(-86,24)],[(-54,-288),(0,-170),(40,-60),(60,24)],8,['#E23A34','#F05A48'],puff=9); p.line([(-54,-288),(0,-170),(40,-60),(60,24)],GOLD,6)
    p.beads([(-56,-282),(-40,-190),(0,-140),(40,-190),(56,-282)],8,'#E8361E'); p.beads([(-48,-284),(-30,-226),(0,-200),(30,-226),(48,-284)],6,'#7A3A1C'); p.save()
    arm(k,'#D99A6A',rudra_bands); leg(k,s,None,C,trim=R,anklet='rudra',long=True); dhoti(k,C,belt=R,gem=GOLD,sash=R); join(k,'#D99A6A','#7A3A1C')
def shadow():                # only ever shown as a flat silhouette of light and shade
    k='chhaya'; s=devi.use('#FFD0A0'); H='#2A1424'
    p=Part(k+'_hairL',-120,-240,120,330,2.2); [p.shape(tube([(sx*30,-150),(sx*62,-60),(sx*(70+j*9),60),(sx*(58+j*16),190+j*26)],24,5),H,puff=8) for sx in(-1,1) for j in(0,)]; p.shape(tube([(0,-60),(0,120),(0,300)],38,9),H,puff=8); p.save()
    p=Part(k+'_head',-140,-420,140,60,3); devi.soft_head(p,s,H,'#C87A5A'); crown(p,h=1.05); p.save()
    devi_body(k,s,['#C8203A','#E8485A'],'#8E1B3A',RUBY,panel=['#E8A92E','#FFD56A'])
    p=Part(k+'_pallu',-60,-20,190,470,2.2); p.pleats([(-16,0),(-20,170),(20,430)],[(16,0),(62,180),(160,390)],7,['#C8203A','#E8485A'],trim=GOLD,wave=9); p.save()
def props():
    p=Part('thali',-100,-60,100,60,3.2); p.shape(ell(0,10,92,26),GOLD,puff=14,col2=GOLD2); p.shape(ell(0,4,78,17),'#C98A22',puff=6,line=1.4)
    for i in range(9): a=i*math.pi*2/9; p.shape(ell(math.cos(a)*62,6+math.sin(a)*12,8,6),('#E8361E','#FF9A2C','#FFD24A')[i%3],puff=4,line=1)
    p.shape(smooth([(-26,-14),(26,-14),(17,6),(0,10),(-17,6)]),'#D8702A',puff=8,col2='#8E3A14'); p.shape(ell(0,-14,25,6),'#F2A24A',puff=3,line=1.2); p.save()
    p=Part('ghanti',-40,-20,40,120,3.4); p.shape(tube([(0,-10),(0,44)],9,9),GOLD,puff=4); [p.shape(ell(0,y,9,5),GOLD,puff=4) for y in(4,20,36)]
    p.shape(smooth([(-9,42),(9,42),(20,66),(26,96),(32,106),(-32,106),(-26,96),(-20,66)],k=.8),GOLD,puff=14,col2=GOLD2); p.shape(ell(0,107,32,6),'#B8781A',puff=3,line=1.3); p.shape(ell(0,112,7),'#8A5A14',puff=4,line=1.2); p.save()
    p=Part('ghunghru',-150,-70,150,90,3.4); p.shape(tube([(-128,-26),(-70,8),(0,20),(70,8),(128,-26)],34,34),'#9E1B34',puff=10,col2='#5E0F20')
    for r in range(3):
        for i in range(13):
            u=(i+(r%2)*.5-6)/6.4
            if abs(u)>1: continue
            x=u*126; y=20-46*u*u-10+r*21; p.shape(ell(x,y,10.5),GOLD,puff=9,col2=GOLD2,line=1.4); p.line([(x-6,y+3),(x+6,y+3)],'#5A2A08',1.8); p.flat(ell(x-3,y-4,2.6),'#ffffff',.8)
    p.save()
    p=Part('aansu',-10,-16,10,12,6); p.shape(smooth([(0,-13),(5,0),(4.5,6),(0,9),(-4.5,6),(-5,0)],k=.9),'#BFE8FF',puff=5,line=.9,grain=0); p.flat(ell(-1.6,2,1.5,2.6),'#ffffff',.95); p.save()
    p=Part('bhent',-130,-110,130,70,3); p.shape(smooth([(-100,-10),(100,-10),(78,46),(0,58),(-78,46)]),'#C98A3A',puff=16,col2='#8A5420')
    for j in range(3): p.line([(-94+j*9,4+j*14),(0,14+j*14),(94-j*9,4+j*14)],'#6A3A12',2,.7)
    p.shape(ell(-46,-28,30,28),'#8A5A2E',puff=16,col2='#5A3216'); p.shape(ell(40,-24,34,22),'#D8243A',puff=12); p.shape(tube([(-104,-12),(0,0),(104,-12)],14,14),'#E0A850',puff=6)
    for i in range(11): p.shape(ell(-80+i*16,-20+(i%2)*7-(3-abs(i-5)*.6)*4,12),('#E8361E','#FF9A2C','#FFD24A')[i%3],puff=7,line=1.2)
    p.save()
J=dict(king=king,priest=priest,shadow=shadow,props=props)
if __name__=='__main__': J[sys.argv[1]](); flush('c5_'+sys.argv[1])
