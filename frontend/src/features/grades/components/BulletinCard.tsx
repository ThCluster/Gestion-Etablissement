import type { BulletinData } from '../api/gradesApi'

interface BulletinCardProps { bulletin: BulletinData }

export function BulletinCard({ bulletin }: BulletinCardProps) {
  const totalCoeff = bulletin.grades.reduce((acc, g) => acc + g.coefficient, 0)

  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-950 to-primary-800 px-8 py-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black">Bulletin Scolaire</h2>
            <p className="mt-1 text-sm text-primary-200">{bulletin.studentName} — {bulletin.className}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest text-primary-300">Semestre {bulletin.semester}</p>
            <p className="mt-1 text-3xl font-black">{bulletin.generalAverage.toFixed(1)}<span className="text-lg text-primary-300">/20</span></p>
          </div>
        </div>
        <div className="mt-4 flex gap-6">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">Rang : {bulletin.rank}/{bulletin.totalStudents}</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">{bulletin.grades.length} matières</span>
        </div>
      </div>

      {/* Grades Table */}
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/80">
            <th className="px-8 py-3 text-left text-[10px] font-black uppercase tracking-widest text-slate-400">Matière</th>
            <th className="px-4 py-3 text-center text-[10px] font-black uppercase tracking-widest text-slate-400">Note</th>
            <th className="px-4 py-3 text-center text-[10px] font-black uppercase tracking-widest text-slate-400">Coeff.</th>
            <th className="px-4 py-3 text-center text-[10px] font-black uppercase tracking-widest text-slate-400">Moy. Classe</th>
          </tr>
        </thead>
        <tbody>
          {bulletin.grades.map((g) => (
            <tr key={g.subject} className="border-b border-slate-50">
              <td className="px-8 py-3 text-sm font-bold text-slate-800">{g.subject}</td>
              <td className="px-4 py-3 text-center">
                <span className={`inline-block min-w-[48px] rounded-lg px-2 py-1 text-sm font-black ${
                  g.grade >= 15 ? 'bg-emerald-50 text-emerald-700' : g.grade >= 10 ? 'bg-blue-50 text-blue-700' : g.grade >= 7 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                }`}>{g.grade}/20</span>
              </td>
              <td className="px-4 py-3 text-center text-sm font-medium text-slate-500">{g.coefficient}</td>
              <td className="px-4 py-3 text-center text-sm font-medium text-slate-500">{g.average.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-slate-200 bg-slate-50">
            <td className="px-8 py-4 text-sm font-black text-slate-800">Moyenne Générale</td>
            <td className="px-4 py-4 text-center text-lg font-black text-primary-700">{bulletin.generalAverage.toFixed(1)}</td>
            <td className="px-4 py-4 text-center text-sm font-bold text-slate-500">{totalCoeff}</td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
export default BulletinCard
