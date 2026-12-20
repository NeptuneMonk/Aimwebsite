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
import { livingGuideFaqs } from '../config/faqs'
import { cityResources, communityResources, gfpResources } from '../config/localResources'
import { pageSeo } from '../config/seo'

const seo = pageSeo['/living-in-aberdeen']

export function LivingInAberdeenPage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Living in Aberdeen', path: '/living-in-aberdeen' },
          ]),
          articleSchema({
            headline: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          faqSchema(livingGuideFaqs),
        ]}
      />
      <PageHero
        eyebrow="Local guide"
        title="Living in Aberdeen, SD"
        description="Parks, lakes, events, and official newcomer resources for people relocating to Aberdeen and Brown County."
        image="/images/single-family-street.jpg"
        imageAlt="A quiet residential street with single-family homes"
      />

      <section id="newcomer-overview" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-navy">A practical newcomer overview</h2>
        <div className="mt-3 h-1 w-16 bg-aim" />
        <p className="mt-4 max-w-3xl leading-8">
          Aberdeen, SD is in Brown County in northeastern South Dakota. This guide points to
          official city, state, and community pages for recreation and resident services. It does
          not replace those agencies’ current hours, fees, or program rules.
        </p>
      </section>

      <section id="parks" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Aberdeen Parks, Recreation & Forestry</h2>
          <div className="mt-8">
            <ResourceGrid
              resources={[
                cityResources.parksMain,
                cityResources.wyliePark,
                cityResources.aquaticCenter,
                cityResources.recreationCenter,
                cityResources.parksFacilities,
                cityResources.trails,
                cityResources.trailDescriptions,
                cityResources.trailsBrochure,
                cityResources.leeParkGolf,
              ]}
            />
          </div>
        </div>
      </section>

      <section id="state-parks" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">South Dakota Game, Fish & Parks</h2>
          <div className="mt-8">
            <ResourceGrid
              resources={[
                gfpResources.richmondLake,
                gfpResources.minaLake,
                gfpResources.parkFinder,
                gfpResources.fishing,
                gfpResources.hunting,
                gfpResources.camping,
                gfpResources.thingsToDo,
              ]}
            />
          </div>
        </div>
      </section>

      <section id="community" className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Community, events, and city services</h2>
          <div className="mt-8">
            <ResourceGrid
              resources={[
                communityResources.visitAberdeen,
                communityResources.events,
                communityResources.play,
                communityResources.chamber,
                cityResources.newResident,
                cityResources.utilities,
                cityResources.solidWaste,
                cityResources.recyclingFaq,
                cityResources.snowIce,
              ]}
            />
          </div>
        </div>
      </section>

      <section id="living-faq" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl text-navy">Living in Aberdeen FAQs</h2>
          <div className="mt-6">
            <FaqList items={livingGuideFaqs} />
          </div>
        </div>
      </section>

      <GuideLinks
        title="Related Aberdeen guides"
        links={[
          {
            to: '/renting-in-aberdeen',
            label: 'Renting in Aberdeen',
            text: 'Tips for finding a house or apartment and preparing an application.',
          },
          {
            to: '/available-rentals',
            label: 'Available Rentals',
            text: 'See current AIM vacancies on AppFolio.',
          },
        ]}
      />
    </>
  )
}
