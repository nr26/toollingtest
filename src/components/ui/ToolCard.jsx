import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { getCategoryById } from '../../data/tools'
import { Button } from './Button'
import { Card } from './Card'
import { CategoryIcon } from './CategoryIcon'

export function ToolCard({ tool, isFavourite, onToggleFavourite }) {
  const category = getCategoryById(tool.categoryId)

  return (
    <Card className="group relative flex flex-col justify-between p-5 transition-colors focus-within:ring-2 focus-within:ring-[#2563EB] dark:focus-within:ring-[#7897D4] hover:border-slate-300 hover:bg-[#F8FAFC]/60 dark:hover:border-[#40454F] dark:hover:bg-[#252930]/60">
      <div>
        <div className="mb-3.5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#EFF5FF] text-[#2563EB] dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]">
              <CategoryIcon name={tool.iconName ?? category?.iconName} className="h-4 w-4" />
            </span>
            <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-xs font-medium text-[#334155] dark:border-[#30343B] dark:bg-[#1C1F24] dark:text-[#9299A5]">
              {category?.name}
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleFavourite(tool.id)}
            aria-label={
              isFavourite
                ? `Remove ${tool.name} from favourites`
                : `Add ${tool.name} to favourites`
            }
            className="relative z-10 h-8 w-8 shrink-0 text-slate-400 hover:text-[#2563EB] dark:text-[#707783] dark:hover:text-[#7897D4]"
          >
            <Star
              className={`h-4 w-4 ${
                isFavourite
                  ? 'fill-[#2563EB] text-[#2563EB] dark:fill-[#7897D4] dark:text-[#7897D4]'
                  : ''
              }`}
              aria-hidden="true"
            />
          </Button>
        </div>

        <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
          <Link
            to={`/tool/${tool.id}`}
            className="after:absolute after:inset-0 after:rounded-lg focus:outline-none"
          >
            {tool.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#334155] dark:text-[#9299A5]">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 dark:border-[#30343B]">
        <span className="text-xs font-medium text-slate-500 dark:text-[#707783]">
          {tool.status === 'ready' ? 'Ready' : 'Coming soon'}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] transition-colors group-hover:text-[#1D4ED8] dark:text-[#7897D4] dark:group-hover:text-[#8CA7DC]">
          Open tool
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Card>
  )
}
