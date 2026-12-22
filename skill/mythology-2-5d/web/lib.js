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
