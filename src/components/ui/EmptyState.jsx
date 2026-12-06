import { Card } from './Card'

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card className="flex flex-col items-center justify-center border-dashed px-6 py-10 text-center">
      {Icon && (
        <div className="mb-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-slate-500 dark:border-[#30343B] dark:bg-[#252930] dark:text-[#9299A5]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#E6E8EB]">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-[#9299A5]">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </Card>
  )
}
