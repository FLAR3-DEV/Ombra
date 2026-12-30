import coreText from './core.js';
export const PACKS = {
  Programmazione: 'C++|C (linguaggio di programmazione)|Unreal Engine|Puntatore (programmazione)|Ereditarietà (informatica)|Polimorfismo (informatica)|Classe (informatica)|Ricorsione|Design pattern|Debugging|Array|Lista concatenata|Albero (informatica)|Algoritmo di ordinamento|Compilatore|Garbage collection|Multithreading|Git (software)|Shader|OpenGL|Videogioco|Progettazione di videogiochi|Generazione procedurale|Intelligenza artificiale nei videogiochi|Macchina a stati finiti',
  'Psicologia e linguaggio': 'Psicologia|Emozione|Personalità|Memoria|Attenzione|Percezione|Intelligenza|Intelligenza emotiva|Empatia|Motivazione|Coscienza|Inconscio|Psicoanalisi|Sigmund Freud|Carl Gustav Jung|Comportamentismo|Psicologia cognitiva|Psicologia sociale|Psicologia dello sviluppo|Jean Piaget|Teoria dell\'attaccamento|Bias cognitivo|Dissonanza cognitiva|Conformismo|Esperimento di Milgram|Autostima|Ansia|Stress|Paura|Rabbia|Tristezza|Felicità|Amore|Amicizia|Gelosia|Lutto|Sogno|Teoria della mente|Neuroscienze|Problema mente-corpo|Qualia|Stanza cinese|Test di Turing|Linguistica|Linguaggio|Semantica|Pragmatica|Sociolinguistica|Conversazione|Retorica|Ironia|Metafora|Comunicazione non verbale|Umorismo|Lingua italiana|Dialetto|Gergo|Antropologia culturale|Sociologia|Narrazione|Mito|Fiaba',
  Medicina: 'Medicina|Anatomia umana|Cuore|Apparato circolatorio|Sangue|Polmone|Fegato|Rene|Cervello|Sistema nervoso|Sistema immunitario|Sistema endocrino|Apparato digerente|Ormone|Infarto miocardico acuto|Ictus|Ipertensione arteriosa|Diabete mellito|Asma|Polmonite|Influenza|COVID-19|Tubercolosi|HIV|Neoplasia|Malattia di Alzheimer|Malattia di Parkinson|Epilessia|Depressione|Emicrania|Allergia|Anafilassi|Anemia|Artrite reumatoide|Celiachia|Antibiotico|Antibiotico-resistenza|Vaccino|Farmacologia|Anestesia|Chirurgia|Diagnosi|Epidemiologia|Primo soccorso|Rianimazione cardiopolmonare|Febbre|Dolore|Sonno',
  Biologia: 'Biologia|Cellula|DNA|RNA|Gene|Genetica|Proteina|Enzima|Evoluzione|Selezione naturale|Charles Darwin|Fotosintesi clorofilliana|Respirazione cellulare|Mitocondrio|Mitosi|Meiosi|Batteri|Virus (biologia)|Fungi|Plantae|Animalia|Mammalia|Dinosauria|Homo sapiens|Ecosistema|Biodiversità|Ecologia|CRISPR|Cellula staminale|Microbiota umano|Neurone|Botanica|Zoologia',
  Fisica: 'Fisica|Meccanica classica|Principi della dinamica|Interazione gravitazionale|Energia|Quantità di moto|Attrito|Termodinamica|Entropia|Temperatura|Elettromagnetismo|Equazioni di Maxwell|Campo elettrico|Campo magnetico|Corrente elettrica|Legge di Ohm|Luce|Ottica|Onda (fisica)|Suono|Relatività ristretta|Relatività generale|Meccanica quantistica|Principio di indeterminazione di Heisenberg|Entanglement quantistico|Equazione di Schrödinger|Modello standard|Bosone di Higgs|Quark|Elettrone|Fotone|Radioattività|Fissione nucleare|Fusione nucleare|Superconduttività|Semiconduttore|Laser|Fluidodinamica|Teoria delle stringhe|Albert Einstein|Isaac Newton',
  Astronomia: 'Astronomia|Sistema solare|Sole|Mercurio (astronomia)|Venere (astronomia)|Terra|Luna|Marte (astronomia)|Giove (astronomia)|Saturno (astronomia)|Urano (astronomia)|Nettuno (astronomia)|Plutone (astronomia)|Asteroide|Cometa|Stella|Evoluzione stellare|Nana bianca|Gigante rossa|Supernova|Stella di neutroni|Pulsar|Buco nero|Sagittarius A*|Via Lattea|Galassia|Galassia di Andromeda|Quasar|Big Bang|Universo|Cosmologia (astronomia)|Radiazione cosmica di fondo|Materia oscura|Energia oscura|Pianeta extrasolare|Zona abitabile|Paradosso di Fermi|Onda gravitazionale|Telescopio spaziale Hubble|Telescopio spaziale James Webb|Stazione spaziale internazionale|Programma Apollo|Costellazione|Eclissi solare',
  Chimica: 'Chimica|Atomo|Molecola|Tavola periodica degli elementi|Legame chimico|Legame covalente|Legame ionico|Reazione chimica|Acido|Base (chimica)|PH|Ossidoriduzione|Mole|Stechiometria|Catalizzatore|Chimica organica|Idrocarburi|Polimero|Acqua|Idrogeno|Carbonio|Ossigeno|Azoto|Ferro|Isotopo|Elettrolisi|Soluzione (chimica)|Gas ideale|Biochimica|Termochimica',
  Matematica: 'Matematica|Algebra|Geometria|Trigonometria|Analisi matematica|Limite (matematica)|Derivata|Integrale|Funzione (matematica)|Equazione di secondo grado|Teorema di Pitagora|Numero primo|Numero complesso|Pi greco|Matrice|Algebra lineare|Vettore (matematica)|Probabilità|Teorema di Bayes|Statistica|Distribuzione normale|Teoria dei giochi|Teoria dei grafi|Logica matematica|Teoremi di incompletezza di Gödel|Topologia|Frattale|Crittografia|Equazione differenziale|Infinito (matematica)',
  'Terra e clima': 'Geologia|Struttura interna della Terra|Tettonica delle placche|Terremoto|Vulcano|Tsunami|Roccia|Minerale|Atmosfera terrestre|Meteorologia|Clima|Effetto serra|Riscaldamento globale|Ciclo dell\'acqua|Oceano|Glaciazione|Fossile|Scala dei tempi geologici|Pangea|Energia rinnovabile',
  Informatica: 'Informatica|Computer|Algoritmo|Struttura dati|Complessità computazionale|Linguaggio di programmazione|Programmazione orientata agli oggetti|Sistema operativo|CPU|Graphics Processing Unit|Internet|World Wide Web|Base di dati|Intelligenza artificiale|Apprendimento automatico|Rete neurale artificiale|Modello linguistico di grandi dimensioni|Sicurezza informatica|Computer quantistico|Alan Turing|Python|JavaScript|Motore grafico|Game design|Roguelike',
  'Storia e filosofia': 'Preistoria|Antico Egitto|Mesopotamia|Antica Grecia|Impero romano|Medioevo|Rinascimento|Rivoluzione francese|Rivoluzione industriale|Risorgimento|Prima guerra mondiale|Seconda guerra mondiale|Fascismo|Olocausto|Guerra fredda|Storia d\'Italia|Unione europea|Costituzione della Repubblica Italiana|Filosofia|Socrate|Platone|Aristotele|Cartesio|Immanuel Kant|Georg Wilhelm Friedrich Hegel|Friedrich Nietzsche|Esistenzialismo|Etica|Metodo scientifico|Psicologia',
};
let sub = '';
export const CORE = coreText.trim().split('\n').flatMap(l => { if (l[0] === '#') { sub = l.slice(1).trim(); return []; } const i = l.indexOf('|'); return [{ id: 'core:' + l.slice(0, i), title: l.slice(0, i), subject: sub, text: l.slice(i + 1) }]; });

const STOP = new Set('solo sola soli soltanto nato nata nati nate falso falsa vero vera detto dice dire scritto scrivere info informazione informazioni memoria memorie file dato dati il lo la i gli le un uno una di a da in con su per tra fra e o ma se che chi cui non come cosa quando dove perche quale quali quanto quanti quanta quante e sono sei siamo era del dello della dei degli delle al allo alla ai agli alle dal dallo dalla dai nel nello nella nei negli nelle sul sullo sulla sui mi ti si ci vi ne me te lui lei noi voi loro mio tuo suo questo questa questi queste quello quella piu meno molto anche solo poi ho hai ha abbiamo hanno fa fai fare puoi puo posso dimmi spiega spiegami spiegare parla parlami funziona funzionano significa vuol dire essere avere the of and is what how fammi scrivi scrivimi crea esempio ciao grazie tutto tutti tutta tutte niente nulla cosi proprio bene male okay buongiorno buonasera notte ecco vorrei voglio qualcosa chiamo'.split(' '));
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const terms = s => (norm(s).match(/[a-z0-9]+/g) || []).filter(w => (w.length > 2 && !/^\d{1,3}$/.test(w)) && !STOP.has(w)).map(w => w.length > 3 ? w.replace(/(h?[aeio]|h?i[aeio])$/, '') : w);

let chunks = [], post = new Map(), avg = 1, sum = 0;
const bare = t => t.split('/').pop().replace(/\.\w{1,5}$/, ''); // nome del file senza cartelle ed estensione
function addDoc(d) {
  if (d.subject === 'Materie' && !d.part) { // i file delle materie contano per capitoli
    for (const p of d.text.split(/^## /m).slice(1)) { const i = p.indexOf('\n'); addDoc({ id: d.id + '#' + p.slice(0, i), title: p.slice(0, i).trim(), subject: 'Materie', part: true, text: p.slice(i + 1) }); } return;
  }
  const T = new Set(terms(bare(d.title))); let buf = '';
  const push = () => { const text = buf.trim(); buf = ''; if (text.length < 40) return; const tf = new Map(); let n = 0;
    for (const t of terms(text)) { tf.set(t, (tf.get(t) || 0) + 1); n++; } for (const t of T) tf.set(t, (tf.get(t) || 0) + 2);
    const i = chunks.push({ d, text, n, T }) - 1; for (const [t, f] of tf) { let p = post.get(t); if (!p) post.set(t, p = []); p.push(i, f); } sum += n; avg = sum / chunks.length; };
  for (const para of d.text.split(/\n+/)) for (const s of para.length > 900 ? para.match(/[^.]+\.?\s*/g) || [] : [para]) { if (buf.length + s.length > 900) push(); buf += (buf && para === s ? '\n' : '') + s; }
  push();
}
const DB = () => new Promise((ok, no) => { const r = indexedDB.open('ottavia-biblioteca', 1); r.onupgradeneeded = () => r.result.createObjectStore('docs', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function tx(mode, f) { const db = await DB(); return new Promise((ok, no) => { const t = db.transaction('docs', mode), r = f(t.objectStore('docs')); t.oncomplete = () => { db.close(); ok(r?.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; }); }
export let docs = [];
export async function rebuild() {
  docs = await tx('readonly', s => s.getAll()).catch(() => []);
  chunks = []; post = new Map(); sum = 0; let k = 0;
  for (const d of [...CORE, ...docs]) { addDoc(d); if (d.url && ++k % 4 === 0) await new Promise(z => setTimeout(z)); }
}
export const putDoc = d => tx('readwrite', s => s.put(d));
export const dropDocs = ids => tx('readwrite', s => { ids.forEach(i => s.delete(i)); });

const score = (qt, ok) => { // BM25 sui soli brani ammessi
  const N = chunks.length, sc = new Map(), hit = new Map(), idf = new Map();
  for (const t of qt) { const p = post.get(t); if (!p) continue; const w = Math.log(1 + (N - p.length / 2 + .5) / (p.length / 2 + .5)); let used = false;
    for (let j = 0; j < p.length; j += 2) { const i = p[j], f = p[j + 1], c = chunks[i]; if (!ok(c)) continue; used = true; sc.set(i, (sc.get(i) || 0) + w * f * 2.2 / (f + 1.2 * (.25 + .75 * c.n / avg)) * (c.T.has(t) ? 1.6 : 1)); if (!hit.has(i)) hit.set(i, []); hit.get(i).push(t); }
    if (used) idf.set(t, w); }
  return { idf, list: [...sc].sort((a, b) => b[1] - a[1]).map(([i, v]) => ({ c: chunks[i], v, hit: hit.get(i) })) };
};
const titled = (c, qt) => Math.max(0, ...(c.d.parts ||= bare(c.d.title).split(/[:(]/).map(x => new Set(terms(x))).filter(x => x.size)).map(p => [...p].filter(t => qt.includes(t)).length / p.size)); // quanta parte del titolo e' nella domanda
export function search(q, maxChars, strict) { // biblioteca: prova il messaggio intero, poi le singole frasi
  const all = find(q, maxChars, strict); if (all.length || strict) return all;
  const out = []; for (const f of q.split(/[.?!;\n]+/).filter(x => x.trim().length > 8).reverse().slice(0, 4)) for (const r of find(f, maxChars)) if (out.length < 4 && !out.some(o => o.text === r.text) && out.reduce((a, o) => a + o.text.length, 0) + r.text.length <= maxChars) out.push(r);
  return out;
}
function find(q, maxChars, strict) { // cita una voce solo se la domanda parla proprio di quella
  const qt = [...new Set(terms(q))].slice(0, 40); if (!qt.length) return []; const N = chunks.length, w = t => { const p = post.get(t); return Math.log(1 + (N - (p ? p.length / 2 : 0) + .5) / ((p ? p.length / 2 : 0) + .5)); }, tot = qt.reduce((a, t) => a + w(t), 0);
  const { list } = score(qt, c => c.d.subject !== 'Memorie'), out = [], per = new Map(); let used = 0, best = 0;
  for (const { c, v, hit } of list.slice(0, 60)) {
    const cov = hit.reduce((a, t) => a + w(t), 0) / tot, tt = titled(c, qt); if (cov < (tt >= .5 ? strict ? .4 : .3 : tt > 0 ? .55 : strict ? 9 : .75)) continue;
    if (!best) best = v; if (v < best * .5 || out.length >= 3) break; if ((per.get(c.d.id) || 0) >= 2 || used + c.text.length > maxChars) continue;
    per.set(c.d.id, (per.get(c.d.id) || 0) + 1); used += c.text.length; out.push({ title: c.d.title, url: c.d.url, text: c.text });
  }
  return out;
}
// Memorie della persona: se la domanda nomina un file, quel file si legge sempre, intero se e' corto.
export function mem(q, maxChars) {
  const qt = [...new Set(terms(q))].slice(0, 60), out = [], names = new Set(); let used = 0; if (!qt.length) return out;
  const mine = docs.filter(d => d.subject === 'Memorie').map(d => ({ d, t: new Set(terms(bare(d.title))) })).map(x => ({ ...x, n: [...x.t].filter(t => qt.includes(t)).length })).filter(x => x.n && x.n / x.t.size >= .4).sort((a, b) => b.n / b.t.size - a.n / a.t.size);
  for (const { d } of mine.slice(0, 3)) { names.add(d.id); if (d.text.length <= Math.min(3500, maxChars * 1.5 - used)) { out.push({ title: d.title, text: d.text, named: true }); used += d.text.length; } }
  const { idf, list } = score(qt, c => c.d.subject === 'Memorie'), sum = [...idf.values()].reduce((a, b) => a + b, 0); let best = 0; const per = new Map();
  for (const { c, v, hit } of list.slice(0, 60)) {
    if (out.some(o => o.title === c.d.title && o.text === c.d.text)) continue; const own = names.has(c.d.id), part = hit.reduce((a, t) => a + idf.get(t), 0); if (!own && (part < 4 || part / sum < .4)) continue;
    if (!best) best = v; if (!own && v < best * .45) continue; if ((per.get(c.d.id) || 0) >= 4 || used + c.text.length > maxChars || out.length >= 6) continue;
    per.set(c.d.id, (per.get(c.d.id) || 0) + 1); used += c.text.length; out.push({ title: c.d.title, text: c.text, named: own });
  }
  for (const { d } of mine.slice(0, 1)) if (!out.some(o => o.title === d.title)) out.push({ title: d.title, text: d.text.slice(0, maxChars), named: true });
  return out;
}

const API = 'https://it.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&action=query';
async function api(q) { for (let n = 0; ; n++) { const r = await fetch(API + q); if (r.ok) return r.json(); if (n > 2 || (r.status !== 429 && r.status < 500)) throw new Error('HTTP ' + r.status); await new Promise(z => setTimeout(z, 2000 * (n + 1))); } }
async function article(title, subject) {
  const j = await api('&prop=extracts|info&inprop=url&explaintext=1&redirects=1&titles=' + encodeURIComponent(title)), p = j.query?.pages?.[0];
  if (!p || p.missing || !p.extract) return false;
  const text = p.extract.split(/\n== (?:Note|Bibliografia|Voci correlate|Altri progetti|Collegamenti esterni) ==/)[0].replace(/\n=+ (.+?) =+/g, '\n$1.').replace(/\{\\displaystyle[^\n]*\}/g, '');
  const d = { id: 'w:' + p.title, title: p.title, subject, url: p.canonicalurl || p.fullurl, text };
  await putDoc(d); if (live && !docs.some(x => x.id === d.id)) { docs.push(d); addDoc(d); } return true;
}
let live = false;
export async function readAll(done, onStep, paused = () => false) {
  live = true; let ok = 0; const all = Object.entries(PACKS).flatMap(([s, v]) => v.split('|').map(t => [s, t])), todo = all.filter(x => !done.includes(x[1]));
  for (const [s, t] of todo) { if (!navigator.onLine) break; try { await article(t, s); done.push(t); ok = 0; } catch { if (++ok > 4) break; } onStep(all.length - todo.length + todo.findIndex(x => x[1] === t) + 1, all.length, t); await new Promise(z => setTimeout(z, 1200)); while (paused()) await new Promise(z => setTimeout(z, 1000)); }
}
export async function add(d) { live = true; await putDoc(d); if (!docs.some(x => x.id === d.id)) { docs.push(d); addDoc(d); } }
export async function wiki(q, lang, n, max = 120000) { // cerca e legge voci
  const base = API.replace('//it.', `//${lang}.`), j = await (await fetch(base + '&generator=search&gsrlimit=' + n + '&gsrsearch=' + encodeURIComponent(q) + '&prop=info&inprop=url')).json(), out = [];
  for (const p of (j.query?.pages || []).sort((a, b) => a.index - b.index)) { const e = await (await fetch(base + '&prop=extracts&explaintext=1&redirects=1&titles=' + encodeURIComponent(p.title))).json(), t = e.query?.pages?.[0]?.extract; if (!t) continue;
    await add({ id: `w${lang === 'it' ? '' : lang}:` + p.title, title: p.title, subject: 'Imparato', url: p.canonicalurl || p.fullurl, text: t.replace(/\{\\displaystyle[^\n]*\}/g, '').slice(0, max) }); out.push(p.title); }
  return out;
}
// Cerca su Wikipedia un argomento preciso e tiene solo le voci che ne parlano davvero.
export async function about(topic, lang, n) {
  const words = norm(topic).match(/[a-z0-9]{3,}/g) || [], base = API.replace('//it.', `//${lang}.`), stem = w => w.length > 4 ? w.slice(0, -1) : w, hit = t => { const x = norm(t); return words.length > 0 && words.every(w => x.includes(stem(w))); };
  const j = await (await fetch(base + '&generator=search&gsrlimit=' + n + '&gsrsearch=' + encodeURIComponent(topic) + '&prop=info|extracts&inprop=url&exintro=1&explaintext=1&exlimit=max')).json(), out = [];
  for (const p of (j.query?.pages || []).sort((a, b) => a.index - b.index)) { if (!hit(p.title + ' ' + (p.extract || '').slice(0, 1200)) || out.length >= 2) continue; const e = await (await fetch(base + '&prop=extracts&explaintext=1&redirects=1&titles=' + encodeURIComponent(p.title))).json(), t = e.query?.pages?.[0]?.extract || p.extract;
    await add({ id: `w${lang === 'it' ? '' : lang}:` + p.title, title: p.title, subject: 'Imparato', url: p.canonicalurl || p.fullurl, text: t.replace(/\{\\displaystyle[^\n]*\}/g, '').slice(0, 40000) }); out.push(p.title); }
  return out;
}
export const knows = topic => { const w = norm(topic).match(/[a-z0-9]{3,}/g) || []; return w.length > 0 && chunks.some(c => { const x = norm(c.d.title + ' ' + c.text); return w.every(k => x.includes(k.length > 4 ? k.slice(0, -1) : k)); }); };
export function random() { const d = docs.filter(x => x.text.length > 400 && x.subject !== 'Memorie'), p = d.length ? d : CORE, x = p[Math.floor(Math.random() * p.length)]; return { title: x.title, text: x.text.slice(0, 900) }; }
