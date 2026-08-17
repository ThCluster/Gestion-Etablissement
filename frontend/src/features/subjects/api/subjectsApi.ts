import type { Subject, CreateSubjectDTO, UpdateSubjectDTO } from '@/types/subject'

const MOCK_SUBJECTS: Subject[] = [
  { id: '1', name: 'Mathématiques', code: 'MATH', coefficient: 5, teacherId: '1', classIds: ['1', '2', '3'] },
  { id: '2', name: 'Français', code: 'FR', coefficient: 5, teacherId: '2', classIds: ['1', '2', '3'] },
  { id: '3', name: 'Physique-Chimie', code: 'PC', coefficient: 4, teacherId: '3', classIds: ['3', '4', '5'] },
  { id: '4', name: 'Anglais', code: 'ANG', coefficient: 3, teacherId: '4', classIds: ['1', '2', '3', '4', '5'] },
  { id: '5', name: 'Histoire-Géographie', code: 'HG', coefficient: 3, teacherId: '5', classIds: ['1', '2', '3', '4'] },
  { id: '6', name: 'SVT', code: 'SVT', coefficient: 3, teacherId: '3', classIds: ['3', '4', '5'] },
  { id: '7', name: 'EPS', code: 'EPS', coefficient: 2, teacherId: '1', classIds: ['1', '2', '3', '4', '5', '6'] },
  { id: '8', name: 'Philosophie', code: 'PHILO', coefficient: 4, teacherId: '2', classIds: ['6'] },
]

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  return { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
}

export async function getSubjects(): Promise<Subject[]> {
  try { const r = await fetch('/api/matieres/', { headers: getAuthHeaders() }); if (r.ok) { const d = await r.json(); return d.results ?? d } } catch { /* fallback */ }
  return MOCK_SUBJECTS
}

export async function getSubjectById(id: string): Promise<Subject> {
  const s = MOCK_SUBJECTS.find((s) => s.id === id); if (!s) throw new Error('Matière introuvable'); return s
}

export async function createSubject(data: CreateSubjectDTO): Promise<Subject> {
  const r = await fetch('/api/matieres/', { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Erreur lors de la création de la matière'); return r.json()
}

export async function updateSubject(id: string, data: UpdateSubjectDTO): Promise<Subject> {
  const r = await fetch(`/api/matieres/${id}/`, { method: 'PATCH', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Erreur lors de la mise à jour de la matière'); return r.json()
}

export async function deleteSubject(id: string): Promise<void> {
  const r = await fetch(`/api/matieres/${id}/`, { method: 'DELETE', headers: getAuthHeaders() })
  if (!r.ok) throw new Error('Erreur lors de la suppression de la matière')
}
