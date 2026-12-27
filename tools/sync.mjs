// 웹앱 서랍 자동 채우기. GitHub Actions가 30분마다 돌린다 (.github/workflows/drawer.yml).
//   새 저장소·새 폴더 → 카드 추가 / 게임 이름이 바뀜 → 제목 갱신 / 소개가 크게 바뀜 → 설명 갱신
//   '기획 중' 카드의 주소가 열림 → 체험으로 전환 / 그림이 없거나 오래됨 → 첫 화면을 찍어 넣음
// 사람이 apps.json을 고친 것은 그대로 둔다. 저장소 쪽이 바뀔 때만 손댄다. "lock": true인 카드는 건드리지 않는다.
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const DRY = process.argv.includes('--dry');
const STATE_FILE = 'tools/state.json';
const HUB = 'apps';
const data = JSON.parse(fs.readFileSync('apps.json', 'utf8'));
const state = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : { cards: {} };
const user = data.site.githubUser;
const HOST = `https://${user}.github.io/`;
const DAY = 864e5, now = Date.now();
const token = process.env.GITHUB_TOKEN;
const log = (...a) => console.log(...a);
const notes = [], fresh = new Set(); // fresh: 이번에 새로 만든 카드 (주소가 열린 것을 이미 확인함)
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function get(url, opt = {}) {
  for (let i = 0; ; i++) {
    try { return await fetch(url, { ...opt, signal: AbortSignal.timeout(60000) }); }
    catch (e) { if (i >= 2) throw e; await new Promise(r => setTimeout(r, 2000 * (i + 1))); }
  }
}
async function api(path) {
  const r = await get('https://api.github.com' + path, { headers: { accept: 'application/vnd.github+json', ...(token ? { authorization: 'Bearer ' + token } : {}) } });
  if (r.status === 404 || r.status === 409) return null;
  if (!r.ok) throw new Error(`GitHub API ${r.status} ${path}`);
  return r.json();
}
async function raw(repo, ref, file) {
  const url = `https://raw.githubusercontent.com/${user}/${repo}/${ref}/${file.split('/').map(encodeURIComponent).join('/')}`;
  for (let i = 0; ; i++) { // 없는 파일(404)과 잠깐 못 받은 것을 구별한다. 못 받은 것을 '없음'으로 보면 소개가 README 글로 뒤바뀐다
    const r = await get(url).catch(() => null);
    if (r?.ok) return r.text();
    if (r?.status === 404) return null;
    if (i === 2) throw new Error(`내려받기 실패 ${r?.status ?? ''} ${repo}/${file}`);
    await sleep(3000 * (i + 1));
  }
}
const opens = async url => { try { return (await get(url, { cache: 'no-store' })).ok; } catch { return false; } };

/* ---------- 글 다루기 ---------- */
const decode = s => s.replace(/&(amp|lt|gt|quot|#39|middot|nbsp);/g, (_, k) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", middot: '·', nbsp: ' ' }[k]));
const squash = s => decode(String(s || '')).replace(/\s+/g, ' ').trim();
function cardTitle(t) {
  t = squash(t).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, '');
  for (const cut of [' | ', ' — ', ' – ', ' - ', ': ']) if (t.length > 22 && t.includes(cut)) t = t.split(cut)[0].trim();
  return t.slice(0, 40);
}
function shorten(s, max = 95) {
  s = squash(s); if (s.length <= max) return s;
  const cut = s.slice(0, max), end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return end > 25 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…';
}
function readmeIntro(md) {
  if (!md) return '';
  for (const block of md.replace(/<!--[\s\S]*?-->/g, '').replace(/```[\s\S]*?```/g, '').replace(/^#.*$/gm, '\n').split(/\n\s*\n/)) {
    const line = block.trim();
    if (!line || /^([#>|!<\[]|[-*+] |\d+\. |---)/.test(line)) continue;
    const text = squash(line.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/https?:\/\/\S+/g, ''));
    if (text.length >= 15 && /[가-힣]/.test(text)) return text;
  }
  return '';
}
function similar(a, b) { // 짧은 쪽 글이 긴 쪽에 얼마나 들어 있나 (길이만 달라진 소개는 같은 것으로 봄)
  const g = s => { const m = new Map(); s = s.replace(/\s/g, ''); for (let i = 0; i < s.length - 1; i++) m.set(s.slice(i, i + 2), (m.get(s.slice(i, i + 2)) || 0) + 1); return m; };
  const A = g(a), B = g(b); let hit = 0, na = 0, nb = 0;
  A.forEach((n, k) => hit += Math.min(n, B.get(k) || 0)); A.forEach(n => na += n); B.forEach(n => nb += n);
  return na && nb ? hit / Math.min(na, nb) : 1;
}
const SUBJECT_WORDS = {
  '사회': /역사|조선|고려|전쟁|해전|임금|지도|국토|지리|경제|사회과|문화유산|독립/g, '도덕': /도덕|딜레마|배려|양심|철학/g,
  '과학': /과학|에너지|날씨|생태|실험|동물|식물|지구|우주/g, '수학': /수학|덧셈|뺄셈|곱셈|나눗셈|분수|도형|연산/g,
  '국어': /국어|맞춤법|낱말|글쓰기|독서|속담/g, '영어': /영어|알파벳|영단어/g, '음악': /음악|작곡|악기|노래|리듬/g, '미술': /미술|색칠|그리기/g,
  '체육': /체육|야구|축구|풋살|농구|운동 경기/g, '실과·정보': /코딩|프로그래밍|타자 연습|텃밭|요리/g, '수업 도구': /모둠|투표|학급|교사 화면|발표/g };
function guessSubjects(text) {
  const best = Object.entries(SUBJECT_WORDS).map(([k, re]) => [k, (text.match(re) || []).length]).filter(x => x[1] >= 2).sort((a, b) => b[1] - a[1]);
  return best.length ? [best[0][0]] : ['새로 올라온 앱'];
}
function guessGrades(text) {
  const out = new Set();
  for (const m of text.matchAll(/([1-6])\s*[~∼–-]\s*([1-6])\s*학년/g)) for (let i = +m[1]; i <= +m[2]; i++) out.add(i);
  for (const m of text.matchAll(/([1-6])\s*학년/g)) out.add(+m[1]);
  return [...out].sort();
}

/* ---------- 저장소 읽기 ---------- */
const locate = c => {
  const u = c.url || c.expect || '';
  if (!u.startsWith(HOST)) return null;
  const [repo, ...rest] = decodeURIComponent(u.slice(HOST.length)).split(/[?#]/)[0].split('/');
  let path = rest.join('/').replace(/index\.html$/, '').replace(/\/$/, '');
  return path.endsWith('.html') ? null : { repo, path };
};
const hubPart = h => Object.fromEntries(['desc', 'subjects', 'grades', 'status', 'pass'].filter(k => h[k] !== undefined).map(k => [k, h[k]]));
async function lastCommit(repo, branch, path) {
  const c = await api(`/repos/${user}/${repo}/commits?sha=${encodeURIComponent(branch)}&per_page=1${path ? '&path=' + encodeURIComponent(path) : ''}`);
  return c?.[0] ? { sha: c[0].sha, date: c[0].commit.committer.date } : null;
}
const tryRead = (...a) => readApp(...a).catch(e => { log(e.message, '(다음 번에 다시 봄)'); return null; });
async function readApp(repo, sha, path) {
  let dir = path, html = await raw(repo, sha, (path ? path + '/' : '') + 'index.html');
  if (html === null && !path && (html = await raw(repo, sha, 'docs/index.html')) !== null) dir = 'docs'; // Pages를 /docs로 켠 저장소
  const at = f => (dir ? dir + '/' : '') + f;
  html ||= '';
  const jump = html.length < 3000 && html.match(/http-equiv=["']refresh["'][^>]*url=([^"'>\s]+)/i);
  const readme = await raw(repo, sha, at('README.md')) || (dir !== path && await raw(repo, sha, 'README.md')) || '';
  let title = html.match(/<title[^>]*>([^<]*)/i)?.[1];
  if (jump && !/^https?:/.test(jump[1])) html = await raw(repo, sha, at(jump[1].replace(/^\.?\//, '').replace(/\/?$/, '/')) + 'index.html') || html;
  title = html.match(/<title[^>]*>([^<]*)/i)?.[1] || title || '';
  const metaTag = (html.match(/<meta[^>]+name=["']description["'][^>]*>/i) || [''])[0];
  const meta = metaTag.match(/content="([^"]*)"/i)?.[1] || metaTag.match(/content='([^']*)'/i)?.[1] || '';
  const hubText = await raw(repo, sha, at('hub.json'));
  let hub = null; try { hub = JSON.parse(hubText); } catch {}
  return { title: squash(title), intro: squash(meta) || readmeIntro(readme), text: squash(title + ' ' + meta) + ' ' + readme.slice(0, 5000), hub };
}

/* ---------- 첫 화면 찍기 ---------- */
let browser;
async function shoot(url, file) {
  if (!browser) {
    if (process.env.CI) execSync('sudo apt-get install -y -qq fonts-noto-cjk || (sudo apt-get update -qq && sudo apt-get install -y -qq fonts-noto-cjk)', { stdio: 'ignore' });
    const { chromium } = await import('playwright-core');
    browser = await chromium.launch({ channel: 'chrome', proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio'] });
  }
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
  try {
    const p = await ctx.newPage();
    const r = await p.goto(url, { waitUntil: 'load', timeout: 90000 });
    if (!r?.ok()) return false;
    await p.waitForTimeout(20000);
    const png = await p.screenshot({ timeout: 90000 }); await p.close();
    const q = await ctx.newPage();
    const jpg = await q.evaluate(async src => {
      const im = new Image(); im.src = src; await im.decode();
      const c = document.createElement('canvas'); c.width = 640; c.height = 360;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 640, 360);
      const d = g.getImageData(0, 0, 640, 360).data; let s = 0, s2 = 0, n = 0;
      for (let i = 0; i < d.length; i += 64) { const v = (d[i] + d[i + 1] + d[i + 2]) / 3; s += v; s2 += v * v; n++; }
      return { url: c.toDataURL('image/jpeg', .84), spread: Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2)) };
    }, 'data:image/png;base64,' + png.toString('base64'));
    if (jpg.spread < 6) return false; // 거의 한 가지 색이면 아직 안 뜬 화면
    fs.writeFileSync(file, Buffer.from(jpg.url.split(',')[1], 'base64'));
    return true;
  } catch (e) { log('  그림 실패', url, e.message.slice(0, 120)); return false; }
  finally { await ctx.close(); }
}

/* ---------- 본 작업 ---------- */
const repos = [];
for (let page = 1; ; page++) {
  const r = await api(`/users/${user}/repos?per_page=100&page=${page}`);
  if (!r) throw new Error('저장소 목록을 읽지 못함');
  repos.push(...r); if (r.length < 100) break;
}
const byName = new Map(repos.map(r => [r.name.toLowerCase(), r]));

// 1. 저장소 이름이 바뀐 카드
for (const c of data.apps) {
  const at = locate(c); if (!at || byName.has(at.repo.toLowerCase()) || c.lock) continue;
  const moved = await api(`/repos/${user}/${at.repo}`);
  if (moved && !moved.private && moved.owner.login === user && moved.name !== at.repo) {
    for (const k of ['url', 'expect']) if (c[k]) c[k] = c[k].replace(HOST + at.repo, HOST + moved.name);
    if (c.links) c.links.forEach(l => l.url = l.url.replace(HOST + at.repo + '/', HOST + moved.name + '/'));
    if (c.repo) c.repo = moved.name;
    notes.push(`${c.title}: 저장소 이름 ${at.repo} → ${moved.name}`);
  }
}

// 2. 새 저장소, 새 폴더
const ignoreRepos = new Set((data.site.ignoreRepos || []).map(x => x.toLowerCase()));
const ignorePaths = new Set((data.site.ignorePaths || []).map(x => x.toLowerCase()));
const SKIP_DIR = /^(\.|_|src|source|test|tests|docs|doc|tools|vendor|assets|dist|old|node_modules|thumbs|art)/i;
const have = new Set(data.apps.map(locate).filter(Boolean).map(a => (a.repo + '/' + a.path).toLowerCase()));
for (const r of repos) {
  if (!r.has_pages || (ignoreRepos.has(r.name.toLowerCase()) && r.name !== HUB)) continue;
  const root = await api(`/repos/${user}/${r.name}/contents/?ref=${encodeURIComponent(r.default_branch)}`) || [];
  let paths = [];
  if (r.name !== HUB && root.some(f => f.name === 'index.html')) paths = [''];
  else if (r.name !== HUB && root.some(f => f.name === 'docs' && f.type === 'dir') && await opens(HOST + r.name + '/')) paths = ['']; // Pages를 /docs로 켠 저장소
  else for (const d of root.filter(f => f.type === 'dir' && !SKIP_DIR.test(f.name))) {
    if (have.has(`${r.name}/${d.name}`.toLowerCase())) continue;
    const inside = await api(`/repos/${user}/${r.name}/contents/${encodeURIComponent(d.name)}?ref=${encodeURIComponent(r.default_branch)}`) || [];
    if (inside.some?.(f => f.name === 'index.html')) paths.push(d.name);
  }
  for (const path of paths) {
    const key = `${r.name}/${path}`.toLowerCase();
    if (have.has(key) || ignorePaths.has(key)) continue;
    const url = HOST + r.name + '/' + (path ? encodeURIComponent(path) + '/' : '');
    const commit = await lastCommit(r.name, r.default_branch, path); if (!commit) continue;
    let up = await opens(url);
    while (!up && now - new Date(commit.date) < 15 * 60e3 && Date.now() - now < 2 * 60e3) { await sleep(15000); up = await opens(url); } // 막 올린 폴더는 Pages가 내보낼 때까지 잠깐 기다림 (늦으면 page_build로 다시 돎)
    if (!up) continue;
    const app = await tryRead(r.name, commit.sha, path); if (!app) continue;
    let id = (path || r.name).toLowerCase().replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-|-$/g, '');
    while (data.apps.some(c => c.id === id)) id += '-2';
    const card = { id, title: cardTitle(app.title) || path || r.name, desc: shorten(app.intro || r.description || '새로 올라온 앱이에요.'),
      subjects: guessSubjects(app.text), grades: guessGrades(app.text), status: 'dev', ...(path ? {} : { repo: r.name }), url };
    if (app.hub) for (const k of ['title', 'desc', 'subjects', 'grades', 'status', 'hide', 'pass']) if (app.hub[k] !== undefined) card[k] = app.hub[k];
    data.apps.push(card); have.add(key);
    state.cards[id] = { sha: commit.sha, title: app.title, intro: app.intro, ...(app.hub && { hub: hubPart(app.hub) }), autoThumb: true, shot: 'need' }; fresh.add(id);
    notes.push(`새 카드: ${card.title}`);
  }
}

// 3. 있던 카드
for (const c of data.apps) {
  const at = locate(c); if (!at || c.lock || c.hide) continue;
  const r = byName.get(at.repo.toLowerCase()); if (!r) continue;
  const s = state.cards[c.id] ||= {};
  if (c.expect && !c.url) {
    if (!await opens(c.expect)) continue;
    c.url = c.expect; delete c.expect; if (c.status === 'plan') c.status = 'dev';
    s.autoThumb = true; s.shot = 'need'; delete s.sha;
    notes.push(`${c.title}: 주소가 열려 카드에 연결`);
  }
  const commit = await lastCommit(r.name, r.default_branch, at.path); if (!commit) continue;
  c.updated = commit.date.slice(0, 10);
  if (s.sha === commit.sha) continue;
  const app = await tryRead(r.name, commit.sha, at.path); if (!app) continue;
  if (s.title && app.title && s.title !== app.title) {
    const t = cardTitle(app.title);
    if (t && t !== c.title) { notes.push(`이름 바뀜: ${c.title} → ${t}`); c.title = t; s.shot = 'need'; }
  }
  if (s.intro && app.intro && similar(s.intro, app.intro) < .5) {
    notes.push(`소개 바뀜: ${c.title}`); c.desc = shorten(app.intro); s.shot = 'need';
  }
  if (app.hub) { // hub.json에서 바뀐 항목만 카드에 옮긴다 (손으로 다듬은 나머지는 그대로)
    const hub = hubPart(app.hub);
    const moved = s.hub ? Object.keys(hub).filter(k => JSON.stringify(hub[k]) !== JSON.stringify(s.hub[k])) : [];
    for (const k of moved) c[k] = hub[k];
    if (moved.length) notes.push(`hub.json 바뀜: ${c.title}`);
    if (moved.includes('desc')) s.shot = 'need';
    s.hub = hub;
  }
  s.sha = commit.sha; if (app.title) s.title = app.title; if (app.intro) s.intro = app.intro;
}

// 4. 그림
for (const c of data.apps) {
  const s = state.cards[c.id], at = locate(c); if (!s || !c.url || c.lock || !at) continue;
  const stale = s.autoThumb && s.shotSha !== s.sha && now - (s.shotAt || 0) > 3 * DAY;
  if (c.thumb && s.shot !== 'need' && !stale) continue;
  const commit = await lastCommit(at.repo, byName.get(at.repo.toLowerCase())?.default_branch || 'main', at.path);
  if (!fresh.has(c.id) && commit && now - new Date(commit.date) < 10 * 60e3) { s.shot = 'need'; continue; } // Pages가 새 판을 내보낼 시간을 줌
  if (DRY) { log('찍을 그림:', c.title); continue; }
  const file = `thumbs/${c.id}.jpg`;
  s.tries = (s.tries || 0) + 1;
  if (await shoot(c.url, file)) { c.thumb = file; s.autoThumb = true; s.shotSha = s.sha; s.shotAt = now; delete s.shot; delete s.tries; notes.push(`그림: ${c.title}`); }
  else if (s.tries >= 5) { delete s.shot; delete s.tries; s.shotSha = s.sha; s.shotAt = now; }
}
await browser?.close();
for (const id of Object.keys(state.cards)) if (!data.apps.some(c => c.id === id)) delete state.cards[id];

// 5. 두 달 동안 아무 변화가 없으면 GitHub가 예약 작업을 끄므로 한 번씩 흔적을 남긴다
if (!state.beat || now - new Date(state.beat) > 40 * DAY) state.beat = new Date(now).toISOString().slice(0, 10);

log(notes.length ? notes.join('\n') : '바뀐 것 없음');
if (!DRY) {
  fs.writeFileSync('apps.json', JSON.stringify(data, null, 2) + '\n');
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 1) + '\n');
  if (process.env.CI) fs.writeFileSync('/tmp/drawer-msg', (notes[0] || '날짜 갱신') + (notes.length > 1 ? ` 외 ${notes.length - 1}건` : ''));
}
