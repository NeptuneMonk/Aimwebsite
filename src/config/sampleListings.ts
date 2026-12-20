/**
 * SAMPLE / PREVIEW listings for layout only.
 * These are not live AIM vacancies, rents, or addresses.
 * Always send visitors to the verified AppFolio listings page for current availability.
 */
export const sampleListingsNotice = {
  enabled: true,
  badge: 'Sample Listing — View Live Availability on AppFolio',
  banner:
    'Sample Preview Only. These cards show how listings can appear on this website. They are not current vacancies. View live availability on AppFolio.',
}

export const sampleListings = [
  {
    id: 'sample-sf-1',
    title: 'Sample Single-Family Home',
    type: 'Single-Family',
    locationLabel: 'Aberdeen area — sample layout only',
    summary: 'Layout preview for a house listing. Beds, baths, rent, and availability appear on the live AppFolio listing.',
    image: '/images/sample-single-family.jpg',
    imageAlt: 'Sample preview photo of a modest single-family home, not a live AIM listing',
  },
  {
    id: 'sample-sf-2',
    title: 'Sample Bungalow Home',
    type: 'Single-Family',
    locationLabel: 'Aberdeen area — sample layout only',
    summary: 'Layout preview for a smaller house listing. This card is not a current vacancy.',
    image: '/images/sample-bungalow.jpg',
    imageAlt: 'Sample preview photo of a bungalow-style home, not a live AIM listing',
  },
  {
    id: 'sample-mf-1',
    title: 'Sample Multifamily Apartment',
    type: 'Multifamily',
    locationLabel: 'Aberdeen area — sample layout only',
    summary: 'Layout preview for an apartment listing. Apply from the live AppFolio listing when a unit is available.',
    image: '/images/sample-apartments.jpg',
    imageAlt: 'Sample preview photo of a low-rise apartment building, not a live AIM listing',
  },
  {
    id: 'sample-mf-2',
    title: 'Sample Duplex-Style Residence',
    type: 'Multifamily',
    locationLabel: 'Aberdeen area — sample layout only',
    summary: 'Layout preview for a small multifamily listing. Confirm current openings on AppFolio.',
    image: '/images/sample-multifamily.jpg',
    imageAlt: 'Sample preview photo of a brick multifamily residence, not a live AIM listing',
  },
] as const
