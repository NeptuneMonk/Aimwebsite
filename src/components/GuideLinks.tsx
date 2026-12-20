import { Link } from 'react-router-dom'

type GuideLink = {
  to: string
  label: string
  text: string
}

export function GuideLinks({ title, links }: { title: string; links: GuideLink[] }) {
  return (
    <section id="guides" className="bg-surface py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-serif text-3xl text-navy">{title}</h2>
        <div className="mt-3 h-1 w-16 bg-aim" />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-aim"
            >
              <span className="block font-semibold text-navy">{link.label}</span>
              <span className="mt-2 block text-sm leading-6 text-slate">{link.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
