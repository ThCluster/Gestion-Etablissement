/**
 * Shared API helpers — auth headers & snake_case ↔ camelCase mapping.
 */

// ═══ Auth Headers ═══

export function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

// ═══ User Mapping (backend → frontend) ═══

export interface BackendUser {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  role: string
  telephone: string
  photo: string | null
  matricule: string | null
  parent: number | null
  parent_nom: string | null
  moyenne: number | null
  absences_count: number | null
  statut_paiement: string | null
  classe_nom: string | null
  matieres_prof: string[] | null
  classes_prof: string[] | null
  enfants: { id: number; first_name: string; last_name: string; email: string }[] | null
}

export function mapUser(b: BackendUser) {
  return {
    id: String(b.id),
    email: b.email,
    firstName: b.first_name,
    lastName: b.last_name,
    role: b.role as 'admin' | 'enseignant' | 'eleve' | 'parent',
    avatar: b.photo ?? undefined,
    phone: b.telephone,
    matricule: b.matricule,
    className: b.classe_nom,
    average: b.moyenne,
    absencesCount: b.absences_count,
    paymentStatus: b.statut_paiement,
    subjectsTeaching: b.matieres_prof,
    classesTeaching: b.classes_prof,
  }
}

// ═══ Student Mapping ═══

export function mapStudent(b: BackendUser) {
  return {
    id: String(b.id),
    firstName: b.first_name,
    lastName: b.last_name,
    email: b.email,
    dateOfBirth: '', // non exposé par le backend pour l'instant
    gender: 'M' as const,
    classId: '',
    enrollmentDate: '',
    status: 'active' as const,
    parentPhone: b.telephone || '',
    address: '',
    photoUrl: b.photo ?? undefined,
    // Données scolaires enrichies
    className: b.classe_nom,
    average: b.moyenne,
    absencesCount: b.absences_count,
    paymentStatus: b.statut_paiement,
  }
}

// ═══ Teacher Mapping ═══

export function mapTeacher(b: BackendUser) {
  return {
    id: String(b.id),
    firstName: b.first_name,
    lastName: b.last_name,
    email: b.email,
    phone: b.telephone || '',
    subjectIds: b.matieres_prof ?? [],
    hireDate: '',
    status: 'active' as const,
    qualification: '',
    classesTeaching: b.classes_prof ?? [],
  }
}

// ═══ Classe Mapping ═══

export interface BackendClasse {
  id: number
  nom: string
  niveau: string
  capacite: number
  filiere: number
  filiere_nom?: string
  enseignant_responsable: number | null
  enseignant_responsable_nom?: string
  effectif?: number
}

export function mapClasse(b: BackendClasse) {
  return {
    id: String(b.id),
    name: b.nom,
    level: b.niveau,
    section: b.filiere_nom ?? '',
    academicYear: '',
    headTeacherId: b.enseignant_responsable ? String(b.enseignant_responsable) : '',
    studentCount: b.effectif ?? 0,
    maxCapacity: b.capacite,
  }
}

export function classeToBackend(data: Record<string, unknown>) {
  const mapped: Record<string, unknown> = {}
  if (data.name !== undefined) mapped.nom = data.name
  if (data.level !== undefined) mapped.niveau = data.level
  if (data.maxCapacity !== undefined) mapped.capacite = data.maxCapacity
  if (data.headTeacherId !== undefined) mapped.enseignant_responsable = data.headTeacherId || null
  if (data.section !== undefined) mapped.filiere = data.section
  return mapped
}

// ═══ Grade (Note) Mapping ═══

export interface BackendNote {
  id: number
  utilisateur: number
  matiere: number
  note: number
  note_max: number
  commentaire: string
  date_evaluation: string
}

export function mapGrade(b: BackendNote) {
  return {
    id: String(b.id),
    studentId: String(b.utilisateur),
    subjectId: String(b.matiere),
    value: Number(b.note),
    maxValue: Number(b.note_max),
    type: 'exam' as const,
    semester: 1 as const,
    date: b.date_evaluation,
    comment: b.commentaire || undefined,
  }
}

export function gradeToBackend(data: Record<string, unknown>) {
  const mapped: Record<string, unknown> = {}
  if (data.studentId !== undefined) mapped.utilisateur = data.studentId
  if (data.subjectId !== undefined) mapped.matiere = data.subjectId
  if (data.value !== undefined) mapped.note = data.value
  if (data.maxValue !== undefined) mapped.note_max = data.maxValue
  if (data.date !== undefined) mapped.date_evaluation = data.date
  if (data.comment !== undefined) mapped.commentaire = data.comment
  return mapped
}

// ═══ Subject (Matière) Mapping ═══

export interface BackendMatiere {
  id: number
  nom: string
  code: string
  coefficient: number
  classe: number
  enseignant: number | null
}

export function mapSubject(b: BackendMatiere) {
  return {
    id: String(b.id),
    name: b.nom,
    code: b.code,
    coefficient: b.coefficient,
    teacherId: b.enseignant ? String(b.enseignant) : '',
    classIds: [String(b.classe)],
  }
}

export function subjectToBackend(data: Record<string, unknown>) {
  const mapped: Record<string, unknown> = {}
  if (data.name !== undefined) mapped.nom = data.name
  if (data.code !== undefined) mapped.code = data.code
  if (data.coefficient !== undefined) mapped.coefficient = data.coefficient
  if (data.teacherId !== undefined) mapped.enseignant = data.teacherId || null
  if (data.classIds !== undefined) {
    const ids = data.classIds as string[]
    mapped.classe = ids[0] ?? null
  }
  return mapped
}
