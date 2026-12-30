// Una sagoma senza luce davanti a un muro di caratteri: si vedono solo gli occhi.
const lerp = (a, b, t) => a + (b - a) * t, rnd = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const ell = (x, y, cx, cy, rx, ry) => (Math.hypot((x - cx) / rx, (y - cy) / ry) - 1) * Math.min(rx, ry);
const smin = (a, b, k) => { const h = Math.max(0, Math.min(1, .5 + .5 * (b - a) / k)); return lerp(b, a, h) - k * h * (1 - h); };
export const COLORS = { bianco: '#fff1ea', rosso: '#ff5a4d', ambra: '#ffb84d', verde: '#8dffa0', azzurro: '#8fd8ff', viola: '#cfa0ff' };
// Il guardaroba: ogni voce ha i valori possibili e quello iniziale.
const P = Object.keys(COLORS);
export const WARDROBE = [
  { k: 'forma', name: 'Occhi', v: ['tondi', 'fessure', 'verticali', 'quadri', 'triangoli', 'mezzelune', 'croci'], def: 'tondi' },
  { k: 'occhi', name: 'Quanti occhi', v: ['1', '2', '3', '4', '6', '8'], def: '2' },
  { k: 'grandi', name: 'Misura occhi', v: ['piccoli', 'normali', 'grandi'], def: 'normali' },
  { k: 'colore', name: 'Colore occhi', v: P, def: 'bianco' },
  { k: 'bocca', name: 'Bocca', v: ['nessuna', 'sorriso', 'denti', 'cucita'], def: 'nessuna' },
  { k: 'corna', name: 'Corna', v: ['nessuna', 'cervo', 'ariete', 'dritte'], def: 'nessuna' },
  { k: 'testa', name: 'In testa', v: ['niente', 'cilindro', 'strega', 'corona', 'orecchie', 'aureola'], def: 'niente' },
  { k: 'addosso', name: 'Addosso', v: ['niente', 'mantello', 'ali', 'sciarpa', 'collana'], def: 'niente' },
  { k: 'fili', name: 'Capelli', v: ['nessuno', 'normali', 'lunghi'], def: 'normali' },
  { k: 'taglia', name: 'Taglia', v: ['piccola', 'normale', 'grande'], def: 'normale' },
  { k: 'muro', name: 'Colore sfondo', v: P, def: 'bianco' },
];
const poly = (p, x, y) => { let d = 1e9, c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, ay] = p[j], [bx, by] = p[i], vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy || 1))); d = Math.min(d, Math.hypot(x - ax - vx * t, y - ay - vy * t)); if ((by > y) !== (ay > y) && x < (ax - bx) * (y - by) / (ay - by) + bx) c = !c; } return c ? -d : d; };
const mirror = p => p.map(([x, y]) => [-x, y]);
export function creature(cv) {
  const g = cv.getContext('2d'), st = { mode: 'sleep', wake: 0, mood: 'serena', grow: 0, emo: true, look: Object.fromEntries(WARDROBE.map(w => [w.k, w.def])), mx: 0, my: 0 }; let W, H, last = 0, gr = 0, lid = 0, bl = 0, pulse = 0, lx = 0, ly = 0;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, SET = '.:-=+/\\|il1730258946o';
  let wall = '255,241,234', wallName = 'bianco', CW = 8, CH = 13, Z = 1; const layer = document.createElement('canvas'), lg = layer.getContext('2d'); let lt = 0; const NA = 12, atlas = document.createElement('canvas'); let cells = [], turn = 0;
  const bake = () => { atlas.width = SET.length * CW; atlas.height = NA * CH; const a = atlas.getContext('2d'); a.font = `600 ${12 * Z}px Plex,monospace`; a.textBaseline = 'top'; for (let k = 0; k < NA; k++) { a.fillStyle = `rgba(${wall},${(k + 1) / NA * .62})`; for (let i = 0; i < SET.length; i++) a.fillText(SET[i], i * CW, k * CH); } };
  const size = () => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; layer.width = W; layer.height = H; lt = 0; cells = []; turn = 0; for (let y = 0; y < H; y += CH) for (let x = (W / 2) % CW; x < W; x += CW) cells.push([x, y, 1]); }; document.fonts?.ready.then(bake); bake(); size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { st.mx = e.clientX / innerWidth * 2 - 1; st.my = e.clientY / innerHeight * 2 - 1; });
  function frame(t) {
    const live = st.mode === 'think' || st.mode === 'talk' || st.mode === 'read', every = !document.hasFocus() ? 1000 : calm ? 400 : live ? 85 : st.mode === 'rest' ? 500 : 140;
    setTimeout(() => requestAnimationFrame(frame), every - 8); if (document.hidden) return; last = t; const lk = st.look; if (lk.muro !== wallName) { wallName = lk.muro; const n = parseInt(COLORS[wallName].slice(1), 16); wall = `${n >> 16},${n >> 8 & 255},${n & 255}`; bake(); }
    const s = calm ? 0 : t / 1000; if (!W) return size();
    gr += (st.grow - gr) * .04; const U = Math.min(H, W * 1.5) * ({ piccola: .78, normale: 1, grande: 1.15 }[lk.taglia] || 1), cx = W / 2, by = H * .93, br = Math.sin(s * .8) * .006;
    // da piccola: testa grande e corpo minuto; da grande: alta, spalle larghe, dita lunghe
    const hy = lerp(-.27, -.63, gr) + br, hr = lerp(.125, .115, gr), hh = lerp(.125, .165, gr), bw = lerp(.12, .25, gr), bh = lerp(.17, .46, gr), sway = Math.sin(s * .45) * .012 * (st.emo ? 1 : 0);
    // corna: rami storti, uno diverso dall'altro
    const L = lerp(.27, .19, gr), hornSet = lk.corna === 'cervo' ? [[.02, .1, .3, -.38], [.3, -.38, .5, -.72], [.5, -.72, .42, -1.18], [.3, -.38, .02, -.8], [.5, -.72, .84, -.98], [.39, -.52, .8, -.5]] : lk.corna === 'ariete' ? [[.05, 0, .4, -.32], [.4, -.32, .75, -.3], [.75, -.3, .92, .02], [.92, .02, .78, .34], [.78, .34, .56, .32]] : lk.corna === 'dritte' ? [[.05, 0, .2, -.45], [.2, -.45, .22, -.95]] : [];
    const thick = k => lk.corna === 'cervo' ? lerp(.09, .05, Math.min(1, k / 3)) : lerp(.15, .06, Math.min(1, k / (lk.corna === 'ariete' ? 4 : 1)));
    const horn = (x, y) => { let d = 1; const e = x - sway < 0 ? -1 : 1, px = ((x - sway) * e - hr * .5) / L, py = (y - hy + hh * .72) / L; if (py > .6 || px < -.4) return d;
      hornSet.forEach(([a, b, c, f], k) => { if (e < 0) { c += (rnd(k, 5) - .5) * .06; f += (rnd(k, 9) - .5) * .08; } const vx = c - a, vy = f - b, t = Math.max(0, Math.min(1, ((px - a) * vx + (py - b) * vy) / (vx * vx + vy * vy))), w = thick(k); d = Math.min(d, (Math.hypot(px - a - vx * t, py - b - vy * t) - w) * L * 1.7); }); return d; };
    // cappelli e vestiti, come sagome
    const ty = hy - hh, k = lerp(1, .78, gr), ny = hy + hh * .85, cut = [];
    if (lk.testa === 'cilindro') cut.push([[-hr * 1.35, ty + .035], [-hr * .8, ty + .02], [-hr * .86, ty - .17 * k], [hr * .86, ty - .17 * k], [hr * .8, ty + .02], [hr * 1.35, ty + .035], [hr * 1.3, ty + .06], [-hr * 1.3, ty + .06]]);
    if (lk.testa === 'strega') cut.push([[-hr * 1.65, ty + .06], [-hr * .85, ty + .025], [-hr * .5, ty - .1 * k], [-hr * .12, ty - .19 * k], [hr * .75, ty - .25 * k], [hr * .42, ty - .14 * k], [hr * .85, ty + .025], [hr * 1.65, ty + .06], [0, ty + .085]]);
    if (lk.testa === 'corona') cut.push([[-hr * .85, ty + .06], [-hr * 1, ty - .08 * k], [-hr * .52, ty - .015], [-hr * .42, ty - .12 * k], [0, ty - .02], [hr * .42, ty - .12 * k], [hr * .52, ty - .015], [hr, ty - .08 * k], [hr * .85, ty + .06]]);
    if (lk.testa === 'orecchie') { const e = [[hr * .22, ty + .03], [hr * .72, ty - .12 * k], [hr * .98, ty + .1]]; cut.push(e, mirror(e)); }
    if (lk.addosso === 'mantello') { const e = [[0, ny], [hr * .7, ny - .01], [hr * 1.35, ny - .085], [hr * 1.3, ny + .05], [bw * 1.35, ny + (.02 - ny) * .45], [bw * 1.65, .09], [0, .09]]; cut.push(e, mirror(e)); }
    if (lk.addosso === 'ali') { const f = Math.sin(s * 1.6) * .015, a = lerp(.04, .1, gr), e = [[a * .6, ny + .1], [.2, ny - .1 + f], [.33, ny - .2 + f * 2], [.35, ny - .03 + f], [.38, ny + .12 + f], [.3, ny + .085], [.27, ny + .2], [.2, ny + .14], [.15, ny + .23], [a * .6, ny + .2]]; cut.push(e, mirror(e)); }
    const body = (x, y) => { let d = ell(x, y, 0, 0, bw + y * -.05, bh); d = smin(d, ell(x, y, sway, hy, hr + (y < hy ? 0 : .012), hh), .09);
      const k = Math.floor(x / .034), th = rnd(k, 4); if (lk.fili !== 'nessuno' && th > (lk.fili === 'lunghi' ? .1 : .35) && Math.abs(x) < hr * 1.25) { const len = hy + .04 + th * lerp(.1, .3, gr) * (lk.fili === 'lunghi' ? 1.7 : 1), q = Math.abs(x - k * .034 - .017 - Math.sin(y * 16 + s + k) * .006) - .005; if (y > hy && y < len) d = Math.min(d, q); } // fili che pendono
      if (gr > .25) for (const e of [-1, 1]) { const ax = e * lerp(.1, .3, gr); d = smin(d, ell(x, y, ax, -.1, .035, lerp(.05, .24, gr)), .06); for (let f = -1; f < 3; f++) d = Math.min(d, ell(x, y, ax + e * f * .026, .02 + Math.sin(s * 1.3 + f) * .004, .009, .09)); }
      for (const p of cut) d = Math.min(d, poly(p, x - sway, y)); return hornSet.length ? Math.min(d, horn(x, y)) : d; };
    const want = st.mode === 'think' ? 1 : st.mode === 'talk' ? .5 : st.mode === 'read' ? .4 : 0;
    const G = g; if (lt++ % (live ? 3 : 1) === 0) { const g = lg; g.clearRect(0, 0, W, H); pulse += (want - pulse) * .12;
    const tick = Math.floor(s * (3 + pulse * 7)), lit = .35 + st.wake * .65;
    const part = turn++ % 6, first = turn <= 1; let idx = 0; const put = (c, x, y, k) => g.drawImage(atlas, SET.indexOf(c) * CW, k * CH, CW, CH, x, y, CW, CH);
    for (const q of cells) {
      const [x, y] = q; if (first || idx++ % 6 === part) q[2] = body((x + CW / 2 - cx) / U, (y + CH / 2 - by) / U); const d = q[2];
      if (d < 0) { if (d > -.012 && rnd(x + tick, y) > .8) put(SET[Math.floor(rnd(y, x + tick) * SET.length)], x, y, 4); continue; }
      const far = Math.exp(-d * 9); if (far < .04 && pulse < .05) continue;
      const wave = pulse * .3 * Math.max(0, Math.sin(d * 30 - s * 7)), side = Math.max(0, 1 - Math.pow(Math.abs(x + 4 - cx) / (W * .47), 3)), top = Math.min(1, y / (H * .1)); let v = (far * .85 + wave * Math.exp(-d * 5)) * side * top * lit;
      v *= .55 + rnd(x * 3, y * 7 + Math.floor(tick / 3 + rnd(x, y) * 9)) * .7; if (v < .06) continue;
      put(v > .4 ? (rnd(x, y + Math.floor(tick / 2)) > .6 ? SET[10 + Math.floor(rnd(y, x + Math.floor(tick / 2)) * 10)] : 'l') : SET[Math.min(SET.length - 1, Math.floor(v * 24 + rnd(x, y) * 6))], x, y, Math.min(NA - 1, Math.floor(Math.min(1, v * 1.21) * NA)));
    }
    // le corna si ritagliano nette nel muro di caratteri
    if (hornSet.length) { g.strokeStyle = g.fillStyle = '#000'; for (const e of [-1, 1]) hornSet.forEach(([a, b, c, f], k) => { if (e < 0) { c += (rnd(k, 5) - .5) * .06; f += (rnd(k, 9) - .5) * .08; }
      const X = v => cx + (sway + e * (v * L + hr * .5)) * U, Y = v => by + (hy - hh * .72 + v * L) * U, w = thick(k) * L * U, x1 = X(a), y1 = Y(b), x2 = X(c), y2 = Y(f), n = Math.hypot(x2 - x1, y2 - y1) || 1, ox = -(y2 - y1) / n * w, oy = (x2 - x1) / n * w, tip = k > 1 || lk.corna !== 'cervo' && k === hornSet.length - 1 ? .12 : .8;
      g.beginPath(); g.moveTo(x1 + ox, y1 + oy); g.lineTo(x2 + ox * tip, y2 + oy * tip); g.lineTo(x2 - ox * tip, y2 - oy * tip); g.lineTo(x1 - ox, y1 - oy); g.fill(); g.beginPath(); g.arc(x1, y1, w, 0, 7); g.fill(); }); }
    g.fillStyle = '#000'; for (const p of cut) { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](cx + (x + sway) * U, by + y * U)); g.fill(); }
    }
    G.clearRect(0, 0, W, H); G.drawImage(layer, 0, 0); // il muro si ridisegna meno spesso degli occhi
    // occhi
    if (--bl < 0 && Math.random() < .014) bl = 2; if (st.mode === 'think') bl = -1; const md = st.mode === 'think' || st.mode === 'read' ? 'neutra' : st.emo ? st.mood : 'neutra', target = st.mode === 'sleep' ? st.wake * .35 : st.mode === 'rest' ? 0 : bl > 0 ? .05 : 1; lid += (target - lid) * (bl > 0 ? .9 : .4);
    lx += (st.mx * .014 - lx) * .2; ly += (st.my * .012 - ly) * .2; const jit = md === 'inquieta' && !calm ? (Math.random() - .5) * .006 : 0;
    const R = lerp(.041, .032, gr) * ({ piccoli: .68, grandi: 1.25 }[lk.grandi] || 1), gap = lerp(.06, .052, gr), n = +lk.occhi, col = COLORS[lk.colore] || COLORS.bianco, bars = [];
    for (let k = 0; k < n; k++) { const row = Math.floor(k / 2), solo = n % 2 && k === n - 1, sd = solo ? 0 : k % 2 ? 1 : -1, r = R * (row ? .42 : 1) * (md === 'curiosa' && sd > 0 ? 1.18 : 1), ex = cx + (sd * gap * (row ? .62 : 1) + sway + lx + jit) * U, ey = by + (hy + .01 - (row ? .03 + row * .044 : 0) + (row ? 0 : n > 2 ? .025 : 0) + ly) * U;
      for (let y = -r * U; y < r * U; y += 5 * Z) for (let x = -r * U; x < r * U; x += 4 * Z) { const a = (x + 2 * Z) / (r * U), b = (y + 2.5 * Z) / (r * U); let i;
        const sq = lk.forma === 'fessure' ? Math.hypot(a, b * 2.6) : lk.forma === 'verticali' ? Math.hypot(a * 2.3, b) : lk.forma === 'quadri' ? Math.max(Math.abs(a), Math.abs(b)) * 1.15 : lk.forma === 'triangoli' ? (b > .75 || b < -.85 || Math.abs(a + sd * .15) > (b + .85) * .62 ? 2 : .5) : lk.forma === 'mezzelune' ? (Math.hypot(a, b) < 1 && Math.hypot(a, b + .62) > .92 ? .5 : 2) : lk.forma === 'croci' ? (Math.abs(Math.abs(a) - Math.abs(b)) < .3 && Math.max(Math.abs(a), Math.abs(b)) < .85 ? .5 : 2) : Math.hypot(a * lerp(1, 1.15, gr), b);
        i = sq < 1 && Math.abs(b) < lid * 1.05; if (md === 'divertita' && lid > .5) i = i && b < .15 + a * a * .2 && Math.hypot(a, (b - .75) * 1.0) > .72; if (md === 'malinconica') i = i && b > -.55 + sd * a * .55; if (md === 'concentrata') i = i && b > -.4 - sd * a * .5; if (md === 'inquieta') i = i && Math.hypot(a, b) < .72;
        if (st.mode === 'think') { // pensa: gli occhi diventano due anelli che girano, con un punto che pulsa
          const p = Math.hypot(a, b), w = Math.atan2(b, a), v = calm ? 0 : s * 5 * (sd < 0 ? 1 : -1), gap = Math.abs((((w - v) % 6.2832) + 9.4248) % 6.2832 - 3.1416); i = (p < 1.04 && p > .68 && gap > .75) || p < .2 + (calm ? 0 : Math.sin(s * 6) * .1); }
        else if (st.mode === 'read') { const c = calm ? .5 : (s * .9) % 1; i = i && Math.abs(b) < .5 && Math.abs(a - (c * 2.4 - 1.2)) > .2; } // legge: socchiusi, con una riga che scorre
        if (lid < .12 && st.mode !== 'rest') i = Math.abs(b) < .09 && Math.abs(a) < .9; if (i) bars.push(ex + x, ey + y); } }
    const eyesEnd = bars.length, dot = (x, y) => bars.push(cx + (x + sway) * U, by + y * U), stepX = 4 * Z / U, stepY = 5 * Z / U, my0 = hy + hh * .74, mw = hr * .55;
    if (lk.bocca !== 'nessuna' && lid > .2) for (let x = -mw; x <= mw; x += stepX) { const q = x / mw, c = my0 - q * q * .022; if (lk.bocca === 'sorriso') dot(x + lx * .6, c); else if (lk.bocca === 'cucita') { dot(x + lx * .6, my0); if (Math.round((x + mw) / stepX) % 4 === 0) { dot(x + lx * .6, my0 - stepY); dot(x + lx * .6, my0 + stepY); } } else { const t = Math.abs(((x + mw) / (mw / 3.5)) % 1 - .5) * 2, hgt = .03 * (1 - q * q * .7); for (let y = -hgt; y <= hgt; y += stepY) if (Math.abs(y) > hgt * (1 - t) * .95 - .002) dot(x + lx * .6, c + y); } }
    if (lk.testa === 'aureola') for (let a = 0; a < 6.283; a += .09) dot(Math.cos(a) * hr * .95, ty - .055 + Math.sin(s * 1.2) * .005 + Math.sin(a) * .02);
    if (lk.testa === 'cilindro') for (let x = -hr * .8; x < hr * .8; x += stepX * 1.5) dot(x, ty + .005);
    if (lk.testa === 'corona') for (const x of [-.42, 0, .42]) for (const d of [0, 1]) dot(x * hr + d * stepX, ty + .035);
    if (lk.addosso === 'collana') { for (let x = -hr * .75; x <= hr * .75; x += stepX * 1.6) dot(x, ny + .07 - (x / hr) ** 2 * .09); for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (Math.abs(x) + Math.abs(y) < 4) dot(x * stepX, ny + .1 + y * stepY); }
    if (lk.addosso === 'sciarpa') { for (let r0 = 0; r0 < 4; r0++) for (let x = -hr * .85; x <= hr * .85; x += stepX) if ((Math.round(x / stepX) + r0 + 100) % 5 > 1) dot(x, ny - .012 + r0 * stepY + (1 - (x / hr) ** 2) * .02); for (let y = 0; y < .17; y += stepY) for (let x = 0; x < 6; x++) if ((x + Math.round(y / stepY)) % 5 > 1) dot(hr * .35 + x * stepX + Math.sin(y * 18 + s) * .005, ny + .03 + y); }
    for (const [dx, c] of [[-2, 'rgba(255,60,50,.55)'], [2, 'rgba(60,190,255,.55)'], [0, col]]) { g.fillStyle = c; for (let i = 0; i < bars.length; i += 2) g.fillRect(bars[i] + dx, bars[i + 1], 3 * Z, 4.2 * Z); } bars.length = eyesEnd; if (bars.length) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < bars.length; i += 2) { a = Math.min(a, bars[i]); b = Math.max(b, bars[i]); c = Math.min(c, bars[i + 1]); d = Math.max(d, bars[i + 1]); } const mx = (a + b) / 2, my = (c + d) / 2, rr = (b - a) * .85, gl = g.createRadialGradient(mx, my, 0, mx, my, rr); gl.addColorStop(0, col + '26'); gl.addColorStop(1, col + '00'); g.fillStyle = gl; g.fillRect(mx - rr, my - rr, rr * 2, rr * 2); }
  }
  requestAnimationFrame(frame); return st;
}
