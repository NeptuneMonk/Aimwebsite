import { AppfolioListingsEmbed } from '../components/AppfolioListingsEmbed'
import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import { Seo, breadcrumbSchema, localBusinessSchema } from '../components/Seo'
import { appfolio } from '../config/appfolio'

export function AvailableRentalsPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Available Rentals', path: '/available-rentals' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="For tenants"
        title="Apartments and houses for rent in Aberdeen, SD"
        description="Browse AIM’s live AppFolio vacancies on this page, review each listing, and apply from that listing’s Apply Now button."
        image="/images/tenants-multifamily.jpg"
        imageAlt="A modest apartment building with trees and parking"
      />

      <section id="live-listings" className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl bg-navy px-6 py-8 text-white">
          <h2 className="font-serif text-3xl">View live availability</h2>
          <p className="mt-3 max-w-3xl text-white/90">
            AIM posts current rentals on AppFolio. The listings below are AIM’s live AppFolio
            availability, themed in AIM blue. This website does not scrape or invent vacancies.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={appfolio.availableRentals.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-aim px-5 py-3 text-center font-semibold text-white hover:bg-aim-dark"
            >
              Open Full Availability on AppFolio
            </a>
            <a
              href={appfolio.rentalApplications.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-white/40 bg-white/10 px-5 py-3 text-center font-semibold text-white hover:bg-white/20"
            >
              Apply online from a listing
            </a>
          </div>
        </div>

        <div className="mt-8">
          <AppfolioListingsEmbed />
        </div>

        <div id="how-to-apply" className="mt-12 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">1. Browse listings</h3>
            <p className="mt-2 leading-7">
              Review the live houses and apartments on this page, or open the same availability on
              AppFolio.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">2. Review the details</h3>
            <p className="mt-2 leading-7">Each live listing includes the property details AIM has posted for that vacancy.</p>
          </article>
          <article className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">3. Apply from the listing</h3>
            <p className="mt-2 leading-7">Use the Apply Now button on the specific AppFolio listing you want to pursue.</p>
          </article>
        </div>
      </section>

      <section id="preview-listings" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Apply from a live listing</h2>
          <p className="mt-3 max-w-3xl leading-7">
            Current vacancies appear in the live AppFolio listings above. Open a listing to review
            the details AIM posted, then use that listing’s Apply Now button. You can also open the
            full availability page on AppFolio at any time.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#live-listings"
              className="inline-flex items-center justify-center rounded-md bg-aim px-5 py-3 text-center font-semibold text-white hover:bg-aim-dark"
            >
              Back to live listings
            </a>
            <a
              href={appfolio.availableRentals.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-navy bg-white px-5 py-3 text-center font-semibold text-navy hover:bg-surface"
            >
              Open Full Availability on AppFolio
            </a>
          </div>
        </div>
      </section>

      <GuideLinks
        title="Tenant guides"
        links={[
          {
            to: '/renting-in-aberdeen',
            label: 'Renting in Aberdeen, SD',
            text: 'Walkthrough tips, lease basics, and official city resources.',
          },
          {
            to: '/living-in-aberdeen',
            label: 'Living in Aberdeen',
            text: 'Parks, events, and newcomer information.',
          },
        ]}
      />
    </>
  )
}
