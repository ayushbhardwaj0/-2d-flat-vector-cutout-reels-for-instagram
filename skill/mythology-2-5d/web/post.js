import * as T from 'three'; import {N} from './glsl.js';
const VS=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Post{constructor(r,W,H){this.r=r;this.W=W;this.H=H;const rt=(s,o={})=>new T.WebGLRenderTarget(Math.round(W*s),Math.round(H*s),{type:T.HalfFloatType,...o});
 this.bg=rt(.55);this.b1=rt(.55);this.main=rt(1,{samples:4});this.q1=rt(.25);this.q2=rt(.25);this.e1=rt(.1);this.e2=rt(.1);
 this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.quad=new T.Mesh(new T.PlaneGeometry(2,2));this.quad.frustumCulled=false;this.sc=new T.Scene();this.sc.add(this.quad);
 const m=(f,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:N+`varying vec2 v;uniform sampler2D t;`+f,uniforms:{t:{value:null},...u},depthTest:false,depthWrite:false});
 this.blur=m(`uniform vec2 d;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);s+=g*texture2D(t,v+d*float(i));w+=g;}gl_FragColor=s/w;}`,{d:{value:new T.Vector2()}});
 this.copy=m(`void main(){gl_FragColor=texture2D(t,v);}`,{});
 this.bright=m(`void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.98,1.7,l),1.);}`,{});
 this.fin=m(`uniform sampler2D g1,g2;uniform vec2 dir,ctr,sh;uniform float zm,ti,vig,bl,ca,fr,rot,dark,irisR,split;uniform vec4 fl;uniform vec3 gr;
 vec3 S(vec2 p){return texture2D(t,clamp(p,.001,.999)).rgb;}
 void main(){vec2 u=v+sh;vec2 c=u-.5;c.x*=.5625;float cr=cos(rot),sr=sin(rot);c=mat2(cr,-sr,sr,cr)*c;c.x/=.5625;u=c*(1.-abs(rot)*.9)+.5;vec3 k=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy+ti*17.3,vec2(12.9898,78.233)))*43758.5453);
 if(abs(dir.x)+abs(dir.y)+abs(zm)>.0008){for(int i=0;i<18;i++){float f=(float(i)+j)/18.-.5;k+=S(u+dir*f+(u-ctr)*zm*f);}k/=18.;}
 else{vec2 o=(u-.5)*ca;k=vec3(S(u+o).r,S(u).g,S(u-o).b);}
 k+=texture2D(g1,u).rgb*bl*.42+texture2D(g2,u).rgb*bl*.40;
 float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,1.12)*gr;k+=split*(mix(vec3(-.035,-.012,.055),vec3(.06,.018,-.045),smoothstep(.12,.72,l)))*(1.-smoothstep(.9,1.4,l));k=mix(k,(k-.42)*1.14+.42,split);k=max(k,0.);k=k/(1.+max(vec3(0.),k-.9)*.55);k=mix(k,k*k*(3.-2.*k),.22);
 vec2 q=(v-.5)*vec2(.9,1.);k*=1.-vig*smoothstep(.22,.78,length(q));k=mix(k,fl.rgb,fl.a);
 if(irisR<2.){vec2 a=(v-ctr)*vec2(.5625,1.);float d=length(a);k=mix(vec3(.02,.0,.05),k,smoothstep(irisR+.03,irisR,d));}
 k+=(j-.5)*.028;gl_FragColor=vec4(k*dark,1.);}`,{g1:{value:null},g2:{value:null},dir:{value:new T.Vector2()},ctr:{value:new T.Vector2(.5,.5)},sh:{value:new T.Vector2()},zm:{value:0},ti:{value:0},vig:{value:.5},bl:{value:1},ca:{value:.004},fr:{value:0},rot:{value:0},dark:{value:1},irisR:{value:9},split:{value:0},fl:{value:new T.Vector4()},gr:{value:new T.Vector3(1,1,1)}});}
 pass(m,src,dst){m.uniforms.t.value=src.texture;this.quad.material=m;this.r.setRenderTarget(dst);this.r.render(this.sc,this.cam)}
 render(bg,fg,cam,p,ov,ovc,dst=null){const r=this.r;r.autoClear=true;r.setRenderTarget(this.bg);r.setClearColor(0,1);r.clear();r.render(bg,cam);const b=(a,z,s)=>{this.blur.uniforms.d.value.set(s/a.width,0);this.pass(this.blur,a,z);this.blur.uniforms.d.value.set(0,s/a.height);this.pass(this.blur,z,a)};
 if(p.dof>.05)b(this.bg,this.b1,p.dof*.42);
 r.setRenderTarget(this.main);r.clear();r.autoClear=false;this.copy.uniforms.t.value=this.bg.texture;this.quad.material=this.copy;r.render(this.sc,this.cam);r.clearDepth();r.render(fg,cam);r.autoClear=true;
 this.pass(this.bright,this.main,this.q1);b(this.q1,this.q2,1);this.pass(this.copy,this.q1,this.e1);b(this.e1,this.e2,1.6);
 const u=this.fin.uniforms;u.g1.value=this.q1.texture;u.g2.value=this.e1.texture;u.dir.value.set(...p.dir);u.ctr.value.set(...p.ctr);u.sh.value.set(...p.sh);u.zm.value=p.zm;u.ti.value=p.t%7;u.vig.value=p.vig;u.bl.value=p.bloom;u.rot.value=p.rot;u.dark.value=p.dark;u.irisR.value=p.iris;u.fl.value.set(...p.fl);u.gr.value.set(...p.gr);u.ca.value=p.ca;u.split.value=p.split??1;
 this.pass(this.fin,this.main,dst);if(!dst)this.over(ov,ovc)}
 over(ov,ovc){const r=this.r;r.setRenderTarget(null);r.autoClear=false;r.render(ov,ovc);r.autoClear=true}}
