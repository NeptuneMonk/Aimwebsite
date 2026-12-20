import { Seo, breadcrumbSchema } from '../components/Seo'
import { site } from '../config/site'

export function PrivacyPage() {
  return (
    <>
      <Seo
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy' },
          ]),
        ]}
      />
      <section id="privacy-policy" className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-4xl text-navy">Privacy Policy</h1>
        <div className="mt-4 h-1 w-16 bg-aim" />
        <p className="mt-6 leading-8">
          This summary follows the privacy policy published by Aberdeen Investment Management,
          effective January 2020. The company owns and operates {site.domain}.
        </p>
        <h2 className="mt-8 font-serif text-2xl text-navy">Information collection and use</h2>
        <p className="mt-3 leading-8">
          The site may ask for personally identifiable information such as a name or email address.
          Like many site operators, it may also collect log data such as IP address, browser type,
          pages visited, and time spent on those pages. Cookies may be used to remember preferences
          and gather usage statistics.
        </p>
        <h2 className="mt-8 font-serif text-2xl text-navy">Sharing and security</h2>
        <p className="mt-3 leading-8">
          Personal information is not sold, traded, or rented without consent. It may be shared with
          vendors who perform services for the company, only as needed to provide those services. No
          method of internet transmission or electronic storage is 100% secure.
        </p>
        <h2 className="mt-8 font-serif text-2xl text-navy">Children</h2>
        <p className="mt-3 leading-8">
          The site is not intended for children under 13, and the company does not knowingly collect
          personal information from children under 13.
        </p>
        <h2 className="mt-8 font-serif text-2xl text-navy">Contact</h2>
        <p className="mt-3 leading-8">
          Questions about this policy can be sent to{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-aim">
            {site.email}
          </a>
          .
        </p>
      </section>
    </>
  )
}
