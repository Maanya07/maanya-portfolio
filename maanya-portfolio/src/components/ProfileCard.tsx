import type { ReactNode } from 'react'
import { profile } from '../data/profile'
import { Brick } from './bricks/Brick'
import { Minifig } from './Minifig'
import { Panel } from './Panel'

const { education: edu, links } = profile

// read in pairs: two columns, three rows (one column on narrow screens)
const rows = [
  { label: 'University', value: edu.school },
  { label: 'Degree', value: edu.degree },
  { label: 'Concentration', value: edu.concentration },
  { label: 'Minor', value: edu.minor },
  { label: 'Graduation', value: edu.graduation },
  { label: 'Location', value: edu.location },
]

/** Small line icons for the link buttons; GitHub and LinkedIn use their own marks. */
const ICONS: Record<string, ReactNode> = {
  resume: (
    <svg className="brick-btn__icon brick-btn__icon--line" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5.5 2.5h6l4 4V17a.5.5 0 0 1-.5.5H5.5A.5.5 0 0 1 5 17V3a.5.5 0 0 1 .5-.5Z" />
      <path d="M11.5 2.5v4h4M8 10.5h4.5M8 13.5h4.5" />
    </svg>
  ),
  github: (
    <svg className="brick-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  ),
  linkedin: (
    <svg className="brick-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  ),
  email: (
    <svg className="brick-btn__icon brick-btn__icon--line" viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </svg>
  ),
}

const linkBricks = [
  { key: 'resume', label: 'Résumé', srHint: ' (PDF)', href: links.resume, color: 'red', external: true },
  { key: 'github', label: 'GitHub', href: links.github, color: 'blue', external: true },
  { key: 'linkedin', label: 'LinkedIn', href: links.linkedin, color: 'blue', external: true },
  { key: 'email', label: 'Email', srHint: `: ${links.email}`, href: `mailto:${links.email}`, color: 'blue', external: false },
]

export function ProfileCard() {
  return (
    <Panel tone="yellow" className="profile" labelledBy="profile-name">
      <div className="profile__body">
        <div className="profile__main">
          <h1 id="profile-name" className="profile__name">
            {profile.name}
          </h1>
          <p className="profile__intro">{profile.intro}</p>

          <dl className="spec">
            {rows.map((r) => (
              <div key={r.label} className="spec__row">
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="portrait">
          <div className="portrait__disc">
            <Minifig
              className="portrait__fig"
              {...profile.minifig}
              label={`Brick minifigure portrait of ${profile.name}`}
            />
            <svg className="portrait__stand" viewBox="0 -6 80 15" aria-hidden="true">
              <Brick x={0} y={0} w={4} h={1} c="darkGray" />
            </svg>
          </div>
        </figure>
      </div>

      <ul className="linkbar" aria-label="Links">
        {linkBricks.map((l) => (
          <li key={l.key}>
            <a
              className={`brick-btn brick-btn--${l.color}`}
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {ICONS[l.key]}
              <span className="brick-btn__label">
                {l.label}
                {l.srHint && <span className="visually-hidden">{l.srHint}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
