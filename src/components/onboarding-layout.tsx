import { Outlet, useLocation } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'

const STEPS = [
  { path: '/', label: 'Welcome' },
  { path: '/profile', label: 'Profile' },
  { path: '/confirm', label: 'Confirm' },
] as const

export function OnboardingLayout() {
  const location = useLocation()
  const currentStep = STEPS.findIndex((step) =>
    location.pathname === step.path ||
    (step.path !== '/' && location.pathname.startsWith(step.path)),
  )
  const activeStep = currentStep === -1 ? 0 : currentStep

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-flow-border">
        <div className="mx-auto flex max-w-lg items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-flow-green">
              <span className="text-sm font-bold text-white">F</span>
            </div>
            <span className="text-lg font-semibold tracking-tight text-flow-black">
              Flowcoder
            </span>
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-flow-gray">
            Setup
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-6 pt-8">
        <nav aria-label="Onboarding progress" className="mb-10">
          <ol className="flex items-center gap-2">
            {STEPS.map((step, index) => {
              const isComplete = index < activeStep
              const isActive = index === activeStep

              return (
                <li key={step.path} className="flex flex-1 items-center gap-2">
                  <div
                    className={[
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors',
                      isComplete
                        ? 'bg-flow-green text-white'
                        : isActive
                          ? 'border-2 border-flow-green bg-flow-green-light text-flow-green-dark'
                          : 'border border-flow-border bg-white text-flow-gray',
                    ].join(' ')}
                  >
                    {isComplete ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < STEPS.length - 1 && (
                    <div
                      className={[
                        'h-0.5 flex-1 rounded-full transition-colors',
                        isComplete ? 'bg-flow-green' : 'bg-flow-border',
                      ].join(' ')}
                    />
                  )}
                </li>
              )
            })}
          </ol>
        </nav>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
