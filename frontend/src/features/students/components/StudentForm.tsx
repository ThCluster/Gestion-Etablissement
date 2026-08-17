import { useState, useEffect } from 'react'
import type { Student, CreateStudentDTO } from '@/types/student'
import { FormField } from '@/components/ui/FormField'

interface StudentFormProps {
  student?: Student
  onSubmit: (data: CreateStudentDTO) => void
  onCancel: () => void
  loading?: boolean
}

export function StudentForm({ student, onSubmit, onCancel, loading }: StudentFormProps) {
  const [form, setForm] = useState<CreateStudentDTO>({
    firstName: '',
    lastName: '',
    email: '',
    dateOfBirth: '',
    gender: 'M',
    classId: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    status: 'active',
    parentPhone: '',
    address: '',
  })

  useEffect(() => {
    if (student) {
      setForm({
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        dateOfBirth: student.dateOfBirth,
        gender: student.gender,
        classId: student.classId,
        enrollmentDate: student.enrollmentDate,
        status: student.status,
        parentPhone: student.parentPhone,
        address: student.address,
      })
    }
  }, [student])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
  }

  const update = (key: keyof CreateStudentDTO, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Prénom" required value={form.firstName} onChange={(e) => update('firstName', e.target.value)} placeholder="Marie" />
        <FormField label="Nom" required value={form.lastName} onChange={(e) => update('lastName', e.target.value)} placeholder="Dupont" />
      </div>

      <FormField label="Email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="marie.dupont@edu.fr" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Date de naissance" type="date" required value={form.dateOfBirth} onChange={(e) => update('dateOfBirth', e.target.value)} />
        <FormField
          label="Genre"
          as="select"
          value={form.gender}
          onChange={(e) => update('gender', e.target.value)}
          options={[
            { value: 'M', label: 'Masculin' },
            { value: 'F', label: 'Féminin' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Téléphone parent" type="tel" required value={form.parentPhone} onChange={(e) => update('parentPhone', e.target.value)} placeholder="06 12 34 56 78" />
        <FormField
          label="Statut"
          as="select"
          value={form.status}
          onChange={(e) => update('status', e.target.value)}
          options={[
            { value: 'active', label: 'Actif' },
            { value: 'inactive', label: 'Inactif' },
            { value: 'graduated', label: 'Diplômé' },
            { value: 'expelled', label: 'Exclu' },
          ]}
        />
      </div>

      <FormField label="Adresse" as="textarea" value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="12 rue de la Paix, 75001 Paris" />

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary-200 transition-all hover:shadow-xl disabled:opacity-60"
        >
          {loading ? 'Enregistrement...' : student ? 'Modifier' : 'Ajouter'}
        </button>
      </div>
    </form>
  )
}

export default StudentForm
