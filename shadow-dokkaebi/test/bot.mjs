// 진짜 규칙(World.step)으로 끝까지 깨 보는 시험. node bot.mjs 판번호
import{World,T}from'../js/world.js';import{LEVELS}from'../js/levels.js';import{MONTH,mod}from'../js/astro.js';
const L=LEVELS[+process.argv[2]-1],W=new World(L),CX=W.cols*2,CZ=W.rows*2,DT=.25,can=k=>L.can.includes(k);
const clone=()=>{const V=new World(L);V.sky={...W.sky};V.refresh();V.guards=W.guards.map(g=>({...g}));return V};
if(process.env.SKY){const[a,b]=process.env.SKY.split(',');W.sky.doy=+a;W.sky.age=+b;W.refresh()}const FIX=process.env.FIX;if(FIX){W.sky.hour=+FIX;W.refresh()}
function plan(targets,TM){const V=clone(),fl=L.flow?L.flow+W.pieces*.12:0;
 const o={h:can('spin')&&!FIX?[-60,60,.25]:[0,0,0],m:can('moon')&&!L.flow?[-20,20,.7]:[0,0,0],d:can('orbit')&&!L.flow?[-12,12,14]:[0,0,0]};const S=[];
 for(let a=o.h[0];a<=o.h[1];a++)for(let b=o.m[0];b<=o.m[1];b++)for(let c=o.d[0];c<=o.d[1];c++){let h=W.sky.hour+a*o.h[2];if(can('spin')){if(h<=L.hours[0]-.2499||h>=L.hours[1]+.2499)continue;h=Math.max(L.hours[0],Math.min(L.hours[1],h))}S.push({a,b,c,hour:h,age:mod(W.sky.age+b*o.m[2],MONTH),doy:mod(W.sky.doy+c*o.d[2],365)})}
 const ix=new Map(S.map((s,i)=>[s.a+','+s.b+','+s.c,i]));const set=s=>{V.sky={hour:s.hour,age:s.age,doy:s.doy};V.refresh();for(const d of V.doors)d.open=V.starUp(d.star);for(const f of V.flowers){f.lit=V.moonlit(f.x,f.z);f.walk=f.lit}};
 const base=new Map;const bs=i=>{if(base.has(i))return base.get(i);set(S[i]);const a=new Uint8Array(CX*CZ);for(let z=0;z<CZ;z++)for(let x=0;x<CX;x++)a[z*CX+x]=!V.blocked(x+.5,z+.5)&&!V.sunlit(x+.5,z+.5)?1:0;base.set(i,a);return a};
 const N=CX*CZ,c0=Math.floor(W.p.z)*CX+Math.floor(W.p.x),k0=ix.get('0,0,0')*N+c0;let cur=[k0];const seenL=[];const par=[new Map([[k0,-1]])];const tg=new Set;for(const o of targets)for(let i=0;i<N;i++)if(Math.hypot(i%CX+.5-o.x,(i/CX|0)+.5-o.z)<.95)tg.add(i);
 for(let n=1;n<TM/DT;n++){for(let k=0;k<5;k++)for(const g of V.guards)V.moveGuard(g,DT/5);if(fl){base.clear();for(const s of S)s.hour=mod(W.sky.hour+n*DT*fl,24);V.sky.hour=S[0].hour;V.refresh()}
  const nx=new Map;const bySky=new Map;for(const k of cur){const i=k/N|0,c=k%N,x=c%CX,s=S[i];const put=(j,q)=>{const K=j*N+q;if(!nx.has(K)){nx.set(K,k)}};put(i,c);if(x)put(i,c-1);if(x<CX-1)put(i,c+1);if(c>=CX)put(i,c-CX);if(c+CX<N)put(i,c+CX);for(const[a,b,e]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const j=ix.get((s.a+a)+','+(s.b+b)+','+(s.c+e));if(j!=null)put(j,c)}}
  const out=new Map;const ks=[...nx.keys()].sort((a,b)=>a-b);let li=-1;for(const K of ks){const i=K/N|0,c=K%N;if(i!==li){li=i;set(S[i]);}const X=c%CX+.5,Z=(c/CX|0)+.5;if(!bs(i)[c])continue;if(li!==i)set(S[i]);let ok=1;for(const g of V.guards)if(Math.hypot(g.x-X,g.z-Z)<9.8){for(const[u,v]of[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]])if(V.sees(g,X+u,Z+v)){ok=0;break}if(!ok)break}if(!ok)continue;out.set(K,nx.get(K));
   if(tg.has(c)){par.push(out);const path=[];let q=K;for(let m=par.length-1;m>=0;m--){path.push([S[q/N|0],q%N]);q=par[m].get(q)}return path.reverse()}}
  if(!out.size)return null;par.push(out);cur=[...out.keys()]}return null}
const ORD=process.argv[4]?.split(',').map(Number);let left=W.items.slice(),log=[];const t0=Date.now();
while(true){const muk=left.filter(o=>!W.got.has(o.id));const tgt=muk.length?(ORD?[muk.find(o=>o.id===ORD.find(i=>!W.got.has(i)))]:muk):[W.exit];let P=plan(tgt,L.flow?90:70);if(!P&&process.argv[3]&&muk.length){log.push('skip');W.got.add(muk[0].id);continue}if(!P){log.push('NO PLAN '+tgt.length+' left at t='+W.t.toFixed(1));break}
 for(let i=1;i<P.length;i++){const[s,c]=P[i],[r]=P[i-1],tx=c%CX+.5,tz=(c/CX|0)+.5;const da=can('spin')?s.hour-r.hour:0,db=(s.b-r.b)*.7,dc=(s.c-r.c)*14;for(let k=0;k<5;k++){if(da)W.turn('spin',da/5);if(db)W.turn('moon',db/5);if(dc)W.turn('orbit',dc/5);const dx=tx-W.p.x,dz=tz-W.p.z,d=Math.hypot(dx,dz);const sp=Math.min(1,d/(5.2*.05));W.step(.05,d>.02?dx/d*sp:0,d>.02?dz/d*sp:0)}if(W.fails){log.push('FAIL '+W.why+' t='+W.t.toFixed(1)+' at '+W.p.x.toFixed(1)+','+W.p.z.toFixed(1));break}if(W.done)break}
 if(W.fails||W.done)break}
console.log(L.id,L.name,W.done?'CLEAR':'----',W.t.toFixed(1)+'s','got',W.got.size+'/'+W.items.length,'fails',W.fails,log.join(' | '),((Date.now()-t0)/1000).toFixed(0)+'s');
