import type { TimeSlot, CreateTimeSlotDTO } from '@/types/schedule'

const MOCK_SLOTS: TimeSlot[] = [
  { id: '1', classId: '1', subjectId: '1', teacherId: '1', dayOfWeek: 'monday', startTime: '08:00', endTime: '10:00', room: 'Salle 101' },
  { id: '2', classId: '1', subjectId: '2', teacherId: '2', dayOfWeek: 'monday', startTime: '10:15', endTime: '12:15', room: 'Salle 102' },
  { id: '3', classId: '1', subjectId: '4', teacherId: '4', dayOfWeek: 'tuesday', startTime: '08:00', endTime: '10:00', room: 'Salle 201' },
  { id: '4', classId: '1', subjectId: '5', teacherId: '5', dayOfWeek: 'tuesday', startTime: '10:15', endTime: '12:15', room: 'Salle 103' },
  { id: '5', classId: '1', subjectId: '3', teacherId: '3', dayOfWeek: 'wednesday', startTime: '08:00', endTime: '10:00', room: 'Labo Physique' },
  { id: '6', classId: '1', subjectId: '7', teacherId: '1', dayOfWeek: 'wednesday', startTime: '14:00', endTime: '16:00', room: 'Gymnase' },
  { id: '7', classId: '1', subjectId: '1', teacherId: '1', dayOfWeek: 'thursday', startTime: '08:00', endTime: '10:00', room: 'Salle 101' },
  { id: '8', classId: '1', subjectId: '2', teacherId: '2', dayOfWeek: 'thursday', startTime: '10:15', endTime: '12:15', room: 'Salle 102' },
  { id: '9', classId: '1', subjectId: '4', teacherId: '4', dayOfWeek: 'friday', startTime: '08:00', endTime: '10:00', room: 'Salle 201' },
  { id: '10', classId: '1', subjectId: '6', teacherId: '3', dayOfWeek: 'friday', startTime: '10:15', endTime: '12:15', room: 'Labo SVT' },
]

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('access_token')
  return { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
}

export async function getSchedule(): Promise<TimeSlot[]> { return MOCK_SLOTS }
export async function getScheduleByClass(classId: string): Promise<TimeSlot[]> { return MOCK_SLOTS.filter((s) => s.classId === classId) }
export async function createSlot(data: CreateTimeSlotDTO): Promise<TimeSlot> {
  const r = await fetch('/api/emploi-du-temps/', { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify(data) })
  if (!r.ok) throw new Error("Erreur lors de la création du créneau"); return r.json()
}
