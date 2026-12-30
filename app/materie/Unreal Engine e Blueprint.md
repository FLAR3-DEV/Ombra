# Unreal Engine e Blueprint
## Personaggio che si muove in C++
Header: UPROPERTY(EditAnywhere) UInputAction* MoveAction; void Move(const FInputActionValue& Value); In Move: FVector2D A = Value.Get<FVector2D>(); FRotator Yaw(0, GetControlRotation().Yaw, 0); AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::X), A.Y); AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::Y), A.X);
## Movimento in Blueprint
Variabili: IMC_Default, IA_Move (Axis2D). BeginPlay → Get Controller → Cast To PlayerController → Enhanced Input Local Player Subsystem → Add Mapping Context. Evento IA_Move Triggered → Break Vector 2D → Add Movement Input con Get Forward Vector e valore Y → Add Movement Input con Get Right Vector e valore X, usando solo lo Yaw di Get Control Rotation.
## Barra della vita
Widget WBP_HUD con Progress Bar. In BP_Personaggio: Event Dispatcher OnVitaCambiata (Percentuale). Quando subisce danno → Set Vita → Call OnVitaCambiata con Vita / VitaMax. Nel widget: Event Construct → Get Player Character → Cast → Bind Event → Set Percent. Meglio del binding, che si aggiorna a ogni fotogramma.
## Sparo con Line Trace
Get Camera → World Location come Start; End = Start + Forward Vector × 10000 → Line Trace By Channel (Visibility), Actors to Ignore = Self → Branch su Return Value → Break Hit Result → Apply Damage su Hit Actor → Spawn Emitter at Location su Impact Point. In C++: GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params).
## Proiettili
BP_Proiettile con Sphere Collision, mesh e Projectile Movement (Initial Speed e Max Speed uguali, Gravity Scale 0 per tiro dritto). On Component Hit → Apply Damage → Destroy Actor. Impostare Instigator allo spawn e ignorare chi spara. Con centinaia di colpi usare un pool.
## Inventario
Struct S_Oggetto (ID, Nome, Icona, Quantità, MaxPila). BPC_Inventario, Actor Component, con array di S_Oggetto. Funzione Aggiungi: cerca lo stesso ID con spazio nella pila → somma; altrimenti aggiungi se c'è spazio; restituisce booleano. Dati statici in una Data Table o in Data Asset, non duplicati negli oggetti.
## Nemico semplice
BP_Nemico (Character) con AIController. Custom Event Insegui → AI MoveTo (Target Actor = Player Character, Acceptance Radius 120) → On Success → Attacca → Delay → Insegui. Pawn Sensing o AI Perception per far partire l'inseguimento. Serve un Nav Mesh Bounds Volume e Auto Possess AI = Placed in World or Spawned.
## Behavior Tree
Blackboard: BersaglioAttore, UltimaPosizione, StatoAllerta. Radice → Selector. Primo ramo: Sequence con decorator BersaglioAttore Is Set → Move To → Attacca. Secondo: Sequence indagine su UltimaPosizione. Terzo: pattuglia. I decorator con Observer Aborts Both interrompono i rami bassi appena cambia la chiave.
## Interazione con oggetti
Blueprint Interface BPI_Interagibile con funzione Interagisci (Chi). Il giocatore, su IA_Interact, fa un Line Trace o Sphere Trace → Does Implement Interface → Interagisci (Message). Porta, cassa e leva implementano l'interfaccia ciascuna a modo suo, senza Cast.
## Generazione procedurale di stanze
BP_Generatore: array StanzeDisponibili (Class), NumeroStanze, Stream da Seed. Ogni BP_Stanza ha Box di ingombro e Arrow alle uscite. Ciclo: scegli uscita libera → scegli stanza con Random Integer in Range from Stream → Spawn allineata → controlla Box Overlap ignorando la stanza di partenza → se si sovrappone distruggi e riprova al massimo N volte → aggiungi le nuove uscite. Alla fine chiudi le uscite rimaste con muri e verifica che esista la stanza finale.
## Potenziamenti roguelike
Data Asset PDA_Potenziamento: nome, icona, rarità, statistica, operazione (somma o moltiplica), valore, tag incompatibili. A fine stanza estrarre 3 potenziamenti diversi con pesi per rarità. Calcolo consigliato: (Base + somme) × moltiplicatori, ricalcolato da zero a ogni modifica per evitare errori accumulati.
## Accessed None
Significa che si usa un riferimento vuoto. Il log indica Blueprint, funzione e nodo. Cause: variabile mai impostata, Cast fallito, attore distrutto, BeginPlay eseguito prima che l'altro oggetto esista. Rimedi: nodo Is Valid, impostare il riferimento dopo lo spawn, collegare l'uscita Cast Failed a un Print String.
## Errori C++ frequenti in Unreal
Modificati header o costruttori: chiudere l'editor e compilare, Live Coding non basta. "Unresolved external symbol": manca il modulo in Build.cs o la definizione. "Cannot open include file": percorso o modulo. UPROPERTY sparite nei Blueprint: aprire e salvare il Blueprint o ricreare il componente. Non chiamare GetWorld() nel costruttore.
## Materiali e illuminazione
Base Color, Metallic (0 o 1), Roughness, Normal, Emissive. Creare Material Instance per variare parametri senza ricompilare. Lumen dà illuminazione globale dinamica, Nanite gestisce mesh molto dettagliate. Se il gioco è pesante: ridurre ombre dinamiche, translucenza sovrapposta e risoluzione di Lumen.
## Animazioni
Animation Blueprint: Event Graph legge velocità e stato dal personaggio, Anim Graph usa una State Machine (Idle, Corsa, Salto) con Blend Space. Attacchi con Animation Montage e Anim Notify per attivare la collisione dell'arma solo nei fotogrammi giusti. Motion Matching è disponibile nelle versioni recenti.
