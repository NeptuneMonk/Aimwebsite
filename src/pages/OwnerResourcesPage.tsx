import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AppfolioLink } from '../components/AppfolioLink'
import { FaqList } from '../components/FaqList'
import { GoogleReviewLink } from '../components/GoogleReviewLink'
import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import { PendingLinkNotice } from '../components/PendingLinkNotice'
import { Seo, breadcrumbSchema, faqSchema, localBusinessSchema } from '../components/Seo'
import { appfolio } from '../config/appfolio'
import { ownerFaqs } from '../config/faqs'

const onboarding = [
  'Contact AIM to request an owner consultation.',
  'Meet in person at the rental property to discuss the property and process.',
  'AIM documents condition with move-in pictures and a move-in video when a tenancy begins.',
  'Professional photos are taken when the property is accepted into management, at the company’s expense.',
  'Applicants are screened before a tenancy is approved.',
]

export function OwnerResourcesPage() {
  const [noticeOpen, setNoticeOpen] = useState(false)

  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Owner Resources', path: '/owner-resources' },
          ]),
          faqSchema(ownerFaqs),
        ]}
      />
      <PageHero
        eyebrow="Owners"
        title="Property owner resources"
        description="Portal access, reporting, inspections, and onboarding information for owners of Aberdeen-area rentals."
        image="/images/single-family-street.jpg"
        imageAlt="A residential street with single-family homes"
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <article id="owner-portal" className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-serif text-2xl text-navy">Owner Portal</h2>
            <p className="mt-3 leading-7">
              {appfolio.ownerPortal.url
                ? 'Sign in to the AppFolio Owner Portal to review your account. If you need help getting access, call 605.225.8520 or email info@aim.management.'
                : 'Need Owner Portal access? Call our office at 605.225.8520 or email info@aim.management and we’ll get you right in.'}
            </p>
            {appfolio.ownerPortal.url ? (
              <AppfolioLink href={appfolio.ownerPortal.url} className="mt-4 inline-flex font-semibold text-aim">
                Open Owner Portal →
              </AppfolioLink>
            ) : (
              <button type="button" onClick={() => setNoticeOpen(true)} className="mt-4 font-semibold text-aim">
                Get Owner Portal help →
              </button>
            )}
          </article>
          <article id="owner-statements" className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-serif text-2xl text-navy">Statements and documents</h2>
            <p className="mt-3 leading-7">
              AIM uses AppFolio so owners and tenants can use secure online portals. For statements
              and documents, call 605.225.8520 or email info@aim.management.
            </p>
          </article>
          <article id="inspections" className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-serif text-2xl text-navy">Inspection transparency</h2>
            <p className="mt-3 leading-7">
              AIM completes a move-in video, three- and nine-month walk-throughs, and a move-out
              inspection. Additional inspections are available if requested. Pictures are taken prior
              to move-in to document property condition.
            </p>
          </article>
          <article id="maintenance-communication" className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-serif text-2xl text-navy">Maintenance communication</h2>
            <p className="mt-3 leading-7">
              AIM’s software supports communication through texts and emails so owners and tenants can
              stay informed, including when repairs are needed.
            </p>
          </article>
        </div>
      </section>

      <section id="onboarding" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Onboarding steps</h2>
          <ol className="mt-6 space-y-3">
            {onboarding.map((step, index) => (
              <li key={step} className="rounded-xl bg-white p-4 shadow-sm">
                <span className="font-semibold text-aim">{index + 1}.</span> {step}
              </li>
            ))}
          </ol>
          <Link to="/contact" className="mt-8 inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white">
            Request an Owner Consultation →
          </Link>
        </div>
      </section>

      <section id="owner-faq" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Owner FAQs</h2>
          <div className="mt-6">
            <FaqList items={ownerFaqs} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <GoogleReviewLink className="inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark" />
      </section>

      <GuideLinks
        title="Owner guides"
        links={[
          {
            to: '/choosing-a-property-manager',
            label: 'Choosing a Property Manager',
            text: 'Inspection, screening, photography, and reporting questions to ask.',
          },
          {
            to: '/property-management',
            label: 'Property Management',
            text: 'AIM’s owner services for Aberdeen-area rentals.',
          },
        ]}
      />

      <PendingLinkNotice
        open={noticeOpen}
        title="Need Owner Portal access?"
        onClose={() => setNoticeOpen(false)}
      >
        <p>
          Call our office at 605.225.8520 or email info@aim.management and we’ll get you right in.
        </p>
      </PendingLinkNotice>
    </>
  )
}
