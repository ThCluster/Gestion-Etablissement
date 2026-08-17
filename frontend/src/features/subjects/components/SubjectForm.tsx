import { useState, useEffect } from 'react'
import type { Subject, CreateSubjectDTO } from '@/types/subject'
import { FormField } from '@/components/ui/FormField'

interface SubjectFormProps { subject?: Subject; onSubmit: (data: CreateSubjectDTO) => void; onCancel: () => void; loading?: boolean }

export function SubjectForm({ subject, onSubmit, onCancel, loading }: SubjectFormProps) {
  const [form, setForm] = useState<CreateSubjectDTO>({ name: '', code: '', coefficient: 1, teacherId: '', classIds: [] })
  useEffect(() => { if (subject) setForm({ name: subject.name, code: subject.code, coefficient: subject.coefficient, teacherId: subject.teacherId, classIds: subject.classIds }) }, [subject])

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSubmit(form) }
  const update = (key: keyof CreateSubjectDTO, value: string | number) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Nom de la matière" required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Mathématiques" />
        <FormField label="Code" required value={form.code} onChange={(e) => update('code', e.target.value.toUpperCase())} placeholder="MATH" />
      </div>
      <FormField label="Coefficient" type="number" required value={String(form.coefficient)} onChange={(e) => update('coefficient', Number(e.target.value))} />
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50">Annuler</button>
        <button type="submit" disabled={loading} className="rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:shadow-xl disabled:opacity-60">{loading ? 'Enregistrement...' : subject ? 'Modifier' : 'Créer'}</button>
      </div>
    </form>
  )
}
export default SubjectForm
