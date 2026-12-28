import { useEffect, useLayoutEffect, useSyncExternalStore } from 'react'

/**
 * A very small History API router: three pages don't need a routing library.
 *
 *   /                    home (profile, experience, projects, skills)
 *   /research            research desk
 *   /beyond-the-bricks   personal interests; the bookshelf is #bookshelf (a review opens with ?book=<id>)
 *
 * The production build also writes an index.html for each page (see vite.config.ts),
 * so opening or refreshing those URLs works on any static host.
 */

export type Route = 'home' | 'research' | 'beyond' | 'notFound'

const ROUTES: Record<string, Route> = {
  '/': 'home',
  '/research': 'research',
  '/beyond-the-bricks': 'beyond',
}

/** Addresses that moved. The query string carries over, so /bookshelf?book=<id> keeps working. */
const MOVED: Record<string, string> = {
  '/bookshelf': '/beyond-the-bricks#bookshelf',
}

const cleanPath = (pathname: string) => pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'

/** Rewrite an old address to its new home, without adding a history entry. Call before the first render. */
export function redirectMovedRoutes() {
  const target = MOVED[cleanPath(window.location.pathname)]
  if (!target) return
  const next = new URL(target, window.location.origin)
  window.history.replaceState(null, '', next.pathname + window.location.search + (window.location.hash || next.hash))
}

const NAV_EVENT = 'app:navigate'

function subscribe(cb: () => void) {
  window.addEventListener('popstate', cb)
  window.addEventListener(NAV_EVENT, cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener(NAV_EVENT, cb)
  }
}

const snapshot = () => window.location.pathname + window.location.search + window.location.hash

/** Current URL as a string; re-renders on navigation, back and forward. */
export function useUrl() {
  return useSyncExternalStore(subscribe, snapshot, () => '/')
}

export function routeFor(pathname: string): Route {
  return ROUTES[cleanPath(pathname)] ?? 'notFound'
}

export function useRoute(): Route {
  useUrl()
  return routeFor(window.location.pathname)
}

/** Read one query parameter, e.g. useQueryParam('book'). */
export function useQueryParam(name: string) {
  useUrl()
  return new URLSearchParams(window.location.search).get(name)
}

/** Remember where the reader was on this history entry, so Back returns to the same spot. */
function saveScroll() {
  window.history.replaceState({ ...(window.history.state ?? {}), scrollY: window.scrollY }, '')
}

export function navigate(to: string, { replace = false } = {}) {
  const next = new URL(to, window.location.href)
  const samePage = next.pathname === window.location.pathname
  if (!replace) saveScroll()
  const state = { scrollY: 0, scrollTo: next.hash ? next.hash.slice(1) : samePage ? null : 'top' }
  window.history[replace ? 'replaceState' : 'pushState'](state, '', next.pathname + next.search + next.hash)
  window.dispatchEvent(new Event(NAV_EVENT))
}

/** Update the query string without adding a history entry (e.g. the open book). */
export function setQueryParam(name: string, value: string | null) {
  const url = new URL(window.location.href)
  if (value) url.searchParams.set(name, value)
  else url.searchParams.delete(name)
  window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
  window.dispatchEvent(new Event(NAV_EVENT))
}

export function scrollToTarget(id: string | null | undefined, smooth = true) {
  if (!id) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior = (smooth && !reduce ? 'smooth' : 'instant') as ScrollBehavior
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior })
    return true
  }
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior, block: 'start' })
  return true
}

/**
 * After every navigation: go to the requested section, the top of a new page,
 * or (for Back / Forward) the position the reader left.
 */
export function useScrollManagement(url: string) {
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    // On first load, honour a #section in the address (e.g. maanya.dev/#projects).
    if (window.location.hash) {
      const id = window.location.hash.slice(1)
      window.setTimeout(() => scrollToTarget(id), 50)
    }
  }, [])

  useLayoutEffect(() => {
    const state = window.history.state as { scrollY?: number; scrollTo?: string | null } | null
    if (!state) return
    if (state.scrollTo) {
      // a new page starts at its top straight away; a section link glides there
      scrollToTarget(state.scrollTo, state.scrollTo !== 'top')
      // Back to this entry later should restore the position, not re-jump.
      window.history.replaceState({ ...state, scrollTo: null }, '')
    } else if (typeof state.scrollY === 'number') {
      window.scrollTo({ top: state.scrollY, behavior: 'instant' as ScrollBehavior })
    }
  }, [url])

  // Keep the saved position fresh so Back from another page lands in the right place.
  useEffect(() => {
    let t = 0
    const onScroll = () => {
      window.clearTimeout(t)
      t = window.setTimeout(saveScroll, 120)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}
