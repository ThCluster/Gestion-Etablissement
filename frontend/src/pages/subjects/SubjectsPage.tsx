import { useState } from 'react'
import { SubjectCard, SubjectForm, useSubjects, useCreateSubject } from '@/features/subjects'
import { Modal } from '@/components/ui/Modal'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { SearchBar } from '@/components/ui/SearchBar'
import type { CreateSubjectDTO } from '@/types/subject'

export default function SubjectsPage() {
  const { data: subjects, isLoading } = useSubjects()
  const createMutation = useCreateSubject()
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  if (isLoading) return <LoadingSpinner message="Chargement des matières..." />

  const filtered = (subjects ?? []).filter((s) => `${s.name} ${s.code}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800">Matières</h1>
          <p className="mt-1 text-sm text-slate-400">{subjects?.length ?? 0} matières</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:shadow-xl">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
          Ajouter
        </button>
      </div>
      <SearchBar value={search} onChange={setSearch} placeholder="Rechercher une matière..." />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {filtered.map((s) => <SubjectCard key={s.id} subject={s} />)}
      </div>
      {filtered.length === 0 && <p className="py-12 text-center text-sm text-slate-400">Aucune matière trouvée</p>}
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nouvelle matière">
        <SubjectForm onSubmit={(data: CreateSubjectDTO) => createMutation.mutate(data, { onSuccess: () => setShowForm(false) })} onCancel={() => setShowForm(false)} loading={createMutation.isPending} />
      </Modal>
    </div>
  )
}
