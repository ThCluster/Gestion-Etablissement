import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post('login/', { username, password })
      localStorage.setItem('access_token', res.data.access)
      localStorage.setItem('refresh_token', res.data.refresh)
      localStorage.setItem('user', JSON.stringify(res.data.user))

      const role = res.data.user.role
      if (role === 'admin') {
        navigate('/dashboard')
      } else if (role === 'enseignant') {
        navigate('/enseignant')
      } else if (role === 'parent') {
        navigate('/parent')
      } else {
        navigate('/mon-espace')
      }
    } catch (err) {
      setError('Identifiants incorrects')
    }
  }

  return (
    <div className="min-h-screen bg-[#0e1179] flex items-center justify-center">
      <div className="bg-[#0e1179] border-2 border-white rounded-2xl shadow-xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-white text-center mb-2">Système Scolaire</h1>
        <p className="text-center text-gray-200 mb-8">Connexion</p>
        {error && <div className="bg-red-500/20 text-red-200 p-3 rounded-lg mb-4 text-center border border-red-500/50">{error}</div>}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-white mb-1">Nom d'utilisateur</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-white/30 bg-white/10 text-white rounded-lg px-4 py-3 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white focus:bg-white/20 transition"
              placeholder="username" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1">Mot de passe</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-white/30 bg-white/10 text-white rounded-lg px-4 py-3 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white focus:bg-white/20 transition"
              placeholder="••••••••" required />
          </div>
          <button type="submit" className="w-full bg-white text-[#0e1179] py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Se connecter
          </button>
        </form>
      </div>
    </div>
  )
}