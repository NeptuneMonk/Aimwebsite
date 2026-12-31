import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PrivacyConsentProvider } from './context/PrivacyConsentContext'
import { AboutPage } from './pages/AboutPage'
import { AvailableRentalsPage } from './pages/AvailableRentalsPage'
import { ChoosingPropertyManagerPage } from './pages/ChoosingPropertyManagerPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { LivingInAberdeenPage } from './pages/LivingInAberdeenPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OwnerResourcesPage } from './pages/OwnerResourcesPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { PropertyManagementPage } from './pages/PropertyManagementPage'
import { RentAssistancePage } from './pages/RentAssistancePage'
import { RentingInAberdeenPage } from './pages/RentingInAberdeenPage'
import { TenantResourcesPage } from './pages/TenantResourcesPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <PrivacyConsentProvider>
      <BrowserRouter basename={basename === '/' ? undefined : basename}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/property-management" element={<PropertyManagementPage />} />
            <Route path="/available-rentals" element={<AvailableRentalsPage />} />
            <Route path="/tenant-resources" element={<TenantResourcesPage />} />
            <Route path="/owner-resources" element={<OwnerResourcesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/renting-in-aberdeen" element={<RentingInAberdeenPage />} />
            <Route path="/choosing-a-property-manager" element={<ChoosingPropertyManagerPage />} />
            <Route path="/living-in-aberdeen" element={<LivingInAberdeenPage />} />
            <Route path="/rent-assistance-aberdeen" element={<RentAssistancePage />} />
            <Route path="/privacy-policy" element={<PrivacyPage />} />
            <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/privacy/" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/owners" element={<Navigate to="/owner-resources" replace />} />
            <Route path="/owners/" element={<Navigate to="/owner-resources" replace />} />
            <Route path="/owner" element={<Navigate to="/owner-resources" replace />} />
            <Route path="/owner/" element={<Navigate to="/owner-resources" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PrivacyConsentProvider>
  )
}
