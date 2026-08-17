import { useState, useEffect } from 'react'
import type { SchoolClass, CreateClassDTO } from '@/types/class'
import { FormField } from '@/components/ui/FormField'

interface ClassFormProps { schoolClass?: SchoolClass; onSubmit: (data: CreateClassDTO) => void; onCancel: () => void; loading?: boolean }

export function ClassForm({ schoolClass, onSubmit, onCancel, loading }: ClassFormProps) {
  const [form, setForm] = useState<CreateClassDTO>({ name: '', level: '', section: '', academicYear: '2026-2027', headTeacherId: '', maxCapacity: 35 })

  useEffect(() => { if (schoolClass) setForm({ name: schoolClass.name, level: schoolClass.level, section: schoolClass.section, academicYear: schoolClass.academicYear, headTeacherId: schoolClass.headTeacherId, maxCapacity: schoolClass.maxCapacity }) }, [schoolClass])

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSubmit(form) }
  const update = (key: keyof CreateClassDTO, value: string | number) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormField label="Nom de la classe" required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="6ème A" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Niveau" as="select" required value={form.level} onChange={(e) => update('level', e.target.value)} options={[{ value: '6ème', label: '6ème' }, { value: '5ème', label: '5ème' }, { value: '4ème', label: '4ème' }, { value: '3ème', label: '3ème' }, { value: 'Seconde', label: 'Seconde' }, { value: 'Première', label: 'Première' }, { value: 'Terminale', label: 'Terminale' }]} />
        <FormField label="Section" required value={form.section} onChange={(e) => update('section', e.target.value)} placeholder="A, B, S1..." />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Année scolaire" required value={form.academicYear} onChange={(e) => update('academicYear', e.target.value)} placeholder="2026-2027" />
        <FormField label="Capacité max" type="number" required value={String(form.maxCapacity)} onChange={(e) => update('maxCapacity', Number(e.target.value))} />
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50">Annuler</button>
        <button type="submit" disabled={loading} className="rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-200 transition-all hover:shadow-xl disabled:opacity-60">{loading ? 'Enregistrement...' : schoolClass ? 'Modifier' : 'Créer'}</button>
      </div>
    </form>
  )
}
export default ClassForm
