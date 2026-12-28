import { useRef, useState } from 'react'
import { books as realBooks, type Book } from '../../data/books'
import { manySampleBooks, sampleBooks } from '../../data/books.sample'
import { setQueryParam, useQueryParam } from '../../router'
import { Bookcase } from './Bookcase'
import { Journal } from './Journal'
import { SHELVES, STATUS_LABEL, bookLabel, spineVars } from './spine'
import './Bookshelf.css'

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
 * opt in to the fixtures in books.sample.ts with ?samples=1 (or ?samples=30); they never show otherwise,
 * and the production build drops them entirely (import.meta.env.DEV is false there).
 */
function useBooks(): Book[] {
  const param = useQueryParam('samples')
  if (import.meta.env.DEV && param === '1') return sampleBooks
  if (import.meta.env.DEV && param === '30') return manySampleBooks
  return realBooks
}

function defaultBook(list: Book[]) {
  return list.find((b) => b.status === 'reading') ?? list.find((b) => b.status === 'finished') ?? list[0] ?? null
}

/** My Bookshelf: the bookcase (or a plain list) beside the reading journal for the chosen book. */
export function BookshelfSection() {
  const list = useBooks()
  const bookParam = useQueryParam('book')
  const [filter, setFilter] = useState<Filter>('all')
  const [view, setView] = useState<'shelf' | 'list'>('shelf')
  // 0 = first view: the journal is already open, so it doesn't slide in
  const [picks, setPicks] = useState(0)
  const journalRef = useRef<HTMLElement>(null)

  const test = FILTERS.find((f) => f.id === filter)!.test
  const shown = list.filter(test)
  // The chosen book, if it's on the shelf right now; otherwise the one I'm reading (or the first).
  const selected = shown.find((b) => b.id === bookParam) ?? defaultBook(shown)
  // Only filters that would show something; none at all while every book is in one group.
  const filters = FILTERS.filter((f) => f.id === 'all' || list.some(f.test))
  const showFilters = filters.length > 2

  function select(id: string) {
    setPicks((n) => n + 1)
    setQueryParam('book', id)
    // On narrow screens the journal sits below the shelf: bring it into view if it's below the fold.
    const el = journalRef.current
    if (el) {
      const r = el.getBoundingClientRect()
      if (r.top > window.innerHeight - 140) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.setTimeout(() => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 80)
      }
    }
  }

  function changeFilter(next: Filter) {
    if (next === filter) return
    setFilter(next)
    const nextShown = list.filter(FILTERS.find((f) => f.id === next)!.test)
    // Keep the open book if it's still on the shelf; otherwise open the first match.
    if (selected && !nextShown.some((b) => b.id === selected.id)) {
      const first = defaultBook(nextShown)
      setPicks((n) => n + 1)
      setQueryParam('book', first?.id ?? null)
    }
  }

  const count = list.length

  return (
    <>
      {count > 0 && (
        <>
          {/* a quiet switch in the corner of the section: the shelf is the main view, the list the accessible alternative */}
          <div className="view-switch" role="group" aria-label="Layout">
            {(['shelf', 'list'] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={`view-switch__btn${view === v ? ' view-switch__btn--on' : ''}`}
                aria-pressed={view === v}
                title={v === 'shelf' ? 'Shelf view' : 'List view'}
                onClick={() => setView(v)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  {v === 'shelf' ? (
                    <path d="M2.5 2.5v9M6 4v7.5M9.5 2.5v9M13 5.5l-1.6 6M1.5 13.5h13" />
                  ) : (
                    <path d="M2 4h12M2 8h12M2 12h12" />
                  )}
                </svg>
                <span className="visually-hidden">{v === 'shelf' ? 'Shelf view' : 'List view'}</span>
              </button>
            ))}
          </div>
          {showFilters && (
            <div className="shelf-tools" role="group" aria-label="Show books">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`brick-btn brick-btn--sm ${filter === f.id ? 'brick-btn--blue' : 'brick-btn--paper'}`}
                  aria-pressed={filter === f.id}
                  onClick={() => changeFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <div className="reading-nook">
        <div className="reading-nook__shelf">
          {view === 'shelf' || count === 0 ? (
            <Bookcase books={shown} selectedId={selected?.id ?? null} onSelect={select} />
          ) : (
            <BookList books={shown} selectedId={selected?.id ?? null} onSelect={select} />
          )}
        </div>
        {selected && (
          <div className="reading-nook__journal">
            <Journal ref={journalRef} key={selected.id} book={selected} animate={picks > 0} />
          </div>
        )}
      </div>
    </>
  )
}

interface BookListProps {
  books: Book[]
  selectedId: string | null
  onSelect: (id: string) => void
}

/** Plain list alternative to the shelf, grouped the same way. */
function BookList({ books, selectedId, onSelect }: BookListProps) {
  return (
    <div className="booklist">
      {SHELVES.map((shelf) => {
        const items = books.filter((b) => b.status === shelf.status)
        if (items.length === 0) return null
        return (
          <section key={shelf.status} className="booklist__group" aria-labelledby={`list-${shelf.status}`}>
            <h4 id={`list-${shelf.status}`} className="booklist__title">
              {shelf.label}
            </h4>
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
    </div>
  )
}
