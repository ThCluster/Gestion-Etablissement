import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

type BaseFieldProps = {
  label: string
  error?: string
  required?: boolean
}

type InputFieldProps = BaseFieldProps & {
  type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'tel'
  as?: 'input'
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

type SelectFieldProps = BaseFieldProps & {
  as: 'select'
  options: { value: string; label: string }[]
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'>

type TextareaFieldProps = BaseFieldProps & {
  as: 'textarea'
} & TextareaHTMLAttributes<HTMLTextAreaElement>

type FormFieldProps = InputFieldProps | SelectFieldProps | TextareaFieldProps

const baseInputClasses =
  'w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100'

const errorInputClasses =
  'border-rose-300 bg-rose-50/30 focus:border-rose-400 focus:ring-rose-100'

export function FormField(props: FormFieldProps) {
  const { label, error, required, as = 'input', ...rest } = props
  const inputClasses = `${baseInputClasses} ${error ? errorInputClasses : ''}`

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>

      {as === 'select' ? (
        <select className={inputClasses} {...(rest as SelectHTMLAttributes<HTMLSelectElement>)}>
          <option value="">— Sélectionner —</option>
          {(props as SelectFieldProps).options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : as === 'textarea' ? (
        <textarea
          className={`${inputClasses} min-h-[100px] resize-y`}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input className={inputClasses} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
      )}

      {error && (
        <p className="text-xs font-medium text-rose-500">{error}</p>
      )}
    </div>
  )
}

export default FormField
