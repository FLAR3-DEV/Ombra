# SOUL Zero

Il cervello fatto da zero: nessun modello di altri. I pesi partono da numeri casuali e imparano solo dai testi di questa cartella.

| File | Cosa fa |
|---|---|
| `dati.py` | scrive i dialoghi con cui impara: qui si aggiungono frasi e risposte |
| `bpe.py` | costruisce il vocabolario, 2.048 pezzi di parola |
| `addestra.py` | la rete (transformer a 4 strati, 1,6 milioni di numeri) e il suo addestramento |
| `esporta.py` | prepara i pesi per SOUL in `app/zero-dati.js` |
| `../app/zero.js` | il motore che la fa girare, senza librerie |

## Riaddestrarla

Serve Python con `pip install jax optax numpy`. Da questa cartella:

```
python dati.py
python bpe.py
python addestra.py 2300
python esporta.py
```

Su due processori ci vogliono circa 26 minuti. L'errore parte da circa 7,7 e scende verso 0,1.

Per insegnarle una risposta nuova aggiungi una riga in `dati.py`:

```python
d("domanda uno|la stessa domanda detta diversamente", "Risposta uno.|Risposta due.")
```

## Limiti

Sa solo cio' che c'e' nei testi. Fuori da li' di solito dice che non lo sa, ma a volte sbaglia. I conti li fa una calcolatrice in `app.js`, perche' da sola li sbagliava quasi tutti.
