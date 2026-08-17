import type { Grade, CreateGradeDTO, UpdateGradeDTO } from '@/types/grade'

const MOCK_GRADES: Grade[] = [
  { id: '1', studentId: '1', subjectId: '1', value: 16, maxValue: 20, type: 'exam', semester: 1, date: '2026-10-15', comment: 'Excellent travail' },
  { id: '2', studentId: '1', subjectId: '2', value: 14, maxValue: 20, type: 'exam', semester: 1, date: '2026-10-18' },
  { id: '3', studentId: '2', subjectId: '1', value: 12, maxValue: 20, type: 'exam', semester: 1, date: '2026-10-15' },
  { id: '4', studentId: '2', subjectId: '2', value: 17, maxValue: 20, type: 'exam', semester: 1, date: '2026-10-18', comment: 'Très bon devoir' },
  { id: '5', studentId: '3', subjectId: '1', value: 15, maxValue: 20, type: 'quiz', semester: 1, date: '2026-11-05' },
  { id: '6', studentId: '1', subjectId: '3', value: 13, maxValue: 20, type: 'homework', semester: 1, date: '2026-11-10' },
  { id: '7', studentId: '4', subjectId: '1', value: 8, maxValue: 20, type: 'exam', semester: 1, date: '2026-10-15', comment: 'Peut mieux faire' },
  { id: '8', studentId: '5', subjectId: '2', value: 18, maxValue: 20, type: 'exam', semester: 1, date: '2026-10-18', comment: 'Remarquable' },
  { id: '9', studentId: '1', subjectId: '1', value: 17, maxValue: 20, type: 'exam', semester: 2, date: '2027-02-15' },
  { id: '10', studentId: '2', subjectId: '1', value: 14, maxValue: 20, type: 'exam', semester: 2, date: '2027-02-15' },
]

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  return { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
}

export async function getGrades(): Promise<Grade[]> {
  try { const r = await fetch('/api/notes/', { headers: getAuthHeaders() }); if (r.ok) { const d = await r.json(); return d.results ?? d } } catch { /* fallback */ }
  return MOCK_GRADES
}

export async function getGradesByStudent(studentId: string): Promise<Grade[]> {
  try { const r = await fetch(`/api/notes/?eleve=${studentId}`, { headers: getAuthHeaders() }); if (r.ok) { const d = await r.json(); return d.results ?? d } } catch { /* fallback */ }
  return MOCK_GRADES.filter((g) => g.studentId === studentId)
}

export async function createGrade(data: CreateGradeDTO): Promise<Grade> {
  const r = await fetch('/api/notes/', { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Erreur lors de la saisie de la note'); return r.json()
}

export async function updateGrade(id: string, data: UpdateGradeDTO): Promise<Grade> {
  const r = await fetch(`/api/notes/${id}/`, { method: 'PATCH', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Erreur lors de la mise à jour de la note'); return r.json()
}

export async function deleteGrade(id: string): Promise<void> {
  const r = await fetch(`/api/notes/${id}/`, { method: 'DELETE', headers: getAuthHeaders() })
  if (!r.ok) throw new Error('Erreur lors de la suppression de la note')
}

export interface BulletinData { studentId: string; studentName: string; className: string; semester: 1 | 2; grades: { subject: string; grade: number; coefficient: number; average: number }[]; generalAverage: number; rank: number; totalStudents: number }

export async function getBulletin(studentId: string, semester: 1 | 2 = 1): Promise<BulletinData> {
  return {
    studentId, studentName: 'Marie Dupont', className: '6ème A', semester,
    grades: [
      { subject: 'Mathématiques', grade: 16, coefficient: 5, average: 13.2 },
      { subject: 'Français', grade: 14, coefficient: 5, average: 12.8 },
      { subject: 'Physique-Chimie', grade: 13, coefficient: 4, average: 11.5 },
      { subject: 'Anglais', grade: 15, coefficient: 3, average: 13.0 },
      { subject: 'Histoire-Géo', grade: 12, coefficient: 3, average: 11.8 },
    ],
    generalAverage: 14.2, rank: 3, totalStudents: 32,
  }
}
