import type { Subject, CreateSubjectDTO } from '@/types/subject';
interface SubjectFormProps {
    subject?: Subject;
    onSubmit: (data: CreateSubjectDTO) => void;
    onCancel: () => void;
    loading?: boolean;
}
export declare function SubjectForm({ subject, onSubmit, onCancel, loading }: SubjectFormProps): import("react").JSX.Element;
export default SubjectForm;
