import type { Teacher, CreateTeacherDTO, UpdateTeacherDTO } from '@/types/teacher';
export declare function getTeachers(): Promise<Teacher[]>;
export declare function getTeacherById(id: string): Promise<Teacher>;
export declare function createTeacher(data: CreateTeacherDTO): Promise<Teacher>;
export declare function updateTeacher(id: string, data: UpdateTeacherDTO): Promise<Teacher>;
export declare function deleteTeacher(id: string): Promise<void>;
