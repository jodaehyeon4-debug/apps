// 녹음할 말의 목록. node test/voices.mjs > voices.json
import { STAGES, WORDS, JNAME, SOUND, compose } from '../js/data.js';
import { LINES, teachLines } from '../js/lines.js';
const non = {}; // 없는 글자 → 소리가 같은 대표 글자
for (const s of STAGES) for (const w of s.words) for (const j of s.tray) { const W = WORDS[w], c = compose(W.base, j, W.at); if (!WORDS[c]) non[c] = compose(W.base, SOUND[j], W.at); }
console.log(JSON.stringify({ words: Object.keys(WORDS), names: Object.values(JNAME), lines: LINES, teach: teachLines(), non }));
