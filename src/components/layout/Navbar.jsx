import { Link } from 'react-router-dom'
import { Menu, Moon, Search, Sun, Wrench } from 'lucide-react'
import { Button } from '../ui/Button'

export function Navbar({ theme, onToggleTheme, onOpenSearch, onOpenSidebar, sidebarOpen }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white dark:border-[#30343B] dark:bg-[#1C1F24]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            variant="secondary"
            size="icon"
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
            className="lg:hidden"
          >
            <Menu className="h-4 w-4 text-[#334155] dark:text-[#9299A5]" />
          </Button>

          <Link to="/" className="flex min-w-0 items-center gap-2.5 rounded-md py-1">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#EFF5FF] text-[#2563EB] dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]">
              <Wrench className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-semibold tracking-tight text-[#0F172A] dark:text-[#E6E8EB]">
                ToolNest
              </span>
              <span className="hidden truncate text-xs text-slate-500 sm:block dark:text-[#707783]">
                Tools that make work simpler.
              </span>
            </div>
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-slate-500 transition-colors hover:border-slate-300 hover:text-[#0F172A] active:bg-slate-100 dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5] dark:hover:border-[#40454F] dark:hover:text-[#E6E8EB]"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Search tools...</span>
            <kbd className="hidden rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-500 md:inline dark:border-[#30343B] dark:bg-[#17191D] dark:text-[#707783]">
              Ctrl K
            </kbd>
          </button>

          <Button
            variant="secondary"
            size="icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#9299A5]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#334155]" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
