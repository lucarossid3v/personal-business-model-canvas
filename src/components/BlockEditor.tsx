import { useState } from 'react'
import Markdown from 'react-markdown'
import type { BlockDef } from '../data/blocks'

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

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-stone-700">
        <ul className="list-disc space-y-1 pl-5">
          {block.guide.map((q) => <li key={q}>{q}</li>)}
        </ul>
        {block.hints && (
          <div className="mt-3">
            <p className="font-semibold">{block.hints.title}</p>
            {block.hints.groups.map((g, gi) => (
              <div key={gi} className="mt-1">
                {g.label && <p className="font-medium text-stone-700">{g.label}</p>}
                <ul className="list-disc pl-5 text-stone-600">
                  {g.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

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
