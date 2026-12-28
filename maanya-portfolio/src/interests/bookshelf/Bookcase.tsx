import { useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import type { Book } from '../../data/books'
import { Bookend, BrickPlant, ReadingLamp } from './decor'
import { bookLabel, spineDesign, spineVars } from './spine'

interface BookcaseProps {
  /** The books to show, in shelf order (already filtered) */
  books: Book[]
  selectedId: string | null
  onSelect: (id: string) => void
}

const BOOKEND = 'bookend'

/**
 * A compact brick-built bookcase: every book stands together on one shelf, with a bookend at the end.
 * The case is only as wide as the books need; when they outgrow it, another shelf appears below.
 * When the filter changes, the books that stay slide to their new places.
 */
export function Bookcase({ books, selectedId, onSelect }: BookcaseProps) {
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const slots = useRef(new Map<string, HTMLElement>())
  const shelfRef = useRef<HTMLUListElement>(null)
  const lastRects = useRef(new Map<string, { x: number; y: number }>())
  const order = books.map((b) => b.id).join('|')

  // Positions relative to the shelf, so scrolling the page doesn't count as movement.
  function measure() {
    const shelf = shelfRef.current
    const rects = new Map<string, { x: number; y: number }>()
    if (!shelf) return rects
    const origin = shelf.getBoundingClientRect()
    slots.current.forEach((el, id) => {
      const r = el.getBoundingClientRect()
      rects.set(id, { x: r.left - origin.left, y: r.top - origin.top })
    })
    return rects
  }

  // Slide books from where they were to where they are now (and fade in any that reappear).
  useLayoutEffect(() => {
    const before = lastRects.current
    const after = measure()
    lastRects.current = after
    if (before.size === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    after.forEach((to, id) => {
      const el = slots.current.get(id)
      const from = before.get(id)
      if (!el) return
      if (from) {
        const dx = from.x - to.x
        const dy = from.y - to.y
        if (dx || dy) {
          el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], {
            duration: 340,
            easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)',
          })
        }
      } else {
        el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], {
          duration: 280,
          easing: 'ease-out',
        })
      }
    })
  }, [order])

  // Keep the remembered positions current when the shelf reflows (window resized).
  useLayoutEffect(() => {
    const shelf = shelfRef.current
    if (!shelf) return
    const ro = new ResizeObserver(() => {
      lastRects.current = measure()
    })
    ro.observe(shelf)
    return () => ro.disconnect()
  }, [])

  // Left / Right (and Home / End) move between the books on the shelf.
  function onKey(e: KeyboardEvent, id: string) {
    const ids = books.map((b) => b.id)
    const i = ids.indexOf(id)
    const next =
      e.key === 'ArrowRight' ? ids[(i + 1) % ids.length]
      : e.key === 'ArrowLeft' ? ids[(i - 1 + ids.length) % ids.length]
      : e.key === 'Home' ? ids[0]
      : e.key === 'End' ? ids[ids.length - 1]
      : null
    if (!next) return
    e.preventDefault()
    buttons.current.get(next)?.focus()
  }

  const slotRef = (id: string) => (el: HTMLElement | null) => {
    if (el) slots.current.set(id, el)
    else slots.current.delete(id)
  }

  return (
    <div className="bookcase">
      <div className="bookcase__crown" aria-hidden="true">
        <ReadingLamp className="bookcase__lamp" />
        <BrickPlant className="bookcase__plant" />
      </div>
      <div className="bookcase__top studs" />

      <div className="bookcase__body">
        <ul ref={shelfRef} className="shelf" aria-label="Books">
          {books.map((b) => {
            const selected = b.id === selectedId
            return (
              <li key={b.id} ref={slotRef(b.id)} className="shelf__slot">
                <button
                  ref={(el) => {
                    if (el) buttons.current.set(b.id, el)
                    else buttons.current.delete(b.id)
                  }}
                  type="button"
                  className={`spine ${spineDesign(b, 'spine')}${selected ? ' spine--selected' : ''}`}
                  style={spineVars(b)}
                  aria-pressed={selected}
                  aria-controls="journal"
                  aria-label={bookLabel(b)}
                  title={`${b.title} · ${b.author}`}
                  onClick={() => onSelect(b.id)}
                  onKeyDown={(e) => onKey(e, b.id)}
                >
                  {/* the book I'm reading has a bookmark ribbon peeking out of the top */}
                  {b.status === 'reading' && <span className="spine__ribbon" aria-hidden="true" />}
                  <span className="spine__title">{b.title}</span>
                  {b.favorite && <span className="spine__fav" aria-hidden="true" />}
                </button>
              </li>
            )
          })}
          {books.length === 0 && (
            <li className="shelf__note">
              <p>No books on the shelf yet.</p>
            </li>
          )}
          <li ref={slotRef(BOOKEND)} className="shelf__bookend" aria-hidden="true">
            <Bookend className="bookend" />
          </li>
        </ul>
      </div>
      <div className="bookcase__base" aria-hidden="true" />
    </div>
  )
}
