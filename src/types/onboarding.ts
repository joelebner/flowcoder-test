export type UserRole = 'Designer' | 'Engineer' | 'PM' | 'Other'

export interface OnboardingProfile {
  name: string
  role: UserRole | ''
}

export const ROLE_OPTIONS: UserRole[] = [
  'Designer',
  'Engineer',
  'PM',
  'Other',
]
