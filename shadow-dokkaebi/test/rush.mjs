// 하늘을 한 번도 돌리지 않고, 뜨거움 막대가 차기 전에 뛰어서 깰 수 있는지. node rush.mjs [판]
import{World}from'../js/world.js';import{LEVELS}from'../js/levels.js';
for(const L of LEVELS){if(process.argv[2]&&L.id!=process.argv[2])continue;if(L.flow)continue;const W=new World(L),CX=W.cols*2,CZ=W.rows*2,B=20,dt=1/5.2;
 const run=(S)=>{W.sky={...S};W.refresh();for(const d of W.doors)d.open=W.starUp(d.star);for(const f of W.flowers)f.walk=W.moonlit(f.x,f.z);const st=.55+.45*Math.min(1,W.now.sunAlt/25),up=.85*st*dt*B,dn=1.6*dt*B;
  const lit=new Int8Array(CX*CZ).fill(-1),L0=c=>{if(lit[c]<0){const x=c%CX+.5,z=(c/CX|0)+.5;lit[c]=W.blocked(x,z)?2:W.sunlit(x,z)?1:0}return lit[c]};const best=new Float32Array(CX*CZ).fill(99);const s=Math.floor(W.start.z)*CX+Math.floor(W.start.x);if(L0(s)===2)return null;best[s]=0;let q=[s];
  while(q.length){const n=[];for(const c of q){const x=c%CX;for(const k of[x?c-1:-1,x<CX-1?c+1:-1,c-CX,c+CX]){if(k<0||k>=CX*CZ||L0(k)===2)continue;const b=Math.max(0,best[c]+(L0(k)?up:-dn));if(b<B&&b<best[k]-1e-6){best[k]=b;n.push(k)}}}q=n}
  return best[Math.floor(W.exit.z)*CX+Math.floor(W.exit.x)]<B};
 const O=[];const h=L.can.includes('spin')?Array.from({length:Math.round((L.hours[1]-L.hours[0])*2)+1},(_,i)=>L.hours[0]+i*.5):[L.sky[2]];const m=L.can.includes('moon')?Array.from({length:20},(_,i)=>i*1.476):[L.sky[1]];const d=L.can.includes('orbit')?Array.from({length:24},(_,i)=>i*15.2):[L.sky[0]];
 for(const a of h)for(const b of m)for(const c of d)if(run({hour:a,age:b,doy:c}))O.push(h.length>1?a:m.length>1?b.toFixed(1):c.toFixed(0));
 console.log(L.id,L.name,'시작 그대로',run({doy:L.sky[0],age:L.sky[1],hour:L.sky[2]})?'깨짐':'안 됨','고정 하늘로 깨지는 때',O.slice(0,30).join(' '))}
