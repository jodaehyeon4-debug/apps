// 가상 학생이 규칙만으로 장사해 본다. node bot.mjs
import * as C from '../js/core.js';
const {ING,IK,DISH,DK,rate,dayOf,Day,newGame,slotsOf,priceOf,capOf,used,canMake,offers,GOODS}=C;
// 수준: smart 손님에 맞춰 장보기, naive 아무거나 고르게
function buy(S,lv,r){const D=dayOf(S.day,S.seed),cs=D.pool.flat().slice();for(let i=0;i<(D.sp?.[1]||0);i++)cs.push(cs[r()*cs.length|0]);const cart={};let cash=S.cash-(S.day==0?0:lv=='smart'?0:0),spent=0;const st=S.stock;const free=()=>slotsOf(S)-used(st);
 const add=k=>{let need={};DISH[k].use.forEach(i=>need[i]=(need[i]||0)+1);const plan={...res};let c=0,n=0;for(const i in need){const lack=Math.max(0,plan[i]+need[i]-(st[i]||0));if(lack){c+=lack*priceOf(S,i);n+=lack;if((cart[i]||0)+lack>capOf(S,i))return false}}if(c>cash||n>free())return false;for(const i in need){const lack=Math.max(0,plan[i]+need[i]-(st[i]||0));st[i]=(st[i]||0)+lack;cart[i]=(cart[i]||0)+lack;res[i]+=need[i]}cash-=c;spent+=c;return true};const res=Object.fromEntries(IK.map(k=>[k,0]));
 if(lv=='smart')cs.sort((a,b)=>val(S,D,b)-val(S,D,a));else cs.sort(()=>r()-.5);
 for(const c of cs){const o=D.dish.filter(k=>rate(k,c).h).sort((a,b)=>score(S,b,c)-score(S,a,c));if(lv=='naive'){const k=D.dish[r()*D.dish.length|0];add(k)}else for(const k of o)if(add(k))break}
 S.cash-=spent;S.spent=spent}
const cst=(S,k)=>DISH[k].use.reduce((a,i)=>a+priceOf(S,i),0),score=(S,k,c)=>DISH[k].p-cst(S,k)+(rate(k,c).h==3?250:0)-DISH[k].use.length*60,val=(S,D,c)=>Math.max(...D.dish.map(k=>rate(k,c).h?score(S,k,c):-9e9));
function play(S,lv,r){const spd={smart:3.0,mid:4,naive:5}[lv],good={smart:.85,mid:.6,naive:.45}[lv],d=new Day(S);let busy=0,ck=null,react=0;
 for(let g=0;!d.over&&g<1e5;g++){const dt=.1;d.update(dt);if(d.mag&&r()<.05)d.shoo();if(d.sale>0&&lv!='naive'&&d.tray.length&&r()<.02)d.sample(0);if(ck){busy-=dt;if(busy<=0){d.finish(ck,r()<good?1:0);ck=null}}react-=dt;if(react>0)continue;react=.5+(lv=='naive'?.7:0);
  d.oven.forEach((o,i)=>{if(d.ovenState(o)=='done'||d.ovenState(o)=='burnt')d.take(i)});
  const cs=d.slots.map((c,i)=>({c,i})).filter(x=>x.c&&!x.c.out).sort((a,b)=>a.c.p-b.c.p);let did=0;
  for(const {c,i} of cs){const min=lv=='naive'?1:2;const t=d.tray.map((t,j)=>({j,h:rate(t.k,c).h})).filter(x=>x.h>=min).sort((a,b)=>b.h-a.h)[0];if(t){d.serve(t.j,i);did=1;break}}if(did)continue;
  if(!ck){const wantd={};d.tray.forEach(t=>wantd[t.k]=(wantd[t.k]||0)+1);d.oven.forEach(o=>o&&(wantd.goguma=(wantd.goguma||0)+1));
   for(const {c,i} of cs){const o=d.D.dish.map(k=>({k,h:rate(k,c).h})).filter(x=>x.h).sort((a,b)=>b.h-a.h||DISH[b.k].p-DISH[a.k].p);if(o.some(x=>wantd[x.k]&&x.h>=2)){const x=o.find(x=>wantd[x.k]);wantd[x.k]--;continue}const m=o.find(x=>d.can(x.k));if(m){d.start(m.k);if(DISH[m.k].how!='oven'){ck=m.k;busy=spd*(['press','drop'].includes(DISH[m.k].how)?(S.own.mould?.45:1):(S.own.mixer?.45:1))}did=1;break}if(!o.some(x=>canMake(S.stock,x.k))&&!d.oven.some(Boolean)&&!d.tray.length){d.lose(i,'none');did=1;break}
    if(!d.tray.some(t=>rate(t.k,c).h)&&d.tray.length>=3){d.lose(i,'none');break}}}
 }return d}
const lvls=process.argv[2]?[process.argv[2]]:['smart','mid','naive'];
for(const lv of lvls){const N=60,A=Array.from({length:5},()=>({w:0,e:0,r:0,sp:0,st:0,ms:0,t:0,c:0}));let days=0,full=0;for(let g=0;g<N;g++){const S=newGame(g+1),r=C.rng(g*77+5);
 for(;S.day<60;S.day++){if(S.cash<2000)S.cash=2000;const c0=S.cash;buy(S,lv=='mid'?'smart':lv,r);const d=play(S,lv,r),L=d.close(S.spent);if(S.day<5){const a=A[S.day];a.w+=L.win;a.e+=L.earn;a.r+=L.rival;a.sp+=L.spent;a.st+=L.star.filter(Boolean).length;a.ms+=L.miss.length;a.t+=d.t;a.c+=S.cash}
  if(S.lost>=3){days+=S.day+1;break}
  const of=offers(S),like=lv=='naive'?of.sort(()=>r()-.5):['canvas','shelf','cart','rent','chair','mixer','bell','mould','brazier2','flyer','icebox','sign'].filter(k=>of.includes(k));const k=like.find(k=>GOODS[k].p<=S.cash-(lv=='naive'?0:3200));if(k){S.cash-=GOODS[k].p;S.own[k]=1}}if(S.day>=60)full++}
 console.log(lv);A.forEach((a,i)=>console.log(` ${i+1}일 승률 ${(a.w/N*100).toFixed(0)}% 번 돈 ${(a.e/N).toFixed(0)} 감투 ${(a.r/N).toFixed(0)} 재료 ${(a.sp/N).toFixed(0)} 별 ${(a.st/N).toFixed(1)} 놓침 ${(a.ms/N).toFixed(1)} 시간 ${(a.t/N).toFixed(0)}초 저녁돈 ${(a.c/N).toFixed(0)}`));console.log(' 끝없는 장날 평균',(days/(N-full||1)).toFixed(1),'일, 60일 넘김',full)}
