import type { Subject } from '@/types/subject'

interface SubjectCardProps { subject: Subject }

const colors = ['from-indigo-600 to-indigo-400', 'from-rose-600 to-rose-400', 'from-amber-600 to-amber-400', 'from-emerald-600 to-emerald-400', 'from-sky-600 to-sky-400', 'from-violet-600 to-violet-400', 'from-teal-600 to-teal-400', 'from-pink-600 to-pink-400']

export function SubjectCard({ subject }: SubjectCardProps) {
  const colorIdx = parseInt(subject.id) % colors.length
  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:border-primary-200 hover:shadow-lg animate-fade-in">
      <div className="flex items-center justify-between">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${colors[colorIdx]} text-xs font-black text-white shadow-md transition-transform group-hover:scale-105`}>{subject.code}</div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-500">Coeff. {subject.coefficient}</span>
      </div>
      <h3 className="mt-4 text-base font-bold text-slate-800">{subject.name}</h3>
      <p className="mt-1 text-xs text-slate-400">{subject.classIds.length} classe{subject.classIds.length > 1 ? 's' : ''} assignée{subject.classIds.length > 1 ? 's' : ''}</p>
    </div>
  )
}
export default SubjectCard
