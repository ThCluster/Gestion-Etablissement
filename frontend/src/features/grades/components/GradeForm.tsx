import { useState } from 'react'
import type { CreateGradeDTO } from '@/types/grade'
import { FormField } from '@/components/ui/FormField'

interface GradeFormProps { onSubmit: (data: CreateGradeDTO) => void; onCancel: () => void; loading?: boolean }

export function GradeForm({ onSubmit, onCancel, loading }: GradeFormProps) {
  const [form, setForm] = useState<CreateGradeDTO>({ studentId: '', subjectId: '', value: 0, maxValue: 20, type: 'exam', semester: 1, date: new Date().toISOString().split('T')[0] })

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSubmit(form) }
  const update = (key: keyof CreateGradeDTO, value: string | number) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Note" type="number" required value={String(form.value)} onChange={(e) => update('value', Number(e.target.value))} placeholder="0" />
        <FormField label="Note maximale" type="number" required value={String(form.maxValue)} onChange={(e) => update('maxValue', Number(e.target.value))} />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Type" as="select" value={form.type} onChange={(e) => update('type', e.target.value)} options={[{ value: 'exam', label: 'Examen' }, { value: 'quiz', label: 'Interrogation' }, { value: 'homework', label: 'Devoir' }, { value: 'participation', label: 'Participation' }]} />
        <FormField label="Semestre" as="select" value={String(form.semester)} onChange={(e) => update('semester', Number(e.target.value))} options={[{ value: '1', label: 'Semestre 1' }, { value: '2', label: 'Semestre 2' }]} />
      </div>
      <FormField label="Date" type="date" required value={form.date} onChange={(e) => update('date', e.target.value)} />
      <FormField label="Commentaire" as="textarea" value={form.comment ?? ''} onChange={(e) => update('comment' as keyof CreateGradeDTO, e.target.value)} placeholder="Commentaire optionnel..." />
      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50">Annuler</button>
        <button type="submit" disabled={loading} className="rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 disabled:opacity-60">{loading ? 'Enregistrement...' : 'Saisir la note'}</button>
      </div>
    </form>
  )
}
export default GradeForm
