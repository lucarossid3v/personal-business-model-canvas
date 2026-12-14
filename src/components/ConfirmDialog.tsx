import { useEffect, useRef } from 'react'

interface Props {
  title: string
  message: string
  confirmLabel: string
  /** `danger` (rosso) per le azioni che perdono dati o tagliano testo. */
  tone?: 'danger' | 'neutral'
  onConfirm: () => void
  onCancel: () => void
  onBackup?: () => void
  extra?: { label: string; onClick: () => void }
}

export function ConfirmDialog({ title, message, confirmLabel, tone = 'danger', onConfirm, onCancel, onBackup, extra }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); onCancel() }}
      className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-xl p-5 shadow-xl backdrop:bg-black/40"
    >
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mt-2 text-sm text-stone-700">{message}</p>
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        {onBackup && (
          <button onClick={onBackup} className="mr-auto rounded-md bg-stone-200 px-3 py-2 text-sm font-medium hover:bg-stone-300">
            Scarica prima un backup
          </button>
        )}
        {extra && (
          <button onClick={extra.onClick} className="rounded-md bg-stone-200 px-3 py-2 text-sm font-medium hover:bg-stone-300">
            {extra.label}
          </button>
        )}
        <button autoFocus onClick={onCancel} className="rounded-md bg-stone-200 px-3 py-2 text-sm font-medium hover:bg-stone-300">
          Annulla
        </button>
        <button onClick={onConfirm} className={`rounded-md px-3 py-2 text-sm font-medium text-white ${tone === 'danger' ? 'bg-red-600 hover:bg-red-700' : 'bg-stone-900 hover:bg-stone-700'}`}>
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
