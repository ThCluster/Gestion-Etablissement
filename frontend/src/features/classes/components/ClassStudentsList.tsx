import type { Student } from '@/types/student'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface ClassStudentsListProps { students: Student[]; className?: string }

export function ClassStudentsList({ students, className }: ClassStudentsListProps) {
  return (
    <div className={`rounded-2xl border border-slate-100 bg-white shadow-sm ${className ?? ''}`}>
      <div className="border-b border-slate-100 px-6 py-4">
        <h3 className="text-sm font-bold text-slate-800">Étudiants de la classe ({students.length})</h3>
      </div>
      <div className="divide-y divide-slate-50">
        {students.length === 0 ? (
          <p className="px-6 py-8 text-center text-sm text-slate-400">Aucun étudiant dans cette classe</p>
        ) : (
          students.map((s) => (
            <div key={s.id} className="flex items-center gap-4 px-6 py-3 transition-colors hover:bg-slate-50/50">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-xs font-bold text-primary-700">{s.firstName[0]}{s.lastName[0]}</div>
              <div className="flex-1"><p className="text-sm font-medium text-slate-700">{s.firstName} {s.lastName}</p></div>
              <StatusBadge variant={s.status === 'active' ? 'success' : 'neutral'}>{s.status === 'active' ? 'Actif' : 'Inactif'}</StatusBadge>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
export default ClassStudentsList
