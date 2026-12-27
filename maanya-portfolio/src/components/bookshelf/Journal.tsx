import { useState, type CSSProperties, type ReactNode, type Ref } from 'react'
import type { Book, SpoilerSection } from '../../data/books'
import { PALETTE } from '../bricks/palette'
import { STATUS_LABEL, spineColor } from './spine'

interface JournalProps {
  book: Book
  /** Slide the pages in (not on first load) */
  animate: boolean
  ref?: Ref<HTMLElement>
}

const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .filter(Boolean)

function Rating({ value }: { value: number }) {
  return (
    <p className="rating" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`rating__stud${n <= value ? ' rating__stud--on' : ''}`} aria-hidden="true" />
      ))}
      <span className="rating__text" aria-hidden="true">
        {value}/5
      </span>
    </p>
  )
}

/** Illustrated stand-in when a book has no cover image: the spine color, its title, a row of studs. */
function Cover({ book }: { book: Book }) {
  const c = PALETTE[spineColor(book)]
  if (book.cover) {
    return <img className="journal__cover journal__cover--img" src={book.cover} alt={`Cover of ${book.title}`} />
  }
  return (
    <div
      className="journal__cover"
      style={{ '--cv': c.base, '--cv-hi': c.light, '--cv-lo': c.dark, '--cv-ink': c.ink } as CSSProperties}
      aria-hidden="true"
    >
      <span className="journal__cover-title">{book.title}</span>
      <span className="journal__cover-author">{book.author}</span>
    </div>
  )
}

/** The open reading journal: details on the left page, the review on the right. */
export function Journal({ book, animate, ref }: JournalProps) {
  const [revealed, setRevealed] = useState(false)
  const c = PALETTE[spineColor(book)]

  const hidden = (s: SpoilerSection) =>
    !revealed && (book.spoilers === true || (Array.isArray(book.spoilers) && book.spoilers.includes(s)))

  const sections: { id: SpoilerSection | 'recommend'; title: string; body: ReactNode }[] = []
  if (book.review) {
    sections.push({
      id: 'review',
      title: 'Review',
      body: paragraphs(book.review).map((p, i) => <p key={i}>{p}</p>),
    })
  }
  if (book.stayedWithMe) {
    sections.push({
      id: 'stayedWithMe',
      title: 'What stayed with me',
      body: (
        <blockquote className="journal__quote">
          {paragraphs(book.stayedWithMe).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </blockquote>
      ),
    })
  }
  if (book.favoriteMoments?.length) {
    sections.push({
      id: 'favoriteMoments',
      title: 'Favorite moments',
      body: (
        <ul className="journal__moments">
          {book.favoriteMoments.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      ),
    })
  }
  if (book.recommendTo) {
    sections.push({ id: 'recommend', title: 'Who I’d recommend it to', body: <p>{book.recommendTo}</p> })
  }

  const anyHidden = sections.some((s) => s.id !== 'recommend' && hidden(s.id))

  const facts = [
    { label: 'Status', value: STATUS_LABEL[book.status] },
    { label: 'Genre', value: book.genre },
    { label: 'Started', value: book.started },
    { label: 'Finished', value: book.finished },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value))

  const emptyNote =
    book.status === 'want'
      ? 'On the to-read shelf. No review yet.'
      : book.status === 'reading'
        ? 'Still reading. Notes to come.'
        : 'Review not written yet.'

  return (
    <article
      ref={ref}
      id="journal"
      className={`journal${animate ? ' journal--animate' : ''}`}
      style={{ '--cover': c.base, '--cover-lo': c.dark, '--cover-hi': c.light } as CSSProperties}
      aria-labelledby="journal-title"
      tabIndex={-1}
    >
      <div className="journal__spread">
        <div className="journal__page journal__page--left">
          <p className="journal__label">Reading journal</p>
          <Cover book={book} />
          <h3 id="journal-title" className="journal__title">
            {book.title}
          </h3>
          <p className="journal__author">{book.author}</p>
          {book.rating && <Rating value={book.rating} />}
          {book.favorite && <p className="journal__fav">Favorite</p>}

          <dl className="journal__facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          {book.tags?.length ? (
            <ul className="journal__tags" aria-label="Tags">
              {book.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="journal__page journal__page--right">
          {sections.length === 0 && <p className="journal__empty">{emptyNote}</p>}

          {anyHidden && (
            <div className="journal__spoiler" role="note">
              <p>
                <strong>Spoiler warning.</strong> Parts of this review give away what happens in the book.
              </p>
              <button type="button" className="brick-btn brick-btn--sm" onClick={() => setRevealed(true)}>
                Show spoilers
              </button>
            </div>
          )}

          {sections.map((s) =>
            s.id !== 'recommend' && hidden(s.id) ? (
              <section key={s.id} className="journal__section journal__section--hidden" aria-label={`${s.title} (hidden: spoilers)`}>
                <h4 className="journal__heading">{s.title}</h4>
                <p className="journal__blur" aria-hidden="true">
                  Hidden until you choose to show spoilers.
                </p>
              </section>
            ) : (
              <section key={s.id} className="journal__section">
                <h4 className="journal__heading">{s.title}</h4>
                {s.body}
              </section>
            ),
          )}
        </div>
      </div>
      <span className="journal__ribbon" aria-hidden="true" />
    </article>
  )
}
