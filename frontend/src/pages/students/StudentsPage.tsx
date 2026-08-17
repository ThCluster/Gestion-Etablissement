import { useState } from 'react'
import { StudentList, StudentForm, useStudents, useCreateStudent } from '@/features/students'
import { Modal } from '@/components/ui/Modal'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import type { CreateStudentDTO } from '@/types/student'

export default function StudentsPage() {
  const { data: students, isLoading } = useStudents()
  const createMutation = useCreateStudent()
  const [showForm, setShowForm] = useState(false)

  if (isLoading) return <LoadingSpinner message="Chargement des étudiants..." />

  const handleCreate = (data: CreateStudentDTO) => {
    createMutation.mutate(data, { onSuccess: () => setShowForm(false) })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800">Étudiants</h1>
          <p className="mt-1 text-sm text-slate-400">{students?.length ?? 0} étudiants inscrits</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary-200 transition-all hover:shadow-xl"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
          Ajouter
        </button>
      </div>

      <StudentList students={students ?? []} />

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nouvel étudiant" size="lg">
        <StudentForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} loading={createMutation.isPending} />
      </Modal>
    </div>
  )
}
