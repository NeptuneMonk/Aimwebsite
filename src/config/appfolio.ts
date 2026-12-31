/**
 * Verified AppFolio URLs and pending portal placeholders.
 *
 * NEVER invent an AppFolio URL. If a link is not confirmed, leave `url: null`
 * and `status: 'pending_confirmation'`.
 *
 * After Melanie & Riley provide the missing links, set:
 * - submitMaintenance.url
 * and change `status` to `'verified'`.
 */
export const appfolio = {
  accountHost: 'https://aimmanagement.appfolio.com',
  availableRentals: {
    label: 'Available Rentals',
    url: 'https://aimmanagement.appfolio.com/listings',
    verified: true,
    status: 'verified' as const,
    notes:
      'Live AppFolio listings page. Each listing includes its own Apply Now link.',
  },
  residentPortal: {
    label: 'Resident Portal',
    url: 'https://aimmanagement.appfolio.com/connect/users/sign_in',
    verified: true,
    status: 'verified' as const,
    notes: 'AppFolio FolioSpace resident login. Residents can pay rent and manage their account after signing in.',
  },
  rentalApplications: {
    label: 'Rental Applications',
    url: 'https://aimmanagement.appfolio.com/listings',
    verified: true,
    status: 'verified' as const,
    notes:
      'Applications start from a live listing. Open a listing on AppFolio and use that listing’s Apply Now button.',
  },
  ownerPortal: {
    label: 'Owner Portal',
    url: 'https://aimmanagement.appfolio.com/oportal/users/log_in' as string | null,
    verified: true,
    status: 'verified' as const,
    notes:
      'Verified AIM AppFolio Owner Portal sign-in. The login page shows Aberdeen Investment Management, 1205 6th Ave SW Suite 1, and www.aim.management.',
  },
  submitMaintenance: {
    label: 'Request Maintenance',
    url: null as string | null,
    verified: false,
    status: 'pending_confirmation' as const,
    notes:
      'A dedicated maintenance URL has not been confirmed. Existing tenants should sign in to the verified Resident Portal or call 605.225.8520 for urgent maintenance.',
  },
} as const

export type AppFolioConfig = typeof appfolio

/**
 * Official AppFolio listing-widget parameters, verified from
 * https://aimmanagement.appfolio.com/javascripts/listing.js
 *
 * `featuredPropertyGroup` stays `null` until Melanie or Riley creates a
 * 1-property "Featured" Property Group in AppFolio and sets this string.
 * When it is a non-empty string, the Home page featured widget activates.
 */
export const appfolioWidgetConfig: {
  hostUrl: string
  themeColor: string
  themeFont: string
  defaultOrder: string
  availableRentalsPropertyGroup: string | null
  featuredPropertyGroup: string | null
} = {
  hostUrl: 'aimmanagement.appfolio.com',
  themeColor: '#0083C2',
  themeFont: 'Inter, system-ui, sans-serif',
  defaultOrder: 'date_posted',
  availableRentalsPropertyGroup: null,
  featuredPropertyGroup: null,
}

export type AppfolioListingEmbedUrlOptions = {
  iframeId: string
  propertyGroup?: string | null
  hostUrl?: string
  themeColor?: string
  themeFont?: string
  defaultOrder?: string
}

/**
 * Builds the official AppFolio listings embed URL used by listing.js,
 * without `document.write`.
 *
 * Example:
 * https://aimmanagement.appfolio.com/listings?theme_color=%230083C2&theme_font=Inter%2C%20system-ui%2C%20sans-serif&filters%5Border_by%5D=date_posted&iframe_id=af_iframe_0
 */
export function buildAppfolioListingEmbedUrl(options: AppfolioListingEmbedUrlOptions): string {
  const hostUrl = options.hostUrl ?? appfolioWidgetConfig.hostUrl
  const themeColor = options.themeColor ?? appfolioWidgetConfig.themeColor
  const themeFont = options.themeFont ?? appfolioWidgetConfig.themeFont
  const defaultOrder = options.defaultOrder ?? appfolioWidgetConfig.defaultOrder
  const propertyGroup = options.propertyGroup?.trim() ?? ''

  const params = [
    `theme_color=${encodeURIComponent(themeColor)}`,
    `theme_font=${encodeURIComponent(themeFont)}`,
    `${encodeURIComponent('filters[order_by]')}=${encodeURIComponent(defaultOrder)}`,
    `iframe_id=${encodeURIComponent(options.iframeId)}`,
  ]

  if (propertyGroup) {
    params.push(`${encodeURIComponent('filters[property_list]')}=${encodeURIComponent(propertyGroup)}`)
  }

  return `https://${hostUrl}/listings?${params.join('&')}`
}

export const appfolioListingsOrigin = `https://${appfolioWidgetConfig.hostUrl}`
