import { useMutation } from '@tanstack/react-query'
import { login, register, logout } from '../api/authApi'
import type { User, LoginCredentials, RegisterData } from '../types'

export function useCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem('user')
    if (!raw) return null
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(credentials),
    onSuccess: (data) => {
      localStorage.setItem('access_token', data.accessToken)
      localStorage.setItem('refresh_token', data.refreshToken)
      localStorage.setItem('user', JSON.stringify(data.user))
    },
  })
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterData) => register(data),
    onSuccess: (data) => {
      localStorage.setItem('access_token', data.accessToken)
      localStorage.setItem('refresh_token', data.refreshToken)
      localStorage.setItem('user', JSON.stringify(data.user))
    },
  })
}

export function useLogout() {
  return { logout }
}
