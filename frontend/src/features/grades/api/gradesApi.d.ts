import type { Grade, CreateGradeDTO, UpdateGradeDTO } from '@/types/grade';
export interface BulletinGrade {
    subject: string;
    grade: number;
    coefficient: number;
    average: number;
}
export interface BulletinData {
    studentName: string;
    className: string;
    semester: 1 | 2;
    generalAverage: number;
    rank: number;
    totalStudents: number;
    grades: BulletinGrade[];
}
export declare function getBulletin(studentId: string, semester: 1 | 2): Promise<BulletinData>;
export declare function getGrades(): Promise<Grade[]>;
export declare function getGradesByStudent(studentId: string): Promise<Grade[]>;
export declare function createGrade(data: CreateGradeDTO): Promise<Grade>;
export declare function updateGrade(id: string, data: UpdateGradeDTO): Promise<Grade>;
export declare function deleteGrade(id: string): Promise<void>;
