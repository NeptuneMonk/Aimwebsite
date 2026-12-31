import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export function NotFoundPage() {
  return (
    <>
      <Seo noindex title="Page not found | Aberdeen Investment Management Inc." />
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl text-navy">Page not found</h1>
        <p className="mt-4 leading-7">The page you requested is not part of this website.</p>
        <Link to="/" className="mt-6 inline-flex rounded-md bg-aim px-5 py-3 font-semibold text-white">
          Return home
        </Link>
      </section>
    </>
  )
}
