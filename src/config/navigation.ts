export type NavChild = {
  label: string
  to: string
  description?: string
}

export type NavItem = {
  label: string
  to?: string
  children?: NavChild[]
}

export const utilityLinks = [
  { id: 'owner-portal', label: 'Owner Portal', kind: 'owner-portal' as const },
  { id: 'resident-portal', label: 'Resident Access', kind: 'resident-portal' as const },
  { id: 'request-maintenance', label: 'Request Maintenance', kind: 'request-maintenance' as const },
] as const

export const mainNav: NavItem[] = [
  {
    label: 'Owners',
    children: [
      {
        label: 'Property Management',
        to: '/property-management',
        description: 'Full-service management for Aberdeen-area rentals',
      },
      {
        label: 'Owner Resources',
        to: '/owner-resources',
        description: 'Portal access, reporting, and owner FAQs',
      },
      {
        label: 'Choosing a Property Manager',
        to: '/choosing-a-property-manager',
        description: 'What Aberdeen owners should look for',
      },
    ],
  },
  {
    label: 'Tenants',
    children: [
      {
        label: 'Available Rentals',
        to: '/available-rentals',
        description: 'Browse current listings on AppFolio',
      },
      {
        label: 'Tenant Resources',
        to: '/tenant-resources',
        description: 'Pay rent, maintenance, applications, and FAQs',
      },
      {
        label: 'Renting in Aberdeen Guide',
        to: '/renting-in-aberdeen',
        description: 'Practical tips for finding a local rental',
      },
      {
        label: 'Rent & Utility Assistance',
        to: '/rent-assistance-aberdeen',
        description: 'Official Aberdeen and South Dakota resource directory',
      },
    ],
  },
  { label: 'Available Rentals', to: '/available-rentals' },
  {
    label: 'About',
    children: [
      {
        label: 'About AIM',
        to: '/about',
        description: 'Local property management in Aberdeen, SD',
      },
      {
        label: 'Living in Aberdeen',
        to: '/living-in-aberdeen',
        description: 'Parks, events, and newcomer resources',
      },
    ],
  },
  { label: 'Contact', to: '/contact' },
]

export const footerColumns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Property Management', to: '/property-management' },
      { label: 'Available Rentals', to: '/available-rentals' },
      { label: 'Tenant Resources', to: '/tenant-resources' },
      { label: 'Owner Resources', to: '/owner-resources' },
      { label: 'About AIM', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Owners',
    links: [
      { label: 'Property Management', to: '/property-management' },
      { label: 'Owner Resources', to: '/owner-resources' },
      { label: 'Choosing a Property Manager', to: '/choosing-a-property-manager' },
      { label: 'Request a Consultation', to: '/contact' },
    ],
  },
  {
    title: 'Tenants',
    links: [
      { label: 'Available Rentals', to: '/available-rentals' },
      { label: 'Tenant Resources', to: '/tenant-resources' },
      { label: 'Renting in Aberdeen Guide', to: '/renting-in-aberdeen' },
      { label: 'Rent & Utility Assistance', to: '/rent-assistance-aberdeen' },
    ],
  },
  {
    title: 'Local Guides',
    links: [
      { label: 'Renting in Aberdeen', to: '/renting-in-aberdeen' },
      { label: 'Choosing a Property Manager', to: '/choosing-a-property-manager' },
      { label: 'Living in Aberdeen', to: '/living-in-aberdeen' },
      { label: 'Rent & Utility Assistance', to: '/rent-assistance-aberdeen' },
    ],
  },
] as const

export const routes = [
  { path: '/', label: 'Home' },
  { path: '/property-management', label: 'Property Management' },
  { path: '/available-rentals', label: 'Available Rentals' },
  { path: '/tenant-resources', label: 'Tenant Resources' },
  { path: '/owner-resources', label: 'Owner Resources' },
  { path: '/about', label: 'About AIM' },
  { path: '/contact', label: 'Contact' },
  { path: '/renting-in-aberdeen', label: 'Renting in Aberdeen' },
  { path: '/choosing-a-property-manager', label: 'Choosing a Property Manager' },
  { path: '/living-in-aberdeen', label: 'Living in Aberdeen' },
  { path: '/rent-assistance-aberdeen', label: 'Rent & Utility Assistance' },
  { path: '/privacy-policy', label: 'Privacy Policy' },
] as const
