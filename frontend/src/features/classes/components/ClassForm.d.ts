import type { SchoolClass, CreateClassDTO } from '@/types/class';
interface ClassFormProps {
    schoolClass?: SchoolClass;
    onSubmit: (data: CreateClassDTO) => void;
    onCancel: () => void;
    loading?: boolean;
}
export declare function ClassForm({ schoolClass, onSubmit, onCancel, loading }: ClassFormProps): import("react").JSX.Element;
export default ClassForm;
