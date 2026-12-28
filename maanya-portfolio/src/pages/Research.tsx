import { Fragment, useRef, useState, type CSSProperties, type KeyboardEvent, type Ref } from 'react'
import { research, type ResearchMaterial, type ResearchPerson, type ResearchProject } from '../data/research'
import { Panel } from '../components/Panel'
import { PALETTE } from '../components/bricks/palette'
import { SceneArt } from '../components/bricks/scenes'
import { setQueryParam, useQueryParam } from '../router'
import './Research.css'

const folderVars = (r: ResearchProject) => {
  const c = PALETTE[r.folder ?? 'tan']
  return { '--tab': c.base, '--tab-hi': c.light, '--tab-lo': c.dark, '--tab-ink': c.ink } as CSSProperties
}

/** Research: a brick desk, a filing tray of folders, and the open research file. */
export function Research() {
  const param = useQueryParam('project')
  const fromUrl = research.find((r) => r.id === param)
  const [openId, setOpenId] = useState<string | null>(fromUrl?.id ?? research[0]?.id ?? null)
  // 0 = first view: the file is already open, so skip the opening slide
  const [opens, setOpens] = useState(0)
  const folderButtons = useRef<(HTMLButtonElement | null)[]>([])
  const fileRef = useRef<HTMLElement>(null)
  const open = research.find((r) => r.id === openId) ?? null

  function openFolder(id: string) {
    if (id !== openId) setOpens((n) => n + 1)
    setOpenId(id)
    setQueryParam('project', research.length > 1 ? id : null)
    if (window.matchMedia('(max-width: 900px)').matches) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.setTimeout(() => fileRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60)
    }
  }

  function onKey(e: KeyboardEvent, i: number) {
    const last = research.length - 1
    const next =
      e.key === 'ArrowDown' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowUp' ? (i === 0 ? last : i - 1)
      : null
    if (next === null) return
    e.preventDefault()
    folderButtons.current[next]?.focus()
  }

  const count = research.length

  return (
    <Panel id="research" label="Research">
      {/* with a single study its file is already open below, so the instruction only appears once there's a choice */}
      {count > 1 && (
        <p className="lede">Each study I’ve worked on has its own folder. Select one to open the research file.</p>
      )}

      <div className="lab">
        <figure className="lab__desk">
          <SceneArt
            scene="researchDesk"
            label="Brick research desk with a monitor charting a market price dipping below net asset value and meeting it again, a notebook on a manila folder, a magnifying glass and a pencil cup"
          />
        </figure>

        <div className="filing">
          <p className="filing__label" id="filing-label">
            Filing tray
          </p>
          {count === 0 ? (
            <p className="filing__empty">No folders filed yet.</p>
          ) : (
            <ul className="filing__folders" aria-labelledby="filing-label">
              {research.map((r, i) => {
                const isOpen = r.id === openId
                return (
                  <li key={r.id}>
                    <button
                      ref={(el) => {
                        folderButtons.current[i] = el
                      }}
                      type="button"
                      className={`folder${isOpen ? ' folder--open' : ''}`}
                      style={folderVars(r)}
                      aria-expanded={isOpen}
                      aria-controls="research-file"
                      onClick={() => openFolder(r.id)}
                      onKeyDown={(e) => onKey(e, i)}
                    >
                      <span className="folder__tab">R{String(i + 1).padStart(2, '0')}</span>
                      <span className="folder__body">
                        <span className="folder__title">{r.title}</span>
                        {r.timeline && <span className="folder__meta">{r.timeline}</span>}
                        {!isOpen && (
                          <span className="folder__hint" aria-hidden="true">
                            Open folder
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>

      {open && <ResearchFile ref={fileRef} key={open.id} project={open} animate={opens > 0} />}
    </Panel>
  )
}

function PersonName({ person }: { person: ResearchPerson }) {
  return person.profileUrl ? (
    <a href={person.profileUrl} target="_blank" rel="noreferrer">
      {person.name}
    </a>
  ) : (
    <>{person.name}</>
  )
}

/** Academic author line: every name set the same way, joined with commas and a final "&". */
function Byline({ authors }: { authors: ResearchPerson[] }) {
  if (!authors.length) return null
  return (
    <p className="rfile__byline">
      <span className="visually-hidden">{authors.length > 1 ? 'Authors: ' : 'Author: '}</span>
      {authors.map((a, i) => (
        <Fragment key={a.name}>
          {i > 0 && <span className="rfile__byline-sep">{i === authors.length - 1 ? ' & ' : ', '}</span>}
          <span className="rfile__author">
            <PersonName person={a} />
          </span>
        </Fragment>
      ))}
    </p>
  )
}

function People({ title, people }: { title: string; people?: ResearchPerson[] }) {
  if (!people?.length) return null
  return (
    <div className="rfile__block">
      <h4 className="rfile__label">{title}</h4>
      <ul className="rfile__people">
        {people.map((p) => (
          <li key={p.name}>
            <PersonName person={p} />
            {p.role && <span> · {p.role}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

const MATERIAL_STYLE: Record<ResearchMaterial['kind'], { cls: string; glyph: string }> = {
  code: { cls: 'brick-btn--blue', glyph: '</>' },
  paper: { cls: '', glyph: '▤' },
  document: { cls: 'brick-btn--paper', glyph: '▤' },
}

function Chips({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null
  return (
    <div className="callout callout--tight">
      <h4 className="callout__title">{title}</h4>
      <ul className="chips">
        {items.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </div>
  )
}

interface ResearchFileProps {
  project: ResearchProject
  animate: boolean
  ref?: Ref<HTMLElement>
}

/** The open research file: a paper sheet on a manila folder. Renders only the fields that are filled in. */
function ResearchFile({ project: r, animate, ref }: ResearchFileProps) {
  // the finished paper, when there is one, leads the row
  const materials = [...(r.materials ?? [])].sort((a, b) => Number(b.kind === 'paper') - Number(a.kind === 'paper'))
  const facts = [{ label: 'Timeline', value: r.timeline }].filter(
    (f): f is { label: string; value: string } => Boolean(f.value),
  )
  const hasSide =
    facts.length > 0 ||
    Boolean(r.contributions?.bullets.length || r.advisors?.length || r.areas?.length || r.tools?.length)
  const collaborative = r.authors.length > 1

  return (
    <article
      ref={ref}
      id="research-file"
      className={`rfile${animate ? ' rfile--animate' : ''}`}
      style={folderVars(r)}
      aria-labelledby="research-file-title"
    >
      <div className="rfile__folder">
        <span className="rfile__tab" aria-hidden="true">
          Research file
        </span>
        <div className="rfile__sheet">
          <header className="rfile__head">
            <div>
              {collaborative && <p className="rfile__kicker">Collaborative research</p>}
              <h3 id="research-file-title" className="rfile__title">
                {r.title}
              </h3>
              {r.subtitle && <p className="rfile__subtitle">{r.subtitle}</p>}
              <Byline authors={r.authors} />
              <p className="rfile__affiliation">{r.affiliation}</p>
            </div>
            <p className="rfile__stamp">{r.status}</p>
          </header>

          {materials.length > 0 && (
            <section className="rfile__materials" aria-labelledby="rm-label">
              <h4 id="rm-label" className="rfile__label">
                Research materials
              </h4>
              <ul>
                {materials.map((m) => (
                  <li key={m.url}>
                    <a className={`brick-btn ${MATERIAL_STYLE[m.kind].cls}`} href={m.url} target="_blank" rel="noreferrer">
                      <span className="brick-btn__glyph" aria-hidden="true">
                        {MATERIAL_STYLE[m.kind].glyph}
                      </span>
                      <span className="brick-btn__text">
                        <span className="brick-btn__label">{m.label}</span>
                        {m.detail && <span className="brick-btn__detail">{m.detail}</span>}
                      </span>
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className={hasSide ? 'rfile__grid' : 'rfile__grid rfile__grid--single'}>
            <div className="rfile__main">
              {r.question && (
                <section className="rfile__question" aria-labelledby="rq-label">
                  <h4 id="rq-label" className="rfile__label">
                    Research question
                  </h4>
                  <p>{r.question}</p>
                </section>
              )}

              {r.abstract?.length ? (
                <section className="rfile__block">
                  <h4 className="rfile__label">Abstract</h4>
                  {r.abstract.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </section>
              ) : null}

              {r.sections?.map((sec) =>
                sec.paragraphs?.length || sec.bullets?.length ? (
                  <section key={sec.title} className="rfile__block">
                    <h4 className="rfile__label">{sec.title}</h4>
                    {sec.note && <p className="rfile__note">{sec.note}</p>}
                    {sec.paragraphs?.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    {sec.bullets?.length ? (
                      <ul className="rfile__bullets">
                        {sec.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ) : null,
              )}

              {r.publications?.length ? (
                <section className="rfile__block">
                  <h4 className="rfile__label">Publications</h4>
                  <ul className="rfile__list">
                    {r.publications.map((p) => (
                      <li key={p.citation}>
                        {p.url ? (
                          <a href={p.url} target="_blank" rel="noreferrer">
                            {p.citation}
                          </a>
                        ) : (
                          p.citation
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {r.presentations?.length ? (
                <section className="rfile__block">
                  <h4 className="rfile__label">Presentations</h4>
                  <ul className="rfile__list">
                    {r.presentations.map((p) => (
                      <li key={p.title}>
                        {p.url ? (
                          <a href={p.url} target="_blank" rel="noreferrer">
                            {p.title}
                          </a>
                        ) : (
                          p.title
                        )}
                        {[p.venue, p.date].filter(Boolean).length > 0 && (
                          <span> · {[p.venue, p.date].filter(Boolean).join(', ')}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            {hasSide && (
              <aside className="rfile__side" aria-label="Study details">
                {facts.length > 0 && (
                  <dl className="rfile__facts">
                    {facts.map((f) => (
                      <div key={f.label}>
                        <dt>{f.label}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {r.contributions?.bullets.length ? (
                  <section className="rfile__mine" aria-labelledby="rmine-label">
                    <h4 id="rmine-label" className="rfile__label">
                      My contributions
                    </h4>
                    {r.contributions.paragraphs?.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                    <ul className="rfile__bullets">
                      {r.contributions.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </section>
                ) : null}
                <People title="Faculty advisors" people={r.advisors} />
                <Chips title="Research areas" items={r.areas} />
                <Chips title="Tools used" items={r.tools} />
              </aside>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
