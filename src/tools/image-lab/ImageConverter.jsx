import { useEffect, useState } from 'react'
import { AlertCircle, AlertTriangle, Download, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { downloadBlob } from '../../utils/download'
import { ImagePreview } from './ImagePreview'
import { ImageUploader } from './ImageUploader'
import { getExtensionForMime, renderImageToBlob } from './imageUtils'
import { useImageSource } from './useImageSource'
import { useProcessedResult } from './useProcessedResult'

export function ImageConverter() {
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

  const [targetMime, setTargetMime] = useState('image/webp')
  const [quality, setQuality] = useState(85)
  const [bgColor, setBgColor] = useState('#ffffff')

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
      backgroundColor: bgColor,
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
          setProcessError(err instanceof Error ? err.message : 'Conversion failed.')
        }
      })
      .finally(() => {
        if (!cancelled) setProcessing(false)
      })

    return () => {
      cancelled = true
    }
  }, [image, targetMime, quality, bgColor, clearResult, setProcessing, setProcessError, updateResult])

  const handleReset = () => {
    resetImage()
    clearResult()
    setTargetMime('image/webp')
    setQuality(85)
    setBgColor('#ffffff')
  }

  const handleDownload = () => {
    if (!result?.blob || !image) return
    const baseName = image.name.replace(/\.[^.]+$/, '') || 'image'
    downloadBlob(result.blob, `${baseName}.${getExtensionForMime(result.mimeType)}`)
  }

  const showJpegTransparencyWarning = targetMime === 'image/jpeg' && image?.hasTransparency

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
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap items-end gap-5">
                <div>
                  <label
                    htmlFor="convert-format"
                    className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
                  >
                    Target Format
                  </label>
                  <select
                    id="convert-format"
                    value={targetMime}
                    onChange={(e) => setTargetMime(e.target.value)}
                    className="h-9 rounded-md border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
                  >
                    <option value="image/png">PNG (lossless, transparency)</option>
                    <option value="image/jpeg">JPEG (lossy, no transparency)</option>
                    <option value="image/webp">WebP (lossy, transparency)</option>
                  </select>
                </div>

                {targetMime !== 'image/png' && (
                  <div>
                    <label
                      htmlFor="convert-quality"
                      className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
                    >
                      Quality: <strong className="text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">{quality}%</strong>
                    </label>
                    <input
                      id="convert-quality"
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={quality}
                      onChange={(e) => setQuality(Number(e.target.value))}
                      className="h-9 w-40 accent-[#2563EB]"
                    />
                  </div>
                )}

                {targetMime === 'image/jpeg' && (
                  <div>
                    <label
                      htmlFor="convert-bg"
                      className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
                    >
                      JPEG Background
                    </label>
                    <div className="flex h-9 items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-2.5 dark:border-[#30343B] dark:bg-[#202329]">
                      <input
                        id="convert-bg"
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
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!result || processing}
                  onClick={handleDownload}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {processing ? 'Converting...' : 'Download Converted'}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleReset}>
                  <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Reset
                </Button>
              </div>
            </div>

            {showJpegTransparencyWarning && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-[#52452B] dark:bg-[#29231B] dark:text-[#D9B675]"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  This image contains transparent pixels. JPEG does not support transparency, so transparent regions will be filled with the selected background colour ({bgColor}).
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
              title="Converted Output"
              src={result?.url}
              width={result?.width}
              height={result?.height}
              size={result?.size}
              mimeType={result?.mimeType}
            />
          </div>
        </>
      )}
    </div>
  )
}
