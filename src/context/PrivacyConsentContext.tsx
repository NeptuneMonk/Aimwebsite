import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { readPrivacyConsent, writePrivacyConsent } from '../lib/privacyConsentStorage'

type PendingAction = () => void

type PrivacyConsentContextValue = {
  hasConsented: boolean
  isModalOpen: boolean
  requestConsent: (action?: PendingAction) => void
  openConsentModal: (action?: PendingAction) => void
  agreeAndContinue: () => void
  closeConsentModal: () => void
}

const PrivacyConsentContext = createContext<PrivacyConsentContextValue | null>(null)

export function PrivacyConsentProvider({ children }: { children: ReactNode }) {
  const [hasConsented, setHasConsented] = useState(() =>
    typeof window === 'undefined' ? false : readPrivacyConsent(),
  )
  const [isModalOpen, setIsModalOpen] = useState(false)
  const pendingActionRef = useRef<PendingAction | null>(null)

  const openConsentModal = useCallback((action?: PendingAction) => {
    pendingActionRef.current = action ?? null
    setIsModalOpen(true)
  }, [])

  const closeConsentModal = useCallback(() => {
    pendingActionRef.current = null
    setIsModalOpen(false)
  }, [])

  const requestConsent = useCallback(
    (action?: PendingAction) => {
      if (hasConsented) {
        action?.()
        return
      }
      openConsentModal(action)
    },
    [hasConsented, openConsentModal],
  )

  const agreeAndContinue = useCallback(() => {
    writePrivacyConsent()
    setHasConsented(true)
    setIsModalOpen(false)
    const action = pendingActionRef.current
    pendingActionRef.current = null
    action?.()
  }, [])

  const value = useMemo(
    () => ({
      hasConsented,
      isModalOpen,
      requestConsent,
      openConsentModal,
      agreeAndContinue,
      closeConsentModal,
    }),
    [agreeAndContinue, closeConsentModal, hasConsented, isModalOpen, openConsentModal, requestConsent],
  )

  return <PrivacyConsentContext.Provider value={value}>{children}</PrivacyConsentContext.Provider>
}

export function usePrivacyConsent(): PrivacyConsentContextValue {
  const context = useContext(PrivacyConsentContext)
  if (!context) {
    throw new Error('usePrivacyConsent must be used within PrivacyConsentProvider')
  }
  return context
}
