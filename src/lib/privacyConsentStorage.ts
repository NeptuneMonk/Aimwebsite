export const PRIVACY_CONSENT_STORAGE_KEY = 'aim_privacy_consent_v1'

export function readPrivacyConsent(): boolean {
  try {
    return window.localStorage.getItem(PRIVACY_CONSENT_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function writePrivacyConsent(): void {
  try {
    window.localStorage.setItem(PRIVACY_CONSENT_STORAGE_KEY, 'true')
  } catch {
    // Restricted storage environments still keep in-memory consent for this visit.
  }
}
