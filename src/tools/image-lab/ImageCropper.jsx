import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Crop, Download, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { downloadBlob } from '../../utils/download'
import { ImagePreview } from './ImagePreview'
import { ImageUploader } from './ImageUploader'
import { getExtensionForMime, renderImageToBlob } from './imageUtils'
import { useImageSource } from './useImageSource'
import { useProcessedResult } from './useProcessedResult'

const ASPECT_OPTIONS = [
  { id: 'free', label: 'Free', ratio: null },
  { id: '1:1', label: '1:1', ratio: 1 },
  { id: '4:3', label: '4:3', ratio: 4 / 3 },
  { id: '16:9', label: '16:9', ratio: 16 / 9 },
  { id: '3:2', label: '3:2', ratio: 3 / 2 },
]

const MIN_NORM = 0.05

function fitCropToAspect(imageW, imageH, ratio) {
  if (!ratio) {
    return { x: 0.1, y: 0.1, width: 0.8, height: 0.8 }
  }
  const imgRatio = imageW / imageH
  let width = 0.8
  let height = (width * imgRatio) / ratio
  if (height > 0.8) {
    height = 0.8
    width = (height * ratio) / imgRatio
  }
  return {
    x: (1 - width) / 2,
    y: (1 - height) / 2,
    width,
    height,
  }
}

export function ImageCropper() {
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

  const [aspectId, setAspectId] = useState('free')
  const [outputMime, setOutputMime] = useState('image/png')
  const [crop, setCrop] = useState({ x: 0.1, y: 0.1, width: 0.8, height: 0.8 })
  const containerRef = useRef(null)
  const dragRef = useRef(null)

  const activeAspect = ASPECT_OPTIONS.find((opt) => opt.id === aspectId)?.ratio ?? null

  useEffect(() => {
    const handlePointerMove = (e) => {
      const drag = dragRef.current
      const box = containerRef.current?.getBoundingClientRect()
      if (!drag || !box || !image) return

      const dx = (e.clientX - drag.startX) / box.width
      const dy = (e.clientY - drag.startY) / box.height
      const orig = drag.startCrop

      if (drag.mode === 'move') {
        const nextX = Math.min(Math.max(0, orig.x + dx), 1 - orig.width)
        const nextY = Math.min(Math.max(0, orig.y + dy), 1 - orig.height)
        setCrop({ ...orig, x: nextX, y: nextY })
        return
      }

      if (drag.mode === 'se') {
        let nextW = Math.min(Math.max(MIN_NORM, orig.width + dx), 1 - orig.x)
        let nextH = Math.min(Math.max(MIN_NORM, orig.height + dy), 1 - orig.y)

        if (activeAspect) {
          const imgRatio = image.width / image.height
          nextH = (nextW * imgRatio) / activeAspect
          if (orig.y + nextH > 1) {
            nextH = 1 - orig.y
            nextW = (nextH * activeAspect) / imgRatio
          }
        }

        setCrop({
          ...orig,
          width: Math.max(MIN_NORM, nextW),
          height: Math.max(MIN_NORM, nextH),
        })
      }
    }

    const handlePointerUp = () => {
      dragRef.current = null
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [image, activeAspect])

  const handleFile = async (file) => {
    const loaded = await selectFile(file)
    if (loaded) {
      setAspectId('free')
      setCrop({ x: 0.1, y: 0.1, width: 0.8, height: 0.8 })
      clearResult()
    }
  }

  const handleAspectChange = (nextId) => {
    setAspectId(nextId)
    if (!image) return
    const ratio = ASPECT_OPTIONS.find((opt) => opt.id === nextId)?.ratio ?? null
    setCrop(fitCropToAspect(image.width, image.height, ratio))
  }

  const pixelCrop = image
    ? {
        x: Math.round(crop.x * image.width),
        y: Math.round(crop.y * image.height),
        width: Math.max(1, Math.round(crop.width * image.width)),
        height: Math.max(1, Math.round(crop.height * image.height)),
      }
    : { x: 0, y: 0, width: 0, height: 0 }

  const handleCrop = async () => {
    if (!image) return
    setProcessing(true)
    setProcessError('')
    try {
      const res = await renderImageToBlob({
        source: image.source,
        sourceWidth: image.width,
        sourceHeight: image.height,
        crop: pixelCrop,
        targetWidth: pixelCrop.width,
        targetHeight: pixelCrop.height,
        mimeType: outputMime,
        quality: 0.92,
      })
      updateResult(res)
    } catch (err) {
      setProcessError(err instanceof Error ? err.message : 'Crop failed.')
    } finally {
      setProcessing(false)
    }
  }

  const handleDownload = () => {
    if (!result?.blob || !image) return
    const baseName = image.name.replace(/\.[^.]+$/, '') || 'image'
    downloadBlob(result.blob, `${baseName}-cropped.${getExtensionForMime(result.mimeType)}`)
  }

  const handleReset = () => {
    resetImage()
    clearResult()
    setAspectId('free')
    setOutputMime('image/png')
  }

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
        <ImageUploader onFileSelect={handleFile} loading={loading} />
      ) : (
        <>
          <Card className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Aspect ratio">
              <span className="mr-1 text-xs font-medium text-slate-500">Aspect:</span>
              {ASPECT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleAspectChange(opt.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    aspectId === opt.id
                      ? 'border-[#2563EB] bg-[#EFF5FF] text-[#2563EB] dark:border-[#7897D4] dark:bg-[#252F40] dark:text-[#7897D4]'
                      : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC] dark:border-[#30343B] dark:bg-[#202329] dark:text-[#9299A5]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Output format"
                value={outputMime}
                onChange={(e) => setOutputMime(e.target.value)}
                className="h-8 rounded-md border border-[#E2E8F0] bg-white px-2.5 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB]"
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPEG</option>
              </select>

              <Button variant="primary" size="sm" onClick={handleCrop} disabled={processing}>
                <Crop className="h-3.5 w-3.5" aria-hidden="true" />
                {processing ? 'Cropping...' : 'Apply Crop'}
              </Button>

              {result && (
                <Button variant="secondary" size="sm" onClick={handleDownload}>
                  <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  Download
                </Button>
              )}

              <Button variant="ghost" size="sm" onClick={handleReset}>
                <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                Reset
              </Button>
            </div>
          </Card>

          <div className="grid gap-5 lg:grid-cols-12">
            <Card className="p-4 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-[#9299A5]">
                <span className="font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
                  Drag to move • Drag corner to resize
                </span>
                <span className="tabular-nums">
                  Output: {pixelCrop.width} × {pixelCrop.height} px
                </span>
              </div>

              <div className="flex items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#30343B] dark:bg-[#17191D]">
                <div
                  ref={containerRef}
                  className="relative inline-block max-h-96 select-none touch-none overflow-hidden"
                >
                  <img
                    src={image.url}
                    alt="Crop workspace"
                    draggable={false}
                    className="block max-h-96 w-auto max-w-full"
                  />

                  <div
                    role="presentation"
                    onPointerDown={(e) => {
                      e.preventDefault()
                      dragRef.current = {
                        mode: 'move',
                        startX: e.clientX,
                        startY: e.clientY,
                        startCrop: crop,
                      }
                    }}
                    style={{
                      left: `${crop.x * 100}%`,
                      top: `${crop.y * 100}%`,
                      width: `${crop.width * 100}%`,
                      height: `${crop.height * 100}%`,
                      boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.45)',
                    }}
                    className="absolute cursor-move border-2 border-[#2563EB]"
                  >
                    <button
                      type="button"
                      aria-label="Resize crop area"
                      onPointerDown={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        dragRef.current = {
                          mode: 'se',
                          startX: e.clientX,
                          startY: e.clientY,
                          startCrop: crop,
                        }
                      }}
                      className="absolute -right-1.5 -bottom-1.5 h-3.5 w-3.5 cursor-nwse-resize rounded-sm border border-white bg-[#2563EB]"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <div className="lg:col-span-5">
              <ImagePreview
                title="Cropped Preview"
                src={result?.url}
                width={result?.width}
                height={result?.height}
                size={result?.size}
                mimeType={result?.mimeType}
                emptyText='Adjust the crop box and click "Apply Crop".'
              />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
