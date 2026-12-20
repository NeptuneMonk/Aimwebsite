import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import { Seo, breadcrumbSchema, localBusinessSchema } from '../components/Seo'
import { appfolio } from '../config/appfolio'
import { sampleListings, sampleListingsNotice } from '../config/sampleListings'
import { assetUrl } from '../lib/assets'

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
        description="Current vacancies are listed on AppFolio. Browse live availability, review each listing, and apply from that listing’s Apply Now button."
        image="/images/tenants-multifamily.jpg"
        imageAlt="A modest apartment building with trees and parking"
      />

      <section id="live-listings" className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl bg-navy px-6 py-8 text-white">
          <h2 className="font-serif text-3xl">View live availability</h2>
          <p className="mt-3 max-w-3xl text-white/90">
            AIM posts current rentals on AppFolio. This website does not invent or republish live
            vacancies. Open the listings page to see what is available now.
          </p>
          <a
            href={appfolio.availableRentals.url}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark"
          >
            View Available Rentals on AppFolio →
          </a>
        </div>

        <div id="how-to-apply" className="mt-12 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 p-5">
            <h3 className="font-serif text-xl text-navy">1. Browse listings</h3>
            <p className="mt-2 leading-7">Open the AppFolio listings page and review current houses and apartments.</p>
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
          {sampleListingsNotice.enabled ? (
            <>
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-950">
                <p className="font-semibold">Sample Preview Only</p>
                <p className="mt-1 text-sm">{sampleListingsNotice.banner}</p>
              </div>
              <h2 className="mt-8 font-serif text-3xl text-navy">Sample listing layout</h2>
              <p className="mt-3 max-w-3xl leading-7">
                These cards are development previews only. They are not current AIM vacancies, rents, or
                addresses.
              </p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {sampleListings.map((listing) => (
                  <article key={listing.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <img src={assetUrl(listing.image)} alt={listing.imageAlt} className="h-52 w-full object-cover" />
                    <div className="p-5">
                      <p className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950">
                        {sampleListingsNotice.badge}
                      </p>
                      <h3 className="mt-3 font-serif text-2xl text-navy">{listing.title}</h3>
                      <p className="mt-1 text-sm font-medium text-aim-dark">{listing.type}</p>
                      <p className="mt-1 text-sm text-charcoal">{listing.locationLabel}</p>
                      <p className="mt-3 leading-7">{listing.summary}</p>
                      <a
                        href={appfolio.availableRentals.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex font-semibold text-aim hover:text-aim-dark"
                      >
                        View live availability on AppFolio →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="font-serif text-3xl text-navy">Listing previews</h2>
              <p className="mt-3 max-w-3xl leading-7">
                Current vacancies are listed on AppFolio. Open the live listings page to review houses
                and apartments and apply from the listing you want to pursue.
              </p>
              <a
                href={appfolio.availableRentals.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark"
              >
                View Available Rentals on AppFolio →
              </a>
            </>
          )}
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
