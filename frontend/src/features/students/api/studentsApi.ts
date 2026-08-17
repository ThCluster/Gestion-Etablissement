import type { Student, CreateStudentDTO, UpdateStudentDTO } from '@/types/student'

const API_BASE = '/api'

// Mock data for development
const MOCK_STUDENTS: Student[] = [
  { id: '1', firstName: 'Marie', lastName: 'Dupont', email: 'marie.dupont@edu.fr', dateOfBirth: '2010-03-15', gender: 'F', classId: '1', enrollmentDate: '2024-09-01', status: 'active', parentPhone: '0612345678', address: '12 rue de la Paix, Paris' },
  { id: '2', firstName: 'Paul', lastName: 'Martin', email: 'paul.martin@edu.fr', dateOfBirth: '2009-07-22', gender: 'M', classId: '1', enrollmentDate: '2024-09-01', status: 'active', parentPhone: '0623456789', address: '5 avenue Victor Hugo, Lyon' },
  { id: '3', firstName: 'Sophie', lastName: 'Leblanc', email: 'sophie.leblanc@edu.fr', dateOfBirth: '2010-11-08', gender: 'F', classId: '2', enrollmentDate: '2024-09-01', status: 'active', parentPhone: '0634567890', address: '28 boulevard Pasteur, Marseille' },
  { id: '4', firstName: 'Lucas', lastName: 'Bernard', email: 'lucas.bernard@edu.fr', dateOfBirth: '2009-01-30', gender: 'M', classId: '2', enrollmentDate: '2023-09-01', status: 'active', parentPhone: '0645678901', address: '17 rue Molière, Toulouse' },
  { id: '5', firstName: 'Emma', lastName: 'Petit', email: 'emma.petit@edu.fr', dateOfBirth: '2010-06-14', gender: 'F', classId: '3', enrollmentDate: '2024-09-01', status: 'inactive', parentPhone: '0656789012', address: '3 place de la République, Nice' },
  { id: '6', firstName: 'Hugo', lastName: 'Moreau', email: 'hugo.moreau@edu.fr', dateOfBirth: '2008-09-25', gender: 'M', classId: '3', enrollmentDate: '2022-09-01', status: 'graduated', parentPhone: '0667890123', address: '41 rue Gambetta, Bordeaux' },
  { id: '7', firstName: 'Léa', lastName: 'Roux', email: 'lea.roux@edu.fr', dateOfBirth: '2010-12-01', gender: 'F', classId: '1', enrollmentDate: '2024-09-01', status: 'active', parentPhone: '0678901234', address: '8 rue du Commerce, Nantes' },
  { id: '8', firstName: 'Thomas', lastName: 'Fournier', email: 'thomas.fournier@edu.fr', dateOfBirth: '2009-04-18', gender: 'M', classId: '4', enrollmentDate: '2023-09-01', status: 'active', parentPhone: '0689012345', address: '22 avenue Jean Jaurès, Strasbourg' },
]

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

export async function getStudents(): Promise<Student[]> {
  try {
    const res = await fetch(`${API_BASE}/utilisateurs/?role=eleve`, { headers: getAuthHeaders() })
    if (res.ok) {
      const data = await res.json()
      return data.results ?? data
    }
  } catch { /* fallback to mock */ }
  return MOCK_STUDENTS
}

export async function getStudentById(id: string): Promise<Student> {
  try {
    const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, { headers: getAuthHeaders() })
    if (res.ok) return res.json()
  } catch { /* fallback to mock */ }
  const student = MOCK_STUDENTS.find((s) => s.id === id)
  if (!student) throw new Error('Étudiant introuvable')
  return student
}

export async function createStudent(data: CreateStudentDTO): Promise<Student> {
  const res = await fetch(`${API_BASE}/utilisateurs/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ ...data, role: 'eleve' }),
  })
  if (!res.ok) throw new Error("Erreur lors de la création de l'étudiant")
  return res.json()
}

export async function updateStudent(id: string, data: UpdateStudentDTO): Promise<Student> {
  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Erreur lors de la mise à jour de l'étudiant")
  return res.json()
}

export async function deleteStudent(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/utilisateurs/${id}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  })
  if (!res.ok) throw new Error("Erreur lors de la suppression de l'étudiant")
}
