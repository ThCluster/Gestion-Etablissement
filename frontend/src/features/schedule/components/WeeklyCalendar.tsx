import type { TimeSlot, DayOfWeek } from '@/types/schedule'

interface WeeklyCalendarProps { slots: TimeSlot[]; subjectNames?: Record<string, string> }

const DAYS: { key: DayOfWeek; label: string }[] = [
  { key: 'monday', label: 'Lundi' }, { key: 'tuesday', label: 'Mardi' }, { key: 'wednesday', label: 'Mercredi' },
  { key: 'thursday', label: 'Jeudi' }, { key: 'friday', label: 'Vendredi' }, { key: 'saturday', label: 'Samedi' },
]

const dayGradients: Record<DayOfWeek, string> = {
  monday: 'from-blue-600 to-blue-400', tuesday: 'from-emerald-600 to-emerald-400', wednesday: 'from-amber-600 to-amber-400',
  thursday: 'from-violet-600 to-violet-400', friday: 'from-rose-600 to-rose-400', saturday: 'from-slate-600 to-slate-400',
}

export function WeeklyCalendar({ slots, subjectNames = {} }: WeeklyCalendarProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {DAYS.map((day) => {
        const daySlots = slots.filter((s) => s.dayOfWeek === day.key).sort((a, b) => a.startTime.localeCompare(b.startTime))
        return (
          <div key={day.key} className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-fade-in">
            <div className={`bg-gradient-to-r ${dayGradients[day.key]} px-5 py-3`}>
              <h3 className="text-sm font-black text-white">{day.label}</h3>
            </div>
            <div className="divide-y divide-slate-50 p-2">
              {daySlots.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-400">Pas de cours</p>
              ) : (
                daySlots.map((slot) => (
                  <div key={slot.id} className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50">
                    <div className="text-center">
                      <p className="text-xs font-black text-slate-800">{slot.startTime}</p>
                      <p className="text-[10px] text-slate-400">{slot.endTime}</p>
                    </div>
                    <div className="h-8 w-px bg-slate-200" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{subjectNames[slot.subjectId] ?? slot.subjectId}</p>
                      <p className="text-xs text-slate-400">{slot.room}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
export default WeeklyCalendar
