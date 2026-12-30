const { app, BrowserWindow, ipcMain, net, shell, session, Menu } = require('electron');
const path = require('path'), { execFile, spawn } = require('child_process'), os = require('os');
// Avviato da boot.js, che si occupa di nome, scheda grafica e aggiornamenti.
let win;
app.on('second-instance', () => { if (win) { win.restore(); win.focus(); } });
const web = u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) && !/^(localhost|.*\.(local|internal|lan)|\d+\.\d+\.\d+\.\d+|\[.*\]|[^.]+)$/i.test(x.hostname); } catch { return false; } };
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  session.defaultSession.setPermissionRequestHandler((w, p, cb) => cb(['clipboard-sanitized-write', 'persistent-storage', 'fullscreen'].includes(p)));
  win = new BrowserWindow({ width: 1280, height: 760, minWidth: 960, minHeight: 600, fullscreen: true, backgroundColor: '#000000', title: 'SOUL', webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false } });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.webContents.setWindowOpenHandler(({ url }) => { if (web(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
});
app.on('window-all-closed', () => app.quit());
const own = e => e.senderFrame === win?.webContents.mainFrame;
ipcMain.handle('again', e => { if (own(e)) { app.relaunch(); app.exit(0); } });
ipcMain.handle('quit', e => own(e) && app.quit());
ipcMain.handle('full', (e, on) => { if (!own(e)) return; if (typeof on === 'boolean') win.setFullScreen(on); return win.isFullScreen(); });
// Consumi: CPU e RAM solo di SOUL, GPU e VRAM di tutta la scheda.
const WIN = process.platform === 'win32' || (!app.isPackaged && process.env.OMBRA_TEST), run = (f, a) => new Promise(ok => execFile(f, a, { timeout: 6000, windowsHide: true, maxBuffer: 4e6 }, (er, out) => ok(er ? '' : out)));
const KEY = 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\Class\\{4d36e968-e325-11ce-bfc1-08002be10318}'; let best;
const adapter = () => best ||= (async () => { // nome e memoria della scheda migliore: prima NVIDIA, poi il registro di Windows (AMD, Intel)
  const n = (await run('nvidia-smi', ['--query-gpu=name,memory.total', '--format=csv,noheader,nounits'])).trim().split('\n')[0].split(','); if (n.length === 2 && +n[1]) return { name: n[0].trim(), mb: +n[1], nv: true }; if (!WIN) return { name: '', mb: 0 };
  const read = async v => { const o = {}; let k = ''; for (const l of (await run('reg', ['query', KEY, '/s', '/v', v])).split(/\r?\n/)) { if (/^HKEY/.test(l)) k = l.trim(); else { const m = /REG_\w+\s+(.+)$/.exec(l); if (m && /\\\d{4}$/.test(k)) o[k] = m[1].trim(); } } return o; };
  const mem = await read('HardwareInformation.qwMemorySize'), name = await read('DriverDesc'), top = Object.entries(mem).map(([k, v]) => ({ name: name[k] || '', mb: Math.round(Number(v) / 1048576) || 0 })).sort((a, b) => b.mb - a.mb)[0]; return top || { name: Object.values(name)[0] || '', mb: 0 };
})();
const PS = `$ErrorActionPreference='SilentlyContinue';while($true){if(-not(Get-Process -Id ${process.pid})){exit};$e=Get-CimInstance Win32_PerfFormattedData_GPUPerformanceCounters_GPUEngine -Filter 'UtilizationPercentage>0';$u=($e|Group-Object{($_.Name -split 'engtype_')[1]}|ForEach-Object{($_.Group|Measure-Object UtilizationPercentage -Sum).Sum}|Measure-Object -Maximum).Maximum;$m=Get-CimInstance Win32_PerfFormattedData_GPUPerformanceCounters_GPUAdapterMemory|Sort-Object DedicatedUsage -Descending|Select-Object -First 1;[Console]::Out.WriteLine('OK '+[int]$u+' '+[math]::Round($m.DedicatedUsage/1MB)+' '+[math]::Round($m.SharedUsage/1MB));Start-Sleep 4}`;
let smi, gpu = null;
async function watch() {
  if (smi !== undefined) return; smi = null; const a = await adapter(); if (!a.nv && !WIN) return;
  try { smi = a.nv ? spawn('nvidia-smi', ['--query-gpu=utilization.gpu,memory.used,memory.total', '--format=csv,noheader,nounits', '-l', '2'], { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] }) : spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', PS], { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return; }
  smi.on('error', () => { smi = null; gpu = null; }); smi.on('exit', () => { gpu = null; });
  smi.stdout.on('data', d => { const l = String(d).trim().split('\n').at(-1).trim(); if (a.nv) { const v = l.split(',').map(Number); if (v.length === 3 && v.every(Number.isFinite)) gpu = { use: v[0], mem: v[1] / 1024, tot: v[2] / 1024 }; } else { const m = /^OK (\d+) (\d+) (\d+)$/.exec(l); if (m && +m[2] > 0) gpu = { use: Math.min(100, +m[1]), mem: m[2] / 1024, tot: a.mb / 1024, extra: m[3] / 1024 }; } });
}
app.on('will-quit', () => smi?.kill()); process.on('exit', () => smi?.kill());
ipcMain.handle('stats', e => { if (!own(e)) return; watch(); const m = app.getAppMetrics(); return { cpu: m.reduce((a, x) => a + x.cpu.percentCPUUsage, 0) / os.cpus().length, ram: m.reduce((a, x) => a + (x.memory.privateBytes || x.memory.workingSetSize), 0) / 1048576, gpu }; });
// Cartella memorie: i file che la persona vuole farle sapere. Resta sul PC, non va su GitHub.
const fsp = require('fs/promises'), fs = require('fs'), ROOT = path.dirname(fs.realpathSync(__dirname));
const MEM = process.env.OMBRA_MEM || path.join(fs.existsSync(path.join(ROOT, '.git')) ? ROOT : path.dirname(process.execPath), 'memorie');
const LONG = path.join(MEM, 'lungo termine'), TEMP = path.join(MEM, 'temporanee');
const HELP = 'lungo termine: i file che SOUL deve sapere sempre. Li metti tu, lei li legge e non li tocca.\r\ntemporanee: appunti. Ci scrive anche SOUL, ma puoi aggiungere, correggere o cancellare. Gli appunti suoi non toccati da 30 giorni finiscono nel Cestino.\r\n\r\nTipi di file: testo, PDF, Word, PowerPoint, codice. Puoi usare sottocartelle. Li legge da sola entro mezzo minuto.\r\nQuesti file restano sul tuo PC.\r\n';
const memReady = Promise.all([fsp.mkdir(LONG, { recursive: true }), fsp.mkdir(TEMP, { recursive: true })]).then(() => fsp.writeFile(path.join(MEM, 'LEGGIMI.txt'), HELP)).then(tidy).then(subjects).catch(e => console.warn(e.message));
const TYPES = /\.(txt|md|csv|tsv|json|xml|yaml|yml|ini|log|html?|pdf|rtf|docx|pptx|odt|odp|cpp|c|h|hpp|cs|py|js|ts|lua|java|rs|usf|ush|sql|srt|tex)$/i;
ipcMain.handle('memList', async e => { if (!own(e)) return []; await memReady; const out = [];
  const walk = async (d, n) => { for (const x of await fsp.readdir(d, { withFileTypes: true }).catch(() => [])) { if (out.length >= 800 || x.name.startsWith('.') || x.name.startsWith('~$')) continue; const p = path.join(d, x.name); if (x.isDirectory() && n < 5) await walk(p, n + 1); else if (x.isFile() && !(d === MEM && x.name === 'LEGGIMI.txt')) { const s = await fsp.stat(p).catch(() => null); if (s) out.push({ rel: path.relative(MEM, p).split(path.sep).join('/'), sig: `${s.size}-${Math.round(s.mtimeMs)}`, size: s.size, ok: TYPES.test(x.name) || !/\.\w{1,5}$/.test(x.name) }); } } }; await walk(MEM, 0); return out; });
ipcMain.handle('memRead', async (e, rel) => { if (!own(e)) return; const base = await fsp.realpath(MEM), p = await fsp.realpath(path.join(base, String(rel))); if (!p.startsWith(base + path.sep)) throw new Error('fuori dalla cartella'); if ((await fsp.stat(p)).size > 6e7) throw new Error('troppo grande, massimo 60 MB'); return new Uint8Array(await fsp.readFile(p)); });
// File sulle materie forniti con il programma: copiati in "lungo termine/materie". Se la persona li modifica o li cancella, resta come ha deciso lei.
async function subjects() {
  const from = path.join(__dirname, 'materie'), to = path.join(LONG, 'materie'), log = path.join(app.getPath('userData'), 'materie.json'), hash = b => require('crypto').createHash('sha1').update(b).digest('hex'); let done = {}; try { done = JSON.parse(await fsp.readFile(log, 'utf8')); } catch {}
  await fsp.mkdir(to, { recursive: true }); for (const n of await fsp.readdir(from).catch(() => [])) { if (!n.endsWith('.md')) continue; const b = await fsp.readFile(path.join(from, n)), h = hash(b), cur = await fsp.readFile(path.join(to, n)).catch(() => null); if (done[n] === h || (done[n] ? !cur || hash(cur) !== done[n] : cur)) continue; await fsp.writeFile(path.join(to, n), b); done[n] = h; }
  await fsp.writeFile(log, JSON.stringify(done));
}
// Appunti di SOUL: puo' scrivere solo dentro "temporanee", solo file .txt.
const SIGN = 'Appunto di SOUL';
async function tidy() { for (const n of await fsp.readdir(TEMP)) { const p = path.join(TEMP, n); if (!n.endsWith('.txt')) continue; const s = await fsp.lstat(p); if (s.isFile() && s.size < 40000 && Date.now() - s.mtimeMs > 30 * 864e5 && (await fsp.readFile(p, 'utf8')).startsWith(SIGN)) await shell.trashItem(p).catch(() => {}); } }
const inTemp = async rel => { const base = await fsp.realpath(TEMP), p = await fsp.realpath(path.join(MEM, String(rel))); if (path.dirname(p) !== base) throw new Error('fuori dagli appunti'); return p; };
ipcMain.handle('memWrite', async (e, title, text) => {
  if (!own(e)) return; await memReady; let n = String(title).normalize('NFC').replace(/[<>:"\/\\|?*\x00-\x1f]/g, ' ').replace(/\s+/g, ' ').replace(/^[. ]+/, '').slice(0, 60).replace(/[. ]+$/, ''); if (!n || /^(con|prn|aux|nul|com\d|lpt\d)$/i.test(n)) n = 'appunti';
  const line = String(text).replace(/\s+/g, ' ').trim().slice(0, 600); if (line.length < 4) return; const all = await fsp.readdir(TEMP), file = all.find(x => x.toLowerCase() === (n + '.txt').toLowerCase()) || n + '.txt', p = path.join(TEMP, file); if (!all.includes(file) && all.length >= 300) throw new Error('troppi appunti');
  const st = await fsp.lstat(p).catch(() => null); if (st && !st.isFile()) throw new Error('non è un file'); let old = st ? await fsp.readFile(p, 'utf8') : ''; if (old.toLowerCase().includes(line.toLowerCase())) return { rel: 'temporanee/' + file, same: true }; if (old.length > 12000) throw new Error('appunto pieno');
  if (!old) old = SIGN + ': ' + n + '\r\n'; await fsp.writeFile(p, `${old.replace(/\s*$/, '')}\r\n- ${line} (${new Date().toLocaleDateString('it-IT')})\r\n`); return { rel: 'temporanee/' + file };
});
ipcMain.handle('memTrash', async (e, rel) => { if (own(e)) await shell.trashItem(await inTemp(rel)); });
ipcMain.handle('memKeep', async (e, rel) => { if (!own(e)) return; const p = await inTemp(rel), x = path.parse(p); let to = path.join(LONG, x.base); for (let i = 2; fs.existsSync(to); i++) to = path.join(LONG, `${x.name} ${i}${x.ext}`); await fsp.rename(p, to); });
ipcMain.handle('memOpen', async e => { if (own(e)) { await memReady; return shell.openPath(MEM); } });
const discord = require('./discord.js');
ipcMain.handle('discord', (e, o) => own(e) ? discord.update(o) : undefined); app.on('will-quit', () => discord.stop());
ipcMain.handle('card', async () => { const a = await adapter(); return a.name ? a.name + (a.mb ? `, ${(a.mb / 1024).toFixed(0)} GB` : '') : ''; });
ipcMain.handle('vram', async () => (await adapter()).mb);
const strip = h => h.replace(/<(script|style|noscript|svg|nav|footer|header|form)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<pre[^>]*>|<\/pre>/gi, '\n').replace(/<(p|div|li|h\d|br|tr|section|article)\b[^>]*>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&(nbsp|amp|lt|gt|quot|#39|#x27);/g, (m, k) => ({ nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"' }[k] || "'")).replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
ipcMain.handle('page', async (e, u) => {
  if (!own(e) || !web(u)) throw new Error('Indirizzo non valido');
  const r = await net.fetch(u, { signal: AbortSignal.timeout(20000), credentials: 'omit' }); if (!r.ok) throw new Error('HTTP ' + r.status); if (!web(r.url)) throw new Error('Indirizzo non valido');
  if (!/text|json|xml/.test(r.headers.get('content-type') || '')) throw new Error('Non è una pagina di testo');
  const h = (await r.text()).slice(0, 3e6); return { title: strip((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(h) || [])[1] || u).slice(0, 120), text: strip(h).slice(0, 120000) };
});
ipcMain.handle('stack', async (e, q) => { // domande e risposte di programmazione
  if (!own(e)) return []; const A = 'https://api.stackexchange.com/2.3', get = async u => { const r = await net.fetch(u, { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error('HTTP ' + r.status); return (await r.json()).items || []; };
  const qs = await get(`${A}/search/advanced?order=desc&sort=relevance&pagesize=5&accepted=True&site=stackoverflow&filter=withbody&q=${encodeURIComponent(String(q).slice(0, 200))}`); if (!qs.length) return [];
  const as = await get(`${A}/answers/${qs.map(x => x.accepted_answer_id).join(';')}?site=stackoverflow&filter=withbody`);
  return qs.map(x => ({ title: strip(x.title), url: x.link, text: 'Domanda: ' + strip(x.body).slice(0, 2500) + '\nRisposta accettata: ' + strip(as.find(a => a.answer_id === x.accepted_answer_id)?.body || '').slice(0, 7000) }));
});
