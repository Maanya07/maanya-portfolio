import { useRef, useState, type CSSProperties } from 'react'
import type { BookletPage, Project } from '../data/projects'
import { PALETTE } from './bricks/palette'
import { SceneArt } from './bricks/scenes'
import { Booklet } from './Booklet'
import './Kit.css'

interface KitProps {
  project: Project
  /** play the reveal animation (only after a slot is pressed) */
  animate: boolean
}

type Turn = { index: number; direction: 'next' | 'prev' | 'none' }

/** A page with nothing to show is left out of the booklet entirely. */
const hasContent = (p: BookletPage) =>
  p.paragraphs.length > 0 || Boolean(p.bullets?.length) || Boolean(p.stats?.length) || Boolean(p.links?.some((l) => l.url))

export function Kit({ project, animate }: KitProps) {
  const c = PALETTE[project.boxColor]
  const boxStyle = { '--box': c.base, '--box-dark': c.dark, '--box-ink': c.ink } as CSSProperties
  const headingId = `kit-${project.id}`
  const pages = project.booklet.filter(hasContent)
  const hasBooklet = pages.length > 0
  // Only links with a real destination become buttons; a private repository gets a quiet note.
  const links = project.links.filter((l) => l.url || l.private)

  // The booklet's page lives here so "My contributions" can open it at the right page.
  const [turn, setTurn] = useState<Turn>({ index: 0, direction: 'none' })
  const bookletRef = useRef<HTMLElement>(null)
  const contributionsPage = pages.findIndex((p) => p.kind === 'contributions')

  function turnTo(index: number) {
    setTurn((t) => ({ index, direction: index === t.index ? t.direction : index > t.index ? 'next' : 'prev' }))
  }

  function openContributions() {
    turnTo(contributionsPage)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    bookletRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' })
    bookletRef.current?.focus({ preventScroll: true })
  }

  const facts = [
    { label: 'Team', value: project.team },
    { label: 'Course', value: project.affiliation },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value))

  return (
    <article className={`kit${animate ? ' kit--animate' : ''}`} aria-labelledby={headingId}>
      <div className="kit__top">
        <figure className="boxart" style={boxStyle}>
          <div className="boxart__band">
            <span className="boxart__code">{project.slot}</span>
            <span className="boxart__name">{project.name}</span>
          </div>
          <div className="boxart__stage">
            <SceneArt scene={project.scene} label={project.sceneLabel} />
          </div>
          {(project.period || project.tech.length > 0) && (
            <figcaption className="boxart__foot">
              <span>{project.period}</span>
              {project.tech.length > 0 && <span>{project.tech.length} parts</span>}
            </figcaption>
          )}
        </figure>

        <div className="kit__info">
          <p className="kit__kicker">Kit {project.slot}{project.location ? ` · ${project.location}` : ''}</p>
          <h3 id={headingId} className="kit__name">{project.name}</h3>
          {project.subtitle && <p className="kit__subtitle">{project.subtitle}</p>}

          {facts.length > 0 && (
            <dl className="kit__facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {project.summary && <p className="kit__summary">{project.summary}</p>}

          {project.tech.length > 0 && (
            <div className="callout callout--tight">
              <p className="callout__title">Parts used</p>
              <ul className="chips">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          {(links.length > 0 || contributionsPage >= 0) && (
            <ul className="kit__links">
              {contributionsPage >= 0 && (
                <li>
                  <button type="button" className="brick-btn brick-btn--sm" onClick={openContributions}>
                    My contributions
                  </button>
                </li>
              )}
              {links.map((l) => (
                <li key={l.label}>
                  {l.url ? (
                    <a className="brick-btn brick-btn--sm brick-btn--blue" href={l.url} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ) : (
                    <span className="kit__note">{l.label}: private repository</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {hasBooklet && (
        <Booklet
          ref={bookletRef}
          title={project.name}
          pages={pages}
          index={turn.index}
          direction={turn.direction}
          onIndexChange={turnTo}
        />
      )}
    </article>
  )
}
