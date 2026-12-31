import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { pageSeo } from '../config/seo'
import { site } from '../config/site'
import { absoluteUrl, assetUrl } from '../lib/assets'

type JsonLd = Record<string, unknown>

type SeoProps = {
  jsonLd?: JsonLd[]
  noindex?: boolean
  title?: string
  description?: string
}

const aliasCanonicalPath: Record<string, string> = {
  '/privacy': '/privacy-policy',
  '/owners': '/owner-resources',
  '/owner': '/owner-resources',
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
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

function removeCanonical() {
  document.head.querySelector('link[rel="canonical"]')?.remove()
}

export function Seo({ jsonLd = [], noindex = false, title, description }: SeoProps) {
  const location = useLocation()
  const normalizedPath = normalizePath(location.pathname)
  const seoPath = aliasCanonicalPath[normalizedPath] ?? normalizedPath
  const seo = pageSeo[seoPath]
  const isNotFound = noindex || !seo

  useEffect(() => {
    const pageTitle = title ?? seo?.title ?? 'Page not found | Aberdeen Investment Management Inc.'
    const pageDescription =
      description ?? seo?.description ?? 'The page you requested is not part of this website.'
    const canonical = seo ? absoluteUrl(seo.path) : null
    const image = `${site.domain}${assetUrl(site.ogImagePath).replace(import.meta.env.BASE_URL, '/')}`

    document.title = pageTitle
    upsertMeta('meta[name="description"]', { name: 'description', content: pageDescription })
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: isNotFound ? 'noindex' : 'index,follow',
    })
    if (seo) {
      upsertMeta('meta[name="keywords"]', { name: 'keywords', content: seo.keywords })
    }
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: pageTitle })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: pageDescription })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonical ?? `${site.domain}${normalizedPath === '/' ? '/' : normalizedPath}`,
    })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_US' })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: site.legalName })
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: pageTitle })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: pageDescription })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })
    if (canonical) {
      upsertLink('canonical', canonical)
    } else {
      removeCanonical()
    }

    const existing = document.getElementById('aim-jsonld')
    existing?.remove()
    if (!isNotFound && jsonLd.length > 0) {
      const script = document.createElement('script')
      script.id = 'aim-jsonld'
      script.type = 'application/ld+json'
      script.text = JSON.stringify(jsonLd.length === 1 ? jsonLd[0] : jsonLd)
      document.head.appendChild(script)
    }
    // jsonLd is rebuilt by each page render; stringify keeps the effect stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(jsonLd), seo, isNotFound, title, description, normalizedPath])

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
