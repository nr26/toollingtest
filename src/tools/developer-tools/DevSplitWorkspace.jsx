import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Check, Copy, Download, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { copyToClipboard } from '../../utils/clipboard'
import { downloadText } from '../../utils/download'

export function DevSplitWorkspace({
  input,
  onInputChange,
  output,
  inputLabel = 'Input',
  outputLabel = 'Output',
  inputPlaceholder = 'Paste input here...',
  outputPlaceholder = 'Output will appear here...',
  downloadFilename = 'output.txt',
  downloadMimeType = 'text/plain;charset=utf-8',
  error = '',
  feedback = '',
  controls = null,
  extraOutputActions = null,
  onReset,
}) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    if (!output) return
    setCopyError('')
    const res = await copyToClipboard(output)
    if (res.ok) {
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1800)
    } else {
      setCopyError(res.error || 'Failed to copy output.')
    }
  }

  const handleDownload = () => {
    if (!output) return
    downloadText(output, downloadFilename, downloadMimeType)
  }

  return (
    <div className="space-y-4">
      {controls}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {!error && (feedback || copyError) && (
        <div
          role="status"
          className={`rounded-md border px-3.5 py-2 text-xs ${
            copyError
              ? 'border-red-200 bg-red-50 text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]'
              : 'border-[#E2E8F0] bg-[#EFF5FF] text-[#1D4ED8] dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]'
          }`}
        >
          {copyError || feedback}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="flex flex-col p-4 sm:p-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <label
              htmlFor="dev-input-editor"
              className="text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
            >
              {inputLabel}
            </label>
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              disabled={!input && !output}
            >
              <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Clear
            </Button>
          </div>
          <textarea
            id="dev-input-editor"
            rows={14}
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder={inputPlaceholder}
            spellCheck={false}
            className="w-full flex-1 rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 font-mono text-xs leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#17191D] dark:text-[#E6E8EB]"
          />
        </Card>

        <Card className="flex flex-col p-4 sm:p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="dev-output-editor"
              className="text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
            >
              {outputLabel}
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {extraOutputActions}
              <Button
                variant="secondary"
                size="sm"
                onClick={handleCopy}
                disabled={!output}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleDownload}
                disabled={!output}
              >
                <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                Download
              </Button>
            </div>
          </div>
          <textarea
            id="dev-output-editor"
            rows={14}
            readOnly
            value={output}
            placeholder={outputPlaceholder}
            spellCheck={false}
            className="w-full flex-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-mono text-xs leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#1C1F24] dark:text-[#E6E8EB]"
          />
        </Card>
      </div>
    </div>
  )
}
