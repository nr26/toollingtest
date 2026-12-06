import { useEffect, useState } from 'react'
import { AlertCircle, Download, Info, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { downloadBlob } from '../../utils/download'
import { ImagePreview } from './ImagePreview'
import { ImageUploader } from './ImageUploader'
import {
  formatBytes,
  getExtensionForMime,
  renderImageToBlob,
} from './imageUtils'
import { useImageSource } from './useImageSource'
import { useProcessedResult } from './useProcessedResult'

export function ImageCompressor() {
  const { image, loading, error, selectFile, resetImage } = useImageSource()
  const {
    result,
    processing,
    setProcessing,
    processError,
    setProcessError,
    updateResult,
    clearResult,
  } = useProcessedResult()

  const [quality, setQuality] = useState(80)
  const [outputFormat, setOutputFormat] = useState('auto')

  const targetMime =
    outputFormat === 'auto' ? (image?.type ?? 'image/jpeg') : outputFormat

  useEffect(() => {
    if (!image) {
      clearResult()
      return undefined
    }

    let cancelled = false
    setProcessing(true)
    setProcessError('')

    renderImageToBlob({
      source: image.source,
      sourceWidth: image.width,
      sourceHeight: image.height,
      targetWidth: image.width,
      targetHeight: image.height,
      mimeType: targetMime,
      quality: quality / 100,
    })
      .then((res) => {
        if (cancelled) {
          URL.revokeObjectURL(res.url)
          return
        }
        updateResult(res)
      })
      .catch((err) => {
        if (!cancelled) {
          setProcessError(err instanceof Error ? err.message : 'Compression failed.')
        }
      })
      .finally(() => {
        if (!cancelled) setProcessing(false)
      })

    return () => {
      cancelled = true
    }
  }, [image, quality, targetMime, clearResult, setProcessing, setProcessError, updateResult])

  const handleReset = () => {
    resetImage()
    clearResult()
    setQuality(80)
    setOutputFormat('auto')
  }

  const handleDownload = () => {
    if (!result?.blob || !image) return
    const baseName = image.name.replace(/\.[^.]+$/, '') || 'image'
    downloadBlob(result.blob, `${baseName}-compressed.${getExtensionForMime(result.mimeType)}`)
  }

  const savedBytes = image && result ? image.size - result.size : 0
  const savedPercent =
    image && result && image.size > 0
      ? Math.round((savedBytes / image.size) * 100)
      : 0

  return (
    <div className="space-y-5">
      {(error || processError) && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error || processError}</span>
        </div>
      )}

      {!image ? (
        <ImageUploader onFileSelect={selectFile} loading={loading} />
      ) : (
        <>
          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <label
                    htmlFor="compress-quality"
                    className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
                  >
                    Quality: <strong className="text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">{quality}%</strong>
                  </label>
                  <input
                    id="compress-quality"
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={quality}
                    disabled={targetMime === 'image/png'}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-44 accent-[#2563EB] disabled:opacity-40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="compress-format"
                    className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
                  >
                    Output Format
                  </label>
                  <select
                    id="compress-format"
                    value={outputFormat}
                    onChange={(e) => setOutputFormat(e.target.value)}
                    className="h-9 rounded-md border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
                  >
                    <option value="auto">Keep Original ({image.type.split('/')[1].toUpperCase()})</option>
                    <option value="image/webp">WebP (smaller, supports transparency)</option>
                    <option value="image/jpeg">JPEG (smaller, no transparency)</option>
                    <option value="image/png">PNG (lossless, preserves transparency)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!result || processing}
                  onClick={handleDownload}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {processing ? 'Compressing...' : 'Download Compressed'}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleReset}>
                  <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Reset
                </Button>
              </div>
            </div>

            {targetMime === 'image/jpeg' && (
              <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-[#52452B] dark:bg-[#29231B] dark:text-[#D9B675]">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  JPEG does not support transparency. Any transparent areas are filled with a white background. Use PNG or WebP to preserve transparency.
                </span>
              </div>
            )}

            {targetMime === 'image/png' && (
              <div className="flex items-start gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-slate-600 dark:border-[#30343B] dark:bg-[#252930] dark:text-[#9299A5]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>
                  PNG is lossless, so the quality slider does not apply. Switch Output Format to WebP for smaller files with transparency.
                </span>
              </div>
            )}
          </Card>

          <div className="grid gap-5 lg:grid-cols-2">
            <ImagePreview
              title="Original"
              src={image.url}
              width={image.width}
              height={image.height}
              size={image.size}
              mimeType={image.type}
            />
            <ImagePreview
              title="Compressed"
              src={result?.url}
              width={result?.width}
              height={result?.height}
              size={result?.size}
              mimeType={result?.mimeType}
              badge={
                result
                  ? savedBytes >= 0
                    ? `${savedPercent}% smaller (${formatBytes(savedBytes)} saved)`
                    : `${formatBytes(Math.abs(savedBytes))} larger`
                  : ''
              }
            />
          </div>
        </>
      )}
    </div>
  )
}
