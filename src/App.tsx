import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { BlockEditor } from './components/BlockEditor'
import { CanvasGrid } from './components/CanvasGrid'
import { ConfirmDialog } from './components/ConfirmDialog'
import { PrintCanvas, type Density } from './components/PrintCanvas'
import { PrintLinear } from './components/PrintLinear'
import { BLOCKS, type BlockId } from './data/blocks'
import { downloadCanvas, readCanvasFile } from './lib/io'
import { emptyCanvas, loadCanvas, loadShowInfo, saveCanvas, saveShowInfo, type Canvas } from './lib/storage'

type SaveState = 'saved' | 'error'
type View = 'edit' | 'overview'
type PrintMode = 'grid' | 'linear'
type Pending =
  | { kind: 'import'; canvas: Canvas; fileName: string }
  | { kind: 'reset' }
  | { kind: 'overflow'; titles: string[]; stillTooLong: string[] }

export default function App() {
  const [initial] = useState(loadCanvas)
  const [canvas, setCanvas] = useState<Canvas>(initial.canvas)
  const [warning, setWarning] = useState(initial.warning)
  const [notice, setNotice] = useState<string>()
  const [index, setIndex] = useState(0)
  const [view, setView] = useState<View>('edit')
  const [pending, setPending] = useState<Pending>()
  const [saveState, setSaveState] = useState<SaveState>('saved')
  const dirty = useRef(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const fitRef = useRef<((density: Density) => string[]) | null>(null)
  const [printMode, setPrintMode] = useState<PrintMode>('grid')
  const [showInfo, setShowInfo] = useState(loadShowInfo)

  // Autosave a ogni modifica (localStorage è sincrono: niente finestra di perdita al reload).
  useEffect(() => {
    if (!dirty.current) return
    setSaveState(saveCanvas(canvas) ? 'saved' : 'error')
  }, [canvas])

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(undefined), 3000)
    return () => clearTimeout(t)
  }, [notice])

  function update(patch: (c: Canvas) => Canvas) {
    dirty.current = true
    setCanvas((c) => ({ ...patch(c), updatedAt: new Date().toISOString() }))
  }

  async function onFileChosen(file: File | undefined) {
    if (!file) return
    const res = await readCanvasFile(file)
    if (fileInput.current) fileInput.current.value = '' // permette di reimportare lo stesso file
    if (!res.ok) {
      setWarning(`Import non riuscito: ${res.error}. Il tuo canvas non è stato modificato.`)
      return
    }
    setWarning(undefined)
    setPending({ kind: 'import', canvas: res.canvas, fileName: file.name })
  }

  /** Imposta il foglio da stampare e apre la stampa del browser ("Salva come PDF"). */
  function print(mode: PrintMode) {
    flushSync(() => {
      setPrintMode(mode)
      setPending(undefined)
    })
    window.print()
  }

  function exportGridPdf() {
    const titles = fitRef.current?.('normal') ?? []
    if (titles.length === 0) {
      print('grid')
      return
    }
    // Il foglio resta impaginato in versione ridotta, pronto se l'utente la sceglie.
    setPending({ kind: 'overflow', titles, stillTooLong: fitRef.current?.('compact') ?? [] })
  }

  function cancelPending() {
    if (pending?.kind === 'overflow') fitRef.current?.('normal')
    setPending(undefined)
  }

  const quoted = (titles: string[]) => titles.map((t) => `«${t}»`).join(', ')

  function confirmPending() {
    if (!pending) return
    if (pending.kind === 'overflow') {
      print('grid')
      return
    }
    if (pending.kind === 'import') {
      update(() => pending.canvas)
      setNotice('Canvas importato')
    } else {
      update(() => emptyCanvas())
      setNotice('Canvas azzerato')
    }
    setIndex(0)
    setView('edit')
    setPending(undefined)
  }

  const block = BLOCKS[index]
  const filled = (id: BlockId) => canvas.blocks[id].trim().length > 0
  const tabClass = (active: boolean) =>
    `rounded-md px-3 py-1.5 text-sm font-medium ${active ? 'bg-stone-900 text-white' : 'bg-stone-200 text-stone-700 hover:bg-stone-300'}`
  const actionClass = 'rounded-md bg-stone-200 px-3 py-1.5 text-sm font-medium hover:bg-stone-300'

  return (
    <div data-print={printMode}>
    <div className={`app-ui mx-auto flex min-h-screen flex-col gap-6 px-4 py-6 ${view === 'overview' ? 'max-w-7xl' : 'max-w-3xl'}`}>
      <header className="flex flex-wrap items-end gap-3">
        <div className="min-w-48 flex-1">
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
          {saveState === 'saved' ? (notice ? `✓ ${notice}` : '✓ Salvato') : 'Salvataggio non riuscito: esporta il JSON'}
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <div role="tablist" className="flex gap-1">
          <button role="tab" aria-selected={view === 'edit'} onClick={() => setView('edit')} className={tabClass(view === 'edit')}>Compila</button>
          <button role="tab" aria-selected={view === 'overview'} onClick={() => setView('overview')} className={tabClass(view === 'overview')}>Vista d’insieme</button>
        </div>
        <label className="flex items-center gap-1.5 text-sm text-stone-700" title="Vale per la vista d’insieme e per i PDF">
          <input
            type="checkbox"
            checked={showInfo}
            onChange={(e) => { setShowInfo(e.target.checked); saveShowInfo(e.target.checked) }}
          />
          Mostra informazioni
        </label>
        <div className="ml-auto flex flex-wrap gap-1">
          <button onClick={() => downloadCanvas(canvas)} className={actionClass}>Esporta JSON</button>
          <button onClick={() => fileInput.current?.click()} className={actionClass}>Importa JSON</button>
          <button onClick={exportGridPdf} title="Nella finestra di stampa scegli «Salva come PDF»" className={actionClass}>Esporta PDF</button>
          <button onClick={() => print('linear')} title="Nella finestra di stampa scegli «Salva come PDF»" className={actionClass}>PDF lineare</button>
          <button onClick={() => setPending({ kind: 'reset' })} className={`${actionClass} text-red-700`}>Azzera</button>
          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            aria-label="Seleziona file JSON da importare"
            className="hidden"
            onChange={(e) => void onFileChosen(e.target.files?.[0])}
          />
        </div>
      </div>

      {warning && (
        <p role="alert" className="flex items-start gap-3 rounded-md bg-red-50 p-3 text-sm text-red-800">
          <span className="flex-1">{warning}</span>
          <button onClick={() => setWarning(undefined)} className="underline">Chiudi</button>
        </p>
      )}

      {view === 'edit' ? (
        <>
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
        </>
      ) : (
        <main className="flex-1">
          <CanvasGrid canvas={canvas} showInfo={showInfo} onSelect={(i) => { setIndex(i); setView('edit') }} />
        </main>
      )}

      {pending && (
        <ConfirmDialog
          title={
            pending.kind === 'import' ? 'Sostituire il canvas attuale?'
              : pending.kind === 'reset' ? 'Azzerare il canvas?'
                : 'Testo troppo lungo per la griglia'
          }
          message={
            pending.kind === 'import'
              ? `Il canvas attuale verrà sostituito dal contenuto di «${pending.fileName}». L’operazione non si può annullare.`
              : pending.kind === 'reset'
                ? 'Tutti i 9 blocchi e il nome verranno cancellati. L’operazione non si può annullare.'
                : pending.stillTooLong.length === 0
                  ? `Il testo di ${quoted(pending.titles)} non entra nella griglia con la dimensione normale. Puoi stampare la griglia con testo ridotto oppure usare il PDF lineare.`
                  : `Anche con testo ridotto, ${quoted(pending.stillTooLong)} verrebbe tagliato nel PDF. Usa il PDF lineare, accorcia il testo${showInfo ? ' oppure disattiva «Mostra informazioni»' : ''}.`
          }
          confirmLabel={pending.kind === 'import' ? 'Sostituisci' : pending.kind === 'reset' ? 'Azzera' : pending.stillTooLong.length === 0 ? 'Stampa con testo ridotto' : 'Stampa ridotta comunque'}
          tone={pending.kind === 'overflow' && pending.stillTooLong.length === 0 ? 'neutral' : 'danger'}
          onBackup={pending.kind === 'overflow' ? undefined : () => downloadCanvas(canvas, 'backup')}
          extra={pending.kind === 'overflow' ? { label: 'PDF lineare', onClick: () => print('linear') } : undefined}
          onConfirm={confirmPending}
          onCancel={cancelPending}
        />
      )}

      <footer className="border-t border-stone-200 pt-4 text-xs text-stone-500">
        Basato sul Personal Business Model Canvas di{' '}
        <a className="underline" href="https://businessmodelyou.com">BusinessModelYou.com</a>, licenza{' '}
        <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
        Adattamento italiano di Luigi Centenaro e Beople (<a className="underline" href="https://personalbizcanvas.it">PersonalBizCanvas.it</a>).
        I dati restano solo nel tuo browser.
      </footer>
    </div>
    <PrintCanvas canvas={canvas} fitRef={fitRef} showInfo={showInfo} />
    <PrintLinear canvas={canvas} showInfo={showInfo} />
    </div>
  )
}
