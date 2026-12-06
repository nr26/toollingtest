import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DevSplitWorkspace } from './DevSplitWorkspace'
import { transformUrl } from './devUtils'

export function UrlEncoderDecoder() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState('component')
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  const runTransform = (action) => {
    if (!input) return
    const res = transformUrl(input, { action, mode })
    if (res.ok) {
      setOutput(res.output)
      setError('')
      const fnName =
        action === 'encode'
          ? mode === 'full'
            ? 'encodeURI'
            : 'encodeURIComponent'
          : mode === 'full'
            ? 'decodeURI'
            : 'decodeURIComponent'
      setFeedback(`Applied ${fnName} successfully.`)
    } else {
      setOutput('')
      setError(res.error)
      setFeedback('')
    }
  }

  const handleReset = () => {
    setInput('')
    setOutput('')
    setMode('component')
    setError('')
    setFeedback('')
  }

  return (
    <DevSplitWorkspace
      input={input}
      onInputChange={(val) => {
        setInput(val)
        if (error) setError('')
        if (feedback) setFeedback('')
      }}
      output={output}
      inputLabel="Source Text or URL"
      outputLabel="Result"
      inputPlaceholder={
        mode === 'component'
          ? 'hello world & query=100% 🚀'
          : 'https://example.com/search?q=hello world'
      }
      outputPlaceholder="Encoded or decoded output will appear here..."
      downloadFilename="url-output.txt"
      error={error}
      feedback={feedback}
      onReset={handleReset}
      controls={
        <Card className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Encoding mode">
              <button
                type="button"
                onClick={() => setMode('component')}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'component'
                    ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                    : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
                }`}
              >
                Component (encodeURIComponent)
              </button>
              <button
                type="button"
                onClick={() => setMode('full')}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'full'
                    ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                    : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
                }`}
              >
                Full URL (encodeURI)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                disabled={!input}
                onClick={() => runTransform('encode')}
              >
                Encode
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={!input}
                onClick={() => runTransform('decode')}
              >
                Decode
              </Button>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-[#9299A5]">
            {mode === 'component'
              ? 'encodeURIComponent encodes all special characters including "/", "?", "&", and "=" — best for query parameter values.'
              : 'encodeURI preserves URL structure characters ("://", "/", "?", "&", "=") — best for encoding a complete URL.'}
          </p>
        </Card>
      }
    />
  )
}
