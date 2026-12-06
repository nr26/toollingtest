import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Search, Star, TrendingUp, X } from 'lucide-react'
import {
  CATEGORIES,
  TOOLS,
  filterTools,
  getPopularTools,
  getToolById,
  getToolsByCategory,
} from '../data/tools'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { ToolCard } from '../components/ui/ToolCard'

export function Home({ favourites, recentIds, onToggleFavourite }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    document.title = 'ToolNest — Tools that make work simpler'
  }, [])

  const favouriteTools = useMemo(
    () => favourites.map(getToolById).filter(Boolean),
    [favourites]
  )
  const recentTools = useMemo(
    () => recentIds.map(getToolById).filter(Boolean),
    [recentIds]
  )
  const popularTools = useMemo(() => getPopularTools(6), [])
  const filteredTools = useMemo(
    () => filterTools(searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  )

  const isFiltering = searchQuery.trim() !== '' || selectedCategory !== 'all'

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
  }

  return (
    <div className="space-y-8">
      <section className="space-y-4 border-b border-[#E2E8F0] pb-6 dark:border-[#30343B]">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#E6E8EB]">
            Tools that make work simpler.
          </h1>
          <p className="mt-1 text-sm text-[#334155] dark:text-[#9299A5]">
            Fast, browser-side utilities for students, creators, developers, and everyday tasks.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Input
              icon={Search}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && searchQuery) {
                  setSearchQuery('')
                }
              }}
              placeholder="Search tools by name or keyword (e.g. json, qr, compress, gst)..."
              aria-label="Filter tools"
              containerClassName="h-10 pr-9"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0F172A] dark:hover:bg-[#252930] dark:hover:text-[#E6E8EB]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {isFiltering && (
            <Button variant="secondary" onClick={clearFilters} className="h-10 shrink-0">
              Clear filters
            </Button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5] dark:hover:bg-[#252930]'
            }`}
          >
            All ({TOOLS.length})
          </button>
          {CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.id).length
            const isSelected = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                    : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5] dark:hover:bg-[#252930]'
                }`}
              >
                <CategoryIcon name={category.iconName} className="h-3.5 w-3.5" />
                <span>{category.name}</span>
                <span className="text-[11px] opacity-70">{count}</span>
              </button>
            )
          })}
        </div>
      </section>

      {isFiltering ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold tracking-wide text-[#0F172A] uppercase dark:text-[#E6E8EB]">
              Search Results
            </h2>
            <span className="text-xs text-slate-500 dark:text-[#9299A5]">
              {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} found
            </span>
          </div>

          {filteredTools.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No matching tools"
              description="Try a different keyword or clear the active category filter."
              action={
                <Button variant="secondary" size="sm" onClick={clearFilters}>
                  Clear search
                </Button>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isFavourite={favourites.includes(tool.id)}
                  onToggleFavourite={onToggleFavourite}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold tracking-wide text-[#0F172A] uppercase dark:text-[#E6E8EB]">
                Categories
              </h2>
              <span className="text-xs text-slate-500 dark:text-[#9299A5]">
                {CATEGORIES.length} modules
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {CATEGORIES.map((category) => {
                const count = getToolsByCategory(category.id).length
                return (
                  <Link
                    key={category.id}
                    to={`/category/${category.id}`}
                    className="block rounded-lg"
                  >
                    <Card className="flex h-full items-start gap-3.5 p-4 transition-colors hover:border-slate-300 hover:bg-[#F8FAFC]/60 dark:hover:border-[#40454F] dark:hover:bg-[#252930]/60">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#EFF5FF] text-[#2563EB] dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]">
                        <CategoryIcon name={category.iconName} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
                            {category.name}
                          </h3>
                          <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-[#9299A5]">
                            {count} tools
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#334155] dark:text-[#9299A5]">
                          {category.description}
                        </p>
                      </div>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#0F172A] uppercase dark:text-[#E6E8EB]">
                <TrendingUp className="h-4 w-4 text-slate-500 dark:text-[#9299A5]" aria-hidden="true" />
                Popular Tools
              </h2>
              <span className="text-xs text-slate-500 dark:text-[#9299A5]">
                Most used utilities
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {popularTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isFavourite={favourites.includes(tool.id)}
                  onToggleFavourite={onToggleFavourite}
                />
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#0F172A] uppercase dark:text-[#E6E8EB]">
                <Clock className="h-4 w-4 text-slate-500 dark:text-[#9299A5]" aria-hidden="true" />
                Recently Used
              </h2>
              {recentTools.length === 0 ? (
                <EmptyState
                  icon={Clock}
                  title="No recent activity"
                  description="Tools you open will appear here automatically."
                />
              ) : (
                <div className="grid gap-4">
                  {recentTools.map((tool) => (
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

            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#0F172A] uppercase dark:text-[#E6E8EB]">
                <Star className="h-4 w-4 text-slate-500 dark:text-[#9299A5]" aria-hidden="true" />
                Favourites
              </h2>
              {favouriteTools.length === 0 ? (
                <EmptyState
                  icon={Star}
                  title="No favourites yet"
                  description="Star any tool card to pin it here for quick access."
                />
              ) : (
                <div className="grid gap-4">
                  {favouriteTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      isFavourite={true}
                      onToggleFavourite={onToggleFavourite}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold tracking-wide text-[#0F172A] uppercase dark:text-[#E6E8EB]">
                Browse All Tools
              </h2>
              <span className="text-xs text-slate-500 dark:text-[#9299A5]">
                {TOOLS.length} tools
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {TOOLS.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isFavourite={favourites.includes(tool.id)}
                  onToggleFavourite={onToggleFavourite}
                />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
