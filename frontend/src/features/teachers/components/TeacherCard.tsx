import { Link } from 'react-router-dom'
import type { Teacher } from '@/types/teacher'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface TeacherCardProps { teacher: Teacher }

export function TeacherCard({ teacher }: TeacherCardProps) {
  const initials = `${teacher.firstName[0]}${teacher.lastName[0]}`
  return (
    <Link to={`/teachers/${teacher.id}`} className="group flex items-center gap-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:border-primary-200 hover:shadow-lg animate-fade-in">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-400 text-sm font-black text-white shadow-md transition-transform group-hover:scale-105">{initials}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-slate-800">{teacher.firstName} {teacher.lastName}</p>
        <p className="mt-0.5 text-xs text-slate-400 truncate">{teacher.qualification}</p>
      </div>
      <StatusBadge variant={teacher.status === 'active' ? 'success' : 'neutral'}>{teacher.status === 'active' ? 'Actif' : 'Inactif'}</StatusBadge>
    </Link>
  )
}
export default TeacherCard
