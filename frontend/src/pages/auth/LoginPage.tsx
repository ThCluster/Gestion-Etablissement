import { LoginForm } from '@/features/auth'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left Panel — Branding */}
      <div className="hidden w-1/2 items-center justify-center bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 p-12 lg:flex">
        <div className="max-w-md text-white animate-slide-in-left">
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <h1 className="text-4xl font-black tracking-tight">EduConnect</h1>
          <p className="mt-3 text-lg font-medium text-primary-200">Système de gestion scolaire moderne et intuitif.</p>
          <div className="mt-8 space-y-4">
            {['Gestion des étudiants et enseignants', 'Suivi des notes et bulletins', 'Emplois du temps dynamiques'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs">✓</span>
                <span className="text-sm font-medium text-primary-100">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-md animate-fade-in">
          <div className="mb-8 lg:hidden">
            <h1 className="text-2xl font-black text-primary-900">EduConnect</h1>
          </div>
          <h2 className="text-2xl font-black text-slate-800">Connexion</h2>
          <p className="mt-2 text-sm text-slate-400">Entrez vos identifiants pour accéder à votre espace.</p>
          <div className="mt-8">
            <LoginForm />
          </div>
          <p className="mt-6 text-center text-sm text-slate-400">
            Pas de compte ?{' '}
            <Link to="/register" className="font-bold text-primary-600 hover:underline">S'inscrire</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
