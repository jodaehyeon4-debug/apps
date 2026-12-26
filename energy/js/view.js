// 계산 결과를 눈에 보이게 그린다. 여기서는 아무것도 지어내지 않고 sim.js의 값만 읽는다.
import { T, C, clamp, lerp, sun as mkSun, woodTex, tree, kid, kite, boat, house, windmill, tufts, scatter, bake, mesh, group, rnd, cat } from './kit.js';
import { NX, NY, DX, SOIL, KINDS } from './sim.js';
export { T, C, clamp, lerp };
const $ = s => document.querySelector(s), D = 5.4, DEEP = 1.75, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const COLD = '#2f6df0', HOT = '#ff3d14';
// 차가움(파랑) → 그대로(투명) → 뜨거움(노랑, 주황, 빨강). 한 가지 눈금만 쓴다.
const RAMP = [[-1, '#1840c8'], [-.45, '#3f8cff'], [0, '#e9eef0'], [.28, '#ffd23c'], [.6, '#ff7a1c'], [1, '#e3170a']].map(([a, c]) => [a, C(c)]);
export const ramp = (k, out = C('#fff')) => { k = clamp(k, -1, 1); for (let i = 1; i < RAMP.length; i++) if (k <= RAMP[i][0]) return out.copy(RAMP[i - 1][1]).lerp(RAMP[i][1], (k - RAMP[i - 1][0]) / (RAMP[i][0] - RAMP[i - 1][0])); return out; };
export const heat = d => d > 0 ? d / (d + 14) * 1.5 : d / 14; // 도 차이를 색 눈금으로
const TOP = { sand: '#efd394', grass: '#76905a', wood: '#4c8a3f', water: '#2a9fc4', snow: '#f7fbff', road: '#5d646b' }, SIDE = { sand: '#d8b373', grass: '#8a5f3d', wood: '#75502f', water: '#1b7fa8', snow: '#dfeaf2', road: '#6f5a48' };

export class View {
  constructor(sky) {
    this.sky = sky; const r = this.r = new T.WebGLRenderer({ canvas: $('#gl'), antialias: true, alpha: true, powerPreference: 'high-performance' }); r.setClearColor(0, 0); r.shadowMap.enabled = true; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.type = T.PCFSoftShadowMap;
    this.pr = Math.min(devicePixelRatio || 1, 1.5); this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(22, 1, 1, 200); this.on = { heat: true, air: true, ray: true, out: false, vap: false }; this.time = 0;
    this.hemi = new T.HemisphereLight('#dcf1ff', '#cbb793', 1.7); this.dir = new T.DirectionalLight('#fff3d6', 2.3); this.dir.castShadow = true; this.dir.shadow.mapSize.set(1024, 1024); this.dir.shadow.bias = -.001; this.dir.shadow.normalBias = .05; Object.assign(this.dir.shadow.camera, { left: -12, right: 12, top: 9, bottom: -5, near: 1, far: 60 });
    this.scene.add(this.hemi, this.dir, this.dir.target); this.studio(); this.sun = mkSun(); this.moon = mesh(new T.SphereGeometry(.6, 24, 16), new T.MeshBasicMaterial({ color: '#eef3ff' })); this.moon.castShadow = false; this.scene.add(this.sun, this.moon); this.ang = .5;
    this.ground(); this.air(); this.clouds(); this.streaks(); this.props = new T.Group(); this.scene.add(this.props); addEventListener('resize', () => this.size()); this.size();
  }
  // 과학관 전시대: 나무 탁자 위에 모형이 놓이고, 날씨 실험 뒤에는 하늘 그림판이 선다
  studio() {
    const S = this.scene, room = new T.Scene(), add = (c, k, w, h, d, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: C(c).multiplyScalar(k), side: T.BackSide })); m.position.set(x, y, z); room.add(m); return m; };
    add('#7d8c88', .55, 30, 20, 30, 0, 0, 0); for (const [c, k, w, h, d, x, y, z] of [['#fff1d8', 9, 10, .4, 7, -5, 9.4, 3], ['#cfe6ff', 3.5, .4, 9, 12, 14, 1, 4], ['#ffd9a8', 2.5, 12, 5, .4, 0, 2, 14], ['#6b4a33', .8, 30, .4, 30, 0, -9.6, 0]]) add(c, k, w, h, d, x, y, z).material.side = T.FrontSide;
    const pm = new T.PMREMGenerator(this.r); S.environment = pm.fromScene(room, .04).texture; pm.dispose();
    const w = woodTex(); w.repeat.set(5, 3); const t = new T.Mesh(new T.PlaneGeometry(110, 38), new T.MeshStandardMaterial({ map: w, color: '#8d6f5b', roughness: .62 })); t.rotation.x = -Math.PI / 2; t.position.set(0, -2.045, 5); t.receiveShadow = true; S.add(t);
    const sh = new T.Mesh(new T.PlaneGeometry(26, 10.5), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q;void main(){q=(uv-.5)*vec2(26.,10.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;void main(){vec2 d=max(abs(q)-vec2(9.9,2.6),0.);gl_FragColor=vec4(.07,.035,.02,.72*pow(max(0.,1.-length(d)/2.4),2.2));}' })); sh.rotation.x = -Math.PI / 2; sh.position.y = -2.03; this.foot = sh; S.add(sh);
    this.sky2 = { a: { value: C('#4fb3e3') }, b: { value: C('#cdeefb') } }; const p = new T.Mesh(new T.PlaneGeometry(23.6, 11.7), new T.ShaderMaterial({ uniforms: this.sky2, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.12,1.,q.y)),1.);}' })), fr = new T.MeshStandardMaterial({ color: '#5a3a26', roughness: .6 }), bar = (w, h, x, y) => { const m = new T.Mesh(new T.BoxGeometry(w, h, .34), fr); m.position.set(x, y, .02); m.castShadow = true; return m; };
    const bd = this.board = group(p, bar(24.2, .3, 0, 5.98), bar(.3, 12, -11.95, 0), bar(.3, 12, 11.95, 0)); bd.position.set(0, 3.85, -3.75); S.add(bd);
  }
  size() {
    const el = $('#stage'), w = this.w = el.clientWidth || 1, h = this.h = el.clientHeight || 1; this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); this.cam.aspect = w / h;
    el.style.setProperty('--hd', ($('#top').offsetHeight + 4) + 'px'); const hm = el.classList.contains('home'), top = hm ? 14 : ($('#top').offsetHeight || 60) + (w <= 700 ? Math.max($('#loupe').offsetHeight, $('#chart').offsetHeight) : 0), bot = hm ? $('#home').offsetHeight + 6 : $('#dock').offsetHeight || 70, free = Math.max(el.classList.contains('table') ? 70 : 150, h - top - bot), f = Math.tan(this.cam.fov * Math.PI / 360), side = w > 1000 ? 1.12 : 1.02;
    // 작업대는 실험마다 필요한 높이(fit)만큼만 담아 되도록 크게 보여 준다. 오른쪽 돋보기 자리는 비워 둔다.
    const [lo, hi] = this.isBench && this.fit || [-2, 9.5], lp = this.isBench && w > 700 && !$('#loupe').hidden ? $('#loupe').offsetWidth + 22 : 0, wide = (w - lp) / w;
    const dist = Math.max((hi - lo) / (2 * f) * h / free, 20.6 * (lp ? 1.03 : side) / (2 * f * w / h * wide)) + D / 2, half = 10.3 * h / (2 * f * (dist - D / 2)), ox = !this.isBench && w > 1000 ? 22 : lp ? Math.max(0, w / 2 + half - (w - lp)) : 0;
    const go = [dist, (lo + hi) / 2, ox, (bot - top) / 2], key = [w, h, hm, this.isBench, lo, hi, !!lp].join(); this.goal = go; if (key !== this.key || calm || !this.eye) { this.key = key; this.eye = [...go]; } this.aim(); this.k = clamp(Math.min(w / 1150, h / 600), .6, 1.3);
  }
  aim() { const [d, y, ox, oy] = this.eye, w = this.w, h = this.h; this.dist = d; this.cam.position.set(0, y + d * .085, d); this.cam.lookAt(0, y, 0); this.cam.setViewOffset(w, h, ox, oy, w, h); this.cam.updateMatrixWorld(); }
  // 아래 단추가 나타나거나 사라질 때 화면이 툭 튀지 않고 부드럽게 옮겨 간다
  ease(dt) { const e = this.eye, g = this.goal; if (e.every((v, i) => Math.abs(v - g[i]) < .01)) return; const k = 1 - Math.exp(-dt * 7); g.forEach((v, i) => e[i] = Math.abs(v - e[i]) < .02 ? v : lerp(e[i], v, k)); this.aim(); }
  screen(x, y, z = 2.4) { const p = new T.Vector3(x, y, z).project(this.cam); return [(p.x + 1) / 2 * this.w, (1 - p.y) / 2 * this.h]; }
  world(sx, sy, z = 2.4) { const o = this.cam.position, d = new T.Vector3(sx / this.w * 2 - 1, 1 - sy / this.h * 2, .5).unproject(this.cam).sub(o); const k = (z - o.z) / d.z; return [o.x + d.x * k, o.y + d.y * k]; }

  /* 땅: 겉과 속의 온도를 그대로 칠한다 */
  ground() {
    const n = NX, pos = [], idx = [], rows = SOIL + 1; for (let i = 0; i <= n; i++) { const x = -10 + i * DX; for (const z of [-D / 2, -D / 6, D / 6, D / 2]) pos.push(x, 0, z); for (let k = 0; k < rows; k++) pos.push(x, -DEEP * k / SOIL, D / 2 + .001); }
    const S = 4 + rows; for (let i = 0; i < n; i++) { const a = i * S, b = a + S; for (let k = 0; k < 3; k++) idx.push(a + k, a + k + 1, b + k, b + k, a + k + 1, b + k + 1); for (let k = 4; k < S - 1; k++) idx.push(a + k, a + k + 1, b + k, b + k, a + k + 1, b + k + 1); }
    const g = this.gg = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(pos.length), 3)); const nor = new Float32Array(pos.length); for (let i = 0; i < pos.length / 3; i++) i % S < 4 ? nor[i * 3 + 1] = 1 : nor[i * 3 + 2] = 1; g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setIndex(idx); this.S = S;
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, toneMapped: false })); m.receiveShadow = true; this.gm = m; const under = this.under = mesh(new T.BoxGeometry(20, .28, D), '#4a3526', 0, -DEEP - .14, 0); this.scene.add(m, under);
    // 땅 종류에 따라 나타나는 나무와 풀
    const slot = (geo, list, kind) => { const q = new T.InstancedMesh(geo.geometry, geo.material, list.length); q.castShadow = true; q.list = list; q.kind = kind; q.frustumCulled = false; this.scene.add(q); return q; };
    const put = (n, seed) => scatter(n, seed, r => [-9.8 + r() * 19.6, -2.5 + r() * 3.6, .8 + r() * .5]); const blade = group(...[-.12, 0, .13].map((x, i) => { const b = mesh(new T.ConeGeometry(.045, .3 + i % 2 * .1, 4), '#5d9c41', x, .16, i * .05); return b; }));
    this.slots = [slot(tree(0, 0, 0, 1, 0), put(46, 5), 'wood'), slot(tree(0, 0, 0, 1, 1), put(40, 11), 'wood'), slot(bake(blade), put(260, 21).map(([x, , s], i) => [x, -2.6 + (i * .618 % 1) * 5.1, s]), 'grass')]; this.grow = this.slots.map(s => new Float32Array(s.list.length));
  }
  drawGround(dt) {
    const s = this.sky, c = this.gg.attributes.color.array, p = this.gg.attributes.position.array, S = this.S, q = C('#fff'), h = C('#fff'), t = this.time, on = this.on.heat; this.hk = lerp(this.hk ?? 1, on ? 1 : 0, clamp(dt * 5));
    for (let i = 0; i <= NX; i++) {
      const a = Math.min(NX - 1, i), b = Math.max(0, i - 1), k = s.kind[a], o = i * S, wat = k === 'water' && s.kind[b] === 'water', sn = (x, z) => 1 + Math.sin(x * 5.1 + z * 9) * .03;
      for (let j = 0; j < 4; j++) { const v = (o + j) * 3, dT = (s.soil[a * SOIL] + s.soil[b * SOIL]) / 2 - (s.ref ?? s.T0), hh = heat(dT); p[v + 1] = wat ? -.1 + Math.sin(p[v] * 1.6 + t * 1.5 + j) * .045 : 0; q.set(TOP[k]).multiplyScalar(sn(p[v], j)); if (s.moist[a] > KINDS[k].wet + .1 && k !== 'water') q.multiplyScalar(.78); q.lerp(ramp(hh, h), this.hk * clamp(Math.abs(hh) * 1.15, 0, .85)); c[v] = q.r; c[v + 1] = q.g; c[v + 2] = q.b; }
      for (let j = 0; j <= SOIL; j++) { const v = (o + 4 + j) * 3, z = Math.min(SOIL - 1, j), dT = (s.soil[a * SOIL + z] + s.soil[b * SOIL + z]) / 2 - (s.ref ?? s.T0), hh = heat(dT); if (!j) p[v + 1] = p[(o + 3) * 3 + 1]; q.set(SIDE[k]).multiplyScalar(1 - j * .035); q.lerp(ramp(hh, h), this.hk * clamp(Math.abs(hh) * 1.3, 0, .92)); c[v] = q.r; c[v + 1] = q.g; c[v + 2] = q.b; }
    }
    this.gg.attributes.color.needsUpdate = this.gg.attributes.position.needsUpdate = true; const o = new T.Object3D();
    this.slots.forEach((m, n) => { let ch = false; m.list.forEach(([x, z, sc], i) => { const hidden = this.clear?.some(([cx, cz, cr]) => Math.hypot(x - cx, (z - cz) * 1.2) < cr), want = s.kind[clamp(Math.floor((x + 10) / DX), 0, NX - 1)] === m.kind && !hidden ? sc : 0, g = this.grow[n]; if (Math.abs(g[i] - want) > .004) { g[i] = lerp(g[i], want, clamp(dt * 6)); ch = true; } else if (g[i] !== want) { g[i] = want; ch = true; } if (ch || !m.done) { o.position.set(x, 0, z); o.rotation.y = i * 2.4; o.scale.setScalar(Math.max(.0001, g[i])); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } }); if (ch || !m.done) { m.instanceMatrix.needsUpdate = true; m.done = true; } });
  }

  /* 공기: 처음보다 따뜻하면 붉게, 차가우면 푸르게 */
  air() {
    this.ad = new Uint8Array(NX * NY * 4); const t = this.at = new T.DataTexture(this.ad, NX, NY); t.magFilter = t.minFilter = T.LinearFilter; t.colorSpace = T.NoColorSpace;
    const m = this.am = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: t }, k: { value: 1 }, n: { value: new T.Vector2(NX, NY) } }, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 q;uniform sampler2D a;uniform float k;uniform vec2 n;
vec4 cub(vec2 uv){vec2 p=uv*n-.5,f=fract(p);p-=f;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);w0=(1.-f)*(1.-f)*(1.-f)/6.;w1=(4.-6.*f*f+3.*f*f*f)/6.;w2=(1.+3.*f+3.*f*f-3.*f*f*f)/6.;w3=f*f*f/6.;vec2 g0=w0+w1,g1=w2+w3,h0=(p-.5+w1/g0)/n,h1=(p+1.5+w3/g1)/n;return (texture2D(a,vec2(h0.x,h0.y))*g0.x+texture2D(a,vec2(h1.x,h0.y))*g1.x)*g0.y+(texture2D(a,vec2(h0.x,h1.y))*g0.x+texture2D(a,vec2(h1.x,h1.y))*g1.x)*g1.y;}
void main(){vec4 s=cub(q);float d=(s.r-.5)*2.;vec3 c=d>0.?mix(mix(vec3(1.,.83,.25),vec3(1.,.46,.1),clamp(d*2.4,0.,1.)),vec3(.88,.08,.03),clamp(d*2.4-1.,0.,1.)):mix(vec3(.45,.72,1.),vec3(.1,.25,.85),clamp(-d*2.,0.,1.));float b=abs(d);float al=smoothstep(.035,.55,b)*.6;al*=k*smoothstep(1.,.93,q.y)*smoothstep(0.,.012,q.x)*smoothstep(1.,.988,q.x);gl_FragColor=vec4(c,al);}` });
    const p = this.ap = new T.Mesh(new T.PlaneGeometry(20, NY * DX), m); p.position.set(0, NY * DX / 2, D / 2 - .05); p.renderOrder = 3; this.scene.add(p);
  }
  snap() { this.slots.forEach((m, n) => { m.done = false; m.list.forEach(([x, z, sc], i) => { this.grow[n][i] = this.sky.kind[clamp(Math.floor((x + 10) / DX), 0, NX - 1)] === m.kind ? sc : 0; }); }); }
  drawAir() { const s = this.sky, d = this.ad, tb = s.ref ?? s.T0; for (let j = 0, c = 0; j < NY; j++) { const b = tb + 1.1 * (j + .5) * DX; for (let i = 0; i < NX; i++, c++) { const a = (s.th[c] - b) / 11; d[c * 4] = clamp(.5 + a * .5) * 255; } } this.at.needsUpdate = true; this.am.uniforms.k.value = this.hk; this.ap.visible = this.hk > .02; }

  /* 구름: 물방울이 생긴 칸에만 솜덩이가 자란다 */
  clouds() {
    const g = new T.SphereGeometry(1, 14, 10), m = this.cm = new T.MeshLambertMaterial({ color: '#fff', emissive: '#90a6b8', emissiveIntensity: .42 }); this.cn = 700; const q = this.cl = new T.InstancedMesh(g, m, this.cn); q.frustumCulled = false; q.castShadow = true; const r = rnd(31); this.cs = Array.from({ length: this.cn }, (_, i) => ({ x: -9.8 + (i * .754877 % 1) * 19.6, y: 1 + (i * .56984 % 1) * 7.6, z: -1.7 + r() * 2.7, s: .34 + r() * .5, a: 0 })); this.scene.add(q); q.instanceColor = new T.InstancedBufferAttribute(new Float32Array(this.cn * 3).fill(1), 3);
  }
  drawClouds(dt) { const o = new T.Object3D(), s = this.sky, col = C('#fff'), wet = []; for (let c = 0; c < s.qc.length; c++) if (s.qc[c] > .06) wet.push(c); this.cs.forEach((c, i) => { const v = s.vel(c.x, c.y); c.x += v[0] * dt; c.y += v[1] * dt * .5; if (c.x < -9.9 || c.x > 9.9 || c.y < .3 || c.y > 8.7 || c.a < .02) { const w = wet.length && Math.random() < .25 ? wet[Math.random() * wet.length | 0] : 0; c.x = w ? -10 + (w % NX + Math.random()) * DX : 0; c.y = w ? (Math.floor(w / NX) + Math.random()) * DX : 1; c.a = 0; } const qc = s.qc[clamp(Math.floor(c.y / DX), 0, NY - 1) * NX + clamp(Math.floor((c.x + 10) / DX), 0, NX - 1)], w = qc > .04 ? clamp(.35 + qc * .75, 0, 1.15) : 0; c.a = lerp(c.a, w, clamp(dt * (w > c.a ? 3 : 4))); o.position.set(c.x, c.y, c.z); o.scale.set(c.a * c.s, c.a * c.s * .8, c.a * c.s); if (c.a < .02) o.scale.setScalar(.0001); o.updateMatrix(); this.cl.setMatrixAt(i, o.matrix); const k = clamp(qc * .55 - (c.y - 3) * .05); col.setRGB(1 - k * .5, 1 - k * .43, 1 - k * .36); this.cl.setColorAt(i, col); }); this.cl.instanceMatrix.needsUpdate = this.cl.instanceColor.needsUpdate = true; }

  /* 줄기와 점: 햇빛, 나가는 열, 수증기, 바람, 비. 햇빛·열·수증기는 하나하나가 같은 양의 에너지다. */
  streaks() {
    this.max = 1500; const g = new T.InstancedBufferGeometry(), p = new T.PlaneGeometry(1, 1); g.index = p.index; g.attributes.position = p.attributes.position; g.attributes.uv = p.attributes.uv; const A = (n, k) => { const a = new T.InstancedBufferAttribute(new Float32Array(this.max * n), n); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); return a; };
    this.sp = A(3, 'ip'); this.sd = A(4, 'id'); this.sc = A(4, 'ic'); this.sg = g;
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, vertexShader: `attribute vec3 ip;attribute vec4 id;attribute vec4 ic;varying vec2 q;varying vec4 c;varying float k,l;void main(){q=uv*2.-1.;c=ic;k=id.w;l=id.z;float a=id.x;vec2 d=vec2(cos(a),sin(a)),r=position.xy*vec2(id.z,id.y);vec3 P=ip+vec3(d*r.x+vec2(-d.y,d.x)*r.y,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,
      fragmentShader: `varying vec2 q;varying vec4 c;varying float k,l;void main(){float a;if(k<.5){a=smoothstep(1.,.55,abs(q.y))*smoothstep(-1.,.9,q.x)*smoothstep(1.,.93,q.x);}else if(k<1.5){float r=length(q);a=smoothstep(1.,.75,r);if(a<.01)discard;gl_FragColor=vec4(mix(vec3(1.),c.rgb,smoothstep(.1,.6,length(q-vec2(-.25,.25)))),a*c.a);return;}else{float y=q.y-sin(q.x*8.)*.42*smoothstep(.62,.35,q.x);a=q.x<.55?smoothstep(.34,.2,abs(y))*smoothstep(-1.,-.6,q.x):smoothstep(0.,.12,(1.-q.x)*2.1-abs(q.y));}gl_FragColor=vec4(c.rgb,c.a*a);}` });
    const e = new T.Mesh(g, m); e.frustumCulled = false; e.renderOrder = 6; this.scene.add(e); this.pt = []; this.wind = Array.from({ length: calm ? 120 : 300 }, () => ({ l: 0 })); this.acc = { s: 0, i: 0, e: 0, r: 0 };
  }
  rays(dt) {
    const s = this.sky, P = this.pt, f = s.flux, R = Math.random, U = 26, a = this.acc, n = 1; const pick = (arr, k) => { let q = 0; for (let i = 0; i < NX; i++) q += Math.max(0, arr[i]); a[k] += q / NX / U * dt * n; const out = []; while (a[k] >= 1) { a[k]--; let z = R() * q, i = 0; while (i < NX - 1 && (z -= Math.max(0, arr[i])) > 0) i++; out.push(i); } return out; };
    const S0 = 1000 * Math.pow(Math.max(0, s.sin), 1.08), ang = this.rayAng ?? this.ang, dx = -Math.cos(ang), dy = -Math.sin(ang); a.s += S0 / U * dt * n;
    while (a.s >= 1) { a.s--; const i = R() * NX | 0, x = -10 + (i + R()) * DX, L = Math.min(8.8 / Math.max(.12, -dy), 26); let hit = 0; if (R() < .8 * s.shade[i]) { let b = 0; for (let j = 0; j < NY; j++) if (s.qc[j * NX + i] > b) { b = s.qc[j * NX + i]; hit = (j + 1.5) * DX; } } P.push({ k: 's', x: x - dx * L, y: -dy * L, dx, dy, to: hit, i }); }
    for (const i of pick(f.up, 'i')) P.push({ k: 'i', x: -10 + (i + R()) * DX, y: .05, dy: 1, i, stop: R() < s.gas * .97 ? 1.6 + R() * 5 : 99, n: 0 });
    for (const i of pick(f.E, 'e')) P.push({ k: 'v', x: -10 + (i + R()) * DX, y: .1, l: 14 });
    let j = 0; for (const q of P) {
      if (q.k === 's') { q.x += q.dx * 9 * dt; q.y += q.dy * 9 * dt; if (q.dy < 0 && q.y <= q.to) { q.y = q.to; const K = KINDS[s.kind[q.i]]; if (q.to > 0 || R() < K.al) { q.dy = -q.dy; q.b = 1; } else { q.k = 'g'; q.l = .7; } } if (q.y > 9) q.dead = q.dy > 0; }
      else if (q.k === 'g') { q.y -= dt * .55; q.l -= dt; if (q.l < 0) q.dead = 1; }
      else if (q.k === 'i') { q.y += q.dy * 2.6 * dt; if (q.dy > 0 && q.y > q.stop) { q.dy = -1; } if (q.dy < 0 && q.y < .05 || q.y > 9) q.dead = 1; }
      else { const v = s.vel(q.x, q.y); q.x += (v[0] + (R() - .5) * .5) * dt; q.y += (v[1] + .1 + (R() - .5) * .5) * dt; q.y = Math.max(.08, q.y); q.l -= dt; if (q.l < 0 || Math.abs(q.x) > 9.9 || s.qc[clamp(q.y / DX | 0, 0, NY - 1) * NX + clamp((q.x + 10) / DX | 0, 0, NX - 1)] > .1) q.dead = 1; }
      if (!q.dead) P[j++] = q;
    } P.length = Math.min(j, 900);
  }
  drawStreaks(dt) {
    const p = this.sp.array, d = this.sd.array, c = this.sc.array, s = this.sky, z = D / 2; let n = 0; const add = (x, y, a, w, l, k, r, g, b, o) => { if (n >= this.max) return; p[n * 3] = x; p[n * 3 + 1] = y; p[n * 3 + 2] = z; d[n * 4] = a; d[n * 4 + 1] = w; d[n * 4 + 2] = l; d[n * 4 + 3] = k; c[n * 4] = r; c[n * 4 + 1] = g; c[n * 4 + 2] = b; c[n * 4 + 3] = o; n++; };
    if (this.on.air) for (const q of this.wind) { q.l -= dt; if (!(q.l > 0) || Math.abs(q.x) > 9.9 || q.y > 8.8) { q.x = -9.9 + Math.random() * 19.8; q.y = .1 + Math.random() ** 1.4 * 8.4; q.l = q.L = 2 + Math.random() * 3; q.h = []; } const v = s.vel(q.x, q.y); q.x += v[0] * dt; q.y += v[1] * dt; const sp = Math.hypot(v[0], v[1]), o = clamp(sp * 1.6 - .06) * clamp(q.l * 2) * clamp((q.L - q.l) * 3); if (o > .03) add(q.x, q.y, Math.atan2(v[1], v[0]), .075, .16 + Math.min(1.5, sp * .75), 0, 1, 1, 1, o * .95); }
    for (const q of this.pt) { if (q.k === 'i' ? !this.on.out : q.k === 'v' ? !this.on.vap : !this.on.ray) continue; if (q.k === 's') { if (q.y < 8.9 && Math.abs(q.x) < 10.2) add(q.x, q.y, Math.atan2(q.dy, q.dx), .13, .75, 0, q.b ? 1 : 1, q.b ? .97 : .84, q.b ? .72 : .12, 1); } else if (q.k === 'g') add(q.x, q.y, 0, .24 * (q.l + .3), .24 * (q.l + .3), 1, 1, .45, .05, q.l * 1.4); else if (q.k === 'i') add(q.x, q.y, q.dy > 0 ? 1.571 : -1.571, .34, 1.05, 2, q.dy > 0 ? .93 : 1, q.dy > 0 ? .16 : .42, q.dy > 0 ? .3 : .62, .92); else add(q.x, q.y, 0, .15, .15, 1, .16, .5, 1, clamp(q.l) * .95); }
    for (let i = 0; i < NX; i += 1) { const r = s.rain[i]; if (r < .03) continue; let b = 1; for (let j = NY - 1; j > 0; j--) if (s.qc[j * NX + i] > .05) b = j * DX; for (let k = 0; k < Math.min(4, 1 + r * 2.2); k++) { const u = (this.time * 1.1 + Math.abs(Math.sin(i * 91.7 + k * 37.3) * 437.5)) % 1; add(-10 + (i + .5) * DX, b * (1 - u), -1.571, .07, .34, 0, .12, .45, .95, .95); } }
    this.sg.instanceCount = n; this.sp.needsUpdate = this.sd.needsUpdate = this.sc.needsUpdate = true;
  }

  /* 해의 자리 */
  setSun(a) { this.ang = a; const s = Math.sin(a), n = this.night = clamp(.5 - s * 3.2); this.sun.position.set(Math.cos(a) * 9.1, s * 7.7 + .4, -3.2); this.sun.visible = s > -.18; this.moon.position.set(6.8, 7.1, -3.2); this.moon.visible = n > .5; const L = Math.max(.12, s); this.dir.position.set(Math.cos(a) * 16, L * 18 + 2, 9); this.dir.intensity = lerp(2.5, .7, n); this.dir.color.set(n > .6 ? '#a9c4ff' : s < .45 ? '#ffd3a0' : '#fff3d6'); this.hemi.intensity = lerp(1.75, 1.0, n); this.hemi.color.set(n > .6 ? '#8fa9ec' : '#dcf1ff');
    const day = C('#4fb3e3'), d2 = C('#cdeefb'), ev = C('#7a6bb5'), e2 = C('#ffbd8a'), ni = C('#0f1b45'), n2 = C('#32509a'), k = clamp(1 - Math.abs(s - .05) * 3.2) * (1 - n * .5); day.lerp(ev, k * .8).lerp(ni, n); d2.lerp(e2, k).lerp(n2, n); this.board.visible = true; this.sky2.a.value.copy(day).convertLinearToSRGB(); this.sky2.b.value.copy(d2).convertLinearToSRGB(); }

  /* 세워 두는 물건들. 모두 그 자리의 계산된 바람에 따라 움직인다. */
  prop(o) { this.props.add(o); return o; }
  // 하늘 대신 작업대를 보여 준다(에너지의 모습, 발전소)
  bench(on) { this.isBench = on; this.fit = null; this.board.visible = !on; this.foot.visible = true; this.scene.environmentIntensity = on ? .62 : .3; for (const o of [this.gm, this.under, this.ap, this.cl, ...this.slots]) o.visible = !on; this.pt = []; this.lines = []; if (on) { this.sun.visible = this.moon.visible = false; this.dir.position.set(-9, 16, 13); this.dir.intensity = 2.9; this.dir.color.set('#ffe9c8'); this.hemi.intensity = .5; this.hemi.color.set('#cfe3ea'); } else this.sun.scale.setScalar(1); }
  // 관이나 전선을 따라 흐르는 점과 줄기
  runLines(dt) { let n = 0; const p = this.sp.array, d = this.sd.array, c = this.sc.array, col = C('#fff'); for (const f of this.lines) { const on = clamp(f.on, 0, 3); f.ph = (f.ph || 0) + dt * (f.v ?? 2) * (f.keep ? 1 : Math.min(1.6, on)); if (on < .02) continue; if (!f.len) { f.len = [0]; for (let i = 1; i < f.pts.length; i++) f.len.push(f.len[i - 1] + Math.hypot(f.pts[i][0] - f.pts[i - 1][0], f.pts[i][1] - f.pts[i - 1][1])); } const T = f.len.at(-1), N = Math.ceil(f.n * Math.min(1, .25 + on * .75)); col.set(f.c).convertLinearToSRGB(); for (let i = 0; i < N && n < this.max; i++) { let s = (f.ph + i * T / N) % T, k = 1; while (f.len[k] < s) k++; const a = f.pts[k - 1], b = f.pts[k], u = (s - f.len[k - 1]) / (f.len[k] - f.len[k - 1] || 1), j = (f.j || 0) * Math.sin(i * 12.9 + this.time * 3), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; p[n * 3] = a[0] + dx * u - dy / L * j; p[n * 3 + 1] = a[1] + dy * u + dx / L * j; p[n * 3 + 2] = f.z ?? .5; d[n * 4] = Math.atan2(dy, dx); d[n * 4 + 1] = f.w || .2; d[n * 4 + 2] = f.l || f.w || .2; d[n * 4 + 3] = f.k ?? 1; c[n * 4] = col.r; c[n * 4 + 1] = col.g; c[n * 4 + 2] = col.b; c[n * 4 + 3] = f.fade ? Math.sin(s / T * 3.14) : 1; n++; } } this.sg.instanceCount = n; this.sp.needsUpdate = this.sd.needsUpdate = this.sc.needsUpdate = true; }
  frame(dt) { this.time += dt; this.ease(dt); if (this.isBench) { this.runLines(dt); this.anim?.(this.time, dt); this.r.render(this.scene, this.cam); return; } this.rays(dt); this.drawGround(dt); this.drawAir(); this.drawClouds(dt); this.drawStreaks(dt); this.anim?.(this.time, dt); this.r.render(this.scene, this.cam); }
}
export { kid, kite, boat, house, windmill, mesh, group, cat, tree, bake };
