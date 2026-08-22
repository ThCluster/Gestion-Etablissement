import type { Student } from '@/types/student';
interface ClassStudentsListProps {
    students: Student[];
    className?: string;
}
export declare function ClassStudentsList({ students, className }: ClassStudentsListProps): import("react").JSX.Element;
export default ClassStudentsList;
