import { Fragment, useEffect } from 'react'
import { profile } from './data/profile'
import { books } from './data/books'
import { Brick } from './components/bricks/Brick'
import { Home } from './pages/Home'
import { Research } from './pages/Research'
import { Bookshelf } from './pages/Bookshelf'
import { NotFound } from './pages/NotFound'
import { Link } from './components/Link'
import { useRoute, useScrollManagement, useUrl, type Route } from './router'
import './App.css'

const TITLES: Record<Route, string> = {
  home: `${profile.name} · Portfolio`,
  research: `Research · ${profile.name}`,
  bookshelf: `Bookshelf · ${profile.name}`,
  notFound: `Page not found · ${profile.name}`,
}

/**
 * The bookshelf stays out of the navigation (and the footer's Reading link stays plain text)
 * until src/data/books.ts has at least one book. The /bookshelf page itself always works.
 */
const SHOW_BOOKSHELF = books.length > 0

/** Section links point at the home page, so they work from every page. */
const NAV: { label: string; to: string; route?: Route }[] = [
  { label: 'Experience', to: '/#experience' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Research', to: '/research', route: 'research' },
  ...(SHOW_BOOKSHELF ? [{ label: 'Bookshelf', to: '/bookshelf', route: 'bookshelf' as const }] : []),
  { label: 'Skills', to: '/#skills' },
]

const interestLink = (interest: string): string | undefined => {
  const to = profile.interestLinks[interest]
  return to === '/bookshelf' && !SHOW_BOOKSHELF ? undefined : to
}

function App() {
  const url = useUrl()
  const route = useRoute()
  useScrollManagement(url)

  useEffect(() => {
    document.title = TITLES[route]
  }, [route])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <div className="topbar__inner">
          <Link className="brand" to="/" aria-label={`${profile.name}, home`}>
            <svg viewBox="0 -6 40 30" aria-hidden="true">
              <Brick x={0} y={0} w={2} h={3} c="red" />
            </svg>
            <span>{profile.name}</span>
          </Link>
          {/* phones: Résumé moves up beside the name so the section links fit on one row */}
          <a className="topbar__resume" href={profile.links.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
          <nav aria-label="Main">
            <ul className="topnav">
              {NAV.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} aria-current={item.route && item.route === route ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="topnav__resume">
                <a href={profile.links.resume} target="_blank" rel="noreferrer">
                  Résumé
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="page" tabIndex={-1}>
        {route === 'home' && <Home />}
        {route === 'research' && <Research />}
        {route === 'bookshelf' && <Bookshelf />}
        {route === 'notFound' && <NotFound />}
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <p className="footer__name">
            <Link to="/">{profile.name}</Link>
          </p>
          <p className="footer__extras">
            <span>Accessories:</span>{' '}
            {profile.interests.map((interest, i) => {
              const to = interestLink(interest)
              return (
                <Fragment key={interest}>
                  {i > 0 && ' · '}
                  {to ? (
                    <Link to={to} className="footer__interest" aria-current={routeFromTo(to) === route ? 'page' : undefined}>
                      {interest}
                    </Link>
                  ) : (
                    interest
                  )}
                </Fragment>
              )
            })}
          </p>
          <ul className="footer__links">
            <li><a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={`mailto:${profile.links.email}`}>Email</a></li>
          </ul>
        </div>
      </footer>
    </>
  )
}

function routeFromTo(to: string): Route | undefined {
  return to === '/bookshelf' ? 'bookshelf' : NAV.find((n) => n.to === to)?.route
}

export default App
