import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star, Wrench } from 'lucide-react'
import { getCategoryById, getToolById } from '../data/tools'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { TOOL_COMPONENTS } from '../tools/toolRegistry'

export function ToolPage({ favourites, onToggleFavourite, onRecordRecent }) {
  const { toolId } = useParams()
  const tool = getToolById(toolId)
  const category = tool ? getCategoryById(tool.categoryId) : null
  const isFavourite = tool ? favourites.includes(tool.id) : false
  const ActiveTool = tool ? TOOL_COMPONENTS[tool.id] : null

  useEffect(() => {
    if (tool) {
      onRecordRecent(tool.id)
      document.title = `${tool.name} — ToolNest`
    } else {
      document.title = 'Tool Not Found — ToolNest'
    }
  }, [tool, onRecordRecent])

  if (!tool) {
    return (
      <EmptyState
        icon={Wrench}
        title="Tool not found"
        description="The requested tool could not be found in the registry."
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
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5 dark:border-[#30343B]">
        <div className="min-w-0">
          <Link
            to={`/category/${tool.categoryId}`}
            className="inline-flex items-center gap-1.5 rounded text-xs font-medium text-slate-500 transition-colors hover:text-[#2563EB] dark:text-[#9299A5] dark:hover:text-[#7897D4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {category?.name}
          </Link>
          <h1 className="mt-1 text-2xl font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
            {tool.name}
          </h1>
          <p className="mt-1 text-sm text-[#334155] dark:text-[#9299A5]">
            {tool.description}
          </p>
        </div>

        <Button
          variant={isFavourite ? 'primary' : 'secondary'}
          onClick={() => onToggleFavourite(tool.id)}
        >
          <Star
            className={`h-4 w-4 ${isFavourite ? 'fill-current' : 'text-slate-400 dark:text-[#707783]'}`}
            aria-hidden="true"
          />
          {isFavourite ? 'Favourited' : 'Add to favourites'}
        </Button>
      </div>

      {ActiveTool ? (
        <ActiveTool />
      ) : (
        <Card className="p-6 sm:p-8">
          <EmptyState
            icon={Wrench}
            title={`${tool.name} workspace ready`}
            description="This tool route and shell are ready. Implementation will be added in its dedicated milestone."
          />
        </Card>
      )}
    </div>
  )
}
