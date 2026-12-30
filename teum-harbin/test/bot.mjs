// 모든 갈래를 자동으로 돌려 다섯 결말과 끝없는 고리를 확인한다. node test/bot.mjs
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');const root=path.resolve(import.meta.dirname,'..');
const mt={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',woff2:'font/woff2',mp4:'video/mp4'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURI(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':mt[f.split('.').pop()]||'text/plain'});r.end(b)})}).listen(0);
const url=`http://localhost:${srv.address().port}/`;const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(url+'?bot=1');await pg.waitForFunction(()=>window.TEUM&&document.querySelector('#ti.on'));
const res=await pg.evaluate(async()=>{const out={ends:{},over:0,slips:{},samples:{},n:0};const seed=s=>()=>(s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296);
 for(let i=0;i<700&&performance.now()<45000;i++){const r=seed(i*7919+13);TEUM.log.length=0;
  TEUM.setPol({side:0,look:1,choose:l=>Math.floor(r()*l.length),pick:()=>''});
  window.DONE=null;const e=await Promise.race([TEUM.start(),new Promise(f=>setTimeout(()=>f('STUCK '+JSON.stringify(TEUM.S)),20000))]);out.n++;out.ends[e]=(out.ends[e]||0)+1;if(!out.samples[e])out.samples[e]=TEUM.log.join('\n');if(window.ERR){out.err=window.ERR;break}if(String(e).startsWith('STUCK'))break}
 return out});
console.log(res.n,res.ends,'오류',errs,res.err||'');fs.mkdirSync('/tmp/harbin',{recursive:true});for(const k in res.samples)fs.writeFileSync('/tmp/harbin/'+k.slice(0,5)+'.txt',res.samples[k]);await b.close();srv.close();
