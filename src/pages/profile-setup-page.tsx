import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useOnboarding } from '@/context/onboarding-context'
import { ROLE_OPTIONS, type UserRole } from '@/types/onboarding'

export function ProfileSetupPage() {
  const navigate = useNavigate()
  const { profile, setProfile } = useOnboarding()
  const [nameError, setNameError] = useState('')
  const [roleError, setRoleError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = profile.name.trim()
    let hasError = false

    if (!trimmedName) {
      setNameError('Please enter your name.')
      hasError = true
    } else {
      setNameError('')
    }

    if (!profile.role) {
      setRoleError('Please select your role.')
      hasError = true
    } else {
      setRoleError('')
    }

    if (hasError) return

    setProfile({ name: trimmedName })
    navigate('/confirm')
  }

  return (
    <div className="pb-16">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-flow-black">
        Set up your profile
      </h1>
      <p className="mb-8 text-flow-gray">
        Tell us a bit about yourself so we can tailor your workspace.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            placeholder="Alex Morgan"
            value={profile.name}
            onChange={(event) => {
              setProfile({ name: event.target.value })
              if (nameError) setNameError('')
            }}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? 'name-error' : undefined}
          />
          {nameError && (
            <p id="name-error" className="text-sm text-red-600">
              {nameError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="role">Your role</Label>
          <Select
            value={profile.role || undefined}
            onValueChange={(value: UserRole) => {
              setProfile({ role: value })
              if (roleError) setRoleError('')
            }}
          >
            <SelectTrigger id="role" aria-invalid={Boolean(roleError)}>
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {ROLE_OPTIONS.map((role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {roleError && (
            <p className="text-sm text-red-600">{roleError}</p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </div>
  )
}
