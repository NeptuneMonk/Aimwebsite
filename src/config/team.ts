/**
 * Team profiles.
 *
 * Melanie R. Bobby facts below are taken from the live AIM Owners page.
 * Toggle `showDirectPhone` after Melanie confirms whether her cell should appear.
 *
 * Riley’s title, bio, and photo are pending confirmation. Do not invent them.
 */
export const team = {
  melanie: {
    name: 'Melanie R. Bobby',
    role: 'Broker, Owner',
    photo: '/images/melanie-r-bobby.jpg',
    photoAlt: 'Melanie R. Bobby, Broker and Owner of Aberdeen Investment Management Inc.',
    email: 'info@aim.management',
    directPhoneDisplay: '605.725.3130',
    directPhoneTel: '+16057253130',
    showDirectPhone: false,
    bio: [
      'Melanie R. Bobby is Broker and Owner of Aberdeen Investment Management Inc., a female-owned property management business. She also works as a full-time Real Estate Broker.',
      'She has 13 years’ experience managing properties in Aberdeen, SD and surrounding rural towns, and currently serves 30 property owners and over 200 tenants.',
    ],
    highlights: [
      'Broker, Owner',
      'Female-owned property management business',
      'Full-time Real Estate Broker',
      '13 years’ experience managing properties in Aberdeen, SD and surrounding rural towns',
      'Serving 30 property owners and over 200 tenants',
    ],
  },
  riley: {
    name: 'Riley',
    email: 'riley@aim.management',
    role: null as string | null,
    bio: null as string | null,
    photo: null as string | null,
    status: 'pending_confirmation' as const,
    pendingNote:
      'Riley’s title, biography, and photo are pending confirmation from Melanie and Riley.',
  },
} as const
