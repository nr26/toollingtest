import { useMemo, useState } from 'react'
import { Card } from '../../components/ui/Card'
import { DevSplitWorkspace } from './DevSplitWorkspace'
import { minifyJson } from './devUtils'

export function JsonMinifier() {
  const [input, setInput] = useState('')

  const result = useMemo(() => minifyJson(input), [input])

  const errorText =
    result.status === 'invalid'
      ? result.location
        ? `${result.error} (Line ${result.location.line}, Column ${result.location.column})`
        : result.error
      : ''

  const savedChars =
    result.status === 'valid' ? Math.max(0, input.length - result.output.length) : 0

  return (
    <DevSplitWorkspace
      input={input}
      onInputChange={setInput}
      output={result.output}
      inputLabel="JSON Input"
      outputLabel="Minified JSON"
      inputPlaceholder='{\n  "name": "ToolNest",\n  "version": 1\n}'
      outputPlaceholder="Minified single-line JSON will appear here..."
      downloadFilename="minified.json"
      downloadMimeType="application/json;charset=utf-8"
      error={errorText}
      feedback={
        result.status === 'valid'
          ? `Minified JSON: ${input.length.toLocaleString()} → ${result.output.length.toLocaleString()} characters (${savedChars.toLocaleString()} saved).`
          : ''
      }
      onReset={() => setInput('')}
      controls={
        result.status === 'valid' ? (
          <Card className="flex flex-wrap items-center gap-6 px-4 py-2.5 text-xs text-[#334155] dark:text-[#9299A5]">
            <span>
              Original:{' '}
              <strong className="font-semibold text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                {input.length.toLocaleString()} chars
              </strong>
            </span>
            <span>
              Minified:{' '}
              <strong className="font-semibold text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                {result.output.length.toLocaleString()} chars
              </strong>
            </span>
            <span>
              Saved:{' '}
              <strong className="font-semibold text-[#2563EB] tabular-nums dark:text-[#7897D4]">
                {savedChars.toLocaleString()} chars
              </strong>
            </span>
          </Card>
        ) : null
      }
    />
  )
}
