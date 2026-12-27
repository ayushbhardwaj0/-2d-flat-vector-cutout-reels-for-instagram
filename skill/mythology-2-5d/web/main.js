/* runtime: loads the parts, runs story.js, post effects, transitions */
import * as T from 'three'; import * as K from './kit.js'; import {Post} from './post.js'; import {title,mark,tag} from './titles.js'; import {R,cam,cv,w,h} from './lib.js'; import {Trans,parse} from './trans.js';
const {cl}=K; const ST=await(await fetch('story.json')).json();
await document.fonts.load('800 90px Baloo','म');await document.fonts.load('800 90px BalooL','a!');await document.fonts.load('600 40px Mukta','म');await document.fonts.load('800 40px Mukta','म');await document.fonts.load('600 34px MuktaL','a@_');await document.fonts.load('800 40px MuktaL','a@_');

const {S}=await import('./story.js'); await K.load(); const post=new Post(R,w,h); const ov=new T.Scene(),ovc=new T.OrthographicCamera(-540,540,960,-960,-10,10); const TT=S.flatMap(s=>s.titles()); for(const[x,a,b]of ST.tags||[])TT.push(tag(x,a,b)); if(ST.mark)TT.push(tag(ST.mark,ST.total-3.2,ST.markEnd||ST.total)); TT.forEach(m=>ov.add(m)); if(ST.mark)ov.add(mark(ST.mark));
const X=.2, live=new Map();
const tr=new Trans(w,h);
const draw=(i,t,dst,plain)=>{const s=S[i];if(!live.has(i))live.set(i,s.make());const L=live.get(i),lt=t-s.t0;
 const p={dof:2,dir:[0,0],ctr:[.5,.5],sh:[0,0],zm:0,t,vig:.62,bloom:.9,rot:0,dark:1,iris:9,fl:[0,0,0,0],gr:[1,1,1],ca:.003};K.litOff();L.up(lt,p);const kt=(p.hold??lt)+3;K.tick(L.bg,kt);K.tick(L.fg,kt);
 const a=cl(1-lt/X),b=cl(1-(s.t1-t)/X),go=(k,q,e)=>{const z=q*q;if(k=='whipY'){p.dir[1]+=z*.62;p.sh[1]+=(e?1:-1)*z*.32}if(k=='whipX'){p.dir[0]+=z*.8;p.sh[0]+=(e?1:-1)*z*.3}if(k=='zoom'){p.zm+=z*1.15*(e?1:.8);p.ctr=[.5,.5]}if(k=='flashG')p.fl=[.45,1,.6,z*.9];if(k=='flashB')p.fl=[.62,.84,1,z*.96];if(k=='beam')p.fl=[1,.86,.45,z*(e?.8:.95)];if(k=='curtain'){p.dir[0]+=z*.5;p.rot=(e?1:-1)*z*.16;p.zm+=z*.5}};
 if(a>0)go(s.in,a,0);if(b>0&&!plain)go(s.out,b,1);post.render(L.bg,L.fg,cam,p,ov,ovc,dst)};
window.frame=t=>{let i=S.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)i=S.length-1;const q=i>0&&parse(S[i].in),k=q?(t-S[i].t0)/q.d:1;TT.forEach(m=>m.up(t));if(k<1){draw(i-1,t,tr.A,1);draw(i,t,tr.B);tr.draw(post,q,k,t);post.over(ov,ovc)}else draw(i,t,null);return i};
window.grab=(q=.95)=>cv.toDataURL('image/jpeg',q).slice(23);window.TOTAL=ST.total;window.free=i=>{for(const k of live.keys())if(k<i)live.delete(k)};window.ready=1;
