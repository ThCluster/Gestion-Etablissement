import { useParams, Link } from 'react-router-dom'
import { useStudent } from '@/features/students'
import { useStudentGrades, GradeTable } from '@/features/grades'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { StatusBadge } from '@/components/ui/StatusBadge'

const statusConfig = { active: { variant: 'success' as const, label: 'Actif' }, inactive: { variant: 'neutral' as const, label: 'Inactif' }, graduated: { variant: 'info' as const, label: 'Diplômé' }, expelled: { variant: 'danger' as const, label: 'Exclu' } }

export default function StudentDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: student, isLoading } = useStudent(id!)
  const { data: grades } = useStudentGrades(id!)

  if (isLoading || !student) return <LoadingSpinner message="Chargement du profil..." />

  const status = statusConfig[student.status]
  const initials = `${student.firstName[0]}${student.lastName[0]}`

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Link to="/students" className="font-medium text-primary-600 hover:underline">Étudiants</Link>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-500">{student.firstName} {student.lastName}</span>
      </div>

      {/* Profile Header */}
      <div className="flex flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-primary-600 to-primary-400 text-2xl font-black text-white shadow-xl shadow-primary-200">{initials}</div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-slate-800">{student.firstName} {student.lastName}</h1>
            <StatusBadge variant={status.variant}>{status.label}</StatusBadge>
          </div>
          <p className="mt-1 text-sm text-slate-400">{student.email}</p>
        </div>
        <Link to={`/grades/bulletin/${student.id}`} className="rounded-xl bg-primary-50 px-5 py-2.5 text-sm font-bold text-primary-700 transition-all hover:bg-primary-100">📄 Voir le bulletin</Link>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Date de naissance', value: new Date(student.dateOfBirth).toLocaleDateString('fr-FR') },
          { label: 'Genre', value: student.gender === 'M' ? 'Masculin' : 'Féminin' },
          { label: 'Tél. parent', value: student.parentPhone },
          { label: 'Inscrit le', value: new Date(student.enrollmentDate).toLocaleDateString('fr-FR') },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</p>
            <p className="mt-2 text-lg font-bold text-slate-800">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Address */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Adresse</p>
        <p className="mt-2 text-sm font-medium text-slate-700">{student.address}</p>
      </div>

      {/* Grades */}
      {grades && grades.length > 0 && (
        <div>
          <h2 className="mb-4 text-lg font-bold text-slate-800">Notes récentes</h2>
          <GradeTable grades={grades} />
        </div>
      )}
    </div>
  )
}
