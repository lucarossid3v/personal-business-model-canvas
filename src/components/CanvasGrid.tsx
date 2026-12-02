import type { CSSProperties } from 'react'
import Markdown from 'react-markdown'
import { BLOCKS } from '../data/blocks'
import type { Canvas } from '../lib/storage'
import { BlockInfo } from './BlockInfo'

interface Props {
  canvas: Canvas
  onSelect: (index: number) => void
  showInfo: boolean
}

export function CanvasGrid({ canvas, onSelect, showInfo }: Props) {
  return (
    <div className="canvas-grid">
      {BLOCKS.map((b, i) => {
        const text = canvas.blocks[b.id]
        return (
          <button
            key={b.id}
            onClick={() => onSelect(i)}
            style={{ '--area': b.id } as CSSProperties}
            className="min-h-32 rounded-lg border border-stone-300 bg-white p-3 text-left shadow-sm hover:border-stone-500"
          >
            <h3 className="text-sm font-bold">{b.title}</h3>
            <p className="mb-2 text-xs text-stone-500">{b.subtitle}</p>
            {text.trim() ? (
              <div className="prose prose-sm prose-stone max-w-none break-words"><Markdown>{text}</Markdown></div>
            ) : (
              <p className="text-xs italic text-stone-400">Da compilare</p>
            )}
            {showInfo && <BlockInfo block={b} compact />}
          </button>
        )
      })}
    </div>
  )
}
