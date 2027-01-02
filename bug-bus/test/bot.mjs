// 가상 학생으로 난이도를 잰다: node test/bot.mjs [빠르기]
import {Game,sols,pool,isWord,same} from '../js/engine.js';import {STAGES,WORLDS} from '../js/stages.js';import {WORDS} from '../js/words.js';
const pace=+process.argv[2]||1,N=30;
for(const w of WORLDS)console.log(w.id,'낱말',pool(w.open).length,'평균 답',(pool(w.open).reduce((a,x)=>a+sols(x,w.open).filter(s=>s.pic).length,0)/pool(w.open).length).toFixed(1),pool(w.open).slice(0,60).join(' '));
// think: 한 번 던지는 데 걸리는 시간(초), acc: 맞는 글자를 고를 확률
const KIDS={'서툰 아이':[6.5,.6],'보통 아이':[4.5,.78],'잘하는 아이':[3,.92],'마구 던지는 아이':[1.3,-1]};
function play(w,s,[think,acc],seed,ups){
  const g=new Game({open:WORLDS[w].open,st:STAGES[w][s],seed,pace,ups,help:+process.argv[3]||0});let next=2,R=(()=>{let a=seed*77+5;return()=>(a=(a*16807)%2147483647)/2147483647})(),un=0,tot=0;
  while(!g.done&&g.t<600){
    const dt=1/20;const hold=g.real>next-1.2;g.real=(g.real||0)+dt;g.step(dt,hold);g.take();
    if(g.gauge>=g.GMAX&&g.E.length>1)g.parade();const L=g.E.filter(e=>e.x<1260);for(const e of L){tot++;if(!g.tray.some(c=>c&&g.good(e,c)))un++;}
    if(g.real>next){next=g.real+think*(.7+R()*.6);const e=L.sort((a,b)=>a.x-b.x)[0];if(!e){next=g.real+.5;continue;}
      const good=[],any=[];g.tray.forEach((c,i)=>{if(!c)return;(g.good(e,c)?good:any).push(i);});
      const i=acc<0?(a=>a.length?a[Math.floor(R()*a.length)]:null)([...good,...any]):R()<(e.boss&&e.wrong?Math.max(acc,.88):acc)&&good.length?good[Math.floor(R()*good.length)]:any.length?any[Math.floor(R()*any.length)]:null;if(i==null)continue;
      const c=g.tray[i];let pos=e.boss?e.pos:0;if(!e.boss&&e.kind!='g'&&!e.armor){const q=sols(e.word,e.open).find(x=>x.c==c);pos=q?q.i:e.open.findIndex(Boolean);}
      g.drop(i,e.id,pos);}
  }
  return{win:g.done=='win',t:g.real,rate:g.rate||0,stars:g.stars,un:un/Math.max(1,tot)};
}
for(const [k,p] of Object.entries(KIDS)){if(process.argv[4]&&!k.includes(process.argv[4]))continue;console.log('\n'+k);
  for(let w=0;w<5;w++)console.log(WORLDS[w].id.padEnd(8),STAGES[w].map((_,s)=>{const ups=w<1?{}:{fast:Math.min(3,w),power:Math.min(2,w-1),heart:Math.min(2,w>>1),tray:w>2?1:0};
    const r=Array.from({length:N},(_,i)=>play(w,s,p,i*13+w*5+s+1,ups)),m=f=>r.reduce((a,x)=>a+f(x),0)/N;
    return`${String(Math.round(m(x=>x.win)*100)).padStart(3)}% ${Math.round(m(x=>x.t))}s ★${m(x=>x.rate).toFixed(1)} +${Math.round(m(x=>x.stars))} 못풂${Math.round(m(x=>x.un)*100)}%`}).join(' | '));}
