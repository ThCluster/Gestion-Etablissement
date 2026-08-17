import { Link } from 'react-router-dom'
import type { SchoolClass } from '@/types/class'

interface ClassCardProps { schoolClass: SchoolClass }

export function ClassCard({ schoolClass }: ClassCardProps) {
  const occupancy = Math.round((schoolClass.studentCount / schoolClass.maxCapacity) * 100)
  const occupancyColor = occupancy > 90 ? 'bg-rose-500' : occupancy > 70 ? 'bg-amber-500' : 'bg-emerald-500'

  return (
    <Link to={`/classes/${schoolClass.id}`} className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:border-primary-200 hover:shadow-lg animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-sky-400 text-sm font-black text-white shadow-md transition-transform group-hover:scale-105">
          {schoolClass.section}
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-primary-500 transition-colors">Voir</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-800">{schoolClass.name}</h3>
      <p className="text-xs text-slate-400">{schoolClass.level} · {schoolClass.academicYear}</p>
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-500">{schoolClass.studentCount}/{schoolClass.maxCapacity} élèves</span>
          <span className="font-bold text-slate-600">{occupancy}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full rounded-full ${occupancyColor} transition-all`} style={{ width: `${occupancy}%` }} />
        </div>
      </div>
    </Link>
  )
}
export default ClassCard
