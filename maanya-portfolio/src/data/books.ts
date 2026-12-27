// Your bookshelf. One object = one book on the shelf at /bookshelf.
//
// To add a book: copy the template below into the `books` list, fill in what you have,
// and delete the lines you don't need. Only `id`, `title`, `author` and `status` are required.
// Full walkthrough: CONTENT_GUIDE.md ("Add a book" and "Write a review").
//
//   {
//     id: 'book-title-in-kebab-case',        // used in the link: maanya.dev/bookshelf?book=<id>
//     title: 'Book Title',
//     author: 'Author Name',
//     status: 'finished',                    // 'reading' | 'finished' | 'want'
//     favorite: true,
//     rating: 4,                             // 1 to 5
//     genre: 'Fiction',
//     tags: ['tag one', 'tag two'],
//     started: 'Oct 2026',
//     finished: 'Nov 2026',
//     cover: '/books/book-title.jpg',        // image in public/books/ (optional)
//     spine: { color: 'red', height: 'tall', thickness: 'thick' },
//     review: `First paragraph.
//
//   Second paragraph. Leave a blank line between paragraphs; write as much or as little as you like.`,
//     stayedWithMe: 'A sentence or two.',
//     favoriteMoments: ['A moment', 'Another moment'],
//     recommendTo: 'Who would enjoy it.',
//     spoilers: ['favoriteMoments'],         // or true to hide every section until the reader asks
//   },

import type { BrickColor } from '../components/bricks/palette'

export type ReadingStatus = 'reading' | 'finished' | 'want'

/** Review sections that can be hidden behind a spoiler warning */
export type SpoilerSection = 'review' | 'stayedWithMe' | 'favoriteMoments'

export interface Book {
  id: string
  title: string
  author: string
  status: ReadingStatus
  favorite?: boolean
  rating?: 1 | 2 | 3 | 4 | 5
  genre?: string
  tags?: string[]
  started?: string
  finished?: string
  /** Path to an image in public/, e.g. '/books/dune.jpg' */
  cover?: string
  /** How the spine looks on the shelf. Anything left out is picked for you. */
  spine?: {
    color?: BrickColor
    height?: 'short' | 'medium' | 'tall'
    thickness?: 'thin' | 'medium' | 'thick'
  }
  /** Paragraphs separated by a blank line */
  review?: string
  stayedWithMe?: string
  favoriteMoments?: string[]
  recommendTo?: string
  /** true = every section; or list the sections that give things away */
  spoilers?: true | SpoilerSection[]
}

export const books: Book[] = [
  {
    id: 'tuesdays-with-morrie',
    title: 'Tuesdays with Morrie',
    author: 'Mitch Albom',
    status: 'reading',
    genre: 'Memoir',
    spine: { color: 'red', height: 'medium', thickness: 'medium' },
  },
  {
    id: 'of-mice-and-men',
    title: 'Of Mice and Men',
    author: 'John Steinbeck',
    status: 'finished',
    genre: 'Novella',
    spine: { color: 'yellow', height: 'short', thickness: 'thin' },
  },
  {
    id: 'yellowface',
    title: 'Yellowface',
    author: 'R. F. Kuang',
    status: 'finished',
    genre: 'Satirical fiction',
    spine: { color: 'yellow', height: 'tall', thickness: 'medium' },
  },
]
