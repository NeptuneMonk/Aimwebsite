import { useState, type FormEvent } from 'react'
import { site } from '../config/site'
import { buildMailto } from '../lib/mailto'

const topics = [
  'Owner Consultation Inquiry',
  'Tenant / Rental Question',
  'Maintenance / Resident Support',
  'General Question',
]

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const topic = String(data.get('topic') ?? 'General Question')
    const message = String(data.get('message') ?? '').trim()
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\n${message}`

    if (site.contactForm.provider === 'formspree' && site.contactForm.formspreeFormId) {
      const response = await fetch(`https://formspree.io/f/${site.contactForm.formspreeFormId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      setStatus(response.ok ? 'Thank you. Your message was sent.' : 'The form could not be sent. Please email or call the office.')
      return
    }

    if (site.contactForm.provider === 'web3forms' && site.contactForm.web3formsAccessKey) {
      data.append('access_key', site.contactForm.web3formsAccessKey)
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      setStatus(response.ok ? 'Thank you. Your message was sent.' : 'The form could not be sent. Please email or call the office.')
      return
    }

    window.location.href = buildMailto(topic, body)
    setStatus('Your email app should open with a prefilled message to info@aim.management.')
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-navy">
          Name
        </label>
        <input id="name" name="name" required className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-navy">
          Email
        </label>
        <input id="email" name="email" type="email" required className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-navy">
          Phone
        </label>
        <input id="phone" name="phone" type="tel" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </div>
      <div>
        <label htmlFor="topic" className="block text-sm font-semibold text-navy">
          Topic
        </label>
        <select id="topic" name="topic" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2">
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
      </div>
      <p className="text-sm text-charcoal">
        This form currently opens a prefilled email to {site.email}. It does not submit to a hidden
        server. Formspree or Web3Forms can be enabled later in <code>src/config/site.ts</code>.
      </p>
      <button type="submit" className="rounded-md bg-aim px-5 py-2.5 font-semibold text-white hover:bg-aim-dark">
        Send message
      </button>
      {status ? <p className="text-sm text-navy">{status}</p> : null}
    </form>
  )
}
