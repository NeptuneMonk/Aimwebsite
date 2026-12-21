import { Link } from 'react-router-dom'
import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import { Seo, breadcrumbSchema, localBusinessSchema } from '../components/Seo'
import { assetUrl } from '../lib/assets'

const services = [
  {
    title: 'In-Person Meeting',
    text: 'In-person meeting at the rental property to discuss the property and process.',
  },
  {
    title: 'Move-In Pictures',
    text: 'Pictures prior to move-in for photo-proof of the condition of the property before the tenant moves in.',
  },
  {
    title: 'Property Inspections',
    text: 'Move-in video, a three- and nine-month walk-through of the property, and the move-out inspection. Additional inspections are available if requested.',
  },
  {
    title: 'Professional Photos',
    text: 'Professional photos are taken upon accepting the property into management. This is at the company’s expense.',
  },
  {
    title: 'Tenant Screening',
    text: 'AIM screens all applicants. Software conducts a background and credit check as well as rental history when reported by the rental companies.',
  },
  {
    title: 'Virtual Concierge',
    text: 'Concierge service consisting of house cleaning, carpet cleaning, lock re-key, and repair or upgrade services. Vendor service is at the owner’s expense.',
  },
  {
    title: 'Secure Access',
    text: 'Properties are secured with Supra electronic lockboxes. Owner and tenant information is secured through AIM’s management software.',
  },
  {
    title: 'AppFolio Owner Reporting',
    text: 'Owners and tenants use AppFolio portals for convenient online access to account tools, statements, and documents.',
  },
]

export function PropertyManagementPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Property Management', path: '/property-management' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="For property owners"
        title="Property management for Aberdeen, SD rentals"
        description="Full-service management for single-family homes and multifamily properties throughout Aberdeen and surrounding communities."
        image="/images/owners-single-family.jpg"
        imageAlt="A well-kept two-story home with a front porch and lawn"
      />

      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-navy">What we offer owners</h2>
        <div className="mt-3 h-1 w-16 bg-aim" />
        <p className="mt-4 max-w-3xl leading-7">
          AIM’s owner services are built around clear communication, documented property condition,
          and practical local management. Flexible owner policies can include items such as pet
          restrictions, property hold times, deposits, and credit requirements.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-serif text-xl text-navy">{service.title}</h3>
              <p className="mt-3 leading-7">{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="inspections" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Property inspections</h2>
          <div className="mt-3 h-1 w-16 bg-aim" />
          <p className="mt-4 max-w-3xl leading-7">
            AIM documents condition with pictures prior to move-in and a move-in video. The company
            also completes a three-month walk-through, a nine-month walk-through, and the move-out
            inspection. Additional inspections are available if requested.
          </p>
        </div>
      </section>

      <section id="screening" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Tenant screening</h2>
          <div className="mt-3 h-1 w-16 bg-aim" />
          <p className="mt-4 max-w-3xl leading-7">
            AIM screens all applicants. Software conducts a background and credit check as well as
            rental history when reported by the rental companies.
          </p>
        </div>
      </section>

      <section id="marketing" className="bg-surface py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-navy">Rental marketing and photography</h2>
            <div className="mt-3 h-1 w-16 bg-aim" />
            <p className="mt-4 leading-7">
              Professional photos are taken upon accepting the property into management. This is at
              the company’s expense. Current vacancies are listed on AppFolio so prospective tenants
              can review each live listing and apply from that listing’s Apply Now button.
            </p>
          </div>
          <img
            src={assetUrl('/images/single-family-street.jpg')}
            alt="A quiet residential street with single-family homes"
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section id="single-family" className="py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
          <img
            src={assetUrl('/images/owners-single-family.jpg')}
            alt="A well-kept two-story home with a front porch"
            className="w-full rounded-2xl object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl text-navy">Single-family rental management</h2>
            <div className="mt-3 h-1 w-16 bg-aim" />
            <p className="mt-4 leading-7">
              AIM manages single-family homes throughout Aberdeen and surrounding communities, with
              in-person meetings at the rental, documented inspections, tenant screening, and
              AppFolio owner reporting.
            </p>
          </div>
        </div>
      </section>

      <section id="multifamily" className="bg-surface py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-navy">Multifamily property management</h2>
            <div className="mt-3 h-1 w-16 bg-aim" />
            <p className="mt-4 leading-7">
              AIM also manages multifamily rental properties in Aberdeen and surrounding communities.
              Owners and tenants use AppFolio portals for convenient online access to account tools,
              statements, and documents.
            </p>
          </div>
          <img
            src={assetUrl('/images/multifamily-community.jpg')}
            alt="A low-rise multifamily apartment community with lawns and parking"
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section id="owner-consultation" className="py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
          <img
            src={assetUrl('/images/aim-hero-small-house.jpg')}
            alt="A single-story home with a landscaped front yard"
            className="w-full rounded-2xl object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl text-navy">A local conversation starts here</h2>
            <p className="mt-4 leading-7">
              If you own a rental in Aberdeen or a surrounding community, contact AIM to discuss the
              property and the management process. The office can schedule an in-person meeting at
              the rental.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark">
                Request an Owner Consultation →
              </Link>
              <Link to="/owner-resources" className="rounded-md border border-navy px-5 py-3 font-semibold text-navy">
                Owner Resources →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GuideLinks
        title="Owner guides"
        links={[
          {
            to: '/choosing-a-property-manager',
            label: 'Choosing a Property Manager in Aberdeen, SD',
            text: 'What local owners should look for, plus AIM’s management services.',
          },
          {
            to: '/owner-resources',
            label: 'Owner Resources',
            text: 'Portal access, inspections, onboarding, and owner FAQs.',
          },
        ]}
      />
    </>
  )
}
