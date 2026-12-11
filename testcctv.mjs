// 침실 CCTV 벽·차량 승강기 점검: node testcctv.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 400))); pg.on('pageerror', e => console.log('ERR', e.message));
const N = Math.PI, w = t => pg.waitForTimeout(t), P = () => pg.evaluate(() => [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(1)).join(',')), sh = n => pg.screenshot({ path: `${o}/v_${n}.png` }), T = () => pg.evaluate(() => { const b = document.querySelector('#secret'); return b.hidden ? '-' : b.textContent; });
const look = async (...a) => { await pg.evaluate(a => __t.look(...a), a); await w(1200); }, key = async (k, t) => { await pg.keyboard.down(k); await w(t); await pg.keyboard.up(k); };
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3000); await pg.click('#open'); await w(2000);
await pg.click('#floors button:nth-child(9)'); await w(2000); await sh('plan');
await pg.click('#walk'); await w(700);
await look(13.75, -22, 8, N); await w(1500); await sh('wall'); console.log(await T());
console.log(await pg.evaluate(() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 2000 ? r('fps ' + n / 2) : requestAnimationFrame(f); }; f(); })));
await look(13.75, -17.2, 8, N); await w(1000); await sh('near');
await pg.mouse.click(520, 330); await w(800); await sh('big'); console.log('클릭', await pg.evaluate(() => __t.cctv.big), await T()); await pg.keyboard.press('KeyE'); await w(600); console.log('E', await pg.evaluate(() => __t.cctv.big));
await look(-23, -14, 10, N / 2); await key('KeyW', 1800); console.log('창고', await P());
await br.close();
