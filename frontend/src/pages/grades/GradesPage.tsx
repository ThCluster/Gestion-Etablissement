import { useState } from 'react'
import { GradeTable, GradeForm, useGrades, useCreateGrade } from '@/features/grades'
import { Modal } from '@/components/ui/Modal'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import type { CreateGradeDTO } from '@/types/grade'

export default function GradesPage() {
  const { data: grades, isLoading } = useGrades()
  const createMutation = useCreateGrade()
  const [showForm, setShowForm] = useState(false)

  if (isLoading) return <LoadingSpinner message="Chargement des notes..." />

  const subjectNames: Record<string, string> = { '1': 'Mathématiques', '2': 'Français', '3': 'Physique-Chimie', '4': 'Anglais', '5': 'Histoire-Géo', '6': 'SVT', '7': 'EPS', '8': 'Philosophie' }
  const studentNames: Record<string, string> = { '1': 'Marie Dupont', '2': 'Paul Martin', '3': 'Sophie Leblanc', '4': 'Lucas Bernard', '5': 'Emma Petit' }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800">Notes</h1>
          <p className="mt-1 text-sm text-slate-400">{grades?.length ?? 0} notes enregistrées</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:shadow-xl">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
          Saisir une note
        </button>
      </div>
      <GradeTable grades={grades ?? []} subjectNames={subjectNames} studentNames={studentNames} />
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Saisie de note" size="lg">
        <GradeForm onSubmit={(data: CreateGradeDTO) => createMutation.mutate(data, { onSuccess: () => setShowForm(false) })} onCancel={() => setShowForm(false)} loading={createMutation.isPending} />
      </Modal>
    </div>
  )
}
