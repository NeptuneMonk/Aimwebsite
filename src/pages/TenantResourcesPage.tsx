import { Link } from 'react-router-dom'
import { AppfolioLink } from '../components/AppfolioLink'
import { FaqList } from '../components/FaqList'
import { GoogleReviewLink } from '../components/GoogleReviewLink'
import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import { Seo, breadcrumbSchema, faqSchema, localBusinessSchema } from '../components/Seo'
import { appfolio } from '../config/appfolio'
import { tenantFaqs } from '../config/faqs'
import { site } from '../config/site'

export function TenantResourcesPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Tenant Resources', path: '/tenant-resources' },
          ]),
          faqSchema(tenantFaqs),
        ]}
      />
      <PageHero
        eyebrow="Residents"
        title="Tenant resources"
        description="Pay rent, review application steps, and find maintenance support for AIM residents in Aberdeen and surrounding communities."
        image="/images/sample-apartments.jpg"
        imageAlt="A low-rise apartment building with a lawn"
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-navy">Quick access</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <article id="resident-access" className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">Resident Access</h3>
            <p className="mt-2 leading-7">
              Sign in to the AppFolio Resident Portal to manage your resident account.
            </p>
            <AppfolioLink href={appfolio.residentPortal.url} className="mt-4 inline-flex font-semibold text-aim">
              Open Resident Access →
            </AppfolioLink>
          </article>
          <article id="pay-rent" className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">Pay Rent Online</h3>
            <p className="mt-2 leading-7">Rent payments are made after signing in to the Resident Portal.</p>
            <AppfolioLink href={appfolio.residentPortal.url} className="mt-4 inline-flex font-semibold text-aim">
              Pay rent through the portal →
            </AppfolioLink>
          </article>
          <article id="request-maintenance" className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">Request Maintenance</h3>
            <p className="mt-2 leading-7">
              Submit maintenance requests through your Resident Portal, or call {site.phoneDisplay}{' '}
              for urgent issues.
            </p>
            {appfolio.submitMaintenance.url ? (
              <AppfolioLink href={appfolio.submitMaintenance.url} className="mt-4 inline-flex font-semibold text-aim">
                Request Maintenance →
              </AppfolioLink>
            ) : (
              <AppfolioLink href={appfolio.residentPortal.url} className="mt-4 inline-flex font-semibold text-aim">
                Open Resident Access →
              </AppfolioLink>
            )}
          </article>
          <article id="apply" className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">Applying for a Rental</h3>
            <p className="mt-2 leading-7">Browse live listings and apply from the listing’s Apply Now button.</p>
            <Link to="/available-rentals" className="mt-4 inline-flex font-semibold text-aim">
              View available rentals →
            </Link>
          </article>
          <article id="move-in-out" className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">Move-In / Move-Out</h3>
            <p className="mt-2 leading-7">
              AIM takes pictures prior to move-in, completes a move-in video, and conducts a move-out
              inspection.
            </p>
          </article>
          <article id="office-support" className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">Office Support</h3>
            <p className="mt-2 leading-7">
              Call {site.phoneDisplay} or email {site.email}. {site.reachUsNote}
            </p>
            <Link to="/contact" className="mt-4 inline-flex font-semibold text-aim">
              Contact the office →
            </Link>
          </article>
        </div>
      </section>

      <section id="tenant-faq" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Tenant FAQs</h2>
          <div className="mt-6">
            <FaqList items={tenantFaqs} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <GoogleReviewLink className="inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark" />
      </section>

      <GuideLinks
        title="Tenant guides"
        links={[
          {
            to: '/renting-in-aberdeen',
            label: 'Renting in Aberdeen, SD',
            text: 'Walkthrough tips, application prep, and official city resources.',
          },
          {
            to: '/rent-assistance-aberdeen',
            label: 'Rent & Utility Assistance',
            text: 'Official Aberdeen, Brown County, and South Dakota assistance directories.',
          },
        ]}
      />
    </>
  )
}
