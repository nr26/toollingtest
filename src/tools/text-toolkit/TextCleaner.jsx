import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { TextWorkspace } from './TextWorkspace'
import { cleanText } from './textUtils'

const CLEAN_ACTIONS = [
  { key: 'collapseSpaces', label: 'Remove extra / duplicate spaces' },
  { key: 'trimLines', label: 'Trim leading & trailing whitespace' },
  { key: 'removeBlankLines', label: 'Remove blank lines' },
  { key: 'normalizeLineBreaks', label: 'Normalize line breaks' },
]

export function TextCleaner() {
  const [text, setText] = useState('')
  const [options, setOptions] = useState({
    collapseSpaces: false,
    trimLines: false,
    removeBlankLines: false,
    normalizeLineBreaks: false,
  })
  const [feedback, setFeedback] = useState('')

  const hasSelectedOption = Object.values(options).some(Boolean)

  const toggleOption = (key) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }))
    if (feedback) setFeedback('')
  }

  const handleApplySelected = () => {
    if (!text) return
    if (!hasSelectedOption) {
      setFeedback('Select at least one cleaning option to apply. Text was preserved.')
      return
    }
    const cleaned = cleanText(text, options)
    setText(cleaned)
    setFeedback(
      cleaned === text
        ? 'No changes needed — text already matched selected rules.'
        : 'Applied selected cleaning options.'
    )
  }

  const handleSingleAction = (key, label) => {
    if (!text) return
    const cleaned = cleanText(text, { [key]: true })
    setText(cleaned)
    setFeedback(
      cleaned === text
        ? `No changes needed for "${label}".`
        : `Applied: ${label}.`
    )
  }

  const handleClear = () => {
    setText('')
    setFeedback('')
  }

  return (
    <TextWorkspace
      value={text}
      onChange={(next) => {
        setText(next)
        if (feedback) setFeedback('')
      }}
      placeholder="Paste messy text with extra spaces, tabs, or blank lines..."
      downloadFilename="cleaned-text.txt"
      feedback={feedback}
      onClear={handleClear}
      controls={
        <div className="grid gap-2.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm text-[#334155] sm:grid-cols-2 dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]">
          {CLEAN_ACTIONS.map((item) => (
            <label key={item.key} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options[item.key]}
                onChange={() => toggleOption(item.key)}
                className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      }
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            disabled={!text}
            onClick={handleApplySelected}
          >
            Clean Selected
          </Button>
          {CLEAN_ACTIONS.map((item) => (
            <Button
              key={item.key}
              variant="secondary"
              size="sm"
              disabled={!text}
              onClick={() => handleSingleAction(item.key, item.label)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      }
    />
  )
}
