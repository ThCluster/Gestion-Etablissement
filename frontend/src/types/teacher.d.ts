export interface Teacher {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subjectIds: string[];
    hireDate: string;
    status: 'active' | 'inactive';
    qualification: string;
}
export type TeacherStatus = Teacher['status'];
export type CreateTeacherDTO = Omit<Teacher, 'id'>;
export type UpdateTeacherDTO = Partial<CreateTeacherDTO>;
