import {CLIPS,SHOTS,PRE} from './clips.js';import {Snd} from './sound.js';import {SCENES,SLIPS,REAL,ENDS,WHO,ASK,NODES,LINKS} from './story.js';
const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search),BOT=Q.has('bot');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('harbin.'+k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('harbin.'+k,JSON.stringify(v))}catch{}};
const cfg=Object.assign({class:false,big:false,calm:matchMedia('(prefers-reduced-motion:reduce)').matches,vol:.8},load('cfg',{}));
const sleep=ms=>BOT?Promise.resolve():new Promise(r=>setTimeout(r,ms));let run=0,S;
class Quit extends Error{}
const alive=n=>{if(n!==run)throw new Quit};
// ---------- 화면과 카메라
const V={};let cur=null,W=innerWidth,H=innerHeight,mx=.5,my=.5,lx=0,ly=0,p=0,zoom=0,focus=null,keys={},shake=0,T0=performance.now();
function layer(id){if(V[id])return V[id];const sh=SHOTS[id],e=document.createElement('div');e.className='lay';const im=new Image;im.src=`img/${sh.k}.webp`;im.alt='';im.draggable=false;e.append(im);let vd=null;
 if(CLIPS.includes(id)&&!BOT){vd=document.createElement('video');vd.src=`video/${id}.mp4`;vd.playsInline=true;vd.preload='auto';vd.disableRemotePlayback=true;vd.style.opacity=0;vd.addEventListener('loadeddata',()=>vd.style.opacity=1);e.append(vd)}
 $('stage').append(e);return V[id]={e,im,vd,sh,id}}
function show(id){const l=layer(id);if(cur===l)return l;if(cur){cur.e.classList.remove('on');cur.vd&&cur.vd.pause()}l.e.classList.add('on');cur=l;focus=null;zoom=0;return l}
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-T0)/1000);T0=t;
 lx+=((mx-.5)*2-lx)*Math.min(1,dt*5);ly+=((my-.5)*2-ly)*Math.min(1,dt*5);
 if(cur){const sh=cur.sh,b=Math.max(W/1422,H/800),cw=1422*b,ch=800*b,vid=cur.vd&&cur.vd.readyState>1;
  let s=(sh.s||1.12)*(1+(vid?0:(sh.z||0)*p)+zoom);let v=focus||sh.f||sh.v||[.5,.5];const bob=!cfg.calm&&keys.w&&walking&&!vid?Math.sin(t/165)*5:0,k=cfg.calm||(vid&&!cur.vd.paused)?0:1;
  const q0=cfg.calm?shake*.3:shake,sx=(Math.sin(t/1700)*4+Math.sin(t/730)*2)*k+(Math.sin(t/410)+Math.sin(t/173)*.4)*q0,sy=(Math.cos(t/1500)*3+Math.sin(t/610)*1.6)*k+bob+(Math.cos(t/330)+Math.sin(t/140)*.4)*q0*.7;
  let L=W/2-v[0]*cw*s*(sh.v||sh.f||focus?1:0)-(sh.v||sh.f||focus?0:cw*s/2),Tt=H/2-v[1]*ch*s*(sh.v||sh.f||focus?1:0)-(sh.v||sh.f||focus?0:ch*s/2);
  const mid=[(W-cw*s)/2,(H-ch*s)/2],q=focus?1:sh.f?1:p; if(sh.v||sh.f||focus){L=mid[0]+(L-mid[0])*q;Tt=mid[1]+(Tt-mid[1])*q}
  L+=-lx*W*.07+sx;Tt+=-ly*H*.05+sy;L=Math.min(0,Math.max(W-cw*s,L));Tt=Math.min(0,Math.max(H-ch*s,Tt));
  cur.L=L;cur.T=Tt;cur.w=cw*s;cur.h=ch*s;cur.e.style.width=cw+'px';cur.e.style.height=ch+'px';cur.e.style.transform=`translate(${L}px,${Tt}px) scale(${s})`}
 rain(dt);for(const f of ticks)f(dt,t)}
function prefetch(at){const keep=new Set((PRE[at]||'').split(' '));for(const id of keep)if(id)layer(id);for(const id in V)if(!keep.has(id)&&V[id]!==cur&&V[id].vd){const l=V[id];l.vd.removeAttribute('src');l.vd.load();l.e.remove();delete V[id]}}
const usable=async l=>{const v=l.vd;if(!v||v.error)return false;if(v.readyState>2)return true;const n=run,t=performance.now();hint('');while(v.readyState<3&&!v.error&&performance.now()-t<12000){if(performance.now()-t>1500)hint('영상을 불러오고 있다');await sleep(100);alive(n)}hint('');return v.readyState>1&&!v.error};
const ticks=new Set;const tick=f=>new Promise((res,rej)=>{if(BOT){let r,i=0;while((r=f(.2,0))===undefined)if(++i>5000)return rej(Error('끝나지 않는 장면'));return res(r)}const n=run,g=(dt,t)=>{if(n!==run){ticks.delete(g);return rej(new Quit)}const r=f(BOT?.2:dt,t);if(r!==undefined){ticks.delete(g);res(r)}};ticks.add(g)});
const cx=$('fx').getContext('2d');let drops=[],rainy=0,fog=0;
function rain(dt){const c=$('fx');cx.clearRect(0,0,c.width,c.height);if(fog>.01){cx.fillStyle=`rgba(190,198,198,${fog*.45})`;cx.fillRect(0,0,c.width,c.height)}if(rainy<.01)return;const n=cfg.calm?60:170;while(drops.length<n)drops.push({x:Math.random(),y:Math.random(),z:.4+Math.random()*.6});
 cx.lineWidth=1;cx.strokeStyle=`rgba(214,220,220,${.2*rainy})`;cx.beginPath();for(const d of drops){d.y+=dt*(1.5+d.z*1.3);if(d.y>1){d.y=-.05;d.x=Math.random()}const x=d.x*c.width-lx*20*d.z,y=d.y*c.height,l=c.height*.035*d.z;cx.moveTo(x,y);cx.lineTo(x-l*.09,y+l)}cx.stroke()}
function size(){W=innerWidth;H=innerHeight;$('fx').width=W;$('fx').height=H}addEventListener('resize',size);size();
// ---------- 입력
const RATE=.78;let onNext=null,walking=false,onEnter=null;const next=()=>{if(onNext){const f=onNext;onNext=null;f()}};
const kn=e=>e.code=='KeyW'||e.code=='ArrowUp'?'w':e.code=='Space'?'sp':null;
addEventListener('keydown',e=>{const k=kn(e);if(document.body.classList.contains('menu')){if(e.code=='Escape'&&$('end').dataset.back)title();return}
 if(k){keys[k]=1;e.preventDefault()}if(e.repeat)return;if(e.code=='Tab'){e.preventDefault();if(!picking)book()}
 if(nbOpen&&!picking){if(e.code=='Escape')book(false);return}
 if(e.code=='Enter'&&onEnter){onEnter();return}
 if(/^(Digit|Numpad)[1-9]$/.test(e.code)){const b=$(picking?'nb':'ch').querySelectorAll(picking?'.pick':'button')[+e.code.slice(-1)-1];if(b&&(picking||$('ch').classList.contains('on')))b.click();return}
 if(k=='sp'||e.code=='Enter'){if(e.target.tagName!='BUTTON'||e.target.id=='nbt')next()}});
addEventListener('keyup',e=>{const k=kn(e);if(k)keys[k]=0});addEventListener('blur',()=>keys={});
addEventListener('pointermove',e=>{mx=e.clientX/W;my=e.clientY/H;$('cur').style.left=e.clientX+'px';$('cur').style.top=e.clientY+'px'});
addEventListener('pointerdown',e=>{if(e.pointerType=='touch')document.body.classList.add('touch');mx=e.clientX/W;my=e.clientY/H;if(holdMode&&!e.target.closest('button'))keys.sp=1;if(e.target.closest('button,aside,#end,#ti'))return;next()});
addEventListener('pointerup',()=>{if(holdMode)keys.sp=0});addEventListener('pointercancel',()=>keys={});
const go=$('go');go.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();document.body.classList.add('touch');try{go.setPointerCapture(e.pointerId)}catch{}keys.w=1});go.addEventListener('pointermove',e=>e.stopPropagation());for(const x of['pointerup','pointercancel','lostpointercapture'])go.addEventListener(x,()=>keys.w=0);
addEventListener('contextmenu',e=>e.preventDefault());let holdMode=false;
const touch=()=>document.body.classList.contains('touch')||matchMedia('(pointer:coarse)').matches;if(touch())document.body.classList.add('touch');
const hint=h=>$('hint').innerHTML=h||'';
// ---------- 이야기 도구
const wait4=()=>new Promise((res,rej)=>{const n=run;if(BOT)return res();const t=setInterval(()=>{if(n!==run){clearInterval(t);rej(new Quit)}},200);setTimeout(()=>{if(n===run)onNext=()=>{clearInterval(t);res()}},220)});
const log=[];const esc=s=>s.replace(/</g,'&lt;');
async function say(who,t,o={}){log.push((who?who+': ':'')+t);const q=who&&!['멀리서 노랫소리'].includes(who);$('sub').innerHTML=(who?`<span class="who">${who}</span>`:'')+`<span class="${o.in?'in':''}">${esc(t)}</span><i class="nx"></i>`+(o.gl?`<span class="gl">${o.gl}</span>`:'');if(o.far)Snd.play('murmur',.8);await wait4();$('sub').innerHTML=''}
const me=(t,o)=>say('',t,{...o,in:1});let mt;
function mur(t){log.push('~'+t);const m=$('mur');m.textContent=t;m.classList.add('on');clearTimeout(mt);mt=setTimeout(()=>m.classList.remove('on'),3600)}
async function dark(v){if(v===1)$('mur').classList.remove('on');$('dark').style.opacity=v;const n=run;await sleep(650);alive(n)}
async function cap(h,t){log.push('#'+(h||'')+t);$('cap').innerHTML=(h?`<h1>${h}</h1>`:'')+`<p>${t}</p>`;$('cap').classList.add('on');if(!h){await wait4();$('cap').classList.remove('on')}}
const wait=async ms=>{const n=run;await sleep(ms);alive(n)};
const dur=l=>l.vd&&l.vd.duration||l.sh.d;
function hold(id,end){const l=show(id);p=end||0;if(l.vd){l.vd.pause();const f=()=>l.vd.currentTime=end?Math.max(0,dur(l)-.08):0;l.vd.readyState?f():l.vd.addEventListener('loadedmetadata',f,{once:true})}fog=0}
async function play(id,o={}){const l=show(id);p=0;if(o.edge)edge(.8);if(o.cap)cap(...o.cap);if(o.drum)for(let i=0;i<o.drum;i++)setTimeout(()=>Snd.play('drum'),400+i*1300);
 const vid=await usable(l);fog=o.fog&&!vid?1:0;let sk=false,t=0;if(vid){l.vd.currentTime=0;l.vd.playbackRate=1;l.vd.volume=cfg.vol;l.vd.play().catch(()=>{});Snd.duck(.4)}
 const need=o.min?o.min/1000:o.drum?o.drum*1.3+.3:o.cap?4.6:2.6;if(!BOT)setTimeout(()=>onNext=()=>sk=true,900);
 await tick(dt=>{t+=dt;if(!vid&&!cfg.calm)zoom=Math.min(.05,t*.012);if(BOT||(sk&&t>1.2)||(vid?l.vd.ended||t>dur(l)+4||o.roll&&t>need:t>need))return 1});onNext=null;if(vid&&!o.roll)l.vd.pause();Snd.duck(1);if(o.cap)$('cap').classList.remove('on');edge(0)}
const edge=v=>$('edge').style.opacity=v;
async function walk(id,o={}){const l=show(id);p=o.from||0;fog=0;zoom=0;const vid=await usable(l),D=l.sh.d/RATE,fired=new Set((o.at||[]).filter(a=>a[0]<p));let st=0,still=0,side=0,pt=-1.5,over=0,seen=0;walking=true;go.classList.add('on');
 if(vid){l.vd.currentTime=p*dur(l);l.vd.playbackRate=RATE;l.vd.volume=cfg.vol}
 hint(touch()?(o.hint?'오른쪽 아래 걷기를 누르고 있으면 걷는다. 손을 떼면 멈춘다. 화면을 끌면 둘러본다.':''):(o.patrol?'순찰이 이쪽을 비추면 <kbd>W</kbd>를 떼고 멈춘다':o.hint?'<kbd>W</kbd> 걷기 · 떼면 멈춤 · 마우스로 둘러보기':'<kbd>W</kbd> 걷기'));if(o.patrol&&touch())hint('순찰이 이쪽을 비추면 걷기에서 손을 뗀다');
 try{return await tick(dt=>{if(nbOpen)return;let w=BOT?1:keys.w;
  if(o.patrol){pt+=dt;const c=((pt%5.2)+5.2)%5.2,d=pt<0?0:c<2.7?0:c<3.6?(c-2.7)/.9*.45:c<5?1:(5.2-c)*5;edge(d);if(c>2.7&&c<5&&pt>0&&Math.floor(pt*2.4)!=Math.floor((pt-dt)*2.4))Snd.play('mud',1.6);if(BOT)w=POL.patrol==='bad'?1:d<.5;if(d==1&&w)over+=dt;else over=Math.max(0,over-dt);if(over>.38)return 'caught'}
  if(o.watch){const on=o.watch.some(a=>p>a[0]&&p<a[1]);still=on&&!w?still+dt:Math.max(0,still-dt*2);edge(Math.min(1,still/1.4));if(on&&!w&&still>.3)hint('병사가 이쪽을 본다. 멈추면 눈에 띈다');else if(on)hint('')}
  if(w){if(!vid)p=Math.min(1,p+dt/D);else if(l.vd.paused&&!l.vd.ended)l.vd.play().catch(()=>{});st+=dt;if(st>.62){st=0;if(!vid)Snd.play(o.step||'mud')}if(p>.12&&!o.patrol&&!o.hint)hint('')}else if(vid&&!l.vd.paused)l.vd.pause();
  if(vid)p=Math.min(1,l.vd.currentTime/dur(l));for(const a of o.at||[])if(p>=a[0]&&!fired.has(a)){fired.add(a);a[1]()}
  if(o.side){const s=o.side,on=p>s.a&&p<s.b&&(BOT?POL.side:lx*s.dir>.45);if(on){side+=dt;arc(side/1.5);if(side>1.5)return 'side'}else{side=Math.max(0,side-dt*2);arc(side/1.5)}}
  if(p>=.995||vid&&l.vd.ended)return 'end'})}finally{walking=false;if(!o.keep)keys.w=0;go.classList.remove('on');hint('');edge(0);arc(0);if(vid)l.vd.pause()}}
const arc=v=>$('arc').setAttribute('stroke-dasharray',`${Math.min(1,Math.max(0,v))*107} 107`);
async function look([x,y,r],label){let t=0,g=0,leave=false;if(BOT){return !!POL.look}hint(`${label}${touch()?' (그 자리를 누르고 있기)':''} · ${touch()?'다른 데를 두드리면 지나간다':'<kbd>W</kbd> 그냥 지나간다'}`);let dn=0;const pd=e=>{dn=1},pu=()=>dn=0;addEventListener('pointerdown',pd);addEventListener('pointerup',pu);keys.w=0;
 try{const ok=await tick(dt=>{if(nbOpen)return;t+=dt;const px=mx*W,py=my*H,X=cur.L+x*cur.w,Y=cur.T+y*cur.h,near=Math.hypot(px-X,py-Y)<r*cur.w;if(near&&(!touch()||dn)){g+=dt;zoom=g*.05;arc(g/1.5);if(g>1.5)return true}else{g=Math.max(0,g-dt*2);zoom=g*.05;arc(g/1.5);if(touch()&&dn&&t>.6){leave=true}}if(leave||keys.w&&t>.3)return false});if(ok)focus=null;return ok}finally{hint('');arc(0);removeEventListener('pointerdown',pd);removeEventListener('pointerup',pu)}}
let gateN=0;async function gate(m){if(!cfg.class||BOT)return;$('wait').style.display='block';$('wait').innerHTML=m||'함께 이야기한 뒤 <kbd>Enter</kbd>를 누르면 시간이 흐른다';$('wait').onclick=()=>onEnter&&onEnter();await new Promise((r,j)=>{const n=run;onEnter=()=>{onEnter=null;r()};const t=setInterval(()=>{if(n!==run){clearInterval(t);onEnter=null;$('wait').style.display='none';j(new Quit)}if(!onEnter)clearInterval(t)},200)});$('wait').style.display='none'}
async function choose(list,o={}){log.push('? '+list.join(' / '));if(BOT){const c=POL.choose(list,S);log.push('> '+list[c]);return c}
 const el=$('ch');let pickd=-1;el.innerHTML=(o.q?`<div class="q">${o.q}</div>`:'')+list.map((t,i)=>`<button class="${o.done&&o.done[i]?'done':''}"><i>${i+1}</i>${t}${o.done&&o.done[i]?'<small>다녀옴</small>':''}</button>`).join('');el.classList.add('on');document.body.classList.add('pick');$('stage').style.cursor='auto';const bs=[...el.querySelectorAll('button')];
 const t0=performance.now();bs.forEach((b,i)=>b.onclick=()=>{if(performance.now()-t0>350)pickd=i});let c=0,t=0;
 try{if(o.t){el.style.pointerEvents='';let gated=true;gate().then(()=>gated=false,()=>{});const r=await tick(dt=>{if(pickd>=0)return pickd;if(gated||nbOpen)return;t+=dt;$('tm').style.display='block';$('tm').style.width=(100-100*t/o.t)+'%';if(o.edge)edge(Math.min(1,t/o.t));c+=dt;if(c>.8){c=0;Snd.play(o.snd||'heart',.5+t/o.t)}if(t>=o.t)return o.def});onEnter=null;$('wait').style.display='none';return r}
  return await tick(dt=>{c+=dt;if(o.snd&&c>4){c=0;Snd.play(o.snd,.5)}if(pickd>=0)return pickd})}
 finally{el.classList.remove('on');$('tm').style.display='none';document.body.classList.remove('pick');$('stage').style.cursor='';edge(0);document.activeElement?.blur()}}
function sheet(t,c){const e=$('sheet');e.className='paper'+(t?' on':'')+(c?' '+c:'');e.textContent=t||'';if(t&&!c)log.push('['+t+']')}
const seal=k=>`<span class="seal">${SLIPS[k].e?'봄':'들음'}</span>`;
async function slip(k){if(S.눈[k])return;S.눈[k]=1;log.push('+'+k);const e=$('stamp');e.className='paper on'+(SLIPS[k].e?'':' ear');e.innerHTML=seal(k)+`<span>${SLIPS[k].t}</span>`;Snd.play('stamp');await wait(700);if(!BOT)await wait4();e.classList.remove('on')}
let nbOpen=false,picking=null;
function book(v=!nbOpen){if(!S)return;nbOpen=v;$('nb').classList.toggle('on',v);if(v){draw();Snd.play('paper')}}
function draw(){const ks=Object.keys(S.눈),P=picking;$('nb').innerHTML=`<h2>수첩</h2><p>${P?P.q||P.m:'봄은 내 눈으로 본 것, 들음은 남에게 들은 말이다.'}</p>`+(P&&P.q?`<p>${P.m}</p>`:'')+(ks.map(k=>`<button class="slip ${SLIPS[k].e?'':'ear'} ${S.빨강&&k=='막 안의 말'?'bad':''} ${P?(P.eye&&!SLIPS[k].e?'no':'pick'):''}" data-k="${k}">${seal(k)}<span><b>${k}</b>${SLIPS[k].t}</span></button>`).join('')||'<p>아직 적은 것이 없다.</p>')+(P?'':`<p style="margin-top:20px"><button id="nbq" style="border-bottom:1px solid;min-height:44px">첫 화면으로 나가기</button></p>`);
 $('nb').querySelectorAll('.slip').forEach(b=>b.onclick=()=>{if(P&&b.classList.contains('pick'))P.r=b.dataset.k});const q=$('nbq');if(q)q.onclick=()=>{book(false);title()}}
$('nbt').onclick=()=>{if(!picking)book();$('nbt').blur()};
async function pick(m,o={}){const ks=Object.keys(S.눈);if(BOT){const r=POL.pick(o,ks);log.push('> 쪽지 '+r);return r}
 picking={m,...o,r:null};book(true);let t=0,c=0,gated=!!o.t;if(o.t)gate().then(()=>gated=false,()=>{});try{return await tick(dt=>{if(picking.r)return picking.r;if(o.t&&!gated){t+=dt;c+=dt;$('tm').style.display='block';$('tm').style.zIndex=9;$('tm').style.width=(100-100*t/o.t)+'%';if(c>1){c=0;Snd.play('heart',.4)}if(t>=o.t)return ''}})}finally{picking=null;onEnter=null;$('wait').style.display='none';$('tm').style.display='none';book(false)}}
async function breath(l,i,n){if(BOT){log.push(l.join(': '));return POL.breath!==false}
 holdMode=true;keys.sp=0;let t=0,held=0,ok;const b=$('br').firstChild;hint(touch()?'발소리가 온다. 화면을 누르고 있어 숨을 참는다':'발소리가 온다. <kbd>Space</kbd>를 누르고 있어 숨을 참는다');let c=0;
 $('sub').innerHTML=`<span class="who">${l[0]}</span>${l[1]}`;log.push(l.join(': '));
 try{ok=await tick(dt=>{if(nbOpen)return;t+=dt;c+=dt;edge(Math.min(1,t/3)*(held?.9:.5));if(c>.55){c=0;Snd.play('mud',Math.min(1.8,.5+t*.35))}
  if(keys.sp){if(!held)Snd.play('breath');held+=dt;$('br').style.display='block';b.style.width=(100-held/6*100)+'%';$('sub').style.opacity=.55+.4*Math.sin(t*2.2);if(Math.floor(held/1.1)!=Math.floor((held-dt)/1.1))Snd.play('heart',.8);if(held>=6)return true}
  else if(held>0)return false;else if(t>4.5)return false});}finally{holdMode=false;$('br').style.display='none';$('sub').style.opacity='';$('sub').innerHTML='';hint('');edge(0)}
 if(ok){Snd.play('breath',1.4);if(i<n-1){hint('숨을 고른다');await wait(4000);hint('')}}return ok}
async function read(txt){sheet(' ','low');const e=$('sheet');if(BOT){sheet();return}holdMode=true;keys.sp=0;let k=0,quiet=0;hint(touch()?'화면을 누르고 있으면 소리 내어 읽는다':'<kbd>Space</kbd>를 누르고 있으면 소리 내어 읽는다');
 try{await tick(dt=>{if(nbOpen)return;if(keys.sp){k+=dt*7.5;quiet=0}else if(k>0){quiet+=dt;if(quiet>.7){quiet=-1.6;Snd.play('murmur',1.5)}}const c=Math.min(txt.length,Math.floor(k));e.innerHTML=txt.slice(0,c)+`<span class="off">${txt.slice(c)}</span>`;if(k>txt.length+3)return 1})}finally{holdMode=false;hint('');sheet()}}
// 어깨 사이의 틈. 숨을 멈춘 동안만 흔들림이 잦아들고 고를 수 있다. 끝까지 고르지 않으면 마지막 번호가 된다.
async function gap(ids,opts,H,at={}){log.push('틈? '+opts.join(' / '));if(BOT){const c=POL.choose([...opts,'고르지 않는다'],S);log.push('> '+c);return c}
 const el=$('ch'),bar=$('br').firstChild,st=$('stage');let hold=0,air=H,rec=0,got=-1,beat=0;el.innerHTML='<div class="gp">'+opts.map((t,i)=>`<button><i>${i+1}</i>${t}</button>`).join('')+'</div>';el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(hold)got=i});
 const arm=()=>{onNext=()=>{if(!hold&&rec<=0){hold=1;air=H;Snd.play('breath')}else arm()}};
 try{for(let i=0;i<ids.length;i++){const l=show(ids[i]),vid=await usable(l),D=vid?dur(l):l.sh.d;let t=0;if(vid){l.vd.currentTime=0;l.vd.playbackRate=1;l.vd.volume=cfg.vol*.7;l.vd.play().catch(()=>{})}
  mur(['(틈이 한 번 열렸다 닫힌다)','(틈이 다시 열린다)','(어깨가 또 벌어진다)'][i]||'');arm();if(at[ids[i]])setTimeout(at[ids[i]],1200);
  const r=await tick(dt=>{if(nbOpen){vid&&l.vd.pause();return}if(vid&&l.vd.paused&&!l.vd.ended)l.vd.play().catch(()=>{});t+=dt;const o=SHOTS[ids[i]].o,open=!!o&&t>o[0]&&t<o[1];
   if(hold){air-=dt;beat+=dt;if(beat>.9){beat=0;Snd.play('heart',.8)}if(air<=0){hold=0;rec=1.6;Snd.play('breath',1.5);arm()}}else if(rec>0)rec-=dt;
   shake+=((hold?1:cfg.calm?4:11)-shake)*Math.min(1,dt*4);st.style.filter=`blur(${hold?1.6:4.5}px)`;st.style.transition='filter .5s';
   $('br').style.display=hold?'block':'none';bar.style.width=Math.max(0,air/H*100)+'%';el.classList.toggle('on',open);el.classList.toggle('off',!hold);document.body.classList.toggle('pick',open);st.style.cursor=open?'auto':'';
   hint(hold?'':rec>0?'숨을 고른다':touch()?'화면을 두드리면 숨을 멈춘다':'<kbd>Space</kbd> 숨을 멈춘다');
   if(got>=0)return got;if(vid?l.vd.ended||t>D+3:t>D)return -1});
  if(r>=0){log.push('> '+opts[r]);return r}el.classList.remove('on');if(i<ids.length-1){$('dark').style.opacity=.85;await wait(420);$('dark').style.opacity=0}}
  return opts.length}
 finally{onNext=null;shake=0;st.style.filter='';st.style.cursor='';el.classList.remove('on','off');el.innerHTML='';document.body.classList.remove('pick');$('br').style.display='none';hint('');document.activeElement?.blur()}}
async function fire(k){log.push('! '+k);if(BOT)return;const d=$('dark');cur&&cur.vd&&cur.vd.pause();d.style.transition='none';try{d.style.opacity=1;await wait(260);show('D14');for(let i=0;i<k;i++){d.style.opacity=1;Snd.play('shot');shake=cfg.calm?0:16;await wait(200);d.style.opacity=.82;await wait(i<k-1?300:120)}}finally{d.style.transition='';shake=0;d.style.opacity=0}}
async function tri(rows){log.push('['+rows.map(r=>r.join(': ')).join(' | ')+']');if(BOT)return;const e=$('sheet');e.className='paper on tri';try{for(let i=0;i<rows.length;i++){e.innerHTML=rows.map((r,j)=>`<div class="${j>i?'no':''}"><em>${r[0]}</em><span>${r[1]}</span></div>`).join('');Snd.play(i?'pen':'paper');await wait4()}}finally{sheet()}}
function clock(v){const e=$('map');e.classList.toggle('on',!!v);if(!v)return;const k=[...Array(12)].map((_,i)=>`<path d="M100 ${i%3?20:17}V28" transform="rotate(${i*30} 100 100)" stroke="#1d1a16" stroke-width="${i%3?3:5}"/>`).join('');
 e.innerHTML=`<circle cx="100" cy="100" r="95" fill="#3a2c20"/><circle cx="100" cy="100" r="86" fill="#d9cfb8"/>${k}<g class="hh"><path d="M100 108V54" stroke="#1d1a16" stroke-width="7"/></g><g class="mh"><path d="M100 112V28" stroke="#1d1a16" stroke-width="4"/></g><circle cx="100" cy="100" r="5" fill="#1d1a16"/>`;setTimeout(()=>e.classList.add('go'),80)}
const amb=o=>{Snd.amb(o);rainy=Math.min(1,(o.rain||0)*20);if(o.cloth)rainy=0};
const keep=()=>save('run',S);
// ---------- 진행
async function start(from){const n=++run;try{S=from||{at:'S00',눈:{},길:[]};document.body.className='play'+(touch()?' touch':'');$('ti').classList.remove('on');$('end').classList.remove('on');for(const i of['ch','sheet','cap','map'])$(i).classList.remove('on','go');$('sub').innerHTML='';$('stamp').classList.remove('on');$('dark').style.opacity=1;await sleep(500);
 const G=SCENES({S,say,me,mur,play:async(...a)=>{alive(n);await play(...a)},hold,walk,look,choose,slip,sheet,snd:Snd.play,amb,dark,cap,wait,breath,read,pick,gap,fire,tri,clock,gate,done:wait4});
 let at=S.at;while(at){alive(n);S.at=at;if(!S.길.includes(at))S.길.push(at);keep();prefetch(at);if(at!='S00'&&S.fresh!==0){}$('dark').style.opacity=at=='S09x'?0:$('dark').style.opacity;const f=G[at]();await Promise.resolve();setTimeout(()=>{if(n===run&&S.at===at&&!$('dark').dataset.k)$('dark').style.opacity=0},at[0]=='E'||at=='S00'?0:0);const nx=await f;alive(n);if(at[0]=='E'){finish(at);return at}await dark(1);at=nx}}
 catch(e){if(!(e instanceof Quit)){console.error(e);window.ERR=String(e&&e.stack||e)}}}
function finish(e){const got=load('ends',{}),paths=load('paths',[]);got[e]=1;save('ends',got);save('paths',[...new Set([...paths,...S.길])]);save('run',null);window.DONE=e;document.body.className='menu'+(touch()?' touch':'');Snd.amb({rain:.02,wind:.03});rainy=0;page1(e)}
const row=r=>`<div class="r"><em>${r[0]}</em><div><span class="tag ${r[1]=='상상'?'s':'g'}">${r[1]}</span>${r[2]}${r[3]?`<small>${r[3]}</small>`:''}</div></div>`;
function open(html,back){const e=$('end');e.innerHTML='<div class="w">'+html+'</div>';e.classList.add('on');e.scrollTop=0;e.dataset.back=back?1:'';Snd.play('paper')}
function page1(e){const E=ENDS[e];open(`<h2>${E.n}</h2><div class="cols"><div><h3>실제 역사</h3>${REAL.map(r=>row([r[0],'기록',r[1]])).join('')}</div><div><h3>내가 바꾼 역사</h3>${E.r.map(row).join('')}${E.x?`<p>${E.x}</p>`:''}</div></div><button class="go">이 기록은 누가 썼나</button>`);$('end').querySelector('.go').onclick=()=>page2(e)}
function page2(e){const ks=Object.keys(S.눈);open(`<h2>이 기록은 누가 썼나</h2>${WHO.map(t=>`<p>${t}</p>`).join('')}<div class="cols"><div><h3>멈춰서 이야기해 볼 물음</h3><ol>${ASK.map(t=>`<li>${t}</li>`).join('')}</ol></div><div><h3>내 수첩</h3>${ks.map(k=>`<div class="slip ${SLIPS[k].e?'':'ear'}">${seal(k)}<span>${SLIPS[k].t}</span></div>`).join('')||'<p>빈 수첩이었다.</p>'}</div></div><button class="go">갈래 나무</button>`);$('end').querySelector('.go').onclick=()=>page3(e)}
function page3(e){const got=load('ends',{}),me=S&&e?S.길:[],all=load('paths',[]),on=k=>me.includes(k),was=k=>all.includes(k)||got[k];
 const ln=LINKS.map(([a,b])=>{const A=NODES[a],B=NODES[b],h=on(a)&&on(b)&&!(a=='S04'&&b=='S05'&&on('S04x')),w=was(a)&&was(b);return `<path d="M${A[0]} ${A[1]}C${(A[0]+B[0])/2} ${A[1]} ${(A[0]+B[0])/2} ${B[1]} ${B[0]} ${B[1]}" fill="none" stroke="#1d1a16" stroke-linecap="round" stroke-width="${h?7:w?2.5:1.5}" opacity="${h?.95:w?.6:.28}" ${w||h?'':'stroke-dasharray="3 6"'}/>`}).join('');
 const nd=Object.entries(NODES).map(([k,[x,y,t]])=>{const E=k[0]=='E',v=was(k)||on(k);return `<circle cx="${x}" cy="${y}" r="${E?11:7}" fill="${E&&got[k]?'#9c2f22':v?'#1d1a16':'#d9cfb8'}" stroke="#1d1a16" stroke-width="1.6"/>`+(E?`<text x="${x+20}" y="${y+7}" font-size="19" opacity="${got[k]?1:.5}">${got[k]?ENDS[k].n:'아직 못 본 결말'}</text>`:v?`<text x="${x}" y="${y+(y<200?-16:30)}" font-size="16" text-anchor="middle">${t}</text>`:'')}).join('');
 const miss=Object.keys(ENDS).filter(k=>!got[k]);open(`<h2>갈래 나무</h2><p>${e?'굵은 먹선이 내가 지나온 길이다.':'지금까지 가 본 길이다.'} 결말 ${Object.keys(got).length}개를 보았고 ${miss.length}개가 남았다.</p><div id="tb"><svg id="tree" viewBox="20 10 1440 360">${ln}${nd}</svg></div>${miss.length?`<h3>못 가 본 길</h3><div id="hints">${miss.map(k=>`<div>${ENDS[k].h}</div>`).join('')}</div>`:''}<button class="go">처음부터 다시</button><button class="lk">첫 화면</button>`,1);$('end').querySelector('.go').onclick=()=>{Snd.start();start()};$('end').querySelector('.lk').onclick=title}
function settings(){open(`<h2>설정</h2><div id="cfg"><label><input type="checkbox" data-c="class">교실 모드: 시간이 정해진 선택은 Enter를 눌러야 시간이 흐른다</label><label><input type="checkbox" data-c="big">글자 크게</label><label><input type="checkbox" data-c="calm">화면 흔들림 줄이기</label><label>소리 크기 <input type="range" min="0" max="1" step=".05" data-c="vol"></label></div><button class="go">첫 화면</button>`,1);$('end').querySelectorAll('[data-c]').forEach(i=>{const k=i.dataset.c;i.type=='range'?i.value=cfg[k]:i.checked=cfg[k];i.oninput=()=>{cfg[k]=i.type=='range'?+i.value:i.checked;save('cfg',cfg);apply()}});$('end').querySelector('.go').onclick=title}
function about(){open(`<h2>이 게임에 대해</h2><p>1909년 10월 25일 저녁부터 26일 밤까지, 안중근의 눈으로 하루를 걷는다. 그가 실제로 정해야 했던 것만 고른다. 어느 역을 지킬지, 언제 나갈지, 누가 그 사람인지, 더 쏠지, 무엇을 말할지다.</p><p>총 쏘는 순간은 소리와 어둠으로만 나오고 맞은 사람은 나오지 않는다. 설정에서 교실 모드를 켜면 그 앞에서 멈추고, Enter를 눌러야 이어진다.</p><p>연표의 <span class="tag g">기록</span>은 책과 글에 적힌 일, <span class="tag s">상상</span>은 이 게임이 지어낸 일이다. 대사는 대부분 지어냈다. 세 나라 말로 바뀌어 가는 신문 기록도 지어낸 것이다. 그가 대답한 까닭은 이튿날 일본 쪽 신문과 재판에서 한 말을 줄였다.</p><p>얼굴을 몰랐다는 것, 맨 앞의 노인을 짚은 것, 세 발을 더 쏜 까닭, 대한 만세를 세 번 부른 것은 자서전 『안응칠 역사』를 인용한 신문 기사에서 옮겼다. 자서전과 신문 조서의 원문은 아직 맞춰 보지 못했다.</p><p>화면의 영상과 그림은 인공지능으로 만들었다. 그날의 옷, 찻집, 승강장의 모습은 어림이고 실제 인물의 얼굴이 아니다.</p><p>참고: 한국민족문화대백과 ‘안중근’, ‘이토 포살 의거’, ‘우덕순’, ‘조도선’, 노컷뉴스(자서전 인용), 매일신문 2009-10-26, 경향신문 2010-07-28, 아시아경제 2024-08-15. 글꼴: 송명, 고운바탕(SIL OFL 1.1).</p><button class="go">첫 화면</button>`,1);$('end').querySelector('.go').onclick=title}
function apply(){document.documentElement.style.setProperty('--fs',cfg.big?1.25:1);Snd.set(cfg.vol)}
function title(){run++;S=null;book(false);nbOpen=false;onNext=null;document.body.className='menu'+(touch()?' touch':'');$('end').classList.remove('on');for(const i of['ch','sheet','cap','map','stamp'])$(i).classList.remove('on');$('sub').innerHTML='';hold('D03');$('dark').style.opacity=0;rainy=0;const r=load('run',null),e=$('ti');
 e.innerHTML=`<h1>틈</h1><div class="s">1909년 10월 26일<br>하얼빈</div><div class="m"><button class="go">${r&&r.at!='S00'?'이어서 하기':'시작하기'}</button><div class="x">${r&&r.at!='S00'?'<button data-a="new">처음부터</button>':''}<button data-a="tree">갈래 나무</button><button data-a="cfg">설정</button><button data-a="about">이 게임에 대해</button><a href="../teum/">1388 위화도 편</a></div></div>`;e.classList.add('on');
 e.querySelector('.go').onclick=()=>{Snd.start();start(r&&r.at!='S00'?r:null)};e.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{Snd.start();({new:()=>start(),tree:()=>page3(),cfg:settings,about})[b.dataset.a]()})}
let POL={choose:()=>0,pick:(o,k)=>k[0],look:1};Object.assign(window,{TEUM:{start,log,setPol:q=>POL=q,get S(){return S},get cur(){return cur},get p(){return p},set p(v){p=v},title,page1,page3,fake:s=>S=s}});
apply();requestAnimationFrame(frame);Promise.race([document.fonts.load('20px Myung','틈'),new Promise(r=>setTimeout(r,2500))]).then(title);
