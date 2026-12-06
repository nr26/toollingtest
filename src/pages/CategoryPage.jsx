import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, FolderOpen } from 'lucide-react'
import { getCategoryById, getToolsByCategory } from '../data/tools'
import { Card } from '../components/ui/Card'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { EmptyState } from '../components/ui/EmptyState'
import { ToolCard } from '../components/ui/ToolCard'

export function CategoryPage({ favourites, onToggleFavourite }) {
  const { categoryId } = useParams()
  const category = getCategoryById(categoryId)
  const tools = getToolsByCategory(categoryId)

  useEffect(() => {
    document.title = category
      ? `${category.name} — ToolNest`
      : 'Category Not Found — ToolNest'
  }, [category])

  if (!category) {
    return (
      <EmptyState
        icon={FolderOpen}
        title="Category not found"
        description="The requested module category does not exist."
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
      <Card className="p-6">
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#EFF5FF] text-[#2563EB] dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]">
            <CategoryIcon name={category.iconName} className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
              {category.name}
            </h1>
            <p className="mt-0.5 text-sm text-[#334155] dark:text-[#9299A5]">
              {category.description}
            </p>
          </div>
        </div>
      </Card>

      {tools.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title="No tools registered yet"
          description="This module is scaffolded and ready for upcoming milestones."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              isFavourite={favourites.includes(tool.id)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
