// 소리로 만들 글을 모두 모은다: node make/dump.mjs > lines.json  → [번호, 목소리, 글]
import { LEVELS, ARCADE } from '../js/levels.js'; import { OPEN, ENDING, BARK, LAUGH, OUCH, vid } from '../js/lines.js'; import { HOW, parts } from '../js/world.js';
const o = new Map(), add = (v, s, say) => o.set(vid(s), [vid(s), v, (say || s).replace('15살', '열다섯 살').replace('밭으로!', '바트로!')]);
[...OPEN, ...ENDING].forEach(([v, s]) => add(v, s)); Object.values(BARK).forEach(s => add('r', s)); add('k', LAUGH); add('k', OUCH);
for (const L of [...LEVELS, ARCADE]) { add('n', L.intro); (L.acts || []).forEach(a => add('k', a.say)); (L.phases || []).forEach(p => add('k', p.say)); if (L.art) { add('n', L.art.e); add('n', L.art.q); } }
// 로봇이 법판을 읽는 소리: 토막으로 만들어 이어 붙인다
const Z = new Set(); [...LEVELS, ARCADE].forEach(L => Object.values(L.zones).forEach(z => Z.add(z.n)));
for (const a of ['어린이', '어른', '노인', '토끼', '곰', '로봇', '수레', '대왕', '누구나']) for (const c of ['no', 'ok']) add('w', parts([a, null, c])[0].join(''));
for (const b of Z) for (const c of ['no', 'rest']) add('w', parts([null, b, c])[1].join('')); add('w', '법을'); for (const c in HOW) add('w', HOW[c].t);
console.log(JSON.stringify([...o.values()]));
