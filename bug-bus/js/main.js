import {V,resize,start,tick,img,advance,letGo,SND} from './view.js';
import {Game,sols} from './engine.js';
import {WORDS,EXTRA} from './words.js';
import {WORLDS,STAGES,UPS,POWER,OUTRO} from './stages.js';
import * as S from './sound.js';
const ui=document.getElementById('ui'),KEY='bugbus1';
const D={r:{},help:{},star:0,up:{},dex:{},pace:1,m:.5,v:1,s:.7,all:false,intro:{},tip:{},hi:0,end:false};
const num=(v,d,a,b)=>typeof v=='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):d;
// 저장한 것이 깨져 있어도 놀 수 있게 하나씩 살핀다
function mend(q){const o={...D};if(!q||typeof q!='object')q={};for(const k of ['r','help','up','dex','intro','tip'])o[k]=q[k]&&typeof q[k]=='object'&&!Array.isArray(q[k])?{...q[k]}:{};
  for(const k in o.r)o.r[k]=num(o.r[k],0,0,3);for(const k in o.help)o.help[k]=num(o.help[k],0,0,9);for(const u of UPS)o.up[u.id]=Math.round(num(o.up[u.id],0,0,u.cost.length));
  o.star=Math.round(num(q.star,0,0,1e7));o.hi=num(q.hi,0,0,1e6);o.pace=[.72,1,1.3].includes(q.pace)?q.pace:1;for(const k of 'mvs')o[k]=num(q[k],D[k],0,1);o.all=!!q.all;o.end=!!q.end;return o;}
let sv;try{sv=mend(JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){sv=mend();}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv));}catch(e){}};
Object.assign(S.vol,{m:sv.m,v:sv.v,s:sv.s});
V.known=w=>!!sv.dex[w]||V.seen.has(w);V.tipNew=k=>{if(sv.tip[k])return false;sv.tip[k]=1;save();return true;};
V.mean=w=>WORDS[w]?WORDS[w].k:EXTRA[w]||'';
const T=(w,hot=-1)=>[...w].map((c,i)=>`<span class="t ${'aeiou'.includes(c)?'v':''} ${i==hot?'hot':''}">${c}</span>`).join('');
const pic=w=>`img/w/${w}.webp`;
// 화면 만들기: html을 넣고 data-a 단추에 할 일을 붙인다
let timer=null;
function show(html,act={}){clearInterval(timer);ui.innerHTML=html;ui.onclick=ev=>{const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;S.init();const[k,...a]=b.dataset.a.split(':');if(!b.dataset.q)S.fx('click');act[k]&&act[k](...a,b);};const f=ui.querySelector('[autofocus]');f&&f.focus({preventScroll:true});}
const bgScene=(i=0)=>{V.g=null;V.paused=true;V.back=i;paintBack(i);};
// i: 마을 번호, 'title', 'map', 'felt'
function paintBack(i){const c=document.getElementById('cv'),x=c.getContext('2d'),W=c.width,H=c.height,b=img(i=='felt'?'tex/felt.jpg':`b/${typeof i=='number'?WORLDS[i].id:i}.jpg`);
  const go=()=>{if(V.g||V.back!=i)return;const d=W/innerWidth,s=V.sc*d;x.setTransform(1,0,0,1,0,0);if(i=='felt'){x.scale(s,s);x.fillStyle=x.createPattern(b,'repeat');x.fillRect(0,0,W/s,H/s);const g=x.createRadialGradient(640,300,200,640,360,900);g.addColorStop(0,'rgba(20,30,30,0)');g.addColorStop(1,'rgba(16,24,28,.45)');x.fillStyle=g;x.fillRect(0,0,W/s,H/s);return;}
    const k=Math.max(W/1600,H/900);if(V.ox>161*V.sc||V.oy>91*V.sc)x.drawImage(b,(W-1600*k)/2,(H-900*k)/2,1600*k,900*k);x.drawImage(b,V.ox*d-160*s,V.oy*d-90*s,1600*s,900*s);if(typeof i=='number'){x.fillStyle='rgba(30,22,14,.18)';x.fillRect(0,0,W,H);}};
  b.complete&&b.naturalWidth?go():b.addEventListener('load',go,{once:true});}
addEventListener('resize',()=>{if(!V.g)paintBack(V.back||0);});
// ───── 첫 화면
function title(){
  bgScene('title');S.music('town');
  show(`<div class="scr"><h1 class="hid">버그가 버스로!</h1><div class="menu"><button class="btn big" data-a="play" autofocus>시작하기</button><button class="link" data-a="dex"><img src="img/u/book.svg" alt="">도감</button><button class="link" data-a="set"><img src="img/u/gear.svg" alt="">설정</button></div></div>`,{play:map,dex:()=>dex(),set:()=>settings(title)});
}
// ───── 지도
const rate=(w,s)=>sv.r[`${w}-${s}`]||0;
const NEED=7,sumW=w=>[0,1,2,3,4].reduce((a,s)=>a+rate(w,s),0);
const openS=(w,s)=>sv.all||rate(w,s)>0||(s>0?rate(w,s-1)>0:w==0||rate(w-1,4)>0&&sumW(w-1)>=NEED);
const three=n=>[1,2,3].map(i=>`<img src="img/t/star.webp" alt="" class="${i<=n?'':'no'}">`).join('');
const purse=()=>`<div class="purse"><img src="img/t/star.webp" alt=""><span>${sv.star}</span></div>`;
const MX=w=>128+256*w,MY=(w,s)=>222+98*(w%2?4-s:s);   // py/toy2.py의 지도 그림과 같은 자리
function map(){
  let now=null;for(let w=0;w<5&&!now;w++)for(let s=0;s<5&&!now;s++)if(!rate(w,s)&&openS(w,s))now=[w,s];
  bgScene('map');S.music('town');
  show(`<div class="scr"><div class="top"><button class="link cr" data-a="home"><img src="img/u/home_w.svg" alt="">처음으로</button><button class="link cr" data-a="free" style="margin-left:44px"><img src="img/u/infinity_w.svg" alt="">끝없이 막기</button><span class="gap"></span><button class="link cr" data-a="shop"><img src="img/u/shop_w.svg" alt="">능력 키우기</button>${purse()}</div>
  ${WORLDS.map((w,i)=>{const o=openS(i,0),part=i&&rate(i-1,4);return`${o?'':`<div class="shade" style="left:${i?256*i:-400}px;width:${i==4?700:256}px"></div>`}<div class="tag" style="left:${256*i+22}px"><b>${w.n}</b><small>${!o&&part?`앞 마을 별 ${sumW(i-1)}/${NEED}개`:w.s}</small></div>${[0,1,2,3,4].map(s=>`<button data-a="go:${i}:${s}" ${openS(i,s)?'':'disabled'} class="stop ${s==4?'boss':''} ${now&&now[0]==i&&now[1]==s?'now':''}" style="left:${MX(i)}px;top:${MY(i,s)}px" aria-label="${w.n} ${s+1}판${s==4?' 대장':''}, 별 ${rate(i,s)}개">${s==4?`<img src="img/c/${{beach:'s',forest:'l',snow:'w'}[w.id]||'b'}_ang1.webp" alt="">`:s+1}</button>${rate(i,s)?`<span class="r" style="left:${MX(i)+(s==4?46:40)}px;top:${MY(i,s)-13}px">${three(rate(i,s))}</span>`:''}`).join('')}`;}).join('')}
  ${now?`<img class="here" src="${pic('bus')}" alt="" style="left:${MX(now[0])-104}px;top:${MY(now[0],now[1])-40}px">`:''}</div>`,
  {home:title,shop,free:freeMenu,go:(w,s)=>{w=+w;s=+s;s==0&&!sv.intro[w]?story(w,()=>play(w,s)):play(w,s);}});
}
function story(w,then){const I=WORLDS[w].intro;let i=0;sv.intro[w]=1;save();const ex=[['bug','mug'],['bug','bus'],['cat','cot'],['web','wet'],['mug','hug']][w];
  bgScene(w);const st=()=>show(`<div class="scr"><h2 class="slip">${WORLDS[w].n}</h2><div class="stage3">${i==0?`<img src="img/c/n_ang1.webp" alt="" class="c" style="position:static"><img src="img/c/${w==4?'b_ang1':'f_ang1'}.webp" alt="" class="c" style="position:static;animation-delay:-1s"><img src="img/c/n_ang2.webp" alt="" class="c" style="position:static;animation-delay:-2s">`:`<img src="${pic(ex[0])}" alt=""><span>${T(ex[0])}</span><img src="img/u/go_w.svg" alt="" style="width:70px;height:70px"><span>${T(ex[1],[0,1,2].find(k=>ex[0][k]!=ex[1][k]))}</span><img src="${pic(ex[1])}" alt="" class="bump">`}</div><div class="talk">${I[i]}<button class="btn s" data-a="n" autofocus>${i<I.length-1?'다음':'지키러 가기'}</button></div></div>`,{n:()=>{i++;i<I.length?st():then();}});st();}
// ───── 판
let cur=null;
function play(w,s,o={}){
  const W=WORLDS[w],st=o.st||STAGES[w][s];cur={w,s,o};const open=o.open||W.open;
  const mute=sv.v==0||!S.ok();const g=new Game({open,st,ups:sv.up,pace:sv.pace,seed:(Date.now()&0xfffffff)+w*31+s,endless:!!o.endless,safe:!!o.safe,mute,first:w==0&&s==0&&!o.endless,help:o.endless?0:Math.min(3,sv.help[`${w}-${s}`]||0)});g.pace*=1-.08*(g.maxHp-5-g.u.heart);
  show('');start(g,W);S.music(st.boss?'boss':W.music);if(mute){V.rush=3;V.rushC='#4d7f9a';V.rushT='소리가 꺼졌어요. 그림을 보고 맞혀요';}if(!st.boss)setTimeout(()=>S.say('s/ready'),250);V.onpause=pause;V.onend=result;window.__g=g;
}
function pause(){if(!V.g||V.g.done)return;V.paused=true;letGo();show(`<div class="veil"></div><div class="card" style="width:560px"><h1>잠깐 멈춤</h1><div style="display:grid;gap:18px;margin-top:24px"><button class="btn" data-a="on" autofocus>이어서 하기</button><button class="btn y" data-a="re">처음부터 다시</button><button class="btn w" data-a="set"><img src="img/u/gear.svg" alt="">설정</button><button class="btn w" data-a="out">${V.g.endless?'여기서 끝내기':'지도로 나가기'}</button></div></div>`,
  {on:()=>{show('');V.paused=false;},re:()=>play(cur.w,cur.s,cur.o),out:()=>V.g.endless?result(V.g):map(),set:()=>settings(()=>{V.paused=false;pause();},true)});}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&V.g&&!V.paused)pause();});
const wbtn=(w,bad)=>`<button data-a="say:${w}" data-q="1" class="${bad?'bad':''}">${WORDS[w]?`<img src="${pic(w)}" alt="">`:''}${w}<small>${V.mean(w)}</small></button>`;
const sayW=w=>S.say([...[...w].map(c=>'l/'+c),.12,'w/'+w],{gap:.03});
function result(g){
  const{w,s,o}=cur;V.paused=true;const words=Object.keys(g.found),nw=words.filter(x=>!sv.dex[x]);words.forEach(x=>sv.dex[x]=1);const k=`${w}-${s}`,win=g.done=='win',end=g.endless;
  const first=win&&!end&&!sv.r[k];let bonus=win&&!end?g.rate*5+(first?20:0):0;const got=g.stars+bonus;if(!o.safe)sv.star+=got;let hi=false;if(end&&!o.safe&&g.pop>sv.hi){sv.hi=g.pop;hi=true;}if(win&&!end){sv.r[k]=Math.max(sv.r[k]||0,g.rate);delete sv.help[k];}if(!win&&!end)sv.help[k]=(sv.help[k]||0)+1;save();
  const miss=[...new Set(g.miss.filter(x=>x.length==3&&(WORDS[x]||EXTRA[x])&&!g.found[x]))].slice(0,5);const last=w==4&&s==4&&win&&!end;const ac=Math.round(g.acc*10);const nx0=s<4?[w,s+1]:w<4?[w+1,0]:null;
  const nx=nx0&&(rate(...nx0)||openS(...nx0))?nx0:null;const say=win?'s/win':end?'s/great':'s/again';setTimeout(()=>S.say(say),300);S.music('town');
  show(`<div class="veil"></div><div class="card" style="width:980px;padding:24px 40px 30px"><h1>${end?(o.safe?'연습 끝!':`${g.pop}마리를 막았어요!`):win?'마을을 지켰어요!':'말썽꾼이 울타리를 넘었어요'}</h1>
  ${end?`<div style="text-align:center;font-size:26px;color:#6b5a45;margin:8px">${o.safe?'':hi?'새 기록이에요!':`내 최고 기록은 ${sv.hi}마리`}</div>`:win?`<div class="stars3">${[1,2,3].map(i=>`<img src="img/t/star.webp" alt="" style="animation-delay:${i*.22}s" class="${i<=g.rate?'':'no'}">`).join('')}</div>${g.rate<3?`<p class="sm">하트를 하나도 안 잃고 10번 중 8번 맞히면 별 셋!</p>`:''}`:`<div class="row" style="margin:8px"><img src="img/c/n_ha.webp" alt="" style="width:120px"><span style="font-size:26px;max-width:540px;line-height:1.4">${sv.help[k]<=3?'괜찮아요. 다음에는 응원 하트를 하나 더 줄게요.':'모은 별로 능력을 키우면 더 쉬워져요.'}</span>${sv.pace>.72?'<button class="btn y s" data-a="easy">느긋하게 다시</button>':''}</div>`}
  <p class="sm" style="font-size:24px">${o.safe?'연습에서는 별을 모으지 않아요':`별 <b>+${got}</b>`}${g.thr?`, 10번 중 ${ac}번 맞혔어요`:''}${g.best>2?`, ${g.best}번 연속 성공!`:''}${nw.length?`<br>새 낱말 ${nw.length}개를 찾았어요`:''}${win&&!end&&s==4&&!nx&&!last?`<br>다음 마을은 이 마을에서 별 ${NEED}개를 모으면 열려요 (지금 ${sumW(w)}개)`:''}</p>
  ${words.length||miss.length?`<div style="text-align:center;font-size:22px;color:#6b5a45;margin-top:6px">${miss.length?'빨간 밑줄은 놓친 낱말이에요. ':''}눌러서 다시 들어 봐요</div><div class="wl" style="${win&&!end?'max-height:176px':'max-height:200px'}">${miss.map(x=>wbtn(x,1)).join('')}${words.map(x=>wbtn(x)).join('')}</div>`:''}
  <div class="row" style="margin-top:16px"><button class="btn w s" data-a="map">지도</button><button class="btn y s" data-a="shop"><img src="img/u/shop.svg" alt="">능력</button><button class="btn s ${win&&!end?'w':''}" ${win&&!end?'':'autofocus'} data-a="re">다시 하기</button>${last?'<button class="btn s" data-a="fin" autofocus>대장에게 가기</button>':win&&nx&&!end?`<button class="btn s" data-a="nx" autofocus>다음 판</button>`:''}</div></div>`,
  {say:sayW,map,shop,easy:()=>{sv.pace=.72;save();play(w,s,o);},re:()=>play(w,s,o),nx:()=>{nx[1]==0&&!sv.intro[nx[0]]?story(nx[0],()=>play(...nx)):play(...nx);},fin:ending});
}
function ending(){let i=0;sv.end=true;save();bgScene(0);S.music('town');const st=()=>{show(`<div class="scr"><div class="stage3" style="top:90px">${i<2?`<img src="img/c/${i?'b_oops':'b_zz'}.webp" alt="" style="width:270px;height:270px"><span>${T('mug')}</span><img src="${pic('mug')}" alt="">`:i==2?`<img src="${pic('dog')}" alt="" style="width:130px;height:130px"><img src="${pic('hug')}" alt="" class="bump"><span>${T('hug',0)}</span><img src="img/c/k_ha.webp" alt="" class="bump" style="width:260px;height:260px"><img src="${pic('cat')}" alt="" style="width:130px;height:130px">`:`<img class="c" style="position:static" src="img/c/n_ha.webp" alt=""><img class="c" style="position:static;width:290px;height:290px;animation-delay:-1s" src="img/c/k_ha.webp" alt=""><img class="c" style="position:static;animation-delay:-2s" src="img/c/f_ha.webp" alt="">`}</div><div class="talk">${OUTRO[i]}<button class="btn s" data-a="n" autofocus>${i<OUTRO.length-1?'다음':'함께 돌아가기'}</button></div></div>`,{n:()=>{i++;i<OUTRO.length?st():map();}});if(i==1)S.say('s/hug');if(i==2){S.say(['l/h',.05,'w/hug']);S.fx('win');}};st();}
// ───── 끝없이 막기와 연습
let fo={open:[1,0,0],safe:false};
function freeMenu(){const O=[['첫소리',[1,0,0]],['끝소리',[0,0,1]],['가운데 모음',[0,1,0]],['세 글자 모두',[1,1,1]]];
  bgScene('felt');const st=()=>show(`<div class="scr"><div class="back"><button class="link cr" data-a="map"><img src="img/u/home_w.svg" alt="">지도</button></div><h2>끝없이 막기</h2><div class="card" style="width:820px;top:55%"><div class="lab" style="margin-top:0">어느 자리를 바꿀까요?</div><div class="seg">${O.map((o,i)=>`<button data-a="o:${i}" class="${o[1].join()==fo.open.join()?'on':''}">${o[0]}</button>`).join('')}</div>
  <div class="lab">하트가 줄어들까요?</div><div class="seg"><button data-a="h:0" class="${fo.safe?'':'on'}">도전 (하트가 없어지면 끝)</button><button data-a="h:1" class="${fo.safe?'on':''}">연습 (끝나지 않음)</button></div>${paceSeg()}
  <div class="row" style="margin-top:30px"><button class="btn" data-a="go" autofocus>시작</button><span style="font-size:25px;color:#6b5a45">내 최고 기록 ${sv.hi}마리</span></div></div></div>`,
  {map,o:i=>{fo.open=O[i][1];st();},h:i=>{fo.safe=i=='1';st();},pace:p=>{sv.pace=+p;save();st();},go:()=>{const k=fo.open.join('');const w={'100':0,'001':1,'010':2,'111':4}[k];play(w,0,{endless:true,safe:fo.safe,open:fo.open,st:{n:1e9,gap:6,v:29,f:.16,a:.14,g:.12,fog:fo.open.every(Boolean)?.2:0,up:.12}});}});st();}
const paceSeg=()=>`<div class="lab">빠르기</div><div class="seg">${[[.72,'느긋하게'],[1,'보통'],[1.3,'빠르게']].map(([p,n])=>`<button data-a="pace:${p}" class="${sv.pace==p?'on':''}">${n}</button>`).join('')}</div>`;
// ───── 능력
function shop(){bgScene('felt');const st=()=>show(`<div class="scr"><div class="back"><button class="link cr" data-a="map"><img src="img/u/home_w.svg" alt="">지도</button></div><h2>능력 키우기</h2>${purse()}<div class="shop">${UPS.map(u=>{const l=sv.up[u.id]||0,c=u.cost[l],ic={tray:'bag',fast:'wind',heart:'shield',slow:'glass',power:'muscle',magnet:'magnet'}[u.id];return`<div><img class="i" src="img/u/${ic}.webp" alt=""><div class="lb"><h3>${u.n} <span class="dots">${u.cost.map((_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span></h3><p>${u.d}</p>${c?`<button class="btn y s" data-a="buy:${u.id}" ${sv.star<c?'disabled':''}><img src="img/t/star.webp" alt="">${c}</button>`:'<span class="full">다 키웠어요</span>'}</div></div>`;}).join('')}</div></div>`,
  {map,buy:id=>{const u=UPS.find(u=>u.id==id),l=sv.up[id]||0;if(sv.star>=u.cost[l]){sv.star-=u.cost[l];sv.up[id]=l+1;save();S.fx('buy');st();}}});st();}
// ───── 도감
const LW={...SND,q:'queen',x:'fox',y:'yam'};
function dex(tab='word'){bgScene('felt');S.music('town');const all=Object.keys(WORDS),n=all.filter(w=>sv.dex[w]).length,ex=Object.keys(sv.dex).filter(w=>EXTRA[w]);
  show(`<div class="scr"><div class="back"><button class="link cr" data-a="home"><img src="img/u/home_w.svg" alt="">처음으로</button></div><h2>도감</h2><div class="tabs seg"><button data-a="t:word" class="${tab=='word'?'on':''}">낱말 ${n}/${all.length}</button><button data-a="t:abc" class="${tab=='abc'?'on':''}">알파벳 소리</button><button data-a="t:pow" class="${tab=='pow'?'on':''}">물건의 힘</button></div>
  <div class="dex">${tab=='word'?`<div class="wl">${all.map(w=>sv.dex[w]?wbtn(w):`<button class="un" disabled aria-label="아직 못 찾은 낱말"><img src="${pic(w)}" alt="">?<small>&nbsp;</small></button>`).join('')}${ex.map(w=>wbtn(w)).join('')}</div>`
  :tab=='abc'?`<div class="ab">${[...'abcdefghijklmnopqrstuvwxyz'].map(c=>`<button data-a="l:${c}" data-q="1" class="${'aeiou'.includes(c)?'v':''}">${c.toUpperCase()} ${c}<img src="${c=='q'?'img/u/queen.webp':pic(LW[c])}" alt="${LW[c]}"></button>`).join('')}<div class="tip">누르면 이름, 소리, 낱말을 들려줘요</div></div>`
  :`<div class="pw">${Object.entries(POWER).map(([k,p])=>`<div><div style="font-size:30px;color:${p.c}">${p.n}</div><div style="font-size:21px;line-height:1.3;height:34px">${p.d}</div><div style="display:flex;gap:4px;height:58px">${all.filter(w=>WORDS[w].p==k).slice(0,6).map(w=>`<img src="${pic(w)}" alt="${w}" style="width:54px;height:54px">`).join('')}</div></div>`).join('')}</div>`}</div></div>`,
  {home:title,t:t=>dex(t),say:sayW,l:c=>S.say(['n/'+c,.15,'l/'+c,.15,c=='q'?'s/queen':'w/'+LW[c]])});}
// ───── 설정
function settings(back,over){if(!over)bgScene('felt');const st=()=>show(`${over?'<div class="veil"></div>':''}<div class="card" style="width:760px;padding:28px 48px"><h1>설정</h1>${over?'':paceSeg()}<div class="lab">소리 크기</div>${[['m','음악'],['v','목소리'],['s','효과음']].map(([k,n])=>`<label style="display:flex;align-items:center;gap:20px;font-size:26px"><span style="width:90px">${n}</span><input type="range" min="0" max="1" step=".05" value="${sv[k]}" data-k="${k}"></label>`).join('')}
  ${over?'':`<div class="lab">선생님께</div><div class="seg"><button data-h="all" class="${sv.all?'on':''}">모든 마을 열기 ${sv.all?'켜짐':'꺼짐'}</button><button data-h="wipe">기록 지우기</button></div><p class="sm" style="text-align:left">두 단추는 3초 동안 꾹 눌러야 바뀌어요.</p>`}
  <div class="row" style="margin-top:24px"><button class="btn" data-a="ok" autofocus>다 됐어요</button></div><div style="font-size:17px;color:#8a744f;text-align:center;margin-top:14px">목소리는 컴퓨터로 만든 미국식 발음입니다. 기록은 이 기기에만 남습니다.</div></div>`,
  {ok:back,pace:p=>{sv.pace=+p;save();st();}});st();
  const stop=()=>{if(hold){clearTimeout(hold.t);hold.b.classList.remove('hold');hold=null;}};let hold=null;
  ui.onpointerdown=ev=>{const b=ev.target.closest('[data-h]');if(!b)return;b.classList.add('hold');hold={b,t:setTimeout(()=>{const k=b.dataset.h;stop();if(k=='all')sv.all=!sv.all;else{const{m,v,s}=sv;sv=mend({m,v,s});window.__sv=sv;}save();S.fx('buy');st();},3000)};};ui.onpointerup=ui.onpointerleave=ui.onpointercancel=stop;
  ui.oninput=e=>{const k=e.target.dataset.k;if(k){sv[k]=S.vol[k]=+e.target.value;S.setVol();save();}};ui.onchange=e=>{if(e.target.dataset.k=='v')S.say('w/bus');};}
document.querySelector('#turn button').onclick=e=>e.target.parentNode.classList.add('off');
addEventListener('pointerdown',()=>S.init(),{capture:true});addEventListener('contextmenu',e=>e.preventDefault());
resize();show('<div class="load">글자 블록을 꺼내는 중<div class="bar"><i></i></div></div>');
const bar=q=>{const i=ui.querySelector('.bar i');if(i)i.style.width=q*100+'%';};
const pre=(l)=>Promise.all(l.map(p=>{const i=img(p);return i.complete?0:new Promise(o=>{i.onload=i.onerror=o;setTimeout(o,8000);});}));
Promise.all([Promise.race([S.preload(bar).catch(()=>{}),new Promise(o=>setTimeout(o,20000))]),pre(['b/title.jpg','tex/paper.jpg','tex/wood.jpg','tex/felt.jpg']),document.fonts.load('40px DoHyeon','가'),document.fonts.load('bold 40px Andika','a')]).then(()=>{Object.assign(window,{__V:V,__play:play,__adv:advance,__sv:sv,__res:result,__end:ending,__map:map,__dex:dex,__shop:shop,__free:freeMenu,__set:()=>settings(title),__story:story});title();requestAnimationFrame(tick);
  setTimeout(()=>{for(const w in WORDS)img(`w/${w}.webp`);for(const w of WORLDS)img(`b/${w.id}.jpg`);img('b/map.jpg');for(const u of ['trophy.webp','shuffle_w.svg','ear.svg','ice.svg','point.svg'])img('u/'+u);for(const t of ['heart','star','ghost','c','v','d','g','dy','du','db','dc','tray6','tray7','tray8'])img(`t/${t}.webp`);for(const k of 'nfabslw')for(const m of ['ang1','ang2','oops','ha'])img(`c/${k}_${m}.webp`);},400);});
