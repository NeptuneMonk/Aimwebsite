import { site } from '../config/site'

export function buildMailto(subject: string, body: string): string {
  const params = new URLSearchParams({
    subject,
    body,
  })
  return `mailto:${site.email}?${params.toString()}`
}

export const inquiryMailtos = {
  owner: buildMailto(
    'Owner Consultation Inquiry',
    'Hello AIM team,\n\nI would like to discuss property management for a rental in the Aberdeen area.\n\nName:\nPhone:\nProperty address or city:\nProperty type (single-family / multifamily):\n\nThank you.',
  ),
  tenant: buildMailto(
    'Tenant / Rental Question',
    'Hello AIM team,\n\nI have a rental question.\n\nName:\nPhone:\nQuestion:\n\nThank you.',
  ),
  maintenance: buildMailto(
    'Maintenance / Resident Support',
    'Hello AIM team,\n\nI need resident or maintenance support.\n\nName:\nPhone:\nProperty address:\nIssue:\n\nThank you.',
  ),
}
