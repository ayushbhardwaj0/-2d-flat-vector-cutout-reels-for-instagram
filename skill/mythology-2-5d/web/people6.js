/* Kali reel people. kali = Maa Kali standing (eight arms, a weapon in every hand), kaliLap = seated with the swaddled child in her arms, daruk = demon, bal = crying child */
import * as T from 'three'; import * as K from './kit.js'; import {say,upright,items,reach} from './lib.js'; const {cl,mix}=K;
const rim=(c,P)=>P.u.uRim.value.set(c);
const tears=(P,dx,y0,fall)=>{P.tr=[-1,1].flatMap(sx=>[0,1].map(i=>{const m=P.part('aansu',P.head,{x:sx*dx,y:y0,z:.02});m.userData={sx,i,b:m.position.clone()};m.visible=false;return m}));P.cry=(t,k=1)=>P.tr.forEach(m=>{const{sx,i,b}=m.userData,u=(t*.75+i*.5+(sx>0?.23:0))%1;m.visible=k>0;m.position.set(b.x+sx*.10*u,b.y-u*u*fall,b.z);const q=Math.min(1,u*5)*k*1.25;m.scale.set(.11*q,.155*q,1)})};
const third=(P,k)=>{P.f.eye3=P.part(k+'_eye3',P.head);P.f.eye3c=P.part(k+'_eye3c',P.head)};
export const kali=(s,o,x=0,z=0,q={})=>{const P=K.human('kali',s,o,{skirtOnly:true,eight:true,items:items({b0:'trishul',b1:'khadga',b2:'chakra',b3:'parashu',b4:'dhanush',b5:'ankush',...(q.two?{}:{l:'gada',r:'dhal'})}),...q});P.root.position.set(x,0,z);rim(q.rim||'#ff9a50',P);third(P,'kali');tears(P,30,-90,.62);
 P.mala=P.joint(P.chest,0,-285,.1);const ml=P.part('kali_mala',P.mala,{y:285,bend:[.05,2.1,1,0]});
 P.eyeDk={value:0};for(const n in P.f)if(/eyes|pupil|eye3/.test(n))P.f[n].material.uniforms.uDk=P.eyeDk;
 P.go=(t,q={})=>{const r=q.rage||0;P.idle(t,{lean:q.lean||0,head:q.head||0,sp:1+r*.6});P.mala.rotation.z=Math.sin(t*1.8)*.03;P.hb.children[0].material.uniforms.uB.value.set(.16+r*.22,2.6+r*2.4,1.1,0);
  /* fan of six weapon arms: [upper arm, forearm] from top to bottom. q.fan replaces it, q.strike 0..1 swings the khadga */
  const b=q.fan||[[138,10],[106,6],[66,10]];P.back.forEach((A,i)=>{const n=i>>1,v=b[n];A.pose(v[0]+Math.sin(t*1.7+i*1.3)*3,v[1]+Math.sin(t*2.1+i)*3,'fist');upright(A,A.sx*-[.06,.12,.05][n]+Math.sin(t*1.6+i)*.03)});
  if(P.arms[0].item)P.arms.forEach(A=>A.item.visible=!q.bare);
  const a=q.arms||[[34,16,'fist'],[34,16,'fist']];P.arms.forEach((A,i)=>{A.pose(a[i][0]+Math.sin(t*2+i*2)*2,a[i][1]+Math.sin(t*2.3+i)*3,a[i][2]||'open');if(A.item)upright(A,i?0:.1)});
  P.expr(q.eye||'open',q.brow||'soft',q.mouth||(q.talk?say(t):'closed'),!!q.third,t,!q.still);if(q.look)P.look(...q.look);P.cry(t,q.cry||0)};return P};
export const daruk=(s,o,x=0,z=0)=>{const P=K.human('daruk',s,o,{items:items({r:'gada'})});P.root.position.set(x,0,z);rim('#ff7a3a',P);
 P.go=(t,q={})=>{P.idle(t,{stance:q.stance??20,lean:q.lean||0});const a=q.arms||[[40,-58,'fist'],[38,46,'fist']];P.arms.forEach((A,i)=>A.pose(a[i][0],a[i][1]+Math.sin(t*2+i)*4,a[i][2]));upright(P.arms[1],-.1);P.expr(q.eye||'angry',q.brow||'angry',q.mouth||'closed',0,t);if(q.look)P.look(...q.look)};return P};
/* bal: sitting child. go(t,{cry:1}) wails with shaking head and flying arms; third 0..1 = glow of the hidden third eye */
export const bal=(s,o,x=0,z=0,sc=.9,k='bal')=>{const P=K.baby(k,s,o,sc);P.root.position.set(x,0,z);rim('#ffd8a0',P);for(const n in K.META)if(n.startsWith(k+'_brows_')||n.startsWith(k+'_mouth_')||n==k+'_eyes_cry'){const f=n.slice(k.length+1);if(!P.f[f])P.f[f]=P.part(n,P.head)}
 P.e3=k=='bal'&&P.part('bal_eye3',P.head);tears(P,44,-72,.55);
 P.go=(t,q={})=>{const c=q.cry||0;P.idle(t,{wave:q.wave??(c?1:.5),sp:c?1.5:.8});if(c){P.head.rotation.z=Math.sin(t*9)*.07+Math.sin(t*2.2)*.08;P.head.position.y=1.58+Math.abs(Math.sin(t*4.5))*.05}
  const e=q.eye||(c?'cry':'open');P.face(['eyes_'+e,'pupil_'+e,'brows_'+(q.brow||(c?'fear':'soft')),'mouth_'+(q.mouth||(c?'cry':'smile'))]);if(q.look)P.look(...q.look);P.cry(t,c);if(P.e3){P.e3.visible=(q.third||0)>.01;P.e3.material.uniforms.uA={value:q.third||0}}};return P};
/* seated Maa with the child in her arms. go(t,{kid:{eye,mouth,cry,third}}) */
/* like reach() but the elbow points to the figure's outer side on both arms */
export const hold=(P,A,x,y,l1=1.28,l2=1.42)=>{const o=new T.Vector3();A.u.updateWorldMatrix(true,false);A.u.getWorldPosition(o);const dx=x-o.x,dy=y-o.y,D=cl(Math.hypot(dx,dy),.3,l1+l2-.02),bs=Math.atan2(dx,-dy),c=v=>Math.acos(cl(v,-1,1)),A1=c((l1*l1+D*D-l2*l2)/(2*l1*D)),E=Math.PI-c((l1*l1+l2*l2-D*D)/(2*l1*l2)),k=-A.sx;A.u.rotation.z=bs-k*A1-P.hip.rotation.z-P.chest.rotation.z;A.f.rotation.z=k*E};
export const kaliLap=(s,o,x=0,z=0,q={})=>{const P=kali(s,o,x,z,{two:true,skirt:'kali_seat',hy:1.95,...q});const G=new T.Group();P.chest.add(G);const w=new K.Puppet('bal_wrap',G,o+2);w.hip.position.y=0;w.part('bal_wrap',null);const B=bal(G,o+2,0,0,.8);B.u.uT=P.u.uT;
 B.hip.children.forEach(c=>{if(c!==B.head)c.visible=false});B.root.position.set(0,0,.05);P.kid=B;P.wrap=w;const F=['l','r'];
 P.go2=(t,q={})=>{const r=Math.sin(t*1.5)*.035;P.go(t,{eye:'half',mouth:'smile',brow:'soft',arms:[[0,0,'open'],[0,0,'open']],...q});G.position.set(-.72,.78+Math.sin(t*1.5)*.03,.3);G.rotation.z=.16+r;w.root.rotation.z=0;B.go(t,{wave:0,eye:'closed',mouth:'closed',...(q.kid||{})});B.hip.position.set(0,0,0);B.hip.rotation.z=0;B.head.position.set(-.1,-.1,.1);B.head.rotation.z=.95+(q.kid&&q.kid.cry?Math.sin(t*9)*.05:0);
  P.root.updateMatrixWorld(true);const g=new T.Vector3();G.localToWorld(g.set(.35,-.66,0));hold(P,P.arms[0],g.x,g.y);G.localToWorld(g.set(1.5,-.6,0));hold(P,P.arms[1],g.x,g.y)};
 return P};
