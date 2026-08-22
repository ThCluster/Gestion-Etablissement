import type { SchoolClass, CreateClassDTO, UpdateClassDTO } from '@/types/class'
import { getAuthHeaders, mapClasse, classeToBackend, type BackendClasse } from '@/api/apiHelpers'

const API_BASE = '/api'

export async function getClasses(): Promise<SchoolClass[]> {
  const res = await fetch(`${API_BASE}/classes/`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Erreur lors du chargement des classes')
  const data = await res.json()
  const results: BackendClasse[] = data.results ?? data
  return results.map(mapClasse)
}

export async function getClassById(id: string): Promise<SchoolClass> {
  const res = await fetch(`${API_BASE}/classes/${id}/`, { headers: getAuthHeaders() })
  if (!res.ok) throw new Error('Classe introuvable')
  return mapClasse(await res.json())
}

export async function createClass(data: CreateClassDTO): Promise<SchoolClass> {
  const res = await fetch(`${API_BASE}/classes/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(classeToBackend(data as unknown as Record<string, unknown>)),
  })
  if (!res.ok) throw new Error('Erreur lors de la création de la classe')
  return mapClasse(await res.json())
}

export async function updateClass(id: string, data: UpdateClassDTO): Promise<SchoolClass> {
  const res = await fetch(`${API_BASE}/classes/${id}/`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(classeToBackend(data as unknown as Record<string, unknown>)),
  })
  if (!res.ok) throw new Error('Erreur lors de la mise à jour de la classe')
  return mapClasse(await res.json())
}

export async function deleteClass(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/classes/${id}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  if (!res.ok) throw new Error('Erreur lors de la suppression de la classe')
}

export async function assignStudents(classId: string, studentIds: string[]): Promise<void> {
  const res = await fetch(`${API_BASE}/classes/${classId}/assign/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ studentIds }),
  })
  if (!res.ok) throw new Error("Erreur lors de l'affectation des étudiants")
}
