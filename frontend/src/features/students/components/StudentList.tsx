import { useState, useMemo } from 'react'
import type { Student } from '@/types/student'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { SearchBar } from '@/components/ui/SearchBar'
import { useNavigate } from 'react-router-dom'

interface StudentListProps {
  students: Student[]
}

const statusConfig = {
  active: { variant: 'success' as const, label: 'Actif' },
  inactive: { variant: 'neutral' as const, label: 'Inactif' },
  graduated: { variant: 'info' as const, label: 'Diplômé' },
  expelled: { variant: 'danger' as const, label: 'Exclu' },
}

export function StudentList({ students }: StudentListProps) {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchesSearch =
        `${s.firstName} ${s.lastName} ${s.email}`.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || s.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [students, search, statusFilter])

  const columns: Column<Student>[] = [
    {
      key: 'name',
      header: 'Nom complet',
      sortable: true,
      render: (s) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 text-xs font-black text-white">
            {s.firstName[0]}{s.lastName[0]}
          </div>
          <div>
            <p className="font-bold text-slate-800">{s.firstName} {s.lastName}</p>
            <p className="text-xs text-slate-400">{s.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'gender', header: 'Genre', sortable: true, render: (s) => s.gender === 'M' ? 'Masculin' : 'Féminin' },
    { key: 'dateOfBirth', header: 'Naissance', sortable: true, render: (s) => new Date(s.dateOfBirth).toLocaleDateString('fr-FR') },
    { key: 'parentPhone', header: 'Tél. parent', render: (s) => s.parentPhone },
    {
      key: 'status',
      header: 'Statut',
      sortable: true,
      render: (s) => {
        const cfg = statusConfig[s.status]
        return <StatusBadge variant={cfg.variant}>{cfg.label}</StatusBadge>
      },
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Rechercher un étudiant..." />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        >
          <option value="all">Tous les statuts</option>
          <option value="active">Actif</option>
          <option value="inactive">Inactif</option>
          <option value="graduated">Diplômé</option>
          <option value="expelled">Exclu</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(s) => s.id}
        onRowClick={(s) => navigate(`/students/${s.id}`)}
        emptyMessage="Aucun étudiant trouvé"
      />
    </div>
  )
}

export default StudentList
