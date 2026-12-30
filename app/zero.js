// SOUL Zero: la rete neurale fatta da zero. Nessun modello di altri, nessuna libreria: solo i conti qui sotto.
// Transformer a 4 strati, circa 1,6 milioni di numeri. Gira sul processore, non usa la scheda grafica.
const PRE = / ?[\p{L}\p{M}\p{Nl}\p{No}]+| ?\d| ?[^\p{L}\p{M}\p{N}_\s]|\s+|_/gu;
export const clean = t => t.toLowerCase().replace(/’/g, "'").replace(/[^\p{L}\p{N}_\sàèéìòù'?+\-*]/gu, ' ').replace(/\s+/g, ' ').trim();
export class Zero {
  constructor() { this.stop = false; this.report = null; this.chat = { completions: { create: r => this.create(r) } }; }
  setInitProgressCallback(f) { this.report = f; } setAppConfig() {} interruptGenerate() { this.stop = true; } async unload() { this.w = null; }
  async reload() {
    this.report?.({ progress: .2, text: '' }); const { DATA, META } = await import('./zero-dati.js'), b = atob(DATA), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    this.report?.({ progress: .7, text: '' }); const h = new Int8Array(u.buffer, 0, META.bytes), scale = new Float32Array(u.buffer.slice(META.bytes)); let p = 0, s = 0; this.w = {};
    for (const [n, r, c] of META.shapes) { const m = new Float32Array(r * c); for (let i = 0; i < r; i++, s++) for (let j = 0; j < c; j++) m[i * c + j] = h[p++] * scale[s]; this.w[n] = m; }
    Object.assign(this, META); this.ix = new Map(this.vocab.map((v, i) => [v, i])); this.rank = new Map(this.merges.map((m, i) => [m[0] + '\u0000' + m[1], i])); this.memo = new Map(); this.report?.({ progress: 1, text: '' });
  }
  encode(t) {
    const out = []; for (const [w] of t.matchAll(PRE)) { let ids = this.memo.get(w); if (!ids) { const p = [...w]; while (p.length > 1) { let k = -1, best = 1e9; for (let i = 0; i < p.length - 1; i++) { const r = this.rank.get(p[i] + '\u0000' + p[i + 1]); if (r < best) { best = r; k = i; } } if (k < 0) break; p.splice(k, 2, p[k] + p[k + 1]); } ids = p.map(x => this.ix.get(x) ?? 3); this.memo.set(w, ids); } out.push(...ids); } return out;
  }
  step(tok, pos, K, last) { // un pezzo di parola attraverso la rete
    const { w, D, L, H } = this, d = D / H, x = new Float32Array(D); for (let i = 0; i < D; i++) x[i] = w.te[tok * D + i] + w.pe[pos * D + i];
    const norm = (v, g) => { let s = 0; for (let i = 0; i < D; i++) s += v[i] * v[i]; s = 1 / Math.sqrt(s / D + 1e-6); const o = new Float32Array(D); for (let i = 0; i < D; i++) o[i] = v[i] * g[i] * s; return o; };
    const mul = (v, m, c) => { const o = new Float32Array(c); for (let i = 0; i < v.length; i++) { const a = v[i]; if (a !== 0) { const q = i * c; for (let j = 0; j < c; j++) o[j] += a * m[q + j]; } } return o; };
    for (let l = 0; l < L; l++) {
      const z = mul(norm(x, w['n1' + l]), w['q' + l], 3 * D), k = K[l]; k.k.set(z.subarray(D, 2 * D), pos * D); k.v.set(z.subarray(2 * D), pos * D); const a = new Float32Array(D);
      for (let h = 0; h < H; h++) { const s = new Float32Array(pos + 1); let mx = -1e9; for (let t = 0; t <= pos; t++) { let e = 0; for (let i = h * d; i < (h + 1) * d; i++) e += z[i] * k.k[t * D + i]; s[t] = e / Math.sqrt(d); if (s[t] > mx) mx = s[t]; } let n = 0; for (let t = 0; t <= pos; t++) n += s[t] = Math.exp(s[t] - mx); for (let t = 0; t <= pos; t++) { const p = s[t] / n; if (p > 1e-5) for (let i = h * d; i < (h + 1) * d; i++) a[i] += p * k.v[t * D + i]; } }
      const o = mul(a, w['o' + l], D); for (let i = 0; i < D; i++) x[i] += o[i]; const f = mul(norm(x, w['n2' + l]), w['u' + l], 4 * D); for (let i = 0; i < 4 * D; i++) if (f[i] < 0) f[i] = 0; const g = mul(f, w['d' + l], D); for (let i = 0; i < D; i++) x[i] += g[i];
    }
    if (!last) return; const y = norm(x, w.nf), V = this.vocab.length, out = new Float32Array(V); for (let t = 0; t < V; t++) { let s = 0; for (let i = 0; i < D; i++) s += y[i] * w.te[t * D + i]; out[t] = s; } return out;
  }
  async *generate(turns, { temp = .3, max = 110 } = {}) { // turns: [{ q, a }], l'ultimo senza risposta
    this.stop = false; let ids = []; for (let i = turns.length - 1; i >= 0; i--) { const t = turns[i], e = [1, ...this.encode(clean(t.q)).slice(0, 60), 2, ...(t.a ? this.encode(t.a).slice(0, 70) : [])]; if (ids.length + e.length > this.C - max - 2) break; ids = [...e, ...ids]; }
    ids.unshift(0); const K = Array.from({ length: this.L }, () => ({ k: new Float32Array(this.C * this.D), v: new Float32Array(this.C * this.D) })); let logits; for (let i = 0; i < ids.length; i++) { logits = this.step(ids[i], i, K, i === ids.length - 1); if (i % 8 === 7) await 0; }
    for (let pos = ids.length, n = 0; pos < this.C && n < max && !this.stop; pos++, n++) {
      logits[3] = -1e9; const top = [...logits.keys()].sort((a, b) => logits[b] - logits[a]).slice(0, 10), e = top.map(i => Math.exp((logits[i] - logits[top[0]]) / temp)), sum = e.reduce((a, b) => a + b, 0); let r = Math.random() * sum, k = 0; while ((r -= e[k]) > 0 && k < top.length - 1) k++; const t = top[k];
      if (t < 3) break; yield this.vocab[t]; await new Promise(z => setTimeout(z, 12)); logits = this.step(t, pos, K, true);
    }
  }
  async create(req) {
    if (req.response_format || !req.stream) throw new Error('zero'); const me = this, own = String(req.messages.at(-1).content).startsWith('[Nota del programma'), turns = own ? [{ q: ['dimmi una curiosita', 'raccontami qualcosa', 'che fai?'][Math.floor(Math.random() * 3)] }] : req.turns || [{ q: req.messages.at(-1).content }];
    return (async function* () { for await (const x of me.generate(turns, { temp: own ? .7 : .3 })) yield { choices: [{ delta: { content: x } }] }; yield { choices: [{ delta: {}, finish_reason: 'stop' }] }; })();
  }
}
