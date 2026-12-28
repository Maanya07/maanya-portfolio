import type { ComponentType } from 'react'
import type { BrickColor } from '../components/bricks/palette'
import { books } from '../data/books'
import { BookshelfSection } from './bookshelf/BookshelfSection'

/**
 * Beyond the Bricks (/beyond-the-bricks): one section per interest, in page order.
 *
 * Each interest lives in its own folder, src/interests/<id>/, with its own interactive LEGO
 * creation, and is registered here. A section appears only when `ready` is true, so an
 * interest that isn't finished never shows. See CONTENT_GUIDE.md ("Add an interest").
 */
export interface Interest {
  /** Section anchor and folder name: /beyond-the-bricks#<id> */
  id: string
  title: string
  /** One line under the title */
  intro?: string
  /** Color of the small brick beside the title */
  brick: BrickColor
  /** Show the section. Tie it to the data, e.g. "has at least one book". */
  ready: boolean
  Section: ComponentType
}

export const INTERESTS: Interest[] = [
  {
    id: 'bookshelf',
    title: 'My Bookshelf',
    intro: 'Books I’ve read, books I’m reading, and thoughts I’m still figuring out.',
    brick: 'red',
    ready: books.length > 0,
    Section: BookshelfSection,
  },
]

export const readyInterests = INTERESTS.filter((i) => i.ready)

/** Is /beyond-the-bricks#<id> a section that's on the page? */
export const isReadyInterest = (id: string) => readyInterests.some((i) => i.id === id)
