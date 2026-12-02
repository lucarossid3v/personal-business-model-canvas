import { useState } from 'react'
import Markdown from 'react-markdown'
import type { BlockDef } from '../data/blocks'
import { BlockInfo } from './BlockInfo'

interface Props {
  block: BlockDef
  value: string
  onChange: (value: string) => void
}

export function BlockEditor({ block, value, onChange }: Props) {
  const [tab, setTab] = useState<'write' | 'preview'>('write')

  return (
    <section aria-labelledby="block-title" className="space-y-5">
      <header>
        <p className="text-sm font-medium uppercase tracking-wide text-stone-500">{block.subtitle}</p>
        <h2 id="block-title" className="text-3xl font-bold text-stone-900">{block.title}</h2>
        <p className="text-xs text-stone-400">{block.original}</p>
      </header>

      <BlockInfo block={block} />

      <div>
        <div role="tablist" className="mb-2 flex gap-1">
          {(['write', 'preview'] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                tab === t ? 'bg-stone-900 text-white' : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
              }`}
            >
              {t === 'write' ? 'Scrivi' : 'Anteprima'}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-stone-400">Supporta Markdown</span>
        </div>

        {tab === 'write' ? (
          <textarea
            aria-label={`Contenuto: ${block.title}`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={14}
            placeholder="Scrivi qui… (Markdown: **grassetto**, - elenchi)"
            className="w-full rounded-lg border border-stone-300 bg-white p-3 font-mono text-sm shadow-sm focus:border-stone-500 focus:outline-none"
          />
        ) : (
          <div className="prose prose-stone min-h-[18rem] max-w-none rounded-lg border border-stone-300 bg-white p-4">
            {value.trim() ? <Markdown>{value}</Markdown> : <p className="text-stone-400">Niente da mostrare.</p>}
          </div>
        )}
      </div>
    </section>
  )
}
