export function Input({
  icon: Icon,
  className = '',
  containerClassName = '',
  ...props
}) {
  return (
    <div
      className={`flex h-9 items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-3 transition-colors focus-within:border-[#2563EB] focus-within:ring-1 focus-within:ring-[#2563EB] dark:border-[#30343B] dark:bg-[#1C1F24] dark:focus-within:border-[#7897D4] dark:focus-within:ring-[#7897D4] ${containerClassName}`}
    >
      {Icon && (
        <Icon
          className="h-4 w-4 shrink-0 text-slate-400 dark:text-[#707783]"
          aria-hidden="true"
        />
      )}
      <input
        className={`w-full bg-transparent text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none dark:text-[#E6E8EB] dark:placeholder:text-[#707783] ${className}`}
        {...props}
      />
    </div>
  )
}
