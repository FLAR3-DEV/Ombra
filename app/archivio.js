// La biblioteca gira qui: indicizzare centinaia di voci non rallenta l'interfaccia.
import * as lib from './library.js';
let pause = false;
const info = () => ({ core: lib.CORE.length, docs: lib.docs.map(d => ({ id: d.id, title: d.title, subject: d.subject, sig: d.sig, small: d.subject === 'Memorie' && d.text.length <= 900 ? d.text : undefined })) });
self.onmessage = async ({ data: { n, f, a } }) => {
  if (f === 'pause') { pause = a[0]; return; }
  try {
    let r; if (f === 'learnFile') { const { extract } = await import('./lettore.js'); await lib.add({ id: a[0].id, title: a[0].title, subject: a[0].subject || 'Memorie', sig: a[0].sig, text: await extract(a[0].title, a[1]) }); } else if (f === 'readAll') await lib.readAll(a[0], (i, t, x) => self.postMessage({ step: [i, t, x, a[0].at(-1)] }), () => pause); else r = await lib[f](...a);
    self.postMessage({ n, r, info: ['rebuild', 'add', 'wiki', 'about', 'dropDocs', 'readAll', 'learnFile'].includes(f) ? info() : undefined });
  } catch (e) { self.postMessage({ n, e: String(e?.message || e) }); }
};
