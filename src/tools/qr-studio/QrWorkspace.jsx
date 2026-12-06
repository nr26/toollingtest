import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { AlertCircle, Check, Copy, Download, QrCode, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { copyToClipboard } from '../../utils/clipboard'
import { downloadBlob } from '../../utils/download'

export function QrWorkspace({
  payload,
  validationError,
  emptyTitle = 'Enter details to generate a QR code',
  emptyDescription = 'Your QR code preview will appear here automatically.',
  filename = 'toolnest-qr.png',
  size = 256,
  fgColor = '#0f172a',
  bgColor = '#ffffff',
  copyText,
  copyLabel = 'Copy text',
  onReset,
  children,
}) {
  const [qrResult, setQrResult] = useState({ key: '', dataUrl: '', error: '' })
  const [downloadError, setDownloadError] = useState('')
  const [copied, setCopied] = useState(false)

  const requestKey =
    payload && !validationError ? `${payload}|${size}|${fgColor}|${bgColor}` : ''

  useEffect(() => {
    if (!requestKey) return undefined

    let cancelled = false

    QRCode.toDataURL(payload, {
      width: size,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: fgColor,
        light: bgColor,
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrResult({ key: requestKey, dataUrl: url, error: '' })
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setQrResult({
            key: requestKey,
            dataUrl: '',
            error: err instanceof Error ? err.message : 'Failed to render QR code.',
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [requestKey, payload, size, fgColor, bgColor])

  const dataUrl = requestKey && qrResult.key === requestKey ? qrResult.dataUrl : ''
  const renderError = requestKey && qrResult.key === requestKey ? qrResult.error : ''

  const handleDownload = async () => {
    if (!dataUrl) return
    setDownloadError('')
    try {
      const response = await fetch(dataUrl)
      const blob = await response.blob()
      downloadBlob(blob, filename)
    } catch {
      setDownloadError('Unable to download PNG. Please try again.')
    }
  }

  const handleCopy = async () => {
    if (!copyText) return
    const result = await copyToClipboard(copyText)
    if (result.ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const hasValidPreview = Boolean(dataUrl && !validationError && !renderError)

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Card className="p-5 sm:p-6 lg:col-span-7">
        <div className="space-y-4">
          {children}

          {validationError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800 dark:border-[#52452B] dark:bg-[#29231B] dark:text-[#D9B675]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-4 dark:border-[#30343B]">
            {copyText !== undefined && (
              <Button
                variant="secondary"
                onClick={handleCopy}
                disabled={!copyText}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                )}
                {copied ? 'Copied' : copyLabel}
              </Button>
            )}

            <Button variant="ghost" onClick={onReset}>
              <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
              Reset
            </Button>
          </div>
        </div>
      </Card>

      <Card className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
              QR Preview
            </h2>
            {hasValidPreview && (
              <span className="text-xs text-slate-500 dark:text-[#9299A5]">
                {size} × {size} px
              </span>
            )}
          </div>

          {renderError ? (
            <EmptyState
              icon={AlertCircle}
              title="Unable to generate QR code"
              description={renderError}
            />
          ) : hasValidPreview ? (
            <div className="flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-[#30343B] dark:bg-[#17191D]">
              <img
                src={dataUrl}
                alt="Generated QR code preview"
                className="h-auto max-w-full rounded border border-[#E2E8F0] bg-white dark:border-[#30343B]"
                style={{ width: Math.min(size, 260) }}
              />
            </div>
          ) : (
            <EmptyState
              icon={QrCode}
              title={emptyTitle}
              description={emptyDescription}
            />
          )}

          {downloadError && (
            <p className="mt-2 text-xs text-red-600 dark:text-[#DB8585]">
              {downloadError}
            </p>
          )}
        </div>

        <div className="mt-5 border-t border-[#E2E8F0] pt-4 dark:border-[#30343B]">
          <Button
            variant="primary"
            onClick={handleDownload}
            disabled={!hasValidPreview}
            className="w-full justify-center"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PNG
          </Button>
        </div>
      </Card>
    </div>
  )
}
