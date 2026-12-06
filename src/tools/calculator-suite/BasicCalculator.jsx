import { useCallback, useEffect, useState } from 'react'
import { AlertCircle, Delete } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { evaluateArithmeticExpression, formatSmartNumber } from './calcUtils'

const KEYPAD = [
  [
    { label: 'C', action: 'clear', style: 'muted' },
    { label: '(', value: '(', style: 'muted' },
    { label: ')', value: ')', style: 'muted' },
    { label: '÷', value: '/', style: 'op' },
  ],
  [
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '9', value: '9' },
    { label: '×', value: '*', style: 'op' },
  ],
  [
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '−', value: '-', style: 'op' },
  ],
  [
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '+', value: '+', style: 'op' },
  ],
  [
    { label: '0', value: '0' },
    { label: '.', value: '.' },
    { label: '%', value: '%', style: 'muted' },
    { label: '=', action: 'equals', style: 'primary' },
  ],
]

export function BasicCalculator() {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const appendToken = useCallback((token) => {
    setError('')
    setExpression((prev) => prev + token)
  }, [])

  const handleClear = useCallback(() => {
    setExpression('')
    setResult('')
    setError('')
  }, [])

  const handleBackspace = useCallback(() => {
    setError('')
    setExpression((prev) => prev.slice(0, -1))
  }, [])

  const handleEvaluate = useCallback(() => {
    if (!expression.trim()) return
    const evalRes = evaluateArithmeticExpression(expression)
    if (evalRes.valid) {
      const formatted = formatSmartNumber(evalRes.value, 10)
      setResult(formatted)
      setError('')
    } else {
      setResult('')
      setError(evalRes.error)
    }
  }, [expression])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (/^[0-9.+\-*/()%]$/.test(event.key)) {
        event.preventDefault()
        appendToken(event.key)
      } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault()
        handleEvaluate()
      } else if (event.key === 'Backspace') {
        event.preventDefault()
        handleBackspace()
      } else if (event.key === 'Escape') {
        event.preventDefault()
        handleClear()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [appendToken, handleBackspace, handleClear, handleEvaluate])

  return (
    <div className="mx-auto max-w-md space-y-4">
      <Card className="p-5">
        <div className="mb-4 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-right dark:border-[#30343B] dark:bg-[#17191D]">
          <div className="min-h-6 break-all font-mono text-sm text-slate-500 dark:text-[#9299A5]">
            {expression || '0'}
          </div>
          <div className="mt-1 min-h-9 break-all font-mono text-2xl font-semibold text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
            {result || '0'}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="mb-2 flex justify-end">
          <button
            type="button"
            onClick={handleBackspace}
            aria-label="Backspace"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5] dark:hover:bg-[#252930]"
          >
            <Delete className="h-3.5 w-3.5" aria-hidden="true" />
            Backspace
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {KEYPAD.flat().map((btn) => {
            let colorClass =
              'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB] dark:hover:bg-[#252930]'
            if (btn.style === 'primary') {
              colorClass =
                'border-[#2563EB] bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:border-[#7897D4] dark:bg-[#7897D4] dark:text-[#17191D] dark:hover:bg-[#8CA7DC]'
            } else if (btn.style === 'op') {
              colorClass =
                'border-[#E2E8F0] bg-[#EFF5FF] text-[#2563EB] hover:bg-blue-100/70 dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]'
            } else if (btn.style === 'muted') {
              colorClass =
                'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:bg-slate-100 dark:border-[#30343B] dark:bg-[#252930] dark:text-[#9299A5]'
            }

            return (
              <button
                key={btn.label}
                type="button"
                onClick={() => {
                  if (btn.action === 'clear') handleClear()
                  else if (btn.action === 'equals') handleEvaluate()
                  else appendToken(btn.value)
                }}
                className={`h-12 rounded-md border text-base font-medium transition-colors active:scale-[0.98] ${colorClass}`}
              >
                {btn.label}
              </button>
            )
          })}
        </div>

        <p className="mt-4 text-center text-xs text-slate-500 dark:text-[#9299A5]">
          Keyboard supported: numbers, + − × ÷ % ( ), Enter to evaluate, Backspace, Esc to clear.
        </p>
      </Card>
    </div>
  )
}
