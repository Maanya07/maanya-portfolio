import { forwardRef, useId, type KeyboardEvent } from 'react'
import type { BookletPage } from '../data/projects'
import './Booklet.css'

interface BookletProps {
  title: string
  pages: BookletPage[]
  /** Current page (the kit owns it so "My contributions" can jump here) */
  index: number
  /** Which way the last turn went ('none' on first open), for the page-turn slide */
  direction: 'next' | 'prev' | 'none'
  onIndexChange: (index: number) => void
}

/** Paper instruction booklet. Give the owner a `key` per project so it opens on page 1. */
export const Booklet = forwardRef<HTMLElement, BookletProps>(function Booklet(
  { title, pages, index, direction, onIndexChange },
  ref,
) {
  const headingId = useId()

  const page = pages[index]
  const last = pages.length - 1
  const mine = page.kind === 'contributions'

  function go(i: number) {
    if (i >= 0 && i <= last) onIndexChange(i)
  }

  // Left / Right arrows turn pages while focus is anywhere in the page controls.
  function onKey(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') go(index + 1)
    else if (e.key === 'ArrowLeft') go(index - 1)
    else return
    e.preventDefault()
  }

  return (
    <section ref={ref} className="booklet" aria-label={`${title} instruction booklet`} tabIndex={-1}>
      <header className="booklet__bar">
        <span className="booklet__label">Instruction booklet</span>
        <span className="booklet__title">{title}</span>
      </header>

      <div className={`booklet__page${mine ? ' booklet__page--mine' : ''}`} aria-live="polite" aria-labelledby={headingId}>
        <span className="booklet__step" aria-hidden="true">
          {index + 1}
        </span>
        <div key={index} className={direction === 'none' ? 'booklet__content' : `booklet__content booklet__content--${direction}`}>
          {mine && <p className="booklet__stamp">My part · individual work</p>}
          <h4 id={headingId} className="booklet__heading">
            <span className="visually-hidden">Step {index + 1}: </span>
            {page.title}
          </h4>
          {page.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {page.bullets && (
            <ul className="booklet__bullets">
              {page.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {page.stats && (
            <div className="booklet__stats">
              {page.statsNote && <p className="booklet__stats-note">{page.statsNote}</p>}
              <ul>
                {page.stats.map((s) => (
                  <li key={s.label}>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {page.links && page.links.some((l) => l.url) && (
            <p className="booklet__links">
              {page.links
                .filter((l) => l.url)
                .map((l) => (
                  <a key={l.label} className="brick-btn brick-btn--sm brick-btn--red" href={l.url} target="_blank" rel="noreferrer">
                    {l.label} ↗
                  </a>
                ))}
            </p>
          )}
        </div>
      </div>

      {pages.length > 1 && (
      <nav className="booklet__nav" aria-label={`${title} booklet pages`} onKeyDown={onKey}>
        <button
          type="button"
          className="brick-btn brick-btn--sm brick-btn--paper booklet__turn"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous page"
        >
          ← <span className="booklet__turn-text">Prev</span>
        </button>
        <ol className="booklet__pages">
          {pages.map((p, i) => (
            <li key={p.title}>
              <button
                type="button"
                className={`brick-btn brick-btn--sm brick-btn--square ${i === index ? 'brick-btn--blue' : 'brick-btn--paper'}${p.kind === 'contributions' ? ' booklet__dot--mine' : ''}`}
                aria-current={i === index ? 'step' : undefined}
                aria-label={`Page ${i + 1}: ${p.title}`}
                title={p.title}
                onClick={() => go(i)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="brick-btn brick-btn--sm brick-btn--paper booklet__turn"
          onClick={() => go(index + 1)}
          disabled={index === last}
          aria-label="Next page"
        >
          <span className="booklet__turn-text">Next</span> →
        </button>
      </nav>
      )}
    </section>
  )
})
