import type { BlockDef } from '../data/blocks'

interface Props {
  block: BlockDef
  /** Versione per le celle della vista d'insieme: testo piccolo e attenuato, senza riquadro. */
  compact?: boolean
}

/** Domande guida e suggerimenti di un blocco. */
export function BlockInfo({ block, compact = false }: Props) {
  return (
    <div
      data-info={block.id}
      className={
        compact
          ? 'mt-2 border-t border-dashed border-stone-300 pt-2 text-xs text-stone-500'
          : 'rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-stone-700'
      }
    >
      <ul className={`list-disc pl-5 ${compact ? 'space-y-0.5' : 'space-y-1'}`}>
        {block.guide.map((q) => <li key={q}>{q}</li>)}
      </ul>
      {block.hints && (
        <div className={compact ? 'mt-2' : 'mt-3'}>
          <p className="font-semibold">{block.hints.title}</p>
          {block.hints.groups.map((g, gi) => (
            <div key={gi} className="mt-1">
              {g.label && <p className="font-medium">{g.label}</p>}
              <ul className={`list-disc pl-5 ${compact ? '' : 'text-stone-600'}`}>
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
