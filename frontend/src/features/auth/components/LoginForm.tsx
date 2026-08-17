import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../hooks/useAuth'
import { FormField } from '@/components/ui/FormField'

export function LoginForm() {
  const navigate = useNavigate()
  const loginMutation = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    loginMutation.mutate(
      { email, password },
      {
        onSuccess: () => navigate('/'),
        onError: () => {},
      }
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormField
        label="Adresse email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="admin@educonnect.fr"
      />

      <FormField
        label="Mot de passe"
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
      />

      {loginMutation.isError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {loginMutation.error?.message ?? 'Erreur de connexion'}
        </div>
      )}

      <button
        type="submit"
        disabled={loginMutation.isPending}
        className="w-full rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary-200 transition-all hover:shadow-xl hover:shadow-primary-300 disabled:opacity-60"
      >
        {loginMutation.isPending ? 'Connexion...' : 'Se connecter'}
      </button>
    </form>
  )
}

export default LoginForm
