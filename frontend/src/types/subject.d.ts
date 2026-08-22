export interface Subject {
    id: string;
    name: string;
    code: string;
    coefficient: number;
    teacherId: string;
    classIds: string[];
}
export type CreateSubjectDTO = Omit<Subject, 'id'>;
export type UpdateSubjectDTO = Partial<CreateSubjectDTO>;
