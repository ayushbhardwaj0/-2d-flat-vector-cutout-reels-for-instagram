"""Puffy cut-out art engine: every shape gets inflated 3D shading, an ink outline and fine texture."""
import skia, numpy as np, json, os, math
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as gf, zoom
OUT=os.path.join(os.path.dirname(__file__),'..','web','parts'); META={}
rng=np.random.default_rng(7)
def hx(c):
    if isinstance(c,str): c=c.lstrip('#'); return np.array([int(c[i:i+2],16) for i in (0,2,4)],float)/255
    return np.array(c,float)
def mix(a,b,t): return hx(a)*(1-t)+hx(b)*t
def smooth(pts,closed=True,k=1.0):
    p=skia.Path(); n=len(pts); p.moveTo(*pts[0])
    for i in range(n if closed else n-1):
        g=(lambda j:pts[j%n]) if closed else (lambda j:pts[min(max(j,0),n-1)])
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2); s=k/6
        p.cubicTo(b[0]+(c[0]-a[0])*s,b[1]+(c[1]-a[1])*s,c[0]-(d[0]-b[0])*s,c[1]-(d[1]-b[1])*s,c[0],c[1])
    if closed:p.close()
    return p
def sym(h,k=1.0): return smooth(h+[(-x,y) for x,y in reversed(h) if abs(x)>1e-6],k=k)
def ell(x,y,rx,ry=None,rot=0):
    ry=ry or rx; p=skia.Path(); p.addOval(skia.Rect.MakeLTRB(-rx,-ry,rx,ry)); m=skia.Matrix(); m.setRotate(rot); m.postTranslate(x,y); p.transform(m); return p
def poly(pts):
    p=skia.Path(); p.moveTo(*pts[0]); [p.lineTo(*q) for q in pts[1:]]; p.close(); return p
def svg(s): return skia.ParsePath.FromSVGString(s) if hasattr(skia.ParsePath,'FromSVGString') else skia.Path()
def spline(pts,n=60):
    m=skia.PathMeasure(smooth(pts,False,1.0),False); L=m.getLength(); o=[]
    for i in range(n+1):
        a,t=m.getPosTan(L*i/n); o.append((a.x(),a.y(),t.x(),t.y()))
    return o
def tube(pts,w0,w1,n=40,bulge=0):
    s=spline(pts,n); L=[];R=[]
    for i,(x,y,tx,ty) in enumerate(s):
        t=i/n; w=(w0*(1-t)+w1*t+bulge*math.sin(math.pi*t))/2; L.append((x-ty*w,y+tx*w)); R.append((x+ty*w,y-tx*w))
    return poly(L+R[::-1])
SOFT=set()  # skins drawn with soft light, no grain and a gentle outline (see devi.py)
class Part:
    def __init__(s,name,l,t,r,b,sc=2.5):
        s.name,s.l,s.t,s.sc=name,l,t,sc; s.W=int((r-l)*sc); s.H=int((b-t)*sc)
        s.surf=skia.Surface(s.W,s.H); s.c=s.surf.getCanvas(); s.c.scale(sc,sc); s.c.translate(-l,-t); s.clips=0
    def mask(s,path):
        b=path.getBounds(); sc=s.sc
        x0=max(0,int((b.left()-s.l)*sc)-3); y0=max(0,int((b.top()-s.t)*sc)-3)
        x1=min(s.W,int((b.right()-s.l)*sc)+4); y1=min(s.H,int((b.bottom()-s.t)*sc)+4)
        if x1-x0<2 or y1-y0<2: return None
        sf=skia.Surface(x1-x0,y1-y0); c=sf.getCanvas(); c.translate(-x0,-y0); c.scale(sc,sc); c.translate(-s.l,-s.t)
        c.drawPath(path,skia.Paint(AntiAlias=True,Color=0xFFFFFFFF)); return x0,y0,sf.toarray()[...,3].astype(np.float32)/255
    def blit(s,rgb,a,x0,y0):
        im=np.zeros(a.shape+(4,),np.uint8); im[...,:3]=np.clip(rgb,0,1)*255; im[...,3]=np.clip(a,0,1)*255
        img=skia.Image.fromarray(np.ascontiguousarray(im),colorType=skia.kRGBA_8888_ColorType)
        s.c.save(); s.c.resetMatrix(); s.c.drawImage(img,x0,y0); s.c.restore()
    def shape(s,path,col,puff=14,line=2.4,ink=None,col2=None,ang=90,spec=.35,grain=.03,depth=1.0,alpha=1):
        """col->col2 gradient, puff = inflate radius in units"""
        if isinstance(col,str) and col in SOFT: depth*=.5; grain=0; spec*=.5; ink=hx(col)*np.array([.52,.27,.27]) if ink is None else ink
        m=s.mask(path)
        if m is None: return path
        x0,y0,a=m; h,w=a.shape; r=max(1.5,puff*s.sc); f=max(1,int(max(h,w)/650)); al=a[::f,::f]; rr=r/f
        d=np.minimum(edt(np.pad(al>.5,1))[1:-1,1:-1]/rr,1); H=np.sqrt(np.maximum(0,1-(1-d)**2)); H=gf(H,max(.7,rr*.16))
        gy,gx=np.gradient(H*rr*.85); nz=1/np.sqrt(1+gx*gx+gy*gy); L=np.array([-.48,-.66,.58])
        dif=(-gx*L[0]-gy*L[1]+L[2])*nz; sp=np.maximum(0,dif)**18
        if f>1:
            dif=zoom(dif,f,order=1)[:h,:w]; sp=zoom(sp,f,order=1)[:h,:w]
            dif=np.pad(dif,((0,h-dif.shape[0]),(0,w-dif.shape[1])),mode='edge'); sp=np.pad(sp,((0,h-sp.shape[0]),(0,w-sp.shape[1])),mode='edge')
        c1=hx(col); yy,xx=np.mgrid[0:h,0:w]
        if col2 is not None:
            t=((xx/w-.5)*math.cos(math.radians(ang))+(yy/h-.5)*math.sin(math.radians(ang)))+.5; t=np.clip(t,0,1)[...,None]; base=c1*(1-t)+hx(col2)*t
        else: base=np.broadcast_to(c1,(h,w,3)).copy()
        k=np.clip((dif-L[2])*depth,-1,1)[...,None]
        sh=base*np.array([.42,.30,.46]); hi=base+(1-base)*np.array([.62,.58,.5])
        rgb=np.where(k<0,base+(sh-base)*np.minimum(1,-k*1.15),base+(hi-base)*np.minimum(1,k*1.25))
        rgb=rgb+sp[...,None]*spec*.55
        if grain:
            g=gf(rng.standard_normal((h//2+2,w//2+2)),(2.2,.7)); g=zoom(g/g.std(),2,order=1)[:h,:w]; rgb=rgb*(1+grain*g[...,None])
        s.blit(rgb,a*alpha,x0,y0)
        if line: s.stroke(path,ink if ink is not None else c1*np.array([.24,.14,.24]),line)
        return path
    def stroke(s,path,col,w=2,alpha=1,blur=0,cap=True):
        c=hx(col); p=skia.Paint(AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=w,Color4f=skia.Color4f(*np.clip(c,0,1),alpha),StrokeJoin=skia.Paint.kRound_Join)
        if cap:p.setStrokeCap(skia.Paint.kRound_Cap)
        if blur:p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,blur))
        s.c.drawPath(path,p)
    def line(s,pts,col,w=2,alpha=1,blur=0): s.stroke(smooth(pts,False,1.0),col,w,alpha,blur)
    def taper(s,pts,w0,w1,col,n=24,bulge=0): s.flat(tube(pts,w0,w1,n,bulge),col)
    def flat(s,path,col,alpha=1,blur=0,add=False):
        c=hx(col); p=skia.Paint(AntiAlias=True,Color4f=skia.Color4f(*np.clip(c,0,1),alpha))
        if blur:p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,blur))
        if add:p.setBlendMode(skia.BlendMode.kPlus)
        s.c.drawPath(path,p)
    def clip(s,path): s.c.save(); s.c.clipPath(path,True)
    def unclip(s): s.c.restore()
    # --- ornaments
    def gem(s,x,y,r,col='#D3162A',rim='#E9B23C',ry=None):
        ry=ry or r; s.shape(ell(x,y,r*1.42,ry*1.42),rim,puff=r*.5,line=1.4,grain=0)
        s.shape(ell(x,y,r,ry),col,puff=r*.9,line=1.1,spec=.9,grain=0); s.flat(ell(x-r*.33,y-ry*.38,r*.27,ry*.2,-25),'#ffffff',.9)
    def beads(s,pts,r,col,gap=1.9,cols=None,line=1.2,r1=None):
        path=smooth(pts,False,1.0); m=skia.PathMeasure(path,False); L=m.getLength(); n=max(2,int(L/(r*gap)))
        for i in range(n+1):
            a,_=m.getPosTan(L*i/n); rr=r if r1 is None else r+(r1-r)*abs(math.sin(math.pi*i/n))
            s.shape(ell(a.x(),a.y(),rr),cols[i%len(cols)] if cols else col,puff=rr*.9,line=line,spec=.8,grain=0)
    def hatch(s,path,col,n=40,w=.7,alpha=.35,ang=80,ln=26,curve=5):
        b=path.getBounds(); s.clip(path); ca,sa=math.cos(math.radians(ang)),math.sin(math.radians(ang))
        for _ in range(n):
            x=rng.uniform(b.left(),b.right()); y=rng.uniform(b.top(),b.bottom()); l=ln*rng.uniform(.5,1.3); c=rng.uniform(-curve,curve)
            s.line([(x,y),(x+ca*l/2+c,y+sa*l/2),(x+ca*l,y+sa*l)],col,w,alpha*rng.uniform(.5,1))
        s.unclip()
    def pleats(s,A,B,n,cols,puff=None,line=1.8,k=1.0,trim=None,wave=0):
        """cloth: strips between left edge curve A and right edge curve B (same length point lists, top->bottom)"""
        for i in range(n):
            t0,t1=i/n,(i+1)/n; l=[(a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0) for a,b in zip(A,B)]; r=[(a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1) for a,b in zip(A,B)]
            r=r[:-1]+[(r[-1][0],r[-1][1]+(wave if i%2 else -wave*0))]
            sl=spline(l,14); sr=spline(r,14); p=poly([(x,y) for x,y,_,_ in sl]+[(x,y) for x,y,_,_ in sr][::-1])
            w=abs(r[len(r)//2][0]-l[len(l)//2][0]); s.shape(p,cols[i%len(cols)],puff=puff or max(3,w*.55),line=line,depth=1.1)
            if trim: s.shape(tube([(l[-1][0],l[-1][1]-4),(r[-1][0],r[-1][1]-4)],9,9,4),trim,puff=4,line=1.2)
    def tuft(s,x,y,ang,L,w,col,col2=None,curl=10,line=1.8,puff=None):
        a=math.radians(ang); ca,sa=math.cos(a),math.sin(a); nx,ny=-sa,ca
        P=lambda u,v:(x+ca*u*L+nx*v,y+sa*u*L+ny*v)
        p=poly([(q[0],q[1]) for q in spline([P(0,-w/2),P(.35,-w*.6+curl*.2),P(.75,-w*.25+curl*.7),P(1,curl)],14)]+[(q[0],q[1]) for q in spline([P(1,curl),P(.7,w*.38+curl*.6),P(.35,w*.6+curl*.2),P(0,w/2)],14)])
        s.shape(p,col,puff=puff or w*.45,line=line,col2=col2,ang=ang,spec=.25)
        s.line([P(.12,0),P(.5,curl*.3),P(.85,curl*.8)],hx(col)*.45,.9,.6)
    def save(s):
        a=s.surf.toarray(colorType=skia.kRGBA_8888_ColorType); ys,xs=np.where(a[...,3]>2)
        x0,x1,y0,y1=max(0,xs.min()-4),min(s.W,xs.max()+5),max(0,ys.min()-4),min(s.H,ys.max()+5); a=np.ascontiguousarray(a[y0:y1,x0:x1])
        skia.Image.fromarray(a,colorType=skia.kRGBA_8888_ColorType).save(f'{OUT}/{s.name}.png')
        META[s.name]=dict(x=s.l+x0/s.sc,y=s.t+y0/s.sc,w=(x1-x0)/s.sc,h=(y1-y0)/s.sc)
def flush(tag): json.dump(META,open(f'{OUT}/_{tag}.json','w'))
