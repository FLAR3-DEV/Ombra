// La biblioteca gira qui: indicizzare centinaia di voci non rallenta l'interfaccia.
import * as lib from './library.js';
let pause = false;
const info = () => ({ core: lib.CORE.length, docs: lib.docs.map(d => ({ id: d.id, title: d.title, subject: d.subject })) });
self.onmessage = async ({ data: { n, f, a } }) => {
  if (f === 'pause') { pause = a[0]; return; }
  try {
    let r; if (f === 'readAll') await lib.readAll(a[0], (i, t, x) => self.postMessage({ step: [i, t, x, a[0].at(-1)] }), () => pause); else r = await lib[f](...a);
    self.postMessage({ n, r, info: ['rebuild', 'add', 'wiki', 'dropDocs', 'readAll'].includes(f) ? info() : undefined });
  } catch (e) { self.postMessage({ n, e: String(e?.message || e) }); }
};
