import { useMemo, useState } from 'react'
import { AlertCircle, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { calculatePercentage } from './calcUtils'

const MODES = [
  { id: 'of', label: 'X% of Y', labelA: 'Percentage (X %)', labelB: 'Value (Y)' },
  { id: 'whatPercent', label: 'X is what % of Y', labelA: 'Part (X)', labelB: 'Total (Y)' },
  { id: 'increase', label: '% Increase (X → Y)', labelA: 'Original Value (X)', labelB: 'New Value (Y)' },
  { id: 'decrease', label: '% Decrease (X → Y)', labelA: 'Original Value (X)', labelB: 'New Value (Y)' },
]

export function PercentageCalculator() {
  const [mode, setMode] = useState('of')
  const [valueA, setValueA] = useState('25')
  const [valueB, setValueB] = useState('200')

  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[0]
  const calc = useMemo(
    () => calculatePercentage(mode, valueA, valueB),
    [mode, valueA, valueB]
  )

  const handleReset = () => {
    setMode('of')
    setValueA('25')
    setValueB('200')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Card className="space-y-4 p-5 lg:col-span-7">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Percentage mode">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                mode === m.id
                  ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pct-input-a"
              className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
            >
              {activeMode.labelA}
            </label>
            <Input
              id="pct-input-a"
              type="number"
              step="any"
              value={valueA}
              onChange={(e) => setValueA(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="pct-input-b"
              className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
            >
              {activeMode.labelB}
            </label>
            <Input
              id="pct-input-b"
              type="number"
              step="any"
              value={valueB}
              onChange={(e) => setValueB(e.target.value)}
            />
          </div>
        </div>

        {!calc.valid && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{calc.error}</span>
          </div>
        )}

        <div className="border-t border-[#E2E8F0] pt-3 dark:border-[#30343B]">
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </Card>

      <Card className="flex flex-col justify-between p-5 lg:col-span-5">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
            Result
          </h2>
          <div className="mt-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#30343B] dark:bg-[#17191D]">
            <div className="text-3xl font-semibold tracking-tight text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
              {calc.valid ? calc.result : '—'}
            </div>
          </div>
        </div>

        {calc.valid && (
          <div className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs text-[#334155] dark:border-[#30343B] dark:text-[#9299A5]">
            <div>
              <span className="font-medium text-slate-500">Formula: </span>
              <span className="font-mono">{calc.formula}</span>
            </div>
            <div>
              <span className="font-medium text-slate-500">Steps: </span>
              <span className="font-mono">{calc.steps}</span>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
