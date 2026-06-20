import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, PartyPopper } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useOnboarding } from '@/context/onboarding-context'

export function ConfirmationPage() {
  const navigate = useNavigate()
  const { profile, isComplete, markComplete } = useOnboarding()
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (!profile.name.trim() || !profile.role) {
      navigate('/profile', { replace: true })
    }
  }, [profile, navigate])

  function handleConfirm() {
    markComplete()
    setModalOpen(false)
  }

  if (isComplete) {
    return (
      <div className="pb-16 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-flow-green-light">
          <PartyPopper className="h-10 w-10 text-flow-green" />
        </div>

        <h1 className="mb-3 text-3xl font-bold tracking-tight text-flow-black">
          You&apos;re all set!
        </h1>
        <p className="mx-auto mb-8 max-w-sm text-flow-gray">
          Welcome aboard, {profile.name}. Your Flowcoder workspace is ready to
          go.
        </p>

        <div className="mx-auto max-w-sm rounded-xl border border-flow-border bg-neutral-50 p-6 text-left">
          <div className="flex items-center gap-2 text-sm font-medium text-flow-green-dark">
            <CheckCircle2 className="h-4 w-4" />
            Setup complete
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-flow-gray">Name</dt>
              <dd className="font-medium text-flow-black">{profile.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-flow-gray">Role</dt>
              <dd className="font-medium text-flow-black">{profile.role}</dd>
            </div>
          </dl>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-16">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-flow-black">
        Review your details
      </h1>
      <p className="mb-8 text-flow-gray">
        Make sure everything looks good before finishing setup.
      </p>

      <div className="rounded-xl border border-flow-border bg-white shadow-sm">
        <div className="border-b border-flow-border bg-flow-green-light/50 px-6 py-4">
          <p className="text-sm font-medium text-flow-green-dark">
            Profile summary
          </p>
        </div>
        <dl className="divide-y divide-flow-border px-6">
          <div className="flex justify-between gap-4 py-4">
            <dt className="text-sm text-flow-gray">Name</dt>
            <dd className="text-sm font-medium text-flow-black">
              {profile.name}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-4">
            <dt className="text-sm text-flow-gray">Role</dt>
            <dd className="text-sm font-medium text-flow-black">
              {profile.role}
            </dd>
          </div>
        </dl>
      </div>

      <Button
        size="lg"
        className="mt-8 w-full sm:w-auto"
        onClick={() => setModalOpen(true)}
      >
        Finish setup
      </Button>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm and finish setup?</DialogTitle>
            <DialogDescription>
              Your profile will be saved and your Flowcoder workspace will be
              created with these details.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirm}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
