import type { Student, CreateStudentDTO, UpdateStudentDTO } from '@/types/student'
import { getAuthHeaders, mapStudent, type BackendUser } from '@/api/apiHelpers'

const API_BASE = '/api'

export async function getStudents(): Promise<Student[]> {
  const res = await fetch(`${API_BASE}/utilisateurs/?role=eleve`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Erreur lors du chargement des étudiants')
  const data = await res.json()
  const results: BackendUser[] = data.results ?? data
  return results.map(mapStudent)
}

export async function getStudentById(id: string): Promise<Student> {
  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Étudiant introuvable')
  const data: BackendUser = await res.json()
  return mapStudent(data)
}

export async function createStudent(data: CreateStudentDTO): Promise<Student> {
  const res = await fetch(`${API_BASE}/utilisateurs/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      username: data.email.split('@')[0],
      email: data.email,
      first_name: data.firstName,
      last_name: data.lastName,
      telephone: data.parentPhone || '',
      role: 'eleve',
      password: 'Temp1234!', // Mot de passe temporaire
      password2: 'Temp1234!',
    }),
  })
  if (!res.ok) throw new Error("Erreur lors de la création de l'étudiant")
  return mapStudent(await res.json())
}

export async function updateStudent(id: string, data: UpdateStudentDTO): Promise<Student> {
  const body: Record<string, unknown> = {}
  if (data.firstName !== undefined) body.first_name = data.firstName
  if (data.lastName !== undefined) body.last_name = data.lastName
  if (data.email !== undefined) body.email = data.email
  if (data.parentPhone !== undefined) body.telephone = data.parentPhone

  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error("Erreur lors de la mise à jour de l'étudiant")
  return mapStudent(await res.json())
}

export async function deleteStudent(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  if (!res.ok) throw new Error("Erreur lors de la suppression de l'étudiant")
}
