import { WeeklyCalendar, useSchedule } from '@/features/schedule'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function SchedulePage() {
  const { data: slots, isLoading } = useSchedule()

  if (isLoading) return <LoadingSpinner message="Chargement de l'emploi du temps..." />

  const subjectNames: Record<string, string> = { '1': 'Mathématiques', '2': 'Français', '3': 'Physique-Chimie', '4': 'Anglais', '5': 'Histoire-Géo', '6': 'SVT', '7': 'EPS' }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800">Emploi du temps</h1>
        <p className="mt-1 text-sm text-slate-400">Vue hebdomadaire — 6ème A</p>
      </div>
      <WeeklyCalendar slots={slots ?? []} subjectNames={subjectNames} />
    </div>
  )
}
