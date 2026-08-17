export function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-100 bg-white/80 px-8 backdrop-blur-xl">
      {/* Search */}
      <div className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2 transition-all focus-within:border-primary-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-50">
        <svg className="h-4 w-4 text-slate-400 transition-colors group-focus-within:text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Recherche globale..."
          className="w-64 border-none bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-xl bg-slate-50 p-2.5 text-slate-500 transition-all hover:bg-primary-50 hover:text-primary-600">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
        </button>

        <div className="h-8 w-px bg-slate-100" />

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-xs font-bold text-slate-800">Administrateur</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">En ligne</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary-600 to-primary-400 text-sm font-black text-white shadow-lg shadow-primary-200 transition-transform hover:scale-105">
            AD
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
