import { useEffect, type MutableRefObject } from 'react'
import Markdown from 'react-markdown'
import { BLOCKS } from '../data/blocks'
import type { Canvas } from '../lib/storage'
import { PrintInfo } from './PrintInfo'

const MAX_PT = 10
const MIN_PT = 6
const STEP = 0.5

interface Props {
  canvas: Canvas
  /** Espone la misura sincrona: restituisce i titoli dei blocchi che non entrano nemmeno a MIN_PT. */
  fitRef: MutableRefObject<(() => string[]) | null>
  showInfo: boolean
}

/** Foglio A4 orizzontale con la griglia a 9 blocchi. Sempre montato (fuori schermo) per poter misurare il testo. */
export function PrintCanvas({ canvas, fitRef, showInfo }: Props) {
  useEffect(() => {
    const fit = (): string[] => {
      const overflow: string[] = []
      for (const b of BLOCKS) {
        const el = document.querySelector<HTMLElement>(`[data-fit="${b.id}"]`)
        if (!el) continue
        let size = MAX_PT
        el.style.fontSize = `${size}pt`
        while (el.scrollHeight > el.clientHeight && size > MIN_PT) {
          size -= STEP
          el.style.fontSize = `${size}pt`
        }
        if (el.scrollHeight > el.clientHeight) overflow.push(b.title)
      }
      return overflow
    }
    fitRef.current = fit
    fit()
    return () => { fitRef.current = null }
  }, [canvas.blocks, fitRef, showInfo])

  return (
    <div className="print-sheet print-grid-sheet" aria-hidden="true">
      <header className="print-head">
        <span className="print-name">Nome: {canvas.name || '…'}</span>
        <span className="print-title">Personal Business Model Canvas</span>
      </header>
      <div className="print-grid">
        {BLOCKS.map((b) => (
          <section key={b.id} className="print-cell" style={{ gridArea: b.id }}>
            <h3>{b.title} <small>({b.subtitle})</small></h3>
            <div data-fit={b.id} className="print-md print-cell-body">
              <Markdown>{canvas.blocks[b.id]}</Markdown>
              {showInfo && <PrintInfo block={b} />}
            </div>
          </section>
        ))}
      </div>
      <footer className="print-foot">
        Basato sul Personal Business Model Canvas di BusinessModelYou.com — licenza CC BY-SA 3.0 (creativecommons.org/licenses/by-sa/3.0/) — adattamento italiano di Luigi Centenaro e Beople, PersonalBizCanvas.it
      </footer>
    </div>
  )
}
