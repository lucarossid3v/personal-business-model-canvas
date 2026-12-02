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

export interface BlockDef {
  id: BlockId
  title: string
  subtitle: string
  original: string
  guide: string[]
  hints?: { title: string; items: string[] }
}

// Ordine di compilazione = ordine di lettura del canvas originale.
export const BLOCKS: BlockDef[] = [
  {
    id: 'partners',
    title: 'Chi ti aiuta',
    subtitle: 'Partner chiave',
    original: 'Who Helps You (Key Partners)',
    guide: [
      'Chi ti aiuta a fornire valore agli altri?',
      'Chi ti sostiene in altri modi, e come?',
      'Qualcuno ti fornisce risorse chiave o svolge attività chiave al posto tuo? Potrebbe farlo?',
    ],
    hints: {
      title: 'I partner chiave possono essere',
      items: ['Amici', 'Familiari', 'Superiori', 'Risorse umane', 'Colleghi', 'Fornitori', 'Membri di associazioni professionali', 'Mentori o consulenti'],
    },
  },
  {
    id: 'activities',
    title: 'Cosa fai',
    subtitle: 'Attività chiave',
    original: 'What You Do (Key Activities)',
    guide: [
      'Elenca alcune attività critiche che svolgi ogni giorno al lavoro e che distinguono la tua occupazione dalle altre.',
      'Quali di queste attività richiede la tua proposta di valore?',
      'Quali attività richiedono i tuoi canali e le tue relazioni con i clienti?',
    ],
    hints: {
      title: 'Raggruppa le attività in queste aree',
      items: ['Fare (costruire, creare, risolvere, consegnare…)', 'Vendere (informare, persuadere, insegnare…)', 'Supportare (amministrare, calcolare, organizzare…)'],
    },
  },
  {
    id: 'resources',
    title: 'Chi sei / cosa hai',
    subtitle: 'Risorse chiave',
    original: 'Who You Are / What You Have (Key Resources)',
    guide: [
      'Che cosa ti entusiasma di più del lavoro?',
      'Ordina le tue preferenze: ti piace lavorare soprattutto con 1) persone, 2) informazioni/idee, 3) oggetti fisici/lavoro all’aperto?',
      'Descrivi un paio di abilità (cose che ti riescono naturalmente) e alcune competenze (cose che hai imparato a fare).',
      'Elenca altre risorse: rete personale, reputazione, esperienza, capacità fisiche…',
    ],
  },
  {
    id: 'value',
    title: 'Come aiuti',
    subtitle: 'Valore offerto',
    original: 'How You Help (Value Provided)',
    guide: [
      'Quale valore offri ai clienti?',
      'Quale problema risolvi o quale bisogno soddisfi?',
      'Descrivi i benefici specifici di cui i clienti godono grazie a te.',
    ],
    hints: {
      title: 'Valuta se l’aiuto che dai',
      items: ['Riduce il rischio', 'Abbassa i costi', 'Aumenta comodità o usabilità', 'Migliora le prestazioni', 'Aumenta il piacere d’uso', 'Soddisfa un bisogno sociale (marchio, status, approvazione…)', 'Soddisfa un bisogno emotivo'],
    },
  },
  {
    id: 'relationships',
    title: 'Come interagisci',
    subtitle: 'Relazioni con i clienti',
    original: 'How You Interact (Customer Relationships)',
    guide: [
      'Fase 5 del canale, il follow-up: come continui a supportare i clienti e ti assicuri che siano soddisfatti?',
      'Che tipo di relazione si aspettano i clienti che instauri e mantieni con loro?',
      'Descrivi i tipi di relazione che hai in atto ora.',
    ],
    hints: {
      title: 'Esempi',
      items: ['Assistenza personale di persona', 'Aiuto a distanza (telefono, e-mail, chat, Skype…)', 'Colleghi o comunità di utenti', 'Co-creazione', 'Self-service o servizi automatizzati'],
    },
  },
  {
    id: 'channels',
    title: 'Come ti conoscono / come consegni',
    subtitle: 'Canali',
    original: 'How They Know You / How You Deliver (Channels)',
    guide: [
      'Attraverso quali canali i clienti vogliono essere raggiunti?',
      'Come li raggiungi ora?',
      'Quali canali funzionano meglio?',
    ],
    hints: {
      title: 'Fasi del canale',
      items: [
        '1. Consapevolezza: come ti scoprono i potenziali clienti?',
        '2. Valutazione: come li aiuti a valutare il tuo valore?',
        '3. Acquisto: come ti assumono o comprano i tuoi servizi?',
        '4. Consegna: come consegni il valore ai clienti?',
      ],
    },
  },
  {
    id: 'customers',
    title: 'Chi aiuti',
    subtitle: 'Clienti',
    original: 'Who You Help (Customers)',
    guide: [
      'Per chi crei valore?',
      'Chi è il tuo cliente più importante?',
      'Chi dipende dal tuo lavoro per svolgere i propri compiti?',
      'Chi sono i clienti dei tuoi clienti?',
    ],
  },
  {
    id: 'costs',
    title: 'Cosa dai',
    subtitle: 'Costi',
    original: 'What You Give (Costs)',
    guide: [
      'Cosa dai al tuo lavoro (tempo, energia…)?',
      'A cosa rinunci per lavorare (tempo familiare o personale…)?',
      'Quali attività chiave sono le più “costose” (logoranti, stressanti…)?',
    ],
    hints: {
      title: 'Elenca costi morbidi e costi concreti',
      items: [
        'Morbidi: stress o insoddisfazione; mancanza di crescita personale o professionale; scarso riconoscimento o contributo sociale; poca flessibilità, aspettative eccessive di disponibilità',
        'Concreti: eccessivi impegni di tempo o di viaggio; spese di spostamento non rimborsate; formazione, istruzione, strumenti o materiali non rimborsati',
      ],
    },
  },
  {
    id: 'revenue',
    title: 'Cosa ottieni',
    subtitle: 'Ricavi e benefici',
    original: 'What You Get (Revenue and Benefits)',
    guide: [
      'Per quale valore i tuoi clienti sono davvero disposti a pagare?',
      'Per cosa pagano ora?',
      'Come pagano ora?',
      'Come preferirebbero pagare?',
    ],
    hints: {
      title: 'Descrivi le tue ricompense',
      items: [
        'Benefici concreti: stipendio, compensi, assicurazione sanitaria, pensione, stock option o partecipazione agli utili, sostegno a studio, trasporti o cura dei figli',
        'Benefici morbidi: soddisfazione e piacere, crescita professionale, riconoscimento, senso di comunità, contributo sociale, orari e condizioni flessibili',
      ],
    },
  },
]
