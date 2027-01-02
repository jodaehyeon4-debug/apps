import * as C from '../js/core.js';
const {ING,IK,DISH,DK,rate,dayOf,Day,newGame,slotsOf,priceOf,capOf,used,canMake,offers,GOODS}=C;
const cst=(S,k)=>DISH[k].use.reduce((a,i)=>a+priceOf(S,i),0);
// 정책: 손님 c에게 줄 간식 순서
const POL={
 match:(S,D,c)=>D.dish.map(k=>({k,h:rate(k,c).h})).filter(x=>x.h).sort((a,b)=>b.h-a.h||DISH[b.k].p-DISH[a.k].p).map(x=>x.k),
 pricey:(S,D,c)=>D.dish.filter(k=>rate(k,c).h).sort((a,b)=>DISH[b].p-DISH[a].p),
 oni:(S,D,c)=>['onigiri'].filter(k=>rate(k,c).h),
 gogu:(S,D,c)=>(D.dish.includes('goguma')?['goguma']:['onigiri']).filter(k=>rate(k,c).h),
 cheap2:(S,D,c)=>(D.dish.includes('goguma')?['onigiri','goguma']:['onigiri']).filter(k=>rate(k,c).h),
 slot:(S,D,c)=>D.dish.filter(k=>rate(k,c).h).sort((a,b)=>DISH[b].p/DISH[b].use.length-DISH[a].p/DISH[a].use.length),
};
function buy(S,pol){const D=dayOf(S.day,S.seed),cs=D.pool.flat().slice();for(let i=0;i<(D.sp?.[1]||0)+(S.own.bell?1:0)+(S.own.flyer?2:0);i++)cs.push(cs[i*3%cs.length]);
 let cash=S.cash,spent=0;const st=S.stock,res=Object.fromEntries(IK.map(k=>[k,0])),cart={};
 const add=k=>{let c=0,n=0;const lack={};for(const i of DISH[k].use){lack[i]=Math.max(0,res[i]+1-(st[i]||0));c+=lack[i]*priceOf(S,i);n+=lack[i];if((cart[i]||0)+lack[i]>capOf(S,i))return false}if(c>cash||n>slotsOf(S)-used(st))return false;for(const i of DISH[k].use){st[i]=(st[i]||0)+lack[i];cart[i]=(cart[i]||0)+lack[i];res[i]++}cash-=c;spent+=c;return true};
 const v=c=>{const o=POL[pol](S,D,c);return o.length?DISH[o[0]].p-cst(S,o[0]):-1};cs.sort((a,b)=>v(b)-v(a));
 for(const c of cs){for(const k of POL[pol](S,D,c))if(add(k))break}
 S.cash-=spent;S.spent=spent}
function play(S,pol,o){const d=new Day(S);let busy=0,ck=null,react=0,r=C.rng(S.seed*3+S.day);const min=pol=='match'?2:1;
 for(let g=0;!d.over&&g<1e5;g++){const dt=.1;d.update(dt);if(d.mag&&r()<.08)d.shoo();if(d.sale>0&&o.sample&&d.tray.length&&r()<.03)d.sample(0);if(ck){busy-=dt;if(busy<=0){d.finish(ck,r()<o.good?1:0);ck=null}}react-=dt;if(react>0)continue;react=o.react;
  d.oven.forEach((v,i)=>{if(['done','burnt'].includes(d.ovenState(v)))d.take(i)});
  const cs=d.slots.map((c,i)=>({c,i})).filter(x=>x.c&&!x.c.out).sort((a,b)=>a.c.p-b.c.p);let did=0;
  for(const{c,i}of cs){const pr=POL[pol](S,d.D,c);const t=d.tray.map((t,j)=>({j,h:rate(t.k,c).h,r:pr.indexOf(t.k)})).filter(x=>x.h>=min&&(x.r>=0||pol=='match')).sort((a,b)=>a.r-b.r)[0];if(t){d.serve(t.j,i);did=1;break}}if(did)continue;
  if(!ck){const have={};d.tray.forEach(t=>have[t.k]=(have[t.k]||0)+1);d.oven.forEach(v=>v&&(have.goguma=(have.goguma||0)+1));
   for(const{c,i}of cs){const pr=POL[pol](S,d.D,c);const hk=pr.find(k=>have[k]);if(hk){have[hk]--;continue}const m=pr.find(k=>d.can(k));if(m){d.start(m);if(DISH[m].how!='oven'){ck=m;busy=o.spd*(['press','drop'].includes(DISH[m].how)?(S.own.mould?.45:1):(S.own.mixer?.45:1))}did=1;break}
    if(!pr.some(k=>canMake(S.stock,k))&&!(d.oven.some(Boolean)&&pr.includes('goguma'))){const any=d.tray.findIndex(t=>rate(t.k,c).h);if(any>=0)d.serve(any,i);else d.lose(i,'none');did=1;break}}}
 }return d}
const SK={kid:{spd:4,react:.8,good:.55,sample:1},ace:{spd:3,react:.5,good:.85,sample:1}};
const SHOP={v1:['vinyl','shelf','cart','rent'],v2:['vinyl','mixer','chair','scare'],c1:['canvas','mixer','chair','scare'],c2:['canvas','brazier2','sign','flyer'],c3:['canvas','bell','cart','flyer'],c4:['canvas','shelf','chair','rent'],m1:['mould','shelf','cart','rent'],m2:['mould','vinyl','sign','rent'],p1:['pretty','mixer','sign','flyer'],p2:['pretty','shelf','cart','rent'],i1:['canvas','shelf','icebox','rent'],x:['canvas','brazier2','chair','scare'],std:['canvas','shelf','cart','rent','chair','mixer','bell','mould','brazier2','flyer','icebox','sign'],none:[],tent:['canvas'],braz:['canvas','brazier2','cart','rent','shelf','chair','bell'],noslot:['canvas','mixer','chair','sign','bell','mould'],late:['canvas','mixer','cart','rent'],shelfonly:['canvas','shelf','chair','sign'],vinyl:['vinyl','shelf','cart','rent'],pretty:['pretty','shelf','cart','rent'],mould:['mould','shelf','cart','rent'],s_ch_r:['canvas','shelf','chair','rent'],s_c_ice:['canvas','shelf','cart','icebox','sign'],bz:['canvas','brazier2','cart','rent'],fl:['canvas','flyer','cart','rent'],bellv:['canvas','shelf','bell','rent'],scare:['canvas','shelf','scare','rent']};
const N=50;
for(const [pol,sk,sh] of (process.argv[2]?[process.argv.slice(2)]:[['match','ace','std'],['match','kid','std'],['pricey','kid','std'],['slot','kid','std'],['cheap2','kid','std'],['gogu','kid','braz'],['oni','kid','std'],['match','kid','none'],['match','kid','tent']])){
 const A=Array.from({length:5},()=>({w:0,e:0,r:0,tip:0,ms:0,c:0,h3:0,n:0}));let days=0,wins=0;
 for(let g=0;g<N;g++){const S=newGame(g*13+7);for(;S.day<40;S.day++){if(!C.canAny(S)||S.cash<1000){S.debt=2000-S.cash;S.cash=2000};buy(S,pol);const d=play(S,pol,SK[sk]),L=d.close(S.spent);if(S.day<5){const a=A[S.day];a.w+=L.win;a.e+=L.net;a.r+=L.rival;a.tip+=L.tips;a.ms+=L.miss.length;a.c+=S.cash;a.h3+=L.hearts[3];a.n+=L.hearts[1]+L.hearts[2]+L.hearts[3];wins+=L.win}
  if(S.lost>=3){days+=S.day+1;break}const of=offers(S),k=SHOP[sh].filter(k=>of.includes(k)).find(k=>GOODS[k].p<=S.cash-3200);if(k){S.cash-=GOODS[k].p;S.own[k]=1}}}
 console.log(`${pol}/${sk}/${sh}: 닷새 평균 승 ${(wins/N).toFixed(2)} | `+A.map((a,i)=>`${i+1}일 ${(a.w/N*100).toFixed(0)}% 번${(a.e/N/1000).toFixed(1)}k 감${(a.r/N/1000).toFixed(1)}k 놓${(a.ms/N).toFixed(1)}`).join(' | ')+` | 닷새 뒤 돈 ${(A[4].c/N).toFixed(0)} | 끝없는 ${(days/N).toFixed(1)}일`)}
