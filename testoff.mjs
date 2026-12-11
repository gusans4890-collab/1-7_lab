// 차에서 내린 뒤 걸을 수 있는지 점검: node testoff.mjs <dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } }); pg.on('pageerror', e => console.log('ERR', e.message));
const w = t => pg.waitForTimeout(t);
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3000);
await pg.click('#walk'); await w(800);
await pg.evaluate(() => { const o = __t.fleet.find(o => o.y > -7 && o.z == -11.4 && o.x > -10); __t.look(o.x, o.z - 3.2, 10, Math.PI); }); await w(1000); await pg.keyboard.press('KeyE'); await w(700);
let ok = 0, bad = [], no = [];
for (const [x, y, z] of [[0, -6.39, -18], [20, -6.39, -18], [50, -6.39, -18.4], [-30, -6.39, -18], [42.6, -6.39, -30], [50, -6.39, -36.7], [66.3, -6.39, -35], [66.3, -6.39, -29], [62.8, -6.39, -14], [62.8, -2, 6], [67.8, -3, 2], [62.8, 0, 22], [67.8, -.5, 31], [65, -1.1, 35], [65, -1.58, 50], [90, -1.58, 60], [0, -1.48, 70], [-70, -1.57, 0], [64.8, -1.58, 37.6]])
 for (const h of [0, .5, .8, 1.57, 2.4, 3.6]) {
  await pg.evaluate(([x, y, z, h]) => { const j = __t.jeep; if (document.querySelector('#getoff').hidden) __t.getOn(); j.g.position.set(x, y, z); j.h = h; j.v = 0; }, [x, y, z, h]); await w(90);
  if (o && h == .8 && (x == 65 && z == 50 || x == -70 || x == 50 && z > -20)) { await w(1500); await pg.screenshot({ path: `${o}/v_d${x}.png` }); }
  await pg.evaluate(() => __t.getOff()); await w(60); if (!await pg.evaluate(() => document.querySelector('#getoff').hidden)) { no.push([x, z, h].join()); continue; }
  const p0 = await pg.evaluate(() => [__t.pos.x, __t.pos.z]); let best = 0;
  for (const k of ['KeyA', 'KeyW', 'KeyS', 'KeyD']) { await pg.keyboard.down(k); await w(200); await pg.keyboard.up(k); const p = await pg.evaluate(() => [__t.pos.x, __t.pos.z]); best = Math.max(best, Math.hypot(p[0] - p0[0], p[1] - p0[1])); if (best > .6) break; }
  best > .6 ? ok++ : bad.push([x, z, h, best.toFixed(2)].join());
 }
console.log('정상', ok, '못 걸음', bad, '못 내림', no); await br.close();
