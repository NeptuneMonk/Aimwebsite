/**
 * Verified AppFolio URLs and pending portal placeholders.
 *
 * NEVER invent an AppFolio URL. If a link is not confirmed, leave `url: null`
 * and `status: 'pending_confirmation'`.
 *
 * After Melanie & Riley provide the missing links, set:
 * - ownerPortal.url
 * - submitMaintenance.url
 * and change each `status` to `'verified'`.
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
    url: null as string | null,
    verified: false,
    status: 'pending_confirmation' as const,
    notes:
      'Owner Portal URL has not been confirmed. Do not invent an AppFolio owner login URL. Until confirmed, owners should use the Contact page.',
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
