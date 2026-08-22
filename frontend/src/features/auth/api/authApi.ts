import type { LoginCredentials, RegisterData, AuthResponse, User } from '../types'
import { mapUser, type BackendUser } from '@/api/apiHelpers'

const API_BASE = '/api'

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: credentials.email,
      password: credentials.password,
    }),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error ?? 'Identifiants invalides. Veuillez réessayer.')
  }

  const data = await res.json()
  return {
    user: mapUser(data.user) as User,
    accessToken: data.access,
    refreshToken: data.refresh,
  }
}

export async function register(data: RegisterData): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/inscriptions/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: data.email.split('@')[0],
      email: data.email,
      first_name: data.firstName,
      last_name: data.lastName,
      role: data.role,
      password: data.password,
      password2: data.password,
    }),
  })

  if (!res.ok) {
    throw new Error("Erreur lors de l'inscription. Veuillez réessayer.")
  }

  await res.json()

  // Le backend inscription ne retourne pas de tokens,
  // on se connecte automatiquement après inscription
  return login({ email: data.email, password: data.password })
}

export async function getCurrentUser(): Promise<User> {
  const token = localStorage.getItem('access_token')
  if (!token) throw new Error('Non authentifié')

  const res = await fetch(`${API_BASE}/utilisateurs/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!res.ok) throw new Error('Impossible de récupérer le profil utilisateur.')

  const data: BackendUser = await res.json()
  return mapUser(data) as User
}

export function logout(): void {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('user')
  window.location.href = '/login'
}
