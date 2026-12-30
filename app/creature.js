// Una sagoma senza luce davanti a un muro di caratteri: si vedono solo gli occhi.
const lerp = (a, b, t) => a + (b - a) * t, rnd = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const ell = (x, y, cx, cy, rx, ry) => (Math.hypot((x - cx) / rx, (y - cy) / ry) - 1) * Math.min(rx, ry);
const smin = (a, b, k) => { const h = Math.max(0, Math.min(1, .5 + .5 * (b - a) / k)); return lerp(b, a, h) - k * h * (1 - h); };
export const COLORS = { bianco: '#fff1ea', rosso: '#ff5a4d', ambra: '#ffb84d', verde: '#8dffa0', azzurro: '#8fd8ff', viola: '#cfa0ff' };
export function creature(cv) {
  const g = cv.getContext('2d'), st = { mode: 'sleep', wake: 0, mood: 'serena', grow: 0, emo: true, eyes: 2, shape: 'tondi', color: 'bianco', size: 1, mx: 0, my: 0 }; let W, H, last = 0, gr = 0, lid = 0, bl = 0, pulse = 0, lx = 0, ly = 0;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, SET = '.:-=+/\\|il18o8';
  let CW = 8, CH = 13, Z = 1; const NA = 12, atlas = document.createElement('canvas'); let cells = [], turn = 0;
  const bake = () => { atlas.width = SET.length * CW; atlas.height = NA * CH; const a = atlas.getContext('2d'); a.font = `600 ${12 * Z}px Plex,monospace`; a.textBaseline = 'top'; for (let k = 0; k < NA; k++) { a.fillStyle = `rgba(255,241,234,${(k + 1) / NA * .62})`; for (let i = 0; i < SET.length; i++) a.fillText(SET[i], i * CW, k * CH); } };
  const size = () => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; Z = Math.max(1, Math.round(H / 570 * 4) / 4); CW = Math.round(8 * Z); CH = Math.round(13 * Z); bake(); cells = []; turn = 0; for (let y = 0; y < H; y += CH) for (let x = (W / 2) % CW; x < W; x += CW) cells.push([x, y, 1]); }; document.fonts?.ready.then(bake); size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { st.mx = e.clientX / innerWidth * 2 - 1; st.my = e.clientY / innerHeight * 2 - 1; });
  function frame(t) {
    requestAnimationFrame(frame); const live = st.mode === 'think' || st.mode === 'talk'; if (document.hidden || t - last < (!document.hasFocus() ? 1000 : calm ? 400 : live ? 85 : st.mode === 'rest' ? 500 : 140)) return; last = t; const s = calm ? 0 : t / 1000; if (!W) return size();
    gr += (st.grow - gr) * .04; const U = Math.min(H, W * 1.5) * st.size, cx = W / 2, by = H * .93, br = Math.sin(s * .8) * .006;
    // da piccola: testa grande e corpo minuto; da grande: alta, spalle larghe, dita lunghe
    const hy = lerp(-.27, -.63, gr) + br, hr = lerp(.125, .115, gr), hh = lerp(.125, .165, gr), bw = lerp(.12, .25, gr), bh = lerp(.17, .46, gr), sway = Math.sin(s * .45) * .012 * (st.emo ? 1 : 0);
    // corna: rami storti, uno diverso dall'altro
    const L = lerp(.27, .19, gr), hornSet = st.horns === 'cervo' ? [[.02, .1, .3, -.38], [.3, -.38, .5, -.72], [.5, -.72, .42, -1.18], [.3, -.38, .02, -.8], [.5, -.72, .84, -.98], [.39, -.52, .8, -.5]] : st.horns === 'ariete' ? [[.05, 0, .4, -.32], [.4, -.32, .75, -.3], [.75, -.3, .92, .02], [.92, .02, .78, .34], [.78, .34, .56, .32]] : st.horns === 'dritte' ? [[.05, 0, .2, -.45], [.2, -.45, .22, -.95]] : [];
    const thick = k => st.horns === 'cervo' ? lerp(.09, .05, Math.min(1, k / 3)) : lerp(.15, .06, Math.min(1, k / (st.horns === 'ariete' ? 4 : 1)));
    const horn = (x, y) => { let d = 1; const e = x - sway < 0 ? -1 : 1, px = ((x - sway) * e - hr * .5) / L, py = (y - hy + hh * .72) / L; if (py > .6 || px < -.4) return d;
      hornSet.forEach(([a, b, c, f], k) => { if (e < 0) { c += (rnd(k, 5) - .5) * .06; f += (rnd(k, 9) - .5) * .08; } const vx = c - a, vy = f - b, t = Math.max(0, Math.min(1, ((px - a) * vx + (py - b) * vy) / (vx * vx + vy * vy))), w = thick(k); d = Math.min(d, (Math.hypot(px - a - vx * t, py - b - vy * t) - w) * L * 1.7); }); return d; };
    const body = (x, y) => { let d = ell(x, y, 0, 0, bw + y * -.05, bh); d = smin(d, ell(x, y, sway, hy, hr + (y < hy ? 0 : .012), hh), .09);
      const k = Math.floor(x / .034), th = rnd(k, 4); if (th > .35 && Math.abs(x) < hr * 1.25) { const len = hy + .04 + th * lerp(.1, .3, gr), q = Math.abs(x - k * .034 - .017 - Math.sin(y * 16 + s + k) * .006) - .005; if (y > hy && y < len) d = Math.min(d, q); } // fili che pendono
      if (gr > .25) for (const e of [-1, 1]) { const ax = e * lerp(.1, .3, gr); d = smin(d, ell(x, y, ax, -.1, .035, lerp(.05, .24, gr)), .06); for (let f = -1; f < 3; f++) d = Math.min(d, ell(x, y, ax + e * f * .026, .02 + Math.sin(s * 1.3 + f) * .004, .009, .09)); }
      return hornSet.length ? Math.min(d, horn(x, y)) : d; };
    g.clearRect(0, 0, W, H); const want = st.mode === 'think' ? 1 : st.mode === 'talk' ? .7 : 0; pulse += (want - pulse) * .12;
    const tick = Math.floor(s * (3 + pulse * 7)), lit = .35 + st.wake * .65;
    const fresh = turn++ % 5 === 0, put = (c, x, y, k) => g.drawImage(atlas, SET.indexOf(c) * CW, k * CH, CW, CH, x, y, CW, CH);
    for (const q of cells) {
      const [x, y] = q; if (fresh) q[2] = body((x + CW / 2 - cx) / U, (y + CH / 2 - by) / U); const d = q[2];
      if (d < 0) { if (d > -.012 && rnd(x + tick, y) > .8) put(SET[Math.floor(rnd(y, x + tick) * SET.length)], x, y, 4); continue; }
      const far = Math.exp(-d * 11); if (far < .04 && pulse < .05) continue;
      const wave = pulse * .3 * Math.max(0, Math.sin(d * 30 - s * 7)), side = Math.max(0, 1 - Math.pow(Math.abs(x + 4 - cx) / (W * .47), 3)), top = Math.min(1, y / (H * .1)); let v = (far * .85 + wave * Math.exp(-d * 5)) * side * top * lit;
      v *= .55 + rnd(x * 3, y * 7 + Math.floor(tick / 3 + rnd(x, y) * 9)) * .7; if (v < .06) continue;
      put(v > .42 ? (rnd(x, y + tick) > .93 ? '8' : 'l') : SET[Math.min(SET.length - 1, Math.floor(v * 22 + rnd(x, y) * 4))], x, y, Math.min(NA - 1, Math.floor(Math.min(1, v * 1.21) * NA)));
    }
    // le corna si ritagliano nette nel muro di caratteri
    if (hornSet.length) { g.strokeStyle = g.fillStyle = '#000'; for (const e of [-1, 1]) hornSet.forEach(([a, b, c, f], k) => { if (e < 0) { c += (rnd(k, 5) - .5) * .06; f += (rnd(k, 9) - .5) * .08; }
      const X = v => cx + (sway + e * (v * L + hr * .5)) * U, Y = v => by + (hy - hh * .72 + v * L) * U, w = thick(k) * L * U, x1 = X(a), y1 = Y(b), x2 = X(c), y2 = Y(f), n = Math.hypot(x2 - x1, y2 - y1) || 1, ox = -(y2 - y1) / n * w, oy = (x2 - x1) / n * w, tip = k > 1 || st.horns !== 'cervo' && k === hornSet.length - 1 ? .12 : .8;
      g.beginPath(); g.moveTo(x1 + ox, y1 + oy); g.lineTo(x2 + ox * tip, y2 + oy * tip); g.lineTo(x2 - ox * tip, y2 - oy * tip); g.lineTo(x1 - ox, y1 - oy); g.fill(); g.beginPath(); g.arc(x1, y1, w, 0, 7); g.fill(); }); }
    // occhi
    if (--bl < 0 && Math.random() < .014) bl = 2; const md = st.emo ? st.mood : 'neutra', target = st.mode === 'sleep' ? st.wake * .35 : st.mode === 'rest' ? 0 : bl > 0 ? .05 : 1; lid += (target - lid) * (bl > 0 ? .9 : .4);
    lx += (st.mx * .014 - lx) * .2; ly += (st.my * .012 - ly) * .2; const jit = md === 'inquieta' && !calm ? (Math.random() - .5) * .006 : 0;
    const R = lerp(.041, .032, gr), gap = lerp(.06, .052, gr), n = st.eyes, col = COLORS[st.color] || COLORS.bianco, bars = [];
    for (let k = 0; k < n; k++) { const row = Math.floor(k / 2), solo = n % 2 && k === n - 1, sd = solo ? 0 : k % 2 ? 1 : -1, r = R * (row ? .42 : 1) * (md === 'curiosa' && sd > 0 ? 1.18 : 1), ex = cx + (sd * gap * (row ? .62 : 1) + sway + lx + jit) * U, ey = by + (hy + .01 - (row ? .03 + row * .036 : 0) + (row ? 0 : n > 2 ? .025 : 0) + ly) * U;
      for (let y = -r * U; y < r * U; y += 5 * Z) for (let x = -r * U; x < r * U; x += 4 * Z) { const a = (x + 2 * Z) / (r * U), b = (y + 2.5 * Z) / (r * U); let i;
        const sq = st.shape === 'fessure' ? Math.hypot(a, b * 2.6) : st.shape === 'verticali' ? Math.hypot(a * 2.3, b) : st.shape === 'quadri' ? Math.max(Math.abs(a), Math.abs(b)) * 1.15 : Math.hypot(a * lerp(1, 1.15, gr), b);
        i = sq < 1 && Math.abs(b) < lid * 1.05; if (md === 'divertita' && lid > .5) i = i && b < .15 + a * a * .2 && Math.hypot(a, (b - .75) * 1.0) > .72; if (md === 'malinconica') i = i && b > -.55 + sd * a * .55; if (md === 'concentrata') i = i && b > -.4 - sd * a * .5; if (md === 'inquieta') i = i && Math.hypot(a, b) < .72;
        if (lid < .12 && st.mode !== 'rest') i = Math.abs(b) < .09 && Math.abs(a) < .9; if (i) bars.push(ex + x, ey + y); } }
    for (const [dx, c] of [[-2, 'rgba(255,60,50,.55)'], [2, 'rgba(60,190,255,.55)'], [0, col]]) { g.fillStyle = c; for (let i = 0; i < bars.length; i += 2) g.fillRect(bars[i] + dx, bars[i + 1], 3 * Z, 4.2 * Z); } if (bars.length) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < bars.length; i += 2) { a = Math.min(a, bars[i]); b = Math.max(b, bars[i]); c = Math.min(c, bars[i + 1]); d = Math.max(d, bars[i + 1]); } const mx = (a + b) / 2, my = (c + d) / 2, rr = (b - a) * .85, gl = g.createRadialGradient(mx, my, 0, mx, my, rr); gl.addColorStop(0, col + '26'); gl.addColorStop(1, col + '00'); g.fillStyle = gl; g.fillRect(mx - rr, my - rr, rr * 2, rr * 2); }
  }
  requestAnimationFrame(frame); return st;
}
