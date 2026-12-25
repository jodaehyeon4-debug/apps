// 동물 친구 25명과 모자 11가지. 친구들은 「작은 섬, 느린 하루」의 이웃들이다(모형은 assets/friends, 빚는 법은 clay.js).
import { T, merge, matChar, sph as sph0, cyl as cyl0, cone as cone0, box, tor, lathe, starGeo, textSprite } from './gfx.js';
import { FR } from './friends.js'; import { rig, clayGeo, clayMat, loadFriends, loadFine, PAR } from './clay.js'; export { loadFriends };
// 여럿이 나올 때는 면 수를 줄인 모형을 쓴다
let Q = 1; export const crowd = n => { Q = n > 9 ? .5 : n > 5 ? .66 : 1; }; const q0 = (v, m) => Math.max(m, Math.round(v * Q));
const sph = (r, a = 16, b = 12) => sph0(r, q0(a, 7), q0(b, 5)), cyl = (a, b, h, n = 18) => cyl0(a, b, h, q0(n, 8)), cone = (r, h, n = 16) => cone0(r, h, n < 8 ? n : q0(n, 7));
// id 종, n 종 이름, nm 이름, hb 즐기는 일, w 입버릇, p 성격, c·l 그림 놀이에 쓰는 색
export const ANIMALS = [
  { id: 'cat', n: '고양이', nm: '나리', hb: '낚시터에서 책 읽기', w: '흥', p: 'calm' }, { id: 'dog', n: '강아지', nm: '누룽지', hb: '숨긴 공 찾아오기', w: '신나라', p: 'brave', ec: '#b67a48' },
  { id: 'rabbit', n: '토끼', nm: '모모', hb: '빨래 널고 꽃 돌보기', w: '깡총', p: 'play' }, { id: 'bear', n: '곰', nm: '포근', hb: '평상에 누워 사과 먹기', w: '느긋', p: 'slow' },
  { id: 'penguin', n: '펭귄', nm: '아차', hb: '넘어지지 않고 걷기 연습', w: '아차차', p: 'play' }, { id: 'frog', n: '개구리', nm: '도랑', hb: '빗방울 소리 모으기', w: '개굴', p: 'odd' },
  { id: 'fox', n: '여우', nm: '노을', hb: '저녁 하늘 그림 그리기', w: '물들어', p: 'calm' }, { id: 'pig', n: '돼지', nm: '꿀떡', hb: '떡에 꽃무늬 찍기', w: '냠냠', p: 'neat' },
  { id: 'duck', n: '오리', nm: '퐁당', hb: '물가에서 노래하기', w: '퐁당', p: 'play' }, { id: 'panda', n: '판다', nm: '댓잎', hb: '대나무 피리 불기', w: '아삭', p: 'slow', c: '#faf3e6', ec: '#5e5968' },
  { id: 'tiger', n: '호랑이', nm: '곶감', hb: '처마에 감 매달아 말리기', w: '어흥', p: 'shy' }, { id: 'elephant', n: '코끼리', nm: '듬직', hb: '무거운 짐 들어 주기', w: '음음', p: 'kind' },
  { id: 'croc', n: '악어', nm: '오이', hb: '단추 달고 옷 꿰매기', w: '말랑', p: 'neat' }, { id: 'hamster', n: '햄스터', nm: '콩이', hb: '완두콩 줄 세워 심기', w: '콩콩', p: 'neat' },
  { id: 'redpanda', n: '레서판다', nm: '다온', hb: '문고리 고쳐 주기', w: '그치이', p: 'kind' }, { id: 'dragon', n: '아기 용', nm: '구름', hb: '비구름에게 인사하기', w: '뭉게', p: 'odd' },
  { id: 'rooster', n: '수탉', nm: '새벽', hb: '아침 체조 앞에서 하기', w: '하나둘', p: 'brave' }, { id: 'capybara', n: '카피바라', nm: '느루', hb: '따끈한 물에 발 담그기', w: '뜨끈', p: 'slow' },
  { id: 'otter', n: '수달', nm: '찰랑', hb: '물수제비 뜨기', w: '퐁퐁', p: 'play' }, { id: 'axolotl', n: '우파루파', nm: '살랑', hb: '물방울 접시에 담기', w: '하늘하늘', p: 'shy' },
  { id: 'hedgehog', n: '고슴도치', nm: '밤송이', hb: '도토리로 단추 만들기', w: '저기', p: 'shy' }, { id: 'koala', n: '코알라', nm: '꾸벅', hb: '잘 자는 자세 찾기', w: '음냐', p: 'slow' },
  { id: 'sheep', n: '양', nm: '몽실', hb: '털실로 작은 모자 뜨기', w: '몽실해', p: 'kind' }, { id: 'goblin', n: '도깨비', nm: '감투', hb: '잃어버린 물건 찾아 주기', w: '금나와라', p: 'odd' }, { id: 'crow', n: '까마귀', nm: '까미', hb: '반짝이는 것 모으기', w: '까악', p: 'odd' },
].map((a, i) => ({ c: FR[i].pal[0], l: FR[i].pal[1], ...a }));
export const HATS = [['없음'], ['야구 모자'], ['왕 리본'], ['꽃'], ['안전모'], ['마법사 모자'], ['요리사 모자'], ['산타 모자'], ['선글라스'], ['갓'], ['프로펠러']].map(x => x[0]);
export const COLORS = ['#ff4d5e', '#2f8bff', '#ffc21f', '#35c25b', '#a45cff', '#ff8a1e', '#19c3d6', '#ff6fb5', '#8a5a3b', '#9bd11f', '#3b4fb8', '#e9e9f2', '#ff9c8a', '#4a4a5e'];
const PI = Math.PI;
function tube(P, R, n = 18, m = 12) {
  n = q0(n, 8); m = q0(m, 7); const c = new T.CatmullRomCurve3(P.map(q => new T.Vector3(...q))), f = c.computeFrenetFrames(n), v = [], ix = [], rr = t => { const x = t * (R.length - 1), i = Math.min(R.length - 2, x | 0), k = x - i, e = k * k * (3 - 2 * k); return R[i] + (R[i + 1] - R[i]) * e; }, ring = (p, a, b, r) => { for (let j = 0; j <= m; j++) { const t = j / m * PI * 2, x = Math.cos(t) * r, y = Math.sin(t) * r; v.push(p.x + a.x * x + b.x * y, p.y + a.y * x + b.y * y, p.z + a.z * x + b.z * y); } };
  const E = (t, i, d) => { const p = c.getPointAt(t), T0 = f.tangents[i]; for (const a of d) { const g = p.clone().addScaledVector(T0, Math.sin(a) * rr(t)); ring(g, f.normals[i], f.binormals[i], rr(t) * Math.cos(a)); } };
  E(0, 0, [-1.5, -1, -.5]); for (let i = 0; i <= n; i++) E(i / n, i, [0]); E(1, n, [.5, 1, 1.5]);
  const L = v.length / 3 / (m + 1); for (let i = 0; i < L - 1; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const dome = (r, l = .5) => new T.SphereGeometry(r, q0(24, 12), q0(12, 6), 0, PI * 2, 0, PI * l), hoop = (r, t, a = PI * 2) => new T.TorusGeometry(r, t, 8, q0(26, 12), a);
function hat(i, H) {
  const y = 1.3; switch (i) {
    case 1: return [[dome(.43), '#2f6bff', { p: [0, y - .17, -.01], s: [1, .86, 1.02], c2: '#5a8cff', ...H }], [hoop(.425, .022), '#1d4bd1', { p: [0, y - .17, -.01], r: [PI / 2, 0, 0], s: [1, 1.02, 1], ...H }], [sph(.3, 22, 10), '#1d4bd1', { p: [0, y - .165, .38], s: [1, .1, .85], r: [.12, 0, 0], ...H }], [sph(.045), '#fff', { p: [0, y + .2, 0], ...H }], [cyl(.1, .1, .02, 20), '#fff', { p: [0, y + .02, .385], r: [1.15, 0, 0], ...H }]];
    case 2: return [[sph(.18, 18, 12), '#ff3d6e', { p: [.19, y + .08, .1], s: [1.15, .85, .55], r: [0, 0, .25], c2: '#ff7a9c', ...H }], [sph(.18, 18, 12), '#ff3d6e', { p: [-.19, y + .08, .1], s: [1.15, .85, .55], r: [0, 0, -.25], c2: '#ff7a9c', ...H }], [sph(.085), '#ffd1dd', { p: [0, y + .07, .14], ...H }]];
    case 3: { const a = [[sph(.075), '#ffb300', { p: [.26, y - .01, .25], s: [1, 1, .7], ...H }]]; for (let k = 0; k < 6; k++) a.push([sph(.08, 14, 10), '#ff86c8', { p: [.26 + Math.cos(k * PI / 3) * .115, y - .01 + Math.sin(k * PI / 3) * .115, .21], s: [1, 1, .6], c2: '#ffb3dc', ...H }]); return a; }
    case 4: return [[dome(.45), '#ffc21f', { p: [0, y - .17, 0], s: [1, .84, 1.05], c2: '#ffd95a', ...H }], [sph(.5, 28, 10), '#ffb300', { p: [0, y - .17, .03], s: [1, .07, 1.08], ...H }], ...[0, 1, -1].map(k => [hoop(.45, .028, PI), '#ffe27a', { p: [k * .13, y - .16, 0], r: [0, PI / 2, 0], s: [1.05, k ? .82 : .88, 1], ...H }]), [cyl(.085, .085, .025, 20), '#35c25b', { p: [0, y - .02, .455], r: [1.25, 0, 0], ...H }]];
    case 5: return [[sph(.56, 28, 10), '#5b3cc4', { p: [0, y - .08, 0], s: [1, .07, 1], ...H }], [cone(.33, .82, 22), '#5b3cc4', { p: [0, y + .32, -.04], r: [-.15, 0, 0], c2: '#9f7bff', ...H }], [hoop(.32, .035), '#ffd93b', { p: [0, y - .02, 0], r: [PI / 2, 0, 0], ...H }], [starGeo(.08, .04, .02), '#ffe45c', { p: [.02, y + .2, .2], r: [-.5, 0, 0], ...H }], [sph(.06), '#ffe45c', { p: [0, y + .73, -.1], ...H }]];
    case 6: return [[cyl(.3, .29, .3, 24), '#fff', { p: [0, y + .02, 0], ...H }], [sph(.23, 18, 12), '#fff', { p: [.17, y + .27, 0], ...H }], [sph(.23, 18, 12), '#fff', { p: [-.17, y + .27, 0], ...H }], [sph(.25, 18, 12), '#fff', { p: [0, y + .31, .08], ...H }], [sph(.23, 18, 12), '#fff', { p: [0, y + .28, -.14], ...H }]];
    case 7: return [[hoop(.35, .085), '#fff', { p: [0, y - .07, 0], r: [PI / 2, 0, 0], ...H }], [tube([[0, y - .06, 0], [0, y + .18, 0], [.1, y + .38, 0], [.3, y + .4, .02]], [.36, .27, .15, .05]), '#e5283f', { ...H }], [sph(.1), '#fff', { p: [.35, y + .38, .02], ...H }]];
    case 8: return [[box(.31, .2, .06, .03), '#20202c', { p: [.18, 1.02, .43], r: [0, .25, 0], c2: '#4a4a66', ...H }], [box(.31, .2, .06, .03), '#20202c', { p: [-.18, 1.02, .43], r: [0, -.25, 0], c2: '#4a4a66', ...H }], [box(.14, .035, .05, .015), '#20202c', { p: [0, 1.07, .47], ...H }]];
    case 9: return [[sph(.66, 30, 10), '#23232b', { p: [0, y - .06, 0], s: [1, .045, 1], ...H }], [cyl(.23, .28, .36, 24), '#2d2d38', { p: [0, y + .13, 0], ...H }], [hoop(.275, .02), '#e5c37a', { p: [0, y - .01, 0], r: [PI / 2, 0, 0], ...H }]];
    case 10: return [[dome(.43), '#ff4d5e', { p: [0, y - .17, 0], s: [1, .84, 1.02], c2: '#ff8a7a', ...H }], [hoop(.425, .025), '#ffd23f', { p: [0, y - .17, 0], r: [PI / 2, 0, 0], ...H }], [cyl(.025, .025, .2), '#555', { p: [0, y + .25, 0], ...H }], [sph(.32, 16, 8), '#ffd93b', { p: [.17, y + .35, 0], s: [.6, .07, .22], ...H }], [sph(.32, 16, 8), '#2fa8ff', { p: [-.17, y + .35, 0], s: [.6, .07, .22], ...H }], [sph(.045), '#fff', { p: [0, y + .36, 0], ...H }]];
  } return [];
}

// 모자는 저마다의 정수리 높이와 머리 너비에 맞춘다
const hatC = {}; function hatGeo(ai, hi) {
  const key = ai + '_' + hi + '_' + Q; if (hatC[key]) return hatC[key]; const r = rig(ai), k = Math.max(.8, Math.min(1.42, r.W / .425)), o = hi == 9 || hi == 6 || hi == 2 || hi == 3 ? Math.min(1.2, k) : k, yb = r.top - 1.3 + (o - 1) * .12;
  return hatC[key] = merge(hat(hi, {}).map(([g, c, m]) => { const p = m.p || [0, 0, 0], s = m.s == null ? [1, 1, 1] : m.s.length ? m.s : [m.s, m.s, m.s]; if (hi == 8) { const e = r.eye, u = e[0] / .18; return [g, c, { ...m, p: [p[0] * u, p[1] - 1.02 + e[1], p[2] - .43 + e[2] + .05], s: s.map((v, i) => v * [u, 1.1, 1][i]) }]; } return [g, c, { ...m, p: [p[0] * o, (p[1] - 1.3) * o + 1.3 + yb, p[2] * o + r.zc * .6], s: s.map(v => v * o) }]; }));
}
// 성격마다 다른 버릇: 빠르기, 들썩임, 고개 기울임, 고개 숙임, 팔 벌림
const TEMPER = { brave: [1.5, 1.7, .03, -.07, .22], play: [1.7, 1.5, .1, 0, .12], kind: [1, 1, .06, .02, .05], slow: [.55, 1.2, .07, .08, 0], calm: [.75, .7, .05, -.02, .02], shy: [1.1, .7, .11, .1, -.06], odd: [1.25, 1.1, .16, -.03, .1], neat: [1, .8, .04, -.05, .06] };
// 표정: 눈, 입 (0 보통 1 활짝 2 어질 3 깜빡 4 놀람 5 시무룩 6 졸림)
const FACES = [[0, 0], [1, 1], [4, 3], [0, 0], [3, 2], [2, 3], [5, 0]];
const blobG = new T.CircleGeometry(.42, 20), blobM = new T.MeshBasicMaterial({ color: 0x1a1030, transparent: true, opacity: .28, depthWrite: false });
export class Char {
  constructor(ai, hi, { color = '#fff', name = '', me = false, lite = false } = {}) {
    ai = (ai | 0) % ANIMALS.length; const g = this.g = new T.Group(), r = this.r = rig(ai), bones = PAR.map((p, i) => { const o = new T.Bone(), h = r.H[i], q = p < 0 ? [0, 0, 0] : r.H[p]; o.position.set(h[0] - q[0], h[1] - q[1], h[2] - q[2]); return o; });
    PAR.forEach((p, i) => { if (p >= 0) bones[p].add(bones[i]); }); this.by = bones[1].position.y;
    this.in = new T.Group(); g.add(this.in); this.in.add(bones[0]); this.in.updateMatrixWorld(true);
    this.b = bones; const fine = !lite && (Q == 1 || me); this.mt = clayMat(ai); this.x = this.mt.userData.u.uX.value; this.m = new T.SkinnedMesh(clayGeo(ai, fine), this.mt); this.m.bind(new T.Skeleton(bones), new T.Matrix4()); this.m.frustumCulled = false; this.in.add(this.m); this.m.castShadow = true;
    if (fine) loadFine(ai).then(() => { this.m.geometry = clayGeo(ai, 1); }, () => { });
    this.ai = ai; if (hi) { const h = this.h = new T.Mesh(hatGeo(ai, hi), matChar); h.position.set(-r.H[2][0], -r.H[2][1], -r.H[2][2]); h.castShadow = true; bones[2].add(h); }
    this.blob = new T.Mesh(blobG, blobM); this.blob.rotation.x = -PI / 2; this.blob.renderOrder = 2; g.add(this.blob);
    this.ring = new T.Mesh(new T.RingGeometry(.46, me ? .62 : .54, 28), new T.MeshBasicMaterial({ color, transparent: true, opacity: .9, depthWrite: false })); this.ring.rotation.x = -PI / 2; this.ring.renderOrder = 3; g.add(this.ring);
    if (name) { this.tag = textSprite(name, { bg: color, c: ['#ffc21f', '#e9e9f2', '#9bd11f'].includes(color) ? '#2b1d2e' : '#fff', h: me ? .5 : .4 }); this.tag.position.y = 2.12; g.add(this.tag); }
    if (me) { const a = this.arrow = new T.Mesh(merge([[cone(.2, .32, 4), '#ffef5a', { r: [PI, 0, 0] }]]), new T.MeshBasicMaterial({ vertexColors: true, depthTest: false, fog: false })); a.renderOrder = 21; a.position.y = 2.6; g.add(a); }
    this.k = TEMPER[ANIMALS[ai].p]; this.t = Math.random() * 9; this.sp = 0; this.face(0); this.bl = 2; this.lk = 0; this.ey = this.ev = 0; this.lx = 0; this.fy = null;
  }
  face(k) { if (this.fc === k) return; this.fc = k; const f = FACES[k]; this.x.x = f[0]; this.x.y = f[1]; this.x.z = k == 3 ? 1 : 0; }
  // an: 0 보통 1 빙글(기절) 2 춤 3 밀치기 4 슬픔 5 들기 6 앉기 7 오르기 8 날갯짓
  pose(dt, { sp = 0, air = 0, an = 0, vy = 0 } = {}) {
    const b = this.b, [tq, am, tilt, nd, op] = this.k, t = this.t += dt * (an == 0 ? 1 + sp * .16 : 1), k = this.sp += (sp - this.sp) * Math.min(1, dt * 12), run = Math.min(1, k / 4), st = 1 - run, w = Math.sin(t * 13), I = this.in, id = Math.sin(t * 2 * tq);
    let bob = id * .012 * am * st, lean = run * .17, L3 = (.05 + op + id * .04 * am) * st, L4 = -L3, rx3 = 0, rx4 = 0, f5 = 0, f6 = 0, sy = 1 + id * .016 * am * st, rz = 0, ry = 0, py = 0, fc = 0, hx = nd * st, hy = 0, hz = Math.sin(t * .8 * tq) * tilt * st, tail = Math.sin(t * 3.2 * tq) * .3 * am;
    if (st > .5 && !an && !air) hy = Math.sin(t * .43 * tq) * Math.sin(t * .17 + 1) * .4;                                  // 가만히 있을 때 둘레를 둘러본다
    if (run > .05) { f5 = w * .8 * run; f6 = -f5; rx3 = -f5; rx4 = f5; L3 += .24 * run; L4 -= .24 * run; bob = Math.abs(w) * .1 * run; sy = 1 + (Math.abs(w) - .5) * .09 * run; rz = w * .07 * run; hz = -w * .05 * run; tail = w * .4; }
    if (air) { L3 = 1.7; L4 = -1.7; f5 = .5; f6 = -.4; sy = 1 + Math.max(-.12, Math.min(.16, vy * .017)); hx = -.12; if (vy < -9) fc = 4; }
    if (an == 1) { fc = 2; ry = t * 9; lean = .22 * Math.sin(t * 7); L3 = 1.1 + Math.sin(t * 9) * .3; L4 = -L3; hz = Math.sin(t * 9) * .25; }
    if (an == 2) { fc = 1; const q = Math.sin(t * 8), p = ANIMALS[this.ai].p; bob = Math.abs(q) * .2; L3 = 2.3 + q * .4; L4 = -2.3 + q * .4; rz = q * .14; ry = Math.sin(t * 4) * .5; sy = 1 + Math.abs(q) * .07 - .03; tail = q * .7; if (p == 'slow' || p == 'calm') { bob *= .45; ry *= .6; } if (p == 'shy') { L3 = .5; L4 = -.5; rx3 = rx4 = -1.1; hz = q * .2; bob *= .6; } if (p == 'neat') { L4 = -.3; rx4 = -.3; ry *= .4; } if (p == 'odd') ry = t * 5; }
    if (an == 3) { rx3 = rx4 = -1.5; lean = .35; fc = 4; }
    if (an == 4) { fc = 5; lean = .12; bob = -.02; sy = .94; hx = .26; hz = Math.sin(t * 1.6) * .05; }
    if (an == 5) { L3 = 2.7; L4 = -2.7; }
    if (an == 6) { f5 = f6 = -1.4; py = -.11; }
    if (an == 7) { L3 = 2.4 + w * .5; L4 = -2.4 + w * .5; rx3 = rx4 = -.5; f5 = w * .5; f6 = -f5; }
    if (an == 8) { const q = Math.sin(t * 26); L3 = 1.5 + q * .8; L4 = -L3; f5 = f6 = .5; }
    if ((this.bl -= dt) < 0) this.bl = 1.5 + Math.random() * 3; this.face(fc == 0 && this.bl < .11 ? 3 : fc);
    // 귀와 꼬리는 용수철처럼 한 박자 늦게 따라온다
    const go = bob * 5 + run * .35 + (air ? -vy * .05 : 0), h = Math.min(dt, .04); this.ev += ((go - this.ey) * 240 - this.ev * 13) * h; this.ey = Math.max(-.6, Math.min(.6, this.ey + this.ev * h));
    const mx = this.r.armMax, arm = v => { const a = Math.abs(v), c = a > .87 ? .87 + (a - .87) * .36 : a; return Math.sign(v) * Math.min(mx, c); };
    b[1].position.y = this.by + bob + py; b[1].rotation.set(lean, ry, rz); b[2].rotation.set(hx - lean * .6, hy, hz - rz * .6, 'YXZ'); b[3].rotation.set(rx3, 0, arm(L3), 'ZYX'); b[4].rotation.set(rx4, 0, arm(L4), 'ZYX'); b[5].rotation.x = f5; b[6].rotation.x = f6;
    const tw = Math.max(0, Math.sin(t * 1.3 * tq + this.ai) - .96) * 6; b[7].rotation.set(-this.ey * .5, 0, -this.ey * .35 - tw); b[8].rotation.set(-this.ey * .5, 0, this.ey * .35); b[10].rotation.set(this.ey * .5, tail, 0);
    b[5].position.y = b[6].position.y = this.r.H[5][1] + py + Math.max(0, bob - .025);
    I.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy)); if (this.arrow) { this.arrow.position.y = (this.tag ? 2.62 : 2.1) + Math.sin(t * 5) * .08; this.arrow.rotation.y = t * 2; }
  }
  shadow(gy) { const h = this.g.position.y - gy, s = this.g.scale.x || 1; const on = gy > -50 && h > -.5; this.blob.visible = this.ring.visible = on; if (on) { this.blob.position.y = -h / s + .03; this.ring.position.y = -h / s + .04; this.blob.scale.setScalar(Math.max(.4, 1 - h * .1)); } }
}
