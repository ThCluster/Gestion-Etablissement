import type { Grade } from '@/types/grade'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface GradeTableProps { grades: Grade[]; subjectNames?: Record<string, string>; studentNames?: Record<string, string> }

const typeLabels: Record<Grade['type'], string> = { exam: 'Examen', quiz: 'Interrogation', homework: 'Devoir', participation: 'Participation' }

export function GradeTable({ grades, subjectNames = {}, studentNames = {} }: GradeTableProps) {
  const getGradeColor = (value: number, max: number): 'success' | 'warning' | 'danger' | 'info' => {
    const pct = (value / max) * 100
    if (pct >= 75) return 'success'
    if (pct >= 50) return 'info'
    if (pct >= 35) return 'warning'
    return 'danger'
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/80">
            {studentNames && Object.keys(studentNames).length > 0 && <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Étudiant</th>}
            <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Matière</th>
            <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Note</th>
            <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Type</th>
            <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Semestre</th>
            <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Date</th>
            <th className="px-6 py-4 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Commentaire</th>
          </tr>
        </thead>
        <tbody>
          {grades.map((g) => (
            <tr key={g.id} className="border-b border-slate-50 transition-colors hover:bg-slate-50/50">
              {studentNames && Object.keys(studentNames).length > 0 && <td className="px-6 py-4 text-sm font-medium text-slate-700">{studentNames[g.studentId] ?? g.studentId}</td>}
              <td className="px-6 py-4 text-sm font-bold text-slate-800">{subjectNames[g.subjectId] ?? g.subjectId}</td>
              <td className="px-6 py-4"><StatusBadge variant={getGradeColor(g.value, g.maxValue)} dot={false}>{g.value}/{g.maxValue}</StatusBadge></td>
              <td className="px-6 py-4 text-sm text-slate-600">{typeLabels[g.type]}</td>
              <td className="px-6 py-4 text-sm text-slate-600">S{g.semester}</td>
              <td className="px-6 py-4 text-sm text-slate-500">{new Date(g.date).toLocaleDateString('fr-FR')}</td>
              <td className="px-6 py-4 text-sm text-slate-400 italic">{g.comment ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {grades.length === 0 && <p className="py-8 text-center text-sm text-slate-400">Aucune note disponible</p>}
    </div>
  )
}
export default GradeTable
