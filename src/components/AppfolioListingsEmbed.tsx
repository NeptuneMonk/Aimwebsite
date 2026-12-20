import { useEffect, useMemo, useRef, useState } from 'react'
import {
  appfolio,
  appfolioListingsOrigin,
  appfolioWidgetConfig,
  buildAppfolioListingEmbedUrl,
} from '../config/appfolio'
import { usePrivacyConsent } from '../context/PrivacyConsentContext'
import { AppfolioLink } from './AppfolioLink'

type AppfolioListingsEmbedProps = {
  propertyGroup?: string | null
  compact?: boolean
}

type AppfolioIframeMessage = {
  iframe_id?: unknown
  eventType?: unknown
  data?: unknown
}

const FULL_MIN_HEIGHT = 720
const COMPACT_MIN_HEIGHT = 520
const HEIGHT_PADDING = 10

// AppFolio's listings page only echoes iframe_id values matching /^af_iframe_\d+$/.
// Other ids are rewritten to "noframe", which would break auto-height.
let nextAppfolioIframeIndex = 0

function allocateAppfolioIframeId(): string {
  const iframeId = `af_iframe_${nextAppfolioIframeIndex}`
  nextAppfolioIframeIndex += 1
  return iframeId
}

function parseAppfolioMessage(raw: unknown): AppfolioIframeMessage | null {
  let value: unknown = raw

  if (typeof raw === 'string') {
    try {
      value = JSON.parse(raw) as unknown
    } catch {
      return null
    }
  }

  if (!value || typeof value !== 'object') return null
  return value as AppfolioIframeMessage
}

function readPositiveHeight(value: unknown): number | null {
  const height = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN
  if (!Number.isFinite(height) || height <= 0) return null
  return height
}

export function AppfolioListingsEmbed({ propertyGroup, compact = false }: AppfolioListingsEmbedProps) {
  const { hasConsented, openConsentModal, agreeAndContinue } = usePrivacyConsent()
  const [iframeId] = useState(() => allocateAppfolioIframeId())
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const minHeight = compact ? COMPACT_MIN_HEIGHT : FULL_MIN_HEIGHT
  const [height, setHeight] = useState(minHeight)
  const [loading, setLoading] = useState(true)

  const resolvedGroup =
    propertyGroup === undefined ? appfolioWidgetConfig.availableRentalsPropertyGroup : propertyGroup

  const embedUrl = useMemo(
    () =>
      buildAppfolioListingEmbedUrl({
        iframeId,
        propertyGroup: resolvedGroup,
      }),
    [iframeId, resolvedGroup],
  )

  useEffect(() => {
    if (!hasConsented) return

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== appfolioListingsOrigin) return

      const payload = parseAppfolioMessage(event.data)
      if (!payload) return
      if (payload.iframe_id !== iframeId) return

      if (payload.eventType === 'new_height') {
        const nextHeight = readPositiveHeight(payload.data)
        if (nextHeight === null) return
        setHeight(Math.max(minHeight, nextHeight + HEIGHT_PADDING))
        setLoading(false)
        return
      }

      if (payload.eventType === 'scrollToTop') {
        iframeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [hasConsented, iframeId, minHeight])

  useEffect(() => {
    if (!hasConsented) return
    const timeoutId = window.setTimeout(() => setLoading(false), 10000)
    return () => window.clearTimeout(timeoutId)
  }, [embedUrl, hasConsented])

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-aim-dark">Live on AppFolio</p>
          <p className="mt-1 text-sm leading-6 text-slate">
            {compact
              ? 'Featured availability from AIM’s live AppFolio listings.'
              : 'Current AIM vacancies load directly from AppFolio. Apply from the listing you want.'}
          </p>
        </div>
        <AppfolioLink
          href={appfolio.availableRentals.url}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-aim px-4 py-2.5 text-sm font-semibold text-white hover:bg-aim-dark"
        >
          Open Full Availability on AppFolio
        </AppfolioLink>
      </div>

      {hasConsented ? (
        <div className="relative bg-white">
          {loading ? (
            <div
              className="absolute inset-x-0 top-0 z-10 flex items-start justify-center bg-white/80 px-4 py-10"
              role="status"
              aria-live="polite"
            >
              <p className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white">
                Loading live AppFolio listings…
              </p>
            </div>
          ) : null}

          <iframe
            key={embedUrl}
            ref={iframeRef}
            id={iframeId}
            title="Available Properties"
            src={embedUrl}
            className="block w-full border-0 transition-[height] duration-300 ease-out"
            style={{ height: `${height}px`, minHeight: `${minHeight}px` }}
            onLoad={() => setLoading(false)}
          />
        </div>
      ) : (
        <div className="bg-white px-4 py-12 text-center sm:px-8">
          <p className="font-serif text-2xl text-navy">
            Review & Agree to AIM's Privacy Policy to View Live AppFolio Listings
          </p>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate">
            Live AppFolio listings stay locked until you review and agree to Aberdeen Investment
            Management’s Privacy Policy.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openConsentModal()}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark"
            >
              Review Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => agreeAndContinue()}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-navy bg-white px-5 py-3 font-semibold text-navy hover:bg-surface"
            >
              I Understand & Agree — Continue
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-slate-200 bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="text-sm leading-6 text-slate">
          If listings do not appear, open AppFolio directly. Each live listing includes its own Apply
          Now button.
        </p>
        <AppfolioLink
          href={appfolio.availableRentals.url}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-navy bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:bg-white/80"
        >
          Open Full Availability on AppFolio
        </AppfolioLink>
      </div>
    </div>
  )
}
