// node test/shot.mjs <폭> <높이> <이름> : 가상 아이가 놀면서 화면을 찍고, 오류를 적는다.
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const [w, h, name, list = 'title,teach,b0,b3,b14,map,book,shop,teacher'] = process.argv.slice(2);
const b = await pw.chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: true, reducedMotion: 'reduce' });
p.on('pageerror', (e) => console.log('오류', e.message, e.stack?.split('\n')[1])); p.on('console', (m) => m.type() === 'error' && console.log('콘솔', m.text()));
p.setDefaultTimeout(9000); const S = (n) => p.screenshot({ path: `/tmp/s_${name}_${n}.jpg`, type: 'jpeg', quality: 80 });
await p.goto('http://localhost:8123/batchim/'); await p.waitForSelector('.play');
const T = list.split(',');
if (T.includes('title')) await S('title');
await p.click('.play'); await p.waitForTimeout(900); if (T.includes('teach')) { await S('story'); for (let i = 0; i < 3; i++) await p.click('.nx'); await p.waitForTimeout(900); await S('teach'); }
await p.evaluate(() => { const S = __game.S; S.open = true; for (const w of ['문', '물', '곰', '공', '별', '빗']) S.found[w] = 1; S.coins = 30; S.stars = { 0: 3, 1: 2 }; S.jong = { ㄴ: { n: 12, ok: 9, r: [1] }, ㄹ: { n: 9, ok: 4, r: [1] } }; S.mix = { ㄹㄴ: 3 }; });
for (const t of T.filter((x) => /^b\d/.test(x))) {
  const i = +t.slice(1); await p.evaluate(async (i) => { const g = __game; await g.begin(i === 99 ? g.endless(4) : g.STAGES[i]); }, i);
  // 빨리 감기: 규칙만 앞으로 돌린 뒤 그린다.
  await p.waitForTimeout(400); await p.evaluate(async () => { const { Bot } = await import('./js/battle.js'); const b = __game.battle; const k = new Bot(b, { think: 5 }); __game.view.tut = b.s.i ? 0 : 3; for (let t = 0; t < (b.s.i ? 32 : 2.5); t += 0.05) { b.step(0.05); if (b.s.i) k.step(0.05); b.ev.length = 0; } b.gauge = Math.max(b.gauge, 62); });
  await p.waitForTimeout(500); await S(t);
  await p.evaluate(() => { const g = __game, b = g.battle; const l = b.lanes.filter((q) => q.target).sort((x, y) => b.mons.find((m) => m.id === x.target).x - b.mons.find((m) => m.id === y.target).x)[0]; if (!l) return; l.lock = 0; const m = b.mons.find((q) => q.id === l.target); const ws = m.wants[0].w; const k = b.tray.findIndex((q) => { const c = ws.charCodeAt(l.at); return ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'[(c - 0xac00) % 28] === q.j; }); b.tray[k].cd = 0; b.tray[k].slime = 0; g.view.onCast(l.i, k); });
  await p.waitForTimeout(260); await S(t + 'x');
}
await p.evaluate(() => __game.map()); await p.waitForTimeout(500); if (T.includes('map')) await S('map');
for (const [n, s] of [['book', '.book'], ['shop', '.shop-go'], ['teacher', '.tch-go']]) if (T.includes(n)) { if (n === 'teacher') { await p.hover(s); await p.mouse.down(); await p.waitForTimeout(1400); await p.mouse.up(); } else await p.click(s); await p.waitForTimeout(500); await S(n); if (n === 'book') { await p.click('.w:not(.no)'); await p.waitForTimeout(400); await S('word'); await p.click('.x'); } await p.click('.bk'); await p.waitForTimeout(200); }
await b.close();
