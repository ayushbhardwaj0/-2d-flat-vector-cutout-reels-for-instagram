"""quick neutral pose compositor"""
import sys,json,math,skia; from puff import OUT
def comp(items,fn,W=900,H=1300,ox=450,oy=760,S=1.0,bg=0xFF6A3A9A):
    M={}; import glob
    for f in glob.glob(OUT+'/_*.json'): M.update(json.load(open(f)))
    sf=skia.Surface(W,H); c=sf.getCanvas(); c.clear(bg); c.translate(ox,oy); c.scale(S,S)
    for n,x,y,r,*fx in items:
        m=M[n]; im=skia.Image.open(f'{OUT}/{n}.png'); c.save(); c.translate(x,y); c.rotate(r); 
        if fx: c.scale(fx[0],1)
        c.drawImageRect(im,skia.Rect.MakeXYWH(m['x'],m['y'],m['w'],m['h']),skia.SamplingOptions(skia.FilterMode.kLinear,skia.MipmapMode.kLinear)); c.restore()
    sf.makeImageSnapshot().save(fn)
def body(k,hand=('open','fist'),face=None,back=[],pre=[],post=[],a=(38,60)):
    I=list(back); 
    for sx in(-1,1): I+=[(k+'_shin',sx*62,182,-sx*2,-sx),]
    for sx in(-1,1): I+=[(k+'_thigh',sx*40,0,-sx*8,-sx)]
    I+=[(k+'_torso',0,0,0)]+pre
    for sx,h in zip((-1,1),hand):
        t=-sx*a[0]*math.pi/180; x,y=sx*104,-248; ex=x-math.sin(t)*130; ey=y+math.cos(t)*130; I+=[(f'{k}_farm_{h}',ex,ey,-sx*(a[0]+a[1]),sx),(k+'_uarm',x,y,-sx*a[0],sx)]
    I+=[(n,0,-292,0) for n in (face or [])]+post; return I
