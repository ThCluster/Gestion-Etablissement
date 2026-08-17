import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface StatsCardProps {
  label: string
  value: string | number
  icon: ReactNode
  gradient: string
  to?: string
  trend?: { value: string; positive: boolean }
}

export function StatsCard({ label, value, icon, gradient, to, trend }: StatsCardProps) {
  const content = (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all hover:border-primary-200 hover:shadow-xl animate-fade-in">
      {/* Background accent */}
      <div className={`absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br ${gradient} opacity-[0.07] transition-transform group-hover:scale-125`} />

      <div className="flex items-start justify-between">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg transition-transform group-hover:-translate-y-1`}>
          {icon}
        </div>
        {trend && (
          <span className={`flex items-center gap-0.5 rounded-full px-2 py-1 text-[10px] font-bold ${
            trend.positive
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-rose-50 text-rose-600'
          }`}>
            {trend.positive ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>

      <div className="mt-5">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
        <p className="mt-1 text-3xl font-black tracking-tight text-slate-800">{value}</p>
      </div>
    </div>
  )

  if (to) {
    return <Link to={to}>{content}</Link>
  }

  return content
}

export default StatsCard
