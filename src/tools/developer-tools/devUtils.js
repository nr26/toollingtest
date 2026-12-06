export function getLineColumnFromIndex(text, index) {
  if (index == null || index < 0 || index > text.length) {
    return null
  }
  const before = text.slice(0, index)
  const lines = before.split('\n')
  return {
    line: lines.length,
    column: lines[lines.length - 1].length + 1,
  }
}

export function parseJsonSafely(input) {
  if (!input || !input.trim()) {
    return { status: 'empty', data: null, error: '', location: null }
  }

  try {
    const data = JSON.parse(input)
    return { status: 'valid', data, error: '', location: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON syntax.'
    let location = null

    const lineColMatch = message.match(/line\s+(\d+)\s+column\s+(\d+)/i)
    if (lineColMatch) {
      location = {
        line: Number(lineColMatch[1]),
        column: Number(lineColMatch[2]),
      }
    } else {
      const posMatch = message.match(/position\s+(\d+)/i)
      if (posMatch) {
        location = getLineColumnFromIndex(input, Number(posMatch[1]))
      }
    }

    return {
      status: 'invalid',
      data: null,
      error: message,
      location,
    }
  }
}

export function formatJson(input, indentOption = '2') {
  const parsed = parseJsonSafely(input)
  if (parsed.status !== 'valid') {
    return { ...parsed, output: '' }
  }

  const indent = indentOption === 'tab' ? '\t' : Number(indentOption)
  return {
    ...parsed,
    output: JSON.stringify(parsed.data, null, indent),
  }
}

export function minifyJson(input) {
  const parsed = parseJsonSafely(input)
  if (parsed.status !== 'valid') {
    return { ...parsed, output: '' }
  }

  return {
    ...parsed,
    output: JSON.stringify(parsed.data),
  }
}

/**
 * Line-by-line diff with common prefix/suffix trimming and an LCS core.
 * Falls back to a linear-time comparison if the changed middle exceeds 1500 lines
 * so the browser UI never freezes on very large inputs.
 */
export function computeLineDiff(originalText = '', modifiedText = '') {
  if (!originalText && !modifiedText) {
    return { lines: [], additions: 0, deletions: 0, unchanged: 0 }
  }

  const a = originalText.split(/\r?\n/)
  const b = modifiedText.split(/\r?\n/)

  let start = 0
  while (start < a.length && start < b.length && a[start] === b[start]) {
    start += 1
  }

  let endA = a.length - 1
  let endB = b.length - 1
  while (endA >= start && endB >= start && a[endA] === b[endB]) {
    endA -= 1
    endB -= 1
  }

  const prefix = a.slice(0, start).map((text) => ({ type: 'unchanged', text }))
  const suffix = a.slice(endA + 1).map((text) => ({ type: 'unchanged', text }))

  const midA = a.slice(start, endA + 1)
  const midB = b.slice(start, endB + 1)

  let middle = []

  if (midA.length * midB.length > 900_000) {
    const bSet = new Set(midB)
    const aSet = new Set(midA)
    for (const line of midA) {
      middle.push({ type: bSet.has(line) ? 'unchanged' : 'removed', text: line })
    }
    for (const line of midB) {
      if (!aSet.has(line)) {
        middle.push({ type: 'added', text: line })
      }
    }
  } else {
    const m = midA.length
    const n = midB.length
    const dp = Array.from({ length: m + 1 }, () => new Int32Array(n + 1))

    for (let i = m - 1; i >= 0; i -= 1) {
      for (let j = n - 1; j >= 0; j -= 1) {
        if (midA[i] === midB[j]) {
          dp[i][j] = dp[i + 1][j + 1] + 1
        } else {
          dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1]
        }
      }
    }

    let i = 0
    let j = 0
    while (i < m && j < n) {
      if (midA[i] === midB[j]) {
        middle.push({ type: 'unchanged', text: midA[i] })
        i += 1
        j += 1
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        middle.push({ type: 'removed', text: midA[i] })
        i += 1
      } else {
        middle.push({ type: 'added', text: midB[j] })
        j += 1
      }
    }
    while (i < m) {
      middle.push({ type: 'removed', text: midA[i] })
      i += 1
    }
    while (j < n) {
      middle.push({ type: 'added', text: midB[j] })
      j += 1
    }
  }

  const lines = [...prefix, ...middle, ...suffix]
  let additions = 0
  let deletions = 0
  let unchanged = 0

  for (const item of lines) {
    if (item.type === 'added') additions += 1
    else if (item.type === 'removed') deletions += 1
    else unchanged += 1
  }

  return { lines, additions, deletions, unchanged }
}

export function transformUrl(input, { action, mode }) {
  if (!input) {
    return { ok: true, output: '', error: '' }
  }

  try {
    if (action === 'encode') {
      const output = mode === 'full' ? encodeURI(input) : encodeURIComponent(input)
      return { ok: true, output, error: '' }
    }

    const output = mode === 'full' ? decodeURI(input) : decodeURIComponent(input)
    return { ok: true, output, error: '' }
  } catch {
    return {
      ok: false,
      output: '',
      error: 'Malformed percent-encoding detected. Check for incomplete "%" sequences.',
    }
  }
}
