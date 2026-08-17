import { Link } from 'react-router-dom'

const actions = [
  { label: 'Ajouter un étudiant', to: '/students', icon: '➕', color: 'from-blue-500 to-blue-400' },
  { label: 'Saisir des notes', to: '/grades', icon: '📝', color: 'from-emerald-500 to-emerald-400' },
  { label: 'Gérer les classes', to: '/classes', icon: '🏫', color: 'from-amber-500 to-amber-400' },
  { label: 'Voir l\'emploi du temps', to: '/schedule', icon: '📅', color: 'from-violet-500 to-violet-400' },
]

export function QuickActions() {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm">
      <h3 className="mb-6 text-lg font-bold text-slate-800">Actions rapides</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className="group flex items-center gap-3 rounded-2xl border border-slate-100 p-4 transition-all hover:border-primary-200 hover:shadow-md"
          >
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${action.color} text-white shadow-sm transition-transform group-hover:-translate-y-0.5`}>
              <span className="text-base">{action.icon}</span>
            </div>
            <span className="text-xs font-bold text-slate-600 group-hover:text-slate-800">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default QuickActions
