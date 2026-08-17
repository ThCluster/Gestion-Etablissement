import { useParams, Link } from 'react-router-dom'
import { useClass, ClassStudentsList } from '@/features/classes'
import { useStudents } from '@/features/students'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function ClassDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: schoolClass, isLoading } = useClass(id!)
  const { data: allStudents } = useStudents()

  if (isLoading || !schoolClass) return <LoadingSpinner message="Chargement de la classe..." />

  const classStudents = (allStudents ?? []).filter((s) => s.classId === id)
  const occupancy = Math.round((schoolClass.studentCount / schoolClass.maxCapacity) * 100)

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm">
        <Link to="/classes" className="font-medium text-primary-600 hover:underline">Classes</Link>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-500">{schoolClass.name}</span>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-sky-400 text-xl font-black text-white shadow-lg">{schoolClass.section}</div>
          <div>
            <h1 className="text-2xl font-black text-slate-800">{schoolClass.name}</h1>
            <p className="text-sm text-slate-400">{schoolClass.level} · {schoolClass.academicYear}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Effectif</p>
          <p className="mt-2 text-2xl font-black text-slate-800">{schoolClass.studentCount}<span className="text-lg text-slate-400">/{schoolClass.maxCapacity}</span></p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Occupation</p>
          <p className="mt-2 text-2xl font-black text-slate-800">{occupancy}%</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Niveau</p>
          <p className="mt-2 text-2xl font-black text-slate-800">{schoolClass.level}</p>
        </div>
      </div>

      <ClassStudentsList students={classStudents} />
    </div>
  )
}
