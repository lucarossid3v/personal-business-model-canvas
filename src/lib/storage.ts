import type { BlockId } from '../data/blocks'

export const STORAGE_KEY = 'pbmc:canvas'
export const SCHEMA_VERSION = 1

export interface Canvas {
  version: number
  name: string
  blocks: Record<BlockId, string>
  updatedAt: string
}

export function emptyCanvas(): Canvas {
  return {
    version: SCHEMA_VERSION,
    name: '',
    blocks: {
      partners: '', activities: '', resources: '', value: '', relationships: '',
      channels: '', customers: '', costs: '', revenue: '',
    },
    updatedAt: new Date().toISOString(),
  }
}

export type LoadResult =
  | { ok: true; canvas: Canvas }
  | { ok: false; error: string }

/** Legge e valida il canvas; non lancia mai e non modifica lo storage. */
export function parseCanvas(raw: string): LoadResult {
  try {
    const data = JSON.parse(raw) as Partial<Canvas>
    if (typeof data !== 'object' || data === null || typeof data.blocks !== 'object' || data.blocks === null) {
      return { ok: false, error: 'Il file non sembra un canvas' }
    }
    if (typeof data.version === 'number' && data.version > SCHEMA_VERSION) {
      return { ok: false, error: 'Versione del file non supportata: aggiorna l’app' }
    }
    const base = emptyCanvas()
    for (const id of Object.keys(base.blocks) as BlockId[]) {
      const v = data.blocks?.[id]
      if (v !== undefined && typeof v !== 'string') return { ok: false, error: `Blocco "${id}" non valido` }
      if (v) base.blocks[id] = v
    }
    if (typeof data.name === 'string') base.name = data.name
    if (typeof data.updatedAt === 'string') base.updatedAt = data.updatedAt
    return { ok: true, canvas: base }
  } catch {
    return { ok: false, error: 'File non leggibile' }
  }
}

export function loadCanvas(): { canvas: Canvas; warning?: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { canvas: emptyCanvas() }
    const res = parseCanvas(raw)
    if (res.ok) return { canvas: res.canvas }
    // conserva una copia dei dati illeggibili prima che l'autosave li sovrascriva
    try { localStorage.setItem(`${STORAGE_KEY}:corrupt`, raw) } catch { /* niente da fare */ }
    return { canvas: emptyCanvas(), warning: 'I dati salvati non erano leggibili: ne ho conservato una copia nel browser.' }
  } catch {
    return { canvas: emptyCanvas(), warning: 'Il salvataggio nel browser non è disponibile: esporta spesso il JSON.' }
  }
}

export function saveCanvas(canvas: Canvas): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(canvas))
    return true
  } catch {
    return false
  }
}

// Preferenza di vista (non fa parte del canvas né del JSON di export/import).
const SHOW_INFO_KEY = 'pbmc:showInfo'

export function loadShowInfo(): boolean {
  try {
    return localStorage.getItem(SHOW_INFO_KEY) === '1'
  } catch {
    return false
  }
}

export function saveShowInfo(value: boolean): void {
  try {
    localStorage.setItem(SHOW_INFO_KEY, value ? '1' : '0')
  } catch {
    /* preferenza non critica */
  }
}
