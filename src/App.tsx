import { useEffect, useRef, useState } from 'react'
import { BlockEditor } from './components/BlockEditor'
import { BLOCKS, type BlockId } from './data/blocks'
import { loadCanvas, saveCanvas, type Canvas } from './lib/storage'

type SaveState = 'saved' | 'error'

export default function App() {
  const initial = useRef(loadCanvas())
  const [canvas, setCanvas] = useState<Canvas>(initial.current.canvas)
  const [warning, setWarning] = useState(initial.current.warning)
  const [index, setIndex] = useState(0)
  const [saveState, setSaveState] = useState<SaveState>('saved')
  const dirty = useRef(false)

  // Autosave a ogni modifica (localStorage è sincrono: niente finestra di perdita al reload).
  useEffect(() => {
    if (!dirty.current) return
    setSaveState(saveCanvas(canvas) ? 'saved' : 'error')
  }, [canvas])

  function update(patch: (c: Canvas) => Canvas) {
    dirty.current = true
    setCanvas((c) => ({ ...patch(c), updatedAt: new Date().toISOString() }))
  }

  const block = BLOCKS[index]
  const filled = (id: BlockId) => canvas.blocks[id].trim().length > 0

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-wrap items-end gap-3">
        <div className="flex-1">
          <h1 className="text-sm font-semibold uppercase tracking-wide text-stone-500">Personal Business Model Canvas</h1>
          <label className="block">
            <span className="sr-only">Nome</span>
            <input
              value={canvas.name}
              onChange={(e) => update((c) => ({ ...c, name: e.target.value }))}
              placeholder="Il tuo nome"
              className="w-full border-b border-stone-300 bg-transparent py-1 text-xl font-semibold focus:border-stone-600 focus:outline-none"
            />
          </label>
        </div>
        <p role="status" className={`text-sm ${saveState === 'saved' ? 'text-emerald-700' : 'text-red-700'}`}>
          {saveState === 'saved' ? '✓ Salvato' : 'Salvataggio non riuscito: esporta il JSON'}
        </p>
      </header>

      {warning && (
        <p role="alert" className="flex items-start gap-3 rounded-md bg-red-50 p-3 text-sm text-red-800">
          <span className="flex-1">{warning}</span>
          <button onClick={() => setWarning(undefined)} className="underline">Chiudi</button>
        </p>
      )}

      <nav aria-label="Blocchi del canvas">
        <ol className="flex flex-wrap gap-1.5">
          {BLOCKS.map((b, i) => (
            <li key={b.id}>
              <button
                onClick={() => setIndex(i)}
                aria-current={i === index ? 'step' : undefined}
                title={b.title}
                className={`h-9 w-9 rounded-full text-sm font-semibold ${
                  i === index
                    ? 'bg-stone-900 text-white'
                    : filled(b.id)
                      ? 'bg-emerald-200 text-emerald-900 hover:bg-emerald-300'
                      : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                }`}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <main className="flex-1">
        <BlockEditor
          key={block.id}
          block={block}
          value={canvas.blocks[block.id]}
          onChange={(v) => update((c) => ({ ...c, blocks: { ...c.blocks, [block.id]: v } }))}
        />
      </main>

      <div className="flex justify-between">
        <button
          onClick={() => setIndex((i) => i - 1)}
          disabled={index === 0}
          className="rounded-md bg-stone-200 px-4 py-2 font-medium hover:bg-stone-300 disabled:opacity-40"
        >
          ← Indietro
        </button>
        <span className="self-center text-sm text-stone-500">{index + 1} / {BLOCKS.length}</span>
        <button
          onClick={() => setIndex((i) => i + 1)}
          disabled={index === BLOCKS.length - 1}
          className="rounded-md bg-stone-900 px-4 py-2 font-medium text-white hover:bg-stone-700 disabled:opacity-40"
        >
          Avanti →
        </button>
      </div>

      <footer className="border-t border-stone-200 pt-4 text-xs text-stone-500">
        Basato sul Personal Business Model Canvas di{' '}
        <a className="underline" href="https://businessmodelyou.com">BusinessModelYou.com</a>, licenza{' '}
        <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
        I dati restano solo nel tuo browser.
      </footer>
    </div>
  )
}
