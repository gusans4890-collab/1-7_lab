// Renders any missing final image, one at a time. Starts the viewer server if it is not running.
import{spawnSync,spawn}from'node:child_process';import fs from'node:fs';
const up=await fetch('http://127.0.0.1:5050/').then(()=>1,()=>0);if(!up){spawn(process.execPath,['server.mjs'],{detached:true,stdio:'ignore',windowsHide:true}).unref();await new Promise(r=>setTimeout(r,1500))}
const log=m=>fs.appendFileSync('render.log',new Date().toLocaleTimeString()+' '+m+'\n');
for(const[n,f,s]of[['atrium','05_atrium',110],['simcenter','06_simulation_center',110],['twin','07_digital_twin_v2',160]]){if(fs.existsSync(`images/${f}.png`))continue;log('start '+n);const r=spawnSync(process.execPath,['shot.mjs',n,`images/${f}.png`,'',String(s)],{encoding:'utf8',windowsHide:true});log('done '+n+' '+r.status+' '+(r.stdout||'').split('\n').filter(x=>!/X4000|WebGLProgram/.test(x)).join(' ')+(r.stderr||'').slice(0,300))}
log('ALLDONE');
