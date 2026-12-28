import { Fragment, useEffect } from 'react'
import { profile } from './data/profile'
import { isReadyInterest, readyInterests } from './interests'
import { BrickMark } from './components/brand/BrickMark'
import { Home } from './pages/Home'
import { Research } from './pages/Research'
import { BeyondTheBricks } from './pages/BeyondTheBricks'
import { NotFound } from './pages/NotFound'
import { Link } from './components/Link'
import { useRoute, useScrollManagement, useUrl, type Route } from './router'
import './App.css'

const TITLES: Record<Route, string> = {
  home: `${profile.name} · Portfolio`,
  research: `Research · ${profile.name}`,
  beyond: `Beyond the Bricks · ${profile.name}`,
  notFound: `Page not found · ${profile.name}`,
}

/**
 * Section links point at the home page, so they work from every page.
 * Beyond the Bricks appears once at least one interest section is ready (see src/interests/).
 */
const NAV: { label: string; to: string; route?: Route }[] = [
  { label: 'Experience', to: '/#experience' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Research', to: '/research', route: 'research' },
  { label: 'Skills', to: '/#skills' },
  ...(readyInterests.length > 0 ? [{ label: 'Beyond the Bricks', to: '/beyond-the-bricks', route: 'beyond' as const }] : []),
]

/** A footer interest links to its section only while that section is on the page. */
const interestLink = (interest: string): string | undefined => {
  const to = profile.interestLinks[interest]
  const section = to?.split('#')[1]
  return to && (!section || isReadyInterest(section)) ? to : undefined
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
            <BrickMark className="brand__mark" print />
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
        {route === 'beyond' && <BeyondTheBricks />}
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
                    <Link to={to} className="footer__interest">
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

export default App
