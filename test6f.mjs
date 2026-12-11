// 1~6층 점검: node test6f.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1440, height: 810 } });
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 300))); pg.on('pageerror', e => console.log('ERR', e.message));
const sh = n => pg.screenshot({ path: `${o}/s_${n}.png` }), w = t => pg.waitForTimeout(t);
const P = () => pg.evaluate(() => [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(1)));
const fps = async n => console.log(n, await pg.evaluate(() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 2000 ? r('fps ' + n / 2 + ' ao ' + __t.ao.enabled) : requestAnimationFrame(f); }; f(); })));
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3500); await sh('ext'); await fps('ext');
await pg.click('#open'); await w(3500);
for (let n = 1; n <= 6; n++) { await pg.click(`#floors button:nth-child(${n})`); await w(1900); await sh('p' + n); }
console.log('reach', await pg.evaluate(() => { const st = .3, k = (a, b, e) => { const i = __t.FL.findIndex(y => Math.abs(y - e) < .05); return a + ',' + b + ',' + (i >= 0 ? i : 's' + Math.round(e)); }, q = [[0, 90, 0]], seen = new Set([k(0, 90, 0)]);
  while (q.length) { const [a, b, e] = q.pop(); for (const [c, d] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]]) { if (!__t.free(c*st, d*st, .32, e)) continue; const g = __t.ground(c*st, d*st, e), id = k(c, d, g); if (!seen.has(id)) { seen.add(id); q.push([c, d, g]); } } }
  const cnt = [0,0,0,0,0,0]; for (const id of seen) { const i = id.split(',')[2]; if (i[0] != 's') cnt[+i]++; }
  return __t.SP.map(s => { let c = 0; for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) if (seen.has(k(Math.round(s.sx/st)+i, Math.round(s.sz/st)+j, __t.FL[s.f-1]))) c++; return s.f + s.n + ':' + c; }).join(' ') + ' | ' + cnt; }));
let first = 1; for (let i = 0; i < 33; i++) { await pg.evaluate(i => document.querySelectorAll('#spaces button')[i].click(), i); if (first) { await w(1800); await pg.click('#go'); first = 0; } await w(700); if (i > 12) await sh('r' + i); }
await fps('walk');
await pg.evaluate(() => __t.look(2, -7, 1, -Math.PI / 2)); await w(500); await sh('esc1');
for (let n = 1; n < 6; n++) { await pg.evaluate(n => __t.look(6.5, -7, n, -Math.PI / 2), n); await w(300); await pg.keyboard.down('KeyW'); await w(700); await pg.keyboard.up('KeyW'); if (n == 2) await sh('esc2'); await w(6500); console.log('esc up', n, await P()); }
for (let n = 6; n > 1; n--) { await pg.evaluate(n => __t.look(19.8, -5, n, Math.PI / 2), n); await w(300); await pg.keyboard.down('KeyW'); await w(600); await pg.keyboard.up('KeyW'); await w(6500); console.log('esc down', n, await P()); }
await pg.evaluate(() => __t.look(18, 1.4, 1, -Math.PI / 2)); await w(600); await sh('lift1'); await pg.keyboard.down('KeyW'); await w(500); await pg.keyboard.up('KeyW'); await w(300);
await sh('lift2'); await pg.click('#lift button:nth-child(6)'); await w(4500); await sh('lift3'); await w(5000); console.log('lift 6', await P()); await sh('lift6'); await pg.click('#lift button:nth-child(3)'); await w(8000); console.log('lift 3', await P());
await pg.click('#exit'); await w(2000); await pg.click('#night'); await w(400); await sh('night'); await pg.click('#night'); await pg.setViewportSize({ width: 390, height: 844 }); await pg.click('[data-view=overview]'); await w(2200); await sh('mob'); console.log(await pg.evaluate(() => document.documentElement.scrollWidth)); await br.close();
