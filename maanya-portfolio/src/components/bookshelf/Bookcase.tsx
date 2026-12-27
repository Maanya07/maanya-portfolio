import { useRef, type KeyboardEvent } from 'react'
import type { Book } from '../../data/books'
import { BookStack, BrickPlant, ReadingLamp } from './decor'
import { SHELVES, bookLabel, spineVars } from './spine'

interface BookcaseProps {
  books: Book[]
  selectedId: string | null
  /** Books that don't match the current filter are pushed back and can't be picked */
  isShown: (b: Book) => boolean
  onSelect: (id: string) => void
}

/** The brick-built bookcase: one shelf per reading status, a lamp and a plant on top. */
export function Bookcase({ books, selectedId, isShown, onSelect }: BookcaseProps) {
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const empty = books.length === 0

  // Left / Right (and Home / End) move between the books you can pick, across shelves.
  function onKey(e: KeyboardEvent, id: string) {
    const order = SHELVES.flatMap((s) => books.filter((b) => b.status === s.status && isShown(b))).map((b) => b.id)
    const i = order.indexOf(id)
    const next =
      e.key === 'ArrowRight' ? order[(i + 1) % order.length]
      : e.key === 'ArrowLeft' ? order[(i - 1 + order.length) % order.length]
      : e.key === 'Home' ? order[0]
      : e.key === 'End' ? order[order.length - 1]
      : null
    if (!next) return
    e.preventDefault()
    buttons.current.get(next)?.focus()
  }

  return (
    <div className="bookcase">
      <div className="bookcase__crown" aria-hidden="true">
        <ReadingLamp className="bookcase__lamp" />
        <BrickPlant className="bookcase__plant" />
      </div>
      <div className="bookcase__top studs" />

      <div className="bookcase__body">
        {SHELVES.map((shelf, si) => {
          const onShelf = books.filter((b) => b.status === shelf.status)
          const headingId = `shelf-${shelf.status}`
          return (
            <section key={shelf.status} className="shelf" aria-labelledby={headingId}>
              <ul className="shelf__row" aria-labelledby={headingId}>
                {onShelf.map((b) => {
                  const shown = isShown(b)
                  const selected = b.id === selectedId
                  return (
                    <li key={b.id} className="shelf__slot">
                      <button
                        ref={(el) => {
                          if (el) buttons.current.set(b.id, el)
                          else buttons.current.delete(b.id)
                        }}
                        type="button"
                        className={`spine${selected ? ' spine--selected' : ''}${shown ? '' : ' spine--away'}`}
                        style={spineVars(b)}
                        aria-pressed={selected}
                        aria-controls="journal"
                        aria-label={bookLabel(b)}
                        title={`${b.title} · ${b.author}`}
                        disabled={!shown}
                        onClick={() => onSelect(b.id)}
                        onKeyDown={(e) => onKey(e, b.id)}
                      >
                        <span className="spine__title">{b.title}</span>
                        {b.favorite && <span className="spine__fav" aria-hidden="true" />}
                      </button>
                    </li>
                  )
                })}
                {/* a stack of books lying flat at the end of the middle shelf */}
                {si === 1 && !empty && (
                  <li className="shelf__decor" aria-hidden="true">
                    <BookStack className="shelf__stack" />
                  </li>
                )}
                {empty && si === 1 && (
                  <li className="shelf__note">
                    <p>
                      <strong>No books on the shelf yet.</strong>
                      Reviews will appear here as I add them.
                    </p>
                  </li>
                )}
              </ul>
              <div className="shelf__plank">
                <h3 id={headingId} className="shelf__label">
                  {shelf.label}
                  {!empty && <span>{onShelf.length}</span>}
                </h3>
              </div>
            </section>
          )
        })}
      </div>
      <div className="bookcase__base" aria-hidden="true" />
    </div>
  )
}
