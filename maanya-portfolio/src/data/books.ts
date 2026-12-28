// My Bookshelf, the first section of Beyond the Bricks (/beyond-the-bricks).
// One object = one book on the shelf.
//
// To add a book: copy the template below into the `books` list, fill in what you have,
// and delete the lines you don't need. Only `id`, `title`, `author` and `status` are required;
// anything you leave out is simply not shown.
// Full walkthrough: CONTENT_GUIDE.md ("Add a book" and "Write a review").
//
//   {
//     id: 'book-title-in-kebab-case',        // the book's link: maanya.dev/beyond-the-bricks?book=<id>
//     title: 'Book Title',
//     author: 'Author Name',
//     status: 'finished',                    // 'reading' | 'finished' | 'want'
//     genres: ['Genre', 'Another genre'],
//     rating: 4,                             // 1 to 5
//     review: `First paragraph.
//
//   Second paragraph. Leave a blank line between paragraphs; write as much or as little as you like.`,
//     stayedWithMe: 'What stayed with me.',
//     questioned: 'What I questioned.',
//     recommendTo: 'Who I would recommend it to.',
//     spoilers: ['questioned'],              // sections that give the plot away, or true for all of them
//     favorite: true,
//     started: 'Oct 2026',
//     finished: 'Nov 2026',
//     cover: '/books/book-title.jpg',        // image in public/books/ (optional)
//     spine: {
//       color: 'red',                        // any color in components/bricks/palette.ts
//       height: 'medium',                    // 'short' | 'medium' | 'tall'
//       thickness: 'medium',                 // 'thin' | 'medium' | 'thick'
//       lettering: 'serif',                  // 'sans' | 'serif' | 'heavy' (bold capitals)
//       ink: 'white',                        // title color
//       detail: 'rules',                     // 'bands' | 'rules' | 'hills' | 'plain'
//       accent: 'tan',                       // color of the detail
//     },
//   },

import type { BrickColor } from '../components/bricks/palette'

export type ReadingStatus = 'reading' | 'finished' | 'want'

/** Review sections that can be hidden behind a spoiler warning */
export type SpoilerSection = 'review' | 'stayedWithMe' | 'questioned' | 'favoriteMoments'

export interface Book {
  id: string
  title: string
  author: string
  status: ReadingStatus
  genres?: string[]
  /** Your rating, 1 to 5 */
  rating?: 1 | 2 | 3 | 4 | 5
  /** Paragraphs separated by a blank line */
  review?: string
  stayedWithMe?: string
  questioned?: string
  recommendTo?: string
  favoriteMoments?: string[]
  /** true = every section; or list the sections that give things away */
  spoilers?: true | SpoilerSection[]
  /** Wears a gold stud on the shelf */
  favorite?: boolean
  tags?: string[]
  started?: string
  finished?: string
  /** Path to an image in public/, e.g. '/books/dune.jpg'. Without one, the journal draws a cover from the spine. */
  cover?: string
  /** How the spine looks on the shelf. Anything left out is picked for you. */
  spine?: {
    color?: BrickColor
    height?: 'short' | 'medium' | 'tall'
    thickness?: 'thin' | 'medium' | 'thick'
    /** Title lettering: 'sans' (default), 'serif' (classic) or 'heavy' (bold capitals) */
    lettering?: 'sans' | 'serif' | 'heavy'
    /** Title color; defaults to the readable color for the spine */
    ink?: BrickColor
    /** Printed detail: 'bands' (default, a band at head and foot), 'rules' (fine double lines), 'hills' (a landscape at the foot) or 'plain' */
    detail?: 'bands' | 'rules' | 'hills' | 'plain'
    /** Color of the printed detail */
    accent?: BrickColor
  }
}

export const books: Book[] = [
  {
    id: 'tuesdays-with-morrie',
    title: 'Tuesdays with Morrie',
    author: 'Mitch Albom',
    status: 'reading',
    genres: ['Memoir', 'Philosophy'],
    // red with cream serif lettering and fine rules, like a classic memoir hardcover
    spine: { color: 'red', height: 'medium', thickness: 'medium', lettering: 'serif', ink: 'white', detail: 'rules', accent: 'white' },
  },
  {
    id: 'of-mice-and-men',
    title: 'Of Mice and Men',
    author: 'John Steinbeck',
    status: 'finished',
    genres: ['Literary Fiction', 'Classics'],
    // sage with the "golden foothill slopes" of the opening page at the foot
    spine: { color: 'sandGreen', height: 'tall', thickness: 'thin', lettering: 'serif', detail: 'hills', accent: 'tan' },
  },
  {
    id: 'yellowface',
    title: 'Yellowface',
    author: 'R. F. Kuang',
    status: 'finished',
    genres: ['Contemporary Fiction', 'Satire'],
    // mustard with heavy black capitals, like the cover
    spine: { color: 'yellow', height: 'tall', thickness: 'medium', lettering: 'heavy', ink: 'black', detail: 'plain' },
  },
]
