// 말랑한 콩떡: 콩 하나하나가 용수철로 이어진 마디이고, 떡은 그 마디들을 부드럽게 합친 덩어리로 그린다
import { T } from './gfx.js';
export const R = .5, DX = .44, H = .5, GAP = .34, MAX = 19;
export const COLORS = ['#fff3dc', '#ffc2cf', '#bfdc93', '#ffd782', '#cdbcf2', '#a9dcec'];
const COL = COLORS.map(c => new T.Color(c)), GOLD = new T.Color('#ffc93a'), HARD = new T.Color('#c9b49a');
// 콩 자리: 열 개까지 한 묶음, 그다음은 조금 띄운다
export const offX = (i, n) => i * DX + (i > 9 ? GAP : 0) - ((n - 1) * DX + (n > 10 ? GAP : 0)) / 2;
export const offZ = (i, n) => n < 3 ? 0 : i % 2 ? .17 : -.17;
export const halfW = n => ((n - 1) * DX + (n > 10 ? GAP : 0)) / 2 + R;

const FIELD = `
uniform vec4 uN[20];uniform int uCnt;
// d 겉까지 거리(안쪽이 음수), g 바깥 방향
float field(vec2 p,out vec2 g,out vec4 w0){float s=0.;g=vec2(0.);w0=vec4(0.);for(int i=0;i<20;i++){if(i>=uCnt)break;vec2 q=p-uN[i].xy;float l=length(q)+1e-4,w=exp(-7.*(l-${R.toFixed(2)}));s+=w;g+=w*q/l;}g/=s;return-log(s)/7.+.05;}`;
const VS = `${FIELD}
uniform vec4 uBox;uniform float uFlat;varying vec2 vP;varying vec3 vW;
// 겉을 벗어난 그물코는 테두리로 끌어당겨 가장자리를 매끈하게 한다
void main(){vec2 p=mix(uBox.xy,uBox.zw,uv);vec2 g;vec4 w;if(uFlat<.5)for(int i=0;i<4;i++){float d=field(p,g,w);if(d>0.)p-=g*d/max(dot(g,g),.35);}vP=p;float e=clamp(-field(p,g,w)/${R.toFixed(2)},0.,1.),y=${H.toFixed(2)}*sqrt(1.-(1.-e)*(1.-e))*(1.-uFlat);vec4 q=modelMatrix*vec4(p.x,y,p.y,1.);vW=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`;
const FS = `${FIELD}
uniform vec3 uC[20];uniform float uGlow,uGold,uT;varying vec2 vP;varying vec3 vW;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
void main(){vec2 g;vec4 w0;float d=field(vP,g,w0),px=fwidth(d)+1e-4,a=1.;if(d>.06)discard;
 vec3 c=vec3(0.);float s=0.,mn=9.;for(int i=0;i<20;i++){if(i>=uCnt)break;float l=length(vP-uN[i].xy),w=exp(-9.*l);c+=uC[i]*w;s+=w;mn=min(mn,l);}c/=s;
 float t=clamp(1.+d/${R.toFixed(2)},0.,1.),gl=length(g);vec2 gg=g*min(1.,1./max(gl,.35));
 vec3 n=normalize(vec3(gg.x*t,sqrt(max(0.,1.-t*t))*.9+.08,gg.y*t));
 float nz=ns(vP*9.)*.6+ns(vP*23.)*.4;n=normalize(n+vec3(nz-.5,0.,ns(vP*9.+7.)-.5)*.09);
 vec3 L=normalize(vec3(-.45,.85,.4)),V=normalize(cameraPosition-vW),Hh=normalize(L+V);float df=dot(n,L)*.5+.5,sp=pow(max(dot(n,Hh),0.),42.),fr=pow(1.-max(dot(n,V),0.),3.);
 // 속이 비치는 떡: 그늘이 검어지지 않고 제 색으로 진해진다
 vec3 sh=c*c*vec3(.86,.70,.74),o=mix(sh,c*1.03,smoothstep(.12,.92,df));
 o*=mix(.74,1.,smoothstep(.10,.30,mn));o+=vec3(1.,.97,.9)*sp*(.30+.7*uGold)+c*fr*.28+vec3(.55,.6,1.)*fr*.10;
 o*=.97+.06*nz;o*=mix(.80,1.,smoothstep(0.,-.13,d));
 o+=vec3(1.,.86,.42)*uGlow*(.20+.35*smoothstep(-.22,0.,d)*(.7+.3*sin(uT*7.)));
 gl_FragColor=vec4(o,a);
 #include <colorspace_fragment>
}`;
const SFS = `${FIELD}
uniform float uH;varying vec2 vP;varying vec3 vW;void main(){vec2 g;vec4 w;float d=field(vP,g,w);gl_FragColor=vec4(.13,.05,.10,(.46-.16*uH)*smoothstep(.16+uH*.35,-.18,d));}`;
const PLANE = new T.PlaneGeometry(1, 1, 88, 22), FLAT = new T.PlaneGeometry(1, 1);
// uv만 쓰므로 앞뒤 방향은 DoubleSide로 둔다
let uid = 1;
export class Piece {
  constructor(n, x, z, col = 0, o = {}) {
    this.id = uid++; this.x = x; this.z = z; this.y = o.y || 0; this.vy = 0; this.s = o.s ?? 1; this.rot = 0; this.hard = !!o.hard; this.gold = !!o.gold; this.held = false; this.dead = false; this.glow = 0; this.tag = !!o.tag; this.from = null; this.fly = null; this.stick = 0; this.age = 0; this.lift = 0;
    this.n = []; for (let i = 0; i < n; i++) this.n.push({ x: x + offX(i, n), z: z + offZ(i, n), vx: 0, vz: 0, c: o.gold ? -1 : o.hard ? -2 : col, lit: 0, hop: 0, k: 150 + Math.random() * 70 });
    const un = Array.from({ length: 20 }, () => new T.Vector4()), uc = Array.from({ length: 20 }, () => new T.Vector3());
    const u = this.u = { uN: { value: un }, uC: { value: uc }, uCnt: { value: n }, uBox: { value: new T.Vector4() }, uGlow: { value: 0 }, uGold: { value: this.gold ? 1 : 0 }, uFlat: { value: 0 }, uT: { value: 0 }, uH: { value: 0 } };
    this.m = new T.Mesh(PLANE, new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, side: T.DoubleSide })); this.m.frustumCulled = false; this.m.renderOrder = 6;
    this.sm = new T.Mesh(FLAT, new T.ShaderMaterial({ uniforms: { ...u, uFlat: { value: 1 } }, vertexShader: VS, fragmentShader: SFS, transparent: true, depthWrite: false, side: T.DoubleSide })); this.sm.frustumCulled = false; this.sm.renderOrder = 4;
  }
  get c() { return this.n.length; }
  get hw() { return halfW(this.c); }
  // 점(x,z)에서 떡까지의 거리
  dist(x, z) { let m = 9; for (const q of this.n) m = Math.min(m, Math.hypot(q.x - x, q.z - z)); return m; }
  kick(f = 3) { for (const q of this.n) { q.vx += (Math.random() - .5) * f; q.vz += (Math.random() - .5) * f; } }
  step(dt) {
    const n = this.c; this.age += dt; if (this.stick > 0) this.stick -= dt; const h = Math.min(dt, .03);
    for (let i = 0; i < n; i++) { const q = this.n[i], tx = this.x + offX(i, n), tz = this.z + offZ(i, n), k = this.stick > 0 ? 55 : q.k; q.vx += ((tx - q.x) * k - q.vx * 13) * h; q.vz += ((tz - q.z) * k - q.vz * 13) * h; q.x += q.vx * h; q.z += q.vz * h; q.lit = Math.max(0, q.lit - dt); if (q.hop > 0) q.hop = Math.max(0, q.hop - dt * 3.2); }
  }
  snap() { const n = this.c; this.n.forEach((q, i) => { q.x = this.x + offX(i, n); q.z = this.z + offZ(i, n); q.vx = q.vz = 0; }); }
  // with: 갓 잘려서 아직 붙어 있는 짝의 마디도 함께 그린다
  draw(t, mate) {
    const L = mate ? this.n.concat(mate.n) : this.n, u = this.u; let a = 99, b = 99, c = -99, d = -99, i = 0;
    for (const q of L) { if (i > 19) break; const x = q.x - this.x, z = q.z - this.z; u.uN.value[i].set(x, z, 0, 0); const k = q.c == -1 ? GOLD : q.c == -2 ? HARD : COL[q.c % COL.length]; u.uC.value[i].set(k.r, k.g, k.b); a = Math.min(a, x); b = Math.min(b, z); c = Math.max(c, x); d = Math.max(d, z); i++; }
    u.uCnt.value = i; const p = R + .22; u.uBox.value.set(a - p, b - p, c + p, d + p); u.uGlow.value = this.glow; u.uT.value = t; u.uH.value = Math.min(1.5, this.y);
    this.m.position.set(this.x, this.y + .015, this.z); this.m.scale.setScalar(this.s); this.sm.position.set(this.x + this.y * .22, .012, this.z + this.y * .1); this.sm.scale.setScalar(this.s); this.sm.visible = this.y < 2.4 && this.z > -2.9;
  }
  free() { this.m.material.dispose(); this.sm.material.dispose(); this.m.removeFromParent(); this.sm.removeFromParent(); }
}
// 콩은 한꺼번에 그린다
const M4 = new T.Matrix4(), Q0 = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(), INK = new T.Color('#5a2f3c'), INK2 = new T.Color('#3d2a4d'), LIT = new T.Color('#ff5b3a'), CC = new T.Color();
export class Beans {
  constructor(scene, n = 170) {
    const g = new T.SphereGeometry(1, 18, 12), m = new T.MeshLambertMaterial({ color: '#fff' });
    m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'vec3 vv=normalize(vViewPosition);float sp=pow(clamp(dot(normal,normalize(vv+vec3(-.5,.9,.4))),0.,1.),30.);outgoingLight+=vec3(1.,.95,.9)*sp*.55+diffuseColor.rgb*.25;\n#include <opaque_fragment>'); };
    this.m = new T.InstancedMesh(g, m, n); this.m.frustumCulled = false; this.m.renderOrder = 7; this.N = n; this.m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3); scene.add(this.m);
  }
  draw(list) {
    let k = 0; for (const p of list) for (const q of p.n) { if (k >= this.N) break; const l = q.lit > 0 ? 1.3 : 1, hop = q.hop > 0 ? Math.sin(q.hop * Math.PI) * .5 : 0; V.set(p.x + (q.x - p.x) * p.s, p.y + (H * .93 + hop) * p.s, p.z + (q.z - p.z) * p.s); S.set(.158 * l * p.s, .115 * l * p.s, .142 * l * p.s); if (q.hide) S.setScalar(0); this.m.setMatrixAt(k, M4.compose(V, Q0, S)); this.m.setColorAt(k, CC.copy(p.hard ? INK2 : INK).lerp(LIT, q.lit > 0 ? 1 : 0)); k++; }
    this.m.count = k; this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor.needsUpdate = true;
  }
}
