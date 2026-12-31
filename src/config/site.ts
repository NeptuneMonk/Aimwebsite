/**
 * Central business facts for Aberdeen Investment Management Inc.
 * Edit this file to update NAP, hours, SEO defaults, and the contact form.
 *
 * Contact form:
 * - `provider: 'web3forms'` submits the Contact page form to the office inbox.
 * - `provider: 'mailto'` opens a prefilled email to info@aim.management.
 *   This static site never fakes a backend POST.
 * - `provider: 'formspree'` remains available if a Formspree form ID is supplied.
 */
export const site = {
  legalName: 'Aberdeen Investment Management Inc.',
  shortName: 'AIM',
  tagline: 'Aberdeen Investment Management: Investing in You and Your Property.',
  domain: 'https://aim.management',
  canonicalHost: 'aim.management',
  email: 'info@aim.management',
  phoneDisplay: '605.225.8520',
  phoneTel: '+16052258520',
  reachUsNote: 'Call or email anytime. Online resident and owner portals are open 24/7.',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJiWFG0ndF0lIRuf05xxu7E2Y',
  serviceArea: 'Aberdeen, SD and surrounding communities',
  areaServed: ['Aberdeen, SD', 'Brown County, SD', 'northeastern South Dakota'],
  address: {
    street: '1205 6th Ave SW Suite 1',
    city: 'Aberdeen',
    region: 'SD',
    postalCode: '57401',
    country: 'US',
    display: '1205 6th Ave SW Suite 1, Aberdeen, SD 57401',
  },
  maps: {
    query: '1205 6th Ave SW Suite 1, Aberdeen, SD 57401',
    embedUrl:
      'https://maps.google.com/maps?q=1205%206th%20Ave%20SW%20Suite%201%2C%20Aberdeen%2C%20SD%2057401&z=16&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=1205+6th+Ave+SW+Suite+1%2C+Aberdeen%2C+SD+57401',
  },
  logoPath: '/logos/Aberdeen-Investment-Management-Logo-4.svg',
  logoReversePath: '/logos/Aberdeen-Investment-Management-Logo-Reverse-4.svg',
  logoBadgePath: '/logos/Aberdeen-Investment-Management-Logo-Badge-4.svg',
  logoInitialsPath: '/logos/Aberdeen-Investment-Management-Initials.svg',
  ogImagePath: '/images/hero-midwest-ranch.jpg',
  equalHousingNotice:
    'Aberdeen Investment Management Inc. is an Equal Housing Opportunity provider. We do business in accordance with the Federal Fair Housing Act.',
  contactForm: {
    provider: 'web3forms' as 'mailto' | 'formspree' | 'web3forms',
    formspreeFormId: '',
    web3formsAccessKey: 'cb98ccb4-a5e6-4389-b36a-00b699512039',
  },
} as const

export type SiteConfig = typeof site
