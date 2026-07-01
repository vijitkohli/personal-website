import { useSyncExternalStore } from 'react'

// Keep this string identical to the @custom-variant mobile media query in src/index.css
const QUERY = '(max-width: 767px), (max-height: 600px) and (max-width: 950px)'

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
