import { useRef, useState } from 'react'
import { books as realBooks, type Book } from '../data/books'
import { sampleBooks } from '../data/books.sample'
import { Panel } from '../components/Panel'
import { Bookcase } from '../components/bookshelf/Bookcase'
import { SHELVES, STATUS_LABEL, bookLabel, spineVars } from '../components/bookshelf/spine'
import { Journal } from '../components/bookshelf/Journal'
import { setQueryParam, useQueryParam } from '../router'
import '../components/bookshelf/Bookshelf.css'

type Filter = 'all' | 'reading' | 'finished' | 'favorites' | 'want'

const FILTERS: { id: Filter; label: string; test: (b: Book) => boolean }[] = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'reading', label: 'Currently reading', test: (b) => b.status === 'reading' },
  { id: 'finished', label: 'Finished', test: (b) => b.status === 'finished' },
  { id: 'favorites', label: 'Favorites', test: (b) => Boolean(b.favorite) },
  { id: 'want', label: 'Want to read', test: (b) => b.status === 'want' },
]

/**
 * Books come from src/data/books.ts only. For testing the shelf in `npm run dev` you can
 * opt in to the fixtures in books.sample.ts with ?samples=1; they never show otherwise,
 * and the production build drops them entirely (import.meta.env.DEV is false there).
 */
function useBooks(): Book[] {
  const param = useQueryParam('samples')
  if (import.meta.env.DEV && param === '1') return sampleBooks
  return realBooks
}

function defaultBook(list: Book[]) {
  return list.find((b) => b.status === 'reading') ?? list.find((b) => b.status === 'finished') ?? list[0] ?? null
}

export function Bookshelf() {
  const list = useBooks()
  const bookParam = useQueryParam('book')
  const [filter, setFilter] = useState<Filter>('all')
  const [view, setView] = useState<'shelf' | 'list'>('shelf')
  // 0 = first view: the journal is already open, so it doesn't slide in
  const [picks, setPicks] = useState(0)
  const journalRef = useRef<HTMLElement>(null)

  const selected = list.find((b) => b.id === bookParam) ?? defaultBook(list)
  const test = FILTERS.find((f) => f.id === filter)!.test

  function select(id: string) {
    setPicks((n) => n + 1)
    setQueryParam('book', id)
    // Bring the journal into view if it's below the fold.
    const el = journalRef.current
    if (el) {
      const r = el.getBoundingClientRect()
      if (r.top > window.innerHeight - 140) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.setTimeout(() => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 80)
      }
    }
  }

  const count = list.length

  return (
    <Panel
      id="bookshelf"
      label="Bookshelf"
      meta={<span>Reading journal{count > 0 && ` · ${count} ${count === 1 ? 'book' : 'books'}`}</span>}
    >
      <p className="lede">
        What I’m reading, what I’ve finished and what’s next.
        {count > 0 && ' Pull a book off the shelf to open my notes on it.'}
      </p>

      {count > 0 && (
        <div className="shelf-tools">
          <div className="shelf-tools__group" role="group" aria-label="Show books">
            {FILTERS.map((f) => {
              const n = list.filter(f.test).length
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`brick-btn brick-btn--sm ${filter === f.id ? 'brick-btn--blue' : 'brick-btn--paper'}`}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                  {f.id !== 'all' && <span className="shelf-tools__count">{n}</span>}
                </button>
              )
            })}
          </div>
          <div className="shelf-tools__group" role="group" aria-label="Layout">
            {(['shelf', 'list'] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={`brick-btn brick-btn--sm ${view === v ? 'brick-btn--blue' : 'brick-btn--paper'}`}
                aria-pressed={view === v}
                onClick={() => setView(v)}
              >
                {v === 'shelf' ? 'Shelf view' : 'List view'}
              </button>
            ))}
          </div>
        </div>
      )}

      {view === 'shelf' || count === 0 ? (
        <Bookcase books={list} selectedId={selected?.id ?? null} isShown={test} onSelect={select} />
      ) : (
        <BookList books={list} selectedId={selected?.id ?? null} isShown={test} onSelect={select} />
      )}

      {selected && <Journal ref={journalRef} key={selected.id} book={selected} animate={picks > 0} />}
    </Panel>
  )
}

interface BookListProps {
  books: Book[]
  selectedId: string | null
  isShown: (b: Book) => boolean
  onSelect: (id: string) => void
}

/** Plain list alternative to the shelf, grouped the same way. */
function BookList({ books, selectedId, isShown, onSelect }: BookListProps) {
  return (
    <div className="booklist">
      {SHELVES.map((shelf) => {
        const items = books.filter((b) => b.status === shelf.status && isShown(b))
        if (items.length === 0) return null
        return (
          <section key={shelf.status} className="booklist__group" aria-labelledby={`list-${shelf.status}`}>
            <h3 id={`list-${shelf.status}`} className="booklist__title">
              {shelf.label}
            </h3>
            <ul>
              {items.map((b) => (
                <li key={b.id}>
                  <button
                    type="button"
                    className={`booklist__item${b.id === selectedId ? ' booklist__item--on' : ''}`}
                    aria-pressed={b.id === selectedId}
                    aria-controls="journal"
                    aria-label={bookLabel(b)}
                    onClick={() => onSelect(b.id)}
                  >
                    <span className="booklist__swatch" style={spineVars(b)} aria-hidden="true" />
                    <span className="booklist__text">
                      <span className="booklist__name">{b.title}</span>
                      <span className="booklist__author">{b.author}</span>
                    </span>
                    <span className="booklist__meta" aria-hidden="true">
                      {b.favorite && <span className="booklist__fav">Favorite</span>}
                      {b.rating ? `${b.rating}/5` : STATUS_LABEL[b.status]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      {books.filter(isShown).length === 0 && <p className="booklist__none">No books match this filter yet.</p>}
    </div>
  )
}
