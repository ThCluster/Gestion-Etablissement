export function GradeChart() {
  const data = [
    { month: 'Sep', value: 12.5 },
    { month: 'Oct', value: 13.2 },
    { month: 'Nov', value: 14.0 },
    { month: 'Déc', value: 13.8 },
    { month: 'Jan', value: 14.5 },
    { month: 'Fév', value: 15.1 },
  ]

  const max = 20
  const barHeight = 160

  return (
    <div className="rounded-3xl bg-primary-950 p-8 text-white shadow-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-primary-500/10 blur-3xl" />
      <h3 className="text-lg font-black">Évolution des moyennes</h3>
      <p className="mt-1 text-sm text-primary-300 font-medium">Progression mensuelle</p>

      <div className="mt-6 flex items-end justify-between gap-4" style={{ height: barHeight }}>
        {data.map((d, i) => {
          const pct = (d.value / max) * 100
          return (
            <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-xs font-bold text-primary-200">{d.value}</span>
              <div
                className="w-full rounded-t-xl bg-primary-500/30 transition-all hover:bg-primary-400 cursor-pointer animate-slide-up"
                style={{ height: `${pct}%`, animationDelay: `${i * 0.08}s` }}
              />
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex justify-between text-[10px] font-black uppercase tracking-widest text-primary-400">
        {data.map((d) => <span key={d.month}>{d.month}</span>)}
      </div>
    </div>
  )
}
export default GradeChart
