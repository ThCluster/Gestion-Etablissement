export interface Student {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    dateOfBirth: string;
    gender: 'M' | 'F';
    classId: string;
    enrollmentDate: string;
    status: 'active' | 'inactive' | 'graduated' | 'expelled';
    parentPhone: string;
    address: string;
    photoUrl?: string;
}
export type StudentStatus = Student['status'];
export type CreateStudentDTO = Omit<Student, 'id'>;
export type UpdateStudentDTO = Partial<CreateStudentDTO>;
