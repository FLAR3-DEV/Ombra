# C++
## const e passaggio dei parametri
Tipi piccoli per valore. Oggetti grandi da leggere: const T&. Da modificare: T&. Se può mancare: T* e controllo nullptr. Un metodo che non cambia l'oggetto si dichiara const dopo le parentesi.
## Smart pointer
auto p = std::make_unique<Nemico>(); proprietà unica, si trasferisce con std::move(p). std::make_shared per proprietà condivisa, con costo del contatore. std::weak_ptr osserva senza tenere in vita: usare lock(). Nelle classi UObject di Unreal non si usano: si usa UPROPERTY con TObjectPtr.
## Regola dei zero, tre e cinque
Se i membri gestiscono da soli le risorse, non scrivere distruttore né copie (regola dello zero). Se serve un distruttore, quasi sempre servono anche copia e assegnazione (tre) e, dal C++11, spostamento (cinque). Per vietare la copia: = delete.
## Move semantics
std::move non sposta: converte in rvalue, così si può usare il costruttore di spostamento, che ruba le risorse invece di copiarle. Dopo lo spostamento l'oggetto resta valido ma con contenuto non specificato. Marcare noexcept gli spostamenti aiuta std::vector.
## Lambda
[cattura](parametri) { corpo }. [=] cattura per copia, [&] per riferimento, [this] il puntatore all'oggetto. Attenzione: una lambda che cattura per riferimento e viene eseguita dopo la fine della funzione accede a memoria non valida.
## Template
Codice generico risolto in compilazione: template<typename T> T Massimo(T a, T b) { return a > b ? a : b; }. Le definizioni stanno di norma nell'header, altrimenti si ottiene un errore di link. Dal C++20 i concept rendono i vincoli espliciti.
## Header e compilazione
#pragma once evita inclusioni doppie. Nell'header usare forward declaration (class AArma;) quando basta un puntatore, e includere nel .cpp: compila più in fretta ed evita dipendenze circolari. Definire una funzione non inline in un header incluso più volte dà simboli duplicati (LNK2005).
## Debug di un crash
Leggere lo stack dal basso verso l'alto fino alla prima riga del proprio codice. Violazione di accesso vicino a 0x0: puntatore nullo. Indirizzo strano: oggetto già distrutto o fuori limiti. Usare breakpoint, finestra Watch, build Debug e, fuori da Unreal, AddressSanitizer.
## Classi e inizializzazione
Inizializzare i membri nella dichiarazione (float Vita = 100.f;) o nella lista del costruttore, che segue l'ordine di dichiarazione. explicit evita conversioni implicite nei costruttori a un parametro. struct ha membri pubblici per default, class privati.
## Algoritmi della libreria standard
std::sort(v.begin(), v.end(), [](const auto& a, const auto& b){ return a.punti > b.punti; }). std::find_if, std::any_of, std::accumulate. Per togliere elementi: std::erase_if(v, condizione) dal C++20, prima erase con remove_if. Il comparatore non deve usare >=.
## Prestazioni
Misurare prima di ottimizzare. Contano memoria contigua (vector), poche allocazioni, reserve() quando si conosce la dimensione, evitare copie. Una struttura di array usa meglio la cache di un array di strutture quando si legge un solo campo.
## Multithreading
std::thread, std::async, std::mutex con std::scoped_lock. Due thread che accedono allo stesso dato, di cui uno scrive, senza sincronizzazione causano una data race, cioè comportamento indefinito. std::atomic per contatori semplici. In Unreal: AsyncTask, FRunnable, UE::Tasks; gli UObject si toccano sul game thread.
