import { Link } from 'react-router-dom'
import { FaqList } from '../components/FaqList'
import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import {
  Seo,
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
} from '../components/Seo'
import { choosingManagerFaqs } from '../config/faqs'
import { pageSeo } from '../config/seo'
import { team } from '../config/team'

const seo = pageSeo['/choosing-a-property-manager']

const lookFor = [
  {
    title: 'Local market knowledge',
    text: 'A manager who works in Aberdeen and Brown County can discuss the property, the process, and local rental operations in person.',
  },
  {
    title: 'Documented inspections',
    text: 'Ask whether the manager completes move-in, 3-month, 9-month, and move-out inspections, and whether additional inspections are available if requested.',
  },
  {
    title: 'Professional marketing photography',
    text: 'Clear photos help present a rental. Ask who pays for professional photos when a property is accepted into management.',
  },
  {
    title: 'Thorough tenant screening',
    text: 'Ask whether applicants receive a background check, credit check, and rental-history review when that history is reported.',
  },
  {
    title: 'Secure access',
    text: 'Ask how keys and showings are controlled. Electronic lockboxes can reduce unsecured key handoffs.',
  },
  {
    title: 'Transparent owner reporting',
    text: 'Ask how owners receive statements and documents. Online portals can make reporting easier to review.',
  },
]

export function ChoosingPropertyManagerPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Choosing a Property Manager', path: '/choosing-a-property-manager' },
          ]),
          articleSchema({
            headline: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          faqSchema(choosingManagerFaqs),
        ]}
      />
      <PageHero
        eyebrow="Owner guide"
        title="Choosing a property manager in Aberdeen, SD"
        description="What single-family and multifamily owners in Aberdeen and Brown County should look for when hiring a local property manager."
        image="/images/owners-single-family.jpg"
        imageAlt="A well-kept two-story home with a front porch"
      />

      <section id="what-to-look-for" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-navy">What to look for</h2>
        <div className="mt-3 h-1 w-16 bg-aim" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {lookFor.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="font-serif text-xl text-navy">{item.title}</h3>
              <p className="mt-3 leading-7">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="why-aim" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Why AIM</h2>
          <div className="mt-3 h-1 w-16 bg-aim" />
          <p className="mt-4 max-w-3xl leading-8">
            Aberdeen Investment Management Inc. manages single-family homes and multifamily rentals
            in Aberdeen and surrounding communities. {team.melanie.name}, {team.melanie.role}, leads
            a female-owned property management business and works as a full-time Real Estate Broker.
            She has 13 years’ experience managing properties in Aberdeen, SD and surrounding rural
            towns, and currently serves 30 property owners and over 200 tenants.
          </p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              'In-person meeting at the rental property to discuss the property and process.',
              'Move-in pictures and a move-in video, plus 3-month, 9-month, and move-out inspections.',
              'Professional photos when a property is accepted into management, at the company’s expense.',
              'Tenant screening with background, credit, and rental-history checks when reported.',
              'Supra electronic lockboxes for property access.',
              'AppFolio portals for owner and tenant account tools, statements, and documents.',
            ].map((item) => (
              <li key={item} className="rounded-xl bg-white p-4 shadow-sm">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/property-management" className="rounded-md bg-aim px-5 py-3 font-semibold text-white">
              Property Management →
            </Link>
            <Link to="/contact" className="rounded-md border border-navy px-5 py-3 font-semibold text-navy">
              Request an Owner Consultation →
            </Link>
          </div>
        </div>
      </section>

      <section id="owner-faq" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Owner FAQs</h2>
          <div className="mt-6">
            <FaqList items={choosingManagerFaqs} />
          </div>
        </div>
      </section>

      <GuideLinks
        title="Related pages"
        links={[
          {
            to: '/property-management',
            label: 'Property Management',
            text: 'AIM’s verified owner services for Aberdeen-area rentals.',
          },
          {
            to: '/owner-resources',
            label: 'Owner Resources',
            text: 'Portal status, inspections, onboarding, and owner FAQs.',
          },
        ]}
      />
    </>
  )
}
