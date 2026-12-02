export type BlockId =
  | 'partners'
  | 'activities'
  | 'resources'
  | 'value'
  | 'relationships'
  | 'channels'
  | 'customers'
  | 'costs'
  | 'revenue'

export interface HintGroup {
  label?: string
  items: string[]
}

export interface BlockDef {
  id: BlockId
  title: string
  subtitle: string
  original: string
  guide: string[]
  hints?: { title: string; groups: HintGroup[] }
}

// Testi: adattamento italiano ufficiale (Luigi Centenaro e Beople, PersonalBizCanvas.it),
// da `_refs/Personal Business Model Canvas.dotx`. Ordine di compilazione = ordine di lettura del canvas.
export const BLOCKS: BlockDef[] = [
  {
    id: 'partners',
    title: 'Chi ti aiuta',
    subtitle: 'Partner Chiave',
    original: 'Who Helps You (Key Partners)',
    guide: [
      'Chi ti aiuta a fornire valore per gli altri?',
      'Chi ti supporta in altri modi e come?',
      'Hai Partner che forniscono Risorse Chiave e svolgono Attività Chiave al tuo posto?',
      'Potrebbero farlo?',
    ],
    hints: {
      title: 'I Partner Chiave potrebbero includere:',
      groups: [{ items: ['Amici', 'Membri della famiglia', 'Supervisori', 'Personale delle risorse umane', 'Colleghi e collaboratori', 'Fornitori', 'Soci delle associazioni professionali', 'Mentori o consulenti, ecc.'] }],
    },
  },
  {
    id: 'activities',
    title: 'Cosa fai',
    subtitle: 'Attività Chiave',
    original: 'What You Do (Key Activities)',
    guide: [
      'Elenca diverse attività critiche che esegui al lavoro ogni giorno e che distinguono la tua professione dalle altre.',
      'Quale di queste Attività Chiave richiede il tuo Valore Offerto?',
      'Quali attività richiedono i tuoi Canali e le Relazioni con i Clienti?',
    ],
    hints: {
      title: 'Considera come le tue attività possono essere raggruppate nelle seguenti aree:',
      groups: [{ items: ['Fare (costruire, creare, risolvere, offrire, ecc.)', 'Vendere (informare, persuadere, insegnare, ecc.)', 'Supportare (amministrare, calcolare, organizzare, ecc.)'] }],
    },
  },
  {
    id: 'resources',
    title: 'Chi sei e cosa hai',
    subtitle: 'Risorse Chiave',
    original: 'Who You Are / What You Have (Key Resources)',
    guide: [
      'Cosa ti entusiasma di più nel tuo lavoro?',
      'Classifica le tue preferenze: ti piace avere a che fare principalmente con: 1) Persone 2) Informazioni / idee, o 3) cose ed oggetti / lavoro all’aperto?',
      'Descrivi un paio di tuoi talenti (cose che fai naturalmente senza sforzo) e alcune tue capacità (cose che hai imparato a fare).',
      'Elenca alcune delle tue altre risorse: rete personale, reputazione, esperienza, abilità manuali, ecc.',
    ],
  },
  {
    id: 'value',
    title: 'Come ti rendi utile',
    subtitle: 'Valore Offerto',
    original: 'How You Help (Value Provided)',
    guide: [
      'Che valore porti ai Clienti?',
      'Quale problema risolvi o bisogno soddisfi?',
      'Descrivi i benefici specifici che i Clienti ottengono come risultato del tuo lavoro.',
    ],
    hints: {
      title: 'Considera se il tuo Valore Offerto:',
      groups: [{ items: ['Riduce il rischio', 'Diminuisce i costi', 'Aumenta la convenienza o l’usabilità', 'Migliora le prestazioni', 'Aumenta il piacere o soddisfa i bisogni basilari', 'Soddisfa un bisogno sociale (marca, status, riconoscimento, ecc.)', 'Soddisfa un bisogno emotivo', 'Ecc.'] }],
    },
  },
  {
    id: 'relationships',
    title: 'Come interagisci',
    subtitle: 'Relazione con i Clienti',
    original: 'How You Interact (Customer Relationships)',
    guide: [
      'Che tipo di rapporto i tuoi clienti si aspettano tu stabilisca e mantenga con loro?',
      'Descrivi il tipo di relazione che hai ora.',
    ],
    hints: {
      title: 'Alcuni esempi potrebbero includere:',
      groups: [{ items: ['Assistenza personale', 'Assistenza personale dedicata', 'Assistenza remota via e-mail, Skype, ecc.', 'Collega o comunità di utenti', 'Co-creazione', 'Self-service o servizi automatizzati', 'Ecc.'] }],
    },
  },
  {
    id: 'channels',
    title: 'Come ti fai conoscere e come porti valore',
    subtitle: 'Canali',
    original: 'How They Know You / How You Deliver (Channels)',
    guide: [
      'Attraverso quali Canali i tuoi Clienti preferiscono essere raggiunti?',
      'Come li stai raggiungendo adesso?',
      'Quali Canali funzionano meglio?',
    ],
    hints: {
      title: 'Fasi dei Canali:',
      groups: [{ items: [
        'Consapevolezza: Come ti trovano i potenziali Clienti?',
        'Valutazione: Come aiuti i potenziali Clienti a valutare i tuoi servizi?',
        'Acquisto: Come i nuovi Clienti ti assumono o acquistano i tuoi servizi?',
        'Consegna: Come porti il Valore ai Clienti?',
        'Post-vendita: Come continui a supportare i clienti e ad assicurarti che siano soddisfatti?',
      ] }],
    },
  },
  {
    id: 'customers',
    title: 'A chi sei utile',
    subtitle: 'Clienti',
    original: 'Who You Help (Customers)',
    guide: [
      'Per chi crei valore?',
      'Chi è il tuo Cliente più importante?',
      'Chi dipende da te per poter fare il suo lavoro?',
      'Chi sono i Clienti dei tuoi Clienti?',
    ],
  },
  {
    id: 'costs',
    title: 'Cosa dai',
    subtitle: 'Costi',
    original: 'What You Give (Costs)',
    guide: [
      'Che cosa dai al tuo lavoro (tempo, energia, ecc.)?',
      'A cosa rinunci per il lavoro (tempo familiare o personale, ecc.)?',
      'Quali Attività chiave sono più “costose” (prosciuganti, stressanti, ecc.)?',
    ],
    hints: {
      title: 'Elenca i costi diretti e indiretti associati al tuo lavoro:',
      groups: [
        { label: 'Costi immateriali', items: ['Stress o insoddisfazione', 'Mancanza di opportunità di crescita personale o professionale', 'Basso riconoscimento, contributi sociali', 'Ecc.'] },
        { label: 'Costi materiali', items: ['Tempo o impegni di viaggio eccessivi', 'Pendolarismo o spese di viaggio non rimborsate', 'Formazione auto-finanziata, istruzione, attrezzature, materiali, o altri costi', 'Ecc.'] },
      ],
    },
  },
  {
    id: 'revenue',
    title: 'Cosa ottieni',
    subtitle: 'Ricavi e benefici',
    original: 'What You Get (Revenue and Benefits)',
    guide: [
      'Per quale Valore i tuoi Clienti sono veramente disposti a pagare?',
      'Per che cosa pagano adesso?',
      'Come pagano adesso?',
      'Come potrebbero preferire pagare?',
    ],
    hints: {
      title: 'Descrivi ricavi e benefici:',
      groups: [
        { label: 'Quelli materiali potrebbero includere:', items: ['Salari', 'Stipendi o compensi professionali', 'Pagamenti in natura o scambi di merce o servizi', 'Assicurazioni sanitarie', 'Contributi previdenziali', 'Stock option o partecipazione agli utili', 'Supporto allo studio', 'Ecc.'] },
        { label: 'Quelli personali potrebbero includere:', items: ['Soddisfazione, piacere', 'Sviluppo professionale', 'Riconoscimento', 'Contributo alla società', 'Orari o condizioni flessibili', 'Ecc.'] },
      ],
    },
  },
]
