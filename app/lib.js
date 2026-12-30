// Ponte tra l'interfaccia e la biblioteca (archivio.js).
const w = new Worker('archivio.js', { type: 'module' }), wait = new Map(); let n = 0, step = null;
export let docs = [], core = 0;
w.onmessage = ({ data: d }) => { if (d.step) return step?.(...d.step); if (d.info) { docs = d.info.docs; core = d.info.core; } const p = wait.get(d.n); wait.delete(d.n); if (p) d.e ? p[1](new Error(d.e)) : p[0](d.r); };
w.onerror = e => { console.error('biblioteca', e.message); for (const p of wait.values()) p[1](new Error('biblioteca')); wait.clear(); };
const call = (f, ...a) => new Promise((ok, no) => { wait.set(++n, [ok, no]); w.postMessage({ n, f, a }); });
export const learnFile = (d, bytes) => call('learnFile', d, bytes);
export const rebuild = () => call('rebuild'), search = (q, m, strict) => call('search', q, m, strict).catch(() => []), add = d => call('add', d), wiki = (...a) => call('wiki', ...a), mem = (q, m) => call('mem', q, m).catch(() => []), about = (...a) => call('about', ...a), knows = t => call('knows', t).catch(() => false), random = () => call('random'), dropDocs = ids => call('dropDocs', ids), pause = b => w.postMessage({ f: 'pause', a: [b] });
export const readAll = (done, cb) => { step = cb; return call('readAll', done); };
