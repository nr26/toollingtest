import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Download, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { copyToClipboard } from '../../utils/clipboard'
import { downloadText } from '../../utils/download'
import { StatGrid } from './StatGrid'

export function TextWorkspace({
  value,
  onChange,
  placeholder = 'Paste or type your text here...',
  inputLabel = 'Input Text',
  downloadFilename = 'toolnest-text.txt',
  stats = [],
  actions = null,
  controls = null,
  footerNote = null,
  feedback = '',
  onClear,
  copyValue,
  downloadValue,
}) {
  const [copied, setCopied] = useState(false)
  const [actionError, setActionError] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const effectiveCopyText = copyValue !== undefined ? copyValue : value
  const effectiveDownloadText = downloadValue !== undefined ? downloadValue : value
  const hasText = Boolean(effectiveCopyText && effectiveCopyText.length > 0)

  const handleCopy = async () => {
    if (!hasText) return
    setActionError('')
    const result = await copyToClipboard(effectiveCopyText)
    if (result.ok) {
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1800)
    } else {
      setActionError(result.error || 'Unable to copy to clipboard.')
    }
  }

  const handleDownload = () => {
    if (!effectiveDownloadText) return
    setActionError('')
    try {
      downloadText(effectiveDownloadText, downloadFilename)
    } catch {
      setActionError('Unable to download text file.')
    }
  }

  return (
    <div className="space-y-5">
      {stats.length > 0 && <StatGrid stats={stats} />}

      <Card className="p-5 sm:p-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="text-toolkit-editor"
              className="text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
            >
              {inputLabel}
            </label>
            {!value && (
              <span className="text-xs text-slate-400 dark:text-[#707783]">
                All processing runs locally in your browser
              </span>
            )}
          </div>

          <textarea
            id="text-toolkit-editor"
            rows={9}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-md border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#17191D] dark:text-[#E6E8EB]"
          />

          {controls}
          {actions}

          {(feedback || actionError) && (
            <div
              role="status"
              className={`rounded-md border px-3 py-2 text-xs ${
                actionError
                  ? 'border-red-200 bg-red-50 text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]'
                  : 'border-[#E2E8F0] bg-[#EFF5FF] text-[#1D4ED8] dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]'
              }`}
            >
              {actionError || feedback}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 dark:border-[#30343B]">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                onClick={handleCopy}
                disabled={!hasText}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy text'}
              </Button>

              <Button
                variant="secondary"
                onClick={handleDownload}
                disabled={!effectiveDownloadText}
              >
                <Download className="h-4 w-4 text-slate-500" aria-hidden="true" />
                Download TXT
              </Button>

              <Button
                variant="ghost"
                onClick={onClear}
                disabled={!value}
              >
                <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
                Clear
              </Button>
            </div>

            {footerNote && (
              <p className="text-xs text-slate-500 dark:text-[#9299A5]">
                {footerNote}
              </p>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
