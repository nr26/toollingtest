import { Card } from '../../components/ui/Card'
import { formatBytes, getFormatLabel } from './imageUtils'

export function ImagePreview({
  title,
  src,
  alt,
  width,
  height,
  size,
  mimeType,
  badge = '',
  emptyText = 'Preview will appear here.',
}) {
  return (
    <Card className="flex flex-col p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
          {title}
        </span>
        {badge && (
          <span className="rounded-md border border-[#E2E8F0] bg-[#EFF5FF] px-2 py-0.5 text-xs font-medium text-[#2563EB] dark:border-[#30343B] dark:bg-[#252F40] dark:text-[#7897D4]">
            {badge}
          </span>
        )}
      </div>

      <div className="flex min-h-56 flex-1 items-center justify-center overflow-hidden rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#30343B] dark:bg-[#17191D]">
        {src ? (
          <img
            src={src}
            alt={alt || title}
            className="max-h-72 w-auto max-w-full rounded object-contain"
          />
        ) : (
          <span className="text-xs text-slate-400 dark:text-[#707783]">
            {emptyText}
          </span>
        )}
      </div>

      {(width || size || mimeType) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2.5 text-xs text-slate-500 dark:border-[#30343B] dark:text-[#9299A5]">
          <span>
            {mimeType ? getFormatLabel(mimeType) : 'Image'}
            {width && height ? ` • ${width} × ${height} px` : ''}
          </span>
          {Number.isFinite(size) && (
            <span className="font-medium text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
              {formatBytes(size)}
            </span>
          )}
        </div>
      )}
    </Card>
  )
}
