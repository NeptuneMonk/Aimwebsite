import { Link } from 'react-router-dom'
import { FaqList } from '../components/FaqList'
import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import { ResourceGrid } from '../components/ResourceCard'
import {
  Seo,
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
} from '../components/Seo'
import { rentingGuideFaqs } from '../config/faqs'
import { cityResources, housingGuides } from '../config/localResources'
import { pageSeo } from '../config/seo'

const seo = pageSeo['/renting-in-aberdeen']

export function RentingInAberdeenPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Renting in Aberdeen, SD', path: '/renting-in-aberdeen' },
          ]),
          articleSchema({
            headline: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          faqSchema(rentingGuideFaqs),
        ]}
      />
      <PageHero
        eyebrow="Tenant guide"
        title="Renting in Aberdeen, SD"
        description="Practical tips for finding a house or apartment to rent in Aberdeen, plus official city and South Dakota Housing resources."
        image="/images/sample-bungalow.jpg"
        imageAlt="A modest bungalow-style home with a front porch"
      />

      <section id="finding-a-rental" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-navy">Finding a house or apartment</h2>
        <div className="mt-3 h-1 w-16 bg-aim" />
        <div className="mt-6 max-w-3xl space-y-4 leading-8">
          <p>
            Start with current availability. AIM lists houses and apartments on AppFolio, and each
            live listing includes its own Apply Now button. Budget for South Dakota winters by
            comparing monthly rent with the utilities you will pay, including heating costs that
            can rise in colder months.
          </p>
          <p>
            Ask which utilities are included, how trash collection works, and whether snow removal
            is the tenant’s or owner’s responsibility. The City of Aberdeen publishes new-resident,
            utilities, solid waste, and snow and ice control information.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
          <article id="walkthrough" className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-serif text-2xl text-navy">What to inspect on a walkthrough</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
              <li>Heating, windows, doors, and signs of drafts before winter.</li>
              <li>Plumbing, water pressure, and any visible leaks or stains.</li>
              <li>Appliances, electrical outlets, and smoke detectors.</li>
              <li>Locks, exterior lighting, and the condition of floors, walls, and ceilings.</li>
              <li>Ask how move-in condition will be documented in writing and photos.</li>
            </ul>
          </article>
          <article id="lease-application" className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-serif text-2xl text-navy">Lease, deposit, and application prep</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
              <li>Read the full lease before signing, including rent due dates and notice rules.</li>
              <li>Ask how the security deposit is held and what move-out charges may apply.</li>
              <li>Gather identification, income information, and rental history before you apply.</li>
              <li>AIM screens applicants with a background and credit check, plus rental history when reported.</li>
              <li>Apply from the specific AppFolio listing you want to pursue.</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="city-resources" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-navy">Official renting and city resources</h2>
        <p className="mt-4 max-w-3xl leading-7">
          These official pages are useful while you compare rentals and settle into Aberdeen.
        </p>
        <div className="mt-8">
          <ResourceGrid
            resources={[
              housingGuides.howToRent,
              cityResources.newResident,
              cityResources.utilities,
              cityResources.solidWaste,
              cityResources.snowIce,
            ]}
          />
        </div>
      </section>

      <section id="why-aim" className="bg-navy px-4 py-14 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-3xl">Why rent with a local Aberdeen manager</h2>
          <p className="mt-4 max-w-3xl leading-8 text-white/90">
            AIM is a local property management company serving Aberdeen and surrounding communities.
            Residents can use AppFolio to pay rent online, and the local team can be reached at the
            Aberdeen office during weekday hours. A dedicated maintenance link is still pending
            confirmation; existing tenants can sign in to the Resident Portal or call 605.225.8520
            for urgent maintenance.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/available-rentals" className="rounded-md bg-aim px-5 py-3 font-semibold text-white">
              View Available Rentals →
            </Link>
            <Link to="/tenant-resources" className="rounded-md border border-white px-5 py-3 font-semibold text-white">
              Tenant Resources →
            </Link>
          </div>
        </div>
      </section>

      <section id="renting-faq" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Renting FAQs</h2>
          <div className="mt-6">
            <FaqList items={rentingGuideFaqs} />
          </div>
        </div>
      </section>

      <GuideLinks
        title="Related Aberdeen guides"
        links={[
          {
            to: '/living-in-aberdeen',
            label: 'Living in Aberdeen',
            text: 'Parks, lakes, events, and newcomer city services.',
          },
          {
            to: '/rent-assistance-aberdeen',
            label: 'Rent & Utility Assistance',
            text: 'Official housing and utility assistance directories.',
          },
        ]}
      />
    </>
  )
}
