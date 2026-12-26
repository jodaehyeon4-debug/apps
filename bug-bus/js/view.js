// 전투 화면. 규칙은 engine.js, 여기서는 그리기와 손가락만 다룬다
import {LANES,GATE,sols,same} from './engine.js';
import {WORDS} from './words.js';
import {POWER} from './stages.js';
import * as S from './sound.js';
const IM={};
export function img(p){let i=IM[p];if(!i){i=IM[p]=new Image();i.decoding='async';i.src='img/'+p;}return i;}
const NO=new Image(),W=w=>WORDS[w]?img(`w/${w}.webp`):NO,VOW='aeiou';
const cv=document.getElementById('cv'),x=cv.getContext('2d');
export const V={g:null,world:null,sc:1,ox:0,oy:0,drag:null,sel:-1,over:null,parts:[],pops:[],toast:null,shakeT:0,flash:0,tut:null,paused:false,onend:null,auto:null,time:0,q:1};
let DPR=1;
export function resize(){
  DPR=Math.min(window.devicePixelRatio||1,V.q>1?2:1.5);const w=innerWidth,h=innerHeight;cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);
  V.sc=Math.min(w/1280,h/720);V.ox=(w-1280*V.sc)/2;V.oy=(h-720*V.sc)/2;const u=document.getElementById('ui');u.style.transform=`translate(${V.ox}px,${V.oy}px) scale(${V.sc})`;
}
addEventListener('resize',resize);
const ease=t=>1-(1-t)**3,back=t=>{t=Math.min(1,t);return 1+2.7*(t-1)**3+1.7*(t-1)**2;};
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r);}
function draw(i,cx,cy,w,h=w,rot=0,flip=false,al=1){if(!i.complete||!i.naturalWidth)return;x.save();x.globalAlpha*=al;x.translate(cx,cy);if(rot)x.rotate(rot);if(flip)x.scale(-1,1);x.drawImage(i,-w/2,-h/2,w,h);x.restore();}
function text(s,cx,cy,sz,c='#2c2547',o={}){x.font=`${o.b||''} ${sz}px ${o.f||'Jua'}`;x.textAlign=o.al||'center';x.textBaseline='middle';if(o.st){x.lineWidth=o.lw||sz*.22;x.lineJoin='round';x.strokeStyle=o.st;x.strokeText(s,cx,cy);}x.fillStyle=c;x.fillText(s,cx,cy);}
// 글자 조각. 모음은 주황, 자음은 파랑
function tile(cx,cy,sz,c,o={}){
  const v=VOW.includes(c),[a,b]=o.dead?['#d6d3e2','#a6a1bd']:o.glow?['#fff6b8','#f0b52b']:v?['#ffd9c2','#ef8a4e']:['#e3f1ff','#5b9fe6'];
  const h=sz*.1;rr(cx-sz/2,cy-sz/2+h,sz,sz,sz*.24);x.fillStyle=b;x.fill();rr(cx-sz/2,cy-sz/2,sz,sz,sz*.24);x.fillStyle=a;x.fill();
  if(o.ring){x.lineWidth=sz*.09;x.strokeStyle=o.ring;x.stroke();}
  text(o.up?c.toUpperCase():c,cx,cy+sz*(o.up?.05:.01),sz*.78,o.dead?'#6d6786':v?'#b8431a':'#1d4f9e',{f:'Andika',b:'bold'});
}
const slotX=i=>{const n=V.g.slots;return 640+(i-(n-1)/2)*106;},SY=640;
const BK=()=>({beach:'s',forest:'l',snow:'w'})[V.world.id]||'b',KD=e=>e.kind=='g'?'n':e.boss?BK():e.kind;
export const tilePos=(e,i)=>e.boss?[e.dx+(i-1)*70,e.dy+118]:[e.dx+(i-1)*44,e.dy+48];
function burst(cx,cy,n,cols,sp=260){if(V.parts.length>160)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.35+Math.random()*.8);V.parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:0,l:.5+Math.random()*.45,r:5+Math.random()*9,c:cols[i%cols.length]});}}
function floatT(s,cx,cy,c,sz=30){V.pops.push({k:'t',s,x:cx,y:cy,c,sz,t:0,l:1.1});}
function fly(im,x0,y0,x1,y1,sz,l=.6,del=0){V.pops.push({k:'f',im,x:x0,y:y0,x1,y1,sz,t:-del,l});}
export function start(g,world){V.g=g;V.world=world;V.drag=null;V.sel=-1;V.parts=[];V.pops=[];V.toast=null;V.time=0;V.flash=0;V.paused=false;V.endT=0;V.rush=0;V.tut=g.st.first?{e:1,c:g.st.first[1]}:null;V.said=0;V.stars=0;V.seen=V.seen||new Set;
  for(const n of ['ang1','ang2','oops','ha','zz','bite'])for(const k of 'nfa'+BK())if(n!='bite'&&(n!='zz'||k!=BK())||k==BK()&&n=='bite')img(`c/${k}_${n}.webp`);img('c/k_ha.webp');img('c/k_oops.webp');V.dust=[];V.ob=[];V.evT=0;img(`b/${world.id}.jpg`);}
// ───── 규칙에서 온 일을 그림과 소리로
function handle(v){
  const g=V.g,e=v.e;
  switch(v.k){
    case'spawn':if(e.kind=='k'){S.fx('star');S.warm(['w/'+e.goal]);W(e.goal);floatT('손님이다! 주문을 들어 봐요',1090,LANES[e.lane]-70,'#ffe27a',30);S.say(['w/'+e.goal,.35,'w/'+e.goal],{vol:1.2});}else if(e.kind=='g'){S.say('l/'+e.snd,{pri:0});}else{S.warm(['w/'+e.word,...sols(e.word,e.open).map(s=>'w/'+s.n)]);S.say('w/'+e.word,{pri:0,vol:.75});W(e.word);}break;
    case'word':{const s=W(v.w),T=LANES[e.lane];S.fx('pop',g.combo);S.say(['l/'+v.w[v.pos],'w/'+v.w]);burst(e.dx,e.dy-10,16,['#c9c3f0','#ffffff','#8d86c9']);
      V.pops.push({k:'c',im:img(`c/${KD(e)}_ha.webp`),x:e.dx,y:e.dy,t:0,l:1.1});
      floatT('+'+v.p,e.dx+100,e.dy-60,'#fff');const p=POWER[v.pw];V.ob.push({w:v.w,pw:v.pw,x:e.dx,y:e.dy-6,t:0,c:p.c,n:p.n});V.stop=.16;V.toast={w:v.w,k:v.pw=='tiny'?null:v.w,mean:v.nu||1,p,t:0,nu:v.nu,from:v.from,pos:v.pos};
      setTimeout(()=>S.fx({go:'go',wall:'wall',shot:'pick',stop:'stop',blow:'blow',star:'star',heal:'heal',pet:'pick',tiny:'star'}[v.pw]),v.pw=='go'?500:120);
      if(V.tut)V.tut=null;V.seen.add(v.w);}break;
    case'order':S.fx('pop',9);S.fx('win');S.say(['w/'+v.w,.08,'s/great']);burst(e.dx,e.dy,26,['#ffd23f','#fff','#ff9ac0'],380);V.ob.push({w:v.w,pw:'star',x:e.dx,y:e.dy-6,t:0,c:'#f0a51f',n:'주문 성공!'});V.pops.push({k:'c',im:img('c/k_ha.webp'),x:e.dx,y:e.dy,t:0,l:1.3});V.toast={w:v.w,k:v.w,p:{n:'고마워!',c:'#f0a51f'},t:0,nu:0,pos:v.pos};break;
    case'bye':floatT('손님이 돌아갔어요',GATE+70,LANES[e.lane]-50,'#fff',26);break;
    case'full':S.fx('heal');V.rush=1.6;V.rushT='왼쪽 아래 대행진을 눌러요!';V.rushC='rgba(240,150,30,.95)';break;
    case'parade':S.fx('go');S.fx('win');S.say('s/super');V.rush=1.4;V.rushT='낱말 대행진!';V.rushC='rgba(240,150,30,.95)';V.shakeT=.5;setTimeout(()=>S.fx('go'),900);break;
    case'jam':S.fx('clank');V.jamW=.3;break;
    case'frozen':S.fx('clank');floatT('얼어붙은 글자예요',640,540,'#dff4ff',28);break;
    case'hasty':floatT('급하게 던져서 구름이 더 왔어요. 소리를 듣고 골라요!',640,300,'#ffe27a',34);break;
    case'warn':S.fx('boss');V.rush=2;V.rushC='rgba(47,120,190,.95)';V.rushT={wave:'파도가 밀려온다!',gust:'돌풍이 두 줄을 바꾼다!',snow:'눈보라! 이제 귀로 들어요',bolt:'번개가 글자를 얼린다!'}[v.w.k];break;
    case'event':S.fx(v.w.k=='bolt'?'hit':'blow');V.evT=1.4;V.evK=v.w;if(v.w.k=='bolt'){V.flash=.7;V.shakeT=.4;}break;
    case'ghost':S.fx('star');S.say('l/'+e.snd);burst(e.dx,e.dy,14,['#fff','#e6dcff','#ffd54f']);floatT('잡았다! +'+v.p,e.dx,e.dy-60,'#fff');break;
    case'armor':S.fx('armor');burst(e.dx,e.dy-30,12,['#dbe2f2','#8790ab','#fff']);if(v.c){S.say('n/'+v.c);floatT(`${v.c.toUpperCase()} = ${v.c}`,e.dx,e.dy-80,'#fff',36);}break;
    case'clank':S.fx('clank');floatT(e.boss?'작은 말썽꾼 먼저!':`대문자 ${e.armor.toUpperCase()}의 짝은?`,e.dx,e.dy-90,'#fff',28);if(!e.boss)S.say('n/'+e.armor);break;
    case'shut':S.fx('clank');floatT(e.open[1]&&!e.open[0]?'가운데에는 모음!':'여기는 자음 자리!',e.dx,e.dy-90,'#fff',28);break;
    case'same':floatT('같은 글자예요',e.dx,e.dy-90,'#fff',28);break;
    case'block':floatT('다른 글자로 해 봐요',e.dx,e.dy-90,'#fff',28);break;
    case'miss':S.fx('miss');if(e.kind=='g'){S.say('l/'+e.snd);floatT('다시 들어 봐요',e.dx,e.dy-80,'#ffe0e0',28);}else{S.say([...v.w].map(c=>'l/'+c),{gap:.02});floatT(`${v.w}? 없는 낱말이에요`,e.dx,e.dy-90,'#ffe0e0',28);}e.wob=.5;V.shakeT=.2;break;
    case'bossno':S.fx('miss');S.say(['w/'+v.w,.15,'w/'+e.goal]);floatT(`${v.w} 말고, 다시 들어 봐요`,e.dx,e.dy-150,'#ffe0e0',30);e.wob=.5;break;
    case'bosshit':S.fx('hit');S.say(['w/'+v.w,.1,'s/'+['great','wow','nice','super'][g.hp%4]]);V.shakeT=.45;V.flash=.5;burst(e.dx,e.dy,30,['#ffd23f','#fff','#ff7aa8','#8d86c9'],420);floatT('+'+v.p,e.dx,e.dy-150,'#ffe27a',46);e.oops=.9;V.toast={w:v.w,k:v.w,p:null,t:0,nu:0,pos:v.pos};break;
    case'boss':S.fx('boss');S.say('s/boss');V.rush=2.4;V.rushT='대장이 나타났다!';break;
    case'goal':W(e.goal);S.warm(['w/'+e.goal]);if(g.t>2)setTimeout(()=>{if(V.g==g&&!g.done)S.say('w/'+e.goal,{vol:1.2});},g.t>3?900:0);break;
    case'shield':if(!e.shield)floatT('방패가 깨졌다!',e.dx,e.dy-150,'#ffe27a',36);break;
    case'kill':if(v.how=='power'||v.how=='end'){burst(e.dx,e.dy,14,['#c9c3f0','#ffffff','#8d86c9']);V.pops.push({k:'c',im:img(`c/${KD(e)}_ha.webp`),x:e.dx,y:e.dy,t:0,l:1.1});}break;
    case'thud':S.fx('thud');break;
    case'bump':S.fx('thud');break;
    case'gate':S.fx('hurt');V.shakeT=.4;V.hurt=.6;floatT('-1',GATE,LANES[e.lane]-40,'#ff8f8f',44);break;
    case'stars':break;
    case'heal':break;
    case'refill':case'shuffle':S.fx('letter');V.newT=g.slots;break;
    case'letter':(V.pop_||={})[v.i]=0;break;
    case'rush':S.say('s/look');V.rush=2;V.rushT='한꺼번에 몰려온다!';break;
    case'break':S.fx('thud');burst(v.a.x,LANES[v.a.lane],10,['#c9a06a','#fff']);break;
    case'win':S.fx('win');V.endT=1.7;break;
    case'lose':S.fx('lose');S.say('s/ohno');V.endT=1.7;break;
  }
}
// ───── 손가락
function P(ev){return[(ev.clientX-V.ox)/V.sc,(ev.clientY-V.oy)/V.sc];}
function slotAt(px,py){if(py<SY-62||py>720+40)return-1;for(let i=0;i<V.g.slots;i++)if(Math.abs(px-slotX(i))<53)return i;return-1;}
function enemyAt(px,py,R=1){let b=null,bd=1e9;for(const e of V.g.E){if(e.dead||e.dx==null)continue;const rx=(e.boss?150:92)*R,ry=(e.boss?170:96)*R,d=Math.hypot((px-e.dx)/rx,(py-e.dy+4)/ry);const q=d+(e.boss&&e.shield?1:0);if(d<1&&q<bd){bd=q;b=e;}}return b;}
function posAt(e,px,c){if(!e||e.kind=='g'||e.armor)return null;let b=null,bd=1e9;for(let i=0;i<3;i++)if(e.open[i]&&(i==1)==VOW.includes(c)){const d=Math.abs(tilePos(e,i)[0]-px);if(d<bd){bd=d;b=i;}}return b!=null?b:e.open.findIndex(Boolean);}
export function speakE(e){if(e.boss){S.say('w/'+(e.shield?e.word:e.goal),{vol:1.2});e.heard=1;}else if(e.kind=='k'){e.heard=(e.heard||0)+1;S.say('w/'+e.goal,{vol:1.2});}else if(e.kind=='g')S.say('l/'+e.snd);else if(e.armor)S.say('n/'+e.armor);else S.say('w/'+e.word);e.hop=.3;}
cv.addEventListener('pointerdown',ev=>{S.init();if(!V.g||V.paused||V.g.done)return;const[px,py]=P(ev);ev.preventDefault();
  if(Math.hypot(px-1185,py-SY)<52){if(V.g.shuffle())S.fx('click');return;}
  if(Math.hypot(px-92,py-SY)<60){if(V.g.gauge>=V.g.GMAX)V.g.parade();else{S.fx('click');floatT('맞힐 때마다 차올라요',150,540,'#fff',24);}return;}
  if(Math.hypot(px-1238,py-38)<34){V.onpause&&V.onpause();return;}
  const i=slotAt(px,py);
  if(i>=0&&V.g.jam>0){V.jamW=.3;S.fx('clank');return;}
  if(i>=0&&V.g.ice&&V.g.ice.includes(i)){S.fx('clank');return;}
  if(i>=0&&V.g.tray[i]){try{cv.setPointerCapture(ev.pointerId);}catch(e){}V.drag={i,c:V.g.tray[i],x:px,y:py,x0:px,y0:py,t:V.time,touch:ev.pointerType!='mouse',was:V.sel==i};V.sel=-1;S.fx('pick');S.say('l/'+V.g.tray[i]);return;}
  const e=enemyAt(px,py);
  if(e){if(V.sel>=0&&V.g.tray[V.sel]){const c=V.g.tray[V.sel];throwT(V.sel,c,e,posAt(e,px,c),slotX(V.sel),SY);V.sel=-1;}else speakE(e);}else V.sel=-1;
});
cv.addEventListener('pointermove',ev=>{const[px,py]=P(ev);V.mx=px;V.my=py;const d=V.drag;if(!d){cv.style.cursor=V.g&&(slotAt(px,py)>=0||enemyAt(px,py))?'pointer':'default';return;}d.x=px;d.y=py;if(Math.hypot(px-d.x0,py-d.y0)>14)d.mv=1;aim();});
function aim(){const d=V.drag,ly=d.y-(d.touch?46:0);const e=d.mv?enemyAt(d.x,ly,1.15)||enemyAt(d.x,d.y,1):null;V.over=e?{id:e.id,pos:posAt(e,d.x,d.c)}:null;}
function up(){const d=V.drag;V.drag=null;if(!d||!V.g)return;if(V.over){const e=V.g.E.find(q=>q.id==V.over.id);if(e)throwT(d.i,d.c,e,V.over.pos,d.x,d.y,1);}else if(!d.mv&&!d.was)V.sel=d.i;V.over=null;}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{V.drag=null;V.over=null;});
function throwT(i,c,e,pos,x0,y0,now){if(V.g.tray[i]!=c)return;if(now){V.g.drop(i,e.id,pos);return;}V.pops.push({k:'l',c,x:x0,y:y0,e,t:0,l:.22,cb:()=>V.g.drop(i,e.id,pos),i});}
addEventListener('keydown',ev=>{if(!V.g||V.paused||V.g.done)return;const k=ev.key.toLowerCase();if(k.length==1&&k>='a'&&k<='z'){const i=V.g.tray.indexOf(k);if(i>=0){V.sel=i;S.fx('pick');S.say('l/'+k);}}else if(k==' '){ev.preventDefault();V.g.shuffle();}else if(k=='enter')V.g.parade();else if(k=='escape')V.sel>=0?V.sel=-1:V.onpause&&V.onpause();});
// ───── 그리기
function enemy(e,dt){
  const g=V.g,y0=LANES[e.lane]-(e.boss?30:12);e.dx=e.dx==null?e.x:e.dx+(e.x-e.dx)*Math.min(1,dt*14);if(Math.abs(e.dx-e.x)<1)e.dx=e.x;e.dy=y0;
  e.wob=Math.max(0,(e.wob||0)-dt);e.hop=Math.max(0,(e.hop||0)-dt);e.oops=Math.max(0,(e.oops||0)-dt);
  const T=V.time*(e.kind=='f'?9:6)+e.id,fz=g.freeze>0&&!e.boss,st=e.hold>0||fz||e.bite;const by=st?0:Math.abs(Math.sin(T/2))*-6,wx=e.wob?Math.sin(V.time*60)*7:0,hop=e.hop?-Math.sin(e.hop/.3*3.14)*22:0;
  const X=e.dx+wx,Y=e.dy+by+hop,ov=V.over&&V.over.id==e.id;
  x.fillStyle='rgba(40,25,70,.2)';x.beginPath();x.ellipse(e.dx,LANES[e.lane]+(e.boss?96:52),e.boss?120:56,e.boss?20:11,0,0,7);x.fill();
  if(e.kind=='g'){const f=Math.sin(V.time*3+e.id)*7;if(ov)halo(X,Y+f,70);draw(img('u/ghost.webp'),X,Y+f,108,108,Math.sin(V.time*2)*.08,false,.94);
    const q=1+.12*Math.sin(V.time*7);draw(img('u/ear.webp'),X+44,Y-44+f,48*q);if(ov)tile(X,Y+46,46,V.drag.c,{glow:1});else{rr(X-24,Y+28,48,44,12);x.fillStyle='#fff';x.fill();text('?',X,Y+51,32,'#7a5bd0');}return;}
  const mood=e.kind=='k'?(e.wob?'oops':'ha'):e.oops||e.wob?'oops':fz&&!e.boss?'zz':e.boss&&e.bite?'bite':Math.floor(T/3.14)%2?'ang1':'ang2';const kind=e.kind=='a'&&!e.armor?'n':e.kind;
  if(e.boss){
    if(e.shield){x.save();x.globalAlpha=.35+.1*Math.sin(V.time*4);x.fillStyle='#b9a4ff';x.beginPath();x.arc(X,Y-8,152,0,7);x.fill();x.lineWidth=6;x.strokeStyle='#fff';x.stroke();x.restore();}
    if(ov&&!e.shield)halo(X,Y,150);draw(img(`c/${BK()}_${mood}.webp`),X,Y-20,270,270*(1+.02*Math.sin(V.time*3)));
    for(let i=0;i<e.max;i++){const a=X+(i-(e.max-1)/2)*24;x.beginPath();x.arc(a,Y-166,9,0,7);x.fillStyle=i<e.hp?'#ff5d7d':'rgba(255,255,255,.45)';x.fill();x.lineWidth=3;x.strokeStyle='#fff';x.stroke();}
    word(e,ov);if(ov&&e.shield)tile(X,Y+40,64,V.drag.c,{glow:1});return;}
  if(ov)halo(X,Y-4,84);
  draw(img(`c/${kind}_${mood}.webp`),X,Y+8,134,134*(1+.03*Math.sin(T)));
  const wy=Y-64+(e.armor?-6:0);draw(W(e.word),X,wy+Math.sin(T/2+1)*2,72,72,Math.sin(T/2)*.06);
  if(fz)draw(img('u/ice.webp'),X+44,Y-20,30);
  if(e.kind=='k'){const bx=X-96,by=Y-66;rr(bx-46,by-38,96,76,24);x.fillStyle='#fff';x.fill();x.beginPath();x.moveTo(bx+36,by+10);x.lineTo(X-38,Y-34);x.lineTo(bx+20,by+34);x.fill();if(g.t-e.born>9||e.heard>1)draw(W(e.goal),bx+2,by,62);else draw(img('u/ear.webp'),bx+2,by,52*(1+.1*Math.sin(V.time*6)));}
  if(e.armor){tile(X,Y-26,42,e.armor,{up:1,ring:'#ffd23f'});if(ov)tile(X+4,Y+14,56,V.drag.c,{glow:1});}
}
function halo(a,b,r){const q=x.createRadialGradient(a,b,r*.3,a,b,r*1.25);q.addColorStop(0,'rgba(255,240,140,.95)');q.addColorStop(1,'rgba(255,240,140,0)');x.fillStyle=q;x.beginPath();x.arc(a,b,r*1.25,0,7);x.fill();}
function word(e,ov){const sz=e.boss?64:42,lock=e.armor||(e.boss&&e.shield);
  for(let i=0;i<3;i++){const[a,b]=tilePos(e,i),here=ov&&V.over.pos==i&&!lock;let c=e.word[i],o={up:e.up,dead:!e.open[i]||lock};
    if(here){tile(a,b-6-4*Math.sin(V.time*10),sz*1.16,V.drag.c,{glow:1,up:e.up});continue;}
    if((e.fog==i||(V.g.hide>0&&!e.open[i])||(V.g.hide>0&&e.open.every(Boolean)&&i==1))&&!here){rr(a-sz/2,b-sz/2,sz,sz,sz*.24);x.fillStyle='#fff';x.fill();draw(img('u/ear.webp'),a,b,sz*.72);continue;}
    if(e.open[i]&&!lock){const q=e.boss&&i!=e.pos;tile(a,b-(q?0:Math.abs(Math.sin(V.time*3+e.id))*3),sz,c,{up:e.up,ring:q?null:'#ffd23f'});}else tile(a,b,sz,c,o);}
}
function ally(a){
  const y=LANES[a.lane];
  if(a.t=='go'){if(a.wait>0&&!a.par){const k=Math.max(0,Math.min(1,(.42-a.wait)/.42));if(k<=0)return;const q=k*k*(3-2*k);draw(W(a.w),a.x0+(a.x-a.x0)*q,y-14-120*Math.sin(q*3.14),150,150,0,false);return;}
    const X=a.x,fl=a.w!='jet',veh=!a.par||WORDS[a.w].p=='go';if(a.wait<=0){x.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<5;i++){const l=70+((V.time*900+i*70)%130);rr(X-90-l,y-46+i*22,l,6,3);x.fill();}if(Math.random()<.5)V.parts.push({x:X-70,y:y+46,vx:-120,vy:-40,t:0,l:.5,r:12,c:'rgba(255,255,255,.8)'});}
    draw(W(a.w),X,y-14+(veh?Math.sin(V.time*40)*2:-Math.abs(Math.sin(V.time*11+a.id))*34),a.par?128:150,a.par?128:150,a.w=='jet'?.7:veh?0:Math.sin(V.time*11+a.id)*.16,fl);}
  if(a.t=='wall'){if((a.age=(a.age||0)+.016)<.5)return;const k=a.born=Math.min(1,(a.born||0)+.06);draw(W(a.w),a.x,y-10,112*back(k),112*back(k));rr(a.x-40,y+50,80,10,5);x.fillStyle='rgba(40,25,70,.35)';x.fill();rr(a.x-40,y+50,80*Math.max(0,a.hp/a.max),10,5);x.fillStyle='#7be06a';x.fill();}
  if(a.t=='shot'){const pet=a.pet;if(a.wait>0){if(a.wait<.2)draw(W(a.w),a.x,a.y,96);return;}draw(W(a.w),a.x,a.y,pet?116:84,pet?116:84,pet?Math.sin(V.time*22)*.12:V.time*14,pet);}
}
function hud(dt){
  const g=V.g;
  for(let i=0;i<g.maxHp;i++)draw(img('u/heart.webp'),46+i*46,38,42*(i==g.hp-1&&g.hp<3?1+.12*Math.sin(V.time*8):1),undefined,0,false,i<g.hp?1:.22);
  if(!g.st.boss&&!g.endless){rr(440,24,400,24,12);x.fillStyle='rgba(40,25,70,.45)';x.fill();const pr=Math.max(.03,(g.total-g.left-g.E.filter(e=>!e.boss).length*.5)/g.total);rr(444,28,392*Math.min(1,pr),16,8);x.fillStyle='#ffd23f';x.fill();draw(img('c/n_ang1.webp'),444+392*Math.min(1,pr),34,52);draw(img('u/trophy.webp'),850,35,44);}
  else if(g.endless)text(`${g.pop}마리 막음`,640,38,30,'#fff',{st:'rgba(44,37,71,.75)'});
  V.stars+=(g.stars-V.stars)*Math.min(1,dt*6);draw(img('u/star.webp'),1106,37,42);text(String(Math.round(V.stars)),1132,39,32,'#fff',{al:'left',st:'rgba(44,37,71,.75)'});
  x.beginPath();x.arc(1238,38,26,0,7);x.fillStyle='rgba(255,255,255,.92)';x.fill();x.fillStyle='#5a4f86';rr(1228,27,7,22,3);x.fill();rr(1241,27,7,22,3);x.fill();
  if(g.combo>1){const q=1+.25*Math.max(0,1-(V.time-(V.cT||0))*4);if(V.cL!=g.combo){V.cL=g.combo;V.cT=V.time;}text(`${g.combo}번 이어서!`,g.st.boss?420:980,38,26*q,'#ffe27a',{st:'rgba(44,37,71,.75)'});}else V.cL=g.combo;
}
function tray(dt){
  const g=V.g,n=g.slots,w=n*106+34;rr(640-w/2,SY-60,w,126,34);x.fillStyle='#8a5a36';x.fill();rr(640-w/2,SY-64,w,122,34);x.fillStyle='#d99a5b';x.fill();rr(640-w/2+10,SY-54,w-20,102,26);x.fillStyle='#b97a42';x.fill();
  const S0=V._pop||(V._pop=[]);
  for(let i=0;i<n;i++){const X=slotX(i),c=g.tray[i];rr(X-44,SY-46,88,88,22);x.fillStyle='rgba(70,35,10,.28)';x.fill();if(!c){S0[i]=0;continue;}S0[i]=Math.min(1,(S0[i]||0)+dt*5);if(V.drag&&V.drag.i==i&&V.drag.mv)continue;if(V.pops.some(p=>p.k=='l'&&p.i==i))continue;
    const sel=V.sel==i,k=back(S0[i]),ic=g.ice&&g.ice.includes(i),jx=g.jam>0?Math.sin(V.time*50+i)*(V.jamW>0?6:1.5):0;tile(X+jx,SY-2-(sel?16+3*Math.sin(V.time*8):0),84*k,c,{ring:sel?'#ffd23f':null,dead:g.jam>0});
    if(ic){rr(X-46,SY-50,92,96,20);x.fillStyle='rgba(150,220,255,.72)';x.fill();x.lineWidth=4;x.strokeStyle='#fff';x.stroke();draw(img('u/ice.webp'),X+26,SY-28,34);}}
  V.jamW=Math.max(0,(V.jamW||0)-dt);if(g.jam>0){V.jamM=Math.max(V.jamM||0,g.jam);rr(640-150,SY-96,300,40,20);x.fillStyle='rgba(44,37,71,.9)';x.fill();rr(640-144,SY-90,288*(g.jam/V.jamM),28,14);x.fillStyle='#ef8a4e';x.fill();text('글자가 엉켰어요',640,SY-75,22,'#fff');}else V.jamM=0;
  // 필살기 단추
  {const f=g.gauge/g.GMAX,on=f>=1,R=on?54+3*Math.sin(V.time*7):50;if(on){const q=x.createRadialGradient(92,SY,30,92,SY,96);q.addColorStop(0,'rgba(255,220,80,.95)');q.addColorStop(1,'rgba(255,220,80,0)');x.fillStyle=q;x.beginPath();x.arc(92,SY,96,0,7);x.fill();}x.beginPath();x.arc(92,SY+5,R,0,7);x.fillStyle='#7a4b00';x.fill();x.beginPath();x.arc(92,SY,R,0,7);x.fillStyle=on?'#ffb52e':'#5b4a86';x.fill();if(!on){x.beginPath();x.arc(92,SY,R-6,-1.57,-1.57+6.283*Math.max(.001,f));x.lineWidth=11;x.strokeStyle='#ffd23f';x.stroke();}draw(W('bus'),92,SY-8,on?62:52,undefined,on?Math.sin(V.time*9)*.12:0,false,on?1:.75);text('대행진',92,SY+29,19,'#fff');}
  const r=g.shake;x.beginPath();x.arc(1185,SY+4,46,0,7);x.fillStyle='#4a3a86';x.fill();x.beginPath();x.arc(1185,SY,46,0,7);x.fillStyle=r>0?'#a99fd0':'#8d74ea';x.fill();draw(img('u/shuffle.webp'),1185,SY-6,46,46,r>8.4?(9-r)*10:0,false,r>0?.5:1);text('새 글자',1185,SY+29,18,'#fff');
  if(r>0){x.beginPath();x.moveTo(1185,SY);x.arc(1185,SY,46,-1.57,-1.57+6.283*(r/9));x.fillStyle='rgba(40,25,70,.35)';x.fill();}
}
function boss(){const e=V.g.E.find(e=>e.boss);if(!e||e.shield||!e.goal||V.g.done)return;const X=Math.min(e.dx-10,1060),Y=62,hint=e.wrong>=2||V.g.t-e.ask>13;
  rr(X-250,Y-52,220,112,30);x.fillStyle='#fff';x.fill();x.beginPath();x.moveTo(X-70,Y+50);x.lineTo(X-14,Y+92);x.lineTo(X-34,Y+20);x.fill();const q=1+.1*Math.sin(V.time*6);draw(img('u/ear.webp'),X-198,Y+4,70*q);
  if(hint)draw(W(e.goal),X-90,Y+4,88);else{text('들은 낱말로',X-100,Y-12,25,'#4b3c8c');text('바꿔라!',X-100,Y+20,25,'#4b3c8c');}
  if(V.g.t-(e.say||e.ask)>5&&!V.drag){e.say=V.g.t;S.say('w/'+e.goal,{pri:0,vol:1.1});}}
function toast(dt){const t=V.toast;if(!t)return;t.t+=dt;if(t.t>1.9){V.toast=null;return;}const k=t.t<.25?back(t.t/.25):t.t>1.65?1-(t.t-1.65)/.25:1;x.save();x.translate(640,54);x.scale(k*.8,k*.8);
  const pic=!!t.k,w=t.p?500:380;rr(-w/2,-54,w,114,30);x.fillStyle='rgba(60,40,110,.35)';x.fill();rr(-w/2,-60,w,114,30);x.fillStyle='#fff';x.fill();
  if(t.p){rr(-w/2,-60,12,114,[30,0,0,30]);x.fillStyle=t.p.c;x.fill();}
  let X=-w/2+70;if(pic)draw(W(t.w),X,-3,96,96,Math.sin(V.time*8)*.05);else X-=54;
  for(let i=0;i<3;i++)tile(X+84+i*52,-22,46,t.w[i],{glow:i==t.pos&&t.t<1.3});
  text(V.mean(t.w),X+136,28,24,'#4b3c8c');
  if(t.p){x.font='34px Jua';text(t.p.n,w/2-86,-16,34,t.p.c);if(t.nu){rr(w/2-140,12,108,30,15);x.fillStyle='#ffd23f';x.fill();text('새 낱말',w/2-86,28,20,'#7a4b00');}}x.restore();}
function tutor(){const t=V.tut;if(!t)return;const e=V.g.E.find(e=>e.id==t.e);const i=V.g.tray.indexOf(t.c);if(!e||i<0||V.g.t<1.2)return;
  const p=V.g.open.findIndex(Boolean),[ex,ey]=tilePos(e,p),sx=slotX(i);const k=V.time*.55%1.25,q=ease(Math.min(1,k));if(V.drag)return;
  tile(sx+(ex-sx)*q,SY+(ey-SY)*q,70,t.c,{glow:1});draw(img('u/point.webp'),sx+(ex-sx)*q+18,SY+(ey-SY)*q+52,72);
  const w=t.to||(t.to=e.word.slice(0,p)+t.c+e.word.slice(p+1));rr(420,196,440,84,26);x.fillStyle='rgba(44,37,71,.88)';x.fill();text(`${t.c}${'lmnr'.includes(t.c)?'을':'를'} 끌어다 ${e.word}에 놓아요`,640,224,28,'#fff');text(`${e.word} → ${w}`,640,258,26,'#ffe27a',{f:'Andika',b:'bold'});
  e.hold=Math.max(e.hold,e.x<820?.2:0);V.g.next=Math.max(V.g.next,2.5);}
function frame(dt){
  const g=V.g,w=innerWidth,h=innerHeight;V.time+=dt;x.setTransform(DPR,0,0,DPR,0,0);
  const b=img(`b/${V.world.id}.jpg`),s=V.sc;
  if(b.complete&&b.naturalWidth){const cov=Math.max(w/1600,h/900);if(V.ox>161*s||V.oy>91*s)x.drawImage(b,(w-1600*cov)/2,(h-900*cov)/2,1600*cov,900*cov);}else{x.fillStyle='#8fd05c';x.fillRect(0,0,w,h);}
  V.shakeT=Math.max(0,V.shakeT-dt);const q=V.shakeT*16;x.translate(V.ox+(Math.random()-.5)*q*s,V.oy+(Math.random()-.5)*q*s);x.scale(s,s);
  if(b.complete&&b.naturalWidth)x.drawImage(b,-160,-90,1600,900);
  if(V.drag&&V.drag.mv||V.sel>=0){x.fillStyle='rgba(60,60,160,.16)';x.fillRect(-900,-900,3100,2600);}
  if(g.freeze>0){x.fillStyle='rgba(150,220,255,.22)';x.fillRect(-900,-900,3100,2600);}
  // 놓을 줄 표시
  if(V.over){const e=g.E.find(e=>e.id==V.over.id);if(e){x.fillStyle='rgba(255,255,255,.22)';x.fillRect(GATE-20,LANES[e.lane]-74,1400,148);}}
  for(const e of g.E)if(e.boss&&!e.dead)enemy(e,dt);
  for(let L=0;L<3;L++){for(const a of g.A)if(a.lane==L&&a.t=='wall')ally(a);for(const e of g.E.filter(e=>e.lane==L&&!e.dead&&!e.boss).sort((a,b)=>b.x-a.x))enemy(e,dt);}
  for(const e of g.E)if(!e.dead&&!e.boss&&e.kind!='g')word(e,V.over&&V.over.id==e.id);   // 글자판은 다른 물건에 가려지지 않게 나중에
  for(const a of g.A)if(a.t!='wall')ally(a);
  V.ob=V.ob.filter(o=>{o.t+=dt;const L=o.pw=='go'||o.pw=='shot'||o.pw=='pet'||o.pw=='wall'?.46:1.15,k=o.t/L;if(k>=1)return false;show(o,k);return true;});
  events(dt);dust(dt);
  // 조각과 떠오르는 것
  V.parts=V.parts.filter(p=>{p.t+=dt;if(p.t>p.l)return false;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt;x.globalAlpha=1-p.t/p.l;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r*(1-.5*p.t/p.l),0,7);x.fill();return true;});x.globalAlpha=1;
  hud(dt);boss();tray(dt);
  V.pops=V.pops.filter(p=>{p.t+=dt;if(p.t<0)return true;const k=p.t/p.l;if(k>=1){p.cb&&p.cb();return false;}
    if(p.k=='t'){x.globalAlpha=Math.min(1,2.4*(1-k));text(p.s,Math.min(1130,Math.max(150,p.x)),p.y-50*ease(k),p.sz,p.c,{st:'rgba(44,37,71,.85)'});x.globalAlpha=1;}
    if(p.k=='f'){const e=ease(k);draw(p.im,p.x+(p.x1-p.x)*e,p.y+(p.y1-p.y)*e-60*Math.sin(k*3.14),p.sz);}
    if(p.k=='c'){draw(p.im,p.x+60+150*ease(k),p.y-60-170*ease(k),120*(1-.35*k),undefined,k*.6,false,Math.min(1,2.2*(1-k)));}
    if(p.k=='l'){const[a,b]=[p.e.dx,p.e.dy+40];tile(p.x+(a-p.x)*k,p.y+(b-p.y)*k-60*Math.sin(k*3.14),72,p.c,{glow:1});}return true;});
  toast(dt);tutor();
  if(V.rush<=0)V.rushC=null;if(V.rush>0){V.rush-=dt;const a=Math.min(1,V.rush*2);x.globalAlpha=a;rr(340,270,600,96,30);x.fillStyle=V.rushC||'rgba(214,58,92,.94)';x.fill();text(V.rushT,640,320,46,'#fff');x.globalAlpha=1;}
  if(V.drag&&V.drag.mv&&!V.over){const d=V.drag;tile(d.x,d.y-(d.touch?46:0),V.over?64:86,d.c,{glow:!!V.over});}
  if(V.hurt>0){V.hurt-=dt;x.fillStyle=`rgba(255,60,80,${Math.max(0,V.hurt)*.45})`;x.fillRect(-900,-900,3100,2600);}
  if(V.flash>0){V.flash-=dt*2;x.fillStyle=`rgba(255,255,255,${Math.max(0,V.flash)*.7})`;x.fillRect(-900,-900,3100,2600);}
}
// 변신한 물건이 크게 나타나 힘을 쓰는 모습
function show(o,k){
  const big=o.pw=='go'||o.pw=='shot'||o.pw=='pet'||o.pw=='wall',a=big?1:Math.min(1,(1-k)*3.5),sz=172*back(Math.min(1,o.t/.24)),Y=o.y-(big?0:30*ease(k));
  x.save();x.globalAlpha=a*.9;x.translate(o.x,Y);x.rotate(V.time*1.4);for(let i=0;i<10;i++){x.rotate(.6283);x.beginPath();x.moveTo(0,0);x.lineTo(sz*.86,-13);x.lineTo(sz*.86,13);x.fillStyle=i%2?'rgba(255,245,170,.75)':'rgba(255,255,255,.7)';x.fill();}x.restore();
  x.globalAlpha=a;x.beginPath();x.arc(o.x,Y,sz*.56,0,7);x.fillStyle='rgba(255,255,255,.88)';x.fill();x.lineWidth=7;x.strokeStyle=o.c;x.stroke();
  if(o.pw=='stop'||o.pw=='blow'||o.pw=='heal'){const r=ease(k)*900;x.globalAlpha=(1-k)*.6;x.beginPath();x.arc(o.x,Y,r,0,7);x.lineWidth=26*(1-k)+4;x.strokeStyle=o.c;x.stroke();x.globalAlpha=a;}
  if(o.pw=='blow'){x.strokeStyle='#fff';x.lineCap='round';for(let i=0;i<14;i++){const yy=110+i*32,u=((V.time*1500+i*331)%1700)-200;x.globalAlpha=.75*a;x.lineWidth=5+i%3*2;x.beginPath();x.moveTo(u,yy);x.bezierCurveTo(u+60,yy-16,u+120,yy+16,u+190,yy);x.stroke();}x.globalAlpha=a;}
  draw(W(o.w),o.x,Y,sz*.82,undefined,Math.sin(o.t*16)*.1*(1-k));if(o.pw=='tiny')text(o.w,o.x,Y,sz*.36,'#4b3c8c',{f:'Andika',b:'bold'});
  if(!big)text(o.n,o.x,Y+sz*.62,34,'#fff',{st:o.c,lw:10});
  if(o.pw=='star'&&!o.d){o.d=1;for(let i=0;i<6;i++)fly(img('u/star.webp'),o.x+Math.cos(i)*50,Y+Math.sin(i*2)*40,1106,37,48,.8,.3+i*.08);}
  if(o.pw=='heal'&&!o.d){o.d=1;fly(img('u/heart.webp'),o.x,Y,46+(V.g.hp-1)*46,38,74,.8,.45);}x.globalAlpha=1;}
function events(dt){const g=V.g;
  if(g.warn){const w=g.warn,y=l=>LANES[l]-74,q=.25+.18*Math.sin(V.time*12);x.fillStyle=`rgba(70,150,240,${q})`;if(w.k=='wave'||w.k=='gust')x.fillRect(GATE,y(w.lane),1300,148);if(w.k=='gust'){x.fillRect(GATE,y(w.b),1300,148);}}
  if(V.evT>0){V.evT-=dt;const k=1-V.evT/1.4,w=V.evK;
    if(w.k=='wave'){const X=1420-1300*ease(k),y=LANES[w.lane];x.globalAlpha=Math.min(1,(1-k)*2.5);for(let i=0;i<3;i++){const a=X+i*30,h=128-i*26;x.fillStyle=['#2f9fe0','#5cc3f0','#a9e4fb'][i];x.beginPath();x.moveTo(a-10,y+72);x.bezierCurveTo(a-46,y+72-h*.4,a-52,y+72-h*1.05,a+44,y+72-h);x.bezierCurveTo(a+150,y+72-h*1.05,a+200,y+30+i*10+Math.sin(V.time*8+i)*6,a+470,y+72);x.fill();}x.fillStyle='#fff';for(let i=0;i<9;i++){const q=i/8;x.beginPath();x.arc(X-34+q*120,y-34-Math.sin(q*2.6)*26+Math.sin(V.time*11+i*2)*5,17-Math.abs(q-.35)*12,0,7);x.fill();}x.globalAlpha=1;}
    if(w.k=='gust'){x.strokeStyle='rgba(255,255,255,.85)';x.lineCap='round';for(let i=0;i<12;i++){const u=1350-((k*1900+i*170)%1700),yy=100+i*37;x.lineWidth=6;x.beginPath();x.arc(u,yy,28,.4,5.2);x.moveTo(u+28,yy+8);x.lineTo(u+170,yy+8);x.stroke();}}
    if(w.k=='bolt'){x.globalAlpha=1-k;for(const i of g.ice||[]){const X=slotX(i);x.beginPath();x.moveTo(X+20,-60);for(let j=1;j<7;j++)x.lineTo(X+(j%2?-26:24),-60+j*98);x.lineTo(X,SY-40);x.lineWidth=14;x.strokeStyle='#fff3a0';x.stroke();x.lineWidth=5;x.strokeStyle='#fff';x.stroke();}x.globalAlpha=1;}}
  if(g.hide>0){x.fillStyle=`rgba(235,245,255,${Math.min(.3,g.hide*.2)})`;x.fillRect(-900,-900,3100,2600);}}
// 마을마다 떠다니는 것: 꽃잎, 물방울, 낙엽, 눈, 반딧불
function dust(dt){const id=V.world.id,D=V.dust,n=V.q?(V.g.hide>0?70:22):8;while(D.length<n)D.push({x:Math.random()*1500-110,y:D.length<20&&V.time<1?Math.random()*760-20:-40,s:.6+Math.random()*.8,p:Math.random()*6.3});if(D.length>n)D.pop();
  for(const d of D){const w=V.time+d.p;let c;if(id=='castle'){d.y-=14*d.s*dt;d.x+=Math.sin(w)*12*dt;c=`rgba(255,235,150,${.35+.35*Math.sin(w*2.4)})`;if(d.y<-30)d.y=740;}else{const v=id=='snow'?(V.g.hide>0?300:62):id=='forest'?52:id=='beach'?18:36;d.y+=v*d.s*dt;d.x-=(id=='snow'&&V.g.hide>0?420:26+22*Math.sin(w))*dt;}
    if(d.y>770||d.x<-150){d.y=-40+(V.g.hide>0?Math.random()*700:0);d.x=Math.random()*1700-100;}
    x.save();x.translate(d.x,d.y);x.rotate(Math.sin(w*1.3)*1.2);
    if(id=='castle'){x.fillStyle=c;x.beginPath();x.arc(0,0,5*d.s,0,7);x.fill();}
    else if(id=='snow'){x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.arc(0,0,5.5*d.s,0,7);x.fill();x.strokeStyle='rgba(120,170,220,.35)';x.lineWidth=1.5;x.stroke();}
    else if(id=='beach'){x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2.5;x.beginPath();x.arc(0,0,8*d.s,0,7);x.stroke();}
    else{x.fillStyle=id=='forest'?['#e2572b','#f7b733','#c9402c'][Math.floor(d.p*3)%3]:['#ffc1d6','#fff','#ffd9e8'][Math.floor(d.p*3)%3];x.beginPath();x.ellipse(0,0,(id=='forest'?11:7)*d.s,(id=='forest'?6:4.5)*d.s,0,0,7);x.fill();}x.restore();}}
let last=0,slowN=0;
export function tick(now){
  requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!V.g||V.paused)return;
  if(dt>.034)slowN++;else slowN=Math.max(0,slowN-.5);if(slowN>90&&DPR>1){V.q=0;DPR=1;const w=innerWidth,h=innerHeight;cv.width=w;cv.height=h;slowN=0;}
  advance(dt);
}
export function advance(dt){const g=V.g;const hold=!!(V.drag&&V.drag.mv)||V.sel>=0;if(V.sel>=0&&!g.tray[V.sel])V.sel=-1;if(V.drag&&g.tray[V.drag.i]!=V.drag.c)V.drag=null;if(V.drag)aim();V.auto&&V.auto(dt);V.stop=Math.max(0,(V.stop||0)-dt);g.step(V.stop>0?dt*.15:dt,hold);for(const v of g.take())handle(v);frame(dt);
  if(V.endT>0){V.endT-=dt;if(V.endT<=0){const f=V.onend;f&&f(g);}}}
