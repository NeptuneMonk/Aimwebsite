import type { LocalResource } from '../config/localResources'

export function ResourceCard({ resource }: { resource: LocalResource }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-serif text-xl text-navy">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-aim"
        >
          {resource.name}
        </a>
      </h3>
      <p className="mt-2 leading-7 text-slate">{resource.description}</p>
      {resource.address ? <p className="mt-2 text-sm text-charcoal">{resource.address}</p> : null}
      {resource.phone ? (
        <p className="mt-1 text-sm font-medium text-navy">Phone: {resource.phone}</p>
      ) : null}
      {resource.note ? <p className="mt-2 text-sm leading-6 text-charcoal">{resource.note}</p> : null}
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex font-semibold text-aim hover:text-aim-dark"
      >
        Visit official page →
      </a>
    </article>
  )
}

export function ResourceGrid({ resources }: { resources: LocalResource[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {resources.map((resource) => (
        <ResourceCard key={resource.url} resource={resource} />
      ))}
    </div>
  )
}
