export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`rounded-lg border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#30343B] dark:bg-[#202329] dark:shadow-none ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
