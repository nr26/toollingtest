import { useMemo, useState } from 'react'
import { AlertCircle, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { calculateDiscount, formatInr } from './calcUtils'

export function DiscountCalculator() {
  const [price, setPrice] = useState('1000')
  const [discount, setDiscount] = useState('20')
  const [extraDiscount, setExtraDiscount] = useState('')

  const calc = useMemo(
    () => calculateDiscount(price, discount, extraDiscount),
    [price, discount, extraDiscount]
  )

  const handleReset = () => {
    setPrice('1000')
    setDiscount('20')
    setExtraDiscount('')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Card className="space-y-4 p-5 lg:col-span-6">
        <div>
          <label
            htmlFor="discount-price"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Original Price (INR)
          </label>
          <Input
            id="discount-price"
            type="number"
            min="0"
            step="any"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="1000"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="discount-pct"
              className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
            >
              Discount (%)
            </label>
            <Input
              id="discount-pct"
              type="number"
              min="0"
              max="100"
              step="any"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="20"
            />
          </div>

          <div>
            <label
              htmlFor="discount-extra"
              className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
            >
              Additional Discount (%) <span className="text-xs font-normal text-slate-400">(optional)</span>
            </label>
            <Input
              id="discount-extra"
              type="number"
              min="0"
              max="100"
              step="any"
              value={extraDiscount}
              onChange={(e) => setExtraDiscount(e.target.value)}
              placeholder="0"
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

      <Card className="space-y-4 p-5 lg:col-span-6">
        <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
          Price Breakdown
        </h2>

        <div className="rounded-md border border-[#E2E8F0] bg-[#EFF5FF] p-4 dark:border-[#30343B] dark:bg-[#252F40]">
          <div className="text-xs font-medium text-[#2563EB] dark:text-[#7897D4]">
            Final Price
          </div>
          <div className="mt-1 text-3xl font-semibold text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
            {calc.valid ? formatInr(calc.finalPrice) : '—'}
          </div>
        </div>

        {calc.valid && (
          <dl className="space-y-2 border-t border-[#E2E8F0] pt-3 text-sm dark:border-[#30343B]">
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-[#9299A5]">Original Price</dt>
              <dd className="font-medium text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                {formatInr(calc.originalPrice)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-[#9299A5]">Primary Discount</dt>
              <dd className="font-medium text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                − {formatInr(calc.firstDiscount)}
              </dd>
            </div>
            {calc.extraDiscount > 0 && (
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-[#9299A5]">Additional Discount</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                  − {formatInr(calc.extraDiscount)}
                </dd>
              </div>
            )}
            <div className="flex justify-between border-t border-[#E2E8F0] pt-2 dark:border-[#30343B]">
              <dt className="font-medium text-[#0F172A] dark:text-[#E6E8EB]">
                Total Savings ({calc.effectivePct}%)
              </dt>
              <dd className="font-semibold text-[#2563EB] tabular-nums dark:text-[#7897D4]">
                {formatInr(calc.totalSaved)}
              </dd>
            </div>
          </dl>
        )}
      </Card>
    </div>
  )
}
