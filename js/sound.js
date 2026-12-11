// 효과음: 음원 파일 없이 Web Audio로 만든다. 첫 클릭이나 키 입력 뒤에 켜진다
let ctx, out, noise, muted = false; try { muted = localStorage.getItem('h2050mute') == '1'; } catch { }
const loops = {}, log = window.__snd = []; // 최근에 낸 소리 이름
const note = n => { log.push(n); if (log.length > 400) log.shift(); };
const start = () => {
  if (ctx) { if (ctx.state == 'suspended' && !document.hidden) ctx.resume(); return; }
  try { ctx = new AudioContext(); } catch { return; }
  out = ctx.createGain(); out.gain.value = muted ? 0 : 1; const c = ctx.createDynamicsCompressor(); out.connect(c).connect(ctx.destination);
  noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const loop = (name, f, type = 'lowpass', q = .7, tones = []) => {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(out);
    if (f) { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b).connect(g); s.start(0, Math.random() * 2); }
    for (const [h, v, w = 'sine'] of tones) { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = w; o.frequency.value = h; a.gain.value = v; o.connect(a).connect(g); o.start(); }
    loops[name] = g;
  };
  loop('wind', 420); loop('room', 170); loop('server', 900, 'bandpass', .8, [[120, .12], [240, .06]]); loop('lab', 0, '', 0, [[55, .5], [110.6, .25], [164, .1]]);
  loop('water', 1500, 'bandpass', .5); loop('lift', 240, 'lowpass', .7, [[78, .3], [156, .12]]); loop('esc', 320, 'bandpass', 1.2, [[62, .25]]); loop('car', 300, 'lowpass', 1, [[52, .5, 'sawtooth'], [78, .25, 'sawtooth']]); loop('cloth', 2600, 'bandpass', .6);
};
for (const e of ['pointerdown', 'keydown']) addEventListener(e, start, { capture: true });
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });

const env = (v, at, dur, atk) => { const g = ctx.createGain(), t = ctx.currentTime + at; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + atk); g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(out); return [g, t]; };
export const tone = (f, dur = .1, v = .05, { type = 'sine', to = f, at = 0, atk = .005 } = {}) => { if (!ctx) return; const [g, t] = env(v, at, dur, atk), o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + dur); o.connect(g); o.start(t); o.stop(t + dur + .02); };
const hiss = (f, dur, v, { type = 'bandpass', to = f, at = 0, atk = .005, q = .8 } = {}) => { if (!ctx) return; const [g, t] = env(v, at, dur, atk), s = ctx.createBufferSource(), b = ctx.createBiquadFilter(); s.buffer = noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(to, t + dur); s.connect(b).connect(g); s.start(t, Math.random() * 2, dur + .1); };
const R = (a, b) => a + Math.random() * (b - a);

export const FX = {
  click: () => { tone(1500, .05, .03, { to: 900, type: 'triangle' }); },
  beep: fs => fs.forEach((f, i) => tone(f, .1, .045, { at: i * .12 })),
  ding: () => { tone(880, .9, .07); tone(660, 1, .07, { at: .28 }); },
  // 바닥 재질별 발소리
  step: (k, run) => { const v = run ? 1.35 : 1;
    if (k == 'carpet') hiss(R(220, 280), .1, .1 * v, { type: 'lowpass' });
    else if (k == 'grass') hiss(R(1700, 2300), .12, .045 * v, { atk: .02 });
    else if (k == 'metal') { hiss(R(900, 1100), .06, .08 * v, { q: 3 }); tone(R(180, 210), .12, .04 * v, { type: 'triangle' }); }
    else { hiss(k == 'stone' ? R(700, 900) : R(1300, 1700), .05, .09 * v, { q: 1.2 }); tone(R(95, 115), .07, .1 * v, { to: 60 }); } },
  jump: () => hiss(500, .16, .05, { to: 1100 }), land: () => { hiss(300, .14, .16, { type: 'lowpass' }); tone(90, .14, .14, { to: 45 }); },
  slide: v => { hiss(500, .6, .07 * v, { to: 1200, atk: .12 }); },
  open: v => { hiss(1800, .05, .1 * v, { q: 3 }); tone(310, .06, .05 * v, { type: 'triangle', to: 220 }); hiss(380, .5, .04 * v, { to: 560, atk: .1, at: .05 }); },
  shut: v => { tone(120, .2, .16 * v, { to: 55 }); hiss(420, .13, .13 * v, { type: 'lowpass' }); hiss(2000, .04, .06 * v, { q: 3, at: .07 }); },
  fire: v => { tone(95, .5, .2 * v, { to: 42 }); hiss(300, .4, .18 * v, { type: 'lowpass' }); },
  book: v => { hiss(130, 1.5, .4 * v, { type: 'lowpass', atk: .25 }); tone(48, 1.5, .18 * v, { atk: .25, type: 'triangle' }); hiss(1500, .05, .09 * v, { q: 4 }); tone(82, .3, .16 * v, { at: 1.4, to: 45 }); },
  gate: () => { tone(1760, .16, .05); tone(2350, .22, .05, { at: .16 }); },
  key: v => hiss(R(2400, 3600), .025, .035 * v, { q: 2 }),
  bird: () => { const f = R(2300, 3600), n = 2 + Math.floor(R(0, 4)); for (let i = 0; i < n; i++) tone(f * R(.95, 1.1), .1, .018, { to: f * R(1.1, 1.4), at: i * R(.12, .17), atk: .02 }); },
  cricket: () => { for (let i = 0; i < 5; i++) tone(4300, .05, .009, { at: i * .07, atk: .015 }); },
  whoosh: up => hiss(up ? 220 : 800, 1.5, .16, { to: up ? 1000 : 200, atk: .4 }),
};
for (const k in FX) { const f = FX[k]; FX[k] = (...a) => { note(k == 'step' ? 'step:' + a[0] : k); if (ctx && !muted) f(...a); }; }
export const level = (n, v) => { const g = loops[n]; if (!g || Math.abs((g.v ?? 0) - v) < .0008) return; g.v = v; if (v > 0) note('~' + n); g.gain.setTargetAtTime(v, ctx.currentTime, .25); };
export const isMuted = () => muted;
export const mute = m => { muted = m; try { localStorage.setItem('h2050mute', m ? '1' : '0'); } catch { } if (ctx) out.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, .05); };
