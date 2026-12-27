import type { CSSProperties } from 'react'
import type { Book, ReadingStatus } from '../../data/books'
import { PALETTE, type BrickColor } from '../bricks/palette'

/** Shelf order, spine looks and labels shared by the bookcase, the list view and the journal. */

export const SHELVES: { status: ReadingStatus; label: string }[] = [
  { status: 'reading', label: 'Currently reading' },
  { status: 'finished', label: 'Finished' },
  { status: 'want', label: 'Want to read' },
]

export const STATUS_LABEL: Record<ReadingStatus, string> = {
  reading: 'Currently reading',
  finished: 'Finished',
  want: 'Want to read',
}

const SPINE_COLORS: BrickColor[] = ['red', 'blue', 'yellow', 'green', 'orange', 'sky', 'darkGray', 'tan', 'brown', 'white']
const HEIGHTS = { short: 112, medium: 128, tall: 144 }
const WIDTHS = { thin: 28, medium: 36, thick: 46 }

/** Stable small number from a string, so a book keeps the same look between visits. */
function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export function spineColor(book: Book): BrickColor {
  return book.spine?.color ?? SPINE_COLORS[hash(book.id) % SPINE_COLORS.length]
}

export function spineVars(book: Book): CSSProperties {
  const h = hash(book.id)
  const c = PALETTE[spineColor(book)]
  const height = HEIGHTS[book.spine?.height ?? (['short', 'medium', 'tall'] as const)[h % 3]]
  const width = WIDTHS[book.spine?.thickness ?? (['thin', 'medium', 'medium', 'thick'] as const)[(h >> 3) % 4]]
  return {
    '--spine': c.base,
    '--spine-hi': c.light,
    '--spine-lo': c.dark,
    '--spine-ink': c.ink,
    '--h': `${height}px`,
    '--w': `${width}px`,
  } as CSSProperties
}

export function bookLabel(b: Book) {
  const parts = [`${b.title} by ${b.author}`, STATUS_LABEL[b.status]]
  if (b.rating) parts.push(`rated ${b.rating} out of 5`)
  if (b.favorite) parts.push('favorite')
  return parts.join(', ')
}
