// node test3d.mjs <screenshot dir>   (server.mjs must be running)
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1440, height: 810 } });
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 200)));
pg.on('pageerror', e => console.log('ERR', e.message));
const sh = n => pg.screenshot({ path: `${o}/k_${n}.png` }), w = t => pg.waitForTimeout(t);
const P = () => pg.evaluate(() => [__t.pos.x, __t.pos.z].map(x => +x.toFixed(1)));
const sp = i => pg.click(`#spaces button:nth-child(${i})`);
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await w(800); await sh('intro');
await pg.click('#enter'); await w(4000); await sh('ext');
await pg.click('#open'); await w(3500); await sh('plan');
await sp(7); await w(2500); await sh('card');
await pg.click('#go'); await w(1500); await sh('sim');
for (const [i, n] of [[1, 'atr'], [2, 'ai'], [5, 'body'], [6, 'id']]) { await sp(i); await w(900); await sh(n); }
for (const i of [2, 3, 4, 5, 6, 7]) { await sp(i); await w(300); const p = await P(); await pg.keyboard.down('KeyS'); await w(1500); await pg.keyboard.up('KeyS'); console.log('exit room', i, p, '->', await P()); }
await sp(8); await w(500); const a = await P(); await pg.keyboard.down('KeyW'); await w(1300); await sh('gate'); await w(2500); await pg.keyboard.up('KeyW'); console.log('entrance', a, '->', await P());
await pg.keyboard.press('KeyV'); await w(500); await sh('third');
console.log(await pg.evaluate(() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 2000 ? r('fps ' + n / 2 + ' ao ' + __t.ao.enabled) : requestAnimationFrame(f); }; f(); })));
await pg.click('#exit'); await w(2200); await pg.click('#night'); await w(500); await sh('night'); await pg.click('#night');
await pg.setViewportSize({ width: 390, height: 844 }); await pg.click('[data-view=overview]'); await pg.evaluate(()=>document.querySelector('#dock').scrollLeft=0); await w(2200); await sh('mob');
console.log('width', await pg.evaluate(() => document.documentElement.scrollWidth)); await br.close();
