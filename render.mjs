import http from 'http';import fs from 'fs';import{chromium}from'playwright-core';
const srv=http.createServer((q,r)=>{const p='.'+(q.url=='/'?'/elevations.html':q.url.split('?')[0]);if(p.includes('..')||!fs.existsSync(p)){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':p.endsWith('.html')?'text/html':'text/javascript'});r.end(fs.readFileSync(p))}).listen(0,'127.0.0.1');
await new Promise(r=>srv.on('listening',r));
let br;for(const c of['chrome','msedge']){try{br=await chromium.launch({channel:c,headless:true,args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']});break}catch(e){console.log(c,e.message.slice(0,100))}}
const pg=await br.newPage();pg.setDefaultTimeout(500000);pg.on('console',m=>{if(m.type()!='log')console.log(m.text().slice(0,400))});pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('http://127.0.0.1:'+srv.address().port);await pg.waitForFunction('window.ready',null,{timeout:30000});
for(let i=0;i<4;i++)await pg.evaluate(i=>view(i),i);
console.log(await pg.evaluate(()=>info()));
fs.writeFileSync('out.png',Buffer.from((await pg.evaluate(()=>png())).split(',')[1],'base64'));await br.close();srv.close();
