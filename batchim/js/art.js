// 그림 불러오기와 글자 그리기
import { ACC, compose } from './data.js';
export const FONT = 'Jua, "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';
let map = {}; const img = {}; export const bgs = {};
const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
export async function loadArt(step) {
  map = await fetch('assets/art.json').then((r) => r.json());
  const names = [...new Set(Object.values(map).map((a) => a[0]))];
  await Promise.all([...names.map(async (n) => { img[n] = await load(`assets/${n}.webp`); step(); }), document.fonts.load(`40px Jua`, '받침').then(step)]);
}
export async function loadBg(n) { return (bgs[n] ||= await load(`assets/${n}.webp`)); }
// 제 모양 그대로 오려 낸 그림 주소. h는 높이
export function cutURL(n, h = 160) { const m = map[n], c = document.createElement('canvas'); c.height = Math.min(h, m[4]); c.width = Math.round((c.height * m[3]) / m[4]); c.getContext('2d').drawImage(img[m[0]], m[1], m[2], m[3], m[4], 0, 0, c.width, c.height); return c.toDataURL('image/webp', 0.9); }
export const hasPic = (n) => n in map;
export const ratio = (n) => map[n][3] / map[n][4];

// 그림 n을 (x, y)에 그린다. h는 높이, ax·ay는 기준점(기본은 가운데 아래).
export function pic(g, n, x, y, h, { ax = 0.5, ay = 1, rot = 0, sx = 1, sy = 1, a = 1, flip = false, w } = {}) {
  const m = map[n]; if (!m) return;
  let W = (h * m[3]) / m[4]; if (w && W > w) { h *= w / W; W = w; }
  g.save(); g.globalAlpha *= a; g.translate(x, y); if (rot) g.rotate(rot); g.scale(flip ? -sx : sx, sy);
  g.drawImage(img[m[0]], m[1], m[2], m[3], m[4], -W * ax, -h * ay, W, h); g.restore();
}
export function picURL(n, size = 200, shade = false) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  pic(g, n, size / 2, size / 2, size * 0.92, { ay: 0.5, w: size * 0.92 });
  if (shade) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#b9ab98'; g.fillRect(0, 0, size, size); }
  return c.toDataURL('image/webp', 0.85);
}

// 받침만 색이 다른 글자. 받침은 글자 덩어리 가운데 아래쪽에 떨어져 있는 조각들이다.
const glyphs = new Map();
export function glyph(word, at, jong, size, ink = '#3d2b1f', col = ACC) {
  const key = word + at + size + ink + col; if (glyphs.has(key)) return glyphs.get(key);
  const P = Math.ceil(size * 0.16), w = Math.ceil(size * word.length + P * 2), h = Math.ceil(size + P * 2);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true });
  g.font = `${size}px ${FONT}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = ink;
  const m = g.measureText(word), x0 = (w - m.width) / 2, base = P + size * 0.86; g.fillText(word, x0, base);
  if (jong && at >= 0) {
    const a = x0 + g.measureText(word.slice(0, at)).width, b = x0 + g.measureText(word.slice(0, at + 1)).width;
    const bare = compose(word, '', at);
    const id = g.getImageData(0, 0, w, h), d = id.data, seen = new Int32Array(w * h);
    // 이어진 조각을 찾는다.
    const parts = []; const st = [];
    for (let i = 0; i < w * h; i++) {
      const X = i % w; if (seen[i] || d[i * 4 + 3] < 60 || X < a - 1 || X > b + 1) continue;
      const p = { n: parts.length + 1, t: h, b: 0, px: [] }; st.push(i); seen[i] = p.n;
      while (st.length) { const q = st.pop(), x = q % w, y = (q / w) | 0; p.px.push(q); if (y < p.t) p.t = y; if (y > p.b) p.b = y; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + u, ny = y + v, r = ny * w + nx; if (nx >= 0 && ny >= 0 && nx < w && ny < h && !seen[r] && d[r * 4 + 3] >= 60) { seen[r] = p.n; st.push(r); } } }
      parts.push(p);
    }
    const top = Math.min(...parts.map((p) => p.t)), bot = Math.max(...parts.map((p) => p.b)), H = bot - top;
    const pick = parts.filter((p) => p.t > top + H * 0.47);
    const [r, gg, bb] = col.length === 4 ? [...col.slice(1)].map((q) => parseInt(q + q, 16)) : [1, 3, 5].map((q) => parseInt(col.slice(q, q + 2), 16));
    const mark = new Uint8Array(w * h);
    if (pick.length) for (const p of pick) for (const i of p.px) mark[i] = 1;
    else for (let i = 0; i < w * h; i++) { const X = i % w, Y = (i / w) | 0; if (X >= a && X <= b && Y > top + H * 0.6) mark[i] = 1; }
    // 테두리의 옅은 점까지 함께 물들인다.
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (d[i * 4 + 3] && (mark[i] || (!seen[i] && (mark[i - 1] === 1 || mark[i + 1] === 1 || mark[i - w] === 1 || mark[i + w] === 1)))) { d[i * 4] = r; d[i * 4 + 1] = gg; d[i * 4 + 2] = bb; if (!mark[i]) mark[i] = 2; } }
    g.putImageData(id, 0, 0); c.split = pick.length > 0; void bare;
  }
  glyphs.set(key, c); if (glyphs.size > 260) glyphs.delete(glyphs.keys().next().value);
  return c;
}
export function drawGlyph(g, word, at, jong, x, y, size, o = {}) {
  const c = glyph(word, at, jong, Math.round(size * 2), o.ink, o.col), k = (o.w && c.width / 2 > o.w ? o.w / (c.width / 2) : 1) / 2;
  g.save(); g.globalAlpha *= o.a ?? 1; g.drawImage(c, x - (c.width * k) / 2, y - (c.height * k) / 2, c.width * k, c.height * k); g.restore();
}
export function jamo(g, j, x, y, size, col = '#fff') { g.font = `${size}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = col; const m = g.measureText(j); g.fillText(j, x, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); }
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
