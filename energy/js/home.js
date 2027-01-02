// 첫 화면: 바람개비 발전기에서 나온 전기가 제목 글자를 지나 전구를 켠다
import { T, E, mesh, group, box, cyl, ball, glass, pipe, bulb, setup, ramp, gen, clamp } from './bench.js';
import { cat, kid } from './kit.js';
import { LETTERS } from './letters.js';
const glyph = c => { const [w, L] = LETTERS[c], p = new T.ShapePath(); for (const [k, ...a] of L) k === 'M' ? p.moveTo(...a) : k === 'L' ? p.lineTo(...a) : p.quadraticCurveTo(...a); return [w, p.toShapes()]; };
export function scene(S) {
  const L = setup(S, { fit: [-1.1, 6.9] }), V = L.view, word = V.prop(group()), face = new T.MeshStandardMaterial({ color: '#f3e6cb', roughness: .5 }), side = new T.MeshStandardMaterial({ color: '#c9502b', roughness: .55 }); let x = 0;
  for (const c of '에너지 실험실') { if (c === ' ') { x += .32; continue; } const [w, s] = glyph(c), g = new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 2, curveSegments: 5 }), m = new T.Mesh(g, [face, side]); m.position.x = x; m.castShadow = m.receiveShadow = true; word.add(m); x += w; }
  const k = 2.62; word.scale.setScalar(k); word.updateMatrixWorld(true); const b = new T.Box3().setFromObject(word); word.position.set(-(b.min.x + b.max.x) / 2 + .1, -b.min.y, .3);
  // 풍력 발전기
  const ro = group(ball(.2, '#f3e6cb')); for (let i = 0; i < 3; i++) { const s = new T.Shape(); s.moveTo(-.07, 0); s.quadraticCurveTo(-.3, .5, -.05, 2.1); s.quadraticCurveTo(.07, 2.12, .08, 0); const h = group(mesh(new T.ExtrudeGeometry(s, { depth: .05, bevelEnabled: false }), '#f3e6cb')); h.rotation.z = i * 2.094; ro.add(h); } ro.position.set(-8.3, 4.3, -.9); V.prop(ro); V.prop(cyl(.09, .2, 4.3, '#e6dcc6', -8.3, 2.15, -1.2)); V.prop(box(.4, .4, .8, '#c9502b', -8.3, 4.3, -1.3));
  const lamp = V.prop(bulb(8.6, 1.9, 1.7)); V.prop(cyl(.42, .6, 1.9, '#33464a', 8.6, .95, .4)); const W = [[-8.3, .14], [7.9, .14], [7.9, 1.75], [8.5, 1.75]]; V.prop(pipe(W, .06, '#2c2420', 2.2)); V.lines = [{ pts: W, n: 30, w: .22, c: E.elec[1], on: 1, keep: 1, v: 2, k: 1, z: 2.3 }];
  const c = V.prop(cat()); c.scale.setScalar(.95); c.position.set(-1.05, .02, 2); c.rotation.y = -.35; const top = b.max.y - b.min.y; c.position.set(4.9, top - .05, .75);
  const ch = V.prop(kid({ shirt: '#c9502b', pants: '#33464a' })); ch.position.set(-9.25, 0, 1.7); ch.rotation.y = .5; ch.scale.setScalar(.95);
  let a = 0; V.anim = (t, dt) => { a += dt * (1.1 + Math.sin(t * .5) * .35); ro.rotation.z = -a; lamp.set(.78 + Math.sin(t * .5) * .18); c.tail.rotation.y = Math.sin(t * 1.3) * .12; ch.R.rotation.z = .4 + Math.max(0, Math.sin(t * .7)) * (1.7 + Math.sin(t * 8) * .25); };
}
