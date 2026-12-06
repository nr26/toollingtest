import { useMemo, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { TextWorkspace } from './TextWorkspace'
import { removeDuplicateLines } from './textUtils'

export function DuplicateLineRemover() {
  const [text, setText] = useState('')
  const [caseInsensitive, setCaseInsensitive] = useState(false)
  const [trimWhitespace, setTrimWhitespace] = useState(true)
  const [removeEmptyLines, setRemoveEmptyLines] = useState(false)
  const [feedback, setFeedback] = useState('')

  const preview = useMemo(
    () =>
      removeDuplicateLines(text, {
        caseInsensitive,
        trimWhitespace,
        removeEmptyLines,
      }),
    [text, caseInsensitive, trimWhitespace, removeEmptyLines]
  )

  const handleApply = () => {
    if (!text) return
    setText(preview.output)
    setFeedback(
      `Removed ${preview.removedCount} ${preview.removedCount === 1 ? 'line' : 'lines'}. ${preview.keptLines} unique ${preview.keptLines === 1 ? 'line' : 'lines'} kept.`
    )
  }

  const handleClear = () => {
    setText('')
    setFeedback('')
  }

  const stats = [
    { label: 'Total Lines', value: preview.totalLines.toLocaleString() },
    { label: 'Unique Lines', value: preview.keptLines.toLocaleString() },
    { label: 'Duplicates Found', value: preview.removedCount.toLocaleString() },
  ]

  return (
    <TextWorkspace
      value={text}
      onChange={(next) => {
        setText(next)
        if (feedback) setFeedback('')
      }}
      placeholder="Paste lines of text (one item per line)..."
      downloadFilename="unique-lines.txt"
      stats={stats}
      feedback={feedback}
      onClear={handleClear}
      controls={
        <div className="flex flex-wrap gap-4 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#334155] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={caseInsensitive}
              onChange={(e) => setCaseInsensitive(e.target.checked)}
              className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Case-insensitive comparison</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={trimWhitespace}
              onChange={(e) => setTrimWhitespace(e.target.checked)}
              className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Trim whitespace before comparing</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={removeEmptyLines}
              onChange={(e) => setRemoveEmptyLines(e.target.checked)}
              className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Remove empty lines</span>
          </label>
        </div>
      }
      actions={
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" disabled={!text} onClick={handleApply}>
            Remove Duplicate Lines
          </Button>
        </div>
      }
    />
  )
}
