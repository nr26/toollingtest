import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { TextWorkspace } from './TextWorkspace'
import { convertCase } from './textUtils'

const CASE_MODES = [
  { id: 'upper', label: 'UPPERCASE' },
  { id: 'lower', label: 'lowercase' },
  { id: 'title', label: 'Title Case' },
  { id: 'sentence', label: 'Sentence case' },
  { id: 'capitalize', label: 'Capitalize Each Word' },
  { id: 'toggle', label: 'tOGGLE cASE' },
]

export function CaseConverter() {
  const [text, setText] = useState('')
  const [feedback, setFeedback] = useState('')

  const handleConvert = (mode, label) => {
    if (!text) return
    setText(convertCase(text, mode))
    setFeedback(`Converted text to ${label}.`)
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
      placeholder="Enter or paste text to convert case (line breaks are preserved)..."
      downloadFilename="converted-case.txt"
      feedback={feedback}
      onClear={handleClear}
      actions={
        <div className="flex flex-wrap gap-2">
          {CASE_MODES.map((mode) => (
            <Button
              key={mode.id}
              variant="secondary"
              size="sm"
              disabled={!text}
              onClick={() => handleConvert(mode.id, mode.label)}
            >
              {mode.label}
            </Button>
          ))}
        </div>
      }
    />
  )
}
