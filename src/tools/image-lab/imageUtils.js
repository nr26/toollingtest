export const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024
export const MAX_CANVAS_DIMENSION = 8192

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const value = bytes / 1024 ** idx
  return `${idx === 0 ? value : value.toFixed(2)} ${units[idx]}`
}

export function getExtensionForMime(mimeType) {
  switch (mimeType) {
    case 'image/jpeg':
      return 'jpg'
    case 'image/webp':
      return 'webp'
    case 'image/png':
    default:
      return 'png'
  }
}

export function getFormatLabel(mimeType) {
  switch (mimeType) {
    case 'image/jpeg':
      return 'JPEG'
    case 'image/webp':
      return 'WebP'
    case 'image/png':
      return 'PNG'
    default:
      return 'Image'
  }
}

export function detectTransparency(source, width, height) {
  try {
    const sampleSize = 64
    const scale = Math.min(1, sampleSize / Math.max(width, height))
    const w = Math.max(1, Math.round(width * scale))
    const h = Math.max(1, Math.round(height * scale))
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) return false
    ctx.drawImage(source, 0, 0, w, h)
    const { data } = ctx.getImageData(0, 0, w, h)
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 255) return true
    }
    return false
  } catch {
    return false
  }
}

function loadViaImageElement(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth,
        height: img.naturalHeight,
      })
    }
    img.onerror = () => {
      reject(new Error('Could not decode this image. The file may be corrupt or unsupported.'))
    }
    img.src = url
  })
}

export async function loadImageFile(file) {
  if (!file) {
    throw new Error('No file selected.')
  }

  if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Unsupported file type. Please upload a JPEG, PNG, or WebP image.')
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File is too large. Maximum supported size is 25 MB.')
  }

  const url = URL.createObjectURL(file)

  try {
    let loaded
    if (typeof createImageBitmap === 'function') {
      try {
        const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
        loaded = {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
        }
      } catch {
        loaded = await loadViaImageElement(url)
      }
    } else {
      loaded = await loadViaImageElement(url)
    }

    if (loaded.width <= 0 || loaded.height <= 0) {
      throw new Error('Image has invalid dimensions.')
    }

    if (loaded.width > MAX_CANVAS_DIMENSION || loaded.height > MAX_CANVAS_DIMENSION) {
      if (typeof loaded.source?.close === 'function') {
        loaded.source.close()
      }
      throw new Error(
        `Image dimensions (${loaded.width}×${loaded.height}) exceed the ${MAX_CANVAS_DIMENSION}px browser canvas limit.`
      )
    }

    const hasTransparency =
      file.type === 'image/jpeg'
        ? false
        : detectTransparency(loaded.source, loaded.width, loaded.height)

    return {
      file,
      name: file.name,
      type: file.type,
      size: file.size,
      url,
      width: loaded.width,
      height: loaded.height,
      source: loaded.source,
      hasTransparency,
    }
  } catch (err) {
    URL.revokeObjectURL(url)
    throw err instanceof Error ? err : new Error('Failed to load image.')
  }
}

export function disposeLoadedImage(imageInfo) {
  if (!imageInfo) return
  if (imageInfo.url) {
    URL.revokeObjectURL(imageInfo.url)
  }
  if (typeof imageInfo.source?.close === 'function') {
    imageInfo.source.close()
  }
}

export function renderImageToBlob({
  source,
  sourceWidth,
  sourceHeight,
  crop = null,
  targetWidth,
  targetHeight,
  mimeType = 'image/png',
  quality = 0.85,
  backgroundColor = '#ffffff',
}) {
  return new Promise((resolve, reject) => {
    const outW = Math.max(1, Math.round(targetWidth))
    const outH = Math.max(1, Math.round(targetHeight))

    if (outW > MAX_CANVAS_DIMENSION || outH > MAX_CANVAS_DIMENSION) {
      reject(new Error(`Output dimensions exceed ${MAX_CANVAS_DIMENSION}px limit.`))
      return
    }

    const canvas = document.createElement('canvas')
    canvas.width = outW
    canvas.height = outH

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      reject(new Error('Canvas 2D context is not available in this browser.'))
      return
    }

    if (mimeType === 'image/jpeg') {
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, outW, outH)
    } else {
      ctx.clearRect(0, 0, outW, outH)
    }

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    const sx = crop ? crop.x : 0
    const sy = crop ? crop.y : 0
    const sw = crop ? crop.width : sourceWidth
    const sh = crop ? crop.height : sourceHeight

    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, outW, outH)

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to encode output image.'))
          return
        }
        const url = URL.createObjectURL(blob)
        resolve({
          blob,
          url,
          width: outW,
          height: outH,
          size: blob.size,
          mimeType,
        })
      },
      mimeType,
      mimeType === 'image/png' ? undefined : quality
    )
  })
}
