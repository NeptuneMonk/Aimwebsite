import { ContactForm } from '../components/ContactForm'
import { PageHero } from '../components/PageHero'
import { Seo, breadcrumbSchema, localBusinessSchema } from '../components/Seo'
import { site } from '../config/site'
import { inquiryMailtos } from '../lib/mailto'

export function ContactPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title="Contact Aberdeen Investment Management"
        description="Call, email, or visit the Aberdeen office. Use a prefilled email if you want to start an owner, tenant, or maintenance conversation."
        image="/images/hero-midwest-ranch.jpg"
        imageAlt="A modest single-family ranch home with a green lawn"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl text-navy">Office</h2>
          <div className="mt-4 space-y-2 leading-7">
            <p>{site.address.display}</p>
            <p>
              Phone:{' '}
              <a href={`tel:${site.phoneTel}`} className="font-semibold text-aim">
                {site.phoneDisplay}
              </a>
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-aim">
                {site.email}
              </a>
            </p>
            <p>Hours: {site.hoursDisplay}</p>
          </div>

          <div className="mt-8 space-y-3">
            <a href={inquiryMailtos.owner} className="block rounded-xl border border-slate-200 px-4 py-3 font-semibold text-navy hover:bg-surface">
              Owner Consultation Inquiry
            </a>
            <a href={inquiryMailtos.tenant} className="block rounded-xl border border-slate-200 px-4 py-3 font-semibold text-navy hover:bg-surface">
              Tenant / Rental Question
            </a>
            <a href={inquiryMailtos.maintenance} className="block rounded-xl border border-slate-200 px-4 py-3 font-semibold text-navy hover:bg-surface">
              Maintenance / Resident Support
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
            <iframe
              title="Map of the Aberdeen Investment Management office"
              src={site.maps.embedUrl}
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a href={site.maps.directionsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex font-semibold text-aim">
            Open in Google Maps →
          </a>
        </div>

        <div>
          <h2 className="font-serif text-3xl text-navy">Send a message</h2>
          <p className="mt-3 leading-7">
            The form below prepares a prefilled email. It does not post to a website backend.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
