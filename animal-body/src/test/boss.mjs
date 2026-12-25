// 대장전: 사람처럼 반응이 늦은 봇이 정해진 방법으로 이길 수 있는지, 그리고 틀린 몸으로는 못 이기는지 본다
import{World}from'../src/sim.js';import{LEVELS}from'../src/levels.js';
function run(seed,wrong){let s=seed;const R=()=>(s=(s*16807)%2147483647)/2147483647;const w=new World(LEVELS[6]());let I={},t=0,deaths=0,ph={},nextThink=0;
  while(t<300&&!w.done){t+=1/60;const p=w.p,b=w.boss;if(t>nextThink){nextThink=t+.12+R()*.1;I={};const dx=b.x-p.x;ph[b.phase]=(ph[b.phase]||0)+.17;
      const f=b.fists.find(f=>Math.abs(f.x-p.x)<1.7&&f.t<1.9);const go=x=>{const d=x-p.x;I.l=d<-.3;I.r=d>.3};
      const body=wrong??[0,6,1,7,5][b.phase];w.swap(body);
      if(f){const away=p.x<f.x?-1:1;const tx=f.x+away*2.4;go(tx>1.5&&tx<27.5?tx:f.x-away*2.6);if(b.phase==4&&Math.abs(tx-b.x)<4)I.jump=0}
      else if(b.phase==1){if(b.inv<=0){go(b.x);const dy=b.y+1.4-p.y;I.u=dy>.5;I.d=dy<-.5;if(Math.hypot(dx,dy)<3)I.act=R()<.8}else go(p.x<14?4:24)}
      else if(b.phase==2){if(p.y<11.5&&!(p.x>11.4&&p.x<17.6&&p.y>11)){go(p.x<14.5?14:15);I.u=1}else{go(b.x);I.jump=p.ground}if(p.y>=11.9&&p.ground){I.jump=1;go(b.x)}}
      else if(b.phase==3){if(w.reveal<=.3)I.act=1;else{if(p.y>b.y+3)go(b.x);else if(Math.abs(dx)<2.2)go(b.x+(dx>0?-4:4));I.jump=!w.prev.jump}}
      else if(b.phase==4){go(b.x);if(Math.abs(dx)<4.6)I.act=R()<.7}}
    const D=w.deaths;w.step(I,1/60);w.ev=[]}
  return{win:w.done,t:+t.toFixed(0),hits:w.hits,deaths:w.deaths,hp:w.boss.hp,phase:w.boss.phase}}
for(let i=1;i<=6;i++)console.log('봇',i,JSON.stringify(run(i*7919)));for(const b of[0,1,6,7,5])console.log('한 몸으로만',b,JSON.stringify(run(99,b)));
