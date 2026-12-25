import http from 'http';import fs from 'fs';import path from 'path';
const R=process.argv[2]||'.',M={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',png:'image/png',json:'application/json'};
http.createServer((q,s)=>{const f=path.join(R,decodeURI(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);s.end();return}s.writeHead(200,{'content-type':(M[f.split('.').pop()]||'text/plain')+';charset=utf-8','cache-control':'no-store'});s.end(d)})}).listen(+process.argv[3]||8123);
