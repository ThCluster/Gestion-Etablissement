import type { Subject, CreateSubjectDTO, UpdateSubjectDTO } from '@/types/subject'
import { getAuthHeaders, mapSubject, subjectToBackend, type BackendMatiere } from '@/api/apiHelpers'

const API_BASE = '/api'

export async function getSubjects(): Promise<Subject[]> {
  const res = await fetch(`${API_BASE}/matieres/`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Erreur lors du chargement des matières')
  const data = await res.json()
  const results: BackendMatiere[] = data.results ?? data
  return results.map(mapSubject)
}

export async function createSubject(data: CreateSubjectDTO): Promise<Subject> {
  const res = await fetch(`${API_BASE}/matieres/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(subjectToBackend(data as unknown as Record<string, unknown>)),
  })
  if (!res.ok) throw new Error('Erreur lors de la création de la matière')
  return mapSubject(await res.json())
}

export async function updateSubject(id: string, data: UpdateSubjectDTO): Promise<Subject> {
  const res = await fetch(`${API_BASE}/matieres/${id}/`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(subjectToBackend(data as unknown as Record<string, unknown>)),
  })
  if (!res.ok) throw new Error('Erreur lors de la mise à jour de la matière')
  return mapSubject(await res.json())
}

export async function deleteSubject(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/matieres/${id}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  if (!res.ok) throw new Error('Erreur lors de la suppression de la matière')
}
