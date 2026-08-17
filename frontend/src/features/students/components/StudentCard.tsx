import { Link } from 'react-router-dom'
import type { Student } from '@/types/student'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface StudentCardProps {
  student: Student
}

const statusConfig = {
  active: { variant: 'success' as const, label: 'Actif' },
  inactive: { variant: 'neutral' as const, label: 'Inactif' },
  graduated: { variant: 'info' as const, label: 'Diplômé' },
  expelled: { variant: 'danger' as const, label: 'Exclu' },
}

export function StudentCard({ student }: StudentCardProps) {
  const status = statusConfig[student.status]
  const initials = `${student.firstName[0]}${student.lastName[0]}`

  return (
    <Link
      to={`/students/${student.id}`}
      className="group flex items-center gap-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:border-primary-200 hover:shadow-lg animate-fade-in"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-400 text-sm font-black text-white shadow-md shadow-primary-100 transition-transform group-hover:scale-105">
        {initials}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-slate-800 group-hover:text-primary-700 transition-colors">
          {student.firstName} {student.lastName}
        </p>
        <p className="mt-0.5 text-xs text-slate-400 truncate">{student.email}</p>
      </div>

      <StatusBadge variant={status.variant}>{status.label}</StatusBadge>
    </Link>
  )
}

export default StudentCard
