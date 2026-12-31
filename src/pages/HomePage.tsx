import { Link } from 'react-router-dom'
import { AppfolioLink } from '../components/AppfolioLink'
import { AppfolioListingsEmbed } from '../components/AppfolioListingsEmbed'
import { GuideLinks } from '../components/GuideLinks'
import { Seo, breadcrumbSchema, localBusinessSchema, websiteSchema } from '../components/Seo'
import { IconBuilding, IconCheck, IconLaptop, IconPin, IconShield } from '../components/Icons'
import { appfolio, appfolioWidgetConfig } from '../config/appfolio'
import { site } from '../config/site'
import { assetUrl } from '../lib/assets'

const trustItems = [
  {
    title: 'Single-Family & Multifamily',
    text: 'Experienced management for houses, apartments, and more.',
    icon: IconBuilding,
  },
  {
    title: 'Local, Experienced Team',
    text: 'Responsive service from people who live and work here.',
    icon: IconPin,
  },
  {
    title: 'Modern & Convenient',
    text: 'Online portals powered by AppFolio.',
    icon: IconLaptop,
  },
  {
    title: 'Secure & Reliable',
    text: 'Your property and information are protected.',
    icon: IconShield,
  },
]

export function HomePage() {
  return (
    <>
      <Seo
        jsonLd={[
          localBusinessSchema(),
          websiteSchema(),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      <section id="hero" className="relative isolate min-h-[34rem] overflow-hidden">
        <img
          src={assetUrl('/images/hero-midwest-ranch.jpg')}
          alt="A modest single-family ranch home with a green lawn and mature trees"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f7f1e6]/95 via-[#f7f1e6]/82 to-transparent" />
        <div className="relative mx-auto flex min-h-[34rem] max-w-6xl items-center px-4 py-16">
          <div className="max-w-2xl">
            <h1 className="text-navy">
              <span className="block font-sans text-base font-semibold tracking-wide text-aim-dark sm:text-lg md:text-xl">
                Aberdeen Investment Management:
              </span>
              <span className="mt-2 block font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
                Investing in You and Your Property.
              </span>
            </h1>
            <div className="mt-4 h-1 w-16 bg-aim" />
            <p className="mt-5 text-lg leading-8 text-slate">
              Professional management for single-family homes and multifamily rental properties
              throughout Aberdeen and the surrounding communities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/property-management"
                className="inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark"
              >
                For Property Owners →
              </Link>
              <Link
                to="/available-rentals"
                className="inline-flex rounded-md border border-navy bg-white px-5 py-3 font-semibold text-navy hover:bg-surface"
              >
                For Tenants →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="why-aim" className="border-y border-slate-200 bg-white" aria-label="Why owners and tenants choose AIM">
        <div className="mx-auto grid max-w-6xl md:grid-cols-4">
          {trustItems.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`px-6 py-8 ${index < trustItems.length - 1 ? 'md:border-r md:border-slate-200' : ''}`}
              >
                <Icon className="h-7 w-7 text-aim" />
                <h2 className="mt-3 font-serif text-lg text-navy">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate">{item.text}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-2">
          <article id="owners" className="overflow-hidden rounded-2xl bg-white shadow-sm md:grid md:grid-cols-2">
            <img
              src={assetUrl('/images/owners-single-family.jpg')}
              alt="A well-kept two-story home with a front porch"
              className="h-56 w-full object-cover md:h-full"
            />
            <div className="bg-[#f3f0ea] p-6">
              <h2 className="font-serif text-2xl text-navy">Owners</h2>
              <p className="mt-3 leading-7 text-slate">
                Protect and grow your investment with full-service management for single-family homes
                and multifamily properties.
              </p>
              <Link to="/property-management" className="mt-5 inline-flex font-semibold text-aim hover:text-aim-dark">
                Learn About Our Management →
              </Link>
            </div>
          </article>

          <article id="tenants" className="overflow-hidden rounded-2xl bg-white shadow-sm md:grid md:grid-cols-2">
            <img
              src={assetUrl('/images/tenants-multifamily.jpg')}
              alt="A modest two-story apartment building with trees and parking"
              className="h-56 w-full object-cover md:h-full"
            />
            <div className="bg-[#f3f0ea] p-6">
              <h2 className="font-serif text-2xl text-navy">Tenants</h2>
              <p className="mt-3 leading-7 text-slate">
                Find a great place to live, whether it’s a house or an apartment, with easy online
                tools and responsive support.
              </p>
              <Link to="/available-rentals" className="mt-5 inline-flex font-semibold text-aim hover:text-aim-dark">
                View Available Rentals →
              </Link>
            </div>
          </article>
        </div>
      </section>

      {appfolioWidgetConfig.featuredPropertyGroup ? (
        <section id="featured-listing" className="bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-serif text-3xl text-navy">Featured rental</h2>
                <div className="mt-3 h-1 w-16 bg-aim" />
                <p className="mt-4 max-w-2xl leading-7 text-slate">
                  This featured vacancy is loaded live from AppFolio. Review the listing, then apply
                  from its Apply Now button.
                </p>
              </div>
              <AppfolioLink
                href={appfolio.availableRentals.url}
                className="font-semibold text-aim hover:text-aim-dark"
              >
                Open Full Availability on AppFolio →
              </AppfolioLink>
            </div>
            <div className="mt-8">
              <AppfolioListingsEmbed
                propertyGroup={appfolioWidgetConfig.featuredPropertyGroup}
                compact
              />
            </div>
            <div className="mt-6">
              <Link
                to="/available-rentals"
                className="inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white hover:bg-aim-dark"
              >
                View all available rentals →
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section id="appfolio" className="px-4 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-2xl bg-navy px-6 py-8 text-white lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold tracking-wide">
              AppFolio
            </p>
            <p className="mt-3 max-w-xl text-lg">
              Powered by AppFolio — Secure, convenient online portals for owners and tenants.
            </p>
          </div>
          <ul className="space-y-2 text-sm">
            {['Pay Rent Online', 'Request & Track Maintenance', 'View Statements & Documents'].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <IconCheck className="h-4 w-4 text-aim" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="properties" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-serif text-3xl text-navy">Properties We Manage</h2>
              <div className="mt-3 h-1 w-16 bg-aim" />
            </div>
            <Link to="/property-management" className="font-semibold text-aim hover:text-aim-dark">
              Learn More About Our Services →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="relative min-h-72 overflow-hidden rounded-2xl">
              <img
                src={assetUrl('/images/single-family-street.jpg')}
                alt="A quiet residential street with single-family homes"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
              <div className="relative flex h-full min-h-72 flex-col justify-end p-6 text-white">
                <IconBuilding className="h-8 w-8" />
                <h3 className="mt-3 font-serif text-2xl">Single-Family Homes</h3>
                <p className="mt-2">Quality rental homes in great neighborhoods.</p>
              </div>
            </article>
            <article className="relative min-h-72 overflow-hidden rounded-2xl">
              <img
                src={assetUrl('/images/multifamily-community.jpg')}
                alt="A low-rise multifamily apartment community with lawns and parking"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
              <div className="relative flex h-full min-h-72 flex-col justify-end p-6 text-white">
                <IconBuilding className="h-8 w-8" />
                <h3 className="mt-3 font-serif text-2xl">Multifamily Properties</h3>
                <p className="mt-2">Professionally managed apartment communities.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="consultation" className="bg-aim px-4 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-serif text-3xl">Own a rental in Aberdeen, SD?</h2>
            <p className="mt-3 max-w-2xl text-white/90">
              Talk with our local team about full-service management for single-family homes and
              multifamily properties in Aberdeen and surrounding communities.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex rounded-md bg-white px-5 py-3 font-semibold text-navy hover:bg-surface"
          >
            Request an Owner Consultation →
          </Link>
        </div>
      </section>

      <GuideLinks
        title="Aberdeen guides"
        links={[
          {
            to: '/renting-in-aberdeen',
            label: 'Renting in Aberdeen, SD',
            text: 'Practical tips for finding a house or apartment and preparing an application.',
          },
          {
            to: '/choosing-a-property-manager',
            label: 'Choosing a Property Manager',
            text: 'What Aberdeen and Brown County owners should look for.',
          },
          {
            to: '/living-in-aberdeen',
            label: 'Living in Aberdeen',
            text: 'Parks, lakes, events, and official newcomer resources.',
          },
          {
            to: '/rent-assistance-aberdeen',
            label: 'Rent & Utility Assistance',
            text: 'Official housing and utility assistance directories.',
          },
        ]}
      />

      <p className="sr-only">{site.legalName}</p>
    </>
  )
}
