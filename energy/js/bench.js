// 작업대: '에너지의 모습'과 '발전소'가 함께 쓰는 부품과 손잡이
import { T, C, clamp, lerp, mesh, group, mat, house, tufts, scatter, soilTex, grassTex } from './kit.js';
import { ramp } from './view.js';
import { el } from './lab.js';
export { T, C, clamp, lerp, mesh, group, mat, el, ramp };
const $ = s => document.querySelector(s);
// 에너지의 이름과 색. 모든 실험에서 똑같이 쓴다.
export const E = { pos: ['위치 에너지', '#0b8a79'], mov: ['운동 에너지', '#2468d8'], heat: ['열에너지', '#d9401b'], chem: ['화학 에너지', '#8b5a2b'], elec: ['전기 에너지', '#7b3fe4'], light: ['빛에너지', '#b87900'], nuc: ['핵에너지', '#b8175a'] };
export const part = (k, v, name) => [name || E[k][0], E[k][1], v];
export const box = (w, h, d, c, x = 0, y = 0, z = 0) => mesh(new T.BoxGeometry(w, h, d), c, x, y, z);
export const cyl = (a, b, h, c, x = 0, y = 0, z = 0, n = 24) => mesh(new T.CylinderGeometry(a, b, h, n), c, x, y, z);
export const ball = (r, c, x = 0, y = 0, z = 0) => mesh(new T.SphereGeometry(r, 26, 18), c, x, y, z);
export const glass = (c, o = .35) => new T.MeshPhongMaterial({ color: c, transparent: true, opacity: o, shininess: 90, specular: '#ffffff', depthWrite: false });
export function pipe(pts, r, c, z = 0) { const p = new T.CurvePath(), v = pts.map(q => new T.Vector3(q[0], q[1], q[2] ?? z)); for (let i = 1; i < v.length; i++) p.add(new T.LineCurve3(v[i - 1], v[i])); const g = group(); for (let i = 1; i < v.length; i++) { g.add(mesh(new T.TubeGeometry(new T.LineCurve3(v[i - 1], v[i]), 1, r, 14), c)); if (i < v.length - 1) { const b = mesh(new T.SphereGeometry(r * 1.02, 14, 10), c, v[i].x, v[i].y, v[i].z); g.add(b); } } return g; }
// 땅 도막: 흙의 층과 풀의 결이 보인다
function slab(w, h, c, map, unit, x, y, d) { const g = new T.BoxGeometry(w, h, d), uv = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < uv.count; i++) { const k = Math.abs(n.getX(i)) > .5 ? d : w; uv.setX(i, uv.getX(i) * k / unit + x * .13); if (n.getY(i) > .5) uv.setY(i, uv.getY(i) * d / unit); } return mesh(g, new T.MeshStandardMaterial({ color: c, map: map(), roughness: .95 }), x, y, 0); }
export function setup(S, { floor = '#76905a', soil = '#7c6453', cut = [], fit } = {}) {
  const { L } = S; $('#stage').classList.add('bench'); L.view.bench(true); L.view.fit = fit; L.bench = () => { }; const V = L.view, D = 5.4; let x = -10; const seg = [];
  for (const [a, b, d] of [...cut, [10, 10, 0]]) { if (a > x) seg.push([x, a, 0]); if (b > a) seg.push([a, b, d]); x = b; }
  for (const [a, b, d] of seg) { const w = b - a, m = (a + b) / 2, h = 1.75 - d; if (h > .05) { V.prop(slab(w, h, soil, soilTex, 5, m, -d - h / 2, D)); if (!d) V.prop(slab(w, .16, floor, grassTex, 2.5, m, -.07, D + .02)); } }
  if (cut.length) V.prop(box(20, 1.75, .2, soil, 0, -.875, -D / 2)); V.prop(box(20, .28, D, '#4a3526', 0, -1.89, 0));
  if (floor === '#76905a') V.prop(tufts(scatter(130, 9, r => { const X = -9.8 + r() * 19.6, back = r() < .7; return cut.some(([a, b]) => X > a - .1 && X < b + .1) ? null : [X, 0, back ? -2.6 + r() * .9 : 2.45 + r() * .2]; }), { color: '#667f4b', h: .26, w: .045 })); L.view.size(); return L;
}
// 자석과 구리선으로 된 발전기. 축은 x 방향이다.
export function gen(x, y, s = 1) {
  const g = group(), r = g.rotor = group(cyl(.1, .1, 2.6, '#cfd8dc')); r.children[0].rotation.z = Math.PI / 2;
  const a = box(1.15, .5, .62, '#e0401b', 0, .28, 0), b = box(1.15, .5, .62, '#3567d6', 0, -.28, 0); r.add(a, b); g.add(r);
  for (const k of [-1, 1]) for (let i = 0; i < 6; i++) { const t = mesh(new T.TorusGeometry(.36, .055, 8, 22), '#d9822b', (i - 2.5) * .2, k * 1.02, 0); t.rotation.y = Math.PI / 2; t.scale.set(1.35, .55, 1); g.add(t); }
  g.add(box(1.9, .16, 1.3, '#78909c', 0, 1.36, 0), box(1.9, .16, 1.3, '#78909c', 0, -1.36, 0), box(.16, 2.8, 1.3, '#90a4ae', -.98, 0, -.35), box(.16, 2.8, 1.3, '#90a4ae', .98, 0, -.35), box(1.9, 2.7, .12, '#546e7a', 0, 0, -.95));
  g.position.set(x, y, .2); g.scale.setScalar(s); return g;
}
// 수증기로 도는 날개바퀴
export function turbine(x, y, s = 1) { const g = group(); for (let i = 0; i < 5; i++) { const R = .55 + i * .16, w = group(cyl(.2, .2, .12, '#90a4ae')); w.children[0].rotation.z = Math.PI / 2; for (let k = 0; k < 12; k++) { const b = box(.05, R, .2, k % 3 ? '#b0bec5' : '#eceff1', 0, R / 2, 0); b.rotation.y = .5; const h = group(b); h.rotation.x = k / 12 * 6.283; w.add(h); } w.position.x = (i - 2) * .42; g.add(w); } const a = cyl(.1, .1, 3.2, '#cfd8dc'); a.rotation.z = Math.PI / 2; g.add(a); g.position.set(x, y, .2); g.scale.setScalar(s); return g; }
// 마을. set(0~1)만큼 창문에 불이 켜진다.
export function town(S, x0, n = 6, dx = 1.35) { const V = S.L.view, W = []; for (let i = 0; i < n; i++) { const h = house(['#d8604a', '#e59a3c', '#5b8fc7'][i % 3]); h.position.set(x0 + (i % 3) * dx + (i > 2 ? .5 : 0), 0, i > 2 ? 1.4 : -1.3); h.scale.setScalar(.72); h.win.material = new T.MeshBasicMaterial({ color: '#33424c' }); h.win.scale.set(1.5, 1.4, 1); V.prop(h); W.push(h); } const tag = S.L.tag('', x0 + dx * 1.2, 2.5, 'tag'); let last = -1; return { n: 0, set(p) { const k = p < .04 ? 0 : Math.min(n, Math.round(p * n)); this.n = k; W.forEach((h, i) => h.win.material.color.set(i < k ? '#ffd83a' : '#33424c')); if (k !== last) { last = k; tag.e.textContent = k ? `불 켜진 집 ${k}채` : '불이 꺼졌어요'; } }, tag }; }
// 아파트 한 동. 창문 하나가 전기 100kW만큼이다.
export function flats(S, x, cols = 5, rows = 4) {
  const V = S.L.view, W = [], w = cols * .62 + .5, h = rows * .72 + .55, g = group(box(w, h, 1.5, '#d9cdb8', 0, h / 2, 0), box(w + .2, .16, 1.7, '#8c5a43', 0, h + .08, 0), box(.5, .42, .1, '#5a3f30', 0, .21, .78)); g.position.set(x, 0, -.4); V.prop(g);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const m = new T.Mesh(new T.BoxGeometry(.4, .46, .06), new T.MeshBasicMaterial({ color: '#33424c' })); m.position.set((i - (cols - 1) / 2) * .62, .82 + j * .72, .77); g.add(m); W.push(m); }
  const tag = S.L.tag('', x, h + 1, 'tag'); let last = -1;
  return { n: 0, set(p) { const k = Math.round(clamp(p) * W.length); this.n = k; if (k === last) return; last = k; W.forEach((m, i) => m.material.color.set(i < k ? '#ffd257' : '#33424c')); tag.e.textContent = k ? `불 켜진 창문 ${k}개` : '불이 꺼졌어요'; }, tag };
}
export function bulb(x, y, s = 1) { const m = new T.MeshStandardMaterial({ roughness: .25, color: '#dfe7ea', emissive: '#ffcf33', emissiveIntensity: 0 }), g = group(mesh(new T.SphereGeometry(.42, 24, 18), m, 0, .5, 0), cyl(.2, .2, .3, '#78909c')), h = new T.Mesh(new T.PlaneGeometry(4.4, 4.4), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;uniform float k;void main(){float r=length(q);gl_FragColor=vec4(1.,.86,.25,k*pow(max(0.,1.-r),1.8));}' })); h.position.set(0, .5, .5); g.add(h); g.position.set(x, y, .4); g.scale.setScalar(s); g.set = k => { m.emissiveIntensity = clamp(k) * 1; m.color.set('#dfe7ea').lerp(C('#fff0a8'), clamp(k)); h.material.uniforms.k.value = clamp(k) * .9; }; return g; }
// 불꽃: 아래는 노랗고 위로 갈수록 붉어지며 일렁인다
export function flame(x, y, s = 1) {
  const u = { k: { value: 0 }, t: { value: 0 } }, m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 q;uniform float k,t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float body(vec2 p,float g){float w=(n(vec2(p.x*3.,p.y*2.6-t*2.4))-.5)*.34*p.y*2.;float x=(p.x+w-.5)*2.;float tongue=.62+.38*pow(abs(cos(x*7.8+n(vec2(t*.6,x*2.))*1.2)),.8);float top=g*tongue*(1.-pow(abs(x),2.6))*(.82+.3*n(vec2(x*4.+7.,t*1.9)));return top-p.y;}
void main(){float g=.3+k*.66,a=body(q,g),b=body(vec2(q.x,q.y*1.55),g*.94),c=body(vec2(q.x,q.y*2.9),g*.9);float al=smoothstep(0.,.035,a);if(al<.01)discard;vec3 col=mix(vec3(.93,.2,.04),vec3(1.,.48,.06),smoothstep(0.,.06,b));col=mix(col,vec3(1.,.83,.2),smoothstep(.02,.12,b));col=mix(col,vec3(1.,.97,.74),smoothstep(0.,.1,c));gl_FragColor=vec4(col,al);}` });
  const p = new T.Mesh(new T.PlaneGeometry(2.5, 1.75), m), g = group(p); p.position.set(0, .85, .1); p.renderOrder = 2; g.position.set(x, y, .4); g.scale.setScalar(s); g.fire = 1; g.set = (k, t) => { g.visible = k > .02; u.k.value = clamp(k); u.t.value = t; }; return g;
}
// 손잡이 막대
export function slider(S, a, b, v, name, fn) { const r = el('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = v * 100; r.setAttribute('aria-label', name); r.oninput = () => fn(r.value / 100); const P = $('#panel'); P.className = 'box'; P.replaceChildren(el('span', 'lab', a), r, el('span', 'lab', b)); S.L.view.size(); return r; }
export function buttons(S, list, fn, on = -1) { const P = $('#panel'), sg = el('div', 'seg'); P.className = 'box'; const B = list.map((t, i) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', i === on); b.onclick = () => { B.forEach(x => x.setAttribute('aria-pressed', x === b)); fn(i, b); }; sg.append(b); return b; }); P.replaceChildren(sg); S.L.view.size(); return B; }
// 조건이 sec초 동안 이어질 때까지
export const hold = (L, f, sec) => { let t = null; return L.until(() => { if (!f()) { t = null; return false; } t ??= L.view.time; return L.view.time - t >= sec; }); };
// 에너지 이름표: 어떤 에너지가 어디에 있는지 같은 색으로 붙인다
export function name(S, k, x, y, t) { const m = S.L.tag(t || E[k][0], x, y, 'tag en'); m.e.style.background = E[k][1]; return m; }
