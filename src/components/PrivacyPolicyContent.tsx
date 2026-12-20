import type { ReactNode } from 'react'
import { messagingPrivacyPolicy, mainPrivacyPolicy, type PrivacyDocument } from '../data/privacyPolicy'

const EMAIL_SPLIT_PATTERN = /([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi
const EMAIL_MATCH_PATTERN = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i

function renderTextWithEmails(text: string): ReactNode[] {
  return text.split(EMAIL_SPLIT_PATTERN).map((part, index) => {
    if (EMAIL_MATCH_PATTERN.test(part)) {
      return (
        <a key={`${part}-${index}`} href={`mailto:${part}`} className="font-semibold text-aim">
          {part}
        </a>
      )
    }
    return <span key={`${part}-${index}`}>{part}</span>
  })
}

function PrivacyDocumentView({
  document,
  compact,
}: {
  document: PrivacyDocument
  compact: boolean
}) {
  const sectionHeadingClass = compact ? 'mt-5 font-serif text-lg text-navy' : 'mt-8 font-serif text-2xl text-navy'
  const paragraphClass = compact ? 'mt-2 text-sm leading-6 text-slate' : 'mt-3 leading-8'

  return (
    <article id={document.id}>
      <h2 className={compact ? 'font-serif text-xl text-navy' : 'font-serif text-3xl text-navy'}>
        {document.title}
      </h2>
      {document.sections.map((section) => (
        <section key={`${document.id}-${section.title}`}>
          {section.title === document.title ? null : (
            <h3 className={sectionHeadingClass}>{section.title}</h3>
          )}
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.text} className={paragraphClass}>
              {paragraph.lead ? <strong>{paragraph.lead} </strong> : null}
              {renderTextWithEmails(paragraph.text)}
            </p>
          ))}
        </section>
      ))}
    </article>
  )
}

export function PrivacyPolicyContent({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'space-y-8' : 'space-y-14'}>
      <PrivacyDocumentView document={mainPrivacyPolicy} compact={compact} />
      <PrivacyDocumentView document={messagingPrivacyPolicy} compact={compact} />
    </div>
  )
}
