/* renderer, camera, shot helpers and the Mahadev rig */
import * as T from 'three'; import * as K from './kit.js'; import * as W from './worlds.js';
const {V,C,cl,mix,ss,eo,ei,back,spring,rnd}=K; export const Q=new URLSearchParams(location.search); export const w=+Q.get('w')||1080,h=w*16/9;
export const cv=document.getElementById('c');
export const R=new T.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setPixelRatio(1);R.setSize(w,h,false);R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;
export const sp=(a,b,t)=>V(mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t));
export const cam=new T.PerspectiveCamera(35,9/16,.1,1500); export const look=(p,t,f=35,roll=0)=>{cam.position.copy(p);cam.fov=f;cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(t);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
export const nz=(t,s)=>Math.sin(t*1.7+s)*.5+Math.sin(t*2.9+s*2.3)*.3+Math.sin(t*.8+s*4.1)*.4;
export const shake=(t,a)=>[Math.sin(t*71)*a+Math.sin(t*43+1)*a*.6,Math.cos(t*67)*a+Math.sin(t*51+2)*a*.6];
export const mk=()=>({bg:new T.Scene(),fg:new T.Scene()});
/* camera key helper: smooth, never fully still */
export const kf=(t,ks)=>{let i=0;while(i<ks.length-2&&t>ks[i+1][0])i++;const a=ks[i],b=ks[i+1],k=ss(a[0],b[0],t);return a.slice(1).map((v,j)=>Array.isArray(v)?v.map((q,n)=>mix(q,b[j+1][n],k)):mix(v,b[j+1],k))};
export const drive=(t,ks,amp=.12)=>{const[p,l,f,r]=kf(t,ks);look(V(p[0]+nz(t,1)*amp,p[1]+nz(t,5)*amp*.6,p[2]),V(l[0]+nz(t,9)*amp*.4,l[1]+nz(t,3)*amp*.3,l[2]),f||35,r||0)};
export const shivaOpt={halo:'halo_shiva',haloY:-420,scarf:true,four:true,items:(P,a)=>{if(a.id=='br'){a.hold.rotation.z=0;return P.part('trishul',a.hold)}if(a.id=='l'){const m=P.part('cup',a.hold,{y:-32});return m}}};
export function mkShiva(s,o={}){const P=K.human('shiva',s,o.order||2,{...shivaOpt,...o});const cup=P.arms[0].item;P.cup=cup;P.halo.visible=!!o.halo;P.tri=P.back&&P.back[1].item;if(P.tri)P.tri.position.y+=.2;P.cg=K.glow(s,'#1f9a52',{order:P.order+190});P.cg.visible=false;
 P.legSt=o.st??18;P.std=t=>{P.idle(t,{stance:P.legSt});if(P.back){P.back[0].pose(62+Math.sin(t*1.9)*4,28+Math.sin(t*2.3)*7,'open');P.back[1].pose(66+Math.sin(t*1.7)*3,42+Math.sin(t*1.7)*-3,'fist');const b=P.back[1];b.hold.rotation.z=-(b.u.rotation.z+b.f.rotation.z)-.08+Math.sin(t*1.4)*.03}};return P}
export const wp=new T.Vector3(); export const at=(o,j,dx=0,dy=0)=>{j.updateWorldMatrix(true,false);j.getWorldPosition(wp);o.position.set(wp.x+dx,wp.y+dy,wp.z+.3)};
/* two-bone IK: put the hold point of arm A (e.g. P.arms[0]) on world x,y. k = blend 0..1, tilt = wrist tilt. Call after pose(). */
export function reach(P,A,x,y,k=1,tilt=0,l1=1.28,l2=1.42){const o=new T.Vector3();A.u.updateWorldMatrix(true,false);A.u.getWorldPosition(o);const dx=x-o.x,dy=y-o.y,D=cl(Math.hypot(dx,dy),.3,l1+l2-.02),bs=Math.atan2(dx,-dy),A1=Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1)),E=Math.PI-Math.acos(cl((l1*l1+l2*l2-D*D)/(2*l1*l2),-1,1)),pr=P.hip.rotation.z+P.chest.rotation.z;A.u.rotation.z=mix(A.u.rotation.z,bs-A1-pr,k);A.f.rotation.z=mix(A.f.rotation.z,E,k);A.hold.rotation.z=-(A.u.rotation.z+A.f.rotation.z)-tilt*k}

/* ---- people helpers ---- */
/* pranam: joined palms on the chest. k 0..1 blends from the current pose */
export const nam=(P,k=1,hy=1.62)=>{if(!P.jn&&K.META[P.k+'_join']){P.jn=P.part(P.k+'_join',P.joint(P.chest,0,-hy*100-18,.4))}if(P.jn)P.jn.visible=k>.9;P.arms.forEach(a=>{const sx=a.sx,dx=sx*(.42-1.02),dy=hy-.22-2.46,l1=1.28,l2=1.28,D=cl(Math.hypot(dx,dy),.3,2.5),bs=Math.atan2(dx,-dy),A1=Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1)),E=Math.PI-Math.acos(cl((l1*l1+l2*l2-D*D)/(2*l1*l2),-1,1));a.pf.open.visible=k<=.9;a.pf.fist.visible=k>.9;a.u.rotation.z=mix(a.u.rotation.z,bs+sx*A1,k);a.f.rotation.z=mix(a.f.rotation.z,-sx*E,k)})};
export const upright=(a,r=0)=>{a.hold.rotation.z=-(a.u.rotation.z+a.f.rotation.z)+r};
export const say=(t,on=true)=>on&&Math.sin(t*19)+.6*Math.sin(t*11.3)>-.1?'open':'closed';
export const items=m=>(P,a)=>m[a.id]&&P.part(m[a.id],a.hold);
/* brahma | vishnu | shiva | datta, standing, blessing, items upright. P.go(t) every frame, P.go(t,{talk,eye}) */
export function god(s,k,order,x=0,z=0,o={}){let P;const H={brahma:'halo_red',vishnu:'halo_blue',datta:'halo_deva'}[k];
 if(k=='shiva'){P=mkShiva(s,{halo:'halo_shiva',order,...o});P.cup.visible=false}
 else P=K.human(k,s,order,{halo:H,...(k=='datta'?{six:true,sides:['brahma','shiva'],sideX:88,items:items({b0:'shankh',b1:'chakra',b2:'damruh',b3:'trishul',l:'mala',r:'kamandal'})}:{four:true,...(k=='brahma'?{sides:['brahma','brahma'],items:items({bl:'veda',br:'padma'})}:{items:items({bl:'shankh',br:'chakra'})})}),...o});
 if(P.halo&&k!='shiva')P.halo.scale.setScalar(k=='datta'?1.5:1.25);P.root.position.set(x,0,z);
 P.go=(t,q={})=>{if(k=='shiva')P.std(t);else P.idle(t,{stance:q.stance??13});const w=Math.sin(t*2+order);
  if(k=='datta'){P.back[0].pose(118+w*2,22,'fist');P.back[1].pose(118-w*2,22,'fist');P.back[2].pose(78-w*2,38,'fist');P.back[3].pose(78+w*2,38,'fist');P.back.forEach(a=>upright(a))}else if(k!='shiva'){P.back.forEach(a=>{a.pose(74+w*3,44,'fist');upright(a)})}
  P.arms[0].pose(30+w*2,98+w*3,'open');if(k=='datta'){P.arms[0].item.visible=true;P.arms[1].pose(26,34-w*3,'fist');upright(P.arms[0]);upright(P.arms[1])}else P.arms[1].pose(24,40-w*3,'open');
  P.expr(q.eye||'open','calm',q.talk?say(t):'closed',0,t)};return P}
export const DEVI={anas:null,laks:'halo_parv',saras:'halo_blue',parv:'halo_parv'};
export const devi=(s,k,order,x=0,z=0,o={})=>{const P=K.human(k,s,order,{...(DEVI[k]?{halo:DEVI[k]}:{}),skirtOnly:true,...o});P.root.position.set(x,0,z);return P};
export const beam=(s,c=[1.7,1.15,.4])=>K.fx(s,`void main(){float d=abs(vU.x-.5)*2.;float g=pow(max(0.,1.-d),1.4)*(.7+.5*fb3(vec2(vU.x*22.,uT*3.)))*smoothstep(0.,.05,vU.y);gl_FragColor=vec4(vec3(${c.map(v=>v.toFixed(2)).join(',')})*g*uA,g*uA*.7);}`,{},{add:false,order:9000});

/* ---- story props (first used in the Dattatreya reel) ---- */
export const babies=(s,o=5,sc=.8)=>['babyb','babyv','babys'].map((k,i)=>K.baby(k,s.fg,o+i,sc));
/* hanging cradle with three infants: Q.G is the group (hang point), Q.B the infants, Q.b/Q.f back and front */
export const cradle=(s,o=6)=>{const G=new T.Group();s.fg.add(G);const b=new K.Puppet('jb',G,o);b.hip.position.y=0;b.part('jhula_b',null);const B=['babyb','babyv','babys'].map((k,i)=>{const P=K.baby(k,G,o+1+i,.62);P.root.position.set((i-1)*1.62,-4.62,.05);return P});const f=new K.Puppet('jf',G,o+5);f.hip.position.y=0;f.part('jhula_f',null,{z:.1});return{G,B,b,f}};
/* big scales with book and bowl: go(x,y,tilt,t,scale) */
export const tula=(s,o)=>{const m=(k,q)=>{const P=new K.Puppet(k,s.fg,o+q);P.hip.position.y=0;P.part(k,null);return P};const b=m('tula_beam',4),l=m('tula_pan',0),r=m('tula_pan',1),v=m('veda',2),c=m('bowl',3);return{all:[b,l,r,v,c],go(x,y,a,t,sc=1.25){b.root.position.set(x,y,0);b.root.scale.setScalar(sc);b.root.rotation.z=a;const e=sx=>[x+sx*2.7*sc*Math.cos(a)+.1*Math.sin(a)*sc,y+sx*2.7*sc*Math.sin(a)-.1*sc];[[l,v,-1],[r,c,1]].forEach(([q,i,sx])=>{const[u,z]=e(sx);q.root.position.set(u,z,.1);q.root.scale.setScalar(sc);q.root.rotation.z=Math.sin(t*2+sx)*.03;i.root.position.set(u,z-1.62*sc,.15);i.root.scale.setScalar(1.5)})}}};
