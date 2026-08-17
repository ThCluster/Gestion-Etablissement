import type { SchoolClass, CreateClassDTO, UpdateClassDTO } from '@/types/class'

const MOCK_CLASSES: SchoolClass[] = [
  { id: '1', name: '6ème A', level: '6ème', section: 'A', academicYear: '2026-2027', headTeacherId: '1', studentCount: 32, maxCapacity: 35 },
  { id: '2', name: '6ème B', level: '6ème', section: 'B', academicYear: '2026-2027', headTeacherId: '2', studentCount: 30, maxCapacity: 35 },
  { id: '3', name: '5ème A', level: '5ème', section: 'A', academicYear: '2026-2027', headTeacherId: '3', studentCount: 28, maxCapacity: 35 },
  { id: '4', name: '4ème A', level: '4ème', section: 'A', academicYear: '2026-2027', headTeacherId: '4', studentCount: 34, maxCapacity: 35 },
  { id: '5', name: '3ème A', level: '3ème', section: 'A', academicYear: '2026-2027', headTeacherId: '5', studentCount: 25, maxCapacity: 35 },
  { id: '6', name: 'Terminale S1', level: 'Terminale', section: 'S1', academicYear: '2026-2027', headTeacherId: '1', studentCount: 22, maxCapacity: 30 },
]

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  return { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
}

export async function getClasses(): Promise<SchoolClass[]> {
  try { const r = await fetch('/api/classes/', { headers: getAuthHeaders() }); if (r.ok) { const d = await r.json(); return d.results ?? d } } catch { /* fallback */ }
  return MOCK_CLASSES
}

export async function getClassById(id: string): Promise<SchoolClass> {
  try { const r = await fetch(`/api/classes/${id}/`, { headers: getAuthHeaders() }); if (r.ok) return r.json() } catch { /* fallback */ }
  const c = MOCK_CLASSES.find((c) => c.id === id); if (!c) throw new Error('Classe introuvable'); return c
}

export async function createClass(data: CreateClassDTO): Promise<SchoolClass> {
  const r = await fetch('/api/classes/', { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Erreur lors de la création de la classe'); return r.json()
}

export async function updateClass(id: string, data: UpdateClassDTO): Promise<SchoolClass> {
  const r = await fetch(`/api/classes/${id}/`, { method: 'PATCH', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Erreur lors de la mise à jour de la classe'); return r.json()
}

export async function deleteClass(id: string): Promise<void> {
  const r = await fetch(`/api/classes/${id}/`, { method: 'DELETE', headers: getAuthHeaders() })
  if (!r.ok) throw new Error('Erreur lors de la suppression de la classe')
}

export async function assignStudents(classId: string, studentIds: string[]): Promise<void> {
  const r = await fetch(`/api/classes/${classId}/assign/`, { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify({ studentIds }) })
  if (!r.ok) throw new Error("Erreur lors de l'affectation des étudiants")
}
