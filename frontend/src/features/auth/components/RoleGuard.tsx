import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import type { UserRole } from '../types'

interface RoleGuardProps {
  children: ReactNode
  allowedRoles: UserRole[]
  fallback?: string
}

export function RoleGuard({ children, allowedRoles, fallback = '/' }: RoleGuardProps) {
  const token = localStorage.getItem('access_token')
  if (!token) return <Navigate to="/login" replace />

  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (!allowedRoles.includes(user.role)) {
      return <Navigate to={fallback} replace />
    }
  } catch {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

export default RoleGuard
