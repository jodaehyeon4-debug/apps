// 하늘 한 조각의 물리. 너비 6.7km, 높이 3km의 공기를 칸으로 나누어 매 순간 계산한다.
//  - 공기: 부시네스크 근사의 나비에-스토크스 방정식(부력, 압력, 이류, 확산)
//  - 땅: 햇빛 흡수, 스테판-볼츠만 복사, 공기 데우기, 증발, 땅속으로의 전도
//  - 물: 증발, 응결(잠열), 비
// 바람, 구름, 비는 미리 정해 둔 것이 아니라 이 계산에서 생겨난다.
export const NX = 120, NY = 54, DX = 20 / NX, SOIL = 8;
const N = NX * NY, G = 3.26, LC = 2.49, SB = 5.67e-8, CELL = 1.2 * 1005 * DX * 333; // G: 한 칸(333m)마다 단열 냉각(도), CELL: 공기 칸의 열용량(J/m2K)
export const F = 1440; // 화면의 1초가 실제 1440초(하루가 1분)
export const KINDS = {
  sand:   { name: '모래', al: .33, wet: .02, cap: 4.0e4, k: 9,  rough: 1 },
  grass:  { name: '풀밭', al: .2,  wet: .3,  cap: 6.5e4, k: 14, rough: 1.2 },
  wood:   { name: '숲',   al: .12, wet: .55, cap: 9e4,   k: 12, rough: 1.8 },
  water:  { name: '물',   al: .07, wet: 1,   cap: 4.2e6, k: 9000, rough: .8 },
  snow:   { name: '눈',   al: .82, wet: .1,  cap: 3e4,   k: 3,  rough: .8 },
  road:   { name: '아스팔트', al: .07, wet: 0, cap: 6e4, k: 22, rough: 1 }
};
export const qsat = (T, y) => 3.8 * Math.exp(17.27 * T / (T + 237.3)) * Math.exp(y * 333 / 8000);

export class Sky {
  constructor(o = {}) { this.reset(o); }
  reset({ T0 = 18, rh = .6, ground = () => 'grass', hill = () => 0, gas = .78, waterT = T0, drift = 0 } = {}) {
    this.u = new Float32Array((NX + 1) * NY); this.v = new Float32Array(NX * (NY + 1)); this.p = new Float32Array(N);
    this.th = new Float32Array(N); this.qv = new Float32Array(N); this.qc = new Float32Array(N); this.tmp = new Float32Array(N); this.u2 = new Float32Array(this.u.length); this.v2 = new Float32Array(this.v.length);
    this.js = new Int16Array(NX); this.kind = Array(NX); this.soil = new Float32Array(NX * SOIL); this.moist = new Float32Array(NX); this.rain = new Float32Array(NX);
    this.shade = new Float32Array(NX); this.flux = { sun: new Float32Array(NX), abs: new Float32Array(NX), up: new Float32Array(NX), down: new Float32Array(NX), H: new Float32Array(NX), E: new Float32Array(NX) };
    this.base = new Float32Array(NY); this.T0 = T0; this.gas = gas; this.sin = 0; this.t = 0; this.fluid = 1; this.ref = null; this.iters = 26; this.drift = drift; this.lag = T0;
    for (let j = 0; j < NY; j++) this.base[j] = T0 + 1.1 * (j + .5) * DX;
    for (let i = 0; i < NX; i++) {
      const x = -10 + (i + .5) * DX; this.js[i] = Math.max(0, Math.round(hill(x) / DX)); this.kind[i] = ground(x); this.moist[i] = KINDS[this.kind[i]].wet;
      for (let k = 0; k < SOIL; k++) this.soil[i * SOIL + k] = this.kind[i] === 'water' ? waterT : this.kind[i] === 'snow' ? Math.min(T0, 0) : T0 - this.js[i] * DX * 2.1;
      for (let j = 0; j < NY; j++) { const c = j * NX + i, y = (j + .5) * DX, n = Math.sin(i * 12.9898 + j * 78.233) * .06; this.th[c] = this.base[j] + n; this.qv[c] = Math.min(.92, rh) * qsat(this.base[j] - G * y, y) * Math.exp(-Math.max(0, y - 4) * .25); }
    }
    this.sum = { sun: 0, refl: 0, space: 0, sunC: 0 }; this.rate = { sun: 0, refl: 0, space: 0, ground: 0, air: 0, vapor: 0 }; this.E0 = this.store(); this.solid();
  }
  solid() { this.open = new Uint8Array(N); for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) this.open[j * NX + i] = j >= this.js[i] ? 1 : 0; }
  paint(x, kind, r = .8) { for (let i = 0; i < NX; i++) { const X = -10 + (i + .5) * DX; if (Math.abs(X - x) > r || this.kind[i] === kind) continue; const old = this.soil[i * SOIL], was = this.store(); this.kind[i] = kind; this.moist[i] = KINDS[kind].wet; for (let k = 0; k < SOIL; k++) this.soil[i * SOIL + k] = kind === 'water' ? this.T0 : kind === 'snow' ? -2 : Math.min(old, this.T0 + 8); const now = this.store(); for (const q in now) this.E0[q] += now[q] - was[q]; } }
  // 지금 쌓여 있는 에너지(J/m2, 화면 전체 평균)
  store() { let g = 0, a = 0, v = 0; for (let i = 0; i < NX; i++) { const C = KINDS[this.kind[i]].cap; for (let k = 0; k < SOIL; k++) g += C * this.soil[i * SOIL + k]; for (let j = this.js[i]; j < NY; j++) { const c = j * NX + i; a += CELL * this.th[c]; v += CELL * LC * this.qv[c]; } } return { ground: g / NX, air: a / NX, vapor: v / NX }; }
  T(c, j) { return this.th[c] - G * (j + .5) * DX; }
  at(x, y) { const i = Math.min(NX - 1, Math.max(0, Math.floor((x + 10) / DX))), j = Math.min(NY - 1, Math.max(this.js[i], Math.floor(y / DX))), c = j * NX + i; const [u, v] = this.vel(x, y); return { T: this.T(c, j), qv: this.qv[c], qc: this.qc[c], rh: this.qv[c] / qsat(this.T(c, j), y), u, v, ground: this.soil[i * SOIL], i, j }; }
  bil(a, w, h, fx, fy) { fx = fx < 0 ? 0 : fx > w - 1.001 ? w - 1.001 : fx; fy = fy < 0 ? 0 : fy > h - 1.001 ? h - 1.001 : fy; const i = fx | 0, j = fy | 0, s = fx - i, t = fy - j, c = j * w + i; return (a[c] * (1 - s) + a[c + 1] * s) * (1 - t) + (a[c + w] * (1 - s) + a[c + w + 1] * s) * t; }
  vel(x, y) { const X = (x + 10) / DX, Y = y / DX; return [this.bil(this.u, NX + 1, NY, X, Y - .5), this.bil(this.v, NX, NY + 1, X - .5, Y)]; }

  step(dt) { this.t += dt; const s = this.max || 0, n = Math.max(1, Math.min(this.maxSub || 4, Math.ceil(dt * Math.max(s, 1) / DX / .45))); this.surface(dt); for (let k = 0; k < n; k++) { this.motion(dt / n); this.carry(dt / n); } this.water(dt); }

  surface(dt) {
    const S0 = 1000 * Math.pow(Math.max(0, this.sin), 1.08), f = this.flux, fdt = F * dt; let sun = 0, refl = 0, space = 0;
    for (let i = 0; i < NX; i++) {
      const K = KINDS[this.kind[i]], j = this.js[i], c = j * NX + i, s = i * SOIL, Ts = this.soil[s], Ta = this.T(c, j), y = (j + .5) * DX;
      let col = 0; for (let q = j; q < NY; q++) col += this.qc[q * NX + i]; this.shade[i] = 1 - Math.exp(-col * .22);
      const S = S0 * (1 - .8 * this.shade[i]), wind = Math.abs(this.u[j * (NX + 1) + i]) + Math.abs(this.v[(j + 1) * NX + i]) * .5;
      const ab = S * (1 - K.al), up = .97 * SB * (Ts + 273.15) ** 4, dn = Math.min(.98, this.gas * (1 + .2 * this.shade[i])) * SB * (Ta + 273.15) ** 4, ch = (9 + 5 * wind) * K.rough;
      let H = ch * (Ts - Ta), E = Math.max(-20, LC * ch * this.moist[i] * (qsat(Ts, y) - this.qv[c])); H = Math.max(-CELL * 4 / fdt, Math.min(CELL * 4 / fdt, H));
      if (E < 0 && this.qv[c] < .5) E = 0; if (Ts < -1 && E > 15) E = 15;
      // 땅에 닿은 공기 두 칸이 열과 수증기를 받는다
      for (const [q, w] of [[0, .6], [1, .4]]) { this.th[c + q * NX] += w * H * fdt / CELL; this.qv[c + q * NX] += w * E * fdt / CELL / LC; }
      this.soil[s] += (ab - up + dn - H - E) * fdt / K.cap;
      // 땅속으로 전도(물은 위아래로 섞인다)
      const m = Math.max(1, Math.ceil(K.k * fdt / K.cap / .4)); for (let r = 0; r < Math.min(m, 6); r++) { const a = Math.min(.4, K.k * fdt / K.cap / m); for (let k = 0; k < SOIL - 1; k++) { const d = a * (this.soil[s + k] - this.soil[s + k + 1]); this.soil[s + k] -= d; this.soil[s + k + 1] += d; } }
      if (this.moist[i] > K.wet) this.moist[i] -= (this.moist[i] - K.wet) * dt / 25;
      f.sun[i] = S; f.abs[i] = ab; f.up[i] = up; f.down[i] = dn; f.H[i] = H; f.E[i] = E; sun += S0; refl += S0 - ab; space += up - dn;
    }
    // 공기도 우주로 열을 조금씩 내보낸다
    const r = this.drift ? dt / 16 : dt / 45; let cool = 0;
    if (this.drift) { let m = 0; for (let i = 0; i < NX; i++) m += this.soil[i * SOIL + 2]; this.lag += (m / NX - this.lag) * Math.min(1, dt / this.drift); for (let j = 0; j < NY; j++) this.base[j] = this.lag + 1.1 * (j + .5) * DX; } for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const c = j * NX + i; if (!this.open[c]) continue; const d = (this.th[c] - this.base[j]) * r; this.th[c] -= d; cool += d; }
    space += cool * CELL / fdt; const R = this.rate, a = Math.min(1, dt * 1.5), M = this.sum; sun /= NX; refl /= NX; space /= NX;
    M.sun += sun * fdt; M.refl += refl * fdt; M.space += space * fdt; R.sun += (sun - R.sun) * a; R.refl += (refl - R.refl) * a; R.space += (space - R.space) * a;
  }

  motion(dt) {
    const W = NX + 1, { u, v, u2, v2, th, qv, qc, open } = this, B = 1.0 * this.fluid;
    for (let j = 1; j < NY; j++) { let m = 0, n = 0; for (let i = 0; i < NX; i++) { const c = j * NX + i; if (open[c] && open[c - NX]) { m += th[c] + th[c - NX] + .18 * (qv[c] + qv[c - NX]) - .3 * (qc[c] + qc[c - NX]); n++; } } m /= n || 1; for (let i = 0; i < NX; i++) { const c = j * NX + i; if (open[c] && open[c - NX]) v[c] += dt * B * .5 * (th[c] + th[c - NX] + .18 * (qv[c] + qv[c - NX]) - .3 * (qc[c] + qc[c - NX]) - m); } }
    // 스스로 실려 가기
    const d = dt / DX; for (let j = 0; j < NY; j++) for (let i = 1; i < NX; i++) { const c = j * W + i, uu = u[c], vv = .25 * (v[j * NX + i] + v[j * NX + i - 1] + v[(j + 1) * NX + i] + v[(j + 1) * NX + i - 1]); u2[c] = this.bil(u, W, NY, i - uu * d, j - vv * d); }
    for (let j = 1; j < NY; j++) for (let i = 0; i < NX; i++) { const c = j * NX + i, vv = v[c], uu = .25 * (u[j * W + i] + u[j * W + i + 1] + u[(j - 1) * W + i] + u[(j - 1) * W + i + 1]); v2[c] = this.bil(v, NX, NY + 1, i - uu * d, j - vv * d); }
    // 끈적임과 바닥 마찰
    const nu = .012 * dt / DX / DX; for (let j = 0; j < NY; j++) { const top = j > NY - 9 ? (j - NY + 9) / 9 : 0, dr = 1 - dt * (.12 + top * 1.5); for (let i = 1; i < NX; i++) { const c = j * W + i, lo = j ? u2[c - W] : u2[c] * .6, hi = j < NY - 1 ? u2[c + W] : u2[c]; u[c] = open[j * NX + i] && open[j * NX + i - 1] ? (u2[c] + nu * (u2[c - 1] + u2[c + 1] + lo + hi - 4 * u2[c])) * dr : 0; } u[j * W] = u[j * W + NX] = 0; }
    for (let j = 1; j < NY; j++) { const top = j > NY - 9 ? (j - NY + 9) / 9 : 0, dr = 1 - dt * (.12 + top * 1.5); for (let i = 0; i < NX; i++) { const c = j * NX + i, l = i ? v2[c - 1] : v2[c], r = i < NX - 1 ? v2[c + 1] : v2[c]; v[c] = open[c] && open[c - NX] ? (v2[c] + nu * (l + r + v2[c - NX] + v2[c + NX] - 4 * v2[c])) * dr : 0; } }
    for (let i = 0; i < NX; i++) v[i] = v[NY * NX + i] = 0;
    // 압력: 공기가 한곳에 쌓이거나 비지 않게 한다
    const p = this.p, w = 1.75; for (let it = 0; it < (this.iters || 26); it++) for (let rb = 0; rb < 2; rb++) for (let j = 0; j < NY; j++) for (let i = (j + rb) & 1; i < NX; i += 2) {
      const c = j * NX + i; if (!open[c]) continue; let n = 0, s = 0; if (i && open[c - 1]) { n++; s += p[c - 1]; } if (i < NX - 1 && open[c + 1]) { n++; s += p[c + 1]; } if (j && open[c - NX]) { n++; s += p[c - NX]; } if (j < NY - 1) { n++; s += p[c + NX]; }
      const div = u[j * W + i + 1] - u[j * W + i] + v[c + NX] - v[c]; p[c] += w * ((s - div) / n - p[c]); }
    let m = 0; for (let j = 0; j < NY; j++) for (let i = 1; i < NX; i++) { const c = j * NX + i; if (open[c] && open[c - 1]) { const q = u[j * W + i] -= p[c] - p[c - 1]; m = Math.max(m, Math.abs(q)); } }
    for (let j = 1; j < NY; j++) for (let i = 0; i < NX; i++) { const c = j * NX + i; if (open[c] && open[c - NX]) { const q = v[c] -= p[c] - p[c - NX]; m = Math.max(m, Math.abs(q)); } }
    if (m > 6) { const k = 6 / m; for (let c = 0; c < u.length; c++) u[c] *= k; for (let c = 0; c < v.length; c++) v[c] *= k; m = 6; } this.max = m;
  }
  // 열과 물을 나르기: 한 칸이 잃은 만큼 옆 칸이 얻는다(그래서 에너지가 새지 않는다)
  carry(dt) { this.adv(this.th, dt, this.T0); this.adv(this.qv, dt, 0); this.adv(this.qc, dt, 0); }
  adv(a, dt, ref) {
    const W = NX + 1, { u, v, open, tmp } = this, d = dt / DX, K = .010 * dt / DX / DX, lim = (r0, r1) => r0 * r1 <= 0 ? 0 : 2 * r0 * r1 / (r0 + r1); tmp.fill(0);
    for (let j = 0; j < NY; j++) for (let i = 1; i < NX; i++) { const c = j * NX + i; if (!open[c] || !open[c - 1]) continue; const U = u[j * W + i] * d; let q; if (U > 0) { const e = c - 1; q = a[e] - ref + .5 * (1 - U) * (i > 1 && open[e - 1] ? lim(a[e] - a[e - 1], a[c] - a[e]) : 0); } else q = a[c] - ref - .5 * (1 + U) * (i < NX - 1 && open[c + 1] ? lim(a[c] - a[c - 1], a[c + 1] - a[c]) : 0); const f = U * q + K * (a[c - 1] - a[c]); tmp[c - 1] -= f; tmp[c] += f; }
    for (let j = 1; j < NY; j++) { const k2 = K * (j < 4 ? 2.5 : 1); for (let i = 0; i < NX; i++) { const c = j * NX + i, b = c - NX; if (!open[c] || !open[b]) continue; const V = v[c] * d; let q; if (V > 0) q = a[b] - ref + .5 * (1 - V) * (j > 1 && open[b - NX] ? lim(a[b] - a[b - NX], a[c] - a[b]) : 0); else q = a[c] - ref - .5 * (1 + V) * (j < NY - 1 ? lim(a[c] - a[b], a[c + NX] - a[c]) : 0); const f = V * q + k2 * (a[b] - a[c]); tmp[b] -= f; tmp[c] += f; } }
    for (let c = 0; c < N; c++) a[c] += tmp[c];
  }
  water(dt) {
    const { th, qv, qc, open, rain, js } = this; for (let i = 0; i < NX; i++) { let r = 0; for (let j = NY - 1; j >= js[i]; j--) { const c = j * NX + i, y = (j + .5) * DX; if (qc[c] < 0) { qv[c] += qc[c]; th[c] -= -qc[c] * 0; qc[c] = 0; }
        const T = this.T(c, j), qs = qsat(T, y); let dq = (qv[c] - qs) / (1 + LC * qs * 17.27 * 237.3 / (T + 237.3) ** 2); if (dq < 0) dq = Math.max(dq, -qc[c]); if (dq) { qv[c] -= dq; qc[c] += dq; th[c] += LC * dq; }
        if (qc[c] > .7) { const f = (qc[c] - .7) * Math.min(1, dt * .7); qc[c] -= f; r += f; } }
      const k = r / dt; rain[i] += (k - rain[i]) * Math.min(1, dt * 2); if (rain[i] > .02 && this.kind[i] !== 'water') this.moist[i] = Math.min(1, this.moist[i] + rain[i] * dt * .6); }
  }
  // 땅바닥이 받는 공기의 무게 차이: 위에 따뜻한 공기가 많으면 가볍다(저기압)
  press(x, r = 2) { let s = 0, n = 0, m = 0, k = 0; for (let i = 0; i < NX; i++) { let a = 0; for (let j = js0(this, i); j < 30; j++) a += this.th[j * NX + i]; m += a; k++; if (Math.abs(-10 + (i + .5) * DX - x) < r) { s += a; n++; } } return -(s / n - m / k) * DX * 333 * 1.2 * 9.8 / 293 / 100; }
  check() { const s = this.store(), d = {}; for (const k in s) d[k] = s[k] - this.E0[k]; const M = this.sum, kept = d.ground + d.air + d.vapor; return { ...M, ...d, err: M.sun - M.refl - M.space - kept }; }
}
const js0 = (s, i) => s.js[i];
