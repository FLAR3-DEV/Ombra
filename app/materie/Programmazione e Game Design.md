# Programmazione e Game Design
## Come affrontare un problema di codice
Definire input, output e casi limite. Risolvere a mano un esempio piccolo. Scrivere la versione semplice che funziona, provarla, poi migliorarla. Un errore si isola dimezzando: disattivare metà del codice finché si trova la parte colpevole.
## Principi di buon codice
Nomi che dicono cosa fa. Funzioni brevi con un solo compito. Non ripetere la stessa logica in più punti, ma non astrarre prima di averne bisogno. Preferire composizione all'ereditarietà profonda. Commentare il perché, non il cosa.
## Design pattern nei giochi
Observer: avvisa chi ascolta (Event Dispatcher). State: comportamento diverso per stato. Object Pool: riusa oggetti invece di crearli. Component: capacità componibili. Command: azioni annullabili o rigiocabili. Factory: crea oggetti da dati. Singleton: comodo ma crea dipendenze nascoste.
## Python essenziale
Liste [1, 2], dizionari {'a': 1}, set. Comprensioni: [x*x for x in v if x > 0]. Funzioni con def, file con with open('f.txt', encoding='utf-8') as f. Errori con try/except specifici. Non usare una lista come valore predefinito di un parametro.
## JavaScript essenziale
const e let, mai var. Confronti con ===. map, filter, reduce sugli array. Operazioni asincrone con async/await dentro try/catch. undefined indica valore mai assegnato, null assenza voluta. addEventListener per gli eventi della pagina.
## Git essenziale
commit salva un punto, push lo carica, pull prende le modifiche altrui, branch isola un lavoro. Commit piccoli con messaggi chiari. Con Unreal escludere Binaries, Intermediate, DerivedDataCache e Saved, e usare Git LFS per .uasset e .umap, che non si possono unire: accordarsi su chi modifica cosa.
## Algoritmo A*
Trova il percorso minimo su un grafo. f(n) = g(n) + h(n): costo già fatto più stima fino all'arrivo. Se h non sovrastima mai, il percorso è ottimo. Su griglia senza diagonali h è la distanza Manhattan. Con h = 0 diventa Dijkstra.
## Core loop
Il ciclo di azioni che il giocatore ripete: per esempio esplora, combatti, ottieni ricompensa, potenziati, scegli la prossima stanza. Deve essere soddisfacente anche senza grafica. Provarlo presto con forme semplici (greybox) e osservare persone che giocano senza aiutarle.
## Roguelike e roguelite
Roguelike: morte permanente, livelli procedurali, ogni partita riparte da zero. Roguelite: resta qualche progresso tra le partite. Funzionano se le scelte creano build diverse, la morte sembra giusta e le partite hanno durata adeguata. Evitare potenziamenti sempre migliori degli altri.
## Bilanciamento
Partire dal tempo per eliminare un nemico: vita diviso danno al secondo. Cambiare un valore alla volta e registrare i risultati. Curva di difficoltà a onde, con pause. Una strategia dominante si riduce creando contromisure, non solo abbassando i numeri.
## Documento di game design
Contenuti: idea in una frase, pilastri di design, pubblico, core loop, meccaniche con regole precise, controlli, progressione, livelli, nemici, stile visivo e audio, interfaccia, ambito e tempi. Deve essere aggiornato e utile a chi lavora, non lungo.
## Flow e motivazione del giocatore
Il flow nasce dall'equilibrio tra sfida e abilità, con obiettivi chiari e riscontro immediato. Bartle distingue achiever, explorer, socializer e killer. Insegnare una meccanica in un contesto sicuro, poi metterla alla prova, poi combinarla con altre.
## Impatto dei colpi
Il game feel si costruisce con risposta immediata, breve fermo immagine (hit stop di 50-100 ms), scossa della camera leggera, suono, particelle, reazione del nemico e lampo sul bersaglio. Coyote time e buffer degli input rendono i controlli più tolleranti.
