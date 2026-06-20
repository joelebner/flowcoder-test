import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { OnboardingProvider } from '@/context/onboarding-context'
import { OnboardingLayout } from '@/components/onboarding-layout'
import { WelcomePage } from '@/pages/welcome-page'
import { ProfileSetupPage } from '@/pages/profile-setup-page'
import { ConfirmationPage } from '@/pages/confirmation-page'

export default function App() {
  return (
    <BrowserRouter>
      <OnboardingProvider>
        <Routes>
          <Route element={<OnboardingLayout />}>
            <Route index element={<WelcomePage />} />
            <Route path="profile" element={<ProfileSetupPage />} />
            <Route path="confirm" element={<ConfirmationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </OnboardingProvider>
    </BrowserRouter>
  )
}
