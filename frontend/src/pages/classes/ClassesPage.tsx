import { useState } from 'react'
import { ClassCard, ClassForm, useClasses, useCreateClass } from '@/features/classes'
import { Modal } from '@/components/ui/Modal'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { SearchBar } from '@/components/ui/SearchBar'
import type { CreateClassDTO } from '@/types/class'

export default function ClassesPage() {
  const { data: classes, isLoading } = useClasses()
  const createMutation = useCreateClass()
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  if (isLoading) return <LoadingSpinner message="Chargement des classes..." />

  const filtered = (classes ?? []).filter((c) => `${c.name} ${c.level} ${c.section}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800">Classes</h1>
          <p className="mt-1 text-sm text-slate-400">{classes?.length ?? 0} classes</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-200 transition-all hover:shadow-xl">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
          Créer
        </button>
      </div>
      <SearchBar value={search} onChange={setSearch} placeholder="Rechercher une classe..." />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((c) => <ClassCard key={c.id} schoolClass={c} />)}
      </div>
      {filtered.length === 0 && <p className="py-12 text-center text-sm text-slate-400">Aucune classe trouvée</p>}
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nouvelle classe" size="lg">
        <ClassForm onSubmit={(data: CreateClassDTO) => createMutation.mutate(data, { onSuccess: () => setShowForm(false) })} onCancel={() => setShowForm(false)} loading={createMutation.isPending} />
      </Modal>
    </div>
  )
}
