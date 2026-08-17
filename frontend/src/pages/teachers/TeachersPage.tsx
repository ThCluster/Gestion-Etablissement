import { useState } from 'react'
import { TeacherList, TeacherForm, useTeachers, useCreateTeacher } from '@/features/teachers'
import { Modal } from '@/components/ui/Modal'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import type { CreateTeacherDTO } from '@/types/teacher'

export default function TeachersPage() {
  const { data: teachers, isLoading } = useTeachers()
  const createMutation = useCreateTeacher()
  const [showForm, setShowForm] = useState(false)

  if (isLoading) return <LoadingSpinner message="Chargement des enseignants..." />

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800">Enseignants</h1>
          <p className="mt-1 text-sm text-slate-400">{teachers?.length ?? 0} enseignants</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:shadow-xl">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
          Ajouter
        </button>
      </div>
      <TeacherList teachers={teachers ?? []} />
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nouvel enseignant" size="lg">
        <TeacherForm onSubmit={(data: CreateTeacherDTO) => createMutation.mutate(data, { onSuccess: () => setShowForm(false) })} onCancel={() => setShowForm(false)} loading={createMutation.isPending} />
      </Modal>
    </div>
  )
}
