import { useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, FileJson, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { parseJsonSafely } from './devUtils'

function describeJsonValue(data) {
  if (Array.isArray(data)) {
    return `Array (${data.length} ${data.length === 1 ? 'item' : 'items'})`
  }
  if (data !== null && typeof data === 'object') {
    const count = Object.keys(data).length
    return `Object (${count} ${count === 1 ? 'key' : 'keys'})`
  }
  if (data === null) return 'null'
  return typeof data
}

export function JsonValidator() {
  const [input, setInput] = useState('')

  const result = useMemo(() => parseJsonSafely(input), [input])

  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {result.status === 'valid' && (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-[#75B798]" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
                    Valid JSON
                  </div>
                  <div className="text-xs text-slate-500 dark:text-[#9299A5]">
                    Root type: {describeJsonValue(result.data)}
                  </div>
                </div>
              </>
            )}

            {result.status === 'invalid' && (
              <>
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-[#DB8585]" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-red-700 dark:text-[#DB8585]">
                    Invalid JSON
                  </div>
                  <div className="text-xs text-red-600 dark:text-[#DB8585]">
                    {result.error}
                    {result.location
                      ? ` (Line ${result.location.line}, Column ${result.location.column})`
                      : ''}
                  </div>
                </div>
              </>
            )}

            {result.status === 'empty' && (
              <>
                <FileJson className="h-5 w-5 text-slate-400" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
                    Waiting for JSON input
                  </div>
                  <div className="text-xs text-slate-500 dark:text-[#9299A5]">
                    Paste JSON below to validate syntax safely using native JSON.parse.
                  </div>
                </div>
              </>
            )}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setInput('')}
            disabled={!input}
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Clear
          </Button>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <label
          htmlFor="json-validator-input"
          className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
        >
          JSON Payload
        </label>
        <textarea
          id="json-validator-input"
          rows={15}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"valid": true, "items": [1, 2, 3]}'
          spellCheck={false}
          className="w-full rounded-md border border-[#E2E8F0] bg-white px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#17191D] dark:text-[#E6E8EB]"
        />
      </Card>
    </div>
  )
}
