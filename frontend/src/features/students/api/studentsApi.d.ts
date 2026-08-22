import type { Student, CreateStudentDTO, UpdateStudentDTO } from '@/types/student';
export declare function getStudents(): Promise<Student[]>;
export declare function getStudentById(id: string): Promise<Student>;
export declare function createStudent(data: CreateStudentDTO): Promise<Student>;
export declare function updateStudent(id: string, data: UpdateStudentDTO): Promise<Student>;
export declare function deleteStudent(id: string): Promise<void>;
