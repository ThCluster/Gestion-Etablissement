import type { CreateGradeDTO } from '@/types/grade';
interface GradeFormProps {
    onSubmit: (data: CreateGradeDTO) => void;
    onCancel: () => void;
    loading?: boolean;
}
export declare function GradeForm({ onSubmit, onCancel, loading }: GradeFormProps): import("react").JSX.Element;
export default GradeForm;
