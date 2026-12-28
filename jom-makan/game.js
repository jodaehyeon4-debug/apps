// 좀 마칸! 진행. S: 저장되는 여행 상태, V: 화면 상태, D: 오늘 장사
const $=q=>document.querySelector(q),scr=$('#scr'),ov=$('#ov');
const LAST=7,KEY='jm_save1',AKEY='jm_album1';
let S=null,V={s:'title'},D=null,A={reg:[],best:0};
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const jong=w=>{const c=w.charCodeAt(w.length-1)-0xac00;return c>=0&&c<11172?c%28:0};
const J=(w,p)=>{const[a,b]=p.split('/'),j=jong(w);return w+(a==='으로'?(j&&j!==8?a:b):(j?a:b))};
const rm=n=>'RM '+n;
function load(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
A=Object.assign(A,load(AKEY)||{});
const save=()=>{store(KEY,S);store(AKEY,A)};
const fresh=()=>({v:1,day:1,at:'kl',prev:null,money:40,stars:0,lives:3,known:['lemak'],reg:[],stock:{},up:{},tier:1,easy:0,got:0,cards:[],slips:0});
const lvl=k=>S.up[k]||0,slots=()=>3+lvl('slot'),cap=()=>14+8*lvl('cool'),burners=()=>2+lvl('burner');
const isHome=d=>DISH[d].home===S.at||DISH[d].home==='all';
const cost=d=>Math.max(1,Math.round(DISH[d].cost*(DISH[d].home===S.at?.6:1)));
const price=(d,t=S.tier)=>Math.round(DISH[d].price*(isHome(d)?1:1.25)*[.8,1,1.2][t]);
function star(n=1){S.stars=Math.max(0,S.stars+n);if(n>0)S.got+=n}

/* ---------- 틀 ---------- */
function fit(){const k=Math.min(innerWidth/1280,innerHeight/720);$('#stage').style.transform=`scale(${k}) translate(-50%,-50%)`}
addEventListener('resize',fit);fit();
let tt;function toast(m,ms=1900){$('#toast').innerHTML=`<span>${m}</span>`;clearTimeout(tt);tt=setTimeout(()=>$('#toast').innerHTML='',ms)}
function pop(x,y,t){const e=document.createElement('div');e.className='pop';e.style.cssText=`left:${x}px;top:${y}px`;e.innerHTML=t;$('#stage').append(e);setTimeout(()=>e.remove(),1100)}
function banner(h,p,bad,ms=2400){const e=document.createElement('div');e.className='big'+(bad?' bad':'');e.innerHTML=`<h1>${h}</h1><p>${p}</p>`;$('#stage').append(e);setTimeout(()=>e.remove(),ms)}
const hearts=()=>[0,1,2].map(i=>ic(i<S.lives?'heart':'heart0')).join('');
const sndB=()=>`<button data-a="snd" aria-label="소리 켜고 끄기">${ic(Snd.on?'snd':'mute')}</button>`;
function hud(mid=''){return `<div class="hud"><span class="t">${S.day>LAST?'마지막 날':S.day+'일째'}</span><span>${REG[S.at].n}</span><span class="hs">${hearts()}</span><span class="ms">${mid}</span><span class="sp"></span><span class="st">${ic('star')} <span class="sn">${S.stars}</span></span><span class="m">${rm(S.money)}</span><button data-a="album" aria-label="여행 수첩">${svg(48,48,P('M8 6L40 6L40 42L8 42Z',C.pink,3.5)+L('M15 6L15 42',3.5)+E(28,22,7,7,C.yel,3))}</button>${sndB()}</div>`}
function hudUp(){const h=$('.hud');if(!h)return;h.querySelector('.hs').innerHTML=hearts();h.querySelector('.sn').textContent=S.stars;h.querySelector('.m').textContent=rm(S.money)}
// 목숨: 다 잃으면 별이 하나 줄고 다시 세 개가 된다
function hurt(why){S.lives--;S.slips++;if(D)D.lost++;Snd.play('bad');
  if(S.lives<=0){const had=S.stars>0;star(-1);S.lives=3;if(D)D.rest=3;banner('앗! 목숨을 다 잃었어요',had?`별이 1개 줄었어요. 숨을 고르고 다시 해요. ${why}`:`숨을 고르고 다시 해요. ${why}`,1,3000)}
  else toast(why,2300);hudUp()}

/* ---------- 지도 ---------- */
const MX=x=>190+x*.9,MY=y=>66+y*.9,PT=r=>[MX(MAP[r].c[0]),MY(MAP[r].c[1])];
const LB={perlis:[20,104],kedah:[20,150],penang:[20,196],perak:[20,242],selangor:[20,300],kl:[20,350],nsembilan:[20,400],melaka:[20,450],kelantan:[430,92],terengganu:[490,176],pahang:[500,276],johor:[470,482],sarawak:[780,440],sabah:[1040,128]};
const sea2=(a,b)=>['sabah','sarawak'].includes(a)!==['sabah','sarawak'].includes(b);
function fare(r){if(r===S.at)return 0;if(sea2(r,S.at))return 30;const[a,b]=PT(r),[c,d]=PT(S.at);return 3+Math.round(Math.hypot(a-c,b-d)/28)}
function mapSvg(sel){const waves=[[560,120],[900,90],[640,250],[980,330],[90,560],[560,400],[1180,420],[700,330]].map(([x,y])=>L(`M${x} ${y}q12 -10 24 0t24 0`,4,'#5fd0d8')).join('');
  return `<svg class="map" viewBox="0 0 1280 720" aria-hidden="true">${waves}<g transform="translate(190 66) scale(.9)">${Object.keys(MAP).map(k=>`<path class="rg ${REG[k]&&V.s=='map'?'can':''} ${k===sel?'on':''}" d="${MAP[k].d}" ${REG[k]&&V.s=='map'?`data-a="sel:${k}"`:''}/>`).join('')}</g>${V.s=='map'?REGS.map(r=>{const[x,y]=PT(r),[lx,ly]=LB[r];const ex=lx<200?lx+134:lx+10;return Math.hypot(x-ex,y-ly-19)>70||lx<200?L(`M${ex} ${ly+19}L${x} ${y}`,2.5):''}).join('')+REGS.map(r=>{const[x,y]=PT(r);return E(x,y,5,5,S.reg.includes(r)?C.yel:C.pink,2.5)}).join(''):''}</svg>`}
function vTitle(){const sv=load(KEY);
  scr.innerHTML=mapSvg()+`<div class="abs" style="left:508px;top:58px;width:560px"><h1 style="font-size:112px;color:var(--y);-webkit-text-stroke:16px var(--k);paint-order:stroke fill;letter-spacing:-2px">좀 마칸!</h1></div>
  <div class="abs slab" style="left:0;bottom:0;width:640px;height:196px;padding:24px 28px"><p style="font-size:20px;font-weight:700">Jom makan! "같이 먹자!"라는 말레이어예요.<br>8일 동안 말레이시아를 돌며 음식을 배우고 팔아 봐요.</p>
  <div style="display:flex;gap:22px;align-items:center;margin-top:18px">${sv?`<button class="go" data-a="cont">이어 하기 (${sv.day>LAST?'마지막 날':sv.day+'일째'})</button><button class="lnk" data-a="new">처음부터</button>`:`<button class="go" data-a="new">여행 떠나기</button>`}<button class="lnk" data-a="album">여행 수첩</button><button data-a="snd" style="width:44px;height:44px" aria-label="소리 켜고 끄기">${ic(Snd.on?'snd':'mute')}</button></div></div>
  <div class="abs" style="right:250px;bottom:0;width:216px;line-height:0">${person(REG.kl.f.o,'joy')}</div><div class="abs" style="right:40px;bottom:0;width:236px;line-height:0">${person(HERO,'ok')}</div>`}
function vMap(){const r=V.sel,o=REG[r],been=S.reg.includes(r),f=fare(r),same=r===S.at;
  const[vx,vy]=PT(S.at);
  scr.innerHTML=mapSvg(r)+hud('오늘 어디에서 장사할까요?')+REGS.map(k=>`<button class="lb ${k===r?'on':''}" style="left:${LB[k][0]}px;top:${LB[k][1]}px;${LB[k][0]<200?'width:134px':''}" data-a="sel:${k}">${REG[k].n}${S.reg.includes(k)?ic('star'):''}</button>`).join('')
  +`<div class="van" style="left:${vx}px;top:${vy}px">${svg(184,120,van())}</div>
  <div class="bar"><div class="fd">${food(o.dish)}</div><div style="width:330px"><h2>${o.n}</h2><small>${o.my}</small><p style="font-weight:700;margin-top:6px">${DISH[o.dish].n} <small>${DISH[o.dish].my}</small></p></div>
  <ul><li>${been?`${J(DISH[o.dish].n,'은/는')} 이미 배웠어요. 재료가 여기서 싸요.`:`${o.f.n}에게 ${J(DISH[o.dish].n,'을/를')} 배울 수 있어요.`}</li><li>${same?'어제 온 손님이 많아 오늘은 손님이 4명 적어요.':been?'다시 가는 곳이에요.':'처음 가는 곳이에요. 교류 친구가 기다려요.'}</li><li>${ic(sea2(r,S.at)?'plane':'bus')} ${same?'이동하지 않아요':`${sea2(r,S.at)?'비행기':'차'} 삯 ${rm(f)}`}</li></ul>
  <button class="go" data-a="travel" ${f>S.money?'disabled':''}>${same?'여기 남기':'여기로 가기'}</button></div><p class="abs" style="right:16px;bottom:172px;font-size:14px;color:var(--k)">두 땅 사이의 바다는 실제보다 좁게 그렸어요.</p>`}
function travel(){const r=V.sel,f=fare(r);if(f>S.money||V.mv)return;S.money-=f;S.prev=S.at;const to=PT(r),from=PT(S.at);S.at=r;
  if(S.prev===r){arrive();return}V.mv=1;const e=$('.van');if(sea2(S.prev,r))e.innerHTML=ic('plane','');Snd.play('open');
  e.animate([{left:from[0]+'px',top:from[1]+'px'},{left:to[0]+'px',top:to[1]+'px'}],{duration:1100,easing:'ease-in-out',fill:'forwards'});V.mvT=setTimeout(()=>{V.mv=0;arrive()},1200)}
function arrive(){if(S.reg.includes(S.at))goPrep();else{V={s:'meet',p:0};draw()}}

/* ---------- 친구 만나기, 배우기, 예절 ---------- */
function vMeet(){const o=REG[S.at],d=o.dish,K2=DISH[d];
  const wrap=(b,m='ok')=>scr.innerHTML=`<div class="full abs" style="inset:0">${scene(o.bg)}</div>${hud()}<div class="who" style="left:10px">${person(o.f.o,m)}</div><div class="say"><span class="nm">${o.f.n}</span><div class="tx">${b}</div></div>`;
  const pl=()=>scr.insertAdjacentHTML('beforeend',`<div class="plc"><h1>${o.n}</h1><p>${o.my}</p></div>`);
  if(V.p===0){wrap(`<p>${o.hi}</p><div style="display:flex;gap:20px;align-items:center;margin-top:14px"><div style="width:230px;flex:none;background:#fff;padding:6px">${food(d)}</div><div><h2 style="font-size:32px;color:var(--y)">${K2.n}</h2><p class="my">${K2.my}, ${o.n} 음식</p><p style="margin-top:8px;font-size:19px">${K2.story}</p></div></div><button class="go" style="margin-top:18px" data-a="learn">만드는 법 배우기</button>`,'joy');pl()}
  if(V.p===1){const i=V.i;wrap(`<p>${i<3?(V.msg||`재료 3개를 순서대로 눌러 봐. ${i+1}번째는 뭘까?`):(V.msg||`이제 ${K2.verb}! 막대가 초록 칸에 왔을 때 멈춰 봐.`)}</p>
    <div class="lr">${V.sh.map(g=>{const k=K2.ing.indexOf(g);return `<button class="ig ${k<i?'done':''}" style="width:150px" data-a="li:${g}" ${k<i||i>2?'disabled':''}>${ing(g)}${ING[g]}${k<i?`<b>${k+1}</b>`:''}</button>`}).join('')}</div>
    <div class="why">${K2.ing.slice(0,i).map((_,k)=>`<div>${k+1}. ${K2.why[k]}</div>`).join('')}</div>${i>2?`<div class="ga" style="height:38px;margin-bottom:14px">${zone(d)}<s id="lg"></s></div><button class="go" data-a="ls">지금 멈추기</button>`:''}`,V.md||'ok')}
  if(V.p===2)wrap(`<p style="font-weight:700">${o.q.s}</p>${V.op.map((k,n)=>`<button class="opt ${V.an!=null?(k===0?'ok':k===V.an?'no':''):''}" data-a="qz:${k}" ${V.an!=null?'disabled':''}>${o.q.a[k]}</button>`).join('')}${V.an!=null?`<p style="margin-top:14px;font-size:19px">${V.an===0?ic('star')+' 별 1개! ':''}${o.q.w}</p><button class="go" style="margin-top:14px" data-a="qd">장사 준비하기</button>`:''}`,V.an==null?'ok':V.an===0?'joy':'sad')}
const zone=d=>{const[a,b]=DISH[d].g;return `<i style="left:${a*100}%;width:${(b-a)*100}%"></i><u style="left:${b*100}%"></u>`};

const street=()=>`<div class="str">${scene(REG[S.at].bg)}<div class="pp">${person(HERO,'ok')}</div><div class="vn">${svg(184,120,van())}</div></div>`;
/* ---------- 장사 준비 ---------- */
const TG={rice:'밥',noodle:'면',bread:'빵',soup:'국물',meat:'고기',beef:'소고기',fish:'생선',peanut:'땅콩',spicy:'매움',sour:'새콤',sweet:'달콤',cold:'시원함',veg:'고기·생선 없음',snack:'간식'};
function crowd(t=S.tier){return Math.max(4,(S.day===1?7:7+Math.min(S.day,5))+3*lvl('sign')+[2,0,-2][t]-(S.prev===S.at&&S.day>1?4:0))}
function goPrep(){
  let nk=[];if(S.day>1){const ks=shuf(Object.keys(NEWS));nk=ks.slice(0,S.day>2?2:1)}
  if(!S.today||S.today.day!==S.day)S.today={day:S.day,news:nk,ms:MISSION_BY_DAY[S.day]||'serve'};
  if(S.money<12&&!Object.values(S.stock).some(x=>x>0)){S.money+=20;setTimeout(()=>toast('선생님이 재료 살 돈 RM 20을 보태 주셨어요.',3000),300)}
  V={s:'prep',cart:{},menu:S.known.filter(d=>S.stock[d]>0).slice(0,slots())};save();draw()}
const cartN=()=>Object.values(V.cart).reduce((a,b)=>a+b,0),cartC=()=>Object.keys(V.cart).reduce((a,d)=>a+V.cart[d]*cost(d),0),stockN=()=>Object.values(S.stock).reduce((a,b)=>a+b,0);
function vPrep(){const T=S.today,sp=cartC(),tot=stockN()+cartN(),n=V.menu.filter(d=>(S.stock[d]||0)+(V.cart[d]||0)>0).length;
  scr.innerHTML=hud()+(S.known.length<5?street():'')+`<div class="prep" ${S.known.length<5?'style="background:none"':''}><div class="col"><div class="slab"><h2>오늘의 소식</h2>${T.news.length?T.news.map(k=>`<p style="margin-bottom:10px"><b style="color:var(--y)">${NEWS[k].s}</b><br>${NEWS[k].tip}</p>`).join(''):'<p>첫 장사예요. 손님이 메뉴 그림을 보고 골라요.</p>'}</div>
   <div class="slab"><h2>선생님 미션</h2><p>${MISSION[T.ms].s}</p><p style="color:var(--y);font-weight:700">해내면 별 1개와 RM 15</p></div>
   <div class="slab"><h2>손님 속도</h2><div class="seg">${['보통','여유 있게'].map((x,i)=>`<button class="${S.easy===i?'on':''}" data-a="easy:${i}">${x}</button>`).join('')}</div></div></div>
  <div><h2 class="dark" style="color:var(--k)">무엇을 팔까요? <span style="font:700 17px B">메뉴 ${V.menu.length}/${slots()}가지</span></h2><div class="dl">${S.known.map(d=>{const o=DISH[d],on=V.menu.includes(d),q=(S.stock[d]||0)+(V.cart[d]||0),full=tot>=cap()||sp+cost(d)>S.money||(!on&&V.menu.length>=slots());
    return `<div class="dc ${on?'on':''}"><div class="pic">${food(d)}</div><div><h3>${o.n}</h3><p class="tg">${o.t.map(t=>TG[t]).join(', ')}${o.fresh&&!lvl('fridge')?'<br>밤이 지나면 상해요':''}</p></div><div class="pr">재료 ${rm(cost(d))}<br>파는 값 ${rm(price(d))}</div><div class="ct"><button class="stp" data-a="buy:${d}:-1" ${on||V.cart[d]?'':'disabled'} aria-label="${o.n} 줄이기">-</button><span class="n">${on?q:0}</span><button class="stp" data-a="buy:${d}:1" ${full&&!(q>0&&!on&&V.menu.length<slots())?'disabled':''} aria-label="${o.n} 늘리기">+</button></div></div>`}).join('')}</div></div>
  <div class="col"><div class="slab"><h2>오늘 값</h2><div class="seg">${['싸게','보통','비싸게'].map((x,i)=>`<button class="${S.tier===i?'on':''}" data-a="tier:${i}">${x}</button>`).join('')}</div><p style="margin-top:10px">손님이 <b style="color:var(--y)">${crowd()}명</b>쯤 와요.</p></div>
  <div class="slab"><div class="kv">재료 값 <b>${rm(sp)}</b></div><div class="kv">남는 돈 <b>${rm(S.money-sp)}</b></div><div class="kv">재료 상자 <b>${tot}/${cap()}</b></div><p style="font-size:15px;color:#c9c4dc;margin-top:6px">다른 지역에서 배운 음식은 여기서 25% 비싸게 팔려요.</p></div>
  <button class="go" data-a="open" ${n?'':'disabled'}>장사 시작</button></div></div>`}
function buy(d,n){n=+n;const have=(S.stock[d]||0)+(V.cart[d]||0),on=V.menu.includes(d);
  if(n>0){if(!on){if(V.menu.length>=slots())return toast(`메뉴는 ${slots()}가지까지예요.`);V.menu.push(d);if(have>0)return draw()}
    if(stockN()+cartN()>=cap())return toast('재료 상자가 꽉 찼어요.');if(cartC()+cost(d)>S.money)return toast('돈이 모자라요.');V.cart[d]=(V.cart[d]||0)+1}
  else if(V.cart[d]>0){V.cart[d]--;if((S.stock[d]||0)+V.cart[d]===0)V.menu=V.menu.filter(x=>x!==d)}else V.menu=V.menu.filter(x=>x!==d);
  Snd.play('click',.3);draw()}

/* ---------- 손님 ---------- */
function custs(n){const m=D.menu,out=[],T=S.today,day=S.day;let ppl=[];
  for(let i=0;i<n;i++){if(!ppl.length)ppl=shuf(PEOPLE);let o=ppl.pop(),c={o,p:1,pay:0};
    const x=Math.random(),pc=[0,0,.4,.5,.5,.55,.55,.6][day]||.6,pd=day===1?0:.25;
    if(T.news.includes('kids')&&Math.random()<.5){const k=PEOPLE.filter(q=>q.kid);o=c.o=pick(k)}
    if(day>1&&x<pc){let tr=0,cant,want;do{cant=null;want='any';
        if(Math.random()<.65){const N=NEWS[pick(T.news)];cant=N.c?pick(N.c):(Math.random()<.35?pick(Object.keys(CANT)):null);want=pick(N.w)}
        else{cant=pick(Object.keys(CANT));want=pick(Object.keys(WANT))}
        if(!cant&&want==='any')cant=pick(Object.keys(CANT));
        c.f=((a,b)=>d=>(!a||CANT[a].f(d))&&WANT[b].f(d))(cant,want);tr++}
      while(!S.known.some(c.f)||(tr<4&&!m.some(c.f)&&Math.random()<.5));
      c.k='cond';c.s=(cant?CANT[cant].s+'<br>':'')+WANT[want].s;c.why=cant&&WANT[want].f?[cant,want]:[null,want]}
    else{const d=pick(m);c.d=d;c.f=(q=>y=>y===q)(d);
      if(x>1-pd){c.k='desc';c.s=DISH[d].desc}else{c.k='dish';c.s=''}}
    out.push(c)}
  return out}
const pat=()=>(S.day===1?52:40-S.day*.6)*(1+.25*lvl('shade'))*(S.easy?1.7:1);
function open_(){if(!V.menu.some(d=>(S.stock[d]||0)+(V.cart[d]||0)>0))return;const sp=cartC();S.money-=sp;for(const d in V.cart)S.stock[d]=(S.stock[d]||0)+V.cart[d];
  const menu=V.menu.filter(d=>S.stock[d]>0);
  D={menu,q:[],seat:[null,null,null,null],bn:Array(burners()).fill(null),pan:[],hold:null,tray:[],sel:0,t:0,nx:.8,rest:0,served:0,gone:0,cond:0,fireMiss:0,lost:0,income:0,spent:sp,stars0:S.got,peek:null,peekT:0,sold:{},no:0,run:1};
  D.shelf=shuf([...new Set(menu.flatMap(d=>DISH[d].ing))]);D.q=custs(crowd());D.total=D.q.length;V={s:'shop'};S.open=1;Snd.play('open');draw()}

/* ---------- 장사 ---------- */
const SX=[14,334,654,974];
const cand=()=>D.menu.filter(d=>S.stock[d]>0&&D.pan.every((g,i)=>DISH[d].ing[i]===g));
function vShop(){const o=REG[S.at];
  scr.innerHTML=scene(o.bg)+hud('미션: '+MISSION[S.today.ms].s)+SX.map((x,i)=>`<div class="seat" id="s${i}" style="left:${x}px"></div>`).join('')
  +`<div class="ctr"><div class="bd" id="bd"></div><div class="brd" id="brd"></div>${D.bn.map((_,i)=>`<button class="bn" id="b${i}" style="left:${478+i*117}px" data-a="fire:${i}"></button>`).join('')}<div class="ty" id="ty"></div><div class="sh" id="sh"></div></div>`;
  pMenu();pPan();pTray();pShelf();SX.forEach((_,i)=>pSeat(i));D.bn.forEach((_,i)=>pBurn(i))}
function pMenu(){$('#bd').innerHTML=`<h3>오늘 메뉴 <small>누르면 순서 보기</small></h3>`+D.menu.map(d=>`<button class="${S.stock[d]?'':'out'}" data-a="peek:${d}">${food(d)}<span>${DISH[d].n}</span><b>${S.stock[d]}</b></button>`).join('')}
function pPan(){const h=D.hold,p=h?DISH[h].ing:D.pan;$('#brd').innerHTML=`도마<div class="ss">${[0,1,2].map(i=>`<span>${p[i]?ing(p[i]):''}</span>`).join('')}</div><p>${h?'화구가 비면 올라가요':p.length?`${p.length+1}번째 재료를 골라요`:'재료 3개를 순서대로'}</p>`}
function pShelf(){const g=guide();$('#sh').innerHTML=D.shelf.map(k=>{const n=D.peek?DISH[D.peek].ing.indexOf(k):-1;return `<button class="ig ${g==='i:'+k?'hint':''}" data-a="ing:${k}">${ing(k)}${ING[k]}${n>=0?`<b>${n+1}</b>`:''}</button>`}).join('')}
function pBurn(i){const b=D.bn[i],e=$('#b'+i);if(!e)return;e.className='bn'+(b?' live':'');e.innerHTML=b?`${food(b.d)}<div class="ga">${zone(b.d)}<s></s></div>${DISH[b.d].verb}`:`${ic('fire','fr')}<br>빈 화구`;if(b)b.el=e.querySelector('s'),b.gz=null}
function pTray(){const n=3;$('#ty').innerHTML=`<div class="th"><span>${D.tray.length?'손님을 눌러 내주세요':'다 된 음식'}</span>${D.tray.length?'<button data-a="trash">버리기</button>':''}</div><div class="pl">${[0,1,2].map(i=>D.tray[i]?`<button class="${i===D.sel?'on':''}" data-a="plate:${i}">${food(D.tray[i])}${DISH[D.tray[i]].n}</button>`:'<i></i>').join('')}</div>`}
function pSeat(i){const c=D.seat[i],e=$('#s'+i);if(!e)return;if(!c){e.innerHTML='';return}
  const m=c.m||(c.p<.3?'mad':'ok');c.sm=m;const g=guide();
  e.innerHTML=(c.bye?`<div class="say2">${c.bye}</div>`:`<div class="bub ${g==='s:'+i?'hint':''}">${c.k==='dish'?food(c.d)+`<span>${DISH[c.d].n}<br>주세요!</span>`:`<span>${c.s}</span>`}<div class="pt"></div></div>`)+`<div class="ps">${person(c.o,m)}</div>`+(c.bye?'':`<button class="hit" data-a="serve:${i}" aria-label="${i+1}번 손님에게 내주기"></button>${S.day>1||!S.stock[c.d]?`<button class="nope" data-a="sorry:${i}">그 음식은 없어요</button>`:''}`);c.el=e.querySelector('.pt')}
// 첫날에만 다음에 누를 곳을 반짝여 준다
function guide(){if(S.day!==1||!D||D.served>1)return'';
  const c=D.seat.findIndex(x=>x&&!x.bye);if(c<0)return'';const d=D.seat[c].d;
  if(D.tray.includes(d)&&D.tray[D.sel]===d)return's:'+c;if(D.bn.some(b=>b&&b.d===d)||D.hold)return'';
  if(!S.stock[d])return'';const k=DISH[d].ing;return D.pan.every((g,i)=>k[i]===g)?'i:'+k[D.pan.length]:''}
const reG=()=>{if(S.day===1){pShelf();D.seat.forEach((c,i)=>c&&!c.bye&&pSeat(i))}};
function addIng(k){if(D.rest>0)return;if(D.hold)return toast('화구가 비면 다음 요리를 할 수 있어요.');
  const next=D.menu.filter(d=>D.pan.every((g,i)=>DISH[d].ing[i]===g)&&DISH[d].ing[D.pan.length]===k);
  if(!next.length){const was=D.pan;D.pan=[];pPan();const g=cand2(was);hurt(was.length?`순서가 달라요. ${g?`${DISH[g].n}: ${DISH[g].ing.map(x=>ING[x]).join(' → ')}`:''}`:`${J(ING[k],'은/는')} 맨 처음에 넣는 재료가 아니에요.`);reG();return}
  if(!next.some(d=>S.stock[d]>0)){D.pan=[];pPan();return toast(`${DISH[next[0]].n} 재료가 다 떨어졌어요.`)}
  D.pan.push(k);Snd.play('pick',.5);
  if(D.pan.length===3){const d=next[0];S.stock[d]--;D.pan=[];star();hudUp();pop(330,470,'순서 ★ +1');D.hold=d;light();pMenu()}
  pPan();reG()}
const cand2=w=>D.menu.find(d=>w.length&&w.every((g,i)=>DISH[d].ing[i]===g));
function light(){if(!D.hold)return;const i=D.bn.indexOf(null);if(i<0)return;D.bn[i]={d:D.hold,x:0};D.hold=null;pBurn(i);pPan()}
function fire(i){const b=D.bn[i];if(!b||D.rest>0)return;const[a,z]=DISH[b.d].g,x=478+i*117;
  if(b.x>=a&&b.x<=z){if(D.tray.length>=3)return toast('접시 놓을 자리가 없어요. 먼저 내주거나 버려요.');
    D.bn[i]=null;star();hudUp();pop(x,470,'불 조절 ★ +1');D.tray.push(b.d);if(D.tray.length===1)D.sel=0;Snd.play('ok',.45);pTray()}
  else{D.bn[i]=null;D.fireMiss++;hurt(b.x<a?'아직 덜 익었어요. 초록 칸까지 기다려요.':'너무 익혔어요. 초록 칸에서 멈춰요.')}
  pBurn(i);light();reG()}
function serve(i){const c=D.seat[i];if(!c||c.bye||D.rest>0)return;const d=D.tray[D.sel];if(!d)return toast('내줄 음식을 먼저 만들어요.');
  D.tray.splice(D.sel,1);D.sel=clamp(D.sel,0,Math.max(0,D.tray.length-1));pTray();const x=SX[i]+90;
  if(c.f(d)){const tip=c.p>.6?2:c.p>.3?1:0,pay=price(d)+tip;S.money+=pay;D.income+=pay;D.served++;D.sold[d]=(D.sold[d]||0)+1;if(c.k==='cond')D.cond++;star();hudUp();Snd.play('coin',.45);
    pop(x,150,`★ +1 ${rm(pay)}`);c.m='joy';c.bye=tip===2?'빨리 줘서 고마워요!':pick(['맛있어요!','또 올게요!','Sedap! (맛있다)','Terima kasih! (고마워요)']);c.out=1.3}
  else{c.p-=.25;c.m='mad';c.mt=1.2;hurt(c.k==='cond'?badWhy(c,d):`${c.k==='desc'?'설명을 다시 읽어 봐요. ':''}주문한 음식이 아니에요.`)}
  pSeat(i);reG()}
function badWhy(c,d){const[a,w]=c.why||[];if(a&&!CANT[a].f(d))return `손님이 "${CANT[a].s}"라고 했어요. ${J(DISH[d].n,'은/는')} 안 돼요.`;return `손님 말: "${WANT[w].s}" ${J(DISH[d].n,'은/는')} 맞지 않아요.`}
function sorry(i){const c=D.seat[i];if(!c||c.bye)return;const can=D.menu.some(d=>c.f(d)&&(S.stock[d]>0||D.tray.includes(d)||D.hold===d||D.bn.some(b=>b&&b.d===d)));
  D.no++;c.m=can?'sad':'ok';c.bye=can?'메뉴에 있는 것 같은데… 다음에 올게요.':'솔직하게 말해 줘서 고마워요. 다음에 올게요!';c.out=1.7;Snd.play('click',.4);pSeat(i);reG()}
function step(dt){if(V.s==='meet'&&V.p===1&&V.i>2){V.x+=dt/DISH[REG[S.at].dish].sec*(S.easy?.7:1);if(V.x>1.05)V.x=0;const e=$('#lg');if(e)e.style.left=clamp(V.x*100,0,100)+'%';return}
  if(V.s!=='shop'||!D||!D.run||ov.innerHTML)return;
  if(D.rest>0){D.rest-=dt;return}
  D.t+=dt;if(D.peekT>0&&(D.peekT-=dt)<=0){D.peek=null;pShelf()}
  D.nx-=dt;if(D.nx<=0&&D.q.length){const f=D.seat.map((c,i)=>c?-1:i).filter(i=>i>=0);if(f.length){const i=D.seat.every(c=>!c)?f[0]:pick(f);D.seat[i]=D.q.shift();pSeat(i);reG();Snd.play('click',.25);
      D.nx=(S.day===1?(D.total-D.q.length<3?15:9):Math.max(4.6,8.4-S.day*.45))*(S.easy?1.5:1)}else D.nx=.5}
  const pt=pat();
  D.seat.forEach((c,i)=>{if(!c)return;if(c.bye){if((c.out-=dt)<=0){D.seat[i]=null;pSeat(i);if(D.seat.every(x=>!x))D.nx=Math.min(D.nx,1)}return}
    c.p-=dt/pt;if(c.mt&&(c.mt-=dt)<=0){c.mt=0;c.m=null;pSeat(i)}
    if(c.p<=0){c.m='mad';c.bye='너무 오래 걸려요. 그냥 갈게요.';c.out=1.4;D.gone++;pSeat(i);reG();return}
    if(!c.m&&c.p<.3&&c.sm!=='mad')pSeat(i);if(c.el){c.el.style.width=c.p*100+'%';c.el.className='pt'+(c.p<.3?' lo':'')}});
  let live=0;D.bn.forEach((b,i)=>{if(!b)return;live++;b.x+=dt/DISH[b.d].sec*(S.easy?.7:1);if(b.el)b.el.style.left=clamp(b.x*100,0,100)+'%';const[a,z]=DISH[b.d].g,g=b.x>=a&&b.x<=z;if(g!==b.gz){b.gz=g;const e=$('#b'+i);e.classList.toggle('gz',g);e.classList.toggle('hint',g&&S.day===1&&D.served<2)}
    if(b.x>1.06){D.bn[i]=null;D.fireMiss++;pBurn(i);light();hurt(`${J(DISH[b.d].n,'이/가')} 타 버렸어요. 초록 칸에서 멈춰요.`);reG()}});
  Snd.sizzle(live);
  const left=Object.values(S.stock).some((n,i)=>n>0&&D.menu.includes(Object.keys(S.stock)[i]))||D.tray.length||D.hold||D.bn.some(Boolean);
  if((!D.q.length&&D.seat.every(c=>!c))||(!left&&D.seat.every(c=>!c)))close_()}
function close_(){D.run=0;Snd.sizzle(0);const left=stockN();D.left=left;D.unsold=D.q.length;D.spoil=0;
  if(!lvl('fridge'))for(const d in S.stock)if(DISH[d].fresh&&S.stock[d]){D.spoil+=S.stock[d];S.stock[d]=0}
  D.ok=MISSION[S.today.ms].f(D);if(D.ok){star();S.money+=15}
  D.star=S.got-D.stars0;S.lives=3;S.open=0;const day=S.day;S.prev=S.at;S.day++;A.best=Math.max(A.best,S.stars);
  D.day=day;S.after=1;save();V={s:'res',ms:S.today.ms};draw();if(D.ok){Snd.play('coin');banner('미션 완료!',`${MISSION[V.ms].s}. 별 1개와 RM 15`)}}
function vRes(){const b=Object.keys(D.sold).sort((a,b)=>D.sold[b]-D.sold[a])[0];
  scr.innerHTML=hud('저녁이에요').replace(S.day>LAST?'마지막 날':S.day+'일째',D.day+'일째')+street()+`<div class="res" style="background:none;bottom:194px"><div class="slab" style="align-self:start"><h2 style="font-size:28px;margin-bottom:12px">오늘 장사</h2>
   ${[['대접한 손님',`${D.served}명 / ${D.total}명`],['번 돈',rm(D.income)],['재료 값',rm(D.spent)],['남긴 돈',rm(D.income-D.spent)],['얻은 별',D.star+'개'],['선생님 미션',D.ok?'완료':'다음 기회에']].map(x=>`<div class="kv">${x[0]}<b>${x[1]}</b></div>`).join('')}
   <p style="margin-top:12px;color:var(--y);font-weight:700">${b?`가장 많이 팔린 음식은 ${J(DISH[b].n,'이에요/예요')}.`:'오늘은 하나도 팔지 못했어요.'}</p><p>${D.spoil?`생선 재료 ${D.spoil}인분이 상해서 버렸어요. `:''}${D.unsold?`음식이 떨어져 손님 ${D.unsold}명이 돌아갔어요. `:''}${D.no?`없는 음식을 솔직하게 말한 손님 ${D.no}명. `:''}${D.gone?`기다리다 간 손님 ${D.gone}명.`:''}</p></div>
  <div><h2 style="font-size:28px;color:var(--k);margin-bottom:10px">포장마차 꾸미기</h2><div class="sg">${Object.keys(SHOP).map(k=>{const o=SHOP[k],n=lvl(k),p=o.p[n];return `<button data-a="up:${k}" ${p==null||p>S.money?'disabled':''}><h3>${o.n}<b>${p==null?'다 샀어요':rm(p)}</b></h3>${o.s}</button>`}).join('')}</div>
  <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="go" data-a="next">${S.day>LAST?'교류의 밤으로':'다음 날 아침'}</button></div></div></div>`}

/* ---------- 마지막 날: 교류의 밤 ---------- */
// 다섯 친구에게 모두 맞는 음식을 줄 수 있는 가장 적은 횟수로 정한다
function feastUses(){for(let u=1;u<5;u++){const left={};S.known.forEach(d=>left[d]=u);const go=i=>i>=FEAST.length||S.known.some(d=>{if(!left[d]||!CANT[FEAST[i].c].f(d))return false;left[d]--;const k=go(i+1);left[d]++;return k});if(go(0))return u}return 5}
function goFeast(){S.after=0;S.lives=3;V={s:'feast',i:0,g:FEAST.map(()=>null),k:null,use:feastUses()};V.left={};S.known.forEach(d=>V.left[d]=V.use);save();draw()}
function vFeast(){const i=V.i,done=i>=FEAST.length;
  scr.innerHTML=`<div class="full abs" style="inset:0">${scene('city')}</div>`+hud(done?'마지막으로, 우리 음식을 소개해요':`교류의 밤: 음식마다 ${['','한','두','세','네','다섯'][V.use]} 번만 낼 수 있어요. 다섯 친구의 말을 먼저 다 읽어 봐요.`)
  +`<div class="guest">${FEAST.map((g,k)=>`<div class="gc ${k===i&&V.g[k]==null?'on':''} ${V.g[k]?(V.g[k].ok?'ok':'bad'):''}"><b>${REG[g.who].f.n}</b><p style="margin-top:5px">${V.g[k]?(V.g[k].ok?'고마워! 정말 맛있다.':V.g[k].w):g.s}</p>${V.g[k]?`<div class="pk">${food(V.g[k].d)}</div>`:''}${person(REG[g.who].f.o,V.g[k]?(V.g[k].ok?'joy':'sad'):'ok')}</div>`).join('')}</div>`
  +(done?`<div class="abs slab" style="left:24px;right:24px;bottom:24px"><h2 style="font-size:24px">다섯 친구가 모두 함께 먹을 우리 음식은 무엇일까요?</h2>${V.k==null?`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px">${KFOOD.map((f,k)=>`<button class="opt" style="margin:0" data-a="kf:${k}">${f.n}<br><span style="font-weight:500;font-size:16px">${f.s}</span></button>`).join('')}</div>`
    :`<p style="font-size:20px;margin:16px 0">${KFOOD[V.k].ok?ic('star')+' 별 1개! ':''}${J(KFOOD[V.k].n,'은/는')} ${KFOOD[V.k].ok?'좋은 선택이에요.':'모두 함께 먹기 어려워요.'} ${KFOOD[V.k].w}</p><button class="go" data-a="end">여행 마치기</button>`}</div>`
   :`<div class="dish">${S.known.map(d=>`<button data-a="fs:${d}" ${V.left[d]?'':'disabled'}>${food(d)}${DISH[d].n}<br><span style="font-weight:500;font-size:14px">${DISH[d].t.map(t=>TG[t]).join(', ')}</span></button>`).join('')}</div>`)}
const RANK=[[185,'말레이시아가 기억하는 요리사'],[125,'어디서나 환영받는 교류 친구'],[75,'믿음직한 포장마차 주인'],[-999,'첫걸음을 뗀 여행자']];
function vEnd(){const r=RANK.find(x=>S.stars-S.slips>=x[0]);const left=REGS.filter(x=>!A.reg.includes(x)).length;
  scr.innerHTML=mapSvg()+`<div class="abs slab" style="left:470px;top:56px;width:770px;padding:26px 32px"><h1 style="font-size:46px;color:var(--y)">잘 다녀왔어요!</h1><p style="font-size:23px;font-weight:700;margin-top:6px">${r[1]} <small style="font-weight:500;font-size:16px;color:#c9c4dc">별에서 틀린 횟수를 뺀 점수로 정해요</small></p>
   <div style="display:flex;gap:30px;margin:12px 0 14px;font-size:18px"><span>별 <b class="t" style="font-size:28px">${S.stars}</b></span><span>틀린 횟수 <b class="t" style="font-size:28px">${S.slips}</b></span><span>배운 음식 <b class="t" style="font-size:28px">${S.known.length}</b></span><span>사귄 친구 <b class="t" style="font-size:28px">${S.reg.length}</b></span><span>남은 돈 <b class="t" style="font-size:28px">${rm(S.money)}</b></span></div>
   <h2 style="font-size:22px">진짜 국제교류를 갈 때 챙겨 갈 것</h2><ul style="padding-left:20px;margin:8px 0;font-size:17px;column-count:2">${S.reg.map(x=>`<li>${REG[x].q.c}</li>`).join('')}</ul>
   <p style="margin-top:8px"><b style="color:var(--y)">더 생각해 보기.</b> 말레이시아 음식에는 왜 여러 나라의 맛이 섞여 있을까요? 우리 지역 음식을 외국 친구에게 소개한다면 무엇을 고르고, 무엇을 먼저 물어볼까요?</p>
   <p style="margin-top:8px">${left?`아직 못 가 본 지역이 ${left}곳 있어요. 다음 여행에서는 다른 길로 가 봐요.`:'모든 지역에 다녀왔어요!'}</p>
   <div style="display:flex;gap:22px;margin-top:14px;align-items:center"><button class="go s" data-a="new">새 여행 떠나기</button><button class="lnk" data-a="album">여행 수첩 보기</button></div></div>
   <div class="abs" style="left:20px;bottom:0;width:230px;line-height:0">${person(HERO,'joy')}</div><div class="abs" style="left:230px;bottom:0;width:230px;line-height:0">${person(REG[S.reg[S.reg.length-1]||'kl'].f.o,'joy')}</div>`}
function vAlbum(){const got=d=>DISH[d].home==='all'?true:A.reg.includes(DISH[d].home);
  ov.innerHTML=`<div class="dim"><div class="alb"><button class="x" data-a="xov">닫기</button><h2>여행 수첩</h2><p>지금까지 ${A.reg.length}곳에 가서 음식 ${DISHES.filter(got).length}가지를 배웠어요. ${A.best?`가장 많이 모은 별은 ${A.best}개예요.`:''}</p>
   <div class="ag">${DISHES.map(d=>got(d)?`<div>${food(d)}<b>${DISH[d].n}</b><br>${DISH[d].story}</div>`:`<div class="no">${food(d)}<b>${REG[DISH[d].home].n}</b><br>가면 배울 수 있어요.</div>`).join('')}</div>
   ${A.reg.length?`<h2 style="margin-top:18px">배운 예절</h2><ul style="padding-left:20px;column-count:2;margin-top:6px">${A.reg.map(r=>`<li>${REG[r].n}: ${REG[r].q.c}</li>`).join('')}</ul>`:''}<p style="margin-top:14px;font-size:14px">이 게임은 기록을 이 기기 안에만 남기고, 이름이나 사진을 묻지 않아요.</p></div></div>`}

/* ---------- 누르기 ---------- */
const draw=()=>({title:vTitle,map:vMap,meet:vMeet,prep:vPrep,shop:vShop,res:vRes,feast:vFeast,end:vEnd}[V.s]());
function resume(){if(S.day>LAST){if(S.fin){V={s:'end'};return draw()}return goFeast()}
  if(S.open){S.open=0;S.stock={}}// 장사 도중에 닫으면 그날 아침 재료 고르기로 돌아간다
  if(S.day===1||S.today&&S.today.day===S.day)return arrive();V={s:'map',sel:S.at};draw()}
const ACT={
  snd(){Snd.toggle();document.querySelectorAll('[data-a=snd]').forEach(b=>b.innerHTML=ic(Snd.on?'snd':'mute'))},
  album:vAlbum,xov(){ov.innerHTML=''},
  new(){const e=S?S.easy:(load(KEY)||{}).easy||0;S=fresh();S.easy=e;D=null;ov.innerHTML='';arrive()},cont(){S=Object.assign(fresh(),load(KEY));D=null;resume()},
  sel(r){if(V.mv)return;V.sel=r;Snd.play('click',.3);draw()},travel,
  learn(){V={s:'meet',p:1,i:0,x:0,sh:shuf(DISH[REG[S.at].dish].ing)};draw()},
  li(k){const K2=DISH[REG[S.at].dish];if(K2.ing[V.i]===k){V.i++;V.msg='';V.md='joy';Snd.play('pick')}else{V.md='sad';V.msg=`${J(ING[k],'은/는')} 조금 더 있다가. ${V.i+1}번째는 다른 재료야.`;Snd.play('click')}draw()},
  ls(){const d=REG[S.at].dish,[a,z]=DISH[d].g;if(V.x>=a&&V.x<=z){Snd.play('ok');if(!S.known.includes(d))S.known.push(d);if(!S.reg.includes(S.at))V={s:'meet',p:2,op:shuf([0,1,2]),an:null}}else{V.msg=V.x<a?'조금 일렀어. 초록 칸까지 기다려 봐.':'늦었어. 다시 해 보자.';V.x=0;V.md='sad'}draw()},
  qz(k){if(V.an!=null)return;V.an=+k;if(V.an===0){star();Snd.play('ok')}else hurt('괜찮아요. 이제 알았으니 다음엔 할 수 있어요.');draw()},
  qd(){S.reg.push(S.at);if(!A.reg.includes(S.at))A.reg.push(S.at);goPrep()},
  easy(i){S.easy=+i;draw()},tier(i){S.tier=+i;draw()},buy,open:open_,
  ing:addIng,fire(i){fire(+i)},serve(i){serve(+i)},sorry(i){sorry(+i)},plate(i){D.sel=+i;pTray();reG()},
  trash(){D.tray.splice(D.sel,1);D.sel=0;pTray();reG()},peek(d){D.peek=d;D.peekT=4;pShelf();Snd.play('click',.3)},
  up(k){const p=SHOP[k].p[lvl(k)];if(p==null||p>S.money)return;S.money-=p;S.up[k]=lvl(k)+1;Snd.play('coin');save();draw()},
  next(){S.after=0;if(S.day>LAST)return goFeast();V={s:'map',sel:S.at};save();draw()},
  fs(d){const g=FEAST[V.i];if(!g||!V.left[d])return;V.left[d]--;const ok=CANT[g.c].f(d);V.g[V.i]={d,ok,w:ok?'':`${J(DISH[d].n,'은/는')} 먹을 수 없어. 그래도 마음은 고마워.`};if(ok){star();Snd.play('ok')}else hurt(`${REG[g.who].f.n}의 말을 다시 읽어 봐요.`);V.i++;draw()},
  kf(k){if(V.k!=null)return;V.k=+k;if(KFOOD[V.k].ok){star();Snd.play('ok')}else hurt('다섯 친구의 말을 다시 읽어 봐요.');draw()},
  end(){S.fin=1;A.best=Math.max(A.best,S.stars);save();V={s:'end'};Snd.play('coin');draw()}
};
function act(s){const[a,...b]=s.split(':');ACT[a]&&ACT[a](...b)}
document.addEventListener('pointerdown',()=>Snd.start());
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)act(b.dataset.a)});
addEventListener('keydown',e=>{if(V.s==='shop'&&D&&D.run&&!ov.innerHTML&&/^[1-9]$/.test(e.key)&&D.shelf[e.key-1])addIng(D.shelf[e.key-1]);if(e.key==='Escape')ov.innerHTML=''});
document.addEventListener('visibilitychange',()=>Snd.hush(document.hidden));
let last=0,auto=true;function loop(t){const dt=Math.min(.1,(t-last)/1000);last=t;if(auto&&!document.hidden)step(dt);requestAnimationFrame(loop)}
draw();requestAnimationFrame(loop);
