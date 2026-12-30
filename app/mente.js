// Il modello gira qui, separato dall'interfaccia: mentre pensa, la finestra resta fluida.
import { WebWorkerMLCEngineHandler } from './vendor.js';
const h = new WebWorkerMLCEngineHandler();
self.onmessage = m => h.onmessage(m);
