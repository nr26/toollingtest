import { useState } from 'react'
import { AlertCircle, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { CopyButton } from './CopyButton'
import {
  hexToRgb,
  normalizeHex,
  parseRgbString,
  rgbToHex,
  rgbToHsl,
} from './colorUtils'

export function HexRgbConverter() {
  const [hexInput, setHexInput] = useState('#2563EB')
  const [rgbInput, setRgbInput] = useState('37, 99, 235')
  const [activeHex, setActiveHex] = useState('#2563EB')
  const [error, setError] = useState('')

  const handleHexChange = (value) => {
    setHexInput(value)
    const norm = normalizeHex(value)
    if (!norm.valid) {
      setError(norm.error)
      return
    }
    const rgb = hexToRgb(norm.hex)
    if (rgb) {
      setError('')
      setActiveHex(norm.hex)
      setRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`)
    }
  }

  const handleRgbChange = (value) => {
    setRgbInput(value)
    const parsed = parseRgbString(value)
    if (!parsed.valid) {
      setError(parsed.error)
      return
    }
    const res = rgbToHex(parsed.rgb.r, parsed.rgb.g, parsed.rgb.b)
    if (res.valid) {
      setError('')
      setActiveHex(res.hex)
      setHexInput(res.hex)
    }
  }

  const handleReset = () => {
    setHexInput('#2563EB')
    setRgbInput('37, 99, 235')
    setActiveHex('#2563EB')
    setError('')
  }

  const activeRgb = hexToRgb(activeHex) ?? { r: 37, g: 99, b: 235 }
  const rgbFormatted = `rgb(${activeRgb.r}, ${activeRgb.g}, ${activeRgb.b})`
  const hsl = rgbToHsl(activeRgb.r, activeRgb.g, activeRgb.b)
  const hslFormatted = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`

  return (
    <div className="space-y-5">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="space-y-4 p-5 lg:col-span-7">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="converter-hex-input"
                className="text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
              >
                HEX Colour (#RGB or #RRGGBB)
              </label>
              <CopyButton text={error ? '' : activeHex} label="Copy HEX" />
            </div>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                aria-label="Pick colour"
                value={activeHex}
                onChange={(e) => handleHexChange(e.target.value)}
                className="h-9 w-11 shrink-0 cursor-pointer rounded-md border border-[#E2E8F0] bg-white p-1 dark:border-[#30343B] dark:bg-[#202329]"
              />
              <Input
                id="converter-hex-input"
                value={hexInput}
                onChange={(e) => handleHexChange(e.target.value)}
                placeholder="#2563EB or #26E"
                containerClassName="flex-1"
                className="font-mono"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="converter-rgb-input"
                className="text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
              >
                RGB Value (0–255)
              </label>
              <CopyButton text={error ? '' : rgbFormatted} label="Copy RGB" />
            </div>
            <Input
              id="converter-rgb-input"
              value={rgbInput}
              onChange={(e) => handleRgbChange(e.target.value)}
              placeholder="37, 99, 235 or rgb(37, 99, 235)"
              className="font-mono"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-4 dark:border-[#30343B]">
            <span className="font-mono text-xs text-slate-500 dark:text-[#9299A5]">
              HSL: {hslFormatted}
            </span>
            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Reset
            </Button>
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-5 lg:col-span-5">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
              Live Preview
            </h2>
            <div
              className="h-36 w-full rounded-md border border-[#E2E8F0] dark:border-[#30343B]"
              style={{ backgroundColor: activeHex }}
              aria-label={`Colour preview ${activeHex}`}
            />
          </div>

          <div className="mt-4 space-y-1 border-t border-[#E2E8F0] pt-3 font-mono text-xs text-[#334155] dark:border-[#30343B] dark:text-[#9299A5]">
            <div>HEX: {activeHex}</div>
            <div>RGB: {rgbFormatted}</div>
            <div>HSL: {hslFormatted}</div>
          </div>
        </Card>
      </div>
    </div>
  )
}
