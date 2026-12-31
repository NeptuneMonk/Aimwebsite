import { site } from '../config/site'

type GoogleReviewLinkProps = {
  className?: string
}

export function GoogleReviewLink({ className }: GoogleReviewLinkProps) {
  return (
    <a
      href={site.googleReviewUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      Leave us a Google review
    </a>
  )
}
