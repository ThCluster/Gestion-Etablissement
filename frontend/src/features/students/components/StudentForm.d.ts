import type { Student, CreateStudentDTO } from '@/types/student';
interface StudentFormProps {
    student?: Student;
    onSubmit: (data: CreateStudentDTO) => void;
    onCancel: () => void;
    loading?: boolean;
}
export declare function StudentForm({ student, onSubmit, onCancel, loading }: StudentFormProps): import("react").JSX.Element;
export default StudentForm;
