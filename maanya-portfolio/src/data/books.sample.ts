// SAMPLE FIXTURES: NOT REAL BOOKS OR REVIEWS.
// Test data for the bookshelf. They appear only when you open /beyond-the-bricks?samples=1 in
// `npm run dev`, and are never included in the production build
// (see src/interests/bookshelf/BookshelfSection.tsx).

import type { Book } from './books'

const lorem =
  'Sample review text. This paragraph is placeholder copy used to check how a short review sits on the journal page.'

export const sampleBooks: Book[] = [
  {
    id: 'sample-currently-reading',
    title: 'Sample Book One',
    author: 'Placeholder Author',
    status: 'reading',
    genres: ['Sample genre'],
    started: 'Dec 2026',
    tags: ['sample', 'fixture'],
    spine: { color: 'blue', height: 'tall', thickness: 'thick' },
  },
  {
    id: 'sample-reading-two',
    title: 'Fixture Volume Two',
    author: 'Test Writer',
    status: 'reading',
    started: 'Nov 2026',
    spine: { color: 'orange', height: 'medium' },
  },
  {
    id: 'sample-long-review',
    title: 'Long Review Test',
    author: 'Placeholder Author',
    status: 'finished',
    favorite: true,
    rating: 5,
    genres: ['Sample genre', 'Second genre'],
    started: 'Sep 2026',
    finished: 'Oct 2026',
    tags: ['long review', 'favorite', 'fixture'],
    spine: { color: 'red', height: 'tall', thickness: 'thick' },
    review: [lorem, lorem, lorem, lorem, lorem].join('\n\n'),
    stayedWithMe: 'Sample text for the "What stayed with me" section.',
    questioned: 'Sample text for the "What I questioned" section.',
    favoriteMoments: ['Sample moment one', 'Sample moment two', 'Sample moment three'],
    recommendTo: 'Sample text for the recommendation section.',
    spoilers: ['favoriteMoments'],
  },
  {
    id: 'sample-short-review',
    title: 'Short Review Test',
    author: 'Test Writer',
    status: 'finished',
    rating: 3,
    finished: 'Aug 2026',
    spine: { color: 'green', height: 'short' },
    review: lorem,
  },
  {
    id: 'sample-no-review',
    title: 'No Review Yet',
    author: 'Placeholder Author',
    status: 'finished',
    rating: 4,
    finished: 'Jul 2026',
    spine: { color: 'yellow', thickness: 'thin' },
  },
  {
    id: 'sample-spoilers',
    title: 'Spoiler Test',
    author: 'Test Writer',
    status: 'finished',
    favorite: true,
    rating: 4,
    finished: 'Jun 2026',
    spine: { color: 'darkGray', height: 'medium', thickness: 'thick', lettering: 'heavy', detail: 'rules', accent: 'yellow' },
    review: lorem,
    stayedWithMe: 'Placeholder spoiler text.',
    spoilers: true,
  },
  {
    id: 'sample-cover-fallback',
    title: 'A Much Longer Sample Title To Test Wrapping',
    author: 'Placeholder Author',
    status: 'finished',
    rating: 2,
    finished: 'May 2026',
    spine: { color: 'sky', height: 'tall', lettering: 'serif', detail: 'hills', accent: 'green' },
    review: lorem,
  },
  { id: 'sample-want-1', title: 'To Read Sample', author: 'Test Writer', status: 'want', spine: { color: 'tan' } },
  { id: 'sample-want-2', title: 'Another Fixture', author: 'Placeholder Author', status: 'want', spine: { color: 'brown', thickness: 'thick' } },
  { id: 'sample-want-3', title: 'Third Sample', author: 'Test Writer', status: 'want', favorite: true },
]

/** 30 generated fixtures for checking how the shelf wraps (`?samples=30`). */
const COLORS = ['red', 'blue', 'yellow', 'green', 'sandGreen', 'orange', 'sky', 'darkGray', 'tan', 'brown'] as const
const HEIGHTS = ['short', 'medium', 'tall'] as const
const WIDTHS = ['thin', 'medium', 'thick', 'medium'] as const
// marked pure so the production build can drop it along with the other fixtures
export const manySampleBooks: Book[] = /* @__PURE__ */ Array.from({ length: 30 }, (_, i) => ({
  id: `sample-many-${i + 1}`,
  title: `Sample ${i + 1}`,
  author: 'Placeholder Author',
  status: i === 0 ? 'reading' : i % 7 === 6 ? 'want' : 'finished',
  spine: { color: COLORS[i % COLORS.length], height: HEIGHTS[(i * 5) % 3], thickness: WIDTHS[(i * 3) % 4] },
}))
