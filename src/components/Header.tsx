import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { appfolio } from '../config/appfolio'
import { mainNav, utilityLinks } from '../config/navigation'
import { usePrivacyConsent } from '../context/PrivacyConsentContext'
import { assetUrl } from '../lib/assets'
import { openAppfolioUrl } from '../lib/appfolioNavigation'
import { AppfolioLink } from './AppfolioLink'
import { IconBuilding, IconChevron, IconClose, IconHome, IconMenu, IconUser, IconWrench } from './Icons'
import { PendingLinkNotice } from './PendingLinkNotice'

const utilityIcons = {
  'owner-portal': IconUser,
  'resident-portal': IconHome,
  'request-maintenance': IconWrench,
}

const mobileActionClass =
  'flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-2 text-center text-[11px] font-semibold leading-tight text-white shadow-sm sm:text-xs'

export function Header() {
  const location = useLocation()
  const { requestConsent } = usePrivacyConsent()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [notice, setNotice] = useState<'owner' | 'maintenance' | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const drawerId = useId()

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const handleUtility = (kind: (typeof utilityLinks)[number]['kind']) => {
    if (kind === 'resident-portal' && appfolio.residentPortal.url) {
      const url = appfolio.residentPortal.url
      requestConsent(() => openAppfolioUrl(url))
      return
    }
    if (kind === 'owner-portal') {
      const url = appfolio.ownerPortal.url
      if (url) {
        requestConsent(() => openAppfolioUrl(url))
      } else {
        setNotice('owner')
      }
      return
    }
    if (kind === 'request-maintenance') {
      const url = appfolio.submitMaintenance.url
      if (url) {
        requestConsent(() => openAppfolioUrl(url))
      } else {
        setNotice('maintenance')
      }
    }
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden border-b border-slate-200 bg-surface md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-2 px-4 py-2">
          {utilityLinks.map((item) => {
            const Icon = utilityIcons[item.kind]
            const isOwner = item.kind === 'owner-portal'
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleUtility(item.kind)}
                className={
                  isOwner
                    ? 'inline-flex min-h-10 items-center gap-1.5 rounded-full border border-navy bg-white px-3.5 py-1.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white'
                    : 'inline-flex min-h-10 items-center gap-1.5 rounded-full bg-aim px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-aim-dark'
                }
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center" aria-label="Aberdeen Investment Management home">
            <img
              src={assetUrl('/logos/Aberdeen-Investment-Management-Logo-4.svg')}
              alt="Aberdeen Investment Management Inc."
              className="h-14 w-auto sm:h-16 md:h-[4.5rem]"
            />
          </Link>

          <nav ref={navRef} className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {mainNav.map((item) =>
              item.children ? (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-md px-3 py-2 font-medium text-navy hover:bg-surface"
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu((current) => (current === item.label ? null : item.label))}
                  >
                    {item.label}
                    <IconChevron />
                  </button>
                  {openMenu === item.label ? (
                    <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="block rounded-lg px-3 py-2 hover:bg-surface"
                        >
                          <span className="block font-semibold text-navy">{child.label}</span>
                          {child.description ? (
                            <span className="mt-0.5 block text-sm text-charcoal">{child.description}</span>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to ?? '/'}
                  className={({ isActive }) =>
                    item.label === 'Available Rentals'
                      ? `rounded-full px-3.5 py-2 text-sm font-semibold text-white ${
                          isActive ? 'bg-aim-dark' : 'bg-aim hover:bg-aim-dark'
                        }`
                      : `rounded-md px-3 py-2 font-medium ${isActive ? 'text-aim' : 'text-navy hover:bg-surface'}`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 font-semibold text-navy lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={drawerId}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <IconClose /> : <IconMenu />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <div
        data-testid="mobile-quick-actions"
        className={`border-b border-slate-200 bg-white/90 px-3 py-2 shadow-sm transition-opacity duration-200 md:hidden ${
          scrolled
            ? 'opacity-70 backdrop-blur-sm hover:opacity-100 focus-within:opacity-100 active:opacity-100'
            : 'opacity-100'
        }`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-2">
          <Link
            to="/available-rentals"
            className={`${mobileActionClass} bg-navy hover:bg-navy-mid`}
          >
            <IconBuilding className="h-4 w-4" />
            <span>
              Available
              <br />
              Rentals
            </span>
          </Link>
          <button
            type="button"
            onClick={() => handleUtility('resident-portal')}
            className={`${mobileActionClass} bg-gradient-to-b from-aim to-aim-dark hover:from-aim-dark hover:to-aim-dark`}
          >
            <IconHome className="h-4 w-4" />
            <span>
              Resident
              <br />
              Access
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleUtility('request-maintenance')}
            className={`${mobileActionClass} bg-gradient-to-b from-aim to-aim-dark hover:from-aim-dark hover:to-aim-dark`}
          >
            <IconWrench className="h-4 w-4" />
            <span>
              Request
              <br />
              Maintenance
            </span>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id={drawerId} className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <button
            type="button"
            onClick={() => handleUtility('owner-portal')}
            className="mb-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-4 py-3 font-semibold text-white hover:bg-navy-mid"
          >
            <IconUser className="h-4 w-4" />
            Owner Portal
          </button>
          <nav aria-label="Mobile" className="space-y-3">
            {mainNav.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <p className="px-2 text-xs font-semibold uppercase tracking-wide text-charcoal">{item.label}</p>
                  <div className="mt-1 space-y-1">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        className="block rounded-md px-2 py-2 font-medium text-navy hover:bg-surface"
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : item.label === 'Available Rentals' ? null : (
                <NavLink
                  key={item.label}
                  to={item.to ?? '/'}
                  className="block rounded-md px-2 py-2 font-medium text-navy hover:bg-surface"
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>
        </div>
      ) : null}

      <PendingLinkNotice
        open={notice === 'owner'}
        title="Owner Portal link pending confirmation"
        onClose={() => setNotice(null)}
      >
        <p>
          The Owner Portal URL has not been confirmed yet. AIM will activate Melanie and Riley’s Owner
          Portal link once it is confirmed. Please contact the office for owner account questions.
        </p>
      </PendingLinkNotice>

      <PendingLinkNotice
        open={notice === 'maintenance'}
        title="Request maintenance"
        onClose={() => setNotice(null)}
      >
        <p>
          A dedicated maintenance link is still pending confirmation. Existing tenants should sign in
          to the Resident Portal or call 605.225.8520 for urgent maintenance.
        </p>
        <p>
          <AppfolioLink className="font-semibold text-aim underline" href={appfolio.residentPortal.url}>
            Open Resident Access
          </AppfolioLink>
        </p>
        <p>
          <Link
            className="font-semibold text-aim underline"
            to="/tenant-resources#request-maintenance"
            onClick={() => setNotice(null)}
          >
            View maintenance help on Tenant Resources
          </Link>
        </p>
      </PendingLinkNotice>
    </header>
  )
}
