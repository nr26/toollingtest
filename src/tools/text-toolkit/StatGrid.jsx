import { Card } from '../../components/ui/Card'

export function StatGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-3.5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9299A5]">
            {stat.label}
          </div>
          <div className="mt-1 text-xl font-semibold tracking-tight text-[#0F172A] tabular-nums dark:text-[#E6E8EB]">
            {stat.value}
          </div>
        </Card>
      ))}
    </div>
  )
}
