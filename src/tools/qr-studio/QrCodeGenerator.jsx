import { useState } from 'react'
import { QrWorkspace } from './QrWorkspace'

const DEFAULT_FG = '#0f172a'
const DEFAULT_BG = '#ffffff'
const DEFAULT_SIZE = 256

export function QrCodeGenerator() {
  const [text, setText] = useState('')
  const [fgColor, setFgColor] = useState(DEFAULT_FG)
  const [bgColor, setBgColor] = useState(DEFAULT_BG)
  const [size, setSize] = useState(DEFAULT_SIZE)

  const trimmed = text.trim()
  const validationError =
    text.length > 0 && !trimmed
      ? 'Input cannot contain only whitespace.'
      : ''

  const handleReset = () => {
    setText('')
    setFgColor(DEFAULT_FG)
    setBgColor(DEFAULT_BG)
    setSize(DEFAULT_SIZE)
  }

  return (
    <QrWorkspace
      payload={trimmed}
      validationError={validationError}
      emptyTitle="Enter a URL or text"
      emptyDescription="Paste any link or plain text to generate a scannable QR code."
      filename="qr-code.png"
      size={size}
      fgColor={fgColor}
      bgColor={bgColor}
      copyText={trimmed}
      copyLabel="Copy input text"
      onReset={handleReset}
    >
      <div>
        <label
          htmlFor="qr-text-input"
          className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
        >
          URL or Plain Text
        </label>
        <textarea
          id="qr-text-input"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="https://example.com or any text..."
          className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="qr-fg-color"
            className="mb-1.5 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
          >
            Foreground Colour
          </label>
          <div className="flex h-9 items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-2.5 dark:border-[#30343B] dark:bg-[#202329]">
            <input
              id="qr-fg-color"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0"
            />
            <span className="font-mono text-xs text-[#334155] uppercase dark:text-[#9299A5]">
              {fgColor}
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="qr-bg-color"
            className="mb-1.5 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
          >
            Background Colour
          </label>
          <div className="flex h-9 items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-2.5 dark:border-[#30343B] dark:bg-[#202329]">
            <input
              id="qr-bg-color"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0"
            />
            <span className="font-mono text-xs text-[#334155] uppercase dark:text-[#9299A5]">
              {bgColor}
            </span>
          </div>
        </div>

        <div>
          <label
            htmlFor="qr-size-select"
            className="mb-1.5 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
          >
            PNG Size
          </label>
          <select
            id="qr-size-select"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="h-9 w-full rounded-md border border-[#E2E8F0] bg-white px-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
          >
            <option value={192}>192 × 192 px</option>
            <option value={256}>256 × 256 px</option>
            <option value={384}>384 × 384 px</option>
            <option value={512}>512 × 512 px</option>
          </select>
        </div>
      </div>
    </QrWorkspace>
  )
}
