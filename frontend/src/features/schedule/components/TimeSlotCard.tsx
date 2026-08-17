import type { TimeSlot, DayOfWeek } from '@/types/schedule'

interface TimeSlotCardProps { slot: TimeSlot; subjectName?: string; teacherName?: string }

const dayColors: Record<DayOfWeek, string> = {
  monday: 'from-blue-500 to-blue-400', tuesday: 'from-emerald-500 to-emerald-400', wednesday: 'from-amber-500 to-amber-400',
  thursday: 'from-violet-500 to-violet-400', friday: 'from-rose-500 to-rose-400', saturday: 'from-slate-500 to-slate-400',
}

export function TimeSlotCard({ slot, subjectName, teacherName }: TimeSlotCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${dayColors[slot.dayOfWeek]} text-xs font-black text-white shadow-sm`}>
          {slot.startTime.split(':')[0]}h
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-800">{subjectName ?? slot.subjectId}</p>
          <p className="text-xs text-slate-400">{slot.startTime} — {slot.endTime} · {slot.room}</p>
        </div>
      </div>
      {teacherName && <p className="mt-2 text-xs font-medium text-slate-500 pl-13">👨‍🏫 {teacherName}</p>}
    </div>
  )
}
export default TimeSlotCard
