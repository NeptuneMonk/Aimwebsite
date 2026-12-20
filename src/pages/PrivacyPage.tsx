import { PrivacyPolicyContent } from '../components/PrivacyPolicyContent'
import { Seo, breadcrumbSchema } from '../components/Seo'

export function PrivacyPage() {
  return (
    <>
      <Seo
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy-policy' },
          ]),
        ]}
      />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-4xl text-navy">Privacy Policy</h1>
        <div className="mt-4 h-1 w-16 bg-aim" />
        <nav className="mt-6 flex flex-wrap gap-3 text-sm" aria-label="Privacy policy sections">
          <a href="#main-privacy-policy" className="font-semibold text-aim hover:text-aim-dark">
            Aberdeen Investment Management Privacy Policy
          </a>
          <a href="#messaging-privacy-policy" className="font-semibold text-aim hover:text-aim-dark">
            Messaging Privacy Policy
          </a>
        </nav>
        <div className="mt-10">
          <PrivacyPolicyContent />
        </div>
      </section>
    </>
  )
}
