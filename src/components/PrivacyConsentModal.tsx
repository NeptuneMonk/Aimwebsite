import { useEffect, useId, useRef } from 'react'
import { usePrivacyConsent } from '../context/PrivacyConsentContext'
import { routeUrl } from '../lib/routes'
import { PrivacyPolicyContent } from './PrivacyPolicyContent'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

export function PrivacyConsentModal() {
  const { isModalOpen, agreeAndContinue, closeConsentModal } = usePrivacyConsent()
  const titleId = useId()
  const descriptionId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const agreeRef = useRef<HTMLButtonElement>(null)
  const previouslyFocusedRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isModalOpen) return

    previouslyFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    agreeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeConsentModal()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => !element.hasAttribute('disabled') && element.tabIndex !== -1,
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocusedRef.current?.focus()
    }
  }, [closeConsentModal, isModalOpen])

  if (!isModalOpen) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/70 p-0 sm:items-center sm:p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeConsentModal()
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="flex h-[100dvh] w-full max-w-3xl flex-col bg-white shadow-xl sm:h-auto sm:max-h-[90vh] sm:rounded-2xl"
      >
        <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
          <h2 id={titleId} className="font-serif text-2xl text-navy">
            Privacy Policy Notice — Before Continuing to AppFolio
          </h2>
          <p id={descriptionId} className="mt-2 text-sm leading-6 text-slate">
            Review Aberdeen Investment Management’s Privacy Policy and Messaging Privacy Policy, then
            continue to AppFolio.
          </p>
          <p className="mt-2 text-sm">
            <a
              href={routeUrl('/privacy-policy')}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-aim underline"
            >
              Open the Privacy Policy page in a new tab
            </a>
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6">
          <div className="rounded-xl border border-slate-200 bg-surface p-4">
            <PrivacyPolicyContent compact />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:justify-end sm:px-6">
          <button
            type="button"
            onClick={closeConsentModal}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-navy bg-white px-4 py-2.5 font-semibold text-navy hover:bg-surface"
          >
            Cancel
          </button>
          <button
            ref={agreeRef}
            type="button"
            onClick={agreeAndContinue}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-aim px-4 py-2.5 font-semibold text-white hover:bg-aim-dark"
          >
            I Understand & Agree — Continue
          </button>
        </div>
      </div>
    </div>
  )
}
