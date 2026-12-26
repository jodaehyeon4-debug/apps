// 놀이 규칙. 그림과 떨어져 있어서 시험 프로그램(test/solve.mjs)도 이 파일을 그대로 쓴다.
import{sky,STARS,mod,MONTH}from'./astro.js';
export const T=2; // 한 칸 2m
// 소나무 잎 덩이: 반지름, 아래 높이, 위 높이 (그림도 이 값을 쓴다)
export const PAD=[[1.4,1.5,2.9],[1.1,2.8,4.2],[.75,4.1,5.5]];
const H={H:4,h:2.8,W:2.1,A:12,J:6};
export const isIce=doy=>{const m=mod(doy,365);return m>=335||m<=55};
export const leafy=doy=>{const m=mod(doy,365);return m>=105&&m<=315};
export class World{
  constructor(L){this.L=L;this.parse();this.sky={doy:L.sky[0],age:L.sky[1],hour:L.sky[2]};this.now=sky(this.sky);
    this.p={x:this.start.x,z:this.start.z,vx:0,vz:0,face:0};this.burn=0;this.seen=0;this.wet=0;this.t=0;this.got=new Set;this.pieces=0;this.fails=0;this.dead=0;this.done=false;this.ev=[];
    this.cp={x:this.p.x,z:this.p.z,sky:{...this.sky}};
    this.broom=0;this.cool=0;this.guards=(L.guards||[]).map(g=>({...g,pts:g.path.map(([c,r])=>[(c+.5)*T,(r+.5)*T]),i:0,x:(g.path[0][0]+.5)*T,z:(g.path[0][1]+.5)*T,a:g.face||0,wait:0,see:0}));this.flow=0}
  parse(){const g=this.L.map;this.rows=g.length;this.cols=Math.max(...g.map(r=>r.length));this.g=g.map(r=>r.padEnd(this.cols,'.').split(''));
    this.boxes=[];this.objs=[];this.items=[];this.flowers=[];this.doors=[];this.cps=[];const seen=new Set;
    for(let r=0;r<this.rows;r++)for(let c=0;c<this.cols;c++){const k=this.g[r][c],x=(c+.5)*T,z=(r+.5)*T;
      if(k==='S')this.start={x,z};else if(k==='X')this.exit={x,z};else if(k==='o')this.items.push({x,z,k:'muk',id:this.items.length});else if(k==='P')this.items.push({x,z,k:'piece',id:this.items.length});
      else if(k==='C')this.cps.push({x,z,on:false});
      else if(k==='F')this.flowers.push({c,r,x,z,open:0,lit:false});
      else if('1234'.includes(k)){const d=this.L.doors[k];this.doors.push({c,r,x,z,k,star:d,open:false,o:0})}
      else if(k==='t'||k==='p'){const h=k==='t'?5.4:6;this.objs.push({k,x,z,h});for(const[a,y0,y1]of k==='t'?[[1.4,1.9,4.7],[.95,4.6,5.4]]:PAD)this.boxes.push({x0:x-a,x1:x+a,y0,y1,z0:z-a,z1:z+a,leaf:k==='t'})}
      else if(H[k]&&!seen.has(r*99+c)){let w=1,d=1;while(this.g[r][c+w]===k&&!seen.has(r*99+c+w))w++;
        a:while(r+d<this.rows){for(let i=0;i<w;i++)if(this.g[r+d][c+i]!==k)break a;d++}
        for(let j=0;j<d;j++)for(let i=0;i<w;i++)seen.add((r+j)*99+c+i);
        const o={k,x0:c*T,z0:r*T,x1:(c+w)*T,z1:(r+d)*T,h:H[k],w,d};this.objs.push(o);
        if(k==='J'){this.boxes.push({x0:o.x0-.3,x1:o.x1+.3,z0:o.z0-.3,z1:o.z1+.3,y0:3,y1:4.4})}
        else if(k==='W'){this.boxes.push({x0:o.x0+(w<d&&w===1?.45:0),x1:o.x1-(w<d&&w===1?.45:0),z0:o.z0+(w>=d&&d===1?.45:0),z1:o.z1-(w>=d&&d===1?.45:0),y0:0,y1:o.h,see:1})}
        else if(k==='A')this.boxes.push({x0:o.x0,x1:o.x1,z0:o.z0,z1:o.z1,y0:0,y1:o.h*.62,see:1},{x0:o.x0+.35,x1:o.x1-.35,z0:o.z0+.35,z1:o.z1-.35,y0:o.h*.6,y1:o.h});
        else{// 지붕은 그림과 같은 곡선을 층층이 쌓아 만든다. 보이는 그림자와 규칙이 같아야 한다
          this.boxes.push({x0:o.x0+.4,x1:o.x1-.4,z0:o.z0+.4,z1:o.z1-.4,y0:0,y1:o.h*.68,see:1});const N=5,e=o.h*.64,hz=(o.z1-o.z0)/2,hx=(o.x1-o.x0)/2;for(let i=0;i<N;i++){const t=(i+.5)/N,v=k==='H'?1-Math.pow(t,1/1.28):Math.pow(1-t,1/2.3),iz=hz*(1-v),ix=k==='H'?hx*.22*Math.pow(1-v,1.2):hx*(1-Math.pow(1-t*.9,.2));this.boxes.push({x0:o.x0+ix,x1:o.x1-ix,z0:o.z0+iz,z1:o.z1-iz,y0:e+o.h*.37*i/N-(i?.05:.12),y1:e+o.h*.37*(i+1)/N+.24})}}}
    }}
  cell(x,z){const c=Math.floor(x/T),r=Math.floor(z/T);return this.g[r]?.[c]}
  // 그 자리에서 dir 쪽으로 볼 때 가리는 것이 없으면 true
  open(x,y,z,d,S=this.sky){if(d[1]<=.01)return false;const lf=leafy(S.doy);
    for(const b of this.boxes){if(b.leaf&&!lf)continue;if(ray(x,y,z,d,b))return false}
    for(const b of this.doors)if(!b.open&&ray(x,y,z,d,{x0:b.x-1,x1:b.x+1,z0:b.z-.4,z1:b.z+.4,y0:0,y1:3}))return false;return true}
  sunlit(x,z,N=this.now,S=this.sky){if(N.sunAlt<=.6)return false;let n=0;for(const[a,b]of[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3]])n+=this.open(x+a,.35,z+b,N.sun,S);return n>4}
  moonlit(x,z,N=this.now,S=this.sky){return N.sunAlt<-1&&N.moonAlt>3&&N.illum>.04&&this.open(x,.4,z,N.moon,S)}
  // 별자리가 남동쪽에 떠서 정남을 조금 지날 때까지(정남 전 57도, 뒤 18도) 문이 열린다. 그래야 밤 9시에 제 계절과 맞는다
  starUp(k,N=this.now){const h=mod(N.lst-STARS[k].ra+180,360)-180;return N.sunAlt<-6&&h>-57&&h<18}
  solid(c,r,S=this.sky,N=this.now){const k=this.g[r]?.[c];if(k===undefined)return true;if('HhWAtp'.includes(k))return true;if(k==='~')return!isIce(S.doy);
    if('1234'.includes(k))return!this.starUp(this.L.doors[k],N);return false}
  blocked(x,z){const R=.42;for(const[a,b]of[[R,0],[-R,0],[0,R],[0,-R],[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]]){const c=Math.floor((x+a)/T),r=Math.floor((z+b)/T),k=this.g[r]?.[c];
      if(k===undefined)return true;if('HhA'.includes(k))return true;if(k==='W'){const b0=this.boxes.find(o=>o.see&&x+a>o.x0&&x+a<o.x1&&z+b>o.z0&&z+b<o.z1);if(b0)return true}
      if((k==='t'||k==='p')&&Math.hypot(x-(c+.5)*T,z-(r+.5)*T)<.85)return true;
      if(k==='J'){const ox=((x+a)%T),oz=((z+b)%T);const o=this.objs.find(o=>o.k==='J'&&x+a>o.x0&&x+a<o.x1&&z+b>o.z0&&z+b<o.z1);if(o)for(const px of[o.x0+.25,o.x1-.25])for(const pz of[o.z0+.25,o.z1-.25])if(Math.hypot(x+a-px,z+b-pz)<.28)return true}
      if(k==='~'&&!isIce(this.sky.doy))return true;
      if(k==='F'&&!isIce(this.sky.doy)&&!this.flowers.find(f=>f.c===c&&f.r===r).walk)return true;
      if('1234'.includes(k)&&!this.doors.find(f=>f.c===c&&f.r===r).open)return true}return false}
  // 하늘 돌리기. 판마다 돌릴 수 있는 것과 시각의 범위가 다르다.
  turn(kind,d){const L=this.L,s=this.sky;if(!L.can.includes(kind))return 0;
    if(kind==='spin'){const h=s.hour+d;s.hour=L.hours?Math.max(L.hours[0],Math.min(L.hours[1],h)):mod(h,24)}
    else if(kind==='moon')s.age=mod(s.age+d,MONTH);else s.doy=mod(s.doy+d,365);this.refresh();return 1}
  refresh(){this.now=sky(this.sky)}
  sees(g,x,z){const N=this.now;if(!this.awake(g))return 0;if(this.broom>0&&g.k!=='hen'&&!(g.see>0))return 0;const dx=x-g.x,dz=z-g.z,d=Math.hypot(dx,dz);if(d<1.3)return 1;
    const R=this.range(g,x,z);if(d>R)return 0;let a=Math.atan2(dx,dz)-g.a;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>.56)return 0;
    const v=[dx/d,0,dz/d];for(const b of this.boxes){if(!b.see)continue;if(ray(g.x,1,g.z,v,b,d))return 0}
    for(const b of this.doors)if(!b.open&&ray(g.x,1,g.z,v,{x0:b.x-1,x1:b.x+1,z0:b.z-.4,z1:b.z+.4,y0:0,y1:3},d))return 0;return 1}
  awake(g){return g.k==='hen'?this.now.sunAlt>-1:this.now.sunAlt<=.6}
  range(g,x,z){return g.k==='hen'?6.5:this.moonlit(x,z)?9:4.2}
  moveGuard(g,dt){if(!this.awake(g))return;if(g.see>0)return;if(g.pts.length<2){g.ph=(g.ph||0)+dt;g.a=(g.face||0)+Math.sin(g.ph*.7)*(g.sway??.45);return}if(g.wait>0){g.wait-=dt;return}const n=(g.i+1)%g.pts.length,[tx,tz]=g.pts[n];const dx=tx-g.x,dz=tz-g.z,d=Math.hypot(dx,dz),sp=(g.sp||1.9)*dt;
    const ta=Math.atan2(dx,dz);let da=Math.atan2(Math.sin(ta-g.a),Math.cos(ta-g.a));if(Math.abs(da)>.15){g.a+=Math.sign(da)*Math.min(Math.abs(da),3.2*dt);return}g.a=ta;
    if(d<=sp){g.x=tx;g.z=tz;g.i=n;g.wait=.7}else{g.x+=dx/d*sp;g.z+=dz/d*sp}}
  updateThings(dt){const ice=isIce(this.sky.doy);for(const f of this.flowers){f.lit=this.moonlit(f.x,f.z);f.open=Math.max(0,Math.min(1,f.open+(f.lit?dt*2.2:-dt*.8)));f.walk=f.open>.35}
    for(const d of this.doors){const o=this.starUp(d.star);if(o!==d.open){const on=Math.abs(this.p.x-d.x)<1.5&&Math.abs(this.p.z-d.z)<1.5;if(o||!on){d.open=o;this.ev.push(o?'door':'doorclose')}}d.o+=((d.open?1:0)-d.o)*Math.min(1,dt*6)}}
  step(dt,mx,mz,br=false){if(this.done)return;this.t+=dt;const p=this.p;
    if(this.dead>0){this.dead-=dt;if(this.dead<=0)this.respawn();return}
    if(this.L.flow){this.flow+=dt;this.sky.hour=mod(this.sky.hour+dt*(this.L.flow+this.pieces*.12),24);this.refresh()}
    // 빗자루 변장: 야경꾼이 알아보지 못한다. 6초까지만, 풀리면 2.5초 쉰다
    this.cool=Math.max(0,this.cool-dt);if(this.broom>0){this.broom+=dt;if(!br||this.broom>6){this.broom=0;this.cool=2.5;this.ev.push('unbroom')}}else if(br&&!this.cool&&this.L.disguise){this.broom=.001;this.ev.push('disguise')}
    if(this.broom>0)mx=mz=0;const m=Math.hypot(mx,mz);if(m>.05){const s=Math.min(1,m)*5.2/m;p.vx=mx*s;p.vz=mz*s;p.face=Math.atan2(mx,mz)}else p.vx=p.vz=0;
    const nx=p.x+p.vx*dt,nz=p.z+p.vz*dt;const stuck=this.blocked(p.x,p.z);
    if(!this.blocked(nx,p.z)||stuck&&this.cell(nx,p.z)!=='H')p.x=Math.max(.5,Math.min(this.cols*T-.5,nx));if(!this.blocked(p.x,nz)||stuck)p.z=Math.max(.5,Math.min(this.rows*T-.5,nz));
    this.updateThings(dt);for(const g of this.guards){this.moveGuard(g,dt);const s=this.sees(g,p.x,p.z);const was=g.see;g.see=Math.max(0,Math.min(1,g.see+(s?dt*1.9:-dt*1.2)));if(s&&!was)this.ev.push('spot');if(g.see>=1)return this.die('caught')}
    this.seen=Math.max(0,...this.guards.map(g=>g.see));
    const k=this.cell(p.x,p.z);if((k==='~'||k==='F'&&!this.flowers.find(f=>f.c===Math.floor(p.x/T)&&f.r===Math.floor(p.z/T)).walk)&&!isIce(this.sky.doy)){if(!this.crack)this.ev.push('crack');this.crack=(this.crack||0)+dt;if(this.crack>1.1){this.crack=0;return this.die('splash')}}else this.crack=0;
    this.lit=this.sunlit(p.x,p.z);const strong=.75+.25*Math.min(1,this.now.sunAlt/25);this.burn=Math.max(0,Math.min(1,this.burn+(this.lit?dt*.85*strong:-dt*1.6)));if(this.burn>=1)return this.die('broom');
    for(const o of this.items)if(!this.got.has(o.id)&&Math.hypot(o.x-p.x,o.z-p.z)<1){this.got.add(o.id);if(o.k==='piece')this.pieces++;this.ev.push(o.k)}
    for(const c of this.cps)if(!c.on&&Math.hypot(c.x-p.x,c.z-p.z)<1.3&&!this.lit){this.cps.forEach(q=>q.on=false);c.on=true;this.cp={x:c.x,z:c.z,sky:{...this.sky}};this.ev.push('cp')}
    if(this.exit&&Math.hypot(this.exit.x-p.x,this.exit.z-p.z)<1.2){const need=this.items.filter(o=>o.k==='piece').length;if(this.pieces>=need){this.done=true;this.ev.push('clear')}else if(!this._n||this.t-this._n>3){this._n=this.t;this.ev.push('need')}}}
  die(why){this.fails++;this.broom=0;this.cool=0;this.dead=1.5;this.why=why;this.ev.push(why)}
  respawn(keep){const p=this.p;p.x=this.cp.x;p.z=this.cp.z;if(!this.L.flow){this.sky={...this.cp.sky}}else this.sky={...this.sky,hour:keep&&this.now.sunAlt<-1?this.sky.hour:this.L.safe??20};this.refresh();this.burn=0;this.seen=0;for(const g of this.guards){g.see=0;g.i=0;g.a=g.face||0;[g.x,g.z]=g.pts[0];g.wait=0}
    this.updateThings(2);this.ev.push('back')}
}
function ray(x,y,z,d,b,max=1e9){let a=0,e=max;for(const[o,v,lo,hi]of[[x,d[0],b.x0,b.x1],[y,d[1],b.y0,b.y1],[z,d[2],b.z0,b.z1]]){if(Math.abs(v)<1e-9){if(o<lo||o>hi)return false;continue}let p=(lo-o)/v,q=(hi-o)/v;if(p>q)[p,q]=[q,p];if(p>a)a=p;if(q<e)e=q;if(a>e)return false}return true}
