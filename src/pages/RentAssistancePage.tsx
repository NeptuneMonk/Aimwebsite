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
import { assistanceFaqs } from '../config/faqs'
import { assistanceResources } from '../config/localResources'
import { pageSeo } from '../config/seo'

const seo = pageSeo['/rent-assistance-aberdeen']

export function RentAssistancePage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Rent & Utility Assistance', path: '/rent-assistance-aberdeen' },
          ]),
          articleSchema({
            headline: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          faqSchema(assistanceFaqs),
        ]}
      />
      <PageHero
        eyebrow="Community resources"
        title="Aberdeen, SD rent and utility assistance"
        description="Official Aberdeen, Brown County, and South Dakota organizations that publish housing, rent, and energy assistance information."
        image="/images/tenants-multifamily.jpg"
        imageAlt="A modest apartment building with trees and parking"
      />

      <section id="confirm-details" className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-amber-950">
          <p className="font-semibold">Confirm details with each organization</p>
          <p className="mt-2 leading-7">
            Eligibility rules and funding availability change frequently. This page links to official
            sources and does not decide who qualifies. Verify current requirements, hours, and
            application steps directly with each agency.
          </p>
        </div>
      </section>

      <section id="helpline" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-serif text-3xl text-navy">24/7 first call</h2>
        <div className="mt-6">
          <ResourceGrid resources={[assistanceResources.helpline211]} />
        </div>
      </section>

      <section id="housing-assistance" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Housing and rental assistance</h2>
          <div className="mt-8">
            <ResourceGrid
              resources={[
                assistanceResources.aberdeenHousing,
                assistanceResources.section8,
                assistanceResources.ahaEmergencyAid,
                assistanceResources.sdHousing,
                assistanceResources.readyToRent,
                assistanceResources.rentalAssistance,
                assistanceResources.growSd,
                assistanceResources.growRenters,
                assistanceResources.growEmergency,
                assistanceResources.brownCountyWelfare,
                assistanceResources.brownCountyAssistance,
                assistanceResources.journeyHome,
              ]}
            />
          </div>
        </div>
      </section>

      <section id="utility-assistance" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Energy and utility assistance</h2>
          <div className="mt-8">
            <ResourceGrid resources={[assistanceResources.lieap]} />
          </div>
        </div>
      </section>

      <section id="crisis-support" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Additional community and crisis support</h2>
          <div className="mt-8">
            <ResourceGrid
              resources={[assistanceResources.salvationArmy, assistanceResources.safeHarbor]}
            />
          </div>
        </div>
      </section>

      <section id="assistance-faq" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Assistance FAQs</h2>
          <div className="mt-6">
            <FaqList items={assistanceFaqs} />
          </div>
        </div>
      </section>

      <GuideLinks
        title="Related pages"
        links={[
          {
            to: '/renting-in-aberdeen',
            label: 'Renting in Aberdeen',
            text: 'Practical tips for finding a local house or apartment.',
          },
          {
            to: '/tenant-resources',
            label: 'Tenant Resources',
            text: 'AIM resident portal, applications, and office support.',
          },
        ]}
      />
    </>
  )
}
