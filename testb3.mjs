// 주차장 셔터·보안요원·지하 1층 배치·연구원 엘리베이터 점검: node testb3.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('console', m => /error|warn/.test(m.type()) && !/AudioContext/.test(m.text()) && console.log(m.text().slice(0, 400))); pg.on('pageerror', e => console.log('ERR', e.message, e.stack?.slice(0, 200)));
const N = Math.PI, w = t => pg.waitForTimeout(t), P = () => pg.evaluate(() => [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(1)).join(',')), sh = n => pg.screenshot({ path: `${o}/v_${n}.png` });
const look = async (...a) => { await pg.evaluate(a => __t.look(...a), a); await w(900); }, key = async (k, t) => { await pg.keyboard.down(k); await w(t); await pg.keyboard.up(k); };
const go = async (n, x, z, y, f, t = 1500) => { await look(x, z, f, y); const a = await P(); await key('KeyW', t); console.log(n, a, '→', await P()); };
const ride = async (n, to) => { await pg.evaluate(t => __t.goLift(t), to); await w(500); for (let i = 0; i < 70; i++) { if (!await pg.evaluate(() => !!__t.rideNow())) break; await w(500); } console.log(n, await P()); };
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3500);
await pg.click('#open'); await w(2000); for (const n of [9, 10]) { await pg.click(`#floors button:nth-child(${n})`); await w(2000); await sh('plan' + n); }
await pg.click('#walk'); await w(700);
await look(66, 52, 1, 0); await sh('gate'); await look(66, 42, 1, 0); await sh('gate1'); await go('입구 걷기', 67.8, 36, 0, 1, 2500); await sh('gin');
await look(47, 3, 10, N / 2); await sh('sec'); await key('KeyW', 4000); console.log('검문', await P()); await look(39, -18.3, 10, -N / 2); await sh('veh');
await go('승강장→식당', 27.8, 5, N, 10, 1800); await look(27.8, 9.3, 10, N + .6); await sh('caf'); await look(-30, 14.8, 10, -N / 2); await sh('park');
await look(27.5, -34.2, 9, N / 2); await sh('lab'); await look(24.4, -34.2, 9, N / 2); console.log(await pg.evaluate(() => document.querySelector('#lift').textContent)); await ride('B2→1F', 0); await w(500); await ride('1F→B2', 8);
await look(-18.5, -23, 9, 0); await go('간이회장실→상황실', -16.05, -23, 0, 9); await look(-19, -35, 9, N); await sh('land'); await look(0, 26.5, 1, 0); await sh('lob');
console.log(await pg.evaluate(() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 2000 ? r('fps ' + n / 2) : requestAnimationFrame(f); }; f(); })));
await br.close();
