import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { scrollToHashTarget, setPendingScrollTarget, setPendingTopScroll } from '@/lib/scroll'

type AppLinkProps = {
  children: ReactNode
  className?: string
  to: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>

export function AppLink({ children, to, className, target, rel, onClick, ...rest }: AppLinkProps) {
  const location = useLocation()
  const navigate = useNavigate()

  const parseInternalDestination = (value: string) => {
    const [rawPathname, rawHash = ''] = value.split('#')
    return {
      pathname: rawPathname || location.pathname,
      hash: rawHash ? `#${rawHash}` : '',
    }
  }

  const isModifiedEvent = (event: MouseEvent<HTMLAnchorElement>) => {
    return target === '_blank' || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey
  }

  const handleHashClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)

    if (event.defaultPrevented || isModifiedEvent(event)) {
      return
    }

    const destination = parseInternalDestination(to)
    if (!destination.hash) return

    event.preventDefault()

    const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
    const isSamePath = destination.pathname === location.pathname

    if (isSamePath) {
      const nextUrl = `${destination.pathname}${destination.hash}`
      if (destination.hash !== window.location.hash) {
        window.history.pushState(window.history.state, '', nextUrl)
      }

      window.requestAnimationFrame(() => {
        scrollToHashTarget(destination.hash, behavior)
      })
      return
    }

    setPendingScrollTarget(destination.hash)
    navigate(destination.pathname)
  }

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)

    if (event.defaultPrevented || isModifiedEvent(event)) {
      return
    }

    const destination = parseInternalDestination(to)
    if (destination.pathname === location.pathname && !destination.hash) {
      return
    }

    event.preventDefault()
    setPendingTopScroll()
    navigate(destination.pathname)
  }

  if (to.startsWith('http://') || to.startsWith('https://')) {
    return (
      <a href={to} className={className} target={target} rel={rel} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }

  if (to.includes('#')) {
    return (
      <a href={to} className={className} target={target} rel={rel} onClick={handleHashClick} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} className={className} target={target} rel={rel} onClick={handleRouteClick} {...rest}>
      {children}
    </Link>
  )
}
