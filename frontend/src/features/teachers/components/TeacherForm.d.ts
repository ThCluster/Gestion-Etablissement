import type { Teacher, CreateTeacherDTO } from '@/types/teacher';
interface TeacherFormProps {
    teacher?: Teacher;
    onSubmit: (data: CreateTeacherDTO) => void;
    onCancel: () => void;
    loading?: boolean;
}
export declare function TeacherForm({ teacher, onSubmit, onCancel, loading }: TeacherFormProps): import("react").JSX.Element;
export default TeacherForm;
