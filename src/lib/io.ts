import { parseCanvas, type Canvas, type LoadResult } from './storage'

const MAX_FILE_BYTES = 1_000_000

function slug(name: string): string {
  return name.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function downloadCanvas(canvas: Canvas, suffix = ''): void {
  const date = new Date().toISOString().slice(0, 10)
  const parts = ['pbmc', slug(canvas.name), date, suffix].filter(Boolean)
  const blob = new Blob([JSON.stringify(canvas, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${parts.join('-')}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export async function readCanvasFile(file: File): Promise<LoadResult> {
  if (file.size > MAX_FILE_BYTES) return { ok: false, error: 'File troppo grande' }
  try {
    return parseCanvas(await file.text())
  } catch {
    return { ok: false, error: 'File non leggibile' }
  }
}
