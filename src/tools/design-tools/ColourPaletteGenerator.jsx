import { useState } from 'react'
import { Lock, RefreshCw, Unlock } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { CopyButton } from './CopyButton'
import {
  HARMONY_MODES,
  formatPaletteExport,
  generateHarmonyHexes,
  generateRandomHex,
  getContrastTextColor,
  hexToRgb,
  normalizeHex,
} from './colorUtils'

function createInitialPalette(baseHex = '#2563EB', mode = 'analogous') {
  return generateHarmonyHexes(baseHex, mode).map((hex, index) => ({
    id: index,
    hex,
    locked: false,
    draft: hex,
    error: '',
  }))
}

export function ColourPaletteGenerator() {
  const [mode, setMode] = useState('analogous')
  const [palette, setPalette] = useState(() => createInitialPalette('#2563EB', 'analogous'))

  const regeneratePalette = (targetMode = mode, useRandomBase = false) => {
    const lockedItem = palette.find((item) => item.locked)
    const baseHex = useRandomBase
      ? generateRandomHex()
      : lockedItem
        ? lockedItem.hex
        : generateRandomHex()

    const nextHexes = generateHarmonyHexes(baseHex, targetMode)
    setPalette((prev) =>
      prev.map((item, idx) =>
        item.locked
          ? item
          : {
              ...item,
              hex: nextHexes[idx],
              draft: nextHexes[idx],
              error: '',
            }
      )
    )
  }

  const handleModeChange = (nextMode) => {
    setMode(nextMode)
    regeneratePalette(nextMode, false)
  }

  const toggleLock = (id) => {
    setPalette((prev) =>
      prev.map((item) => (item.id === id ? { ...item, locked: !item.locked } : item))
    )
  }

  const updateColorPicker = (id, hex) => {
    const upper = hex.toUpperCase()
    setPalette((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, hex: upper, draft: upper, error: '' } : item
      )
    )
  }

  const updateColorText = (id, value) => {
    const norm = normalizeHex(value)
    setPalette((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              draft: value,
              hex: norm.valid ? norm.hex : item.hex,
              error: norm.valid ? '' : 'Invalid HEX',
            }
          : item
      )
    )
  }

  return (
    <div className="space-y-5">
      <Card className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label
              htmlFor="palette-harmony-mode"
              className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
            >
              Harmony Mode
            </label>
            <select
              id="palette-harmony-mode"
              value={mode}
              onChange={(e) => handleModeChange(e.target.value)}
              className="h-9 rounded-md border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
            >
              {HARMONY_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-5">
            <Button variant="primary" size="sm" onClick={() => regeneratePalette(mode, true)} className="h-9">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Generate Random
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-5">
          <span className="text-xs font-medium text-slate-500">Copy all:</span>
          <CopyButton text={formatPaletteExport(palette, 'hex')} label="HEX" />
          <CopyButton text={formatPaletteExport(palette, 'rgb')} label="RGB" />
          <CopyButton text={formatPaletteExport(palette, 'css')} label="CSS Vars" />
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {palette.map((item) => {
          const rgb = hexToRgb(item.hex)
          const textColor = getContrastTextColor(item.hex)

          return (
            <Card key={item.id} className="overflow-hidden">
              <div
                className="flex h-32 flex-col justify-between p-3"
                style={{ backgroundColor: item.hex, color: textColor }}
              >
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => toggleLock(item.id)}
                    aria-label={item.locked ? `Unlock ${item.hex}` : `Lock ${item.hex}`}
                    className="rounded-md p-1.5 transition-opacity hover:opacity-80"
                    style={{
                      backgroundColor:
                        textColor === '#FFFFFF'
                          ? 'rgba(15, 23, 42, 0.25)'
                          : 'rgba(255, 255, 255, 0.55)',
                    }}
                  >
                    {item.locked ? (
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <input
                    type="color"
                    aria-label={`Pick colour for slot ${item.id + 1}`}
                    value={item.hex}
                    onChange={(e) => updateColorPicker(item.id, e.target.value)}
                    className="h-6 w-7 cursor-pointer rounded border border-white/50 bg-transparent p-0"
                  />
                </div>

                <div className="font-mono text-xs font-semibold">{item.hex}</div>
              </div>

              <div className="space-y-2.5 p-3">
                <Input
                  aria-label={`Edit HEX for slot ${item.id + 1}`}
                  value={item.draft}
                  onChange={(e) => updateColorText(item.id, e.target.value)}
                  className="font-mono text-xs uppercase"
                  containerClassName="h-8"
                />

                {item.error && (
                  <p className="text-[11px] text-red-600 dark:text-[#DB8585]">
                    {item.error}
                  </p>
                )}

                {rgb && (
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#9299A5]">
                    rgb({rgb.r}, {rgb.g}, {rgb.b})
                  </p>
                )}

                <CopyButton text={item.hex} label="Copy HEX" className="w-full justify-center" />
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
