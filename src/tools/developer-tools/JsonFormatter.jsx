import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DevSplitWorkspace } from './DevSplitWorkspace'
import { formatJson } from './devUtils'

export function JsonFormatter() {
  const [input, setInput] = useState('')
  const [indent, setIndent] = useState('2')
  const [appliedFeedback, setAppliedFeedback] = useState('')

  const result = useMemo(() => formatJson(input, indent), [input, indent])

  const errorText =
    result.status === 'invalid'
      ? result.location
        ? `${result.error} (Line ${result.location.line}, Column ${result.location.column})`
        : result.error
      : ''

  const handleApplyToInput = () => {
    if (!result.output) return
    setInput(result.output)
    setAppliedFeedback('Formatted JSON applied to input.')
  }

  const handleReset = () => {
    setInput('')
    setIndent('2')
    setAppliedFeedback('')
  }

  return (
    <DevSplitWorkspace
      input={input}
      onInputChange={(val) => {
        setInput(val)
        if (appliedFeedback) setAppliedFeedback('')
      }}
      output={result.output}
      inputLabel="JSON Input"
      outputLabel="Formatted JSON"
      inputPlaceholder='{"name": "ToolNest", "modules": ["QR Studio", "Developer Tools"]}'
      outputPlaceholder="Formatted JSON output will appear here..."
      downloadFilename="formatted.json"
      downloadMimeType="application/json;charset=utf-8"
      error={errorText}
      feedback={
        appliedFeedback ||
        (result.status === 'valid' ? 'Valid JSON formatted successfully.' : '')
      }
      onReset={handleReset}
      controls={
        <Card className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <label
              htmlFor="json-indent-select"
              className="text-xs font-medium text-[#334155] dark:text-[#9299A5]"
            >
              Indentation
            </label>
            <select
              id="json-indent-select"
              value={indent}
              onChange={(e) => setIndent(e.target.value)}
              className="h-8 rounded-md border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tabs</option>
            </select>
          </div>
          <span className="text-xs text-slate-500 dark:text-[#9299A5]">
            Original input is preserved unless applied
          </span>
        </Card>
      }
      extraOutputActions={
        <Button
          variant="ghost"
          size="sm"
          onClick={handleApplyToInput}
          disabled={!result.output || result.output === input}
        >
          <ArrowLeft className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          Apply to input
        </Button>
      }
    />
  )
}
