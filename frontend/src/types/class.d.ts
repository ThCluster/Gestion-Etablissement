export interface SchoolClass {
    id: string;
    name: string;
    level: string;
    section: string;
    academicYear: string;
    headTeacherId: string;
    studentCount: number;
    maxCapacity: number;
}
export type CreateClassDTO = Omit<SchoolClass, 'id' | 'studentCount'>;
export type UpdateClassDTO = Partial<CreateClassDTO>;
