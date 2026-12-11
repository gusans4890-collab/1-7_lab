// 회장 출입·숙소·문서고·썬팅 점검: node testchair.mjs <screenshot dir>
import { chromium } from 'playwright-core';
const o = process.argv[2], br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } }); pg.setDefaultTimeout(8000);
pg.on('console', m => /error|warn/.test(m.type()) && console.log(m.text().slice(0, 400))); pg.on('pageerror', e => console.log('ERR', e.message, e.stack?.slice(0, 300)));
const N = Math.PI, w = t => pg.waitForTimeout(t), P = () => pg.evaluate(() => [__t.pos.x, __t.pos.y, __t.pos.z].map(x => +x.toFixed(1)).join(','));
const look = async (...a) => { await pg.evaluate(a => __t.look(...a), a); await w(700); }, sh = n => pg.screenshot({ path: `${o}/y_${n}.png` });
const go = async (n, t = 2600) => { const a = await P(); await pg.keyboard.down('KeyW'); await w(t); await pg.keyboard.up('KeyW'); console.log(n, a, '→', await P()); };
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3500);
for (const v of ['front', 'back', 'left', 'right']) { if (!await pg.$(`button[data-view=${v}]`)) { console.log('no view', v); continue; } await pg.click(`button[data-view=${v}]`); await w(2500); await sh(v); }
await pg.click('#open'); await w(1500); await pg.click('#floors button:nth-child(5)'); await w(2000); await pg.click('button[data-view=top]'); await w(2300); await sh('top5'); await pg.click('#walk'); await w(700);
for (const [k, x, z, y] of [['501', -33.55, -22, 0], ['506', -37.3, -22.2, N], ['509', -33.55, -9.2, 0], ['516', -44.8, -9.4, N]]) { await look(x, z, 5, y); await go(k + '호', 2000); } await sh('room');
await look(-30.5, -9.35, 5, N / 2); await sh('dorm'); await look(-30, -16, 5, N); await go('숙소→스카이 가든', 5000); await look(34, -23, 5, -.9); await sh('gym');
await look(-27, 8, 6, N / 2); await sh('arc0'); await look(-28.6, 8, 6, N / 2); await w(600); await sh('arc'); await go('기밀 문서고', 2600); await sh('arc2'); await look(-31, -6, 6, N); await go('데이터센터→검문실', 1600);
for (const [k, x, z, y, f] of [['임원 구역(6F)', 25.9, -11.5, 0, 6], ['비서', -9.2, -10.75, N / 2, 7], ['회장실', -15, -11.3, 0, 7]]) { await look(x, z, f, y); await go(k, 2000); }
await look(0, 14, 1, 0); await sh('in'); await look(-26, 18, 1, N / 2); await sh('lab'); await look(25, 4, 3, -N / 2); await sh('lab3'); await look(0, 34, 1, 0); await sh('door'); await look(-2, 14, 7, N); await sh('win');
await br.close();
