import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Home, X } from 'lucide-react'
import { CATEGORIES } from '../../data/tools'
import { Button } from '../ui/Button'
import { CategoryIcon } from '../ui/CategoryIcon'

function navItemClass({ isActive }) {
  return `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-[#EFF5FF] text-[#2563EB] dark:bg-[#252F40] dark:text-[#7897D4]'
      : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A] active:bg-slate-100 dark:text-[#9299A5] dark:hover:bg-[#252930] dark:hover:text-[#E6E8EB]'
  }`
}

export function Sidebar({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/35 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Sidebar navigation"
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 overflow-y-auto border-r border-[#E2E8F0] bg-white p-4 transition-transform duration-150 lg:static lg:z-0 lg:block lg:translate-x-0 dark:border-[#30343B] dark:bg-[#1C1F24] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-3 lg:hidden dark:border-[#30343B]">
          <span className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
            Navigation
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="h-8 w-8"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <nav aria-label="Primary navigation" className="space-y-6">
          <div>
            <NavLink to="/" end className={navItemClass} onClick={onClose}>
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Overview</span>
            </NavLink>
          </div>

          <div>
            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-[#707783]">
              Modules
            </p>
            <ul className="space-y-1">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <NavLink
                    to={`/category/${category.id}`}
                    className={navItemClass}
                    onClick={onClose}
                  >
                    <CategoryIcon name={category.iconName} className="h-4 w-4 shrink-0" />
                    <span className="truncate">{category.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </aside>
    </>
  )
}
