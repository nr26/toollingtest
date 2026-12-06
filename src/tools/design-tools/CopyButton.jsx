import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { copyToClipboard } from '../../utils/clipboard'

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  variant = 'secondary',
  size = 'sm',
  className = '',
  style,
}) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    if (!text) return
    const res = await copyToClipboard(text)
    if (res.ok) {
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1600)
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      disabled={!text}
      onClick={handleCopy}
      className={className}
      style={style}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
      )}
      {copied ? copiedLabel : label}
    </Button>
  )
}
