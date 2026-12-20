import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  if (!id) return false
  const target = document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}

export function ScrollToTop() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    let cancelled = false
    let attempts = 0

    const tryScroll = () => {
      if (cancelled) return
      if (scrollToHash(hash)) return
      attempts += 1
      if (attempts < 40) {
        window.setTimeout(tryScroll, 50)
      }
    }

    tryScroll()
    return () => {
      cancelled = true
    }
  }, [pathname, hash, key])

  return null
}
