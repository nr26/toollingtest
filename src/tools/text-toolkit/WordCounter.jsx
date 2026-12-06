import { useMemo, useState } from 'react'
import { TextWorkspace } from './TextWorkspace'
import { analyzeWords } from './textUtils'

export function WordCounter() {
  const [text, setText] = useState('')

  const analysis = useMemo(() => analyzeWords(text), [text])

  const stats = [
    { label: 'Words', value: analysis.words.toLocaleString() },
    { label: 'Characters', value: analysis.charsWithSpaces.toLocaleString() },
    { label: 'No Spaces', value: analysis.charsWithoutSpaces.toLocaleString() },
    { label: 'Sentences', value: analysis.sentences.toLocaleString() },
    { label: 'Paragraphs', value: analysis.paragraphs.toLocaleString() },
    { label: 'Reading Time', value: analysis.readingTime },
  ]

  return (
    <TextWorkspace
      value={text}
      onChange={setText}
      placeholder="Start typing or paste an article, essay, or notes..."
      downloadFilename="word-counter.txt"
      stats={stats}
      onClear={() => setText('')}
      footerNote="Reading time estimated at 200 words per minute."
    />
  )
}
