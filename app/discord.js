// Stato di Discord ("Sta ascoltando SOUL": Discord permette solo giocando, ascoltando, guardando o gareggiando). Parla con l'app Discord aperta su questo PC, senza password.
// Invia solo le righe che riceve da app.js: mai messaggi, ricordi o altro.
const net = require('net'), path = require('path');
const IMG = 'https://raw.githubusercontent.com/FLAR3-DEV/ombra/main/discord.png', start = Date.now();
let sock = null, ready = false, id = '', status = 'spento', want = null, sent = '', last = 0, retry = 0, buf = Buffer.alloc(0), trying = false;
const pipe = i => process.platform === 'win32' ? `\\\\?\\pipe\\discord-ipc-${i}` : path.join(process.env.XDG_RUNTIME_DIR || '/tmp', `discord-ipc-${i}`);
const frame = (op, o) => { const b = Buffer.from(JSON.stringify(o)), h = Buffer.alloc(8); h.writeInt32LE(op, 0); h.writeInt32LE(b.length, 4); return Buffer.concat([h, b]); };
const send = (op, o) => { if (sock && !sock.destroyed) sock.write(frame(op, o)); };
function drop() { const s = sock; sock = null; ready = false; sent = ''; buf = Buffer.alloc(0); s?.destroy(); }
function push() {
  if (!ready || !want) return; const t = JSON.stringify(want); if (t === sent || Date.now() - last < 15000) return; sent = t; last = Date.now(); // Discord limita gli aggiornamenti
  send(1, { cmd: 'SET_ACTIVITY', nonce: String(Date.now()), args: { pid: process.pid, activity: { type: 2, details: want.a, state: want.b, timestamps: { start }, assets: { large_image: IMG, large_text: 'SOUL' }, instance: false } } });
}
function read(d) {
  buf = Buffer.concat([buf, d]);
  while (buf.length >= 8) {
    const op = buf.readInt32LE(0), n = buf.readInt32LE(4); if (n < 0 || n > 1e6) return drop(); if (buf.length < 8 + n) return; let m = {}; try { m = JSON.parse(buf.subarray(8, 8 + n)); } catch {} buf = buf.subarray(8 + n);
    if (op === 3) send(4, m); else if (op === 2) { status = m.code === 4000 ? 'codice sbagliato' : 'rifiutato da Discord'; retry = Date.now() + 60000; return drop(); }
    else if (m.evt === 'READY') { ready = true; last = 0; status = 'collegato'; push(); } else if (m.evt === 'ERROR') status = 'Discord ha risposto: ' + String(m.data?.message || 'errore').slice(0, 100);
  }
}
function connect(i = 0) {
  if (i > 9) { trying = false; status = 'Discord non è aperto'; retry = Date.now() + 20000; return; } trying = true;
  const s = net.connect(pipe(i)); let ok = false;
  s.on('connect', () => { ok = true; trying = false; sock = s; status = 'mi collego'; send(0, { v: 1, client_id: id }); });
  s.on('data', d => { if (s === sock) read(d); }); s.on('error', () => { if (!ok) connect(i + 1); }); s.on('close', () => { if (ok && s === sock) { drop(); status = 'Discord non è aperto'; retry = Date.now() + 20000; } });
}
exports.update = o => { // o = { id, a, b } oppure null per spegnere
  if (!o || !/^\d{17,20}$/.test(o.id)) { drop(); id = ''; status = 'spento'; return status; }
  if (o.id !== id) { drop(); id = o.id; retry = 0; } const line = t => { t = String(t).slice(0, 100); return t.length > 1 ? t : 'SOUL'; }; want = { a: line(o.a), b: line(o.b) };
  if (!sock && !trying && Date.now() >= retry) connect(); push(); return status;
};
exports.stop = drop;
