import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { CopyButton } from './CopyButton'
import { buildBoxShadowValue } from './colorUtils'

const DEFAULTS = {
  x: 0,
  y: 8,
  blur: 24,
  spread: 0,
  opacity: 0.15,
  color: '#0F172A',
  inset: false,
}

export function CssBoxShadowGenerator() {
  const [state, setState] = useState(DEFAULTS)

  const shadowValue = buildBoxShadowValue(state)
  const cssCode = `box-shadow: ${shadowValue};`

  const update = (key, value) => {
    setState((prev) => ({ ...prev, [key]: value }))
  }

  const sliders = [
    { key: 'x', label: 'Horizontal Offset', min: -50, max: 50, step: 1, unit: 'px' },
    { key: 'y', label: 'Vertical Offset', min: -50, max: 50, step: 1, unit: 'px' },
    { key: 'blur', label: 'Blur Radius', min: 0, max: 100, step: 1, unit: 'px' },
    { key: 'spread', label: 'Spread Radius', min: -50, max: 50, step: 1, unit: 'px' },
    { key: 'opacity', label: 'Opacity', min: 0, max: 1, step: 0.01, unit: '' },
  ]

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Card className="space-y-4 p-5 lg:col-span-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
            Shadow Controls
          </h2>
          <Button variant="ghost" size="sm" onClick={() => setState(DEFAULTS)}>
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Reset
          </Button>
        </div>

        <div className="space-y-3.5">
          {sliders.map((item) => (
            <div key={item.key}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <label
                  htmlFor={`shadow-${item.key}`}
                  className="font-medium text-[#334155] dark:text-[#9299A5]"
                >
                  {item.label}
                </label>
                <span className="font-mono font-semibold text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                  {state[item.key]}
                  {item.unit}
                </span>
              </div>
              <input
                id={`shadow-${item.key}`}
                type="range"
                min={item.min}
                max={item.max}
                step={item.step}
                value={state[item.key]}
                onChange={(e) => update(item.key, Number(e.target.value))}
                className="w-full accent-[#2563EB]"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 dark:border-[#30343B]">
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="shadow-color"
              className="text-xs font-medium text-[#334155] dark:text-[#9299A5]"
            >
              Shadow Colour
            </label>
            <div className="flex h-8 items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-2 dark:border-[#30343B] dark:bg-[#202329]">
              <input
                id="shadow-color"
                type="color"
                value={state.color}
                onChange={(e) => update('color', e.target.value.toUpperCase())}
                className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0"
              />
              <span className="font-mono text-xs text-[#334155] dark:text-[#9299A5]">
                {state.color}
              </span>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-[#334155] dark:text-[#9299A5]">
            <input
              type="checkbox"
              checked={state.inset}
              onChange={(e) => update('inset', e.target.checked)}
              className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Inset shadow</span>
          </label>
        </div>
      </Card>

      <Card className="flex flex-col justify-between space-y-4 p-5 lg:col-span-6">
        <div>
          <h2 className="mb-3 text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
            Live Preview
          </h2>
          <div className="flex h-60 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-[#30343B] dark:bg-[#17191D]">
            <div
              className="flex h-32 w-48 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-[#0F172A] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
              style={{ boxShadow: shadowValue }}
            >
              Sample Element
            </div>
          </div>
        </div>

        <div className="space-y-2 border-t border-[#E2E8F0] pt-4 dark:border-[#30343B]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#334155] dark:text-[#9299A5]">
              CSS Output
            </span>
            <CopyButton text={cssCode} label="Copy CSS" />
          </div>
          <pre className="overflow-x-auto rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-xs text-[#0F172A] dark:border-[#30343B] dark:bg-[#17191D] dark:text-[#E6E8EB]">
            {cssCode}
          </pre>
        </div>
      </Card>
    </div>
  )
}
