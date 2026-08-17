import type { RecentActivityItem } from '../api/dashboardApi'

const typeStyles: Record<RecentActivityItem['type'], { bg: string; text: string; icon: string }> = {
  student: { bg: 'bg-blue-50', text: 'text-blue-600', icon: '👤' },
  grade: { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: '📝' },
  class: { bg: 'bg-amber-50', text: 'text-amber-600', icon: '🏫' },
  teacher: { bg: 'bg-violet-50', text: 'text-violet-600', icon: '👨‍🏫' },
}

interface RecentActivityProps {
  items: RecentActivityItem[]
}

function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `Il y a ${mins}min`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `Il y a ${hours}h`
  return `Il y a ${Math.floor(hours / 24)}j`
}

export function RecentActivity({ items }: RecentActivityProps) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm">
      <h3 className="mb-6 text-lg font-bold text-slate-800">Activité récente</h3>
      <div className="space-y-4">
        {items.map((item) => {
          const style = typeStyles[item.type]
          return (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-2xl p-3 transition-colors hover:bg-slate-50"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.bg}`}>
                <span className="text-base">{style.icon}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-700">{item.message}</p>
                <p className={`mt-0.5 text-[10px] font-bold uppercase tracking-wider ${style.text}`}>
                  {timeAgo(item.timestamp)}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RecentActivity
