// 옥상·회장실 점검: node testrf.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 400))); pg.on('pageerror', e => console.log('ERR', e.message, e.stack?.slice(0, 200)));
const sh = n => pg.screenshot({ path: `${o}/x_${n}.png` }), w = t => pg.waitForTimeout(t), P = () => pg.evaluate(() => [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(1)));
const look = async (...a) => { await pg.evaluate(a => __t.look(...a), a); await w(700); }, hold = async (k, t) => { await pg.keyboard.down(k); await w(t); await pg.keyboard.up(k); };
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3500); await sh('ext'); await pg.click('#open'); await w(2500); for (const n of [6, 7]) { await pg.click(`#floors button:nth-child(${n})`); await w(2200); await sh('p' + n); } await pg.click('#walk'); await w(800);
console.log('unreached', await pg.evaluate(() => { const st = .2, k = (a, b, e) => { const i = __t.FL.findIndex(y => Math.abs(y - e) < .05); return a + ',' + b + ',' + (i >= 0 ? i : 's' + Math.round(e)); }, q = [[0, 100, 0]], seen = new Set([k(0, 100, 0)]);
  while (q.length) { const [a, b, e] = q.pop(); for (const [c, d] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]]) { if (!__t.free(c*st, d*st, .32, e)) continue; const g = __t.ground(c*st, d*st, e), id = k(c, d, g); if (!seen.has(id)) { seen.add(id); q.push([c, d, g]); } } }
  const inside = (x, z, e) => seen.has(k(Math.round(x/st), Math.round(z/st), e)), n = [0,0,0,0,0,0,0]; for (const s of seen) { const i = s.split(',')[2]; if (i[0] != 's') n[+i]++; }
  return __t.SP.map(s => { let c = 0; for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) if (seen.has(k(Math.round(s.sx/st)+i, Math.round(s.sz/st)+j, __t.FL[s.f-1]))) c++; return s.n + ':' + c; }).filter(x => +x.split(':')[1] < 20).join(' ') + ' | 회장실 노출 ' + inside(44, -10, 28.6) + ' ' + n; }));
await look(26.6, 3, 7, -1.57); await sh('rf1'); await look(38, 9, 7, -.6); await sh('rf2'); await look(-27, 5, 7, 2.6); await sh('rf3');
await look(30.2, -8.6, 6, -.4); await sh('sec'); await look(34.4, -13, 6, -1.57); await sh('cdoor'); await pg.keyboard.press('KeyE'); await w(1300); await hold('KeyW', 700); console.log('chair', await P()); await sh('chair');
await look(48.2, -26.4, 6, 0); await pg.keyboard.press('KeyE'); await w(2200); await hold('KeyW', 1300); await sh('s1'); await look(44.5, -36.4, 6, 1.4); await sh('s2'); await look(45, -36, 6, -1.5); await sh('s3'); await look(33, -35, 6, 1.3); await sh('s4');
await look(19.8, 1.4, 1, -1.57); await pg.click('#lift button:nth-child(7)'); await w(22000); console.log('lift R', await P()); await sh('liftR');
console.log(await pg.evaluate(() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 2000 ? r('fps ' + n / 2) : requestAnimationFrame(f); }; f(); })));
await br.close();
