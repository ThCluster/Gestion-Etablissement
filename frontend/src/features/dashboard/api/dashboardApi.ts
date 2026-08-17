const API_BASE = '/api'

export interface DashboardStats {
  totalStudents: number
  totalTeachers: number
  totalClasses: number
  totalSubjects: number
  averageGrade: number
  activeStudents: number
}

export interface RecentActivityItem {
  id: string
  type: 'student' | 'grade' | 'class' | 'teacher'
  message: string
  timestamp: string
}

// TODO: Replace with real API calls
export async function getStats(): Promise<DashboardStats> {
  const token = localStorage.getItem('access_token')

  try {
    const [students, teachers, classes] = await Promise.all([
      fetch(`${API_BASE}/utilisateurs/?role=eleve`, { headers: { Authorization: `Bearer ${token}` } }),
      fetch(`${API_BASE}/utilisateurs/?role=enseignant`, { headers: { Authorization: `Bearer ${token}` } }),
      fetch(`${API_BASE}/classes/`, { headers: { Authorization: `Bearer ${token}` } }),
    ])

    if (students.ok && teachers.ok && classes.ok) {
      const [sData, tData, cData] = await Promise.all([students.json(), teachers.json(), classes.json()])
      return {
        totalStudents: sData.count ?? 0,
        totalTeachers: tData.count ?? 0,
        totalClasses: cData.count ?? 0,
        totalSubjects: 12,
        averageGrade: 13.5,
        activeStudents: sData.count ?? 0,
      }
    }
  } catch {
    // Fallback to mock data
  }

  return {
    totalStudents: 324,
    totalTeachers: 28,
    totalClasses: 16,
    totalSubjects: 12,
    averageGrade: 13.5,
    activeStudents: 310,
  }
}

export async function getRecentActivity(): Promise<RecentActivityItem[]> {
  // TODO: Replace with real API call
  return [
    { id: '1', type: 'student', message: 'Nouvel étudiant inscrit : Marie Dupont', timestamp: '2026-08-17T14:30:00' },
    { id: '2', type: 'grade', message: 'Notes de Mathématiques saisies pour 6ème A', timestamp: '2026-08-17T13:15:00' },
    { id: '3', type: 'class', message: 'Classe Terminale S2 créée', timestamp: '2026-08-17T11:00:00' },
    { id: '4', type: 'teacher', message: 'M. Martin affecté à la Physique', timestamp: '2026-08-17T09:45:00' },
    { id: '5', type: 'student', message: 'Transfert de classe : Paul Leblanc → 3ème B', timestamp: '2026-08-16T16:20:00' },
  ]
}
