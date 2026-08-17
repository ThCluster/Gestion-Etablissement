import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Teacher } from '@/types/teacher'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { SearchBar } from '@/components/ui/SearchBar'

interface TeacherListProps { teachers: Teacher[] }

export function TeacherList({ teachers }: TeacherListProps) {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => teachers.filter((t) => `${t.firstName} ${t.lastName} ${t.email} ${t.qualification}`.toLowerCase().includes(search.toLowerCase())), [teachers, search])

  const columns: Column<Teacher>[] = [
    { key: 'name', header: 'Nom complet', sortable: true, render: (t) => (
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-400 text-xs font-black text-white">{t.firstName[0]}{t.lastName[0]}</div>
        <div><p className="font-bold text-slate-800">{t.firstName} {t.lastName}</p><p className="text-xs text-slate-400">{t.email}</p></div>
      </div>
    )},
    { key: 'qualification', header: 'Qualification', sortable: true },
    { key: 'phone', header: 'Téléphone' },
    { key: 'hireDate', header: 'Embauche', sortable: true, render: (t) => new Date(t.hireDate).toLocaleDateString('fr-FR') },
    { key: 'status', header: 'Statut', sortable: true, render: (t) => <StatusBadge variant={t.status === 'active' ? 'success' : 'neutral'}>{t.status === 'active' ? 'Actif' : 'Inactif'}</StatusBadge> },
  ]

  return (
    <div className="space-y-6">
      <SearchBar value={search} onChange={setSearch} placeholder="Rechercher un enseignant..." />
      <DataTable columns={columns} data={filtered} keyExtractor={(t) => t.id} onRowClick={(t) => navigate(`/teachers/${t.id}`)} emptyMessage="Aucun enseignant trouvé" />
    </div>
  )
}
export default TeacherList
