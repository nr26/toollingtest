import { useMemo, useState } from 'react'
import { AlertCircle, ArrowLeftRight, Info, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { UNIT_CATEGORIES, convertUnit } from './calcUtils'

const CATEGORY_KEYS = Object.keys(UNIT_CATEGORIES)

export function UnitConverter() {
  const [categoryId, setCategoryId] = useState('length')
  const [fromUnit, setFromUnit] = useState('m')
  const [toUnit, setToUnit] = useState('km')
  const [inputValue, setInputValue] = useState('1000')

  const category = UNIT_CATEGORIES[categoryId]
  const conversion = useMemo(
    () => convertUnit(categoryId, inputValue, fromUnit, toUnit),
    [categoryId, inputValue, fromUnit, toUnit]
  )

  const handleCategoryChange = (nextCategoryId) => {
    setCategoryId(nextCategoryId)
    const units = UNIT_CATEGORIES[nextCategoryId].units
    setFromUnit(units[0].id)
    setToUnit(units[1]?.id ?? units[0].id)
    setInputValue('1')
  }

  const handleSwap = () => {
    setFromUnit(toUnit)
    setToUnit(fromUnit)
  }

  const handleReset = () => {
    setCategoryId('length')
    setFromUnit('m')
    setToUnit('km')
    setInputValue('1000')
  }

  return (
    <div className="space-y-5">
      <Card className="space-y-4 p-5">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Unit category">
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleCategoryChange(key)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                categoryId === key
                  ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
              }`}
            >
              {UNIT_CATEGORIES[key].label}
            </button>
          ))}
        </div>

        <div className="grid items-end gap-4 md:grid-cols-11">
          <div className="space-y-2 md:col-span-5">
            <label
              htmlFor="unit-from-value"
              className="block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
            >
              From
            </label>
            <Input
              id="unit-from-value"
              type="number"
              step="any"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <select
              aria-label="Source unit"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
            >
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center md:col-span-1">
            <Button
              variant="secondary"
              size="icon"
              onClick={handleSwap}
              aria-label="Swap units"
              title="Swap units"
            >
              <ArrowLeftRight className="h-4 w-4 text-slate-600 dark:text-[#9299A5]" aria-hidden="true" />
            </Button>
          </div>

          <div className="space-y-2 md:col-span-5">
            <label
              htmlFor="unit-to-value"
              className="block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
            >
              To
            </label>
            <div
              id="unit-to-value"
              className="flex h-9 items-center rounded-md border border-[#E2E8F0] bg-[#EFF5FF] px-3 font-mono text-sm font-semibold text-[#0F172A] tabular-nums dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#E6E8EB]"
            >
              {conversion.valid ? conversion.result : '—'}
            </div>
            <select
              aria-label="Target unit"
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
            >
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!conversion.valid && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{conversion.error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3 dark:border-[#30343B]">
          {category.note ? (
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#9299A5]">
              <Info className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>{category.note}</span>
            </div>
          ) : (
            <span className="text-xs text-slate-500 dark:text-[#9299A5]">
              Live conversion updates as you type
            </span>
          )}

          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </Card>
    </div>
  )
}
