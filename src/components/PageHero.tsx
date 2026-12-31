import { assetUrl } from '../lib/assets'

type PageHeroProps = {
  eyebrow?: string
  title: string
  description?: string
  image: string
  imageAlt: string
}

export function PageHero({ eyebrow, title, description, image, imageAlt }: PageHeroProps) {
  return (
    <section id="page-hero" className="relative isolate overflow-hidden bg-navy">
      <img
        src={assetUrl(image)}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#f7f1e6]/95 via-[#f7f1e6]/80 to-[#f7f1e6]/25" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
        {eyebrow ? <p className="text-sm font-semibold uppercase tracking-wide text-aim-dark">{eyebrow}</p> : null}
        <h1 className="mt-2 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl">{title}</h1>
        <div className="mt-4 h-1 w-16 bg-aim" />
        {description ? <p className="mt-4 max-w-2xl text-lg leading-8 text-slate">{description}</p> : null}
      </div>
    </section>
  )
}
