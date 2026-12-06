import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'

export function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found — ToolNest'
  }, [])

  return (
    <div className="mx-auto max-w-lg py-8">
      <EmptyState
        icon={Compass}
        title="404 — Page not found"
        description="The page you requested does not exist or may have moved."
        action={
          <Link
            to="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB] dark:hover:bg-[#252930]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to overview
          </Link>
        }
      />
    </div>
  )
}
