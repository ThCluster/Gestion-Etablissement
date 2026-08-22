import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
type BaseFieldProps = {
    label: string;
    error?: string;
    required?: boolean;
};
type InputFieldProps = BaseFieldProps & {
    type?: 'text' | 'email' | 'password' | 'number' | 'date' | 'tel';
    as?: 'input';
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;
type SelectFieldProps = BaseFieldProps & {
    as: 'select';
    options: {
        value: string;
        label: string;
    }[];
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'>;
type TextareaFieldProps = BaseFieldProps & {
    as: 'textarea';
} & TextareaHTMLAttributes<HTMLTextAreaElement>;
type FormFieldProps = InputFieldProps | SelectFieldProps | TextareaFieldProps;
export declare function FormField(props: FormFieldProps): import("react").JSX.Element;
export default FormField;
