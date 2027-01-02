// node test/shot.mjs 이름 'JS' : 시계를 손으로 돌리며 화면을 찍는다
import{createRequire}from'module';const{chromium}=createRequire('/opt/node-tools/node_modules/')('playwright');
const jobs=JSON.parse(process.argv[2]);const[w,h,touch]=(process.argv[3]||'1280x720').split('x');const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const c=await b.newContext({viewport:{width:+w,height:+h},hasTouch:!!touch,isMobile:!!touch});const p=await c.newPage();p.setDefaultTimeout(90000);p.on('console',m=>/GL Driver|GPU stall/.test(m.text())||console.log('·',m.text()));p.on('pageerror',e=>console.log('E',e.message,e.stack?.slice(0,300)));
await p.addInitScript(()=>{window.__test=1});await p.goto(process.env.URL||'http://localhost:8123/dist/');await p.waitForFunction(()=>window.G);
for(const[n,js]of jobs){const r=await p.evaluate(js);if(r!==undefined)console.log(n,JSON.stringify(r));if(n[0]!='_')await p.screenshot({path:`/tmp/${n}.jpg`,type:'jpeg',quality:80})}
await b.close()
