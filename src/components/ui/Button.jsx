const VARIANT_CLASSES = {
  primary:
    'border border-[#2563EB] bg-[#2563EB] text-white hover:bg-[#1D4ED8] hover:border-[#1D4ED8] active:bg-[#1E40AF] dark:border-[#7897D4] dark:bg-[#7897D4] dark:text-[#17191D] dark:hover:border-[#8CA7DC] dark:hover:bg-[#8CA7DC]',
  secondary:
    'border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC] hover:border-slate-300 active:bg-slate-100 dark:border-[#30343B] dark:bg-[#202329] dark:text-[#E6E8EB] dark:hover:border-[#40454F] dark:hover:bg-[#252930]',
  ghost:
    'border border-transparent bg-transparent text-[#334155] hover:bg-slate-100 hover:text-[#0F172A] active:bg-slate-200/70 dark:text-[#9299A5] dark:hover:bg-[#252930] dark:hover:text-[#E6E8EB]',
}

const SIZE_CLASSES = {
  sm: 'h-8 px-2.5 text-xs gap-1.5',
  md: 'h-9 px-3.5 text-sm gap-2',
  icon: 'h-9 w-9 p-0 justify-center',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
