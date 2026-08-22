import type { Grade } from '@/types/grade';
interface GradeTableProps {
    grades: Grade[];
    subjectNames?: Record<string, string>;
    studentNames?: Record<string, string>;
}
export declare function GradeTable({ grades, subjectNames, studentNames }: GradeTableProps): import("react").JSX.Element;
export default GradeTable;
