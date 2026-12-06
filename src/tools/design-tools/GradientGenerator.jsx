import { useState } from 'react'
import { Plus, RotateCcw, Trash2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { CopyButton } from './CopyButton'
import { buildGradientValue } from './colorUtils'

const INITIAL_STOPS = [
  { id: 1, color: '#2563EB', position: 0 },
  { id: 2, color: '#60A5FA', position: 100 },
]

export function GradientGenerator() {
  const [type, setType] = useState('linear')
  const [angle, setAngle] = useState(135)
  const [stops, setStops] = useState(INITIAL_STOPS)
  const [nextId, setNextId] = useState(3)

  const gradientValue = buildGradientValue({ type, angle, stops })
  const cssCode = `background: ${gradientValue};`

  const addStop = () => {
    if (stops.length >= 6) return
    setStops((prev) => [
      ...prev,
      { id: nextId, color: '#93C5FD', position: 50 },
    ])
    setNextId((prev) => prev + 1)
  }

  const removeStop = (id) => {
    if (stops.length <= 2) return
    setStops((prev) => prev.filter((s) => s.id !== id))
  }

  const updateStop = (id, patch) => {
    setStops((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  const handleReset = () => {
    setType('linear')
    setAngle(135)
    setStops(INITIAL_STOPS)
    setNextId(3)
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <Card className="space-y-5 p-5 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2" role="group" aria-label="Gradient type">
            <button
              type="button"
              onClick={() => setType('linear')}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                type === 'linear'
                  ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
              }`}
            >
              Linear
            </button>
            <button
              type="button"
              onClick={() => setType('radial')}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                type === 'radial'
                  ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                  : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
              }`}
            >
              Radial
            </button>
          </div>

          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Reset
          </Button>
        </div>

        {type === 'linear' && (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <label
                htmlFor="gradient-angle"
                className="font-medium text-[#334155] dark:text-[#9299A5]"
              >
                Angle
              </label>
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
                {angle}deg
              </span>
            </div>
            <input
              id="gradient-angle"
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-[#2563EB]"
            />
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-[#0F172A] uppercase dark:text-[#E6E8EB]">
              Colour Stops ({stops.length})
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={addStop}
              disabled={stops.length >= 6}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Stop
            </Button>
          </div>

          <div className="space-y-2.5">
            {stops.map((stop, idx) => (
              <div
                key={stop.id}
                className="flex flex-wrap items-center gap-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 dark:border-[#30343B] dark:bg-[#17191D]"
              >
                <input
                  type="color"
                  aria-label={`Stop ${idx + 1} colour`}
                  value={stop.color}
                  onChange={(e) =>
                    updateStop(stop.id, { color: e.target.value.toUpperCase() })
                  }
                  className="h-8 w-9 shrink-0 cursor-pointer rounded border border-[#E2E8F0] bg-white p-0.5 dark:border-[#30343B]"
                />
                <span className="w-16 font-mono text-xs text-[#0F172A] dark:text-[#E6E8EB]">
                  {stop.color}
                </span>
                <input
                  type="range"
                  aria-label={`Stop ${idx + 1} position`}
                  min={0}
                  max={100}
                  value={stop.position}
                  onChange={(e) =>
                    updateStop(stop.id, { position: Number(e.target.value) })
                  }
                  className="min-w-24 flex-1 accent-[#2563EB]"
                />
                <span className="w-10 text-right font-mono text-xs text-slate-500 tabular-nums">
                  {stop.position}%
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={stops.length <= 2}
                  aria-label={`Remove stop ${idx + 1}`}
                  onClick={() => removeStop(stop.id)}
                  className="h-7 w-7 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card className="flex flex-col justify-between space-y-4 p-5 lg:col-span-6">
        <div>
          <h2 className="mb-3 text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
            Live Preview
          </h2>
          <div
            className="h-56 w-full rounded-md border border-[#E2E8F0] dark:border-[#30343B]"
            style={{ background: gradientValue }}
            aria-label="Gradient preview"
          />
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
