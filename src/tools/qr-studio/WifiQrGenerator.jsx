import { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import { Input } from '../../components/ui/Input'
import { QrWorkspace } from './QrWorkspace'
import { buildWifiPayload } from './qrPayloads'

export function WifiQrGenerator() {
  const [ssid, setSsid] = useState('')
  const [password, setPassword] = useState('')
  const [security, setSecurity] = useState('WPA')
  const [hidden, setHidden] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const hasAnyInput = Boolean(ssid || password)
  const result = buildWifiPayload({ ssid, password, security, hidden })

  const handleReset = () => {
    setSsid('')
    setPassword('')
    setSecurity('WPA')
    setHidden(false)
    setShowPassword(false)
  }

  return (
    <QrWorkspace
      payload={result.valid ? result.payload : ''}
      validationError={hasAnyInput && !result.valid ? result.error : ''}
      emptyTitle="Enter Wi-Fi details"
      emptyDescription="Provide your network name and password to create a Wi-Fi QR code."
      filename="wifi-qr.png"
      onReset={handleReset}
    >
      <div>
        <label
          htmlFor="wifi-ssid"
          className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
        >
          Network Name (SSID)
        </label>
        <Input
          id="wifi-ssid"
          type="text"
          value={ssid}
          onChange={(e) => setSsid(e.target.value)}
          placeholder="MyHomeNetwork"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wifi-security"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Security Type
          </label>
          <select
            id="wifi-security"
            value={security}
            onChange={(e) => setSecurity(e.target.value)}
            className="h-9 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
          >
            <option value="WPA">WPA / WPA2 / WPA3</option>
            <option value="WEP">WEP</option>
            <option value="nopass">None (Open)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="wifi-password"
            className="mb-1.5 block text-sm font-medium text-[#0F172A] dark:text-[#E6E8EB]"
          >
            Password
          </label>
          <div className="relative">
            <Input
              id="wifi-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={security === 'nopass'}
              placeholder={security === 'nopass' ? 'Not required' : 'Network password'}
              containerClassName="pr-9"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={security === 'nopass'}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-[#0F172A] disabled:opacity-40 dark:hover:text-[#E6E8EB]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-[#9299A5]">
        <input
          type="checkbox"
          checked={hidden}
          onChange={(e) => setHidden(e.target.checked)}
          className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
        />
        <span>Hidden network (SSID is not broadcast)</span>
      </label>

      <div className="flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-slate-600 dark:border-[#30343B] dark:bg-[#252930] dark:text-[#9299A5]">
        <Lock className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#7897D4]" aria-hidden="true" />
        <span>Your Wi-Fi credentials stay strictly in your browser and are never transmitted.</span>
      </div>
    </QrWorkspace>
  )
}
