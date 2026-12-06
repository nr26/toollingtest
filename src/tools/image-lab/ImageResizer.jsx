import { useState } from 'react'
import { AlertCircle, Download, Lock, RotateCcw, Unlock } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { downloadBlob } from '../../utils/download'
import { ImagePreview } from './ImagePreview'
import { ImageUploader } from './ImageUploader'
import {
  MAX_CANVAS_DIMENSION,
  getExtensionForMime,
  renderImageToBlob,
} from './imageUtils'
import { useImageSource } from './useImageSource'
import { useProcessedResult } from './useProcessedResult'

const PRESETS = [
  { label: '1920 × 1080', width: 1920, height: 1080 },
  { label: '1280 × 720', width: 1280, height: 720 },
  { label: '1080 × 1080', width: 1080, height: 1080 },
  { label: '800 × 600', width: 800, height: 600 },
]

export function ImageResizer() {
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

  const [widthInput, setWidthInput] = useState('')
  const [heightInput, setHeightInput] = useState('')
  const [lockAspect, setLockAspect] = useState(true)
  const [allowEnlarge, setAllowEnlarge] = useState(false)

  const handleFile = async (file) => {
    const loaded = await selectFile(file)
    if (loaded) {
      setWidthInput(String(loaded.width))
      setHeightInput(String(loaded.height))
      clearResult()
    }
  }

  const handleWidthChange = (raw) => {
    setWidthInput(raw)
    if (lockAspect && image && raw !== '') {
      const w = Number(raw)
      if (Number.isFinite(w) && w > 0) {
        setHeightInput(String(Math.max(1, Math.round((w * image.height) / image.width))))
      }
    }
  }

  const handleHeightChange = (raw) => {
    setHeightInput(raw)
    if (lockAspect && image && raw !== '') {
      const h = Number(raw)
      if (Number.isFinite(h) && h > 0) {
        setWidthInput(String(Math.max(1, Math.round((h * image.width) / image.height))))
      }
    }
  }

  const applyPreset = (presetW, presetH) => {
    if (!image) return
    if (lockAspect) {
      const scale = Math.min(presetW / image.width, presetH / image.height)
      const w = Math.max(1, Math.round(image.width * scale))
      const h = Math.max(1, Math.round(image.height * scale))
      setWidthInput(String(w))
      setHeightInput(String(h))
    } else {
      setWidthInput(String(presetW))
      setHeightInput(String(presetH))
    }
  }

  const parsedW = Number(widthInput)
  const parsedH = Number(heightInput)

  let validationError = ''
  if (image) {
    if (!Number.isInteger(parsedW) || !Number.isInteger(parsedH) || parsedW <= 0 || parsedH <= 0) {
      validationError = 'Width and height must be positive whole numbers.'
    } else if (parsedW > MAX_CANVAS_DIMENSION || parsedH > MAX_CANVAS_DIMENSION) {
      validationError = `Maximum supported dimension is ${MAX_CANVAS_DIMENSION} px.`
    } else if (!allowEnlarge && (parsedW > image.width || parsedH > image.height)) {
      validationError = `Target dimensions (${parsedW}×${parsedH}) exceed original (${image.width}×${image.height}). Enable "Allow enlarging" to upscale.`
    }
  }

  const handleResize = async () => {
    if (!image || validationError) return
    setProcessing(true)
    setProcessError('')
    try {
      const res = await renderImageToBlob({
        source: image.source,
        sourceWidth: image.width,
        sourceHeight: image.height,
        targetWidth: parsedW,
        targetHeight: parsedH,
        mimeType: image.type,
        quality: 0.9,
      })
      updateResult(res)
    } catch (err) {
      setProcessError(err instanceof Error ? err.message : 'Resize failed.')
    } finally {
      setProcessing(false)
    }
  }

  const handleDownload = () => {
    if (!result?.blob || !image) return
    const baseName = image.name.replace(/\.[^.]+$/, '') || 'image'
    downloadBlob(
      result.blob,
      `${baseName}-${result.width}x${result.height}.${getExtensionForMime(result.mimeType)}`
    )
  }

  const handleReset = () => {
    resetImage()
    clearResult()
    setWidthInput('')
    setHeightInput('')
    setLockAspect(true)
    setAllowEnlarge(false)
  }

  return (
    <div className="space-y-5">
      {(error || processError || validationError) && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-[#5C3639] dark:bg-[#2A1F23] dark:text-[#DB8585]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error || processError || validationError}</span>
        </div>
      )}

      {!image ? (
        <ImageUploader onFileSelect={handleFile} loading={loading} />
      ) : (
        <>
          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap items-end gap-3">
              <div className="w-32">
                <label
                  htmlFor="resize-width"
                  className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
                >
                  Width (px)
                </label>
                <Input
                  id="resize-width"
                  type="number"
                  min={1}
                  max={MAX_CANVAS_DIMENSION}
                  value={widthInput}
                  onChange={(e) => handleWidthChange(e.target.value)}
                />
              </div>

              <Button
                variant={lockAspect ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setLockAspect((prev) => !prev)}
                aria-label={lockAspect ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
                className="h-9"
              >
                {lockAspect ? (
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {lockAspect ? 'Aspect Locked' : 'Unlocked'}
              </Button>

              <div className="w-32">
                <label
                  htmlFor="resize-height"
                  className="mb-1 block text-xs font-medium text-[#334155] dark:text-[#9299A5]"
                >
                  Height (px)
                </label>
                <Input
                  id="resize-height"
                  type="number"
                  min={1}
                  max={MAX_CANVAS_DIMENSION}
                  value={heightInput}
                  onChange={(e) => handleHeightChange(e.target.value)}
                />
              </div>

              <Button
                variant="primary"
                size="sm"
                disabled={Boolean(validationError) || processing}
                onClick={handleResize}
                className="h-9"
              >
                {processing ? 'Resizing...' : 'Resize Image'}
              </Button>

              {result && (
                <Button variant="secondary" size="sm" onClick={handleDownload} className="h-9">
                  <Download className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Download
                </Button>
              )}

              <Button variant="ghost" size="sm" onClick={handleReset} className="h-9">
                <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
                Reset
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3 dark:border-[#30343B]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-medium text-slate-500">Presets:</span>
                {PRESETS.map((p) => (
                  <Button
                    key={p.label}
                    variant="secondary"
                    size="sm"
                    onClick={() => applyPreset(p.width, p.height)}
                  >
                    {p.label}
                  </Button>
                ))}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    applyPreset(
                      Math.max(1, Math.round(image.width * 0.5)),
                      Math.max(1, Math.round(image.height * 0.5))
                    )
                  }
                >
                  50%
                </Button>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#334155] dark:text-[#9299A5]">
                <input
                  type="checkbox"
                  checked={allowEnlarge}
                  onChange={(e) => setAllowEnlarge(e.target.checked)}
                  className="h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span>Allow enlarging beyond original dimensions</span>
              </label>
            </div>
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
              title="Resized Output"
              src={result?.url}
              width={result?.width}
              height={result?.height}
              size={result?.size}
              mimeType={result?.mimeType}
              emptyText='Adjust dimensions and click "Resize Image".'
            />
          </div>
        </>
      )}
    </div>
  )
}
