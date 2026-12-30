// Avvio di Soul. Prende da GitHub i file cambiati, poi apre il programma.
// Se una versione nuova non parte, rimette quella di prima. Questo file non si aggiorna da solo.
const { app, BrowserWindow, ipcMain, net } = require('electron');
const { execFile } = require('child_process');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const REPO = 'FLAR3-DEV/ombra';
app.setName('Ombra'); /* non cambiare: decide la cartella di ricordi e modello */ app.commandLine.appendSwitch('force_high_performance_gpu');
if (process.env.OMBRA_DATA) app.setPath('userData', process.env.OMBRA_DATA);
const test = !app.isPackaged && process.env.OMBRA_TEST, API = test || 'https://api.github.com', RAW = test || 'https://raw.githubusercontent.com';
const data = f => path.join(app.getPath('userData'), f), here = f => path.join(__dirname, f), old = f => path.join(data('versione-prima'), f);
const allowed = f => /^[\w-][\w.-]*\.(js|html|css|woff2|json|md)$/.test(f) && f !== 'boot.js' && f !== 'package.json';
const ROOT = path.dirname(fs.realpathSync(__dirname)), GIT = fs.existsSync(path.join(ROOT, '.git')); // avviata dalla cartella del progetto
let S = {}, started = false, msg = '';
const save = () => fs.writeFileSync(data('aggiornamenti.json'), JSON.stringify(S));
const blob = b => crypto.createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
const get = async (u, ms) => { const r = await net.fetch(u, { signal: AbortSignal.timeout(ms), cache: 'no-store', credentials: 'omit' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r; };
function restore() { // torna alla versione di prima e salta quella rotta
  for (const f of S.files || []) fs.copyFileSync(old(f), here(f));
  S = { sha: S.shaPrima, saltata: S.sha, avviso: 'La versione nuova non partiva: ho rimesso quella di prima.' }; save();
}
const again = () => { app.relaunch(); app.exit(0); };
// Dalla cartella del progetto gli aggiornamenti arrivano con git, cosi' GitHub Desktop resta in ordine.
function gitExe() {
  const base = path.join(process.env.LOCALAPPDATA || '', 'GitHubDesktop');
  try { const v = fs.readdirSync(base).filter(x => /^app-/.test(x)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).reverse(); for (const x of v) { const g = path.join(base, x, 'resources', 'app', 'git', 'cmd', 'git.exe'); if (fs.existsSync(g)) return g; } } catch {}
  return 'git';
}
const git = (...a) => new Promise((ok, no) => execFile(gitExe(), ['-C', ROOT, ...a], { timeout: 40000, windowsHide: true, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }, (e, out, err) => e ? no(new Error(String(err || e.message).trim())) : ok(out.trim())));
async function pull() {
  const a = await git('rev-parse', 'HEAD'); let bad = '';
  await git('pull', '--ff-only', '--quiet').catch(e => { console.warn('git:', e.message); bad = /local changes|overwritten|diverg|fast-forward/i.test(e.message) ? 'Hai modifiche tue non ancora caricate: fai Commit e Push in GitHub Desktop, poi riavvia.' : 'Non sono riuscita a controllare gli aggiornamenti.'; });
  const b = await git('rev-parse', 'HEAD'), cosa = await git('log', '-1', '--format=%s'); msg = `${cosa}. ${bad || 'È aggiornata.'}`; if (a !== b) S.avviso = 'Aggiornata: ' + cosa;
}
async function update() {
  const c = await (await get(`${API}/repos/${REPO}/commits/HEAD`, 5000)).json();
  if (!/^[0-9a-f]{40}$/.test(c.sha) || c.sha === S.sha || c.sha === S.saltata) return;
  const t = await (await get(`${API}/repos/${REPO}/git/trees/${c.sha}?recursive=1`, 8000)).json(), todo = [];
  for (const x of t.tree || []) {
    const f = x.path.startsWith('app/') ? x.path.slice(4) : '';
    if (x.type === 'blob' && allowed(f) && !(fs.existsSync(here(f)) && blob(fs.readFileSync(here(f))) === x.sha)) todo.push([f, x.sha]);
  }
  if (!todo.length) { S.sha = c.sha; save(); return; }
  const w = new BrowserWindow({ width: 420, height: 130, frame: false, resizable: false, backgroundColor: '#000000' });
  w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent('<body style="background:#000;color:#fff1ea;font:16px monospace;display:grid;place-items:center;border:2px solid #fff1ea;margin:0;height:100vh;box-sizing:border-box">SOUL si aggiorna'));
  try {
    const files = [];
    for (const [f, sha] of todo) {
      const b = Buffer.from(await (await get(`${RAW}/${REPO}/${c.sha}/app/${encodeURIComponent(f)}`, 60000)).arrayBuffer());
      if (blob(b) !== sha) throw new Error('File incompleto: ' + f);
      files.push([f, b]);
    }
    fs.mkdirSync(data('versione-prima'), { recursive: true });
    const had = files.filter(([f]) => fs.existsSync(here(f)));
    for (const [f] of had) fs.copyFileSync(here(f), old(f));
    S = { shaPrima: S.sha, sha: c.sha, nuova: true, files: had.map(x => x[0]), cosa: String(c.commit?.message || '').split('\n')[0].slice(0, 120), quando: c.commit?.committer?.date }; save();
    try { for (const [f, b] of files) fs.writeFileSync(here(f), b); } catch (e) { restore(); throw e; }
  } finally { setTimeout(() => w.destroy(), 1500); }
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  ipcMain.handle('ok', () => { started = true; const m = S.avviso || (S.nuova ? 'Aggiornata' + (S.cosa ? ': ' + S.cosa : '.') : ''); if (m) { S.nuova = false; delete S.avviso; if (!GIT) save(); } return m; });
  ipcMain.handle('version', () => GIT ? msg : (S.cosa ? `${S.cosa}, ${new Date(S.quando).toLocaleDateString('it-IT')}. ` : '') + (msg || 'È aggiornata.'));
  app.whenReady().then(async () => {
    try { S = JSON.parse(fs.readFileSync(data('aggiornamenti.json'), 'utf8')); } catch { S = {}; }
    if (GIT) { S = {}; await pull().catch(e => { console.warn(e.message); msg = 'Non trovo git: usa Pull in GitHub Desktop per aggiornare.'; }); }
    else if (S.nuova) restore(); // l'ultima volta non è arrivata in fondo
    else await update().catch(e => { console.warn('Aggiornamento:', e.message); msg = 'Non sono riuscita a controllare gli aggiornamenti.'; });
    if (S.nuova) setTimeout(() => { if (!started) { restore(); again(); } }, 20000);
    try { require('./main.js'); } catch (e) { console.error(e); if (S.nuova) { restore(); again(); } else throw e; }
  });
}
