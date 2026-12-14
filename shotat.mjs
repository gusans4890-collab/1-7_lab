// 아트리움·시뮬레이션 센터 장면: node shotat.mjs <dir> [prefix]
import { chromium } from 'playwright-core';
const o = process.argv[2], pre = process.argv[3] || 'a', br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1600, height: 900 } }); pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => m.type() == 'error' && console.log(m.text().slice(0, 300)));
const w = t => pg.waitForTimeout(t);
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3000);
await pg.click('#walk'); await w(800);
for (const [n, x, z, f, y, p = 0] of [['atr', 0, 24, 1, 0, .12], ['atr2', -12, 20, 1, -.5, .3], ['atrup', 0, 12, 1, 0, .9], ['sim', 0, -10.2, 1, 0, .1], ['sim2', 6, -15, 1, .6, .25], ['simup', 0, -14, 1, 0, .8]]) {
  await pg.evaluate(([x, z, f, y, p]) => { __t.look(x, z, f, y); __t.setPitch?.(p); }, [x, z, f, y, p]); await w(1800); await pg.screenshot({ path: `${o}/${pre}_${n}.png` });
}
await br.close();
