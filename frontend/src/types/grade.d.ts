export interface Grade {
    id: string;
    studentId: string;
    subjectId: string;
    value: number;
    maxValue: number;
    type: 'exam' | 'quiz' | 'homework' | 'participation';
    semester: 1 | 2;
    date: string;
    comment?: string;
}
export type GradeType = Grade['type'];
export type CreateGradeDTO = Omit<Grade, 'id'>;
export type UpdateGradeDTO = Partial<CreateGradeDTO>;
