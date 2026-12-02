import Markdown from 'react-markdown'
import { BLOCKS } from '../data/blocks'
import type { Canvas } from '../lib/storage'
import { PrintInfo } from './PrintInfo'

/** Documento A4 verticale: un blocco dopo l'altro, su quante pagine servono. */
export function PrintLinear({ canvas, showInfo }: { canvas: Canvas; showInfo: boolean }) {
  return (
    <div className="print-sheet print-linear-sheet" aria-hidden="true">
      <h1>Personal Business Model Canvas</h1>
      <p className="print-linear-name">{canvas.name || ''}</p>
      {BLOCKS.map((b) => (
        <section key={b.id} className="print-linear-block">
          <h2>{b.title} <small>({b.subtitle})</small></h2>
          {canvas.blocks[b.id].trim() ? (
            <div className="print-md"><Markdown>{canvas.blocks[b.id]}</Markdown></div>
          ) : (
            <p className="print-empty">—</p>
          )}
          {showInfo && <PrintInfo block={b} />}
        </section>
      ))}
      <footer className="print-linear-foot">
        Basato sul Personal Business Model Canvas di BusinessModelYou.com — licenza CC BY-SA 3.0 — adattamento italiano di Luigi Centenaro e Beople, PersonalBizCanvas.it
      </footer>
    </div>
  )
}
