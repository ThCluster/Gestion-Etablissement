import { Link } from 'react-router-dom'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-8">
      <div className="w-full max-w-md animate-fade-in">
        <h1 className="text-2xl font-black text-slate-800">Créer un compte</h1>
        <p className="mt-2 text-sm text-slate-400">Fonctionnalité disponible prochainement.</p>
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
          <p className="text-center text-sm text-slate-500">L'inscription est gérée par l'administrateur de l'établissement.</p>
        </div>
        <p className="mt-6 text-center text-sm text-slate-400">
          Déjà un compte ?{' '}
          <Link to="/login" className="font-bold text-primary-600 hover:underline">Se connecter</Link>
        </p>
      </div>
    </div>
  )
}
