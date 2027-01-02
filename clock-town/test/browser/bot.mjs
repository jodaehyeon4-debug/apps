// 로봇이 판을 끝까지 해 본다. node bot.mjs 판이름 [찍을 초 간격] [틀릴 확률] [1이면 다시 하는 판]
import {chromium} from 'playwright';const [,,id,every=0,miss=0,again=0]=process.argv;const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',id,e.stack.slice(0,700)));p.on('console',m=>/Driver|404|readback/.test(m.text())||console.log(m.text().slice(0,500)));
await p.goto('http://localhost:8125/index.html?stop');await p.waitForFunction(()=>window.GAME?.ok,null,{timeout:60000});
await p.evaluate(([id,again])=>{if(again)GAME.S.star[id]=1;/^\d-/.test(id)?GAME.start(id):GAME.endless(id)},[id,+again]);
await p.evaluate(miss=>{ // 로봇의 눈과 손
 const G=GAME;window.T0=0;window.LOG=[];const go=(x,z,h,st=.3)=>{const dx=x-h.x,dz=z-h.z,d=Math.hypot(dx,dz);G.inp.j=d<st?{x:0,z:0}:{x:dx/d,z:dz/d}};const press=()=>{G.inp.ap++};let last='',lt=0,jt=0,pick=null,qk=null,wrong=0,nf=0,ox=0,oz=0,side=0,sa=0;
 window.bot=()=>{const ui=document.getElementById('ui');T0+=1/30;const C=ui.querySelector('.tcatch');if(C){C.click();return}const M=ui.querySelector('.md');if(M){const h=M.querySelector('h2').textContent;LOG.push(T0.toFixed(0)+'s '+h+' | '+[...M.querySelectorAll('p')].map(p=>p.textContent).join(' ').slice(0,170));if(M.querySelector('.stars')||/끝났|기록/.test(h)){window.DONE=1;return}M.querySelector('.go').dispatchEvent(new MouseEvent('click',{detail:1}));return}
  const c=G.ui&&window.CUR();if(!c)return;const h=c.h;
  if(c.st){ // 마을
   if(G.ui.dlg){const q=c.q,w=Math.random()<miss;G.ui.dlg.d.set(q.t+(w?(Math.random()<.5?60:-c.st.snap):0));G.ui.dlg.go();return}
   const s=c.ph+c.i+(c.act||'')+c.gears;if(s!=last){LOG.push(T0.toFixed(0)+'s '+s+' hp'+h.hp+' @'+h.x.toFixed(1)+','+h.z.toFixed(1));last=s;lt=T0}if(T0-lt>60){LOG.push('막힘 '+s+' @'+h.x.toFixed(1)+','+h.y.toFixed(1)+','+h.z.toFixed(1));window.DONE=2;return}
   if(c.ph=='play'&&!c.act){document.querySelector('.watch')?.click();return}
   if(c.ph=='chase'&&c.cr){go(c.cr.x,c.cr.z,h,.1);return}
   if(c.act){const g=c.it.L.find(q=>q.k=='gear');let t=c.at;if(c.act=='school'&&c.run)t=[c.run.x,c.run.z];else if(c.act=='bread'&&!g)t=c.at;else if(c.act=='fountain')t=[0,0];else if(c.act=='flower')t=h.y>1.7?[g.x,g.z]:[-17.7,-6.4];else if(c.act=='bus'&&!c.W.ride)t=[-3,7.4];else if(c.act=='pads'){const P=[[3.2,.5],[4.75,1.4],[6.05,2.55],[8.3,2.9]];let i=P.findIndex(q=>Math.hypot(q[0]-h.x,q[1]-h.z)<.45);if(i>=0)pick=i+1;if(h.x<3)pick=0;t=P[Math.min(3,pick||0)];if(pick>0&&h.y<.05&&T0-jt>.35){press();jt=T0}}else if(c.act=='bridge'&&h.x<13)t=h.x>12?[14,-4]:[12.3,-4];else if(g)t=[g.x,g.z];if(!t)return;
     let [x,z]=t;const r=Math.hypot(h.x,h.z);if(c.act!='fountain'&&h.x<12.6){ // 분수와 못 돌아가기
       const cr=(ax,az,q)=>{const dx=x-h.x,dz=z-h.z,L=Math.hypot(dx,dz)||1,k=((ax-h.x)*dx+(az-h.z)*dz)/L;if(k<0||k>L)return 0;return Math.abs((ax-h.x)*dz-(az-h.z)*dx)/L<q};if(cr(0,0,2.5)){x=h.x+(-h.z)/r*2*(h.x*z-h.z*x>0?1:-1);z=h.z+(h.x)/r*2*(h.x*t[1]-h.z*t[0]>0?1:-1)}else if(c.act!='pads'&&cr(8.2,3,5.1)&&h.x>0){[x,z]=h.z>3?[2.6,-2.6]:[2.6,-3.4];if(t[0]>9)[x,z]=[3.5,-4.4]}}
     // 스무 번 움직여도 제자리면 나무에 걸린 것이므로 아무 쪽으로나 잠깐 비켜 간다
     if(++nf%20==0){if(Math.hypot(h.x-ox,h.z-oz)<.5&&c.act!='fountain'&&(c.act!='pads'||h.x<2)&&!c.W.ride){side=28;sa=Math.random()*6.3}ox=h.x;oz=h.z}if(side-->0){x=h.x+Math.cos(sa)*3;z=h.z+Math.sin(sa)*3}
     go(x,z,h,.12);if(c.act=='fountain'&&T0%1<.04)press()}else G.inp.j={x:0,z:0};return}
  if(c.tiles){const q=c.q;if(c.mode=='call'){if(q!==qk){qk=q;wrong=Math.random()<miss;pick=c.tiles.find(t=>q.set.includes(t.d)==!wrong)}go(pick.x,pick.z,h,.3)}else G.inp.j={x:0,z:0};return}
  const q=c.q;if(c.mode=='call'){if(q!==qk){qk=q;wrong=Math.random()<miss}const a=(q.hand=='m'?(q.t%60)*6:(q.t%720)*.5)+(wrong?90:0),R=q.hand=='m'?7.1:4.1;go(Math.sin(a*Math.PI/180)*R,-Math.cos(a*Math.PI/180)*R,h,.3);if(c.spin){const ha=Math.atan2(h.x,-h.z)*57.3,d=((c.sa-ha)%360+540)%360-180;if(Math.abs(d)<9&&d*c.spin<0&&h.y<.05)press()}}
  else if(c.mode=='push'&&!c.q.busy){const d=((q.t-c.T)%720+1080)%720-360;if(c.q.grab&&Math.abs(d)<.45){G.inp.j={x:0,z:0};if(T0-jt>.6){jt=T0;press()}}else{ // 바늘 뒤로 돌아가 민다
     const s=Math.sign(d),ha=Math.atan2(h.x,-h.z)*57.3,R=5,tgt=c.q.grab?ha+s*14:c.ta;const sp=Math.abs(d)<3?.35:1;go(Math.sin(tgt/57.3)*R,-Math.cos(tgt/57.3)*R,h,.02);G.inp.j.x*=sp;G.inp.j.z*=sp}}
  else G.inp.j={x:0,z:0}};
},+miss);
let n=0,t=0;while(t<900){const d=await p.evaluate(async()=>{for(let i=0;i<60&&!window.DONE;i++){bot();GAME.step(1/30,0);if(i%4==0)await new Promise(r=>setTimeout(r,0))}return window.DONE});t+=2;if(+every&&t%every==0){await p.evaluate(()=>GAME.step(.001));await p.screenshot({path:`/tmp/b_${id}_${String(n++).padStart(2,'0')}.jpg`,type:'jpeg',quality:80})}if(d)break}
await p.waitForTimeout(100);await p.evaluate(()=>GAME.step(.001));await p.screenshot({path:`/tmp/b_${id}_end.jpg`,type:'jpeg',quality:80});console.log('==',id,t+'초');console.log(await p.evaluate(()=>LOG.join('\n')));await b.close();
