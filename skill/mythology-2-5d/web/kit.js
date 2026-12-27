import * as T from 'three'; import {N} from './glsl.js';
T.ColorManagement.enabled=false;
export const C=h=>new T.Color(h); export const V=(x,y,z)=>new T.Vector3(x,y,z);
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)); export const mix=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}; export const eo=x=>1-Math.pow(1-cl(x),3); export const ei=x=>Math.pow(cl(x),3);
export const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export const spring=(x,f=2.2,d=5)=>x<=0?0:1-Math.exp(-d*x)*Math.cos(f*Math.PI*x);
export const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const q=new T.PlaneGeometry(1,1); const segs=new T.PlaneGeometry(1,1,16,16);
export let META,TEX={}; const ld=new T.TextureLoader();
export async function load(){META=await(await fetch('parts/meta.json')).json();await Promise.all(Object.keys(META).map(async k=>{const t=await ld.loadAsync('parts/'+k+'.png');t.colorSpace=T.NoColorSpace;t.anisotropy=4;t.premultiplyAlpha=true;t.needsUpdate=true;TEX[k]=t}))}
/* ---------- cut-out puppet material ---------- */
const PV=`varying vec2 vU;varying vec3 vW;uniform vec4 uB;uniform vec2 uPv;uniform vec2 uSz;uniform float uT;
void main(){vU=uv;vec3 p=position;vec2 a=(uv-uPv)*uSz;float d=length(a);float k=uB.x*pow(d/3.,1.5);vec2 n=vec2(-a.y,a.x)/max(d,.001);
float w=sin(uT*uB.y-d*uB.z+uB.w);p.xy+=n*w*k/uSz;vec4 m=modelMatrix*vec4(p,1.);vW=m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`;
const PF=N+`varying vec2 vU;varying vec3 vW;uniform sampler2D map;uniform vec3 uTint,uRim,uDkC,uAdd;uniform vec2 uRD,uTx;uniform float uDk,uDis,uA,uT;uniform vec4 uGl;uniform float uSt,uSil;
void main(){vec4 c=texture2D(map,vU);if(c.a<.004)discard;vec3 r=c.rgb*uTint;
float e=c.a-texture2D(map,vU+uRD*uTx).a;r+=uRim*clamp(e,0.,1.)*c.a;
r=mix(r,uDkC*c.a*(.55+.8*dot(c.rgb,vec3(.33))),uDk);
if(uSt>-90.){float q=fbm(vW.xy*1.3);float st=smoothstep(.12,-.12,vW.y-uSt+(q-.5)*1.6);float l=dot(c.rgb,vec3(.3,.5,.2));vec3 g=mix(vec3(.24,.23,.27),vec3(.78,.75,.72),smoothstep(.02,.95,l*1.05))*(.72+.55*fbm(vW.xy*5.))*c.a;g*=1.-.55*smoothstep(.93,.99,ridg(vW.xy*.9+3.))*smoothstep(.0,.6,uSt-vW.y);r=mix(r,g,st);r+=c.a*vec3(1.,.75,.35)*smoothstep(.16,.0,abs(vW.y-uSt+(q-.5)*1.6));}
if(uSil>0.){r=mix(r,uDkC*c.a,uSil)+uRim*clamp(e,0.,1.)*c.a*uSil;}r+=uAdd*c.a;
float g=smoothstep(uGl.w,0.,distance(vW.xy,uGl.xy));r+=c.a*c.rgb*vec3(.25,1.,.45)*g*uGl.z;
float al=1.;if(uDis>0.){float n=fbm(vW.xy*1.7)*.75+vn(vW.xy*9.)*.25;float k=n-uDis*1.15+.08;if(k<0.)discard;r+=c.a*vec3(1.6,.75,.2)*smoothstep(.07,0.,k);}
gl_FragColor=vec4(r,c.a)*uA;}`;
export class Puppet{
 constructor(k,scene,order=1){this.k=k;this.root=new T.Group();this.order=order*200;this.i=0;scene.add(this.root);this.mats=[];this.n={};
  this.u={uTint:{value:C('#ffffff')},uRim:{value:C('#000000')},uDkC:{value:C('#241038')},uAdd:{value:C('#000000')},uRD:{value:new T.Vector2(.6,.8)},uDk:{value:0},uDis:{value:0},uSt:{value:-99},uSil:{value:0},uA:{value:1},uT:{value:0},uGl:{value:new T.Vector4(0,0,0,1)}};
  this.hip=new T.Group();this.root.add(this.hip);this.hip.position.y=3.83;}
 joint(p,x,y,z=0){const g=new T.Group();g.position.set(x/100,-y/100,z);(p||this.hip).add(g);return g}
 part(tex,p,{x=0,y=0,z=0,flip=1,bend=null}={}){const m=META[tex],M=new T.ShaderMaterial({vertexShader:PV,fragmentShader:PF,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...this.u,map:{value:TEX[tex]},uB:{value:new T.Vector4(...(bend||[0,0,0,0]))},uPv:{value:new T.Vector2(-m.x/m.w,1+m.y/m.h)},uSz:{value:new T.Vector2(m.w/100,m.h/100)},uTx:{value:new T.Vector2(.045*100/m.w*flip,.045*100/m.h)}}});
  const s=new T.Mesh(bend?segs:q,M);s.scale.set(m.w/100*flip,m.h/100,1);s.position.set((x+flip*(m.x+m.w/2))/100,-(y+m.y+m.h/2)/100,z);s.renderOrder=this.order+this.i++;s.frustumCulled=false;(p||this.hip).add(s);if(/_(eyes|pupil|brows|mouth|eye3|eye3c|neel)/.test(tex))M.uniforms.uRim={value:C('#000000')};this.mats.push(M);return s}
 face(set){for(const k in this.f)this.f[k].visible=false;for(const s of set)if(this.f[s])this.f[s].visible=true}
}
const HY=-292;
export function human(k,scene,order,o={}){const P=new Puppet(k,scene,order),sk=!!o.skirtOnly;P.hy=o.hy??3.83;P.hip.position.y=P.hy;
 if(o.halo){P.halo=P.joint(null,0,o.haloY||-400,-.7);P.part(o.halo,P.halo)}
 P.chest=P.joint(null,0,0);
 if(o.scarf){P.sc=[P.joint(P.chest,-70,-230,-.45),P.joint(P.chest,70,-230,-.45)];P.part('scarfL',P.sc[0],{bend:[.32,3.2,1.5,0]});P.part('scarfR',P.sc[1],{bend:[.32,3.0,1.5,2]});P.sc2=[P.joint(null,-70,-20,-.4),P.joint(null,70,-20,-.4)];P.part('scarfL',P.sc2[0],{bend:[.32,2.8,1.5,1]});P.part('scarfR',P.sc2[1],{bend:[.32,3.1,1.5,3]})}
 P.hb=P.joint(P.chest,0,HY,-.35); if(META[k+'_hairL']){P.part(k+'_hairL',P.hb,{bend:[.16,2.6,1.1,0]});if(META[k+'_hairR'])P.part(k+'_hairR',P.hb,{bend:[.16,2.4,1.1,1.3]})}
 P.arms=[];const mk=(sx,hand,z,y=-246,par=P.chest,xx=102)=>{const u=P.joint(par,sx*xx,y,z),f=P.joint(u,0,128,.03);const hold=P.joint(f,0,142,.02);return{u,f,sx,hand,hold}};
 const draw=a=>{a.parts={};a.item=o.items&&o.items(P,a);a.pf={};for(const h of['open','fist'])a.pf[h]=P.part(`${k}_farm_${h}`,a.f,{flip:a.sx});P.part(k+'_uarm',a.u,{flip:a.sx});a.pose=(s,e,h)=>{a.u.rotation.z=a.sx*s*Math.PI/180;a.f.rotation.z=a.sx*e*Math.PI/180;a.pf.open.visible=h=='open';a.pf.fist.visible=h!='open'};a.pose(20,20,a.hand)};
 if(o.four){P.back=[mk(-1,'open',-.2,-232),mk(1,'fist',-.2,-232)];P.back[0].id='bl';P.back[1].id='br';P.back.forEach(draw)}
 if(o.six){P.back=[mk(-1,'fist',-.24,-228),mk(1,'fist',-.24,-228),mk(-1,'fist',-.2,-238),mk(1,'fist',-.2,-238)];P.back.forEach((a,i)=>a.id='b'+i);P.back.forEach(draw)}
 if(o.eight){P.back=[[-1,-.32,-222],[1,-.32,-222],[-1,-.28,-230],[1,-.28,-230],[-1,-.24,-238],[1,-.24,-238]].map(([sx,z,y])=>mk(sx,'fist',z,y));P.back.forEach((a,i)=>a.id='b'+i);P.back.forEach(draw)}
 if(!sk){P.legs=[-1,1].map(sx=>{const h=P.joint(null,sx*40,0),kn=P.joint(h,sx*4,186);P.part(k+'_shin',kn,{flip:sx});return{h,kn,sx}});P.legs.forEach(l=>P.part(k+'_thigh',l.h,{flip:l.sx}))}
 P.part(k+'_torso',P.chest); P.part(o.skirt||k+'_skirt',null,{bend:sk?[.05,2,1,0]:[.05,2.4,1,0]});
 P.sides=(o.sides||[]).map((q,i)=>{const sx=i?1:-1,j=P.joint(P.chest,sx*(o.sideX||80),HY+4,-.05);j.scale.set(.84*sx,.95,1);j.sx=sx;for(const n of['head','eyes_open','pupil_open','brows_calm','mouth_closed'])if(META[q+'_'+n]){const m=P.part(q+'_'+n,j);if(n=='pupil_open')m.position.x+=.035}return j});
 P.head=P.joint(P.chest,0,HY,.12);P.part(k+'_head',P.head);P.f={};
 for(const n in META)if(n.startsWith(k+'_eyes_')||n.startsWith(k+'_brows_')||n.startsWith(k+'_mouth_')){const s=n.slice(k.length+1);P.f[s]=P.part(n,P.head);if(s.startsWith('eyes_')){const pn=n.replace('eyes','pupil');if(META[pn])P.f[s.replace('eyes','pupil')]=P.part(pn,P.head)}}
 if(k=='shiva'){P.f.eye3=P.part('shiva_eye3',P.head);P.f.eye3c=P.part('shiva_eye3c',P.head);P.neel=P.part('shiva_neel',P.head);P.naag=P.joint(P.chest,0,HY,.16);P.part('shiva_naag',P.naag,{bend:[.05,1.8,1,0]});P.neel.visible=false}
 P.arms=[mk(-1,'open',.25),mk(1,'fist',.25)];P.arms[0].id='l';P.arms[1].id='r';P.arms.forEach(draw);
 P.look=(x,y)=>{for(const s in P.f)if(s.startsWith('pupil')){const m=P.f[s];m.userData.b=m.userData.b||m.position.clone();m.position.x=m.userData.b.x+x*.05;m.position.y=m.userData.b.y+y*.035}};
 /* a face never loses a feature: a mood that was not drawn falls back to one that was */
 const has=(q,m,...alt)=>[m,...alt].find(v=>P.f[q+'_'+v])||m;
 P.expr=(eye,brow,mouth,third,t=0,bl=true)=>{eye=has('eyes',eye,'open','angry','wide');brow=has('brows',brow,'calm','soft','sad','angry');mouth=has('mouth',mouth,...(mouth=='smile'?['closed']:mouth=='scared'?['shout','open']:mouth=='shout'?['open','scared']:['shout']),'closed');const e=bl&&P.f.eyes_closed&&((t+order*.7)%2.7)<.11?'closed':eye;P.face([`eyes_${e}`,`pupil_${e}`,`brows_${brow}`,`mouth_${mouth}`,third?'eye3':'eye3c'])};
 /* idle: breathing bob + slow march, like a hand-animated puppet */
 P.idle=(t,o2={})=>{const a=o2.amp??1,ph=order*1.3,s=o2.sp??1;P.u.uT.value=t;P.hip.position.y=P.hy+Math.sin(t*3.2*s+ph)*.05*a-(o2.crouch||0);P.hip.rotation.z=Math.sin(t*1.6*s+ph)*.018*a+(o2.lean||0);P.chest.rotation.z=Math.sin(t*1.6*s+ph+.6)*.022*a;P.chest.scale.y=1+Math.sin(t*3.2*s+ph)*.008*a;P.head.rotation.z=Math.sin(t*1.5*s+ph+1.2)*.035*a+(o2.head||0);P.sides.forEach(j=>j.rotation.z=P.head.rotation.z);
  if(P.halo)P.halo.rotation.z=t*.25;if(P.legs){const st=o2.stance??14;P.legs.forEach((l,i)=>{const m=Math.max(0,Math.sin(t*(o2.walkSp||0)+i*Math.PI))*(o2.walk||0);l.h.rotation.z=l.sx*(st/57)-l.sx*m*.35;l.kn.rotation.z=-l.sx*(st/57)*.9+l.sx*m*.5;l.h.position.y=m*.35;l.kn.scale.y=1-m*.18});
   P.hip.position.y-=(1-Math.cos(st/57))*2.}};
 return P}
/* sitting infant: 'babyb' | 'babyv' | 'babys'. pose with P.idle(t,{wave}), P.expr(eyes,mouth,t) */
export function baby(k,scene,order,sc=.8){const P=new Puppet(k,scene,order);P.hip.position.y=.45;P.root.scale.setScalar(sc);
 const b=P.part(k+'_body',null,{bend:[.02,2,1,0]});P.arms=[-1,1].map(sx=>{const j=P.joint(null,sx*50,-140,.05);P.part(k+'_arm',j,{flip:sx});return{u:j,sx}});P.head=P.joint(null,0,-158,.1);P.part(k+'_head',P.head);P.f={};
 for(const n in META)for(const q of['_eyes_','_pupil_','_brows_','_mouth_'])if(n.startsWith(k+q))P.f[n.slice(k.length+1)]=null;for(const q of['eyes','pupil','brows','mouth'])for(const n in P.f)if(n.startsWith(q))P.f[n]=P.part(k+'_'+n,P.head);
 P.expr=(e,m,t=0)=>{if(e!='closed'&&((t+order*.6)%2.4)<.11)e='closed';P.face(['eyes_'+e,'pupil_'+e,'brows_soft','mouth_'+m])};P.expr('open','closed');
 P.look=(x,y)=>{for(const n in P.f)if(n.startsWith('pupil')){const m=P.f[n];m.userData.b=m.userData.b||m.position.clone();m.position.x=m.userData.b.x+x*.06;m.position.y=m.userData.b.y+y*.04}};
 P.idle=(t,{wave=1,sp=1}={})=>{const q=order*1.7;P.u.uT.value=t;P.hip.position.y=.45+Math.abs(Math.sin(t*2.6*sp+q))*.05*wave;P.hip.rotation.z=Math.sin(t*2.6*sp+q)*.04*wave;P.head.rotation.z=Math.sin(t*2*sp+q+1)*.09*wave;P.arms.forEach((a,i)=>a.u.rotation.z=a.sx*(.35+wave*(.55+.6*Math.sin(t*5*sp+q+i*2))))};
 return P}
/* ---------- fx ---------- */
const FV=`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const BB=`varying vec2 vU;void main(){vU=uv;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*m;}`;
export function fx(scene,frag,u={},{add=true,bill=false,order=5000,geo=q,vert}={}){const M=new T.ShaderMaterial({vertexShader:vert||(bill?BB:FV),fragmentShader:N+`varying vec2 vU;uniform float uT,uA;`+Object.entries(u).map(([k,v])=>`uniform ${v.value.isColor||v.value.isVector3?'vec3':v.value.isVector2?'vec2':'float'} ${k};`).join('')+frag,uniforms:{uT:{value:0},uA:{value:1},...u},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:add?T.OneFactor:T.OneMinusSrcAlphaFactor});const m=new T.Mesh(geo,M);m.renderOrder=order;m.frustumCulled=false;m.u=M.uniforms;scene.add(m);return m}
export const glow=(s,c,o)=>fx(s,`uniform float zz;void main(){float d=length(vU-.5)*2.;float g=pow(max(0.,1.-d),2.4);gl_FragColor=vec4(c*g*uA,0.);}`,{c:{value:C(c)}},{bill:true,...o});
export const ring=(s,c,o)=>fx(s,`void main(){float d=length(vU-.5)*2.;float w=w0;float g=smoothstep(w,0.,abs(d-.86+w*.3))*(.6+.6*fb3(vU*7.+uT));g+=.18*smoothstep(.35,0.,.86-d)*step(d,.86);gl_FragColor=vec4((c+.35*pow(g,3.))*g*uA,0.);}`,{c:{value:C(c)},w0:{value:.09}},{bill:true,...o});
export const flame=(s,c1,c2,o)=>fx(s,`void main(){vec2 u=vU;u.x+= (fb3(vec2(u.x*3.+sd,u.y*2.6-uT*2.3))-.42)*.55*u.y;float n=fb3(vec2(u.x*5.+sd,u.y*3.-uT*3.1));float w=.40*pow(1.-u.y,.75)*smoothstep(-.03,.16,u.y);float b=w-abs(u.x-.5)+(n-.45)*.30*(.35+u.y);float a=smoothstep(0.,.055,b);float k=smoothstep(.0,.24,b-.02);vec3 c=mix(c1*.72,c1,smoothstep(0.,.1,b));c=mix(c,c2,smoothstep(.06,.17,b));c=mix(c,vec3(1.),smoothstep(.2,.34,b)*.75);a*=uA;gl_FragColor=vec4(c*a,a*.85);}`,{c1:{value:C(c1)},c2:{value:C(c2)},sd:{value:Math.abs(rnd(s.children.length+3))*40}},{add:false,bill:true,...o});
/* one wide burning wall: scale = width x height, base at the bottom edge of the plane; uA fades, k 0..1 = how high it burns, wd = width in units (tongue count) */
export const firewall=(s,c1,c2,o={})=>fx(s,`void main(){float x=vU.x*wd,y=vU.y;x+=(fb3(vec2(x*.7+sd,y*2.2-uT*1.7))-.45)*1.5*y;float hh=(.34+.62*vn(vec2(x*.62+sd,uT*.9)))*(.75+.35*vn(vec2(x*1.7+sd*2.,uT*1.7)));hh*=k;float n=fb3(vec2(x*1.55+sd,y*2.3-uT*2.8));float f=1.-y/max(.02,hh)+(n-.45)*1.15*smoothstep(0.,.25,y);float a=smoothstep(0.,.07,f);float e=smoothstep(0.,.05,vU.x)*smoothstep(1.,.95,vU.x)*smoothstep(.0,.16,y-.10*fb3(vec2(x*1.5,uT*.8)));vec3 c=mix(c1*.62,c1,smoothstep(0.,.18,f));c=mix(c,mix(c1,c2,.6),smoothstep(.20,.30,f));c=mix(c,c2,smoothstep(.42,.52,f));c=mix(c,vec3(1.,.97,.80),smoothstep(.74,.95,f)*.8);a*=uA*e;gl_FragColor=vec4(c*a,a*.9);}`,{c1:{value:C(c1)},c2:{value:C(c2)},sd:{value:Math.abs(rnd(s.children.length+3))*40},k:{value:1},wd:{value:o.wd||14}},{add:false,...o});
export const puffs=(s,c,o)=>fx(s,`void main(){vec2 p=vU-.5;float d=length(p*vec2(1.,1.7))*2.;float n=fbm(vU*vec2(4.,2.6)+vec2(uT*.13+sd,uT*.04));float a=smoothstep(.95,.1,d+(n-.5)*1.25)*uA;vec3 k=mix(c*.72,c*1.12+.08,smoothstep(.3,.7,n+vU.y*.25));gl_FragColor=vec4(k*a,a);}`,{c:{value:C(c)},sd:{value:rnd(s.children.length)*30}},{add:false,...o});
export const shadow=(s,x,z,r,a=.45)=>{const m=fx(s,`void main(){float d=length(vU-.5)*2.;float a=pow(max(0.,1.-d),1.3)*uA;gl_FragColor=vec4(vec3(.09,.02,.16)*a,a);}`,{},{add:false,order:10});m.rotation.x=-Math.PI/2;m.position.set(x,.03,z);m.scale.set(r*2,r*1.0,1);m.u.uA.value=a;return m};
export function motes(s,n,c,{box=[20,16,14],size=.12,vel=[.2,.6,0],y0=0,z0=0,order=6000,twinkle=1,add=true}={}){const g=new T.BufferGeometry(),p=new Float32Array(n*3),r=new Float32Array(n*2);for(let i=0;i<n;i++){p[i*3]=rnd(i*3+1);p[i*3+1]=rnd(i*3+2);p[i*3+2]=rnd(i*3+3);r[i*2]=rnd(i+900);r[i*2+1]=rnd(i+500)}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('r',new T.BufferAttribute(r,2));
 const M=new T.ShaderMaterial({uniforms:{uT:{value:0},uA:{value:1},c:{value:C(c)},b:{value:V(...box)},v:{value:V(...vel)},y0:{value:y0},z0:{value:z0},sz:{value:size},H:{value:1920}},vertexShader:`attribute vec2 r;uniform float uT,y0,z0,sz,H;uniform vec3 b,v;varying float vR;void main(){vec3 p=fract(position+v*uT*(.5+r.x)/b);p.x+=sin(uT*1.3+r.y*40.)*.012;p=(p-vec3(.5,0.,.5))*b+vec3(0.,y0,z0);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(34.,sz*(.4+r.x*1.4)*H*projectionMatrix[1][1]*.5/-m.z);vR=r.y;}`,fragmentShader:`uniform vec3 c;uniform float uA,uT;varying float vR;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),1.7)*(1.-${twinkle.toFixed(1)}*.6*(.5+.5*sin(uT*5.+vR*50.)));gl_FragColor=vec4(c*g*1.25*uA,${add?'0.':'g*uA'});}`,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:add?T.OneFactor:T.OneMinusSrcAlphaFactor});
 const m=new T.Points(g,M);m.frustumCulled=false;m.renderOrder=order;m.u=M.uniforms;s.add(m);return m}
/* ---------- 3D world ---------- */
export function sky(s,{top,mid,bot,cl1,cl2,amt=.8,stars=0,scale=1,swirl=1,sun=null,sunC='#ffffff',eclipse=0,rays=0,speed=1}){const M=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uT:{value:0},a:{value:C(top)},b:{value:C(mid)},c:{value:C(bot)},k1:{value:C(cl1)},k2:{value:C(cl2)},sd:{value:sun?V(...sun).normalize():V(0,-1,0)},sc:{value:C(sunC)},hot:{value:0}},vertexShader:`varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,fragmentShader:N+`varying vec3 d;uniform float uT,hot;uniform vec3 a,b,c,k1,k2,sd,sc;void main(){vec3 n=normalize(d);float y=n.y;vec3 col=mix(c,b,smoothstep(-.12,.22,y));col=mix(col,a,smoothstep(.18,.75,y));
 vec2 p=vec2(atan(n.x,-n.z)*2.2,y*3.2)*${scale.toFixed(2)};p.x+=uT*.02*${speed.toFixed(2)};vec2 w=vec2(fb3(p+uT*.03),fb3(p+5.2-uT*.02));float f=fbm(p*vec2(.8,1.7)+w*2.1*${swirl.toFixed(2)});float g=fbm(p*vec2(1.6,4.5)+w*3.2+9.);
 float m=smoothstep(.44,.72,f)*${amt.toFixed(2)};vec3 k=mix(k2,k1,smoothstep(.3,.7,g+(f-.5)));col=mix(col,k,m*smoothstep(-.1,.12,y));col+=k1*.22*pow(smoothstep(.45,.85,g),2.)*${amt.toFixed(2)};
 ${stars?`vec2 q=n.xy/(.4+abs(n.z))*34.;vec2 ci=floor(q);float r=h21(ci);vec2 of=h22(ci)-.5;float st=smoothstep(.16*r,.0,length(fract(q)-.5-of*.6))*step(.62,r)*(.5+.5*sin(uT*3.+r*70.));col+=st*${stars.toFixed(2)}*(1.-m*.7);`:''}
 float sdv=acos(clamp(dot(n,sd),-1.,1.));${sun?(eclipse?`float R=${eclipse.toFixed(3)};float cr=smoothstep(R*2.9,R,sdv);col+=sc*pow(cr,2.6)*.95;col=mix(col,vec3(.07,.02,.13),smoothstep(R+.004,R-.004,sdv));col+=sc*smoothstep(.02,0.,abs(sdv-R))*.9;`:`col+=sc*(pow(max(0.,1.-sdv*1.15),3.)*.34+smoothstep(.13,.115,sdv)*.22);`):''}
 ${rays?`float an=atan(n.x-sd.x,n.y-sd.y);col+=sc*${rays.toFixed(2)}*smoothstep(.45,.9,vn(vec2(an*9.,uT*.25)))*smoothstep(1.2,.1,sdv);`:''}
 gl_FragColor=vec4(col+hot*vec3(.0,.35,.12)*g,1.);}`});const m=new T.Mesh(new T.SphereGeometry(1,32,24),M);m.renderOrder=-100;m.frustumCulled=false;m.u=M.uniforms;s.add(m);return m}
const vnj=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>rnd(a*57.3+b*131.9);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
export const fbj=(x,y,o=5)=>{let a=.5,s=0;for(let i=0;i<o;i++){s+=a*vnj(x,y);const X=x*1.6+y*1.2+3.7;y=-x*1.2+y*1.6+3.7;x=X;a*=.5}return s};
export const ridge=(x,y)=>{let a=.55,s=0;for(let i=0;i<5;i++){s+=a*(1-Math.abs(vnj(x,y)*2-1));x=x*2.03+5.1;y=y*2.03+1.7;a*=.48}return s};
/* shared light state: LIT.lamps = up to 14 warm lamps [x,y,z,power], LIT.sun = shadow map of the low sun. main.js clears it every frame, a place switches it on in its userData.up */
const NL=14;export const LIT={uLp:{value:[...Array(NL)].map(()=>new T.Vector4(0,0,0,0))},uLc:{value:C('#ff8c34')},uShM:{value:null},uShP:{value:new T.Matrix4()},uShK:{value:0},uSnD:{value:V(0,1,0)},uSnC:{value:C('#ffb070')},uCut:{value:new T.Vector4(0,0,0,999)}};
export const litOff=()=>{LIT.uLp.value.forEach(v=>v.w=0);LIT.uShK.value=0;LIT.uCut.value.set(0,0,0,999)};
export const lamps=(a,t=0)=>a.slice(0,NL).forEach((l,i)=>LIT.uLp.value[i].set(l[0],l[1],l[2],l[3]*(.88+.12*Math.sin(t*9+i*2.1)*Math.sin(t*5.7+i))));
/* renders the shadow map of a still place once. returns on(k) to call every frame */
export function sunShadow(R,s,dir,{at=[0,0,-27],size=34,k=.62,color='#ffb070'}={}){const D=V(...dir).normalize(),c=new T.OrthographicCamera(-size,size,size,-size,1,220);c.position.set(...at).addScaledVector(D,110);c.lookAt(...at);c.updateMatrixWorld();c.updateProjectionMatrix();const rt=new T.WebGLRenderTarget(2048,2048,{type:T.FloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const m=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`varying float z;void main(){vec4 q=vec4(position,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nq=projectionMatrix*modelViewMatrix*q;z=q.z*.5+.5;gl_Position=q;}`,fragmentShader:`varying float z;void main(){gl_FragColor=vec4(z,0.,0.,1.);}`}),hid=[];
 s.updateMatrixWorld(true);s.traverse(o=>{if(o.visible&&(o.isPoints||(o.isMesh&&!(o.material.uniforms&&o.material.uniforms.fogC)))){o.visible=false;hid.push(o)}});const bg=s.background;s.background=null;s.overrideMaterial=m;const pc=new T.Color();R.getClearColor(pc);const pa=R.getClearAlpha(),pt=R.getRenderTarget();R.setClearColor('#ffffff',1);R.setRenderTarget(rt);R.clear();R.render(s,c);R.setRenderTarget(pt);R.setClearColor(pc,pa);s.overrideMaterial=null;s.background=bg;hid.forEach(o=>o.visible=true);
 const P=new T.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),cc=C(color);return(q=1)=>{LIT.uShM.value=rt.texture;LIT.uShP.value.copy(P);LIT.uShK.value=k*q;LIT.uSnD.value.copy(D);LIT.uSnC.value.copy(cc)}}
const LAMB=`varying vec3 vN,vW;varying vec2 vU;void main(){vU=uv;vec4 lp=vec4(position,1.);vec3 ln=normal;
#ifdef USE_INSTANCING
lp=instanceMatrix*lp;ln=mat3(instanceMatrix)*ln;
#endif
vec4 w=modelMatrix*lp;vW=w.xyz;vN=normalize(mat3(modelMatrix)*ln);gl_Position=projectionMatrix*viewMatrix*w;}`;
export function mat(frag,u={}){const o={...LIT,uT:{value:0},fogC:{value:C(u.fog||'#885599')},fogD:{value:new T.Vector2(...(u.fogD||[30,140]))},L:{value:V(-.5,.75,.45).normalize()}};let dec='';for(const k in u)if(!k.startsWith('fog')){const v=u[k];o[k]={value:typeof v=='string'?C(v):v};dec+=`uniform ${typeof v=='string'?'vec3':'float'} ${k};`}
 return new T.ShaderMaterial({side:T.DoubleSide,uniforms:o,vertexShader:LAMB,fragmentShader:N+`varying vec3 vN,vW;varying vec2 vU;uniform float uT;uniform vec3 fogC,L;uniform vec2 fogD;uniform vec4 uLp[14];uniform vec3 uLc,uSnD,uSnC;uniform sampler2D uShM;uniform mat4 uShP;uniform float uShK;uniform vec4 uCut;${dec}void main(){float zC=99.;if(uCut.z>0.&&distance(vW.xz,uCut.xy)<uCut.z&&vW.y>.25){zC=uCut.w+(vn(vW.xz*.45+vec2(vW.y*.3,0.))-.5)*5.+(vn(vW.xz*2.1+vW.y*1.7)-.5)*1.3-vW.y;if(zC<0.)discard;}vec3 nn=normalize(vN);if(!gl_FrontFacing)nn=-nn;vec3 ee=normalize(cameraPosition-vW);float df=max(0.,dot(nn,L)*.5+.5);float fr=pow(1.-max(0.,dot(nn,ee)),3.);vec3 col=vec3(1.);${frag}
 vec3 zBase=col;
 if(uShK>0.){vec4 q=uShP*vec4(vW+nn*.12,1.);vec3 u=q.xyz*.5+.5;float sh=0.;float r=h21(gl_FragCoord.xy)*6.28;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){for(int i=0;i<12;i++){float a=float(i)*2.4+r;vec2 o=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/12.)*.0042;sh+=step(texture2D(uShM,u.xy+o).r+.0016,u.z);}sh/=12.;}
  float nl=dot(nn,uSnD);sh=max(sh,smoothstep(.12,-.1,nl));col=mix(col,zBase*vec3(.34,.33,.58),sh*uShK);col+=zBase*uSnC*(1.-sh)*max(0.,nl)*.20*uShK/.62;
  vec3 hv=normalize(uSnD+ee);col+=uSnC*pow(max(0.,dot(nn,hv)),26.)*(1.-sh)*.12*dot(zBase,vec3(.4));}
 vec3 zWl=vec3(0.);for(int i=0;i<14;i++){float pw=uLp[i].w;if(pw>0.){vec3 d=uLp[i].xyz-vW;float r2=dot(d,d);float nl=dot(nn,d/sqrt(r2+.001))*.6+.4;zWl+=uLc*pw*max(0.,nl)/(1.+r2*.30);}}
 zWl/=1.+dot(zWl,vec3(.4));col+=(zBase*1.25+.03)*zWl*(1.-.55*smoothstep(.35,1.,dot(col,vec3(.4))));
 col+=vec3(1.6,.9,.3)*smoothstep(.55,.0,zC);float fg=smoothstep(fogD.x,fogD.y,distance(cameraPosition,vW));gl_FragColor=vec4(mix(col,fogC,fg),1.);}`})}
export function terrain(s,h,{size=160,seg=250,cz=-40,lo='#7a4ab0',hi='#ffd6f0',shade='#3a1a6a',fog='#c890d8',fogD=[30,130],hs=16,extra=''}){const g=new T.PlaneGeometry(size,size,seg,seg);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){p.setY(i,h(p.getX(i),p.getZ(i)+cz))}g.computeVertexNormals();
 const m=new T.Mesh(g,mat(`float y=clamp(vW.y/${hs.toFixed(1)},0.,1.);float st=fbm(vW.xz*vec2(.35,.35)+vW.y*.5);float tx=vn(vW.xz*3.+vW.y*4.);float ck=ridg(vec2(vW.x*.9+vW.z*.35,vW.y*.55+vW.z*.2));df+=(ck-.62)*.55*smoothstep(1.,4.,vW.y);col=mix(lo,hi,clamp(y*1.1+(st-.5)*.9,0.,1.));col=mix(sh,col,smoothstep(.38,.88,df+(st-.5)*.45));col=mix(col,hi*1.02,smoothstep(.55,.8,st+y*.35-.12)*smoothstep(.5,.8,df)*.7);col*=.9+.2*tx;col+=hi*fr*.12;${extra}`,{lo,hi,sh:shade,fog,fogD}));m.position.z=cz;s.add(m);return m}
export const tick=(s,t)=>{if(s.userData.up)s.userData.up(t);if(s.userData.wg)s.userData.wg.forEach(f=>f(t));s.traverse(o=>{const u=o.material&&o.material.uniforms;if(u&&u.uT)u.uT.value=t})};
