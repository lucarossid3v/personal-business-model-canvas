import type { BlockDef } from '../data/blocks'

/** Guida e suggerimenti in forma compatta per i fogli di stampa (voci dei suggerimenti su una riga). */
export function PrintInfo({ block }: { block: BlockDef }) {
  return (
    <div className="print-info">
      <ul>
        {block.guide.map((q) => <li key={q}>{q}</li>)}
      </ul>
      {block.hints && (
        <>
          <p><strong>{block.hints.title}</strong></p>
          {block.hints.groups.map((g, gi) => (
            <p key={gi}>
              {g.label && <><strong>{g.label}</strong>{' '}</>}
              {g.items.join(' · ')}
            </p>
          ))}
        </>
      )}
    </div>
  )
}
