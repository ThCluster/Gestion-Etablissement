export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-100 bg-white px-8 py-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-400">
          © {year} <span className="font-bold text-primary-600">EduConnect</span> — Gestion Scolaire
        </p>
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">
          v1.0.0
        </p>
      </div>
    </footer>
  )
}

export default Footer
