import { useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="pb-16">
      <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-flow-green-light px-3 py-1 text-sm font-medium text-flow-green-dark">
        <Sparkles className="h-4 w-4" />
        Welcome to Flowcoder
      </div>

      <h1 className="mb-4 text-4xl font-bold tracking-tight text-flow-black">
        Ship projects with clarity
      </h1>

      <p className="mb-10 max-w-md text-lg leading-relaxed text-flow-gray">
        Flowcoder helps teams plan, track, and deliver work without the chaos.
        Let&apos;s get your workspace set up in under a minute.
      </p>

      <div className="space-y-4 rounded-xl border border-flow-border bg-neutral-50 p-6">
        <ul className="space-y-3 text-sm text-flow-gray">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-flow-green" />
            Unified boards for every team
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-flow-green" />
            Smart timelines that stay in sync
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-flow-green" />
            Built for designers, engineers, and PMs alike
          </li>
        </ul>
      </div>

      <Button
        size="lg"
        className="mt-10 w-full sm:w-auto"
        onClick={() => navigate('/profile')}
      >
        Start now
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
