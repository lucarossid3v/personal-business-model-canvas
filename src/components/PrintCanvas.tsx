import { useEffect, useRef, type MutableRefObject } from 'react'
import Markdown from 'react-markdown'
import { BLOCKS, type BlockId } from '../data/blocks'
import type { Canvas } from '../lib/storage'
import { PrintInfo } from './PrintInfo'

const MAX_PT = 10
const STEP = 0.5
/** Sotto questa dimensione il testo è considerato tagliato. `compact` è la «stampa con testo ridotto». */
const MIN_PT = { normal: 6, compact: 4.5 }
/** Quote d'altezza provate per la riga Costi/Ricavi e per il blocco superiore di ogni colonna doppia (la prima è quella preferita a parità). */
const BOTTOM_SHARES = [0.26, 0.2, 0.32]
const STACK_SHARES = [0.5, 0.42, 0.58, 0.35, 0.65]
/** Larghezza delle due colonne doppie rispetto alle singole: si allargano solo se il testo ci guadagna. */
const STACK_WIDTHS = [1, 1.2, 1.4, 1.6]
const STACKS: BlockId[][] = [['activities', 'resources'], ['relationships', 'channels']]
const TOP: (BlockId | BlockId[])[] = ['partners', STACKS[0], 'value', STACKS[1], 'customers']
const BOTTOM: BlockId[] = ['costs', 'revenue']

export type Density = keyof typeof MIN_PT

interface Props {
  canvas: Canvas
  /** Espone l'impaginazione sincrona: restituisce i titoli dei blocchi che non entrano nemmeno al font minimo. */
  fitRef: MutableRefObject<((density: Density) => string[]) | null>
  showInfo: boolean
}

interface Score {
  overflow: BlockId[]
  min: number
  sum: number
}

const better = (a: Score, b: Score) =>
  a.overflow.length !== b.overflow.length ? a.overflow.length < b.overflow.length
    : a.min !== b.min ? a.min > b.min
      : a.sum > b.sum

const merge = (scores: Score[]): Score => ({
  overflow: scores.flatMap((s) => s.overflow),
  min: Math.min(...scores.map((s) => s.min)),
  sum: scores.reduce((n, s) => n + s.sum, 0),
})

/** Cerca il font più grande con cui il testo sta nella cella. Con le colonne il trabocco è orizzontale. */
function fitCell(sheet: HTMLElement, id: BlockId, minPt: number): Score {
  const el = sheet.querySelector<HTMLElement>(`[data-fit="${id}"]`)!
  const tooBig = () => el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth
  const fits = (pt: number) => {
    el.style.fontSize = `${pt}pt`
    return !tooBig()
  }
  let size = MAX_PT
  if (!fits(size)) {
    // Ricerca binaria sui passi da STEP: l'impaginazione prova molte celle, ogni misura costa un reflow.
    let lo = 0
    let hi = (MAX_PT - minPt) / STEP - 1
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2)
      if (fits(minPt + mid * STEP)) lo = mid
      else hi = mid - 1
    }
    size = minPt + lo * STEP
  }
  return { overflow: fits(size) ? [] : [id], min: size, sum: size }
}

/** Divide l'altezza di una colonna doppia in modo da favorire il blocco con più testo. */
function fitStack(sheet: HTMLElement, [first, second]: BlockId[], minPt: number): Score {
  const apply = (share: number) => {
    sheet.querySelector<HTMLElement>(`[data-cell="${first}"]`)!.style.flexGrow = String(share)
    sheet.querySelector<HTMLElement>(`[data-cell="${second}"]`)!.style.flexGrow = String(1 - share)
    return merge([fitCell(sheet, first, minPt), fitCell(sheet, second, minPt)])
  }
  let best = { share: STACK_SHARES[0], score: apply(STACK_SHARES[0]) }
  for (const share of STACK_SHARES.slice(1)) {
    const score = apply(share)
    if (better(score, best.score)) best = { share, score }
  }
  return apply(best.share)
}

/** Prova le proporzioni possibili e lascia il foglio su quella con il testo più leggibile. */
function fitSheet(sheet: HTMLElement, density: Density): BlockId[] {
  const minPt = MIN_PT[density]
  sheet.dataset.density = density
  const apply = (width: number, bottom: number) => {
    const top = sheet.querySelector<HTMLElement>('.print-top')!
    top.style.gridTemplateColumns = [1, width, 1, width, 1].map((w) => `minmax(0, ${w}fr)`).join(' ')
    top.style.flexGrow = String(1 - bottom)
    sheet.querySelector<HTMLElement>('.print-bottom')!.style.flexGrow = String(bottom)
    return merge([
      ...TOP.map((c) => (Array.isArray(c) ? fitStack(sheet, c, minPt) : fitCell(sheet, c, minPt))),
      ...BOTTOM.map((id) => fitCell(sheet, id, minPt)),
    ])
  }
  const options = STACK_WIDTHS.flatMap((width) => BOTTOM_SHARES.map((bottom) => [width, bottom] as const))
  let best = { option: options[0], score: apply(...options[0]) }
  for (const option of options.slice(1)) {
    const score = apply(...option)
    if (better(score, best.score)) best = { option, score }
  }
  return apply(...best.option).overflow
}

/** Foglio A4 orizzontale con la griglia a 9 blocchi. Sempre montato (fuori schermo) per poter misurare il testo. */
export function PrintCanvas({ canvas, fitRef, showInfo }: Props) {
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sheet = sheetRef.current!
    fitRef.current = (density) => fitSheet(sheet, density).map((id) => BLOCKS.find((b) => b.id === id)!.title)
    // Il testo è cambiato: l'impaginazione precedente non vale più. Si rifà solo quando serve
    // (export o stampa dal menu del browser), per non rallentare la digitazione.
    delete sheet.dataset.density
    const beforePrint = () => { fitSheet(sheet, (sheet.dataset.density as Density) ?? 'normal') }
    window.addEventListener('beforeprint', beforePrint)
    return () => {
      window.removeEventListener('beforeprint', beforePrint)
      fitRef.current = null
    }
  }, [canvas.blocks, fitRef, showInfo])

  const cell = (id: BlockId) => {
    const b = BLOCKS.find((x) => x.id === id)!
    return (
      <section key={id} data-cell={id} className="print-cell">
        <h3>{b.title} <small>({b.subtitle})</small></h3>
        <div data-fit={id} className={`print-md print-cell-body ${BOTTOM.includes(id) ? 'print-cell-columns' : ''}`}>
          <Markdown>{canvas.blocks[id]}</Markdown>
          {showInfo && <PrintInfo block={b} />}
        </div>
      </section>
    )
  }

  return (
    <div ref={sheetRef} className="print-sheet print-grid-sheet" aria-hidden="true">
      <header className="print-head">
        <span className="print-name">Nome: {canvas.name || '…'}</span>
        <span className="print-title">Personal Business Model Canvas</span>
      </header>
      <div className="print-grid">
        <div className="print-top">
          {TOP.map((c) => (Array.isArray(c) ? <div key={c[0]} className="print-stack">{c.map(cell)}</div> : cell(c)))}
        </div>
        <div className="print-bottom">{BOTTOM.map(cell)}</div>
      </div>
      <footer className="print-foot">
        Basato sul Personal Business Model Canvas di BusinessModelYou.com — licenza CC BY-SA 3.0 (creativecommons.org/licenses/by-sa/3.0/) — adattamento italiano di Luigi Centenaro e Beople, PersonalBizCanvas.it
      </footer>
    </div>
  )
}
