# Build spec: Personal Business Model Canvas (web app)

Type: app

## Goal

Permettere a una persona di compilare il proprio Personal Business Model Canvas sezione per sezione in italiano, salvarlo nel browser ed esportarlo in PDF.

## Success looks like

Il proprietario compila tutti e 9 i blocchi del proprio canvas e ne esporta un PDF dall'aspetto simile al canvas originale; gli amici del corso riescono a fare lo stesso senza aiuto.

## Users

Il proprietario e alcuni amici partecipanti a un corso interno; computer e telefono, solo browser; conoscenza del BMC variabile.

## Must have

| # | Must have | Accept test |
|---|---|---|
| 1 | Compilazione guidata: i 9 blocchi sono mostrati uno dopo l'altro, uno alla volta, con navigazione avanti/indietro | Apri l'app: vedi il primo blocco; con 'Avanti' passi al blocco successivo fino al nono e con 'Indietro' torni indietro. |
| 2 | Ogni blocco ha un editor markdown a testo libero con anteprima | Scrivi '**ciao**' e una lista nel blocco: l'anteprima mostra grassetto e lista. |
| 3 | I testi guida del canvas (adattamento italiano ufficiale del .dotx) sono visibili in ogni blocco | Apri ciascuno dei 9 blocchi: sotto il titolo compaiono le domande guida del blocco. |
| 4 | Vista d'insieme in griglia, simile al layout del PDF (5 colonne + 2 blocchi in basso) | Apri la vista d'insieme: vedi i 9 blocchi disposti come nel PDF con il testo compilato; clic su un blocco apre la sua modifica. |
| 5 | Salvataggio automatico del canvas corrente in localStorage a ogni modifica, con indicatore 'Salvato' | Scrivi in un blocco, ricarica la pagina subito dopo: il testo c'è ancora e l'indicatore mostrava 'Salvato'. |
| 6 | Esporta il canvas in JSON (file scaricabile con versione dello schema) | Clicca Esporta JSON: si scarica un .json che contiene i 9 blocchi, il nome e un campo versione. |
| 7 | Importa JSON che sostituisce il canvas corrente, solo dopo conferma e con offerta di backup (un JSON non valido mostra un errore e non danneggia i dati) | Importa un file valido: compare una conferma che avvisa della sovrascrittura e propone di scaricare prima il backup; annullando, il canvas resta intatto; confermando, il contenuto corrisponde al file. Con un file malformato: errore comprensibile e canvas invariato. |
| 8 | Esportazione PDF fedele a grandi linee all'originale (A4 orizzontale, griglia a 9 blocchi, nome in alto) | Clicca Esporta PDF: il PDF è orizzontale, ha i 9 blocchi nella disposizione del PDF originale con il testo compilato, e il testo non è tagliato. |
| 9 | Azioni distruttive (azzera canvas, sovrascrittura da import) richiedono conferma | Clicca 'Nuovo canvas / Azzera': compare una conferma; senza confermare nulla viene cancellato. |
| 10 | Layout responsivo per computer e telefono | A 375px di larghezza editor, navigazione e vista d'insieme restano usabili senza scroll orizzontale. |
| 11 | Interfaccia e testi in italiano, con attribuzione CC BY-SA 3.0 a BusinessModelYou.com visibile nell'app | Tutte le etichette sono in italiano e in un footer o pagina 'Info' c'è l'attribuzione con link alla licenza. |
| 12 | Esportazione PDF lineare (A4 verticale, un blocco dopo l'altro) | Clicca PDF lineare e salva come PDF: il documento è verticale, elenca i 9 blocchi in sequenza con titolo e contenuto, e il testo lungo continua sulle pagine successive. |
| 13 | Avviso se il testo non entra nella griglia del PDF | Se il testo non entra a dimensione normale, 'Esporta PDF' propone 'Stampa con testo ridotto' o il PDF lineare. Con un blocco di migliaia di parole avvisa quale blocco verrebbe tagliato anche in versione ridotta. 'Annulla' non stampa. |
| 14 | Informazioni aggiuntive opzionali (domande guida e suggerimenti) nella vista d'insieme e nei PDF | Attiva 'Mostra informazioni': ogni cella della vista d'insieme mostra sotto il testo le domande guida e i suggerimenti; ricarica la pagina: l'interruttore resta com'era; Esporta PDF e PDF lineare le includono; spento, tutto torna come prima e il JSON esportato non contiene la preferenza. |

## Nice to have

- Tema scuro
- Installabile e utilizzabile offline (PWA)
- Esportazione in Markdown

## Out of scope

- Account e login
- Sincronizzazione tra dispositivi
- Più documenti salvati in parallelo (un solo documento per browser)
- Backend o database
- Condivisione online dei canvas
- App mobile nativa

## Constraints

- Frontend puro: React + Tailwind, nessun server
- Hosting statico gratuito, probabilmente GitHub Pages
- Dati solo nel browser (localStorage)
- Git flow (main, develop, feature/*)
- Sviluppo a fasi: F1 scaffold, blocchi, editor e autosave; F2 vista d'insieme e import/export JSON; F3 export PDF e rifiniture

## Reject if

- Usabilità scarsa: serve più di un clic per passare da un blocco al successivo o per esportare
- Qualsiasi azione porta alla perdita del lavoro senza conferma
- Il PDF non assomiglia alla griglia dell'originale o taglia il testo
- L'import JSON sovrascrive senza chiedere conferma

## Open risks

- Cancellare i dati del browser cancella il canvas: l'utente deve esportare il JSON regolarmente
- La resa del PDF di una griglia con molto testo markdown può richiedere ridimensionamenti automatici del font
- Licenza CC BY-SA 3.0: le derivate vanno rilasciate con la stessa licenza

## Correct me before I build

| # | I am assuming | Risk |
|---|---|---|
| 1 | Build con Vite + React + TypeScript; Tailwind CSS; npm come package manager. | med |
| 2 | Il deploy su GitHub Pages usa un base path relativo al nome del repository (GitHub Actions o branch gh-pages). | low |
| 3 | Il PDF si genera dalla stampa del browser (CSS @media print, A4 orizzontale), senza servizi esterni. Confermato dall'utente. | low |
| 4 | Il PDF riprende la griglia dell'originale ma non riproduce le illustrazioni. | med |
| 5 | L'editor markdown è textarea con anteprima (scheda o affiancata), senza editor WYSIWYG. | med |
| 6 | Il canvas ha un campo 'Nome' come nel PDF, salvato nel JSON. | low |
| 7 | Il JSON ha un campo versione dello schema per migrazioni future. | low |
| 8 | Se localStorage è pieno o non disponibile, l'app mostra un avviso e invita a esportare il JSON. | low |
| 9 | Nessun salvataggio per clic su 'Salva': l'autosave è l'unico meccanismo, con indicatore di stato. | med |
| 10 | Testi, titoli e suggerimenti vengono dall'adattamento italiano ufficiale (.dotx), con attribuzione a Luigi Centenaro e Beople. | low |

Reply yes to build, or tell me which line to change. Anything under Correct me is a guess, not a fact.
