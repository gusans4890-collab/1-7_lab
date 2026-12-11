// 새 기능 점검: node test7f.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 400))); pg.on('pageerror', e => console.log('ERR', e.message, e.stack?.slice(0,300)));
const sh = n => pg.screenshot({ path: `${o}/v_${n}.png` }), w = t => pg.waitForTimeout(t), P = () => pg.evaluate(() => [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(1)));
const look = async (...a) => { await pg.evaluate(a => __t.look(...a), a); await w(500); }, hold = async (k, t) => { await pg.keyboard.down(k); await w(t); await pg.keyboard.up(k); };
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3500); await pg.click('#walk'); await w(800);
console.log('reach', await pg.evaluate(() => { const st = .3, k = (a, b, e) => { const i = __t.FL.findIndex(y => Math.abs(y - e) < .05); return a + ',' + b + ',' + (i >= 0 ? i : 's' + Math.round(e)); }, q = [[0, 90, 0]], seen = new Set([k(0, 90, 0)]);
  while (q.length) { const [a, b, e] = q.pop(); for (const [c, d] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]]) { if (!__t.free(c*st, d*st, .32, e)) continue; const g = __t.ground(c*st, d*st, e), id = k(c, d, g); if (!seen.has(id)) { seen.add(id); q.push([c, d, g]); } } }
  const cnt = [0,0,0,0,0,0]; for (const id of seen) { const i = id.split(',')[2]; if (i[0] != 's') cnt[+i]++; }
  return __t.SP.map(s => { let c = 0; for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) if (seen.has(k(Math.round(s.sx/st)+i, Math.round(s.sz/st)+j, __t.FL[s.f-1]))) c++; return s.f + s.n + ':' + c; }).filter(x => parseInt(x.split(':')[1]) < 40).join(' ') + ' | ' + cnt; }));
await look(0, 34, 1, 0); await sh('gate'); await look(8, 25, 1, 0); await sh('rev'); await hold('KeyW', 2000); console.log('revolve', await P()); await look(4, 17, 1, -.6); await sh('desk');
await look(-15.5, .4, 1, Math.PI / 2); await sh('stair0'); await hold('KeyW', 1250); await sh('stair1'); 
await look(-20.2, 1, 1, 0); await hold('KeyW', 1500); console.log('stair mid', await P()); await look(6.2, -7, 1, -Math.PI / 2); await sh('esc'); await hold('KeyW', 600); await w(3000); await sh('escmid'); await w(5000); console.log('esc1', await P());
await look(20, -5, 2, Math.PI / 2); await hold('KeyW', 500); await w(7500); console.log('esc2', await P()); await look(6.2, -5, 2, -Math.PI / 2); await hold('KeyW', 500); await w(7500); console.log('down', await P()); await look(6, -1, 2, -.9); await sh('escwide');
await look(17, 1.6, 1, -Math.PI / 2); await sh('lift0'); await look(19.6, 1.4, 1, -Math.PI / 2); await w(1200); await sh('lift1'); await pg.click('#lift button:nth-child(5)'); await w(2600); await sh('lift2'); await w(3500); await sh('lift3'); await w(7000); console.log('lift', await P()); await sh('lift4');
await look(0, -17, 5, 0); await w(4000); await sh('cctv'); console.log(await pg.evaluate(() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 2000 ? r('cctv fps ' + n / 2) : requestAnimationFrame(f); }; f(); }))); await look(0, -22, 5, .35); await w(2500); await sh('cctv2');
await look(49.5, 8, 6, Math.PI); await sh('meet');
await look(30.5, 6.5, 6, -Math.PI / 2); await sh('exec'); await look(38, 8, 6, Math.PI); await sh('dir'); await look(32, -9, 6, -Math.PI / 2 - .5); await look(32, -9, 6, -Math.PI / 2 + .6); await sh('chair'); await look(48.2, -24.5, 6, 0); await sh('book'); console.log('secret btn', await pg.isVisible('#secret')); await pg.keyboard.press('KeyE'); await w(900); await sh('book2'); await w(1500); await hold('KeyW', 1500); console.log('secret', await P(), await pg.textContent('#where')); await sh('secret'); await look(52, -34, 6, 1.4); await sh('secret2');
await br.close();
