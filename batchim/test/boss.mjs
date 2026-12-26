// node test/boss.mjs [주소] [판 번호들] : 대장전과 끝없는 밤을 실제 화면으로 끝까지 돌려 본다(네 배 빠르게). 본 재주와 오류를 적는다.
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const [url = 'http://localhost:8123/batchim/', list = '4,9,14,19,24,99'] = process.argv.slice(2);
const b = await pw.chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
await Promise.all(list.split(',').map(async (i) => {
  const err = [], p = await b.newPage({ viewport: { width: 1180, height: 820 }, reducedMotion: 'reduce' }); p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
  await p.goto(url); await p.click('.play', { timeout: 60000 });
  await p.evaluate(async (i) => {
    const g = __game; g.S.open = true; await g.begin(i === 99 ? g.endless(4) : g.STAGES[i]); const { Bot } = await import('./js/battle.js'); const b = g.battle, seen = (window.__seen = {});
    const ev = g.view.event.bind(g.view); g.view.event = (e) => { seen[e.type] = (seen[e.type] || 0) + 1; ev(e); };
    const px = new Proxy(b, { get: (t, q) => (q === 'cast' ? (l, c) => g.view.onCast(l, c) : q === 'smash' ? () => g.view.onSmash() : typeof t[q] === 'function' ? t[q].bind(t) : t[q]) }), k = new Bot(px, { think: 3.4, acc: 0.88 });
    setInterval(() => { for (let n = 0; n < 4 && !b.over; n++) { b.step(0.05); k.step(0.0667); } }, 50); window.__b = b;
  }, +i);
  await p.waitForFunction(() => __b.over, null, { timeout: 170000 }).catch(() => err.push('안 끝남')); await p.waitForTimeout(2600); await p.screenshot({ path: `/tmp/boss_${i}.jpg`, type: 'jpeg', quality: 75 });
  console.log(i, await p.evaluate(() => `${__b.over} ${Math.round(__b.t)}초 하트 ${__b.hearts} 달램 ${__b.happy} ${JSON.stringify(__seen)}`), err.length ? '오류 ' + err.join(' / ') : '오류 없음'); await p.close();
}));
await b.close();
