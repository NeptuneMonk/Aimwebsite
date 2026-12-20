import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../config/site'

type PendingLinkNoticeProps = {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
}

export function PendingLinkNotice({ open, title, children, onClose }: PendingLinkNoticeProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 id={titleId} className="font-serif text-2xl text-navy">
          {title}
        </h2>
        <div className="mt-3 space-y-3 text-slate">{children}</div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/contact"
            onClick={onClose}
            className="inline-flex rounded-md bg-aim px-4 py-2.5 font-semibold text-white hover:bg-aim-dark"
          >
            Contact AIM
          </Link>
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex rounded-md border border-navy px-4 py-2.5 font-semibold text-navy hover:bg-surface"
          >
            Call {site.phoneDisplay}
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex rounded-md px-4 py-2.5 font-semibold text-charcoal hover:bg-surface"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
