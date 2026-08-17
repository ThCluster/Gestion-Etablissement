import type { LoginCredentials, RegisterData, AuthResponse, User } from '../types'

const API_BASE = '/api'

// TODO: Replace with real API calls when backend is connected
const MOCK_USER: User = {
  id: '1',
  email: 'admin@educonnect.fr',
  firstName: 'Admin',
  lastName: 'Principal',
  role: 'admin',
}

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: credentials.email,
      password: credentials.password,
    }),
  })

  if (!res.ok) {
    throw new Error('Identifiants invalides. Veuillez réessayer.')
  }

  const data = await res.json()
  return {
    user: data.user ?? MOCK_USER,
    accessToken: data.access,
    refreshToken: data.refresh,
  }
}

export async function register(data: RegisterData): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Erreur lors de l'inscription. Veuillez réessayer.")
  }

  const result = await res.json()
  return {
    user: result.user ?? MOCK_USER,
    accessToken: result.access,
    refreshToken: result.refresh,
  }
}

export async function getCurrentUser(): Promise<User> {
  const token = localStorage.getItem('access_token')
  if (!token) throw new Error('Non authentifié')

  const res = await fetch(`${API_BASE}/utilisateurs/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!res.ok) throw new Error('Impossible de récupérer le profil utilisateur.')

  return res.json()
}

export function logout(): void {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('user')
  window.location.href = '/login'
}
