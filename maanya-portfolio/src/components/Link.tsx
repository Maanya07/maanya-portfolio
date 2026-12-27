import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { navigate, scrollToTarget } from '../router'

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
}

/** An <a> that changes page without a reload. Modifier-clicks still open a new tab. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    const next = new URL(to, window.location.href)
    const here = window.location
    if (next.pathname === here.pathname && next.search === here.search && next.hash && next.hash === here.hash) {
      // Same section link clicked twice: just scroll again.
      scrollToTarget(next.hash.slice(1))
      return
    }
    if (next.pathname === here.pathname && !next.hash && !next.search) {
      // e.g. clicking the logo while already home
      scrollToTarget('top')
      if (here.hash || here.search) navigate(to, { replace: true })
      return
    }
    navigate(to)
  }
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  )
}
