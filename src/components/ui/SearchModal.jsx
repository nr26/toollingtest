import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search, X } from 'lucide-react'
import { CATEGORIES, filterTools, getCategoryById } from '../../data/tools'
import { Button } from './Button'
import { CategoryIcon } from './CategoryIcon'

export function SearchModal({ onClose }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const results = useMemo(
    () => filterTools(query, selectedCategory),
    [query, selectedCategory]
  )

  const clampedIndex =
    results.length > 0 ? Math.min(activeIndex, results.length - 1) : -1

  const handleSelect = (toolId) => {
    onClose()
    navigate(`/tool/${toolId}`)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }

    if (results.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length)
    } else if (event.key === 'Enter' && clampedIndex >= 0) {
      event.preventDefault()
      handleSelect(results[clampedIndex].id)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/35 px-4 pt-16 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search tools"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-sm dark:border-[#30343B] dark:bg-[#202329]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3 dark:border-[#30343B]">
          <Search className="h-4 w-4 shrink-0 text-slate-400 dark:text-[#707783]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Search tools by name, category, or keyword..."
            aria-label="Search tools"
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none dark:text-[#E6E8EB] dark:placeholder:text-[#707783]"
          />
          {query && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery('')
                setActiveIndex(0)
                inputRef.current?.focus()
              }}
              className="h-7 px-2 text-xs text-slate-500 dark:text-[#9299A5]"
            >
              Clear
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close search"
            className="h-7 w-7 text-slate-400 dark:text-[#707783]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 dark:border-[#30343B] dark:bg-[#1C1F24]">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setActiveIndex(0)
            }}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#EFF5FF] text-[#2563EB] dark:bg-[#252F40] dark:text-[#7897D4]'
                : 'text-[#334155] hover:bg-slate-200/60 dark:text-[#9299A5] dark:hover:bg-[#252930]'
            }`}
          >
            All
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setSelectedCategory(category.id)
                setActiveIndex(0)
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-[#EFF5FF] text-[#2563EB] dark:bg-[#252F40] dark:text-[#7897D4]'
                  : 'text-[#334155] hover:bg-slate-200/60 dark:text-[#9299A5] dark:hover:bg-[#252930]'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm text-slate-500 dark:text-[#9299A5]">
                No matching tools found{query ? ` for "${query}"` : ''}.
              </p>
              {(query || selectedCategory !== 'all') && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('')
                    setSelectedCategory('all')
                    setActiveIndex(0)
                    inputRef.current?.focus()
                  }}
                  className="mt-3"
                >
                  Clear search
                </Button>
              )}
            </div>
          ) : (
            <ul className="space-y-1" role="listbox">
              {results.map((tool, index) => {
                const category = getCategoryById(tool.categoryId)
                const isActive = index === clampedIndex
                return (
                  <li key={tool.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => handleSelect(tool.id)}
                      className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-[#EFF5FF] dark:bg-[#252F40]'
                          : 'hover:bg-[#F8FAFC] dark:hover:bg-[#252930]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <CategoryIcon
                          name={tool.iconName ?? category?.iconName}
                          className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#7897D4]"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]">
                            {tool.name}
                          </div>
                          <div className="truncate text-xs text-slate-500 dark:text-[#707783]">
                            {category?.name}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 dark:text-[#707783]" aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-[11px] text-slate-500 dark:border-[#30343B] dark:bg-[#1C1F24] dark:text-[#707783]">
          <span>Use ↑ ↓ to navigate, Enter to open, Esc to close</span>
          <span>{results.length} tools</span>
        </div>
      </div>
    </div>
  )
}
