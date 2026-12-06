import { useMemo, useState } from 'react'
import { ArrowLeftRight, GitCompare, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { computeLineDiff } from './devUtils'

const LINE_STYLES = {
  added: 'bg-emerald-50 text-emerald-900 dark:bg-[#1D2B24] dark:text-[#75B798]',
  removed: 'bg-red-50 text-red-900 dark:bg-[#2A1F23] dark:text-[#DB8585]',
  unchanged: 'text-[#334155] dark:text-[#9299A5]',
}

const LINE_PREFIX = {
  added: '+',
  removed: '-',
  unchanged: ' ',
}

export function TextDiffChecker() {
  const [originalText, setOriginalText] = useState('')
  const [modifiedText, setModifiedText] = useState('')

  const diff = useMemo(
    () => computeLineDiff(originalText, modifiedText),
    [originalText, modifiedText]
  )

  const hasInput = Boolean(originalText || modifiedText)

  const handleSwap = () => {
    setOriginalText(modifiedText)
    setModifiedText(originalText)
  }

  const handleClear = () => {
    setOriginalText('')
    setModifiedText('')
  }

  return (
    <div className="space-y-5">
      <Card className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <span className="text-emerald-700 tabular-nums dark:text-[#75B798]">
            +{diff.additions} {diff.additions === 1 ? 'addition' : 'additions'}
          </span>
          <span className="text-red-700 tabular-nums dark:text-[#DB8585]">
            -{diff.deletions} {diff.deletions === 1 ? 'removal' : 'removals'}
          </span>
          <span className="text-slate-500 tabular-nums dark:text-[#9299A5]">
            {diff.unchanged} unchanged
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSwap}
            disabled={!hasInput}
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Swap
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            disabled={!hasInput}
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Clear
          </Button>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-4 sm:p-5">
          <label
            htmlFor="diff-original-input"
            className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Original Text
          </label>
          <textarea
            id="diff-original-input"
            rows={10}
            value={originalText}
            onChange={(e) => setOriginalText(e.target.value)}
            placeholder="Paste original text..."
            spellCheck={false}
            className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 font-mono text-xs leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#17191D] dark:text-[#E6E8EB]"
          />
        </Card>

        <Card className="p-4 sm:p-5">
          <label
            htmlFor="diff-modified-input"
            className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Modified Text
          </label>
          <textarea
            id="diff-modified-input"
            rows={10}
            value={modifiedText}
            onChange={(e) => setModifiedText(e.target.value)}
            placeholder="Paste modified text..."
            spellCheck={false}
            className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 font-mono text-xs leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#17191D] dark:text-[#E6E8EB]"
          />
        </Card>
      </div>

      {!hasInput ? (
        <EmptyState
          icon={GitCompare}
          title="Enter text in both panels to compare"
          description="Line-by-line additions and removals will appear here."
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#0F172A] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]">
            Line-by-Line Comparison
          </div>
          <div className="max-h-96 overflow-auto font-mono text-xs">
            {diff.lines.map((item, idx) => (
              <div
                key={`${idx}-${item.type}`}
                className={`flex border-b border-[#E2E8F0]/60 px-3 py-1 last:border-b-0 dark:border-[#30343B]/60 ${LINE_STYLES[item.type]}`}
              >
                <span className="w-8 shrink-0 select-none text-slate-400 tabular-nums">
                  {idx + 1}
                </span>
                <span className="w-5 shrink-0 select-none font-semibold">
                  {LINE_PREFIX[item.type]}
                </span>
                <span className="min-w-0 flex-1 whitespace-pre-wrap break-all">
                  {item.text === '' ? ' ' : item.text}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
