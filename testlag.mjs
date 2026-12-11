// 운전 중 프레임 시간 측정: node testlag.mjs
import { chromium } from 'playwright-core';
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', ...(process.env.FREE ? ['--disable-gpu-vsync','--disable-frame-rate-limit'] : [])] });
const pg = await br.newPage({ viewport: { width: 1920, height: 1000 } }); pg.on('pageerror', e => console.log('ERR', e.message));
const w = t => pg.waitForTimeout(t);
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3000);
await pg.evaluate(() => { document.querySelector('#walk').click(); }); await w(1000);
const run = async (n, ms, keys, setup) => { if (setup) await setup(); for (const k of keys) await pg.keyboard.down(k);
 const r = await pg.evaluate(ms => new Promise(res => { const f = [], dr = [], P = []; let l = performance.now(), t0 = l; const g = () => { const a = performance.now(); f.push([a - l, a - t0, [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(0)).join()]); l = a; const j = __t.jeep.g.position, c = __t.fleet.find(o => o.g && Math.abs(o.x - j.x) < 2 && Math.abs(o.z - j.z) < 2); if (c) dr.push(Math.hypot(c.g.position.x - j.x, c.g.position.z - j.z)); const q = __t.cam.position; P.push(Math.hypot(q.x - j.x, q.z - j.z)); if (a - t0 < ms) requestAnimationFrame(g); else { const s = f.map(x => x[0]).sort((a, b) => a - b), jp = P.map((p, i) => i ? Math.abs(p - P[i - 1]) : 0); res({ n: f.length, avg: s.reduce((a, b) => a + b) / s.length, p95: s[s.length * .95 | 0], max: s.at(-1), hitch: f.filter(x => x[0] > 28).map(x => x[0].toFixed(0) + 'ms@' + x[1].toFixed(0) + '(' + x[2] + ')').slice(0, 15), lagMax: Math.max(0, ...dr), camJump: Math.max(...jp) }); } }; requestAnimationFrame(g); }), ms);
 for (const k of keys) await pg.keyboard.up(k); console.log(n, JSON.stringify(r)); };
await run('서 있기 B1', 3000, [], async () => { await pg.evaluate(() => __t.look(50, -18, 10, 0)); await w(1500); });
await run('걷기 B1', 3000, ['KeyW'], null);
await pg.evaluate(() => { const o = __t.fleet.find(o => o.y > -7 && o.z == -11.4 && o.x > -10); __t.look(o.x, o.z - 3.2, 10, Math.PI); }); await w(1200); await pg.keyboard.press('KeyE'); await w(1000);
await run('운전 B1 직진', 4000, ['KeyW'], null);
await run('운전 B1 회전', 4000, ['KeyW', 'KeyD'], null);
for (const [n, x, y, z, h] of [['입구 경사로', 62.8, -6.39, -14, Math.PI], ['출구→바깥', 62.8, -2, 10, Math.PI], ['바깥 도로', 65, -1.58, 60, Math.PI / 2 ]]) await run(n, 5000, ['KeyW'], async () => { await pg.evaluate(([x, y, z, h]) => { const j = __t.jeep; j.g.position.set(x, y, z); j.h = h; j.v = 0; }, [x, y, z, h]); await w(400); });
await br.close();
