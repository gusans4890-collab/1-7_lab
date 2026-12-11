// 2층/계단 점검: node test2f.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1440, height: 810 } });
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 300))); pg.on('pageerror', e => console.log('ERR', e.message));
const sh = n => pg.screenshot({ path: `${o}/f_${n}.png` }), w = t => pg.waitForTimeout(t);
const P = () => pg.evaluate(() => [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(1)));
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3500); await sh('ext');
await pg.click('#open'); await w(3500); await sh('plan1'); await pg.click('[data-view=front]'); await w(2000); await sh('pf'); await pg.click('#open'); await w(4500); await pg.click('[data-view=front]'); await w(2000); await sh('cf'); await pg.click('#open'); await w(700); await sh('lift'); await w(3500); await pg.click('#floor'); await w(800); await sh('plan2');
console.log('reach', await pg.evaluate(() => { const st = .3, k = (a, b, e) => a + ',' + b + ',' + (e > 5.1 ? '2' : e < 1 ? '1' : 's' + Math.round(e)), q = [[0, 100, __t.ground(0, 30, 0)]], seen = new Map([[k(0, 100, 0), 1]]);
  while (q.length) { const [a, b, e] = q.pop(); for (const [c, d] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]]) { if (!__t.free(c*st, d*st, .32, e)) continue; const g = __t.ground(c*st, d*st, e), id = k(c, d, g); if (!seen.has(id)) { seen.set(id, 1); q.push([c, d, g]); } } }
  let n1 = 0, n2 = 0; for (const id of seen.keys()) id.endsWith('2') ? n2++ : n1++;
  return __t.SP.map(s => { let c = 0; for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) if (seen.has(k(Math.round(s.sx/st)+i, Math.round(s.sz/st)+j, s.f == 2 ? 5.2 : 0))) c++; return s.n + ':' + c; }).join(' ') + ` | 1F ${n1} 2F ${n2}`; }));
for (let i = 1; i <= 13; i++) if (i != 8) { await pg.evaluate(i => { const b = document.querySelectorAll('#spaces button')[i - 1]; b.click(); }, i); if (i == 1) { await w(1800); await pg.click('#go'); } await w(900); await sh('r' + i); }
await pg.evaluate(() => __t.look(-4, -2.5, 1, Math.PI / 2)); await w(500); await sh('stairA'); const a = await P(); await pg.keyboard.down('KeyW'); await w(1600); await sh('stairB'); await w(1500); await pg.keyboard.up('KeyW'); console.log('up', a, await P()); await sh('stairC');
await pg.keyboard.down('KeyS'); await w(4000); await pg.keyboard.up('KeyS'); console.log('down', await P());
await pg.evaluate(() => __t.look(22, -10, 2, 2.2)); await w(500); await sh('rail'); await pg.evaluate(() => __t.look(-3, 14.5, 1, -.2)); await pg.keyboard.press('KeyV'); await w(600); await pg.keyboard.down('KeyA'); await w(300); await sh('third'); await pg.keyboard.up('KeyA');
await pg.keyboard.press('KeyV'); await pg.evaluate(() => __t.look(0, 60, 1, 0)); await w(600); await sh('gate');
console.log(await pg.evaluate(() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 2000 ? r('fps ' + n / 2) : requestAnimationFrame(f); }; f(); })));
await br.close();
