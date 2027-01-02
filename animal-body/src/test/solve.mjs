// 진짜 물리로 길을 찾는다: 표지점마다 최선 우선 탐색. 적은 빼고 쫓기기는 그대로 둔다.
import{World,BODY}from'../src/sim.js';import{LEVELS}from'../src/levels.js';
const n=+process.argv[2];const BAN=process.env.BAN?+process.env.BAN:-1;const mk=()=>{const w=new World(LEVELS[n-1]());w.bodies=w.bodies.filter(b=>b!=BAN);w.cow=true;if(!process.env.FOE)w.ents=w.ents.filter(e=>!e.foe);return w};
const acts=[];for(const h of['','l','r'])for(const v of['','u','d'])for(const j of[0,1])acts.push({l:h=='l',r:h=='r',u:v=='u',d:v=='d',jump:!!j});
acts.push({act:1},{act:1,r:1},{act:1,d:1});
const w0=mk();const L=w0.L;const clone=w=>{const c=Object.create(World.prototype);Object.assign(c,w);c.p={...w.p,safe:w.p.safe.slice()};c.ents=w.ents.map(e=>e.k=='lift'||e.k=='flag'||e.k=='cage'||e.k=="door"||e.foe?{...e}:e);c.ents=c.ents.filter(e=>e.k!='berry'&&e.k!='shard'&&e.k!='heart');c.ev=[];c.changed=[];c.cp=w.cp.slice();c.chase=w.chase?{...w.chase}:null;c.bodies=w.bodies.slice();c.freed=w.freed.slice();c.cdone=w.cdone?.slice();c.hist=null;return c};
let cur=mk();let frames=0,tot=Date.now(),used={};
for(let k=0;k<L.way.length;k++){const[gx,gy]=L.way[k];const last=k==L.way.length-1;
  const H=w=>Math.hypot((w.p.x-gx-.5),(w.p.y-gy)*1.0);const start=clone(cur);start.f=0;start.par=null;
  const B=[];const push=(w,s)=>{const i=Math.max(0,Math.floor(s*4));(B[i]??=[]).push(w)};push(start,H(start));const seen=new Set();let found=null,it=0;const t0=Date.now();
  while(it<60000&&Date.now()-t0<9000){let w=null;for(let i=0;i<B.length;i++)if(B[i]?.length){w=B[i].shift();break}if(!w)break;it++;
    const opts=[...acts.map(a=>[a,-1]),...w.bodies.filter(b=>b!=w.p.body).map(b=>[{},b])];
    for(const[a,b]of opts){const c=clone(w);if(b>=0)c.swap(b);const hits=c.hits;let ok=true,win=false;const N=b>=0?2:7;for(let f=0;f<N;f++){c.step(a,1/60);if(c.hits>hits){ok=false;break}for(const e of c.ev)if(e.t=='cage'){{const g=L.grants[e.e.a];c.free(e.e,g===BAN?null:g)}}c.ev=[];if(c.done||(!last&&Math.abs(c.p.x-gx-.5)<1.3&&Math.abs(c.p.y-gy)<1.3&&(c.p.ground||c.p.water||c.p.climb||c.p.tunnel||L.theme=='cave'))){win=true;break}}
      if(!ok)continue;const p=c.p;const key=[Math.round(p.x*2.5),Math.round(p.y*2.5),Math.round(p.vx/4),Math.round(p.vy/5),p.body,p.flaps,c.chase?Math.round((p.x-c.chase.pos)/2)+Math.round((p.y-c.chase.pos)/2):0,L.ents.some(e=>e.k=='lift'&&Math.abs(e.x-p.x)<6)?Math.floor(c.time*2)%10:0].join();
      if(seen.has(key))continue;seen.add(key);c.par=w;c.a=a;c.sw=b;c.f=w.f+N;if(win){found=c;break}push(c,H(c)*(1)+c.f*.004+Math.max(p.heat,p.cold,1-p.air)*2+(c.chase?Math.max(0,7.5-((c.chase.d.ax=='y'?p.y:p.x)-c.chase.pos))*3:0))}
    if(found)break}
  if(!found){console.log(`판${n} 표지 ${k} (${gx},${gy}) 못 감. 탐색 ${it}`);process.exit(1)}
  const bs=new Set();for(let c=found;c;c=c.par)bs.add(c.p.body);frames+=found.f;cur=found;cur.par=null;console.log(`판${n} ${k} (${gx},${gy}) ${(found.f/60).toFixed(1)}초 몸[${[...bs]}] 탐색${it}`)}
console.log(`판${n} 통과. 봇 시간 ${(frames/60).toFixed(0)}초, 구한 동물 ${cur.freed}, ${((Date.now()-tot)/1000).toFixed(0)}s`);
