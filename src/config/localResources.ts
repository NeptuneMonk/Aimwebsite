/**
 * Official Aberdeen, Brown County, and South Dakota resource links.
 * URLs, descriptions, and phones come from the live-verified local resource list.
 * Do not invent URLs, phones, addresses, or eligibility rules.
 */

export type LocalResource = {
  name: string
  url: string
  description: string
  phone?: string
  address?: string
  note?: string
}

export const cityResources = {
  parksMain: {
    name: 'Aberdeen Parks, Recreation & Forestry',
    url: 'https://www.aberdeen.sd.us/1304/Parks-Recreation-Forestry',
    description:
      'The City of Aberdeen department that runs the city’s parks, recreation programs, and forestry services.',
    phone: '605-626-7015',
    address: '225 3rd Ave SE',
  },
  wyliePark: {
    name: 'Wylie Park / Storybook Land',
    url: 'https://www.aberdeen.sd.us/1306/Wylie-Park-Storybook-Land',
    description:
      'A 210-acre city park one mile north of Aberdeen on Highway 281, home to Storybook Land and the Land of Oz, Wylie Lake, the Wylie Zoo, and the Wylie Park Campground.',
    phone: '605-626-3512',
  },
  aquaticCenter: {
    name: 'Aberdeen Aquatic Center',
    url: 'https://www.aberdeen.sd.us/364/Aberdeen-Aquatic-Center',
    description:
      'The city’s seasonal outdoor aquatic center at 1029 South Dakota Street, with a leisure pool, water slides, lazy river, and lap pool.',
    phone: '605-626-7990',
  },
  recreationCenter: {
    name: 'Aberdeen Recreation & Cultural Center',
    url: 'https://www.aberdeen.sd.us/146/Aberdeen-Recreation-Cultural-Center',
    description:
      'A city arts and community center offering programs in visual arts, dance, music, theatre, and special interests, plus meeting rooms and the Civic Arena and Theatre.',
    phone: '605-626-7081',
  },
  parksFacilities: {
    name: 'Parks & Community Facilities',
    url: 'https://www.aberdeen.sd.us/150/Parks-Community-Facilities',
    description:
      'The Park Division page describing planning and maintenance of Aberdeen’s park areas and recreation facilities.',
    phone: '605-626-7015',
  },
  trails: {
    name: 'Recreational Trails',
    url: 'https://www.aberdeen.sd.us/274/Recreational-Trails',
    description:
      'Notes that over 30 miles of trails have been developed in Aberdeen since 1989 for bicyclists, walkers, and joggers.',
  },
  trailDescriptions: {
    name: 'Trail Descriptions & Locations',
    url: 'https://www.aberdeen.sd.us/277/Trail-Descriptions-Locations',
    description: 'A list of Aberdeen’s recreational trails with descriptions and mileage.',
  },
  trailsBrochure: {
    name: 'Trails & Parks Brochure (PDF)',
    url: 'https://www.aberdeen.sd.us/DocumentCenter/View/6249/Trails--Parks-Brochure',
    description: 'The city’s downloadable trails and parks brochure.',
  },
  leeParkGolf: {
    name: 'Lee Park Golf Course',
    url: 'https://www.aberdeen.sd.us/148/Lee-Park-Golf-Course',
    description:
      'The city’s public 18-hole, par-71 golf course with a driving range and practice areas.',
  },
  newResident: {
    name: 'City of Aberdeen New Resident Information',
    url: 'https://www.aberdeen.sd.us/589/New-Resident-Information',
    description:
      'City hub linking recycling, snow removal, street sweeping, trash collection, utilities, and water restrictions for new residents.',
  },
  utilities: {
    name: 'City of Aberdeen Utilities',
    url: 'https://www.aberdeen.sd.us/176/Utilities',
    description:
      'Explains city maintenance of water, sanitary sewer, and storm sewer mains versus property-owner responsibility for private service lines.',
    phone: '605-626-7010',
  },
  solidWaste: {
    name: 'City of Aberdeen Solid Waste',
    url: 'https://www.aberdeen.sd.us/173/Solid-Waste',
    description:
      'Public Works Sanitation Division page on weekly solid waste collection for single-family homes and duplexes, with guidelines.',
  },
  recyclingFaq: {
    name: 'Aberdeen Recycling FAQ',
    url: 'https://www.aberdeen.sd.us/m/faq?cat=41',
    description: 'City FAQ explaining curbside blue-bin recycling in Aberdeen.',
  },
  snowIce: {
    name: 'Snow & Ice Control',
    url: 'https://www.aberdeen.sd.us/221/Snow-Ice-Control-Program',
    description: 'City snow and ice control program information.',
  },
} as const satisfies Record<string, LocalResource>

export const gfpResources = {
  home: {
    name: 'South Dakota Game, Fish & Parks',
    url: 'https://gfp.sd.gov/',
    description:
      'The official South Dakota Game, Fish and Parks site for licenses, hunting, fishing, camping, and state parks.',
    phone: '605.223.7660',
  },
  parkFinder: {
    name: 'Find a State Park',
    url: 'https://gfp.sd.gov/parks/',
    description:
      'Directory of South Dakota state parks and recreation areas, including the Northeast region parks near Aberdeen.',
    phone: '605.223.7660',
  },
  richmondLake: {
    name: 'Richmond Lake Recreation Area',
    url: 'https://gfp.sd.gov/parks/detail/richmond-lake-recreation-area/',
    description:
      'A recreation area 11 miles northwest of Aberdeen off US Highway 281, with camping, a swimming beach, boat ramps, fishing, multi-use trails, and disc golf across three units.',
    phone: '605.626.3488',
  },
  minaLake: {
    name: 'Mina Lake Recreation Area',
    url: 'https://gfp.sd.gov/parks/detail/mina-lake-recreation-area/',
    description:
      'A recreation area 12 miles west of Aberdeen off US Hwy 12, with camping, cabins, fishing, boating, a sandy beach, picnic area, and hiking trails.',
    phone: '605.626.3488',
  },
  fishing: {
    name: 'SD GFP Fishing',
    url: 'https://gfp.sd.gov/fish/',
    description: 'SD GFP’s fishing information page.',
  },
  hunting: {
    name: 'SD GFP Hunting',
    url: 'https://gfp.sd.gov/hunt/',
    description: 'SD GFP’s hunting information page.',
  },
  camping: {
    name: 'SD GFP Camping',
    url: 'https://gfp.sd.gov/camp/',
    description:
      'SD GFP’s camping information, including reservation details for state parks and recreation areas.',
  },
  thingsToDo: {
    name: 'SD GFP Things To Do',
    url: 'https://gfp.sd.gov/things-to-do/',
    description: 'SD GFP overview of outdoor activities and places across South Dakota.',
  },
} as const satisfies Record<string, LocalResource>

export const communityResources = {
  visitAberdeen: {
    name: 'Visit Aberdeen',
    url: 'https://visitaberdeensd.com/',
    description:
      'The official Aberdeen Area Convention & Visitors Bureau site for attractions, dining, lodging, and events in Aberdeen.',
    phone: '(605) 225-2414',
  },
  events: {
    name: 'Visit Aberdeen Events',
    url: 'https://visitaberdeensd.com/events/',
    description: 'The CVB’s Aberdeen events calendar.',
  },
  play: {
    name: 'Visit Aberdeen Play',
    url: 'https://visitaberdeensd.com/play/',
    description:
      'The CVB’s things-to-do listings for arts and culture, attractions, hunting and fishing, parks and outdoors, and sports and recreation.',
  },
  chamber: {
    name: 'Aberdeen Area Chamber of Commerce',
    url: 'https://aberdeen-chamber.com/',
    description:
      'The official Aberdeen Area Chamber of Commerce site, with business directory, community events, and programs.',
    phone: '605-225-2860',
  },
} as const satisfies Record<string, LocalResource>

export const housingGuides = {
  howToRent: {
    name: 'SD Housing: How To Rent An Apartment',
    url: 'https://www.sdhousing.org/forms-resources/how-to-rent-an-apartment',
    description: 'South Dakota Housing’s guide to finding a first rental.',
  },
} as const satisfies Record<string, LocalResource>

export const assistanceResources = {
  helpline211: {
    name: 'Helpline Center 211 South Dakota',
    url: 'https://www.helplinecenter.org/services/211-helpline/',
    description:
      '211 is a non-emergency helpline connecting people with community and government services for financial assistance, health care, food, and more. Specialists are available 24/7.',
    phone: 'Dial 211',
  },
  aberdeenHousing: {
    name: 'Aberdeen Housing Authority (Aberdeen Housing & Redevelopment Commission)',
    url: 'https://aberdeenhousing.com/',
    description:
      'Local housing authority offering rental assistance for low-income families, including Section 8 vouchers and affordable rental properties. Pre-applications are completed online.',
    phone: '605-226-2321',
  },
  section8: {
    name: 'Aberdeen Housing Authority Section 8 Voucher',
    url: 'https://aberdeenhousing.com/section-8-voucher/',
    description:
      'Explains the Housing Choice Voucher program administered by the Aberdeen Housing Authority, including how to apply via the online pre-application.',
  },
  ahaEmergencyAid: {
    name: 'Aberdeen Housing Authority Emergency Aid Organizations',
    url: 'https://aberdeenhousing.com/emergency-aid/',
    description:
      'The housing authority’s directory of Brown County emergency aid organizations.',
  },
  sdHousing: {
    name: 'South Dakota Housing (SDHDA)',
    url: 'https://www.sdhousing.org/',
    description:
      'The South Dakota Housing Development Authority’s official site for affordable housing, rental assistance, and homebuyer programs.',
    phone: '605-773-3181 / 1-800-540-4241',
  },
  readyToRent: {
    name: 'SD Housing Ready to Rent',
    url: 'https://www.sdhousing.org/ready-to-rent',
    description: 'Rental programs and resources for South Dakota renters.',
    phone: '605-773-3181 / 1-800-540-4241',
  },
  rentalAssistance: {
    name: 'SD Housing Rental Assistance',
    url: 'https://www.sdhousing.org/ready-to-rent/rental-assistance',
    description:
      'Overview of South Dakota rental assistance programs and how to apply through local agencies.',
  },
  growSd: {
    name: 'GROW South Dakota (NESDCAP)',
    url: 'https://www.growsd.org/',
    description:
      'Housing, small business, and community development organization. GROW SD identifies the Northeast South Dakota Community Action Program as serving 17 counties, including Brown County.',
    phone: '(605) 698-7654',
    note: 'Main office phone is in Sisseton. Aberdeen is listed as an outreach office location; no separate Aberdeen phone is shown.',
  },
  growRenters: {
    name: 'GROW South Dakota Renters',
    url: 'https://www.growsd.org/renters',
    description:
      'GROW SD renter resources, including emergency assistance programs, financial coaching, properties for rent, and applications.',
  },
  growEmergency: {
    name: 'GROW South Dakota Emergency Services',
    url: 'https://www.growsd.org/renters/emergency-assistance-programs/p/item/1891/emergency-services',
    description:
      'GROW SD’s Emergency Assistance Program helps individuals and families with past-due rent, utilities, and other minor expenses, depending on available funding.',
    note: 'Funding is limited and varies.',
  },
  brownCountyWelfare: {
    name: 'Brown County Welfare Department',
    url: 'https://www.brown.sd.us/department/welfare',
    description:
      'County welfare department providing support to indigent county residents. Assistance programs include rent and utilities.',
    phone: '(605) 626-7125',
    address: '25 Market St',
    note: 'The county notes that a lien is filed and assistance must be paid back. There are no walk-in appointments; call to schedule.',
  },
  brownCountyAssistance: {
    name: 'Brown County Welfare Assistance',
    url: 'https://www.brown.sd.us/department/welfare/welfare-assistance',
    description: 'Requirements and application information for county assistance.',
    phone: '(605) 626-7125',
  },
  journeyHome: {
    name: 'Journey Home',
    url: 'https://www.journeyhomesd.org/',
    description:
      'Aberdeen supportive housing and assistance organization listed on the Aberdeen Housing Authority’s Emergency Aid page for supportive housing and financial assistance.',
    phone: '(605) 725-7031',
    address: '420 S. Washington St.',
  },
  lieap: {
    name: 'South Dakota DSS Energy & Weatherization Assistance (LIEAP)',
    url: 'https://dss.sd.gov/economicassistance/energy_weatherization_assistance.aspx',
    description:
      'SD DSS page for the Low Income Energy Assistance Program, which helps low-income South Dakotans pay home heating costs, plus weatherization assistance.',
    phone: '800.233.8503',
  },
  salvationArmy: {
    name: 'The Salvation Army of Aberdeen',
    url: 'https://www.salvationarmyusa.org/sd/aberdeen/6th-avenue-sw-corps/',
    description:
      'Official Salvation Army page for the Aberdeen corps. The Aberdeen Housing Authority’s Emergency Aid page lists the Salvation Army for assistance with securing housing, food programs, and more.',
    phone: '605-225-7410',
    address: '1003 6th Ave SW',
  },
  safeHarbor: {
    name: 'Safe Harbor',
    url: 'https://safeharborsd.org/',
    description:
      'Aberdeen-based victim services agency for people affected by sexual assault or domestic abuse in a seven-county area of northeast South Dakota, including emergency shelter.',
    phone: '24-hour help line (605) 226-1212 / (888) 290-2935',
    note: 'Safe Harbor is domestic abuse and sexual assault crisis and emergency shelter support. It is not a general rent-assistance agency.',
  },
} as const satisfies Record<string, LocalResource>
