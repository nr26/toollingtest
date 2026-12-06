import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export function ImageUploader({ onFileSelect, loading = false, accept = 'image/jpeg,image/png,image/webp' }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const handleFiles = (files) => {
    const file = files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }

  return (
    <Card
      className={`border-dashed p-8 text-center transition-colors ${
        dragging
          ? 'border-[#2563EB] bg-[#EFF5FF] dark:border-[#7897D4] dark:bg-[#252F40]'
          : 'border-slate-300 bg-white dark:border-[#30343B] dark:bg-[#202329]'
      }`}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFiles(e.dataTransfer.files)
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        aria-label="Upload image file"
        onChange={(e) => {
          handleFiles(e.target.files)
          e.target.value = ''
        }}
      />

      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] dark:border-[#30343B] dark:bg-[#252930] dark:text-[#7897D4]">
        <Upload className="h-5 w-5" aria-hidden="true" />
      </div>

      <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
        {loading ? 'Loading image...' : 'Drop an image here or browse'}
      </h2>
      <p className="mt-1 text-xs text-slate-500 dark:text-[#9299A5]">
        Supports JPEG, PNG, and WebP up to 25 MB. Processed locally in your browser.
      </p>

      <div className="mt-4">
        <Button
          variant="primary"
          size="sm"
          disabled={loading}
          onClick={() => inputRef.current?.click()}
        >
          Choose Image
        </Button>
      </div>
    </Card>
  )
}
