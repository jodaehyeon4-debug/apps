// 부드럽게 붙는 덩어리(SDF)를 삼각형 그물로 바꾼다. 점토 느낌의 색 번짐과 구석 그늘까지 정점에 굽는다.
export const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
const rot=(o)=>{const a=(o.rz||0)*Math.PI/180,b=(o.ry||0)*Math.PI/180,c=(o.rx||0)*Math.PI/180;return{a,b,c,on:!!(a||b||c)}};
function unrot(r,x,y,z){ // 역회전 z,y,x
  let t;if(r.a){const c=Math.cos(-r.a),s=Math.sin(-r.a);t=x*c-y*s;y=x*s+y*c;x=t}
  if(r.b){const c=Math.cos(-r.b),s=Math.sin(-r.b);t=x*c+z*s;z=-x*s+z*c;x=t}
  if(r.c){const c=Math.cos(-r.c),s=Math.sin(-r.c);t=y*c-z*s;z=y*s+z*c;y=t}
  return[x,y,z]}
export const E=(x,y,z,rx,ry,rz,col,o={})=>({t:'e',p:[x,y,z],r:[rx,ry,rz],col:hex(col),...o,q:rot(o),ext:Math.max(rx,ry,rz)});
export const C=(ax,ay,az,bx,by,bz,r1,r2,col,o={})=>({t:'c',a:[ax,ay,az],b:[bx,by,bz],r1,r2,col:hex(col),...o,q:rot({})});
export const B=(x,y,z,hx,hy,hz,r,col,o={})=>({t:'b',p:[x,y,z],h:[hx-r,hy-r,hz-r],r,col:hex(col),...o,q:rot(o),ext:Math.hypot(hx,hy,hz)});
export const P=(x,y,z,rx,ry,rz,col,o={})=>({t:'e',paint:1,p:[x,y,z],r:[rx,ry,rz],col:hex(col),...o,q:rot(o)});
function d1(p,x,y,z){
  if(p.t=='c'){const[ax,ay,az]=p.a,[bx,by,bz]=p.b;const vx=bx-ax,vy=by-ay,vz=bz-az,wx=x-ax,wy=y-ay,wz=z-az;const L=vx*vx+vy*vy+vz*vz||1e-9;let h=(wx*vx+wy*vy+wz*vz)/L;h=h<0?0:h>1?1:h;return Math.hypot(wx-vx*h,wy-vy*h,wz-vz*h)-(p.r1+(p.r2-p.r1)*h)}
  let u=x-p.p[0],v=y-p.p[1],w=z-p.p[2];if(p.q.on)[u,v,w]=unrot(p.q,u,v,w);
  if(p.t=='e'){const[a,b,c]=p.r;const k0=Math.hypot(u/a,v/b,w/c);const k1=Math.hypot(u/(a*a),v/(b*b),w/(c*c));return k1<1e-6?-Math.min(a,b,c):k0*(k0-1)/k1}
  const qx=Math.abs(u)-p.h[0],qy=Math.abs(v)-p.h[1],qz=Math.abs(w)-p.h[2];
  return Math.hypot(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,qy,qz),0)-p.r}
export const dist=(p,x,y,z)=>p.m?Math.min(d1(p,x,y,z),d1(p,x,y,-z)):d1(p,x,y,z);
export function mesh(def){
  const prims=def.prims.flat(9),solid=prims.filter(p=>!p.paint),paints=prims.filter(p=>p.paint);const K=def.k??0.07;
  let lo=[9,9,9],hi=[-9,-9,-9];
  for(const p of solid){if(p.sub)continue;const bb=(q,r)=>{for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],q[i]-r);hi[i]=Math.max(hi[i],q[i]+r)}if(p.m){lo[2]=Math.min(lo[2],-q[2]-r);hi[2]=Math.max(hi[2],-q[2]+r)}};
    if(p.t=='c'){bb(p.a,p.r1);bb(p.b,p.r2)}else bb(p.p,p.ext)}
  const size=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]);const s=size/(def.res||44);
  for(let i=0;i<3;i++){lo[i]-=2*s;hi[i]+=2*s}
  const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1);
  const f=(x,y,z)=>{let d=1e3;for(const p of solid){const e=dist(p,x,y,z),k=p.k??K;if(p.sub){const h=Math.max(k-Math.abs(d+e),0)/k;d=Math.max(d,-e)+h*h*k*.25}else if(k<=0)d=Math.min(d,e);else{const h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25}}return d};
  const V=new Float32Array(n[0]*n[1]*n[2]);const id=(i,j,k)=>i+n[0]*(j+n[1]*k);
  for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++)V[id(i,j,k)]=f(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s);
  const vi=new Int32Array(V.length).fill(-1),pos=[],nor=[],col=[],idx=[];
  const ce=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<n[2]-1;k++)for(let j=0;j<n[1]-1;j++)for(let i=0;i<n[0]-1;i++){
    const g=[];let m=0;for(let c=0;c<8;c++){g[c]=V[id(i+(c&1),j+(c>>1&1),k+(c>>2))];if(g[c]<0)m|=1<<c}
    if(m==0||m==255)continue;let x=0,y=0,z=0,q=0;
    for(const[a,b]of ce){if((g[a]<0)==(g[b]<0))continue;const t=g[a]/(g[a]-g[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;q++}
    x=lo[0]+(i+x/q)*s;y=lo[1]+(j+y/q)*s;z=lo[2]+(k+z/q)*s;
    const e=s*.5;let nx=f(x+e,y,z)-f(x-e,y,z),ny=f(x,y+e,z)-f(x,y-e,z),nz=f(x,y,z+e)-f(x,y,z-e);const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
    let cr=0,cg=0,cb=0,cw=0,dm=1e9;const ds=solid.map(p=>p.sub&&!p.tint?1e3:Math.abs(dist(p,x,y,z)));for(const d of ds)dm=Math.min(dm,d);
    solid.forEach((p,a)=>{const w=Math.exp(-(ds[a]-dm)/(s*.45));cr+=p.col[0]*w;cg+=p.col[1]*w;cb+=p.col[2]*w;cw+=w});let c=[cr/cw,cg/cw,cb/cw];
    for(const p of paints){const w=Math.min(1,Math.max(0,.5-dist(p,x,y,z)/(s*1.1)));c=c.map((v,a)=>v+(p.col[a]-v)*w)}
    const h=size*.07;const ao=Math.min(1,Math.max(0,f(x+nx*h,y+ny*h,z+nz*h)/h));const sh=.62+.38*ao;
    vi[id(i,j,k)]=pos.length/3;pos.push(x,y,z);nor.push(nx,ny,nz);col.push(c[0]*sh,c[1]*sh,c[2]*(sh*.96+.04))}
  const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d)};
  for(let k=1;k<n[2]-1;k++)for(let j=1;j<n[1]-1;j++)for(let i=1;i<n[0]-1;i++){const a=V[id(i,j,k)]<0;
    if(a!=(V[id(i+1,j,k)]<0))quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],!a);
    if(a!=(V[id(i,j+1,k)]<0))quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],!a);
    if(a!=(V[id(i,j,k+1)]<0))quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],!a)}
  // 눈: 매끈한 까만 알과 흰 점
  const ball=(cx,cy,cz,r,c,U=12,W=8)=>{const b=pos.length/3;for(let j=0;j<=W;j++)for(let i=0;i<=U;i++){const t=j/W*Math.PI,p=i/U*2*Math.PI,x=Math.sin(t)*Math.cos(p),y=Math.cos(t),z=Math.sin(t)*Math.sin(p);pos.push(cx+x*r,cy+y*r,cz+z*r);nor.push(x,y,z);col.push(...c)}
    for(let j=0;j<W;j++)for(let i=0;i<U;i++){const a=b+j*(U+1)+i;idx.push(a,a+1,a+U+1,a+1,a+U+2,a+U+1)}};
  for(const[x,y,z,r,o={}]of def.eyes||[])for(const sg of o.one?[1]:[1,-1]){const zz=z*sg;const w=o.white;if(w){ball(x,y,zz,r*1.5,hex('#fffdf5'));const d=o.look||[.5,0,.8];ball(x+d[0]*r*.8,y+d[1]*r*.8,zz+sg*d[2]*r*.8,r,[.07,.06,.08]);ball(x+d[0]*r*1.45,y+d[1]*r+r*.55,zz+sg*d[2]*r*1.5,r*.3,[1,1,1],6,5)}
    else{ball(x,y,zz,r,o.c?hex(o.c):[.07,.06,.08]);ball(x+r*.5,y+r*.5,zz+sg*r*.62,r*.3,[1,1,1],6,5)}}
  return{pos,nor,col,idx,lo,hi}}
