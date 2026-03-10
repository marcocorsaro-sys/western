import type { Discipline } from '../types';

export const disciplines: Discipline[] = [
  {
    slug: 'ranch-sorting',
    name: 'Ranch Sorting',
    description:
      'Il Ranch Sorting e una disciplina di lavoro in coppia dove due cavalieri devono separare i bovini numerati da un recinto all\'altro nell\'ordine corretto entro un tempo limite. Nata nei ranch americani come attivita quotidiana, e diventata una competizione che premia la comunicazione tra cavalieri e la capacita di leggere il bestiame. In Italia sta crescendo rapidamente grazie alla sua accessibilita: non serve un cavallo super addestrato, basta un buon binomio con spirito di squadra. Le gare si svolgono in un\'arena divisa in due penning con un\'apertura centrale controllata dai cavalieri.',
    rules: 'Due cavalieri devono spostare 10 bovini numerati (0-9) dal pen di partenza a quello di arrivo nell\'ordine sequenziale corretto. Tempo limite di 60 secondi. Se un bovino passa fuori ordine, il tentativo termina.',
    glossary: [
      { term: 'Pen', definition: 'Recinto circolare o ovale diviso a meta dove si svolge la gara.' },
      { term: 'Gate', definition: 'Apertura tra i due pen attraverso cui passano i bovini.' },
      { term: 'Settler', definition: 'Il cavaliere che gestisce la mandria nel pen di partenza, tenendola calma.' },
      { term: 'Trash', definition: 'I bovini che non devono passare e che vanno tenuti indietro.' },
      { term: 'No time', definition: 'Quando la coppia non riesce a completare la sequenza nel tempo limite.' },
    ],
  },
  {
    slug: 'team-penning',
    name: 'Team Penning',
    description:
      'Il Team Penning e una disciplina di squadra in cui tre cavalieri collaborano per separare tre bovini specifici da una mandria di trenta e condurli in un piccolo recinto entro il tempo limite. Richiede strategia, coordinazione e ottima lettura del bestiame. E una delle discipline western piu spettacolari e adrenaliniche, molto amata dal pubblico italiano. Il successo dipende dalla capacita della squadra di lavorare in sincronia, con ruoli ben definiti tra chi separa, chi guida e chi controlla il pen.',
    rules: 'Tre cavalieri hanno 60-75 secondi per separare 3 bovini con lo stesso numero dalla mandria e condurli nel pen. Se piu di 4 bovini attraversano la linea di fondo, il tentativo e nullo.',
    glossary: [
      { term: 'Herd holder', definition: 'Il cavaliere che tiene ferma la mandria impedendo ai bovini sbagliati di scappare.' },
      { term: 'Turn back', definition: 'Manovra per reindirizzare un bovino che tenta di tornare alla mandria.' },
      { term: 'Pen', definition: 'Piccolo recinto in fondo all\'arena dove vanno condotti i bovini selezionati.' },
      { term: 'Settle the herd', definition: 'Calmare la mandria prima di iniziare la separazione dei bovini.' },
      { term: 'Line call', definition: 'Momento in cui i cavalieri attraversano la linea che segna l\'inizio del tentativo.' },
    ],
  },
  {
    slug: 'reining',
    name: 'Reining',
    description:
      'Il Reining e considerato il dressage del western: il cavaliere guida il cavallo attraverso un pattern predefinito che include spin veloci, sliding stop spettacolari, cambi di galoppo e cerchi a diverse velocita. Ogni manovra viene valutata dai giudici con un sistema a penalita e bonus. E la disciplina western piu diffusa in Italia e nel mondo, riconosciuta dalla FEI dal 2002. I cavalli da reining, quasi esclusivamente Quarter Horse, sono selezionati per la loro atleticita, reattivita e volonta di collaborare con il cavaliere.',
    rules: 'Il cavaliere esegue un pattern ufficiale composto da cerchi, spin, rollback, sliding stop e lead change. Punteggio base 70, con bonus (da +0.5 a +1.5) o penalita (da -0.5 a -5) per ogni manovra.',
    glossary: [
      { term: 'Sliding stop', definition: 'Fermata spettacolare in cui il cavallo scivola sugli zoccoli posteriori mentre i piedi anteriori continuano a camminare.' },
      { term: 'Spin', definition: 'Rotazione rapida a 360 gradi sul posteriore interno, eseguita in serie.' },
      { term: 'Rollback', definition: 'Inversione di marcia a 180 gradi eseguita dopo uno sliding stop, ripartendo immediatamente al galoppo.' },
      { term: 'Lead change', definition: 'Cambio di piede al galoppo eseguito in modo fluido e senza rallentare.' },
      { term: 'Pattern', definition: 'Sequenza predefinita di manovre che il binomio deve eseguire durante la prova.' },
    ],
  },
  {
    slug: 'barrel-racing',
    name: 'Barrel Racing',
    description:
      'Il Barrel Racing e la disciplina speed per eccellenza: cavallo e cavaliere devono completare un percorso a trifoglio attorno a tre barili nel minor tempo possibile. E una gara di velocita pura che richiede un cavallo esplosivo e un cavaliere capace di bilanciare velocita e precisione nelle curve. Molto popolare negli Stati Uniti, sta guadagnando terreno anche in Italia, soprattutto tra le amazzoni. I centesimi di secondo fanno la differenza e toccare un barile comporta una penalita di cinque secondi.',
    rules: 'Il binomio deve completare un percorso a trifoglio attorno a tre barili disposti a triangolo. Penalita di 5 secondi per ogni barile abbattuto. Vince il tempo piu basso.',
    glossary: [
      { term: 'Pocket', definition: 'Lo spazio ideale tra il cavallo e il barile durante la curva.' },
      { term: 'Rate', definition: 'La capacita del cavallo di decelerare prima della curva per poi riaccelerare in uscita.' },
      { term: 'Alley', definition: 'Il corridoio di ingresso nell\'arena da cui parte il binomio a tutta velocita.' },
      { term: 'First barrel', definition: 'Il primo barile che il binomio affronta, solitamente a destra o a sinistra a seconda della preferenza.' },
      { term: 'Scoreline', definition: 'Linea di cronometraggio automatico posta all\'ingresso dell\'arena.' },
    ],
  },
  {
    slug: 'pole-bending',
    name: 'Pole Bending',
    description:
      'Il Pole Bending e una gara di velocita e agilita in cui il binomio serpeggia tra sei pali disposti in linea retta a distanza regolare. La prova richiede cambi di direzione rapidissimi a piena velocita e un cavallo estremamente agile e reattivo. Come il Barrel Racing, e una disciplina cronometrata dove ogni centesimo conta. In Italia si pratica spesso in abbinamento al Barrel Racing negli speed event, ed e particolarmente adatta ai giovani cavalieri che vogliono sviluppare equilibrio e tempismo.',
    rules: 'Sei pali sono disposti in linea retta a 6,4 metri l\'uno dall\'altro. Il binomio corre fino all\'ultimo palo, serpeggia tra i pali all\'andata e al ritorno, e sprinta verso il traguardo. Penalita di 5 secondi per palo abbattuto.',
    glossary: [
      { term: 'Weave', definition: 'Il movimento a serpentina tra i pali, il cuore della disciplina.' },
      { term: 'Rate', definition: 'Decelerazione controllata del cavallo prima di iniziare il weave.' },
      { term: 'Rollback turn', definition: 'Virata stretta attorno all\'ultimo palo prima di iniziare la serpentina.' },
      { term: 'Straight run', definition: 'La corsa rettilinea iniziale e finale verso e dalla linea dei pali.' },
    ],
  },
  {
    slug: 'trail',
    name: 'Trail',
    description:
      'La prova di Trail simula gli ostacoli naturali che un cavallo e il suo cavaliere potrebbero incontrare in un sentiero: cancelli da aprire e chiudere, tronchi da scavalcare, ponticelli da attraversare, curve strette tra paletti e sacchi da trasportare. Il giudice valuta la volonta del cavallo di affrontare gli ostacoli, la fluidita dei movimenti e la discrezione degli aiuti del cavaliere. E una disciplina che premia la fiducia nel binomio e la versatilita del cavallo. Molto apprezzata in Italia per il suo aspetto pratico e la sua eleganza.',
    rules: 'Il binomio affronta un percorso di 6-10 ostacoli. Ogni ostacolo riceve un punteggio da -1.5 a +1.5 in base alla qualita dell\'esecuzione, con un base di 70 punti.',
    glossary: [
      { term: 'Gate', definition: 'Cancello che il cavaliere deve aprire, attraversare e chiudere senza smontare.' },
      { term: 'Back through', definition: 'Manovra in cui il cavallo deve indietreggiare attraverso un percorso a L o a U.' },
      { term: 'Side pass', definition: 'Spostamento laterale del cavallo sopra un tronco o lungo un ostacolo.' },
      { term: 'Bridge', definition: 'Ponte in legno che il cavallo deve attraversare con calma e sicurezza.' },
      { term: 'Jog over', definition: 'Trottare sopra una serie di tronchi o barre a terra mantenendo cadenza regolare.' },
    ],
  },
  {
    slug: 'western-pleasure',
    name: 'Western Pleasure',
    description:
      'Il Western Pleasure e una disciplina di andatura in cui il cavallo deve dimostrare di essere un piacere da montare: movimenti fluidi, ritmo costante e un\'attitudine rilassata e naturale. I cavalli vengono giudicati tutti insieme nell\'arena mentre eseguono le tre andature (passo, trotto lento e galoppo) in entrambe le direzioni. Il cavaliere deve apparire a suo agio con aiuti quasi invisibili. In Italia e una disciplina molto seguita che premia l\'allevamento di cavalli con movimento naturalmente basso e cadenzato.',
    rules: 'I concorrenti eseguono passo, jog e lope in entrambe le direzioni dell\'arena. Il giudice valuta la qualita delle andature, l\'attitudine del cavallo e la discrezione degli aiuti.',
    glossary: [
      { term: 'Jog', definition: 'Trotto lento e cadenzato tipico del western, piu raccolto rispetto al trotto inglese.' },
      { term: 'Lope', definition: 'Galoppo lento e controllato, fluido e confortevole per il cavaliere.' },
      { term: 'Headset', definition: 'Posizione della testa del cavallo, idealmente bassa e rilassata con il muso leggermente davanti alla verticale.' },
      { term: 'Flat walk', definition: 'Passo lungo e disteso che copre terreno mantenendo un ritmo a quattro tempi regolare.' },
    ],
  },
  {
    slug: 'cutting',
    name: 'Cutting',
    description:
      'Il Cutting e l\'arte di separare un singolo bovino dalla mandria e impedirgli di tornare indietro. Una volta che il cavaliere ha selezionato il bovino e lasciato le redini, il cavallo lavora in autonomia, leggendo ogni movimento dell\'animale e reagendo con scatti laterali fulminei. E forse la disciplina che meglio esalta l\'istinto naturale del cavallo da ranch. In Italia le gare di Cutting attraggono appassionati per la spettacolarita e l\'imprevedibilita di ogni prova, dove il bovino puo cambiare direzione in qualsiasi momento.',
    rules: 'Il cavaliere ha 2 minuti e 30 secondi per lavorare almeno due bovini. Quattro aiutanti (turn-back men e herd holders) assistono. Punteggio da 60 a 80, basato su difficolta e merito.',
    glossary: [
      { term: 'Herd work', definition: 'La fase in cui il cavaliere entra nella mandria e seleziona il bovino da tagliare.' },
      { term: 'Deep cut', definition: 'Separazione di un bovino dal centro o dal fondo della mandria, considerata piu difficile.' },
      { term: 'Cow sense', definition: 'L\'istinto naturale del cavallo di leggere e anticipare i movimenti del bovino.' },
      { term: 'Hot quit', definition: 'Penalita per aver abbandonato un bovino ancora in movimento e non controllato.' },
      { term: 'Turn-back man', definition: 'Cavaliere di supporto che respinge il bovino verso il centro per dare piu lavoro al concorrente.' },
    ],
  },
  {
    slug: 'working-cow-horse',
    name: 'Working Cow Horse',
    description:
      'Il Working Cow Horse combina la precisione del reining con il lavoro sul bovino, rendendola una delle discipline western piu complete e impegnative. La prova si divide in due fasi: la "dry work" (un pattern di reining) e la "fence work" (lavoro al muro con un singolo bovino). Nella fence work il cavaliere deve controllare il bovino lungo la staccionata, farlo girare e poi guidarlo in cerchi al centro dell\'arena. In Italia questa disciplina sta crescendo grazie ad allevatori che producono cavalli con la doppia attitudine: atleticita da reining e istinto bovino.',
    rules: 'Due fasi: dry work (pattern di reining, punteggio 60-80) e fence work (lavoro sul bovino lungo il muro e cerchi, punteggio 60-80). Il punteggio finale e la somma delle due prove.',
    glossary: [
      { term: 'Fence work', definition: 'Lavoro lungo la staccionata in cui il cavaliere guida il bovino avanti e indietro, facendolo girare ai muri.' },
      { term: 'Boxing', definition: 'Fase iniziale della fence work in cui il cavaliere controlla il bovino in fondo all\'arena.' },
      { term: 'Dry work', definition: 'La prima parte della prova, equivalente a un pattern di reining senza bovino.' },
      { term: 'Turn on the fence', definition: 'Manovra in cui il cavallo blocca il bovino al muro e lo fa invertire la direzione.' },
      { term: 'Circling', definition: 'Fase finale in cui il cavaliere guida il bovino in cerchi al centro dell\'arena.' },
    ],
  },
  {
    slug: 'ranch-riding',
    name: 'Ranch Riding',
    description:
      'Il Ranch Riding valuta il cavallo come compagno ideale per una giornata di lavoro al ranch. Il binomio esegue un pattern che include tutte le andature con transizioni fluide, arresti, indietreggiamenti e cambi di galoppo. A differenza del Western Pleasure, qui si cerca un movimento piu naturale e funzionale: il cavallo deve coprire terreno con andature produttive, non artificialmente lente. E una disciplina in forte crescita in Italia perche valorizza il cavallo pratico e versatile, adatto sia alla competizione che all\'uso quotidiano.',
    rules: 'Il binomio esegue un pattern individuale con passo, trotto esteso, galoppo, sliding stop, indietreggiamento e cambi di galoppo. Ogni manovra e valutata da -1.5 a +1.5 con base 70.',
    glossary: [
      { term: 'Ground-covering walk', definition: 'Passo lungo e produttivo che dimostra la volonta del cavallo di avanzare con energia.' },
      { term: 'Extended trot', definition: 'Trotto allungato che copre terreno, diverso dal jog raccolto del Western Pleasure.' },
      { term: 'Hand gallop', definition: 'Galoppo esteso e veloce richiesto in alcune prove per mostrare la gamma di velocita.' },
      { term: 'Soft feel', definition: 'La leggerezza con cui il cavallo risponde alla mano del cavaliere sulle redini.' },
    ],
  },
  {
    slug: 'versatility-ranch-horse',
    name: 'Versatility Ranch Horse',
    description:
      'Il Versatility Ranch Horse e la disciplina definitiva per il cavallo da ranch completo. Comprende cinque prove diverse in un unico evento: ranch riding, ranch trail, ranch cutting, ranch cow work e ranch conformation. L\'obiettivo e dimostrare che un singolo cavallo puo gestire tutte le situazioni che si presentano nella vita reale di un ranch. In Italia questa disciplina rappresenta il ritorno alle origini dell\'equitazione western e attira cavalieri che cercano un\'esperienza autentica e completa.',
    rules: 'Cinque prove: Ranch Riding, Ranch Trail, Ranch Cutting, Ranch Cow Work e Ranch Conformation. Ogni prova e valutata separatamente e il punteggio totale determina il vincitore.',
    glossary: [
      { term: 'Ranch conformation', definition: 'Valutazione della conformazione fisica del cavallo in relazione alla sua funzionalita lavorativa.' },
      { term: 'Ranch cutting', definition: 'Versione da ranch del cutting, con regole meno formali e un approccio piu pratico.' },
      { term: 'Ranch cow work', definition: 'Lavoro sul bovino in stile ranch, che include boxing, fence work e roping.' },
      { term: 'All-around horse', definition: 'Un cavallo capace di eccellere in tutte e cinque le prove della competizione.' },
      { term: 'Stockmanship', definition: 'L\'abilita complessiva del cavaliere nella gestione del bestiame.' },
    ],
  },
  {
    slug: 'horsemanship',
    name: 'Horsemanship',
    description:
      'L\'Horsemanship e una disciplina che valuta la capacita del cavaliere di guidare il cavallo con precisione, equilibrio e aiuti corretti attraverso un pattern individuale. A differenza del Western Pleasure, che giudica il cavallo, qui il focus e sul cavaliere: posizione in sella, uso delle gambe, delle mani e del peso corporeo. Comprende manovre come cerchi, cambi di galoppo, arresti e indietreggiamenti. E la disciplina formativa per eccellenza in Italia, raccomandata a tutti i cavalieri western come base per qualsiasi altra specializzazione.',
    rules: 'Il cavaliere esegue un pattern individuale con manovre obbligatorie. Il giudice valuta la posizione del cavaliere, la correttezza degli aiuti e la precisione del percorso. Punteggio base 70.',
    glossary: [
      { term: 'Cue', definition: 'Segnale o aiuto che il cavaliere da al cavallo con gambe, mani o peso corporeo.' },
      { term: 'Seat', definition: 'La posizione del cavaliere in sella, fondamentale per una monta corretta.' },
      { term: 'Two-tracking', definition: 'Movimento laterale in cui il cavallo avanza e si sposta di lato contemporaneamente.' },
      { term: 'Counter-canter', definition: 'Galoppo sulla mano esterna, usato per dimostrare il controllo del cavaliere sui piedi del cavallo.' },
      { term: 'Leg yield', definition: 'Cessione alla gamba: il cavallo si sposta lateralmente in risposta alla pressione della gamba del cavaliere.' },
    ],
  },
];
