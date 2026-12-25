// 주인공, 태엽 생쥐, 주울 것: 마을과 시계판이 함께 쓰는 움직임
import { T, merge, mesh, mat, box, cyl, sph, cone, tor } from './gfx.js'; import { Char } from './chars.js'; import { gearGeo } from './town.js';
const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)); export const turn = (a, b, k) => { const d = ((b - a + PI * 5) % (PI * 2)) - PI; return a + d * Math.min(1, k); };
export class Hero {
  constructor(sc, look, { x = 0, z = 0, sp = 6, jump = 8, s = 1, hp = 5 } = {}) { this.c = new Char(look.c, look.h, { me: true, color: '#ffc21f' }); this.c.arrow.visible = false; this.c.g.scale.setScalar(s); sc.add(this.c.g); Object.assign(this, { x, y: 0, z, vy: 0, sp, jump, s, hp, max: hp, inv: 0, kx: 0, kz: 0, ry: 0, an: 0, air: 0, lock: 0, safe: [x, z], mv: 0, slow: 1, ap: 0, coy: 0, buf: 0 }); }
  // w: { floor(x,z,y), solid(p) }, i: { x, z, ap }. 물에 빠지면 'splash'를 돌려준다
  step(dt, i, w, fx) {
    let ev = 0; this.inv = Math.max(0, this.inv - dt); this.buf -= dt; this.coy -= dt; if (i.ap != this.ap) { this.ap = i.ap; this.buf = .12; } const f0 = w.floor(this.x, this.z, this.y), lock = this.lock; let ix = lock ? 0 : i.x, iz = lock ? 0 : i.z; const v = this.sp * this.slow; this.mv = Math.hypot(ix, iz);
    this.x += (ix * v + this.kx) * dt; this.z += (iz * v + this.kz) * dt; const kd = Math.exp(-dt * 6); this.kx *= kd; this.kz *= kd; if (this.mv > .1) this.ry = turn(this.ry, Math.atan2(ix, iz), dt * 14); w.solid(this, .42 * this.s);
    const g = w.floor(this.x, this.z, this.y); if (this.y <= g + .02 && this.vy <= 0) { if (this.air > .25) { fx('land'); ev = 'land'; } this.y = g; this.vy = 0; this.air = 0; this.coy = .09; if (g == 0 && !w.shaky?.(this.x, this.z)) this.safe = [this.x, this.z]; } else { this.air += dt; this.vy -= 26 * dt; this.y += this.vy * dt; if (this.y < g && this.vy <= 0 && g > -5) { this.y = g; this.vy = 0; } }
    if (this.buf > 0 && this.coy > 0 && !lock && w.canJump !== false) { this.vy = this.jump; this.y += .03; this.air = .01; this.coy = this.buf = 0; fx('jump'); ev = 'jump'; } if (this.y < -1.4) ev = 'splash'; return ev;
  }
  launch(v, fx) { this.vy = v; this.y += .05; this.air = .3; this.coy = 0; fx('spring'); }
  hurt(fx, x, z, k = 9) { if (this.inv > 0 || this.hp <= 0) return 0; this.hp--; this.inv = 1.6; if (x != null) { const d = Math.hypot(this.x - x, this.z - z) || 1; this.kx = (this.x - x) / d * k; this.kz = (this.z - z) / d * k; } fx('hurt'); return 1; }
  draw(dt, floor = 0) { const g = this.c.g; g.position.set(this.x, this.y, this.z); g.rotation.y = this.ry; g.visible = this.inv <= 0 || Math.sin(this.inv * 30) > -.3; this.c.pose(dt, { sp: this.lock ? 0 : this.mv * 6, air: this.air > .06, vy: this.vy, an: this.air > .06 ? 0 : this.an }); this.c.shadow(floor); }
}
// 태엽 생쥐: 등에 태엽이 돌고, 정해진 길을 돈다. 위에서 밟으면 튕겨 나간다
let mg, kg; const mouseG = () => mg ||= merge([[sph(.5, 20, 14), '#8f8ba8', { p: [0, .42, 0], s: [.82, .78, 1.15], c2: '#c9c4dc' }], [cone(.2, .4, 14), '#c9c4dc', { p: [0, .38, .66], r: [PI / 2, 0, 0] }], [sph(.09), '#ff7a9a', { p: [0, .4, .86] }], ...[-1, 1].flatMap(s => [[sph(.2, 14, 10), '#8f8ba8', { p: [s * .27, .82, .22], s: [1, 1, .4], c2: '#c9c4dc' }], [sph(.13, 12, 8), '#ffb8c8', { p: [s * .27, .82, .28], s: [1, 1, .4] }], [sph(.075), '#2b2030', { p: [s * .17, .56, .52] }], [sph(.025, 6, 5), '#fff', { p: [s * .15, .59, .585] }], [box(.2, .045, .05, .015), '#2b2030', { p: [s * .18, .68, .5], r: [0, 0, s * .45] }], [cyl(.13, .13, .12, 12), '#d99a3f', { p: [s * .32, .13, .28], r: [0, 0, PI / 2] }], [cyl(.13, .13, .12, 12), '#d99a3f', { p: [s * .32, .13, -.28], r: [0, 0, PI / 2] }]]), [tor(.16, .03, PI * 1.4), '#ff9fb0', { p: [0, .34, -.68], r: [0, PI / 2, 0] }]]);
const keyG = () => kg ||= merge([[cyl(.045, .045, .34, 8), '#d99a3f', { p: [0, .14, 0] }], [tor(.14, .045), '#ffc93f', { p: [.13, .4, 0] }], [tor(.14, .045), '#ffc93f', { p: [-.13, .4, 0] }]]);
export class Mice {
  constructor(sc) { this.sc = sc; this.L = []; }
  add(path, sp = 2.6, s = 1) { const g = new T.Group(), b = new T.Mesh(mouseG(), mat), k = new T.Mesh(keyG(), mat); b.castShadow = true; k.position.set(0, .74, -.18); g.add(b, k); g.scale.setScalar(.01); this.sc.add(g); this.L.push({ g, b, k, path, sp, i: 0, x: path[0][0], z: path[0][1], y: 0, dead: 0, s, a: 0, ry: 0 }); }
  clear() { this.L.forEach(m => this.sc.remove(m.g)); this.L = []; }
  tick(dt, now, h, G) {
    for (const m of this.L) { m.a = Math.min(1, m.a + dt * 2); if (m.dead) { m.dead += dt; m.g.position.y += (6 - m.dead * 18) * dt; m.g.rotation.z += dt * 9; if (m.dead > .8) { this.sc.remove(m.g); m.gone = 1; } continue; }
      const q = m.path[m.i], dx = q[0] - m.x, dz = q[1] - m.z, d = Math.hypot(dx, dz); if (d < .15) m.i = (m.i + 1) % m.path.length; else { m.x += dx / d * m.sp * dt; m.z += dz / d * m.sp * dt; m.ry = turn(m.ry, Math.atan2(dx, dz), dt * 8); } m.g.position.set(m.x, Math.abs(Math.sin(now * 12 + m.sp * 9)) * .07, m.z); m.g.rotation.y = m.ry; m.g.scale.setScalar(m.a * m.s); m.k.rotation.y = now * 7;
      if (!h || h.lock || m.a < 1) continue; const e = Math.hypot(h.x - m.x, h.z - m.z); if (e < .72 * m.s + .2 && Math.abs(h.y) < 1.5) { if (h.vy < -1 && h.y > .35) { m.dead = .01; h.vy = 8.5; h.y += .05; G.fx('stomp'); G.puff(m.x, .5, m.z, ['#c9c4dc', '#ffc93f', '#fff'], 12); G.coin(2, m.x, m.z); } else if (h.y < .6 && h.hurt(G.fx, m.x, m.z)) G.hurt(); } }
    if (this.L.some(m => m.gone)) this.L = this.L.filter(m => !m.gone);
  }
}
// 주울 것: 동전(작은 태엽)과 황금 톱니
const cg = () => gearGeo(.27, 8, .1, '#ffb52e', '#ffe98a'), gg = () => gearGeo(.62, 10, .24, '#ffc21f', '#fff0a0');
export class Items {
  constructor(sc) { this.sc = sc; this.L = []; this.cg = cg(); this.gg = gg(); }
  add(k, x, y, z, o = {}) { const g = new T.Group(), m = new T.Mesh(k == 'gear' ? this.gg : this.cg, mat); m.castShadow = true; g.add(m); if (k == 'gear') { const h = new T.Mesh(new T.CylinderGeometry(.7, .95, 7, 24, 1, true), beam()); h.position.y = 3; g.add(h); } g.position.set(x, y, z); this.sc.add(g); const q = { k, g, m, x, y, z, a: 0, ...o }; this.L.push(q); return q; }
  clear(k) { this.L = this.L.filter(q => { if (k && q.k != k) return 1; this.sc.remove(q.g); return 0; }); }
  tick(dt, now, h, got) { for (const q of this.L) { q.a = Math.min(1, q.a + dt * 3); q.m.rotation.y = now * 2.4 + q.x; q.m.position.y = Math.sin(now * 2.6 + q.x + q.z) * .1; q.g.scale.setScalar(q.a * (1 + Math.sin(q.a * PI) * .4)); if (h && !h.lock && q.a > .6 && Math.hypot(h.x - q.x, h.z - q.z) < (q.k == 'gear' ? 1.05 : .8) && h.y - q.y < .9 && q.y - h.y < 1.9 * h.s) { q.got = 1; this.sc.remove(q.g); got(q); } } if (this.L.some(q => q.got)) this.L = this.L.filter(q => !q.got); }
}
let bm; const beam = () => bm ||= new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float y;void main(){gl_FragColor=vec4(1.,.82,.35,pow(1.-y,1.6)*.42);}' });
