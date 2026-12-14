# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Progetto

Prototipo di web app interattiva basata sul **Personal Business Model Canvas** (`_refs/Personal_Business_Model_Canvas.pdf`). Interfaccia e contenuti in **italiano**. Frontend puro (nessun backend): Vite + React + TypeScript + Tailwind v4, hosting statico (GitHub Pages, `base: './'`). Dati solo in localStorage (`pbmc:canvas`) con import/export JSON.

Spec e test di accettazione: `docs/spec.md` (fonte: `docs/spec.json`). Sviluppo a fasi: F1 scaffold, blocchi, editor, autosave; F2 vista d'insieme e import/export JSON; F3 export PDF.

## Comandi

- `npm run dev` / `npm run build` (tsc + vite) / `npm run lint` (oxlint)
- I testi guida dei blocchi vivono in `src/data/blocks.ts` (testi dall'adattamento italiano ufficiale in `_refs/Personal Business Model Canvas.dotx`; non riscriverli a mano).
- Export PDF = stampa CSS del browser: i fogli `PrintCanvas`/`PrintLinear` sono sempre montati fuori schermo per misurare il testo (font adattato 10→6pt per cella, fino a 4.5pt nella «stampa con testo ridotto»; altezze di righe e blocchi impilati e larghezza delle colonne doppie si adattano al testo, Costi/Ricavi vanno su più colonne). L'impaginazione gira solo all'export e su `beforeprint`. Se cambi la struttura delle celle, ricontrolla l'adattamento e l'avviso di trabocco in `App.tsx`.
- Deploy: GitHub Pages, parte da solo al push su `main` (`.github/workflows/deploy.yml`), quindi si pubblica con una release git flow. URL: https://lucarossid3v.github.io/personal-business-model-canvas/
- Mai perdere il lavoro dell'utente: azioni distruttive (azzera, import che sovrascrive) vanno sempre confermate.

## Canvas: i 9 blocchi

Il PDF è la fonte di verità per struttura e testi guida. Nomi inglesi (BMC) → blocco:

- Who Helps You (Key Partners)
- What You Do (Key Activities)
- Who You Are / What You Have (Key Resources)
- How You Help (Value Provided)
- How You Interact (Customer Relationships)
- How They Know You / How You Deliver (Channels)
- Who You Help (Customers)
- What You Give (Costs)
- What You Get (Revenue and Benefits)

Layout originale: 5 colonne in alto (Partners | Activities + Resources | Value | Relationships + Channels | Customers), 2 blocchi in basso (Costs, Revenue).

## Licenza

Il canvas è un'opera derivata di BusinessModelYou.com, licenza **CC BY-SA 3.0**. Mantieni l'attribuzione nell'app e rilascia le derivate con la stessa licenza.

## Git

Usa git flow (`main`, `develop`, `feature/*`).
