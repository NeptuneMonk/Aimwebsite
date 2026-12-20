import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { appfolio } from '../config/appfolio'
import { mainNav, utilityLinks } from '../config/navigation'
import { assetUrl } from '../lib/assets'
import { IconChevron, IconClose, IconHome, IconMenu, IconUser, IconWrench } from './Icons'
import { PendingLinkNotice } from './PendingLinkNotice'

const utilityIcons = {
  'owner-portal': IconUser,
  'resident-portal': IconHome,
  'submit-maintenance': IconWrench,
}

export function Header() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [notice, setNotice] = useState<'owner' | 'maintenance' | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const drawerId = useId()

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location.pathname])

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
      window.open(appfolio.residentPortal.url, '_blank', 'noopener,noreferrer')
      return
    }
    if (kind === 'owner-portal') {
      if (appfolio.ownerPortal.url) {
        window.open(appfolio.ownerPortal.url, '_blank', 'noopener,noreferrer')
      } else {
        setNotice('owner')
      }
      return
    }
    if (kind === 'submit-maintenance') {
      if (appfolio.submitMaintenance.url) {
        window.open(appfolio.submitMaintenance.url, '_blank', 'noopener,noreferrer')
      } else {
        setNotice('maintenance')
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="border-b border-slate-200 bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-4 px-4 py-2 text-sm text-navy">
          {utilityLinks.map((item) => {
            const Icon = utilityIcons[item.kind]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleUtility(item.kind)}
                className="inline-flex items-center gap-1.5 font-medium hover:text-aim"
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.label.split(' ')[0]}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center" aria-label="Aberdeen Investment Management home">
          <img
            src={assetUrl('/logos/Aberdeen-Investment-Management-Logo-4.svg')}
            alt="Aberdeen Investment Management Inc."
            className="h-16 w-auto sm:h-[4.5rem]"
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
                  `rounded-md px-3 py-2 font-medium ${isActive ? 'text-aim' : 'text-navy hover:bg-surface'}`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-navy lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls={drawerId}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          {mobileOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {mobileOpen ? (
        <div id={drawerId} className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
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
        title="Submit maintenance"
        onClose={() => setNotice(null)}
      >
        <p>
          A dedicated maintenance link is still pending confirmation. Existing tenants should sign in
          to the Resident Portal or call 605.225.8520 for urgent maintenance.
        </p>
        <p>
          <a
            className="font-semibold text-aim underline"
            href={appfolio.residentPortal.url}
            target="_blank"
            rel="noreferrer"
          >
            Open the Resident Portal
          </a>
        </p>
      </PendingLinkNotice>
    </header>
  )
}
