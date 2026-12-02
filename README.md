# Personal Business Model Canvas

Web app interattiva in italiano per compilare il proprio **Personal Business Model Canvas**: i 9 blocchi si compilano uno alla volta, con le domande guida del canvas originale.

**Provala qui:** https://lucarossid3v.github.io/personal-business-model-canvas/

## Funzionalità

- Compilazione guidata dei 9 blocchi, con domande guida e editor Markdown con anteprima.
- Vista d'insieme a griglia, con la disposizione del canvas originale.
- "Mostra informazioni" aggiunge a ogni blocco della vista d'insieme (e ai PDF) le domande guida e i suggerimenti, per una panoramica più completa.
- Salvataggio automatico nel browser a ogni modifica.
- Esporta e importa il canvas in JSON. L'import chiede conferma prima di sostituire il canvas e offre un backup.
- Esporta in PDF: a griglia (A4 orizzontale) oppure lineare (A4 verticale, un blocco dopo l'altro).

## Dati e privacy

Non ci sono server né account: il canvas resta nel `localStorage` del tuo browser. C'è un solo canvas per browser.

Cancellare i dati del sito dal browser cancella anche il canvas, quindi **esporta il JSON ogni tanto**. Il JSON serve anche per spostare il canvas su un altro dispositivo.

## Esportare in PDF

"Esporta PDF" e "PDF lineare" aprono la stampa del browser. Scegli **Salva come PDF** e disattiva intestazioni e piè di pagina. Se il testo di un blocco non entra nella griglia, l'app te lo segnala e propone il PDF lineare.

## Sviluppo

Serve Node 24.

```sh
npm ci
npm run dev      # server di sviluppo
npm run build    # type check + build in dist/
npm run lint
```

Stack: Vite, React, TypeScript, Tailwind CSS v4. I testi dei blocchi sono in `src/data/blocks.ts`. Requisiti e test di accettazione sono in [`docs/spec.md`](docs/spec.md).

### Branch e deploy

Si usa git flow: `main` è la produzione, il lavoro corrente è su `develop`, con branch `feature/*` e `release/*`. Il push su `main` pubblica su GitHub Pages con `.github/workflows/deploy.yml`.

## Licenza e attribuzione

- **Codice**: licenza [MIT](LICENSE). I contenuti sono esclusi, vedi [NOTICE.md](NOTICE.md).
- **Contenuti del canvas** (titoli, domande guida in `src/data/blocks.ts` e i file in `_refs/`): il Personal Business Model Canvas è di [BusinessModelYou.com](https://businessmodelyou.com), derivato dal Business Model Canvas di BusinessModelGeneration.com, ed è rilasciato con licenza [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). I testi italiani sono l'adattamento di Luigi Centenaro e Beople ([PersonalBizCanvas.it](https://personalbizcanvas.it)), preso da `_refs/Personal Business Model Canvas.dotx`. Gli adattamenti qui restano sotto la stessa licenza.
