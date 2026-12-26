// 하루의 하늘과 빛: 시각에 따라 해가 돌고 밤이 온다
import { T } from './gfx.js';
const K = [ // 시, 위, 가운데, 아래, 해빛, 세기, 둘레빛, 땅빛, 둘레 세기, 밤
  [0, '#0d1626', '#22384a', '#4a5a66', '#b4c6e0', 1.25, '#7088a8', '#34364a', 1.35, 1], [5, '#16243a', '#3a4c62', '#94727a', '#b4c6e0', 1, '#8090ac', '#40404e', 1.35, 1], [6.2, '#5f7f96', '#e6b48c', '#f5dcae', '#ffcb94', 1.7, '#e6d0c0', '#8a7258', 1.35, .35], [7.6, '#6f9fb0', '#c6d6cc', '#f6e6c2', '#ffe6b8', 2.5, '#dce6e0', '#a89a68', 1.4, 0],
  [12, '#5f98ae', '#b8d2cc', '#f0ead2', '#fff0d4', 2.8, '#d8e6e4', '#a89a68', 1.4, 0], [16.2, '#6a98a6', '#d6d2b4', '#f8dfae', '#ffdfa4', 2.7, '#dfe0d4', '#a08c5c', 1.35, 0], [18, '#4a6478', '#e29a66', '#fbd592', '#ffb06a', 2.5, '#dcc0ae', '#84644c', 1.3, .3], [19.5, '#1c2c40', '#6a5a68', '#d08a66', '#a8b4d4', 1, '#8c94b0', '#46424e', 1.35, .85], [21, '#0d1626', '#22384a', '#4a5a66', '#b4c6e0', 1.25, '#7088a8', '#34364a', 1.35, 1], [24, '#0d1626', '#22384a', '#4a5a66', '#b4c6e0', 1.25, '#7088a8', '#34364a', 1.35, 1]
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
