// 달밤의 떡집: 하늘, 배고픈 달님, 언덕, 계산대, 떡판, 시루, 등불
import { T, merge, mesh, mat, matGlow, sph, cyl, cone, box, tor, lathe, scatter, Puffs, sunSize } from './gfx.js';
const PI = Math.PI;
export const SEAT = [-3.5, 0, 3.5], SEATZ = -5.1, FLOOR = -.35;
function skyDome(scene) {
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { uT: { value: 0 }, uF: { value: 0 }, uA: { value: new T.Color() }, uB: { value: new T.Color() }, uD: { value: new T.Color() } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 p;uniform float uT,uF;uniform vec3 uA,uB,uD;
   float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
   void main(){vec3 d=normalize(p);float y=d.y;vec3 c=mix(uA,uB,smoothstep(-.06,.10,y));c=mix(c,uD,smoothstep(.06,.34,y));c=mix(c,c+vec3(.30,.18,.02),uF*.7);
   vec2 q=vec2(atan(d.x,-d.z)*26.,y*34.),i=floor(q),f=fract(q)-.5;float r=h(i);vec2 o=(vec2(h(i+3.),h(i+7.))-.5)*.7;float s=step(.80,r)*smoothstep(.11,.0,length(f-o)*(1.+r))*(.55+.45*sin(uT*(1.+r*2.)+r*40.))*smoothstep(-.02,.10,y);c+=vec3(1.,.95,.8)*s;gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   }` });
  const o = new T.Mesh(new T.SphereGeometry(120, 32, 20), m); o.renderOrder = -10; scene.add(o); return m;
}
// 달님: 차오르는 정도(0~1)와 표정을 셰이더로 그린다
export const MOON = `
 float el(vec2 p,vec2 r){return(length(p/r)-1.)*min(r.x,r.y);}
 vec4 moon(vec2 p,float ph,float hap,float t,float px){float r=length(p),a=clamp((1.-r)/px+.5,0.,1.);
  // 왼쪽은 그늘, 오른쪽부터 차오른다. 배고픈 달도 얼굴은 보이게 그늘에 색을 둔다
  float yy=sqrt(max(0.,1.-p.y*p.y)),e=(1.-2.*ph)*yy,li=smoothstep(-.035,.035,p.x-e);if(ph>.985)li=1.;
  vec3 lit=mix(vec3(1.,.93,.66),vec3(1.,.80,.42),smoothstep(-.2,1.1,length(p-vec2(-.3,.4)))),dk=vec3(.40,.35,.62);
  float cr=smoothstep(.02,-.02,el(p-vec2(.55,.52),vec2(.15,.12)))+smoothstep(.02,-.02,el(p-vec2(-.58,-.5),vec2(.13,.1)))+smoothstep(.02,-.02,el(p-vec2(.62,-.42),vec2(.09,.07)));lit*=1.-.07*cr;dk*=1.-.10*cr;
  vec3 c=mix(dk,lit,li);float ink=0.;vec2 q=vec2(abs(p.x),p.y);
  float bl=1.-smoothstep(.0,.17,length((q-vec2(.45,-.10))*vec2(1.,1.4)));c=mix(c,vec3(.98,.52,.50),bl*(.25+.5*hap));
  float blink=step(.965,fract(t*.21));vec2 ec=q-vec2(.27,.08);
  if(hap>.5){float k=abs(length(ec+vec2(0.,.05))-.085);ink=(1.-smoothstep(.018,.018+px*1.5,k))*step(-.05,ec.y);}else ink=1.-smoothstep(0.,px*1.5,el(ec,vec2(.055,mix(.085,.012,blink))));
  vec2 m=p-vec2(0.,-.13);float mo;if(hap>.5){mo=max(length(m)-.13,m.y);float f=1.-smoothstep(0.,px*1.5,mo);c=mix(c,vec3(.72,.25,.28),f);c=mix(c,vec3(1.,.55,.55),f*(1.-smoothstep(0.,.02,length(m+vec2(0.,.12))-.07)));}
  else{float k=abs(length(m+vec2(0.,mix(.10,-.02,hap*2.)))-.075);ink=max(ink,(1.-smoothstep(.016,.016+px*1.5,k))*step(-.06,m.y+mix(.10,-.02,hap*2.)));}
  c=mix(c,vec3(.24,.15,.22),ink);return vec4(c,a);}`;
// 철마다 다른 밤: 하늘 셋(아래, 가운데, 위), 풀빛, 나뭇잎빛, 안개, 날리는 것
export const MOOD = {
  spring: { h: '#ffc4e0', a: '#f7a9b8', b: '#8a6fc4', d: '#2f2f7c', g: ['#7cc47a', .35], t: ['#ffa9c8', .72], f: '#8b6fb4', w: 'petal' },
  summer: { h: '#8fd8d8', a: '#5fc0b8', b: '#2f5f9c', d: '#13245c', g: ['#3f9a6a', .35], t: ['#4fae5a', .3], f: '#3f6f98', w: 'fly' },
  autumn: { h: '#ffb09a', a: '#ffb06a', b: '#a8568a', d: '#3a2560', g: ['#c79a4a', .62], t: ['#ff8a35', .82], f: '#9a5f7c', w: 'leaf' },
  winter: { h: ['#e8f0ff', 1.9], a: '#d6e2fb', b: '#7d8fd0', d: '#26346e', g: ['#eaf2ff', .9], t: ['#cfe4f2', .66], f: '#8f9fd0', w: 'snow' },
  full: { h: '#ffffff', a: '#ffcf8a', b: '#7a58b8', d: '#251f66', g: ['#5fa880', .2], t: ['#6fbf6a', .2], f: '#7a62a8', w: 'gold' },
  tiger: { h: '#ff9f8a', a: '#ff8a5a', b: '#8f3a62', d: '#2a153f', g: ['#8a7a4a', .5], t: ['#7a5a3a', .45], f: '#7a3f58', w: 'leaf' },
  goblin: { h: '#9fd8d0', a: '#8fe0c0', b: '#4a4a9c', d: '#1a1440', g: ['#3f7a80', .55], t: ['#5a5fa8', .6], f: '#45508f', w: 'wisp' },
};
const AIR = { petal: ['#ffc4d8', '#ffe3ec', '#ff9fc0'], leaf: ['#ff8a35', '#ffc04a', '#d9533a'], snow: ['#ffffff', '#eef6ff'], fly: ['#e8ff7a'], gold: ['#ffe08a', '#fff4c8'], wisp: ['#9affd8', '#b8a8ff'] };
function tintMat() { const u = { uTg: { value: new T.Color() }, uTk: { value: 0 } }, m = new T.MeshLambertMaterial({ vertexColors: true }); m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uTg;uniform float uTk;').replace('#include <color_fragment>', '#include <color_fragment>\n{vec3 q=diffuseColor.rgb;float g=smoothstep(.0,.06,q.g-max(q.r,q.b*.92)),l=dot(q,vec3(.3,.6,.1));diffuseColor.rgb=mix(q,uTg*(.42+l*1.75),uTk*g);}'); }; m.userData.u = u; return m; }
function makeMoon(scene) {
  const u = { ph: { value: .1 }, hap: { value: 0 }, uT: { value: 0 }, gl: { value: 0 } }, vs = 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: u, vertexShader: vs, fragmentShader: `varying vec2 v;uniform float ph,hap,uT,gl;${MOON}
   void main(){vec2 p=v*1.9;float r=length(p);vec4 c=moon(p,ph,hap,uT,fwidth(p.x));float ha=exp(-max(0.,r-1.)*3.4)*(.16+.42*ph+.4*gl)*smoothstep(1.9,1.2,r);vec3 h=vec3(1.,.82,.52);gl_FragColor=vec4(mix(h,c.rgb,c.a),max(c.a,ha));
   #include <colorspace_fragment>
   }` })); m.position.set(6.2, 3.7, -31); m.scale.setScalar(6.8); m.renderOrder = -8; scene.add(m); return { m, u };
}
const hills = [[-20, -40, 22, '#4b4486', '#6a5aa0'], [14, -42, 26, '#453f80', '#6f5ea6'], [-4, -34, 15, '#3f4a86', '#5f74a0'], [26, -34, 16, '#3c4580', '#5a6f9c'], [-27, -30, 15, '#37507f', '#558a90']];
function wood(w = 1024, h = 512, base = '#d9a066', dark = '#b9793f') { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, w, h); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let k = 0; k < 4; k++) { x.fillStyle = k % 2 ? 'rgba(255,220,160,.10)' : 'rgba(120,60,20,.07)'; x.fillRect(0, k * h / 4, w, h / 4); } x.lineCap = 'round'; for (let i = 0; i < 150; i++) { const y = r() * h, a = 2 + r() * 7, f = 1 + r() * 2; x.strokeStyle = r() < .3 ? 'rgba(255,225,170,.16)' : `rgba(140,78,32,${.05 + r() * .13})`; x.lineWidth = 1 + r() * 2.4; x.beginPath(); for (let u = 0; u <= w; u += 32) x.lineTo(u, y + Math.sin(u / w * 6.28 * f + i) * a); x.stroke(); } for (let i = 0; i < 4; i++) { const X = r() * w, Y = r() * h; for (let q = 5; q > 0; q--) { x.strokeStyle = `rgba(130,70,30,${.12 + q * .02})`; x.lineWidth = 2; x.beginPath(); x.ellipse(X, Y, q * 9, q * 4, 0, 0, 7); x.stroke(); } } for (let k = 1; k < 4; k++) { x.fillStyle = 'rgba(100,50,20,.35)'; x.fillRect(0, k * h / 4 - 1.5, w, 3); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = T.RepeatWrapping; return t; }
function lantern(c, x, y, z) { const g = new T.Group(); g.add(mesh([[cyl(.1, .1, .07), '#5a3a2a', { p: [0, .36, 0] }], [cyl(.1, .1, .07), '#5a3a2a', { p: [0, -.36, 0] }], [cyl(.012, .012, .5, 6), '#5a3a2a', { p: [0, .6, 0] }], [cyl(.03, .008, .34, 8), '#ffd34d', { p: [0, -.56, 0] }]], mat, 0)); const b = new T.Mesh(merge([[sph(.33, 20, 14), c, { s: [1, 1.02, 1], c2: '#ffe9b0' }], ...[0, 1, 2, 3, 4, 5].map(i => [tor(.333, .008), '#fff4cf', { r: [0, i * PI / 6, 0] }])]), new T.MeshBasicMaterial({ vertexColors: true, fog: false })); g.add(b); g.position.set(x, y, z); return g; }
export class World {
  constructor(cv, lo) {
    const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); this.lo = lo; r.setPixelRatio(Math.min(devicePixelRatio || 1, lo ? 1 : 1.6)); r.shadowMap.enabled = !lo; r.shadowMap.type = T.PCFSoftShadowMap;
    const s = this.s = new T.Scene(); this.c = new T.PerspectiveCamera(48, 1.6, .1, 200); this.t = 0; this.shake = 0; this.fever = 0;
    this.sky = skyDome(s); this.moon = makeMoon(s); s.fog = new T.Fog('#7a62a8', 24, 78);
    s.add(new T.HemisphereLight('#c9c6ff', '#9a6a5c', 1.75)); const sun = this.sun = new T.DirectionalLight('#ffe9c8', 2.1); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; sun.shadow.camera.near = 1; sun.shadow.camera.far = 70; s.add(sun, sun.target); sunSize(sun, 11, 0, -3);
    const P = [[box(90, 1, 60, .3), '#5d9a78', { p: [0, FLOOR - .5, -34.2], c2: '#6fae80' }]]; const HP = []; for (const [x, z, R, a, b] of hills) HP.push([sph(1, 28, 16), a, { p: [x, -R * .55, z], s: [R, R, R * .5], c2: b }]);
    this.hm = new T.MeshLambertMaterial({ vertexColors: true }); const hl = mesh(HP, this.hm, 0); hl.receiveShadow = false; s.add(hl);
    P.push([sph(1, 24, 14), '#4d8f78', { p: [-13, -3.4, -19], s: [9, 6, 6], c2: '#7cc08a' }], [sph(1, 24, 14), '#4a8a76', { p: [15, -4.4, -20], s: [11, 6.4, 6], c2: '#74b888' }]);
    // 오솔길
    for (let i = 0; i < 13; i++) P.push([cyl(1, 1, .06, 14), i % 2 ? '#e3c79a' : '#d8b888', { p: [Math.sin(i * .5) * .5 * Math.min(1, i / 4), FLOOR + .01 + (i % 2) * .012, -6.4 - i * 1.7], s: [1.5 - i * .035, 1, 1.05] }]); this.gm = tintMat(); this.tm = tintMat(); const ground = mesh(P, this.gm, 0); s.add(ground);
    const trees = scatter(['pine', 'tree', 'pine'], 44, r => { const sd = r() < .5 ? -1 : 1, z = -10 - r() * 20; return [sd * (4.6 + r() * 14 - z * .12), FLOOR - .05, z, .9 + r() * .8]; }, 11); trees.material = this.tm; s.add(trees); const fl = this.fl = scatter(['flower', 'flower', 'mush'], 34, r => { const x = (r() < .5 ? -1 : 1) * (2.2 + r() * 12); return [x, FLOOR, -6.6 - r() * 9, .55 + r() * .35]; }, 5); fl.castShadow = false; s.add(fl);
    // 계산대와 떡판
    const w = wood(), wm = new T.MeshLambertMaterial({ map: w }), slab = new T.Mesh(box(12.4, .5, 5.3, .16), wm); slab.position.set(0, -.25, .15); slab.receiveShadow = true; s.add(slab); { const p = slab.geometry.attributes.position, uv = slab.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 12.4 + .5, p.getZ(i) / 5.3 + .5); }
    s.add(mesh([[box(40, 1, 9, .1), '#7a3f3a', { p: [0, -1.0, 1.2], c2: '#a9594a' }], [box(34, .62, 1.15, .14), '#b5533f', { p: [0, .02, -3.35], c2: '#d9705a' }], [box(34, .12, 1.32, .05), '#f3dcae', { p: [0, .36, -3.35] }], ...Array.from({ length: 23 }, (_, i) => [sph(.16, 12, 8), ['#ffd34d', '#8fd0c0', '#ff9aa8'][i % 3], { p: [-9.9 + i * .9, .04, -2.79], s: [1, 1, .3] }])]));
    // 손님 앞 접시
    this.plates = SEAT.map(x => { const o = mesh([[lathe([[0, .03], [.52, .03], [.74, .12], [.78, .15], [.74, .16], [.5, .08], [0, .07]]), '#fffaf0', {}], [tor(.66, .018), '#6fa8d8', { p: [0, .125, 0], r: [PI / 2, 0, 0] }]]); o.position.set(x, .42, -3.3); s.add(o); return o; });
    // 시루와 절구
    this.pot = mesh([[cyl(.95, 1.1, .5, 26), '#6b4a52', { p: [0, .25, 0], c2: '#84606a' }], [lathe([[0, .5], [.72, .5], [1.02, .9], [1.08, 1.4], [1.0, 1.72], [1.1, 1.8], [.95, 1.82], [.88, 1.5], [0, 1.45]]), '#a5654a', { c2: '#c98a63' }], [tor(1.06, .05), '#8c4f3a', { p: [0, 1.25, 0], r: [PI / 2, 0, 0] }], [sph(.9, 24, 12), '#fff3dc', { p: [0, 1.5, 0], s: [1, .32, 1] }], [box(.4, .16, .2, .06), '#8c4f3a', { p: [1.12, 1.1, 0] }], [box(.4, .16, .2, .06), '#8c4f3a', { p: [-1.12, 1.1, 0] }]]); this.pot.position.set(-7.7, -.5, -.4); s.add(this.pot);
    const mor = mesh([[lathe([[0, 0], [.75, 0], [.6, .25], [.55, .5], [.85, 1.0], [.95, 1.4], [.86, 1.42], [.6, 1.0], [0, .85]]), '#9d8f98', { c2: '#cfc4c8' }], [cyl(.09, .09, 1.9), '#c98f58', { p: [.35, 1.7, 0], r: [0, 0, -.35] }], [cyl(.2, .22, .6), '#b57c48', { p: [.05, .95, 0], r: [0, 0, -.35] }]]); mor.position.set(7.9, -.5, -.5); s.add(mor);
    // 청사초롱 줄
    this.lan = []; const rope = [], LC = ['#ff6f61', '#4aa3df', '#ffb13b', '#ff6f61', '#59b98a', '#ffb13b', '#ff6f61']; for (let i = 0; i < 7; i++) { const x = (i - 3) * 3.6, y = 4.15 - .5 * (1 - (x / 11) ** 2), l = lantern(LC[i], x, y, -6.6); l.scale.setScalar(.95); this.lan.push(l); s.add(l); } for (let i = 0; i < 24; i++) { const x = -11.5 + i, y = 5.0 - .5 * (1 - (x / 11) ** 2); rope.push([cyl(.02, .02, 1.06, 5), '#5a3a2a', { p: [x, y, -6.6], r: [0, 0, PI / 2 + (x / 11) * .09] }]); } s.add(mesh(rope, mat, 0));
    s.add(mesh([[cyl(.14, .17, 7, 12), '#8a4b38', { p: [-10.4, 2.4, -6.7], c2: '#b5694c' }], [cyl(.14, .17, 7, 12), '#8a4b38', { p: [10.4, 2.4, -6.7], c2: '#b5694c' }]]));
    { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, '#fff'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const tx = new T.CanvasTexture(c); this.mist = Array.from({ length: 6 }, () => { const m = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, fog: false })); m.renderOrder = 9; s.add(m); return m; }); }
    this.puffs = new Puffs(s, 200); r.shadowMap.autoUpdate = false; this.nf = 0;
    // 날리는 꽃잎, 반딧불, 단풍, 눈
    { const N = this.lo ? 50 : 110, g = this.ag = new T.BufferGeometry(); this.ap = new Float32Array(N * 3); this.ac = new Float32Array(N * 3); this.as = Array.from({ length: N }, () => Math.random()); for (let i = 0; i < N; i++) this.ap.set([(Math.random() - .5) * 26, Math.random() * 10, -4.5 - Math.random() * 15], i * 3); g.setAttribute('position', new T.BufferAttribute(this.ap, 3)); g.setAttribute('color', new T.BufferAttribute(this.ac, 3)); this.am = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uK: { value: 0 }, uP: { value: 1 } }, vertexShader: 'attribute vec3 color;varying vec3 c;varying float id;uniform float uP,uK;void main(){c=color;id=fract(sin(float(gl_VertexID)*12.9)*4375.);vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=uP*(uK>.5?.30:.21)*(.7+.6*id)/-q.z;gl_Position=projectionMatrix*q;}', fragmentShader: `varying vec3 c;varying float id;uniform float uT,uK;void main(){vec2 p=gl_PointCoord*2.-1.;float a=uT*(1.+id)+id*6.28,s=sin(a),k=cos(a);float al;if(uK>.5){float d=length(p);al=(exp(-d*d*5.)+smoothstep(.32,.12,d))*(.45+.55*sin(uT*2.+id*40.))*smoothstep(1.,.7,d);}else if(uK<-.5)al=smoothstep(1.,.6,length(p))*.9;else{p=mat2(k,s,-s,k)*p;al=smoothstep(1.,.85,length(p*vec2(1.,1.9+.7*s)));}if(al<.02)discard;gl_FragColor=vec4(c,al);
      #include <colorspace_fragment>
      }` }); this.air = new T.Points(g, this.am); this.air.frustumCulled = false; this.air.renderOrder = 3; s.add(this.air); } this.mood('spring', 1); this.size();
  }
  size() { const W = innerWidth, H = innerHeight, a = W / H; this.r.setSize(W, H, false); const c = this.c; c.aspect = a; const hw = 5.95 / 10.05; let v = 2 * Math.atan(Math.max(Math.tan(24 * PI / 180), hw / a)) * 180 / PI; c.fov = Math.min(80, v); c.position.set(0, 7.6, 9.4); this.pitch = 24 + Math.max(0, (c.fov - 48) * .1); c.rotation.set(-this.pitch * PI / 180, 0, 0); c.updateProjectionMatrix(); this.base = c.position.clone(); c.updateMatrixWorld(); this.bx = Math.min(5.65, this.ray(innerWidth, this.project(0, 0, .3)[1], 0)[0] - .1); }
  mood(k, now) { const m = MOOD[k]; if (!m || this.mk == k) return; this.mk = k; const C = c => new T.Color(c); this.to = { h: m.h.length == 2 ? C(m.h[0]).multiplyScalar(m.h[1]) : C(m.h).multiplyScalar(1.25), a: C(m.a), b: C(m.b), d: C(m.d), f: C(m.f), g: C(m.g[0]), gk: m.g[1], t: C(m.t[0]), tk: m.t[1] }; this.aw = m.w; this.fl.visible = k != 'winter'; const l = AIR[m.w].map(C); for (let i = 0; i < this.as.length; i++) { const c = l[i % l.length]; this.ac.set([c.r, c.g, c.b], i * 3); } this.ag.attributes.color.needsUpdate = true; this.am.uniforms.uK.value = { fly: 1, gold: 1, wisp: 1, snow: -1 }[m.w] || 0; this.blend(now ? 1 : .02); }
  blend(k) { const t = this.to, u = this.sky.uniforms; u.uA.value.lerp(t.a, k); u.uB.value.lerp(t.b, k); u.uD.value.lerp(t.d, k); this.s.fog.color.lerp(t.f, k); this.hm.color.lerp(t.h, k); for (const [m, c, a] of [[this.gm, t.g, t.gk], [this.tm, t.t, t.tk]]) { const q = m.userData.u; q.uTg.value.lerp(c, k); q.uTk.value += (a - q.uTk.value) * k; } }
  wind(dt) { const P = this.ap, w = this.aw, t = this.t, glow = this.am.uniforms.uK.value > .5; for (let i = 0; i < this.as.length; i++) { const j = i * 3, r = this.as[i]; if (glow) { P[j] += Math.sin(t * .7 + r * 40) * dt * .6; P[j + 1] += (w == 'gold' ? .5 + r * .5 : Math.cos(t * .9 + r * 30) * .35) * dt; } else { P[j] += (.35 + r * .5 + Math.sin(t * 1.3 + r * 30) * .7) * dt * (w == 'snow' ? .6 : 1); P[j + 1] -= (.5 + r * .7) * dt; } if (P[j + 1] < -.3) P[j + 1] = 10; if (P[j + 1] > 10.2) P[j + 1] = 0; if (P[j] > 14) P[j] = -14; if (P[j] < -14) P[j] = 14; } this.ag.attributes.position.needsUpdate = true; const u = this.am.uniforms; u.uT.value = t; u.uP.value = this.r.domElement.height * 1.12; }
  project(x, y, z) { const v = new T.Vector3(x, y, z).project(this.c); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }
  ray(px, py, y) { const v = new T.Vector3(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2, .5).unproject(this.c).sub(this.c.position); if (v.y > -.001) return [this.c.position.x + v.x * 60, -40]; const k = (y - this.c.position.y) / v.y; return [this.c.position.x + v.x * k, this.c.position.z + v.z * k]; }
  tick(dt) {
    this.t += dt; const t = this.t; this.blend(Math.min(1, dt * 1.8)); this.wind(dt); this.sky.uniforms.uT.value = t; this.sky.uniforms.uF.value += (this.fever - this.sky.uniforms.uF.value) * Math.min(1, dt * 4); const u = this.moon.u; u.uT.value = t; u.gl.value += (this.fever - u.gl.value) * Math.min(1, dt * 4); this.moon.m.rotation.z = Math.sin(t * .6) * .05;
    this.lan.forEach((l, i) => { l.rotation.z = Math.sin(t * 1.1 + i) * .07; }); this.mist.forEach((m, i) => { const k = (t * .28 + i / this.mist.length) % 1; m.position.set(-7.7 + Math.sin(i * 2.4 + t * .5) * .45, 1.1 + k * 2.6, -.4); m.scale.setScalar(1.1 + k * 1.7); m.material.opacity = Math.sin(k * PI) * .34; });
    this.puffs.tick(dt); const c = this.c; if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt * 1.8); const k = this.shake * .22; c.position.set(this.base.x + (Math.random() - .5) * k, this.base.y + (Math.random() - .5) * k, this.base.z); } else c.position.copy(this.base);
  }
  render() { if (this.nf++ % 2 == 0) this.r.shadowMap.needsUpdate = true; this.r.render(this.s, this.c); }
}
