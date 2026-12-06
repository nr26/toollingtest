import { useMemo, useState } from 'react'
import { AlertCircle, Info, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { GST_RATES, calculateGst, formatInr } from './calcUtils'

export function GstCalculator() {
  const [amount, setAmount] = useState('1000')
  const [rate, setRate] = useState(18)
  const [mode, setMode] = useState('exclusive')
  const [supplyType, setSupplyType] = useState('intra')

  const calc = useMemo(
    () => calculateGst({ rawAmount: amount, rate, mode, supplyType }),
    [amount, rate, mode, supplyType]
  )

  const handleReset = () => {
    setAmount('1000')
    setRate(18)
    setMode('exclusive')
    setSupplyType('intra')
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Card className="space-y-4 p-5 lg:col-span-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="GST calculation mode">
          <button
            type="button"
            onClick={() => setMode('exclusive')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === 'exclusive'
                ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
            }`}
          >
            Add GST (Exclusive)
          </button>
          <button
            type="button"
            onClick={() => setMode('inclusive')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === 'inclusive'
                ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
            }`}
          >
            Remove GST (Inclusive)
          </button>
        </div>

        <div>
          <label
            htmlFor="gst-amount"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            {mode === 'inclusive' ? 'GST-Inclusive Amount (INR)' : 'Base Amount (INR)'}
          </label>
          <Input
            id="gst-amount"
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-[#334155] dark:text-[#9299A5]">
            GST Rate
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="GST rate">
            {GST_RATES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  rate === r
                    ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                    : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-[#334155] dark:text-[#9299A5]">
            Supply Type
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Supply type">
            <button
              type="button"
              onClick={() => setSupplyType('intra')}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                supplyType === 'intra'
                  ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
              }`}
            >
              Intra-state (CGST + SGST)
            </button>
            <button
              type="button"
              onClick={() => setSupplyType('inter')}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                supplyType === 'inter'
                  ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
              }`}
            >
              Inter-state (IGST)
            </button>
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

      <Card className="flex flex-col justify-between space-y-4 p-5 lg:col-span-6">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
            GST Breakdown ({rate}%)
          </h2>

          <div className="rounded-md border border-[#E2E8F0] bg-[#EFF5FF] p-4 dark:border-[#30343B] dark:bg-[#252F40]">
            <div className="text-xs font-medium text-[#2563EB] dark:text-[#7897D4]">
              {mode === 'inclusive' ? 'Base Amount (Pre-GST)' : 'Final Amount (With GST)'}
            </div>
            <div className="mt-1 text-3xl font-semibold text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
              {calc.valid
                ? formatInr(mode === 'inclusive' ? calc.baseAmount : calc.finalAmount)
                : '—'}
            </div>
          </div>

          {calc.valid && (
            <dl className="space-y-2 border-t border-[#E2E8F0] pt-3 text-sm dark:border-[#30343B]">
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-[#9299A5]">Base Amount</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                  {formatInr(calc.baseAmount)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-[#9299A5]">Total GST ({rate}%)</dt>
                <dd className="font-medium text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                  {formatInr(calc.gstAmount)}
                </dd>
              </div>
              {supplyType === 'intra' ? (
                <>
                  <div className="flex justify-between text-xs">
                    <dt className="text-slate-500 dark:text-[#9299A5]">CGST ({rate / 2}%)</dt>
                    <dd className="text-[#334155] tabular-nums dark:text-[#9299A5]">
                      {formatInr(calc.cgst)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-xs">
                    <dt className="text-slate-500 dark:text-[#9299A5]">SGST ({rate / 2}%)</dt>
                    <dd className="text-[#334155] tabular-nums dark:text-[#9299A5]">
                      {formatInr(calc.sgst)}
                    </dd>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-xs">
                  <dt className="text-slate-500 dark:text-[#9299A5]">IGST ({rate}%)</dt>
                  <dd className="text-[#334155] tabular-nums dark:text-[#9299A5]">
                    {formatInr(calc.igst)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 dark:border-[#30343B]">
                <dt className="font-medium text-[#0F172A] dark:text-[#E6E8EB]">Final Amount</dt>
                <dd className="font-semibold text-[#2563EB] tabular-nums dark:text-[#7897D4]">
                  {formatInr(calc.finalAmount)}
                </dd>
              </div>
            </dl>
          )}
        </div>

        <div className="flex items-start gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-slate-600 dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
          <span>
            This tool is a calculation aid only, not tax or accounting advice. Verify applicable GST rates and treatment for your transaction.
          </span>
        </div>
      </Card>
    </div>
  )
}
