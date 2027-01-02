import{World,T,isIce}from'../js/world.js';import{LEVELS}from'../js/levels.js';import{MONTH}from'../js/astro.js';
// 야경꾼은 빼고, 칸 1m와 하늘 상태로 갈 수 있는 곳을 찾는다
const only=process.argv[2];
for(const L of LEVELS){if(only&&L.id!=only)continue;const W=new World(L);const spin=L.can.includes('spin')||L.flow,moon=L.can.includes('moon'),orb=L.can.includes('orbit');
 const hs=[];if(L.flow)for(let h=0;h<24;h+=1)hs.push(h);else if(spin)for(let h=L.hours[0];h<=L.hours[1]+1e-6;h+=.25)hs.push(h);else hs.push(L.sky[2]);
 const ms=[];if(moon){const Q=L.flow?8:20;for(let i=0;i<Q;i++)ms.push(i*MONTH/Q)}else ms.push(L.sky[1]);const ds=[];if(orb){const Q=L.flow?8:24;for(let i=0;i<Q;i++)ds.push((i*365/Q))}else ds.push(L.sky[0]);
 const CX=W.cols*2,CZ=W.rows*2,NS=hs.length*ms.length*ds.length;const ok=new Array(NS);
 const mk=si=>{if(ok[si])return ok[si];const h=hs[si%hs.length],m=ms[Math.floor(si/hs.length)%ms.length],d=ds[Math.floor(si/hs.length/ms.length)];W.sky={hour:h,age:m,doy:d};W.refresh();for(const dr of W.doors)dr.open=W.starUp(dr.star);for(const f of W.flowers)f.walk=W.moonlit(f.x,f.z);
  const a=new Uint8Array(CX*CZ);for(let z=0;z<CZ;z++)for(let x=0;x<CX;x++){const X=x+.5,Z=z+.5;a[z*CX+x]=!W.blocked(X,Z)&&!W.sunlit(X,Z)?1:0}return ok[si]=a};
 const near=(arr,v,cyc)=>{let b=0,e=1e9;arr.forEach((q,i)=>{const d=Math.abs(q-v);if(d<e){e=d;b=i}});return b};
 const s0=near(hs,L.sky[2])+hs.length*(near(ms,L.sky[1])+ms.length*near(ds,L.sky[0]));const start=(Math.floor(W.start.z)*CX+Math.floor(W.start.x));
 const run=(fixed)=>{const vis=new Map();let q=[[s0,start,0]];if(fixed!=null)q=[[fixed,start,0]];const K=(s,c)=>s*CX*CZ+c;const cost=new Uint8Array(NS*CX*CZ).fill(255);const cellBest=new Uint8Array(CX*CZ).fill(255);
  let cur=q.filter(([s,c])=>mk(s)[c]).map(([s,c])=>[s,c]);if(!cur.length)return{bad:1,cellBest};let k=0;cur.forEach(([s,c])=>cost[K(s,c)]=0);
  while(cur.length&&k<200){const layer=cur.slice();for(let i=0;i<layer.length;i++){const[s,c]=layer[i];if(k<cellBest[c])cellBest[c]=k;const x=c%CX,z=c/CX|0,a=mk(s);for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Z=z+dz;if(X<0||Z<0||X>=CX||Z>=CZ)continue;const n=Z*CX+X;if(a[n]&&cost[K(s,n)]>k){cost[K(s,n)]=k;layer.push([s,n])}}}
   const nx=[];if(fixed==null)for(const[s,c]of layer){const h=s%hs.length,m=Math.floor(s/hs.length)%ms.length,d=Math.floor(s/hs.length/ms.length);const nb=[];if(spin){if(L.flow||h+1<hs.length)nb.push([(h+1)%hs.length,m,d]);if(!L.flow&&h>0)nb.push([h-1,m,d])}if(moon){nb.push([h,(m+1)%ms.length,d],[h,(m+ms.length-1)%ms.length,d])}if(orb){nb.push([h,m,(d+1)%ds.length],[h,m,(d+ds.length-1)%ds.length])}
     for(const[a,b,e]of nb){const n=a+hs.length*(b+ms.length*e);if(mk(n)[c]&&cost[K(n,c)]===255){cost[K(n,c)]=k+1;nx.push([n,c])}}}
   cur=nx;k++}return{cellBest}};
 const at=(r,o)=>{const x=Math.floor(o.x),z=Math.floor(o.z);let b=255;for(const[a,c]of[[0,0],[-1,0],[0,-1],[-1,-1]])b=Math.min(b,r.cellBest[(z+c)*CX+x+a]);return b};
 const r=run();let fx=0;for(let s=0;s<NS;s++){const q=run(s);if(!q.bad&&at(q,W.exit)<255){fx++;if(NS<30)console.log('win',ds[s],hs.length>1?hs[s]:'')} if(NS>200&&s>200)break}
 console.log(L.id,L.name,r.bad?'START BAD':'',NS,'exit steps',at(r,W.exit),'fixed-sky wins',fx,'items',W.items.map(o=>at(r,o)).join(','),'cps',W.cps.map(o=>at(r,o)).join(','));
 if(process.argv[3]){for(let z=0;z<CZ;z++)console.log([...r.cellBest.slice(z*CX,z*CX+CX)].map((v,x)=>{const g=W.g[z>>1][x>>1];return v===255?('.SXoPC'.includes(g)?' ':g):v<36?v.toString(36):'+'}).join(''))}
}
