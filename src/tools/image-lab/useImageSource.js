import { useCallback, useEffect, useRef, useState } from 'react'
import { disposeLoadedImage, loadImageFile } from './imageUtils'

export function useImageSource() {
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const imageRef = useRef(null)

  useEffect(() => {
    return () => {
      disposeLoadedImage(imageRef.current)
      imageRef.current = null
    }
  }, [])

  const selectFile = useCallback(async (file) => {
    if (!file) return null
    setLoading(true)
    setError('')
    try {
      const loaded = await loadImageFile(file)
      disposeLoadedImage(imageRef.current)
      imageRef.current = loaded
      setImage(loaded)
      return loaded
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load image.')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const resetImage = useCallback(() => {
    disposeLoadedImage(imageRef.current)
    imageRef.current = null
    setImage(null)
    setError('')
  }, [])

  return { image, loading, error, setError, selectFile, resetImage }
}
