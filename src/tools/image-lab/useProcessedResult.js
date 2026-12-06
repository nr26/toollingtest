import { useCallback, useEffect, useRef, useState } from 'react'

export function useProcessedResult() {
  const [result, setResult] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [processError, setProcessError] = useState('')
  const urlRef = useRef('')

  useEffect(() => {
    return () => {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current)
        urlRef.current = ''
      }
    }
  }, [])

  const updateResult = useCallback((nextResult) => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = ''
    }
    if (nextResult?.url) {
      urlRef.current = nextResult.url
    }
    setResult(nextResult)
  }, [])

  const clearResult = useCallback(() => {
    updateResult(null)
    setProcessError('')
  }, [updateResult])

  return {
    result,
    processing,
    setProcessing,
    processError,
    setProcessError,
    updateResult,
    clearResult,
  }
}
