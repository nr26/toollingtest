const hasSegmenter = typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
const graphemeSegmenter = hasSegmenter
  ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
  : null

export const COUNTING_BASIS = hasSegmenter
  ? 'grapheme clusters (Intl.Segmenter)'
  : 'Unicode code points'

export function splitGraphemes(text) {
  if (!text) return []
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(text), (item) => item.segment)
  }
  return Array.from(text)
}

export function analyzeWords(text) {
  if (!text) {
    return {
      words: 0,
      charsWithSpaces: 0,
      charsWithoutSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingTime: '0 sec',
    }
  }

  const trimmed = text.trim()
  const words = trimmed ? trimmed.split(/\s+/).length : 0
  const charsWithSpaces = splitGraphemes(text).length
  const charsWithoutSpaces = splitGraphemes(text.replace(/\s+/g, '')).length

  const sentences = trimmed
    ? trimmed.split(/[.!?]+/).filter((part) => part.trim().length > 0).length
    : 0

  const paragraphs = trimmed
    ? trimmed.split(/\r?\n\s*\r?\n/).filter((part) => part.trim().length > 0).length
    : 0

  let readingTime = '0 sec'
  if (words > 0) {
    const seconds = Math.max(1, Math.ceil((words / 200) * 60))
    readingTime =
      seconds < 60
        ? `${seconds} sec`
        : `${Math.ceil(words / 200)} min`
  }

  return {
    words,
    charsWithSpaces,
    charsWithoutSpaces,
    sentences,
    paragraphs,
    readingTime,
  }
}

export function analyzeCharacters(text) {
  const graphemes = splitGraphemes(text)
  let excludingSpaces = 0
  let letters = 0
  let digits = 0
  let whitespace = 0
  let special = 0

  for (const g of graphemes) {
    if (/^\s+$/u.test(g)) {
      whitespace += 1
      continue
    }

    excludingSpaces += 1

    if (/^\p{L}/u.test(g)) {
      letters += 1
    } else if (/^\p{N}/u.test(g)) {
      digits += 1
    } else {
      special += 1
    }
  }

  return {
    total: graphemes.length,
    excludingSpaces,
    letters,
    digits,
    whitespace,
    special,
  }
}

const MINOR_TITLE_WORDS = new Set([
  'a',
  'an',
  'and',
  'as',
  'at',
  'but',
  'by',
  'for',
  'in',
  'nor',
  'of',
  'on',
  'or',
  'so',
  'the',
  'to',
  'up',
  'yet',
])

function toTitleCaseLine(line) {
  const tokens = line.split(/(\s+)/)
  let wordIndex = 0
  const totalWords = tokens.filter((t) => t.trim().length > 0).length

  return tokens
    .map((token) => {
      if (!token.trim()) return token
      const lower = token.toLowerCase()
      const isEdge = wordIndex === 0 || wordIndex === totalWords - 1
      wordIndex += 1

      if (!isEdge && MINOR_TITLE_WORDS.has(lower)) {
        return lower
      }
      return lower.replace(/\p{L}/u, (ch) => ch.toUpperCase())
    })
    .join('')
}

function toSentenceCaseLine(line) {
  const lower = line.toLowerCase()
  return lower.replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, prefix, ch) => {
    return `${prefix}${ch.toUpperCase()}`
  })
}

export function convertCase(text, mode) {
  if (!text) return ''

  switch (mode) {
    case 'upper':
      return text.toUpperCase()
    case 'lower':
      return text.toLowerCase()
    case 'title':
      return text.split(/\r?\n/).map(toTitleCaseLine).join('\n')
    case 'sentence':
      return text.split(/\r?\n/).map(toSentenceCaseLine).join('\n')
    case 'capitalize':
      return text
        .toLowerCase()
        .replace(/(^|\s+)(\p{L})/gu, (_, ws, ch) => `${ws}${ch.toUpperCase()}`)
    case 'toggle':
      return splitGraphemes(text)
        .map((ch) => {
          const upper = ch.toUpperCase()
          const lower = ch.toLowerCase()
          if (ch === upper && ch !== lower) return lower
          if (ch === lower && ch !== upper) return upper
          return ch
        })
        .join('')
    default:
      return text
  }
}

export function removeDuplicateLines(
  text,
  { caseInsensitive = false, trimWhitespace = false, removeEmptyLines = false } = {}
) {
  if (!text) {
    return { output: '', totalLines: 0, keptLines: 0, removedCount: 0 }
  }

  const lines = text.split(/\r?\n/)
  const seen = new Set()
  const kept = []

  for (const line of lines) {
    if (removeEmptyLines && line.trim() === '') {
      continue
    }

    let key = trimWhitespace ? line.trim() : line
    if (caseInsensitive) {
      key = key.toLowerCase()
    }

    if (!seen.has(key)) {
      seen.add(key)
      kept.push(trimWhitespace ? line.trim() : line)
    }
  }

  return {
    output: kept.join('\n'),
    totalLines: lines.length,
    keptLines: kept.length,
    removedCount: lines.length - kept.length,
  }
}

export function cleanText(
  text,
  {
    normalizeLineBreaks = false,
    trimLines = false,
    collapseSpaces = false,
    removeBlankLines = false,
  } = {}
) {
  if (!text) return ''
  if (!normalizeLineBreaks && !trimLines && !collapseSpaces && !removeBlankLines) {
    return text
  }

  let result = text

  if (normalizeLineBreaks) {
    result = result.replace(/\r\n?/g, '\n')
  }

  let lines = result.split('\n')

  if (collapseSpaces) {
    lines = lines.map((line) => line.replace(/[^\S\r\n]+/g, ' '))
  }

  if (trimLines) {
    lines = lines.map((line) => line.trim())
  }

  if (removeBlankLines) {
    lines = lines.filter((line) => line.trim().length > 0)
  }

  return lines.join('\n')
}
