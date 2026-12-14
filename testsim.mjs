// 아트리움·시뮬레이션 센터 동선 점검: node testsim.mjs
import { chromium } from 'playwright-core';
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu'] });
const pg = await br.newPage({ viewport: { width: 1280, height: 720 } }); pg.on('pageerror', e => console.log('ERR', e.message));
const w = t => pg.waitForTimeout(t), P = () => pg.evaluate(() => [__t.pos.x, __t.pos.z].map(x => +x.toFixed(1)).join(','));
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 }); await pg.click('#enter'); await w(3000); await pg.click('#walk'); await w(700);
const go = async (n, x, z, y, t) => { await pg.evaluate(a => __t.look(...a), [x, z, 1, y]); await w(700); await pg.keyboard.down('KeyW'); await w(t); await pg.keyboard.up('KeyW'); console.log(n, x + ',' + z, '→', await P()); };
const H = Math.PI / 2;
await go('정문→센터 앞문', 0, -7, 0, 2500); await go('오른쪽 문', 13, -22, H, 2500); await go('왼쪽 문', -13, -22, -H, 2500);
await go('원형 벽(유리) 막힘', 5, -15, -2.3, 2500); await go('뒷벽 막힘', 0, -28, 0, 2500);
await go('아트리움 홀로그램', 0, 12.5, 0, 2500); await go('아트리움 기둥 옆', 16.5, 13, 0, 3000); await go('아트리움 가로', -14, 8, H, 4000);
await br.close();
