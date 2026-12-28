import type { CSSProperties } from 'react'
import type { Book, ReadingStatus } from '../../data/books'
import { PALETTE, type BrickColor } from '../../components/bricks/palette'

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
const HEIGHTS = { short: 134, medium: 152, tall: 170 }
const WIDTHS = { thin: 32, medium: 42, thick: 52 }

/** Stable small number from a string, so a book keeps the same look between visits. */
function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export function spineColor(book: Book): BrickColor {
  return book.spine?.color ?? SPINE_COLORS[hash(book.id) % SPINE_COLORS.length]
}

/** Colors for a book's spine and its illustrated cover: base, lit and shaded faces, title ink, printed detail. */
export function spineVars(book: Book): CSSProperties {
  const h = hash(book.id)
  const c = PALETTE[spineColor(book)]
  const ink = book.spine?.ink ? PALETTE[book.spine.ink].base : c.ink
  const accent = book.spine?.accent ? PALETTE[book.spine.accent] : null
  // the bookmark ribbon contrasts with the book: gold on red and orange books, red on the rest
  const ribbon = PALETTE[['red', 'orange'].includes(spineColor(book)) ? 'yellow' : 'red']
  const height = HEIGHTS[book.spine?.height ?? (['short', 'medium', 'tall'] as const)[h % 3]]
  const width = WIDTHS[book.spine?.thickness ?? (['thin', 'medium', 'medium', 'thick'] as const)[(h >> 3) % 4]]
  return {
    '--spine': c.base,
    '--spine-hi': c.light,
    '--spine-lo': c.dark,
    '--spine-ink': ink,
    '--accent': accent?.base ?? 'rgba(255, 255, 255, 0.3)',
    '--accent-lo': accent?.dark ?? 'rgba(0, 0, 0, 0.12)',
    '--ribbon': ribbon.base,
    '--ribbon-hi': ribbon.light,
    '--ribbon-lo': ribbon.dark,
    '--h': `${height}px`,
    '--w': `${width}px`,
  } as CSSProperties
}

/** Modifier classes for the lettering and printed detail, shared by the spine and the cover. */
export function spineDesign(book: Book, base: string) {
  const lettering = book.spine?.lettering ?? 'sans'
  const detail = book.spine?.detail ?? 'bands'
  return `${base}--${lettering} ${base}--${detail}`
}

export function bookLabel(b: Book) {
  const parts = [`${b.title} by ${b.author}`, STATUS_LABEL[b.status]]
  if (b.rating) parts.push(`rated ${b.rating} out of 5`)
  if (b.favorite) parts.push('favorite')
  return parts.join(', ')
}
