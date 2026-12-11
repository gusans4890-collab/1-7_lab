// 지하 1층 지도 점검: node testb1.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } }); pg.setDefaultTimeout(8000);
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 400))); pg.on('pageerror', e => console.log('ERR', e.message, e.stack?.slice(0, 300)));
const w = t => pg.waitForTimeout(t), sh = n => pg.screenshot({ path: `${o}/v_${n}.png` }), view = async v => { await pg.click(`button[data-view=${v}]`); await w(2400); };
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3500);
await pg.click('#open'); await w(2000); await pg.click('#floors button:nth-child(9)'); await w(2500); await sh('b1'); await view('top'); await sh('b1top');
const names = await pg.$$eval('#spaces button:not([hidden])', b => b.map(x => x.textContent)); console.log(names.join(', '));
await pg.click('#floors button:nth-child(1)'); await w(2000); await sh('f1'); await pg.click('#floors button:nth-child(9)'); await w(2000); await pg.click('#walk'); await w(800);
for (const [i, n] of names.entries()) { await pg.click('#floors button:nth-child(9)'); await pg.evaluate(n => [...document.querySelectorAll('#spaces button')].find(b => b.textContent == n && !b.hidden).click(), n); await w(900); console.log(n, await pg.evaluate(() => __t.pos.toArray().map(x => +x.toFixed(1)).join(','))); if (i == 0 || i == 5) await sh('in' + i); }
await pg.click('#exit'); await w(2500); await sh('exit'); await pg.click('#open'); await w(3500); await sh('closed');
await br.close();
