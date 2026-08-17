import { useState, useEffect } from 'react'
import type { Teacher, CreateTeacherDTO } from '@/types/teacher'
import { FormField } from '@/components/ui/FormField'

interface TeacherFormProps { teacher?: Teacher; onSubmit: (data: CreateTeacherDTO) => void; onCancel: () => void; loading?: boolean }

export function TeacherForm({ teacher, onSubmit, onCancel, loading }: TeacherFormProps) {
  const [form, setForm] = useState<CreateTeacherDTO>({ firstName: '', lastName: '', email: '', phone: '', subjectIds: [], hireDate: new Date().toISOString().split('T')[0], status: 'active', qualification: '' })

  useEffect(() => { if (teacher) setForm({ firstName: teacher.firstName, lastName: teacher.lastName, email: teacher.email, phone: teacher.phone, subjectIds: teacher.subjectIds, hireDate: teacher.hireDate, status: teacher.status, qualification: teacher.qualification }) }, [teacher])

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSubmit(form) }
  const update = (key: keyof CreateTeacherDTO, value: string) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Prénom" required value={form.firstName} onChange={(e) => update('firstName', e.target.value)} placeholder="Jean" />
        <FormField label="Nom" required value={form.lastName} onChange={(e) => update('lastName', e.target.value)} placeholder="Durand" />
      </div>
      <FormField label="Email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="j.durand@edu.fr" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Téléphone" type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="06 12 34 56 78" />
        <FormField label="Date d'embauche" type="date" required value={form.hireDate} onChange={(e) => update('hireDate', e.target.value)} />
      </div>
      <FormField label="Qualification" required value={form.qualification} onChange={(e) => update('qualification', e.target.value)} placeholder="Agrégé de Mathématiques" />
      <FormField label="Statut" as="select" value={form.status} onChange={(e) => update('status', e.target.value)} options={[{ value: 'active', label: 'Actif' }, { value: 'inactive', label: 'Inactif' }]} />
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50">Annuler</button>
        <button type="submit" disabled={loading} className="rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:shadow-xl disabled:opacity-60">{loading ? 'Enregistrement...' : teacher ? 'Modifier' : 'Ajouter'}</button>
      </div>
    </form>
  )
}
export default TeacherForm
