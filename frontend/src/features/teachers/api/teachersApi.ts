import type { Teacher, CreateTeacherDTO, UpdateTeacherDTO } from '@/types/teacher'
import { getAuthHeaders, mapTeacher, type BackendUser } from '@/api/apiHelpers'

const API_BASE = '/api'

export async function getTeachers(): Promise<Teacher[]> {
  const res = await fetch(`${API_BASE}/utilisateurs/?role=enseignant`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Erreur lors du chargement des enseignants')
  const data = await res.json()
  const results: BackendUser[] = data.results ?? data
  return results.map(mapTeacher)
}

export async function getTeacherById(id: string): Promise<Teacher> {
  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Enseignant introuvable')
  return mapTeacher(await res.json())
}

export async function createTeacher(data: CreateTeacherDTO): Promise<Teacher> {
  const res = await fetch(`${API_BASE}/utilisateurs/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      username: data.email.split('@')[0],
      email: data.email,
      first_name: data.firstName,
      last_name: data.lastName,
      telephone: data.phone || '',
      role: 'enseignant',
      password: 'Temp1234!',
      password2: 'Temp1234!',
    }),
  })
  if (!res.ok) throw new Error("Erreur lors de la création de l'enseignant")
  return mapTeacher(await res.json())
}

export async function updateTeacher(id: string, data: UpdateTeacherDTO): Promise<Teacher> {
  const body: Record<string, unknown> = {}
  if (data.firstName !== undefined) body.first_name = data.firstName
  if (data.lastName !== undefined) body.last_name = data.lastName
  if (data.email !== undefined) body.email = data.email
  if (data.phone !== undefined) body.telephone = data.phone

  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error("Erreur lors de la mise à jour de l'enseignant")
  return mapTeacher(await res.json())
}

export async function deleteTeacher(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  if (!res.ok) throw new Error("Erreur lors de la suppression de l'enseignant")
}
