// 구워 둔 점토 모형을 three.js 그물로 푼다(차이값으로 저장되어 있어 차례로 더한다)
import*as THREE from'three';
export const geo={};
const un=(A,buf,o,n,k)=>{const a=new A(buf.slice(o,o+n*A.BYTES_PER_ELEMENT));for(let i=k;i<n;i++)a[i]+=a[i-k];return a};
export async function loadModels(H,url,onp){const r=await fetch(url);if(!r.ok)throw new Error('모형 파일을 받지 못했어요');const buf=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  for(const[n,h]of Object.entries(H)){const g=new THREE.BufferGeometry(),N=h.v*3;
  const p=un(Int16Array,buf,h.p,N,3),f=new Float32Array(N);for(let i=0;i<N;i++)f[i]=p[i]/32767*h.s;
  const c=un(Uint8Array,buf,h.c,N,3),lc=new Float32Array(N);for(let i=0;i<N;i++)lc[i]=Math.pow(c[i]/255,2.2);
  const q=un(Int8Array,buf,h.n,N,3),nn=new Float32Array(N);for(let i=0;i<N;i++)nn[i]=q[i]/127;
  g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));g.setAttribute('color',new THREE.BufferAttribute(lc,3));
  g.setIndex(new THREE.BufferAttribute(un(Uint16Array,buf,h.x,h.i,1),1));g.computeBoundingBox();g.computeBoundingSphere();geo[n]=g}}
