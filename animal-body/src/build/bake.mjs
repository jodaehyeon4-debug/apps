import fs from'fs';import M from'./models.mjs';import{mesh}from'./sdf.mjs';
const only=process.argv[2];const H={};const bufs=[];let off=0,tv=0;
const dl=(A,k)=>{const o=new A.constructor(A.length);for(let i=0;i<A.length;i++)o[i]=i<k?A[i]:A[i]-A[i-k];return o};
const put=b=>{const o=off;bufs.push(b);off+=b.length;const p=(4-off%4)%4;if(p){bufs.push(Buffer.alloc(p));off+=p}return o};
for(const[n,d]of Object.entries(M)){if(only&&!n.match(only))continue;const m=mesh(d);const nv=m.pos.length/3;if(nv>65535)throw n;
 const S=Math.max(...m.pos.map(Math.abs));const p=Int16Array.from(m.pos,v=>Math.round(v/S*32767)),q=Int8Array.from(m.nor,v=>Math.round(v*127)),c=Uint8Array.from(m.col,v=>Math.max(0,Math.min(255,Math.round(v*255)))),i=Uint16Array.from(m.idx);
 // 4바이트 맞춤 위해 xyz만 저장(읽을 때 풀기)
 H[n]={s:+S.toFixed(5),v:nv,i:i.length,p:put(Buffer.from(dl(p,3).buffer)),n:put(Buffer.from(dl(q,3).buffer)),c:put(Buffer.from(dl(c,3).buffer)),x:put(Buffer.from(dl(i,1).buffer))};tv+=nv}
const z=await import('zlib');const gz=z.gzipSync(Buffer.concat(bufs),{level:9});fs.writeFileSync('build/models.bin.gz',gz);console.log('gz',(gz.length/1e6).toFixed(2));fs.writeFileSync('build/models.json',JSON.stringify(H));console.log(Object.keys(H).length,'models',tv,'verts',(off/1e6).toFixed(2)+'MB')
