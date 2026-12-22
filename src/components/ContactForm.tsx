import { useState, type FormEvent } from 'react'
import { site } from '../config/site'
import { buildMailto } from '../lib/mailto'

const topics = [
  'Owner Consultation Inquiry',
  'Tenant / Rental Question',
  'Maintenance / Resident Support',
  'General Question',
]

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const fallbackError = `We could not send your message. Please call ${site.phoneDisplay} or email ${site.email}.`

function inquirySubject(topic: string, name: string) {
  const detail = [topic, name].filter(Boolean).join(' — ')
  return detail ? `New AIM Website Inquiry — ${detail}` : 'New AIM Website Inquiry'
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const usesDirectSubmit =
    (site.contactForm.provider === 'web3forms' && Boolean(site.contactForm.web3formsAccessKey)) ||
    (site.contactForm.provider === 'formspree' && Boolean(site.contactForm.formspreeFormId))

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const topic = String(data.get('topic') ?? 'General Question')
    const message = String(data.get('message') ?? '').trim()
    const botcheck = data.get('botcheck') != null
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\n${message}`

    if (site.contactForm.provider === 'formspree' && site.contactForm.formspreeFormId) {
      setStatus('submitting')
      try {
        const response = await fetch(`https://formspree.io/f/${site.contactForm.formspreeFormId}`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!response.ok) {
          setStatus('error')
          return
        }
        form.reset()
        setStatus('success')
      } catch {
        setStatus('error')
      }
      return
    }

    if (site.contactForm.provider === 'web3forms' && site.contactForm.web3formsAccessKey) {
      setStatus('submitting')
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: site.contactForm.web3formsAccessKey,
            subject: inquirySubject(topic, name),
            from_name: name,
            replyto: email,
            name,
            email,
            phone,
            topic,
            message,
            botcheck,
          }),
        })
        const result = (await response.json().catch(() => null)) as { success?: boolean } | null
        if (!response.ok || !result?.success) {
          setStatus('error')
          return
        }
        form.reset()
        setStatus('success')
      } catch {
        setStatus('error')
      }
      return
    }

    window.location.href = buildMailto(topic, body)
    setStatus('success')
  }

  const submitting = status === 'submitting'

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      aria-busy={submitting}
    >
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        style={{ display: 'none' }}
      />
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-navy">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          disabled={submitting}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 disabled:bg-surface"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-navy">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          disabled={submitting}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 disabled:bg-surface"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-navy">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          disabled={submitting}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 disabled:bg-surface"
        />
      </div>
      <div>
        <label htmlFor="topic" className="block text-sm font-semibold text-navy">
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          disabled={submitting}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 disabled:bg-surface"
        >
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          disabled={submitting}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 disabled:bg-surface"
        />
      </div>
      <p className="text-sm text-charcoal">
        {usesDirectSubmit
          ? `Send this form and the Aberdeen office will follow up. You can also call ${site.phoneDisplay} or email ${site.email}.`
          : `Submitting opens a prefilled email to ${site.email}, or call our office at ${site.phoneDisplay}.`}
      </p>
      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-aim px-5 py-2.5 font-semibold text-white hover:bg-aim-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? 'Sending…' : 'Send message'}
      </button>
      <div aria-live="polite">
        {status === 'submitting' ? <p className="text-sm text-navy">Sending your message…</p> : null}
        {status === 'success' ? (
          <p className="text-sm text-navy">
            {usesDirectSubmit
              ? 'Thank you. Your message was sent. We will follow up from the Aberdeen office.'
              : `Your email app should open with a prefilled message to ${site.email}.`}
          </p>
        ) : null}
        {status === 'error' ? <p className="text-sm text-navy">{fallbackError}</p> : null}
      </div>
    </form>
  )
}
