import { useParams, Link } from 'react-router-dom'
import { useTeacher } from '@/features/teachers'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { StatusBadge } from '@/components/ui/StatusBadge'

export default function TeacherDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: teacher, isLoading } = useTeacher(id!)

  if (isLoading || !teacher) return <LoadingSpinner message="Chargement du profil..." />

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm">
        <Link to="/teachers" className="font-medium text-primary-600 hover:underline">Enseignants</Link>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-500">{teacher.firstName} {teacher.lastName}</span>
      </div>

      <div className="flex flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-400 text-2xl font-black text-white shadow-xl shadow-emerald-200">{teacher.firstName[0]}{teacher.lastName[0]}</div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-slate-800">{teacher.firstName} {teacher.lastName}</h1>
            <StatusBadge variant={teacher.status === 'active' ? 'success' : 'neutral'}>{teacher.status === 'active' ? 'Actif' : 'Inactif'}</StatusBadge>
          </div>
          <p className="mt-1 text-sm text-slate-400">{teacher.qualification}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: 'Email', value: teacher.email },
          { label: 'Téléphone', value: teacher.phone },
          { label: 'Date d\'embauche', value: new Date(teacher.hireDate).toLocaleDateString('fr-FR') },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</p>
            <p className="mt-2 text-lg font-bold text-slate-800">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
