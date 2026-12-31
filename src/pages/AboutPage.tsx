import { Link } from 'react-router-dom'
import { GoogleReviewLink } from '../components/GoogleReviewLink'
import { GuideLinks } from '../components/GuideLinks'
import { PageHero } from '../components/PageHero'
import { Seo, breadcrumbSchema, localBusinessSchema } from '../components/Seo'
import { site } from '../config/site'
import { team } from '../config/team'
import { assetUrl } from '../lib/assets'

export function AboutPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About AIM', path: '/about' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="About AIM"
        title="About Aberdeen Investment Management"
        image="/images/aim-hero-small-house.jpg"
        imageAlt="A single-story home with a landscaped front yard"
      />

      <section id="who-we-are" className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-3xl space-y-5 leading-8">
          <p>
            At AIM, our motto has always been simple: we're investing in you. Melanie Bobby has been
            helping Aberdeen property owners, buyers, and renters since 2013, and in 2023 that
            experience became Aberdeen Investment Management, a company focused completely on local
            property management.
          </p>
          <p>
            We're not a faraway call center. We live here, we know these neighborhoods, and we treat
            every property like it's our own. That means quick answers, honest communication, and
            taking care of the details so owners can enjoy their investment instead of worrying about
            it.
          </p>
          <p>
            Whether you own one rental or a growing portfolio, or you're looking for your next place
            to call home, AIM is here to invest in you.
          </p>
        </div>
      </section>

      <section id="team" className="bg-surface py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-2">
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <img
              src={assetUrl(team.melanie.photo)}
              alt={team.melanie.photoAlt}
              className="mx-auto h-[28rem] w-full max-w-md object-contain object-top bg-white"
            />
            <div className="p-6">
              <h2 className="font-serif text-3xl text-navy">{team.melanie.name}</h2>
              <p className="mt-1 font-semibold text-aim-dark">{team.melanie.role}</p>
              {team.melanie.bio.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-7">
                  {paragraph}
                </p>
              ))}
              <ul className="mt-4 list-disc space-y-1 pl-5">
                {team.melanie.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {team.melanie.showDirectPhone ? (
                <p className="mt-4">
                  Direct:{' '}
                  <a href={`tel:${team.melanie.directPhoneTel}`} className="font-semibold text-aim">
                    {team.melanie.directPhoneDisplay}
                  </a>
                </p>
              ) : null}
            </div>
          </article>

          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex h-40 items-center justify-center rounded-xl bg-surface text-navy">
              <span className="font-serif text-4xl">R</span>
            </div>
            <h2 className="mt-6 font-serif text-3xl text-navy">{team.riley.name}</h2>
            <p className="mt-4 leading-7">
              Email:{' '}
              <a href={`mailto:${team.riley.email}`} className="font-semibold text-aim">
                {team.riley.email}
              </a>
            </p>
          </article>
        </div>
      </section>

      <section id="local-market" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-navy">Local market focus</h2>
        <p className="mt-4 max-w-3xl leading-8">
          AIM’s work is focused on Aberdeen, SD and surrounding communities, including rural towns in
          the area. The office is at {site.address.display}. {site.reachUsNote}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/contact" className="inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white">
            Contact AIM →
          </Link>
          <GoogleReviewLink className="inline-flex rounded-md border border-navy bg-white px-5 py-3 font-semibold text-navy hover:bg-surface" />
        </div>
      </section>

      <GuideLinks
        title="Aberdeen guides"
        links={[
          {
            to: '/living-in-aberdeen',
            label: 'Living in Aberdeen',
            text: 'Parks, lakes, events, and official newcomer resources.',
          },
          {
            to: '/renting-in-aberdeen',
            label: 'Renting in Aberdeen, SD',
            text: 'Practical tips for finding a local house or apartment.',
          },
        ]}
      />
    </>
  )
}
