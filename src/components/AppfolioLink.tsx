import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { usePrivacyConsent } from '../context/PrivacyConsentContext'
import { openAppfolioUrl } from '../lib/appfolioNavigation'

type AppfolioLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
  children: ReactNode
}

export function AppfolioLink({ href, children, onClick, ...props }: AppfolioLinkProps) {
  const { hasConsented, requestConsent } = usePrivacyConsent()

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    if (hasConsented) return

    event.preventDefault()
    requestConsent(() => openAppfolioUrl(href))
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
