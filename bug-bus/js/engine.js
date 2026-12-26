// 화면 없이 도는 규칙. 화면(view.js)과 시험(test/bot.mjs)이 같은 것을 쓴다
import {WORDS,EXTRA,BLOCK,KNOWN} from './words.js';
export const LANES=[171,321,471],GATE=168,RIGHT=1350;
const FIRST='bcdfghjklmnprstvwyz',LAST='bdgmnptxs',VOW='aeiou';
export const isWord=w=>!!(WORDS[w]||(EXTRA[w]&&!BLOCK.has(w)));
const put=(w,i,c)=>w.slice(0,i)+c+w.slice(i+1);
const memo={};
// 녹음이 또렷하지 않은 낱말. 던져서 만들 수는 있지만 '듣고 맞히는' 문제로는 내지 않는다.
const UNSURE=new Set(['hop','sip','yap','hub','fax']);
export function sols(w,open){       // 이 낱말에서 글자 하나로 만들 수 있는 낱말들
  const k=w+open.join('');if(memo[k])return memo[k];const o=[];
  for(let i=0;i<3;i++)if(open[i])for(const c of i==1?VOW:i?LAST:FIRST)if(c!=w[i]){const n=put(w,i,c);if(isWord(n))o.push({i,c,n,pic:!!WORDS[n]});}
  return memo[k]=o;
}
const poolMemo={};
export function pool(open){         // 말썽꾼이 태우고 나올 낱말: 그림이 있고 그림 있는 답이 둘 넘게 있는 것
  const k=open.join('');return poolMemo[k]||(poolMemo[k]=Object.keys(WORDS).filter(w=>!UNSURE.has(w)&&sols(w,open).filter(s=>s.pic).length>=(open[0]?3:2)));
}
export function rng(seed){let a=seed>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// 한국말에서 잘 갈리지 않는 소리 짝
const TWIN=['lr','bv','fp','sz','mn','jz','dt','gk'];
export class Game{
  constructor({open,st,ups={},pace=1,seed=1,endless=false,safe=false,help=0,mute=false,first=false}){this.mute=mute;this.first=first;
    this.open=open;this.st=st;this.u={tray:0,fast:0,heart:0,slow:0,power:0,magnet:0,...ups};this.pace=pace;this.R=rng(seed);this.endless=endless;this.safe=safe;
    this.t=0;this.maxHp=5+this.u.heart+help;this.hp=this.maxHp;this.E=[];this.A=[];this.ev=[];this.id=1;this.score=0;this.stars=0;this.combo=0;this.best=0;this.pop=0;this.lost=0;
    this.slots=6+this.u.tray;this.tray=Array(this.slots).fill(null);this.fill=0;this.next=2.2;this.left=st.boss?Infinity:st.n;this.total=st.n;this.freeze=0;this.shake=0;this.done=null;this.found={};this.miss=[];this.recent=[];this.lastLane=-1;this.jam=0;this.bad3=0;this.hits=0;this.thr=0;this.gauge=0;this.GMAX=9;this.evt=st.ev?16:1e9;this.warn=null;this.hide=0;this.focus=this.FMAX=[3.2,4,5][this.u.slow]||3.2;this.miss1=0;this.guest=st.boss||first?1e9:12+this.R()*10;this.lvl=0;
    for(let i=0;i<this.slots;i++)this.tray[i]=this.letter();
    if(st.boss)this.addBoss();
  }
  pick(a){return a[Math.floor(this.R()*a.length)];}
  emit(k,o={}){this.ev.push({k,...o});}
  // ───── 글자 주머니
  good(e,c){ // 이 글자가 이 말썽꾼에게 쓸모가 있나
    if(e.boss)return !e.shield&&e.goal[e.pos]==c;if(e.kind=='g')return same(e.snd,c);if(e.armor)return e.armor==c;if(e.kind=='k')return e.goal[e.pos]==c;
    return sols(e.word,e.open).some(s=>s.c==c);
  }
  bad(e,c){ // 던졌을 때 막힌 묶음이 되는 글자는 되도록 주지 않는다
    if(e.boss||e.kind=='g'||e.armor)return false;const t=e.open.some((o,i)=>o&&(i==1)==VOW.includes(c)&&KNOWN.has(put(e.word,i,c)));if(t)return true;return e.open.some((o,i)=>o&&(i==1)==VOW.includes(c)&&BLOCK.has(put(e.word,i,c)));}
  letter(){
    const have=this.tray.filter(Boolean),L=this.E.filter(e=>!e.dead&&e.x<1300).sort((a,b)=>(b.boss?1:0)-(a.boss?1:0)||a.x-b.x);
    const need=L.find(e=>!(e.boss&&e.shield)&&!have.some(c=>this.good(e,c)));let c=null;
    const from=e=>{if(e.boss)return e.goal[e.pos];if(e.kind=='g')return e.snd=='k'&&this.R()<.5?'c':e.snd;if(e.armor)return e.armor;if(e.kind=='k')return e.goal[e.pos];
      const s=sols(e.word,e.open),p=s.filter(x=>x.pic);return this.pick(p.length&&this.R()<.85?p:s).c;};
    if(need)c=from(need);
    else if(L.length&&this.R()<.25){const e=this.pick(L);if(!(e.boss&&e.shield))c=from(e);}
    if(!c||have.filter(x=>x==c).length>=(need?9:2)){
      const v=this.open[1]?(this.open[0]||this.open[2]?.35:1):0;
      for(let k=0;k<14;k++){c=this.R()<v?this.pick([...VOW]):this.pick([...(this.open[0]||this.st.g||this.st.a?'bcdfghjlmnprstw':LAST)]);
        if(have.filter(x=>x==c).length<(v==1?2:1)&&!L.some(e=>this.bad(e,c))&&!this.near2(c)&&(k>9||!L.slice(0,3).some(e=>this.good(e,c))))break;}
    }
    return c;
  }
  near2(c){const g=this.E.find(e=>!e.dead&&e.kind=='g');return g&&!same(g.snd,c)&&TWIN.some(t=>t.includes(g.snd)&&t.includes(c));}
  shuffle(){if(this.shake>0||this.done)return false;this.shake=9;for(let i=0;i<this.slots;i++)this.tray[i]=null;for(let i=0;i<this.slots;i++)this.tray[i]=this.letter();this.emit('shuffle');return true;}
  // ───── 나오기
  spawn(boss=false){
    const s=this.st,r=this.R(),B=this.E.find(e=>e.boss);let lane,k=0;do lane=Math.floor(this.R()*3);while(k++<9&&(lane==this.lastLane&&this.R()<.7||this.E.some(e=>!e.boss&&e.lane==lane&&e.x>(B?B.x-300:RIGHT-150))));this.lastLane=lane;
    const e={id:this.id++,lane,x:B?Math.min(RIGHT,B.x-150):RIGHT,kind:'n',v:s.v*(1+this.lvl*.035),open:this.open.slice(),hold:0,rush:0,born:this.t,armor:null,fog:-1,up:false};
    if(!boss&&this.t>this.guest&&!B){this.guest=this.t+30+this.R()*14;e.kind='k';e.v=s.v*1.05;const ps=pool(this.open).filter(w=>sols(w,this.open).some(x=>x.pic&&!UNSURE.has(x.n)));e.word=this.pick(ps.filter(w=>!this.recent.includes(w)).concat(ps[0]));const q=sols(e.word,this.open).filter(x=>x.pic&&!UNSURE.has(x.n));const z=this.pick(q);e.goal=z.n;e.pos=z.i;}
    else if(r<(this.mute?0:s.g)){e.kind='g';e.snd=this.pick([...(this.open[1]&&!this.open[0]?'aeioubmst':'bcdfghjlmnprstvwz')]);if(e.snd=='c')e.snd='k';e.word='';e.v*=.9;}
    else{
      let P=pool(this.open).filter(w=>!this.recent.includes(w));e.word=this.pick(P);this.recent.push(e.word);if(this.recent.length>Math.min(9,P.length-1))this.recent.shift();
      if(r<s.g+s.f){e.kind='f';e.v*=1.5;}
      else if(r<s.g+s.f+s.a){e.kind='a';e.armor=this.pick([...'abdeghmnrtfqly'.replace('q','')]);}
      if(!this.mute&&this.R()<s.fog){const c=[0,1,2].filter(i=>!e.open[i]);if(c.length)e.fog=this.pick(c);else{const i=this.pick([0,1,2]),o=e.open.map((v,k)=>k!=i);if(sols(e.word,o).filter(x=>x.pic).length>1){e.open=o;e.fog=i;}}}   // 가려진 글자는 바꿀 수 없다. 들어야 안다
      if(this.R()<s.up)e.up=true;
      if(s.first&&e.id==1){e.word=s.first[0];e.kind='n';e.armor=null;e.fog=-1;e.v=s.v;e.lane=1;e.x=1190;if(!this.tray.includes(s.first[1]))this.tray[2]=s.first[1];}
    }
    this.E.push(e);this.emit('spawn',{e});return e;
  }
  addBoss(){
    const s=this.st,e={id:this.id++,boss:true,kind:'b',lane:1,x:1150,hp:s.boss,max:s.boss,v:6,hold:0,rush:0,open:this.open.slice(),born:0,wrong:0,ask:0,shield:2};
    e.word=this.pick(pool(this.open));this.E.push(e);this.emit('boss',{e});
  }
  goal(e){
    const last=this.st.last;if(last&&e.hp==1){e.word=last[0];e.goal=last[1];}
    else{let s=sols(e.word,this.open).filter(x=>x.pic&&pool(this.open).includes(x.n)&&x.n!=e.prev&&!(last&&x.n==last[1]));if(!s.length){e.word=this.pick(pool(this.open));s=sols(e.word,this.open).filter(x=>x.pic&&!UNSURE.has(x.n));}
      e.prev=e.word;e.goal=this.pick(s).n;}
    e.pos=[0,1,2].find(i=>e.word[i]!=e.goal[i]);e.wrong=0;e.ask=this.t;this.emit('goal',{e});
    if(!this.tray.some(c=>c==e.goal[e.pos]))this.tray[Math.floor(this.R()*this.slots)]=e.goal[e.pos];
  }
  // ───── 던지기. 돌려주는 값: hit word ghost armor boss | same shut block(글자를 잃지 않음) | miss
  drop(slot,id,pos){
    const c=this.tray[slot],e=this.E.find(e=>e.id==id&&!e.dead);if(this.ice&&this.ice.includes(slot)){this.emit('frozen');return null;}if(!c||!e||this.done)return null;if(this.jam>0){this.emit('jam',{e});return'jam';}
    const use=()=>{this.tray[slot]=null;},ok=(pts)=>{this.combo++;this.best=Math.max(this.best,this.combo);this.hits++;this.thr++;this.bad3=0;this.charge(1);const p=pts+Math.min(this.combo,10)*2;this.score+=p;return p;};
    const slip=()=>{this.combo=0;this.thr++;this.bad3++;const quick=this.bad3>1&&this.clock-this.lastBad<2.2;this.lastBad=this.clock;this.jam=quick?3:Math.min(2.6,.4+this.bad3*.55);if(quick){this.emit('hasty',{e});}
      this.gauge=Math.max(0,this.gauge-1);if(!e.boss&&(quick||this.bad3>1))e.rush=.9;};
    const miss=(w)=>{use();slip();this.miss.push(w);this.emit('miss',{e,c,w,pos});return'miss';};
    const again=()=>{if(e.free)return false;e.free=1;this.combo=0;this.thr++;this.emit('again',{e,c});return true;};
    if(e.kind=='g'){if(!same(e.snd,c)){if(again())return'again';this.miss.push(e.snd);return miss('');}use();const p=ok(15);this.kill(e,'catch');this.gain(4);this.emit('ghost',{e,c,p});return'ghost';}
    if(e.armor){if(c!=e.armor){this.thr++;e.cl=(e.cl||0)+1;if(e.cl>1)this.jam=.8*e.cl;return this.emit('clank',{e,c}),'shut';}use();const p=ok(8);e.armor=null;e.hold=Math.max(e.hold,1.2);this.emit('armor',{e,c,p});return'armor';}
    if(e.boss&&e.shield)return this.emit('clank',{e,c}),'shut';
    if(pos==null||!e.open[pos]){pos=e.boss?e.pos:e.open.findIndex(Boolean);}
    if((pos==1)!=VOW.includes(c))return this.emit('shut',{e,c,pos}),'shut';
    if(e.word[pos]==c)return this.emit('same',{e,c,pos}),'same';
    const w=put(e.word,pos,c);if(KNOWN.has(w))return this.emit('known',{e,c,w}),'known';if(BLOCK.has(w))return this.emit('block',{e,c,pos}),'block';
    if(e.boss){
      if(e.shield)return this.emit('clank',{e,c}),'shut';
      if(w!=e.goal){e.wrong++;if(e.wrong==1){this.combo=0;this.thr++;this.emit('again',{e,c,w});return'again';}if(!isWord(w))return miss(w);use();slip();this.miss.push(e.goal);this.emit('bossno',{e,w});return'miss';}
      use();const p=ok(30);e.hp--;e.word=w;e.x=Math.min(1150,e.x+170);this.found[w]=1;this.gain(5);this.emit('bosshit',{e,w,p,pos});
      for(const q of this.E)if(!q.boss){q.x=Math.min(RIGHT,q.x+110);q.hold=Math.max(q.hold,1);}
      if(e.hp<=0){e.dead=true;this.E.forEach(q=>{if(!q.boss)this.kill(q,'end');});this.finish(true);}else e.shield=e.hp%2?1:2;
      return'boss';
    }
    if(e.kind=='k'&&w!=e.goal){if(again())return'again';return miss(isWord(w)?'':w);}
    if(!isWord(w))return miss(w);
    if(e.kind=='k'){use();const p=ok(40);this.found[w]=1;this.kill(e,'swap');this.charge(4);this.gain(10);this.emit('order',{e,w,p,pos});return'word';}
    use();const p=ok(WORDS[w]?12:10);const nu=!this.found[w];this.found[w]=1;const from=e.word;this.kill(e,'swap');
    const pw=WORDS[w]?WORDS[w].p:'tiny';this.emit('word',{e,w,from,pw,p,pos,nu});this.power(pw,w,e);return'word';
  }
  kill(e,how){if(e.dead)return;e.dead=true;this.pop++;const b=this.E.find(q=>q.boss&&!q.dead);if(b&&b.shield&&how!='end'){b.shield--;this.emit('shield',{e:b});if(!b.shield)this.goal(b);}this.emit('kill',{e,how});}
  charge(n){const a=this.gauge;this.gauge=Math.min(this.GMAX,a+n);if(a<this.GMAX&&this.gauge>=this.GMAX)this.emit('full');}
  // 필살기: 지금까지 만든 물건들이 세 줄을 모두 행진한다
  parade(){if(this.gauge<this.GMAX||this.done)return false;this.gauge=0;const P=Object.keys(this.found).filter(w=>WORDS[w]);const D=['bus','cat','box'];
    for(let L=0;L<3;L++)for(let k=0;k<3;k++)this.A.push({t:'go',par:1,w:P.length?P[(L*3+k)%P.length]:D[(L+k)%3],lane:L,x:GATE-90-k*130-L*46,wait:.5,id:this.id++});this.emit('parade');return true;}
  gain(n){const g=Math.round(n*(1+.25*this.u.magnet));this.stars+=g;this.emit('stars',{n:g});}
  hurt(e){ // 물건의 힘에 맞음
    if(e.dead)return;if(e.boss){if(!e.shield)e.x=Math.min(1150,e.x+36);this.emit('bump',{e});return;}
    if(e.armor){e.armor=null;e.hold=Math.max(e.hold,1);this.emit('armor',{e,p:0});return;}
    this.score+=5;this.gain(1);this.kill(e,'power');
  }
  near(x,n,lane){return this.E.filter(e=>!e.dead&&!e.mark&&e.kind!='k'&&e.x<1290).sort((a,b)=>(a.boss?1:0)-(b.boss?1:0)||Math.hypot(a.x-x,(a.lane-lane)*150)-Math.hypot(b.x-x,(b.lane-lane)*150)).slice(0,n);}
  power(pw,w,e){
    const P=this.u.power,L=e.lane;
    if(pw=='go')this.A.push({t:'go',w,lane:L,x:GATE-60,x0:e.x,wait:.85,id:this.id++});
    if(pw=='wall')this.A.push({t:'wall',w,lane:L,x:Math.max(GATE+50,e.x-10),hp:9+P*3,max:9+P*3,id:this.id++});
    if(pw=='shot'){this.near(e.x,2+(P>1?1:0),L).forEach((q,i)=>{q.mark=1;this.A.push({t:'shot',w,lane:L,x:e.x,y:LANES[L]-50,to:q.id,wait:.6+i*.28,id:this.id++});});}
    if(pw=='stop'){this.freeze=Math.max(this.freeze,4.5+P*.8);this.emit('freeze',{w});}
    if(pw=='blow'){for(const q of this.E)if(!q.dead){q.x=Math.min(RIGHT,q.x+(q.boss?90:230+P*40));}this.emit('blow',{w});}
    if(pw=='star'){this.gain(6);for(let i=0;i<this.slots;i++)if(!this.tray[i])this.tray[i]=this.letter();this.emit('refill',{});}
    if(pw=='heal'){if(this.hp<this.maxHp)this.hp++;else this.gain(6);this.emit('heal',{});}
    if(pw=='pet'){const q=this.E.filter(q=>!q.dead&&!q.mark&&!q.boss&&q.kind!='k'&&q.x<1290).sort((a,b)=>a.x-b.x)[0]||this.near(e.x,1,L)[0];if(q){q.mark=1;this.A.push({t:'shot',pet:1,w,lane:L,x:e.x,y:LANES[L]-40,to:q.id,wait:.6,id:this.id++});}else this.gain(3);}
    if(pw=='tiny')this.gain(2);
  }
  get acc(){return this.thr?this.hits/this.thr:1;}
  finish(win){if(this.done)return;this.done=win?'win':'lose';this.rate=win?(this.lost==0&&this.acc>=.8?3:this.lost<=2&&this.acc>=.6?2:1):0;this.emit(this.done);}
  // 마을 사건: 파도(한 줄이 밀려옴), 돌풍(두 줄이 바뀜), 눈보라(글자가 가려짐), 번개(글자 둘이 얼어붙음)
  event(mv,s){
    if(this.warn){this.warn.t-=s;if(this.warn.t>0)return;const w=this.warn,L=this.E.filter(e=>!e.dead&&!e.boss);this.warn=null;
      if(w.k=='wave')L.forEach(e=>{if(e.lane==w.lane)e.x=Math.max(GATE+120,e.x-190);});
      if(w.k=='gust'){for(const e of L)if(e.lane==w.lane)e.lane=w.b;else if(e.lane==w.b)e.lane=w.lane;}
      if(w.k=='snow')this.hide=8;
      if(w.k=='bolt'){this.ice=[];while(this.ice.length<2){const i=Math.floor(this.R()*this.slots);if(!this.ice.includes(i))this.ice.push(i);}this.iceT=6;}
      this.emit('event',{w});return;}
    if(this.iceT>0){this.iceT-=s;if(this.iceT<=0)this.ice=null;}
    this.evt-=mv;if(this.evt<=0&&this.E.some(e=>!e.dead&&!e.boss)&&!this.tutor){this.evt=(this.st.boss?17:23)+this.R()*6;const ks=this.st.ev,k=this.pick(ks),lane=(this.E.find(e=>!e.dead&&!e.boss)||{lane:0}).lane;this.warn={k,lane,b:(lane+1+Math.floor(this.R()*2))%3,t:2.2};this.emit('warn',{w:this.warn});}
  }
  step(dt,hold=false){  // hold: 글자를 들고 있으면 시간이 느려진다
    if(this.done)return;if(hold&&this.focus>0)this.focus-=dt;else{if(hold)hold=false;else this.focus=Math.min(this.FMAX,this.focus+dt*.8);}
    const s=dt*(hold?[.4,.28,.18][this.u.slow]:1);this.t+=s;const mv=s*this.pace;
    this.clock=(this.clock||0)+dt;this.shake=Math.max(0,this.shake-dt);this.jam=Math.max(0,this.jam-s);this.hide=Math.max(0,this.hide-s);this.event(mv,s);
    // 새 글자. 빈칸이 없는데 풀 수 없는 말썽꾼이 있으면 안 쓰는 글자를 바꿔 준다
    this.fill+=dt;const every=[1.5,1.15,.85,.6][this.u.fast];
    if(this.fill>=every){this.fill=0;const i=this.tray.indexOf(null);
      if(i>=0){this.tray[i]=this.letter();this.emit('letter',{i});}
      else if(!hold){const L=this.E.filter(e=>!e.dead&&e.x<1220),q=L.find(e=>!(e.boss&&e.shield)&&!this.tray.some(c=>this.good(e,c)));
        if(q){let k=this.tray.findIndex(c=>!L.some(e=>this.good(e,c)));if(k<0)k=this.tray.findIndex((c,i)=>this.tray.indexOf(c)!=i);if(k<0)k=Math.floor(this.R()*this.slots);this.tray[k]=null;this.tray[k]=this.letter();this.emit('letter',{i:k});}}}
    if(this.freeze>0)this.freeze-=s;
    // 나오기
    this.next-=mv;const live=this.E.filter(e=>!e.dead&&!e.boss).length;
    if(this.left>0&&(this.next<=0||(live==0&&this.next>1.6&&this.t>4&&!this.st.boss)||(live==0&&this.next>1&&this.t>3&&this.E.some(e=>e.boss&&e.shield)))&&live<(this.st.boss?4:9)){
      this.spawn();this.left--;const pr=this.st.n&&!this.endless?1-this.left/this.st.n:0;
      this.next=this.st.gap*(1-this.lvl*.02)*(.8+this.R()*.4)*(1-.18*pr);
      if(!this.st.boss&&!this.endless&&this.st.n>10&&(this.left==Math.floor(this.st.n/2)||this.left==3)){this.next=.6;if(this.left==3)this.emit('rush');}  // 한꺼번에 몰려오는 때
      if(this.endless){this.lvl=Math.min(22,Math.floor((this.total=(this.total||0)+1)/7));}
    }
    // 내 편
    for(const a of this.A){
      if(a.wait>0){a.wait-=s;continue;}
      if(a.t=='go'){a.x+=760*s;for(const e of this.E)if(!e.dead&&(e.boss||e.lane==a.lane)&&Math.abs(e.x-a.x)<70&&!(a.hit||=new Set).has(e.id)){a.hit.add(e.id);if(e.kind=='k')continue;if(e.armor)e.armor=null;if(e.boss&&a.par){if((this.pb||0)<this.t){this.pb=this.t+3;if(e.shield){e.shield=0;this.emit('shield',{e});this.goal(e);}e.x=Math.min(1150,e.x+150);this.emit('bump',{e});}continue;}this.hurt(e);}if(a.x>1450)a.dead=1;}
      if(a.t=='shot'){const e=this.E.find(e=>e.id==a.to);if(!e||e.dead){a.dead=1;continue;}const ty=LANES[e.lane]-30,dx=e.x-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),v=900*s;if(d<=v+14){a.dead=1;e.mark=0;this.emit('thud',{e,a});this.hurt(e);}else{a.x+=dx/d*v;a.y+=dy/d*v;}}
      if(a.t=='wall'&&a.hp<=0){a.dead=1;this.emit('break',{a});}
    }
    // 말썽꾼
    for(const e of this.E){
      if(e.dead)continue;if(e.hold>0){e.hold-=s;continue;}if(this.freeze>0)continue;
      let v=e.v;if(e.rush>0){e.rush-=s;v*=3;}
      const W=this.A.find(a=>a.t=='wall'&&!a.dead&&(a.lane==e.lane||e.boss)&&e.x-a.x<84&&e.x-a.x>0);e.bite=!!W;
      if(W){W.hp-=s*(e.boss?3:1);continue;}
      if(!e.boss){const q=this.E.find(q=>q!=e&&!q.dead&&!q.boss&&q.lane==e.lane&&q.x<e.x&&e.x-q.x<138);if(q)v=Math.min(v,(q.hold>0||q.bite)?0:q.v*.98);}   // 앞의 말썽꾼과 겹쳐 글자를 가리지 않게
      e.x-=v*mv;
      if(e.x<GATE&&e.kind=='k'){e.dead=true;this.emit('bye',{e});continue;}
      if(e.x<GATE){this.lost+=e.boss?2:1;if(!this.safe)this.hp-=e.boss?2:1;this.combo=0;this.emit('gate',{e});if(e.word&&!e.boss)this.miss.push(e.word);
        if(e.boss){e.x=1150;}else{e.dead=true;}
        if(this.hp<=0){this.hp=0;this.finish(false);return;}}
    }
    this.E=this.E.filter(e=>!e.dead);this.A=this.A.filter(a=>!a.dead);
    if(!this.st.boss&&!this.endless&&this.left<=0&&!this.E.length&&!this.A.some(a=>a.t!='wall'))this.finish(true);
  }
  take(){const v=this.ev;this.ev=[];return v;}
}
export const same=(s,c)=>s==c||(s=='k'&&c=='c');
