// 디오라마(모형 세계)를 이루는 부품들. 모두 코드로 빚은 3D 모형이다.
import * as T from '../vendor/three.module.min.js';
export { T };
export const C = h => new T.Color(h);
export const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

const mats = new Map();
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!mats.has(k)) { const c = new T.Color(color), h = c.getHSL({}); c.setHSL(h.h, h.s * .84, h.l * .97); mats.set(k, new T.MeshStandardMaterial({ roughness: .72, ...o, color: c })); }
  return mats.get(k);
}
export function mesh(geo, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(geo, typeof m === 'object' ? m : mat(m));
  o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o;
}
export const group = (...c) => { const g = new T.Group(); c.forEach(o => o && g.add(o)); return g; };
// 움직이지 않는 부품들을 한 덩어리로 굳힌다. 느린 기기에서 그리는 횟수가 크게 준다.
export function bake(g) {
  const pos = [], nor = [], col = [], idx = [], v = new T.Vector3(), c = new T.Color(), M = new T.Matrix4(), N = new T.Matrix3(); g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert();
  g.traverse(o => { if (!o.isMesh || o.isInstancedMesh) return; const q = o.geometry, p = q.attributes.position, n = q.attributes.normal, b = pos.length / 3, vc = q.attributes.bakeColor; M.multiplyMatrices(inv, o.matrixWorld); N.getNormalMatrix(M); c.copy(o.material.color);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(N).normalize(); nor.push(v.x, v.y, v.z); vc ? col.push(vc.getX(i), vc.getY(i), vc.getZ(i)) : col.push(c.r, c.g, c.b); }
    if (q.index) for (let i = 0; i < q.index.count; i++) idx.push(b + q.index.getX(i)); else for (let i = 0; i < p.count; i++) idx.push(b + i); });
  const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); q.setAttribute('color', new T.Float32BufferAttribute(col, 3)); q.setAttribute('bakeColor', q.attributes.color); q.setIndex(idx);
  const m = new T.Mesh(q, new T.MeshStandardMaterial({ roughness: .72, vertexColors: true })); m.castShadow = m.receiveShadow = true; m.position.copy(g.position); m.rotation.copy(g.rotation); m.scale.copy(g.scale); return m;
}
const ball = (r, a = 20, b = 14) => new T.SphereGeometry(r, a, b);
const caps = (r, l) => new T.CapsuleGeometry(r, l, 6, 14);
const cyl = (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n);

// 땅: 높이 함수와 색 함수로 만든 덩어리. 옆면에는 흙의 층이 보인다.
const STRATA = ['#7c6453', '#7a5136', '#92694a', '#6b4732', '#59402f'];
export function land({ x0 = -10, x1 = 10, d = 9, h, color, base = -2.4, nx = 100, nz = 44 }) {
  const pos = [], col = [], idx = [], c = new T.Color(), w = x1 - x0;
  const X = i => x0 + (i / nx) * w, Z = j => -d / 2 + (j / nz) * d;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = X(i), z = Z(j), y = h(x, z); pos.push(x, y, z);
    c.set(color(x, z, y)); const n = 1 + (Math.sin(x * 7.3 + z * 11.1) * Math.sin(x * 3.1 - z * 5.7)) * .035;
    col.push(c.r * n, c.g * n, c.b * n);
    if (i < nx && j < nz) { const a = j * (nx + 1) + i; idx.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
  }
  const wall = (pts, flip) => {
    const rows = 6;
    pts.forEach(([x, z], k) => {
      const top = h(x, z);
      for (let r = 0; r <= rows; r++) {
        const u = r / rows, wob = r && r < rows ? Math.sin(x * 1.3 + z + r * 2) * .08 : 0;
        for (const s of [0, 1]) {
          pos.push(x, lerp(top, base, u) + wob, z);
          c.set(STRATA[clamp(r - 1 + s, 0, 4)]); if (r === 0 || (r === 1 && !s)) c.set(STRATA[0]).multiplyScalar(1.12);
          col.push(c.r, c.g, c.b);
        }
      }
      if (k) for (let r = 0; r < rows; r++) {
        const S = (rows + 1) * 2, o = pos.length / 3 - S, a = o - S + r * 2 + 1, b = o + r * 2 + 1, a2 = a + 1, b2 = b + 1;
        flip ? idx.push(a, b, a2, b, b2, a2) : idx.push(a, a2, b, b, a2, b2);
      }
    });
  };
  wall(Array.from({ length: nx + 1 }, (_, i) => [X(i), d / 2]));
  wall(Array.from({ length: nz + 1 }, (_, j) => [x0, Z(j)]));
  wall(Array.from({ length: nz + 1 }, (_, j) => [x1, Z(j)]), true);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ roughness: .72, vertexColors: true, side: T.DoubleSide }));
  m.receiveShadow = true; m.castShadow = true; return m;
}

// 물: 윗면은 출렁이고 앞면은 속이 비쳐 보인다.
export function water({ x0, x1, d = 9, y = 0, bottom = -2.2, color = '#2a9fc4' }) {
  const nx = 46, nz = 18, w = x1 - x0, p = [], idx = [], N = nx + 1;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    p.push(x0 + i / nx * w, y, -d / 2 + j / nz * d);
    if (i < nx && j < nz) { const a = j * N + i; idx.push(a, a + N, a + 1, a + 1, a + N, a + N + 1); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(idx);
  const top = new T.Mesh(g, new T.MeshPhongMaterial({ color, transparent: true, opacity: .86, shininess: 90, specular: '#cfefff' }));
  top.receiveShadow = true;
  const q = []; const qi = [];
  for (let i = 0; i <= nx; i++) { const x = x0 + i / nx * w; q.push(x, y, d / 2 + .04, x, bottom, d / 2 + .04); if (i < nx) { const a = i * 2; qi.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
  const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.Float32BufferAttribute(q, 3)); fg.setIndex(qi);
  const front = new T.Mesh(fg, new T.MeshBasicMaterial({ color: '#1b7fa8', transparent: true, opacity: .72 }));
  const G = group(top, front);
  G.wave = (t, amp = .06) => {
    const a = g.attributes.position, f = fg.attributes.position;
    for (let k = 0; k < a.count; k++) {
      const x = a.getX(k), z = a.getZ(k);
      a.setY(k, y + Math.sin(x * 1.4 + t * 1.3) * amp + Math.sin(z * 2.1 - t * 1.7 + x * .6) * amp * .7);
    }
    for (let i = 0; i <= nx; i++) f.setY(i * 2, a.getY(nz * N + i));
    a.needsUpdate = f.needsUpdate = true; g.computeVertexNormals();
  };
  G.tint = c => { top.material.color.set(c); }; G.wave(0); return G;
}

export function tree(x, y, z, s = 1, kind = 0) {
  const g = group(mesh(cyl(.09, .14, .7), '#7b5235', 0, .35, 0));
  if (kind === 0) [[0, 1.05, 0, .56], [.36, .85, .1, .38], [-.34, .9, .06, .4], [.05, 1.45, -.05, .4]].forEach(([a, b, c, r], i) => g.add(mesh(new T.IcosahedronGeometry(r, 2), i % 2 ? '#6d8f3c' : '#567a35', a, b, c)));
  if (kind === 1) [[.62, .9, .75], [.5, .8, 1.25], [.34, .7, 1.75]].forEach(([r, h, b], i) => g.add(mesh(new T.ConeGeometry(r, h, 12), i % 2 ? '#3f6b4a' : '#32573f', 0, b, 0)));
  if (kind === 2) {
    g.clear(); let px = 0;
    for (let i = 0; i < 6; i++) { const m = mesh(cyl(.09, .11, .36), '#a57b4e', px += .035 * i, .17 + i * .33, 0); m.rotation.z = -.05 * i; g.add(m); }
    for (let i = 0; i < 7; i++) { const l = mesh(new T.SphereGeometry(.62, 10, 6), '#4fa14b', 0, 0, 0); l.scale.set(1, .08, .24); const a = i / 7 * 6.28; l.position.set(px + Math.cos(a) * .48, 1.98, Math.sin(a) * .48); l.rotation.set(0, -a, -.42); g.add(l); }
  }
  g.position.set(x, y, z); g.scale.setScalar(s); return bake(g);
}
export function rock(r = 1, seed = 5, color = '#9a9ea3') {
  const g = new T.IcosahedronGeometry(r, 4), p = g.attributes.position, v = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const n = v.clone().normalize();
    const k = 1 + .09 * Math.sin(n.x * 4 + seed) + .07 * Math.sin(n.y * 5 + seed * 2) + .06 * Math.sin(n.z * 6 - seed);
    v.multiplyScalar(k); p.setXYZ(i, v.x, v.y * .68, v.z * .85);
  }
  g.computeVertexNormals(); return mesh(g, new T.MeshStandardMaterial({ roughness: .72, color }));
}
export function cloud(s = 1) {
  const m = new T.MeshStandardMaterial({ roughness: .72, color: '#ffffff', emissive: '#8fa9bd', emissiveIntensity: .35, transparent: true, opacity: .97 }), g = new T.Group();
  [[0, 0, 0, .95], [.95, -.12, .1, .72], [-.95, -.1, .05, .75], [1.65, -.3, 0, .45], [-1.7, -.3, .05, .48], [.42, .5, -.1, .68], [-.45, .42, 0, .62], [.3, -.15, .5, .6], [-.5, -.18, .45, .55]].forEach(([x, y, z, r]) => { const b = mesh(ball(r, 18, 12), m, x, y, z); b.scale.y = .86; b.receiveShadow = false; g.add(b); });
  g.material = m; g.scale.setScalar(s);
  g.wet = k => m.color.set('#ffffff').lerp(C('#6f8294'), k); return g;
}
export function sun() {
  const g = new T.Group(), b = new T.Mesh(ball(.95, 28, 20), new T.MeshBasicMaterial({ color: '#ffd23a' }));
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'), r = c.createRadialGradient(64, 64, 18, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,240,170,.95)'); r.addColorStop(.4, 'rgba(255,214,90,.38)'); r.addColorStop(1, 'rgba(255,214,90,0)'); c.fillStyle = r; c.fillRect(0, 0, 128, 128);
  const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false })); s.scale.setScalar(5.6);
  g.add(s, b); return g;
}
export function cat() {
  const o = '#e8964a', w = '#fff3e2', d = '#3a2a22', g = new T.Group();
  const body = mesh(caps(.36, .42), o, 0, .42, 0); body.rotation.z = Math.PI / 2; body.scale.set(1, 1, .95); g.add(body);
  const head = group(mesh(ball(.36), o)); head.position.set(.52, .78, .1);
  const muz = mesh(ball(.17), w, .13, -.1, .25); muz.scale.set(1, .75, .7); head.add(muz);
  for (const s of [-1, 1]) {
    const e = mesh(new T.ConeGeometry(.13, .24, 4), o, s * .2, .33, -.02); e.rotation.z = -s * .25; head.add(e);
    head.add(mesh(ball(.045, 10, 8), d, .08 + s * .14, .04, .335));
  }
  head.add(mesh(ball(.035, 8, 6), '#d8616b', .13, -.04, .37));
  const tail = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-.55, .4, 0], [-.85, .35, .2], [-.8, .3, .55], [-.45, .25, .62]].map(a => new T.Vector3(...a))), 20, .085, 8), mat(o)); tail.castShadow = true;
  for (const [x, z] of [[.32, .28], [.12, .3]]) { const p = mesh(ball(.12, 12, 8), w, x, .12, z); p.scale.set(1.2, .7, 1); g.add(p); }
  for (const x of [-.25, -.02, .2]) { const s = mesh(new T.TorusGeometry(.355, .03, 6, 18, 2.1), '#c4722f', x, .42, 0); s.rotation.set(0, Math.PI / 2, 0); s.rotation.x = 0; s.rotateZ(.5); g.add(s); }
  g.add(head, tail); g.head = head; g.tail = tail; return g;
}
export function kid({ shirt = '#e2574c', hair = '#2d211c', pants = '#3d5a80', skin = '#ffd9b8', long = false } = {}) {
  const g = new T.Group();
  for (const s of [-1, 1]) { g.add(mesh(caps(.09, .24), pants, s * .12, .22, 0)); const f = mesh(ball(.1, 10, 8), '#f4f4f0', s * .12, .07, .05); f.scale.set(1, .6, 1.4); g.add(f); }
  g.add(mesh(caps(.21, .26), shirt, 0, .62, 0));
  const head = group(mesh(ball(.29), skin)); head.position.y = 1.16;
  const cap = mesh(new T.SphereGeometry(.315, 20, 12, 0, 6.3, 0, 1.55), hair, 0, .035, -.03); cap.rotation.x = -.35; head.add(cap);
  if (long) for (const s of [-1, 1]) head.add(mesh(caps(.09, .2), hair, s * .27, -.12, -.1));
  for (const s of [-1, 1]) { head.add(mesh(ball(.035, 8, 6), '#2a1d18', s * .1, -.01, .277)); const ch = mesh(ball(.045, 8, 6), '#ef9f8c', s * .17, -.09, .235); ch.scale.z = .4; head.add(ch); }
  const arm = s => { const a = group(mesh(caps(.065, .26), shirt, 0, -.16, 0), mesh(ball(.075, 10, 8), skin, 0, -.36, 0)); a.position.set(s * .24, .78, 0); a.rotation.z = s * .35; return a; };
  g.L = arm(-1); g.R = arm(1); g.add(head, g.L, g.R); g.head = head; return g;
}
export function kite() {
  const s = new T.Shape([[0, .85], [.6, .15], [0, -.75], [-.6, .15]].map(a => new T.Vector2(...a)));
  const g = group(mesh(new T.ShapeGeometry(s), new T.MeshStandardMaterial({ roughness: .72, color: '#e8443a', side: T.DoubleSide, emissive: '#7a1510', emissiveIntensity: .4 })));
  const s2 = new T.Shape([[0, .85], [.6, .15], [0, .15]].map(a => new T.Vector2(...a)));
  g.add(mesh(new T.ShapeGeometry(s2), new T.MeshStandardMaterial({ roughness: .72, color: '#ffd44a', side: T.DoubleSide }), 0, 0, .01));
  const s3 = new T.Shape([[0, -.75], [-.6, .15], [0, .15]].map(a => new T.Vector2(...a)));
  g.add(mesh(new T.ShapeGeometry(s3), new T.MeshStandardMaterial({ roughness: .72, color: '#2f7fc1', side: T.DoubleSide }), 0, 0, .01));
  g.bows = [0, 1, 2, 3].map(i => { const b = mesh(new T.TetrahedronGeometry(.13), ['#ffd44a', '#fff', '#2f7fc1', '#e8443a'][i], 0, -1 - i * .35, 0); g.add(b); return b; });
  return g;
}
export function boat() {
  const s = new T.Shape(); s.moveTo(-1, .35); s.lineTo(1.15, .35); s.quadraticCurveTo(.85, -.28, .45, -.3); s.lineTo(-.65, -.3); s.quadraticCurveTo(-.95, -.2, -1, .35);
  const h = mesh(new T.ExtrudeGeometry(s, { depth: .6, bevelEnabled: true, bevelSize: .06, bevelThickness: .08, bevelSegments: 2 }), '#a5532f', 0, 0, -.3);
  const sail = new T.Shape(); sail.moveTo(0, 0); sail.quadraticCurveTo(.95, .5, 0, 2); sail.lineTo(0, 0);
  const sm = mesh(new T.ShapeGeometry(sail), new T.MeshStandardMaterial({ roughness: .72, color: '#fff6e4', side: T.DoubleSide, emissive: '#fff6e4', emissiveIntensity: .25 }), .06, .55, 0);
  const lamp = new T.Mesh(ball(.12, 12, 8), new T.MeshBasicMaterial({ color: '#ffe08a' })); lamp.position.set(-.8, .75, 0);
  const g = group(h, mesh(cyl(.045, .05, 2.3, 8), '#6d4630', 0, 1.45, 0), sm, lamp, mesh(cyl(.02, .02, .4, 6), '#6d4630', -.8, .52, 0)); g.sail = sm; return g;
}
export function house(c = '#d8604a') {
  const s = new T.Shape([[-.95, 0], [0, .75], [.95, 0]].map(a => new T.Vector2(...a)));
  const r = mesh(new T.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: false }), c, 0, .95, -.75);
  const g = group(mesh(new T.BoxGeometry(1.55, 1, 1.25), '#fbefd9', 0, .5, 0), r, mesh(new T.BoxGeometry(.32, .58, .05), '#7b5235', .3, .29, .63));
  g.win = new T.Mesh(new T.BoxGeometry(.34, .3, .05), new T.MeshBasicMaterial({ color: '#9ed3e6' })); g.win.position.set(-.35, .58, .63); g.add(g.win); return g;
}
export function windmill() {
  const g = group(mesh(cyl(.42, .75, 3, 10), '#fbf4e4', 0, 1.5, 0), mesh(new T.ConeGeometry(.58, .7, 10), '#d8604a', 0, 3.35, 0), mesh(new T.BoxGeometry(.4, .7, .1), '#7b5235', 0, .35, .72));
  const b = new T.Group(); b.position.set(0, 2.75, .72); b.add(mesh(ball(.14), '#6d4630'));
  for (let i = 0; i < 4; i++) { const a = group(mesh(new T.BoxGeometry(.07, 1.6, .05), '#6d4630', 0, .85, 0), mesh(new T.BoxGeometry(.42, 1.2, .03), i % 2 ? '#ffd44a' : '#fff', .22, 1, 0)); a.rotation.z = i * Math.PI / 2; b.add(a); }
  g.add(b); g.blades = b; return g;
}
export function flag() {
  const g = group(mesh(cyl(.05, .06, 2.6, 8), '#f4f4f0', 0, 1.3, 0)), geo = new T.PlaneGeometry(1.3, .6, 10, 1); geo.translate(.65, 0, 0);
  const f = mesh(geo, new T.MeshStandardMaterial({ roughness: .72, color: '#e8443a', side: T.DoubleSide }), 0, 2.25, 0); g.add(f); g.cloth = f;
  g.blow = (t, k) => { f.rotation.y = k < 0 ? Math.PI : 0; const p = geo.attributes.position, a = Math.abs(k); for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(x * 4 - t * 7) * .12 * x * a); } p.needsUpdate = true; f.rotation.z = -(1 - clamp(a)) * 1.25 * 1; };
  return g;
}
export function factory() {
  return bake(group(mesh(new T.BoxGeometry(1.9, 1, 1.1), '#a9b2b8', 0, .5, 0), mesh(new T.BoxGeometry(1.9, .16, 1.15), '#7f8a91', 0, 1.05, 0), mesh(cyl(.16, .22, 1.7), '#d9d3c7', -.5, 1.6, -.2), mesh(cyl(.17, .18, .25), '#d8604a', -.5, 2.3, -.2), mesh(cyl(.16, .22, 1.35), '#d9d3c7', .15, 1.5, -.2), mesh(cyl(.17, .18, .25), '#d8604a', .15, 2.05, -.2)));
}
export function solar() {
  const p = mesh(new T.BoxGeometry(1.3, .07, .85), '#24548c', 0, .62, 0); p.rotation.x = .55;
  const g = group(p, mesh(cyl(.05, .05, .6, 8), '#8a959c', 0, .3, 0));
  for (let i = -1; i <= 1; i++) { const l = mesh(new T.BoxGeometry(.03, .08, .85), '#cfe3f2', i * .42, .62, 0); l.rotation.x = .55; g.add(l); } return bake(g);
}
// 재료의 결. 그림 파일 없이 캔버스에 그려 큰 면이 밋밋하지 않게 한다.
const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), rnd(17)); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
let soilT, grassT, woodT;
export const soilTex = () => soilT ??= tex(512, 256, (g, r) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 256); [[0, '#e9dccb'], [58, '#cdb8a2'], [120, '#b39c88'], [190, '#94806f']].forEach(([y, c]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 256); for (let x = 0; x <= 512; x += 16) g.lineTo(x, y ? y + Math.sin(x / 512 * 6.283 * 2 + y) * 6 + Math.sin(x / 512 * 6.283 * 5 + y) * 3 : 0); g.lineTo(512, 256); g.fill(); }); for (let i = 0; i < 90; i++) { const x = 14 + r() * 484, y = 20 + r() * 228, a = 2 + r() * 6; g.fillStyle = ['#f3e8d8', '#7d6a5b', '#a8947f'][i % 3]; g.globalAlpha = .55; g.beginPath(); g.ellipse(x, y, a * 1.5, a, r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; });
export const grassTex = () => grassT ??= tex(256, 256, (g, r) => { g.fillStyle = '#ececec'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { g.fillStyle = r() < .5 ? '#ffffff' : '#c4c9b8'; g.globalAlpha = .35; g.fillRect(r() * 256, r() * 256, 2, 2 + r() * 5); } g.globalAlpha = 1; });
export const woodTex = () => woodT ??= tex(1024, 512, (g, r) => { for (let p = 0; p < 4; p++) { const y = p * 128, l = 78 + r() * 14; g.fillStyle = `hsl(27 34% ${l}%)`; g.fillRect(0, y, 1024, 128); for (let i = 0; i < 46; i++) { const a = y + r() * 126, b = r() * 6.3; g.strokeStyle = '#6b4427'; g.globalAlpha = .05 + r() * .13; g.lineWidth = .8 + r() * 1.8; g.beginPath(); for (let x = 0; x <= 1024; x += 32) g.lineTo(x, a + Math.sin(x / 1024 * 6.283 + b) * 5); g.stroke(); } g.globalAlpha = .75; g.fillStyle = '#3d2616'; g.fillRect(0, y, 1024, 3); g.globalAlpha = 1; } });
// 풀, 보리, 꽃처럼 많은 것은 한 번에 그린다.
export function tufts(list, { color = '#6fb04f', h = .34, w = .05 } = {}) {
  const g = new T.ConeGeometry(w, h, 4); g.translate(0, h / 2, 0);
  const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ roughness: .72, color }), list.length), o = new T.Object3D(), r = rnd(77), c = new T.Color();
  list.forEach(([x, y, z], i) => { o.position.set(x, y, z); o.rotation.set((r() - .5) * .5, r() * 6, (r() - .5) * .5); o.scale.setScalar(.7 + r() * .7); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(color).multiplyScalar(.82 + r() * .36)); });
  m.material.color.set('#fff'); m.castShadow = true; m.paint = col => { const q = rnd(5); for (let i = 0; i < list.length; i++) m.setColorAt(i, c.set(col).multiplyScalar(.82 + q() * .36)); m.instanceColor.needsUpdate = true; }; return m;
}
export const scatter = (n, seed, f) => { const r = rnd(seed), out = []; let k = 0; while (out.length < n && k++ < n * 20) { const p = f(r); if (p) out.push(p); } return out; };
