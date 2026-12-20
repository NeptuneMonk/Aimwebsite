import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { pageSeo } from '../config/seo'
import { site } from '../config/site'
import { absoluteUrl, assetUrl } from '../lib/assets'

type JsonLd = Record<string, unknown>

type SeoProps = {
  jsonLd?: JsonLd[]
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value)
  }
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export function Seo({ jsonLd = [] }: SeoProps) {
  const location = useLocation()
  const seo = pageSeo[location.pathname] ?? pageSeo['/']

  useEffect(() => {
    const canonical = absoluteUrl(seo.path)
    const image = `${site.domain}${assetUrl(site.ogImagePath).replace(import.meta.env.BASE_URL, '/')}`

    document.title = seo.title
    upsertMeta('meta[name="description"]', { name: 'description', content: seo.description })
    upsertMeta('meta[name="keywords"]', { name: 'keywords', content: seo.keywords })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_US' })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: site.legalName })
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })
    upsertLink('canonical', canonical)

    const existing = document.getElementById('aim-jsonld')
    existing?.remove()
    const script = document.createElement('script')
    script.id = 'aim-jsonld'
    script.type = 'application/ld+json'
    script.text = JSON.stringify(jsonLd.length === 1 ? jsonLd[0] : jsonLd)
    document.head.appendChild(script)
    // jsonLd is rebuilt by each page render; stringify keeps the effect stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(jsonLd), seo])

  return null
}

export function localBusinessSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'LocalBusiness'],
    name: site.legalName,
    alternateName: site.shortName,
    url: `${site.domain}/`,
    logo: `${site.domain}${site.logoPath}`,
    image: `${site.domain}${site.ogImagePath}`,
    telephone: site.phoneTel,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHours: site.hoursSchema,
    areaServed: site.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
  }
}

export function websiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.legalName,
    url: `${site.domain}/`,
    publisher: {
      '@type': 'Organization',
      name: site.legalName,
      logo: `${site.domain}${site.logoPath}`,
    },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function articleSchema(article: {
  headline: string
  description: string
  path: string
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline,
    description: article.description,
    url: absoluteUrl(article.path),
    author: {
      '@type': 'Organization',
      name: site.legalName,
    },
    publisher: {
      '@type': 'Organization',
      name: site.legalName,
      logo: {
        '@type': 'ImageObject',
        url: `${site.domain}${site.logoPath}`,
      },
    },
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
