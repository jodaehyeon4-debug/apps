// node test/run.mjs [주소] : 로봇으로 여섯 마당을 끝까지 가 봄 (playwright-core 필요)
import { chromium } from 'playwright-core';
import { readFileSync } from 'fs';
const url = process.argv[2] || 'http://localhost:8130/malssi/', only = process.argv[3];
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', e => console.log('ERR', e.stack)); await p.goto(url + '?test&skip'); await p.waitForFunction(() => window.__M);
await p.evaluate(readFileSync(new URL('./bot.js', import.meta.url), 'utf8'));
for (const n of only ? [+only] : [1, 2, 3, 4, 5, 6]) { const r = await p.evaluate(n => Bot.run(n), n); console.log(n, r.cleared ? '통과' : '실패', `x${r.x} y${r.y} 엽전${r.coin}/${r.coins} 복${r.bok}/${r.boks} 다침${r.hurt} ${r.time.toFixed(0)}초`); if (!r.cleared || process.argv[4]) console.log(r.log.join('\n')); }
if (!only) { console.log((await p.evaluate(() => Bot.bok())).join('\n')); console.log(await p.evaluate(() => [1, .85, .5, .33].map(Bot.runner).join('\n'))); }
await b.close();
