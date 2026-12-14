import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1600, height: 1000 } }); const w = t => pg.waitForTimeout(t);
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3000);
await pg.click('#open'); await w(2500); await pg.click('#floors button:nth-child(1)'); await w(2500);
await pg.evaluate(() => { __t.cam.position.set(0, 120, -4.1); }); await w(1500); await pg.screenshot({ path: `${o}/top1.png` });
await br.close();
