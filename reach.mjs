// 층별로 걸어갈 수 없는 바닥(X)을 찾는다: node reach.mjs [층 ...]
import { chromium } from 'playwright-core';
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const pg = await br.newPage({ viewport: { width: 600, height: 400 } }), want = process.argv.slice(2).map(Number);
await pg.goto('http://127.0.0.1:5050/human2050/'); await pg.waitForSelector('#enter:not([disabled])', { timeout: 60000 });
for (const n of want.length ? want : [1, 2, 3, 4, 5, 6, 7]) console.log(await pg.evaluate(n => {
  const st = .5, e = __t.FL[n - 1], ok = new Map(), F = (a, b) => { const k = a + ',' + b; if (!ok.has(k)) ok.set(k, __t.free(a * st, b * st, .32, e) && Math.abs(__t.ground(a * st, b * st, e) - e) < .1); return ok.get(k); };
  const seen = new Set(), q = [[53, 4], [-53, 6]]; for (const s of __t.SP) if (s.f == n) q.push([Math.round(s.sx / st), Math.round(s.sz / st)]);
  while (q.length) { const [a, b] = q.pop(), k = a + ',' + b; if (seen.has(k) || !F(a, b)) continue; seen.add(k); q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); }
  let s = n + 'F\n'; for (let b = -84; b < 78; b += 3) { s += String(b / 2).padStart(6) + ' '; for (let a = -114; a < 114; a += 2) { let r = 0, f = 0; for (let u = 0; u < 2; u++) for (let v = 0; v < 3; v++) { if (seen.has((a + u) + ',' + (b + v))) r = 1; else if (F(a + u, b + v)) f = 1; } s += r ? '.' : f ? 'X' : '#'; } s += '\n'; } return s;
}, n));
await br.close();
