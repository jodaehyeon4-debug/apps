// 하루의 하늘과 빛: 시각에 따라 해가 돌고 밤이 온다
import { T } from './gfx.js';
const K = [ // 시, 위, 가운데, 아래, 해빛, 세기, 둘레빛, 땅빛, 둘레 세기, 밤
  [0, '#0c1238', '#28307c', '#5b57a8', '#b9c8ff', 1.25, '#7f8cf0', '#3a3a78', 1.35, 1], [5, '#141a4a', '#3f3f8e', '#a868a8', '#b9c8ff', 1, '#8f92f0', '#46407a', 1.35, 1], [6.2, '#5a7bd0', '#ffb59a', '#ffe3b0', '#ffd0a0', 1.5, '#ffd8d0', '#a08a7a', 1.4, .35], [7.6, '#4fb0f2', '#b5e6ff', '#fff2d0', '#fff0cc', 2.4, '#d4ecff', '#a4c488', 1.5, 0],
  [12, '#36a2f2', '#a2e0ff', '#f4fbf0', '#fff6e0', 2.7, '#d2ecff', '#a8c987', 1.55, 0], [16.6, '#4aa4ec', '#b9e2f6', '#fff0c4', '#ffefc4', 2.5, '#d8e8ff', '#a8c080', 1.5, 0], [18.2, '#5a64c8', '#ff9a80', '#ffdc92', '#ffb878', 2.1, '#ffd0c4', '#a8806c', 1.4, .3], [19.5, '#242a70', '#7a5aa8', '#e88a8c', '#a8b4ff', .9, '#a4a0f0', '#4a4080', 1.35, .85], [21, '#0c1238', '#28307c', '#5b57a8', '#b9c8ff', 1.25, '#7f8cf0', '#3a3a78', 1.35, 1], [24, '#0c1238', '#28307c', '#5b57a8', '#b9c8ff', 1.25, '#7f8cf0', '#3a3a78', 1.35, 1]
].map(r => r.map((v, i) => typeof v == 'string' ? new T.Color(v) : v));
export class Sky {
  constructor(scene, { shadow = 1536, R = 17 } = {}) {
    const u = this.u = { a: { value: new T.Color() }, b: { value: new T.Color() }, c: { value: new T.Color() }, n: { value: 0 }, s: { value: new T.Vector3() }, sc: { value: new T.Color() }, tm: { value: 0 } };
    this.dome = new T.Mesh(new T.SphereGeometry(170, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: u, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 d;uniform vec3 a,b,c,s,sc;uniform float n,tm;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){vec3 v=normalize(d);vec3 q=v.y>.1?mix(b,a,min(1.,(v.y-.1)/.6)):mix(c,b,clamp((v.y+.14)/.24,0.,1.));float k=dot(v,normalize(s));q+=sc*(smoothstep(.9965,.9975,k)*.9+pow(max(k,0.),40.)*.22);
      vec3 g=floor(v*70.);float r=h(g);if(r>.985){vec3 f=fract(v*70.)-.5;q+=n*smoothstep(.35,.05,length(f))*(.6+.4*sin(tm*2.+r*900.));}gl_FragColor=vec4(q,1.);
      #include <colorspace_fragment>
      }` })); this.dome.renderOrder = -9; scene.add(this.dome);
    scene.fog = new T.Fog('#fff', 50, 150); this.hemi = new T.HemisphereLight('#fff', '#888', 1.5); scene.add(this.hemi);
    const s = this.sun = new T.DirectionalLight('#fff', 2); s.castShadow = true; s.shadow.mapSize.set(shadow, shadow); s.shadow.bias = -.0006; s.shadow.normalBias = .04; this.scene = scene; scene.add(s, s.target); this.size(R); this.at(0, 0); this.off = new T.Vector3(-14, 26, 13); this.night = 0;
  }
  size(r) { const c = this.sun.shadow.camera; if (c.right == r) return; c.near = 1; c.far = 90; c.left = c.bottom = -r; c.right = c.top = r; c.updateProjectionMatrix(); }
  at(x, z) { this.x = Math.round(x * 2) / 2; this.z = Math.round(z * 2) / 2; }
  set(t) {
    const h = t / 60 % 24; let i = 0; while (h >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], k = (h - A[0]) / (B[0] - A[0]), L = j => A[j] + (B[j] - A[j]) * k, C = (o, j) => o.copy(A[j]).lerp(B[j], k), u = this.u;
    C(u.a.value, 1); C(u.b.value, 2); C(u.c.value, 3); C(this.sun.color, 4); this.sun.intensity = L(5); C(this.hemi.color, 6); C(this.hemi.groundColor, 7); this.hemi.intensity = L(8); this.night = u.n.value = L(9); this.scene.fog.color.copy(u.b.value);
    // 해는 동쪽(오른쪽)에서 떠서 서쪽으로 진다. 밤에는 달빛
    const day = h > 5.6 && h < 19, a = day ? (h - 5.6) / 13.4 : ((h - 19 + 24) % 24) / 10.6, q = a * Math.PI, o = this.off; o.set(Math.cos(q) * 22, 9 + Math.sin(q) * 19, 11 + Math.sin(q) * 3); const e = Math.min(1, a * 14, (1 - a) * 14); this.sun.intensity *= .25 + .75 * e;
    u.s.value.copy(o).setZ(-30); u.sc.value.copy(this.sun.color).multiplyScalar(day ? 1 : .8);
  }
  // 시계판에서는 발아래도 하늘이다
  floor() { const u = this.u; u.c.value.copy(u.b.value).lerp(u.a.value, .55); this.scene.fog.color.copy(u.c.value); this.scene.fog.near = 90; this.scene.fog.far = 260; }
  tick(now) { this.u.tm.value = now; const s = this.sun; s.position.set(this.x + this.off.x, this.off.y, this.z + this.off.z); s.target.position.set(this.x, 0, this.z); }
}
