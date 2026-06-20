import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { OnboardingProfile } from '@/types/onboarding'

interface OnboardingContextValue {
  profile: OnboardingProfile
  setProfile: (updates: Partial<OnboardingProfile>) => void
  isComplete: boolean
  markComplete: () => void
}

const defaultProfile: OnboardingProfile = {
  name: '',
  role: '',
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<OnboardingProfile>(defaultProfile)
  const [isComplete, setIsComplete] = useState(false)

  const value = useMemo<OnboardingContextValue>(
    () => ({
      profile,
      setProfile: (updates) =>
        setProfileState((current) => ({ ...current, ...updates })),
      isComplete,
      markComplete: () => setIsComplete(true),
    }),
    [profile, isComplete],
  )

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const context = useContext(OnboardingContext)
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider')
  }
  return context
}
