// node shot.mjs <scene> <out.png> [width] [samples]   (server.mjs must be running)
import fs from 'fs';import{chromium}from'playwright-core';const[,,n,f,w,s]=process.argv;
const br=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']});const pg=await br.newPage();pg.on('console',m=>{if(/error|warn/.test(m.type())&&!/GPU stall|favicon|404/.test(m.text()))console.log(m.text().slice(0,500))});pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto(`http://127.0.0.1:5050/${n}.html?${w?'w='+w:''}${s?'&n='+s:''}`);const t=Date.now();let last='';while(Date.now()-t<3.3e6){const r=await pg.evaluate(()=>[window.ready,window.prog]);last=r[1];if(r[0])break;await new Promise(r=>setTimeout(r,1000));if(!last&&Date.now()-t>60000)break}
console.log(last);try{fs.writeFileSync(f,Buffer.from((await pg.evaluate(()=>png())).split(',')[1],'base64'))}catch(e){console.log(e.message.slice(0,150))}await br.close();
