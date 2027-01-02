// node test/runq.mjs : 말씨 달리기 문제가 25개 표현을 모두 갖추고 보기가 모자라지 않은지 봄
import { readFileSync } from 'fs';
const d = new Function(readFileSync(new URL('../js/data.js', import.meta.url), 'utf8') + readFileSync(new URL('../js/run.js', import.meta.url), 'utf8').split('const Run =')[0] + ';return {W,DOGAM,RUNQ}')();
let bad = 0; for (const id of d.DOGAM) { const q = d.RUNQ[id]; const c = d.DOGAM.filter(x => x !== id && !q.no.includes(x) && !d.RUNQ[x].no.includes(id) && d.W[x].k === d.W[id].k); if (q.q.length !== 2 || c.length < 3 || q.no.some(x => !d.W[x])) { bad++; console.log('나쁨', id, c.length); } }
console.log(bad ? '실패' : '통과', d.DOGAM.length);
