import type { Teacher, CreateTeacherDTO, UpdateTeacherDTO } from '@/types/teacher'

const MOCK_TEACHERS: Teacher[] = [
  { id: '1', firstName: 'Jean', lastName: 'Durand', email: 'j.durand@edu.fr', phone: '0612345678', subjectIds: ['1'], hireDate: '2020-09-01', status: 'active', qualification: 'Agrégé de Mathématiques' },
  { id: '2', firstName: 'Claire', lastName: 'Morel', email: 'c.morel@edu.fr', phone: '0623456789', subjectIds: ['2'], hireDate: '2018-09-01', status: 'active', qualification: 'Certifiée de Français' },
  { id: '3', firstName: 'Antoine', lastName: 'Garcia', email: 'a.garcia@edu.fr', phone: '0634567890', subjectIds: ['3'], hireDate: '2019-09-01', status: 'active', qualification: 'Agrégé de Physique-Chimie' },
  { id: '4', firstName: 'Isabelle', lastName: 'Thomas', email: 'i.thomas@edu.fr', phone: '0645678901', subjectIds: ['4'], hireDate: '2021-09-01', status: 'active', qualification: "Certifiée d'Anglais" },
  { id: '5', firstName: 'Philippe', lastName: 'Robert', email: 'p.robert@edu.fr', phone: '0656789012', subjectIds: ['5'], hireDate: '2017-09-01', status: 'inactive', qualification: "Agrégé d'Histoire-Géo" },
]

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  return { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
}

export async function getTeachers(): Promise<Teacher[]> {
  try {
    const res = await fetch('/api/utilisateurs/?role=enseignant', { headers: getAuthHeaders() })
    if (res.ok) { const d = await res.json(); return d.results ?? d }
  } catch { /* fallback */ }
  return MOCK_TEACHERS
}

export async function getTeacherById(id: string): Promise<Teacher> {
  try {
    const res = await fetch(`/api/utilisateurs/${id}/`, { headers: getAuthHeaders() })
    if (res.ok) return res.json()
  } catch { /* fallback */ }
  const t = MOCK_TEACHERS.find((t) => t.id === id)
  if (!t) throw new Error('Enseignant introuvable')
  return t
}

export async function createTeacher(data: CreateTeacherDTO): Promise<Teacher> {
  const res = await fetch('/api/utilisateurs/', { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify({ ...data, role: 'enseignant' }) })
  if (!res.ok) throw new Error("Erreur lors de la création de l'enseignant")
  return res.json()
}

export async function updateTeacher(id: string, data: UpdateTeacherDTO): Promise<Teacher> {
  const res = await fetch(`/api/utilisateurs/${id}/`, { method: 'PATCH', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!res.ok) throw new Error("Erreur lors de la mise à jour de l'enseignant")
  return res.json()
}

export async function deleteTeacher(id: string): Promise<void> {
  const res = await fetch(`/api/utilisateurs/${id}/`, { method: 'DELETE', headers: getAuthHeaders() })
  if (!res.ok) throw new Error("Erreur lors de la suppression de l'enseignant")
}
