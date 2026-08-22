import type { Grade, CreateGradeDTO, UpdateGradeDTO } from '@/types/grade'
import { getAuthHeaders, mapGrade, gradeToBackend, type BackendNote } from '@/api/apiHelpers'

const API_BASE = '/api'

// ═══ Bulletin Types ═══
export interface BulletinGrade {
  subject: string
  grade: number
  coefficient: number
  average: number
}

export interface BulletinData {
  studentName: string
  className: string
  semester: 1 | 2
  generalAverage: number
  rank: number
  totalStudents: number
  grades: BulletinGrade[]
}

// ═══ Bulletin API ═══
export async function getBulletin(studentId: string, semester: 1 | 2): Promise<BulletinData> {
  const res = await fetch(`${API_BASE}/notes/bulletin/?eleve=${studentId}&semestre=${semester}`, {
    headers: getAuthHeaders(),
  })
  if (!res.ok) throw new Error('Erreur lors du chargement du bulletin')
  return res.json()
}

export async function getGrades(): Promise<Grade[]> {
  const res = await fetch(`${API_BASE}/notes/`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Erreur lors du chargement des notes')
  const data = await res.json()
  const results: BackendNote[] = data.results ?? data
  return results.map(mapGrade)
}

export async function getGradesByStudent(studentId: string): Promise<Grade[]> {
  const res = await fetch(`${API_BASE}/notes/?eleve=${studentId}`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Erreur lors du chargement des notes')
  const data = await res.json()
  const results: BackendNote[] = data.results ?? data
  return results.map(mapGrade)
}

export async function createGrade(data: CreateGradeDTO): Promise<Grade> {
  const res = await fetch(`${API_BASE}/notes/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(gradeToBackend(data as unknown as Record<string, unknown>)),
  })
  if (!res.ok) throw new Error('Erreur lors de la création de la note')
  return mapGrade(await res.json())
}

export async function updateGrade(id: string, data: UpdateGradeDTO): Promise<Grade> {
  const res = await fetch(`${API_BASE}/notes/${id}/`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(gradeToBackend(data as unknown as Record<string, unknown>)),
  })
  if (!res.ok) throw new Error('Erreur lors de la mise à jour de la note')
  return mapGrade(await res.json())
}

export async function deleteGrade(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/notes/${id}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  if (!res.ok) throw new Error('Erreur lors de la suppression de la note')
}
