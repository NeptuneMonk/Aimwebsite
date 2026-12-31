import { Link } from 'react-router-dom'
import { appfolio } from '../config/appfolio'
import { footerColumns } from '../config/navigation'
import { site } from '../config/site'
import { assetUrl } from '../lib/assets'
import { AppfolioLink } from './AppfolioLink'
import { GoogleReviewLink } from './GoogleReviewLink'
import { EqualHousingIcon } from './Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <img
            src={assetUrl(site.logoReversePath)}
            alt="Aberdeen Investment Management Inc."
            className="h-24 w-auto"
          />
          <p className="mt-4 text-sm leading-6 text-slate-200">
            Professional management for single-family homes and multifamily rental properties
            throughout {site.serviceArea}.
          </p>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <h2 className="font-serif text-lg">{column.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={`${column.title}-${link.label}`}>
                  <Link to={link.to} className="text-slate-200 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-2">
          <div className="text-sm leading-6 text-slate-200">
            <p className="font-semibold text-white">{site.legalName}</p>
            <p>{site.address.display}</p>
            <p>
              <a href={`tel:${site.phoneTel}`} className="hover:text-white">
                {site.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
            <p>{site.reachUsNote}</p>
            <p className="mt-3">
              <GoogleReviewLink className="font-semibold text-white hover:underline" />
            </p>
          </div>
          <div className="text-sm leading-6 text-slate-200">
            <p className="font-semibold text-white">AppFolio portals</p>
            <p>
              <AppfolioLink href={appfolio.availableRentals.url} className="hover:text-white">
                Available Rentals
              </AppfolioLink>
            </p>
            <p>
              <AppfolioLink href={appfolio.residentPortal.url} className="hover:text-white">
                Resident Access
              </AppfolioLink>
            </p>
            <p>
              {appfolio.ownerPortal.url ? (
                <AppfolioLink href={appfolio.ownerPortal.url} className="hover:text-white">
                  Owner Portal
                </AppfolioLink>
              ) : (
                <Link to="/owner-resources#owner-portal" className="hover:text-white">
                  Owner Portal
                </Link>
              )}
            </p>
            <p>
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-slate-200 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <EqualHousingIcon className="mt-0.5 h-8 w-8 shrink-0 text-white" />
            <p>{site.equalHousingNotice}</p>
          </div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="font-semibold text-white hover:underline">
              Privacy Policy
            </Link>
            <span>
              © {year} {site.legalName}
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
