const SCROLL_OFFSET_GAP = 12
const PENDING_SCROLL_TARGET_KEY = 'vc:pending-scroll-target'

type PendingScrollRequest =
  | { type: 'top' }
  | { type: 'hash'; hash: string }

export function getNavbarOffset() {
  const navbar = document.querySelector<HTMLElement>('[data-navbar]')
  return (navbar?.getBoundingClientRect().height ?? 0) + SCROLL_OFFSET_GAP
}

export function getHashTarget(hash: string) {
  if (!hash || hash === '#') return null

  const id = decodeURIComponent(hash.slice(1))
  return document.getElementById(id)
}

export function resetWindowScroll() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

export function setPendingScrollTarget(hash: string) {
  try {
    const normalizedHash = hash.startsWith('#') ? hash : `#${hash}`
    window.sessionStorage.setItem(PENDING_SCROLL_TARGET_KEY, normalizedHash)
  } catch {
    // ignore storage issues
  }
}

export function getPendingScrollTarget() {
  try {
    return window.sessionStorage.getItem(PENDING_SCROLL_TARGET_KEY)
  } catch {
    return null
  }
}

export function clearPendingScrollTarget() {
  try {
    window.sessionStorage.removeItem(PENDING_SCROLL_TARGET_KEY)
  } catch {
    // ignore storage issues
  }
}

export function setPendingTopScroll() {
  setPendingScrollTarget('__top__')
}

export function consumePendingScrollRequest(): PendingScrollRequest | null {
  const pendingTarget = getPendingScrollTarget()
  clearPendingScrollTarget()

  if (!pendingTarget) return null
  if (pendingTarget === '__top__') return { type: 'top' }

  return { type: 'hash', hash: pendingTarget }
}

export function scrollToHashTarget(hash: string, behavior: ScrollBehavior = 'auto') {
  const target = getHashTarget(hash)
  if (!target) return false

  const targetTop = window.scrollY + target.getBoundingClientRect().top - getNavbarOffset()
  window.scrollTo({ top: Math.max(0, targetTop), behavior })
  return true
}
