import { useMemo, useState } from 'react'
import { TextWorkspace } from './TextWorkspace'
import { COUNTING_BASIS, analyzeCharacters } from './textUtils'

export function CharacterCounter() {
  const [text, setText] = useState('')

  const analysis = useMemo(() => analyzeCharacters(text), [text])

  const stats = [
    { label: 'Total Characters', value: analysis.total.toLocaleString() },
    { label: 'Excluding Spaces', value: analysis.excludingSpaces.toLocaleString() },
    { label: 'Letters', value: analysis.letters.toLocaleString() },
    { label: 'Digits', value: analysis.digits.toLocaleString() },
    { label: 'Whitespace', value: analysis.whitespace.toLocaleString() },
    { label: 'Special & Emoji', value: analysis.special.toLocaleString() },
  ]

  return (
    <TextWorkspace
      value={text}
      onChange={setText}
      placeholder="Paste or type text including emojis or Unicode characters..."
      downloadFilename="character-counter.txt"
      stats={stats}
      onClear={() => setText('')}
      footerNote={`Counts are measured as ${COUNTING_BASIS} so multi-byte emojis count accurately as 1 character.`}
    />
  )
}
