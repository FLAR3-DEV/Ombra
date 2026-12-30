# Soul

Prima si chiamava Ombra: cartelle e programma tengono il vecchio nome per non perdere ricordi e modello.

Una IA locale con l'aspetto di una creatura d'ombra. Gira sulla scheda grafica del PC.

La cartella `app` contiene tutto il codice modificabile; sul PC sta in `Ombra\resources\app`. Non serve compilare.

## Avvio

Doppio clic su `AVVIA OMBRA.bat`. La prima volta mette il programma nella cartella `programma`, che non va su GitHub. Usa direttamente i file di `app`: modifichi, riavvii e vedi il risultato.

## Memorie

I file messi nella cartella `memorie` (testo, PDF, Word, PowerPoint, codice) vengono letti e usati per rispondere. La cartella resta sul PC: è esclusa da GitHub.

- `lungo termine`: i file della persona. La sottocartella `materie` viene riempita dal programma con i file di `app/materie`: se li modifichi o li cancelli, resta come vuoi tu.
- `temporanee`: ci scrive anche SOUL, un file `.txt` per argomento. I suoi appunti non toccati da 30 giorni vanno nel Cestino.

## Aggiornamenti

Avviata da qui, Ombra si aggiorna con git prima di aprirsi. Se invece è installata altrove:

Quando si apre, Ombra confronta i suoi file con quelli di questo progetto e scarica solo quelli cambiati. Se la versione nuova non parte, rimette quella di prima. `boot.js` e `package.json` non si aggiornano da soli.

Chi può scrivere in questo progetto può cambiare il programma sul PC: proteggi l'account GitHub con la verifica in due passaggi.

## Dove si cambia cosa

| Vuoi cambiare | File | Cerca |
|---|---|---|
| Grafica, colori, scritte, impostazioni | `index.html` | `<style>` |
| Aspetto della creatura | `creature.js` | `body` (sagoma), `// occhi` |
| Guardaroba: voci e valori | `creature.js` | `WARDROBE` |
| Colori | `creature.js` | `COLORS` |
| Personalità e regole | `app.js` | `function who()` |
| Istruzioni per il codice | `app.js` | `CODEGUIDE` |
| Quanto ragiona prima di rispondere | `app.js` | `level` |
| Fasi della crescita | `app.js` | `STAGES` |
| Umori | `app.js` | `MOODS` |
| Quanto spesso scrive da sola | `app.js` | `function arm()` |
| Cosa dice da sola | `app.js` | `function musing` |
| Modelli usati | `app.js` | `MIND`, `ORDER` e `const id` |
| Memoria della conversazione | `app.js` | `CTX` |
| Conoscenze di base | `core.js` | una riga per scheda: `Titolo\|Testo` |
| Voci di Wikipedia da leggere | `library.js` | `PACKS` |
| Finestra, file, accesso a Internet | `main.js`, `preload.js` | |
| Stato di Discord | `discord.js` (icona: `icona.png`) | `presence()` in `app.js` |
| Lettura dei file di `memorie` | `lettore.js` (compilato), `archivio.js` | `memories()` in `app.js` |
| Avvio e aggiornamenti | `boot.js` | |
| Conti esatti, ricerca automatica, controllo del codice | `app.js` | `calc`, `prepare`, `check` |
| Processi separati per modello e biblioteca | `mente.js`, `archivio.js`, `lib.js` | |

Da non toccare: `vendor.js` (motore IA già compilato), `p4.woff2`, `p6.woff2` (caratteri).

In `core.js` non usare il carattere accento grave, la barra rovesciata o il simbolo del dollaro seguito da una graffa: romperebbero il file.

## SOUL Zero

Una mente piccola fatta interamente da zero, senza modelli di altri. Vedi `zero/LEGGIMI.md`. Si sceglie in Impostazioni, Mente.

## Il modello

Usa Qwen3.5 in formato MLC, tramite WebLLM. I pesi non sono qui: Ombra li scarica al primo avvio da Hugging Face e li conserva in `%APPDATA%\Ombra`.

Per usare un modello proprio, convertito in MLC e caricato su Hugging Face, va aggiunto alla `model_list` nella funzione `cfg()` di `app.js` con `model`, `model_id` e `model_lib`, e poi restituito da `id()`.

## Cosa non caricare su GitHub

- `Ombra.exe` e gli altri file del programma
- `%APPDATA%\Ombra`, che contiene chat, ricordi e modello
