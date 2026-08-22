import type { SchoolClass, CreateClassDTO, UpdateClassDTO } from '@/types/class';
export declare function getClasses(): Promise<SchoolClass[]>;
export declare function getClassById(id: string): Promise<SchoolClass>;
export declare function createClass(data: CreateClassDTO): Promise<SchoolClass>;
export declare function updateClass(id: string, data: UpdateClassDTO): Promise<SchoolClass>;
export declare function deleteClass(id: string): Promise<void>;
export declare function assignStudents(classId: string, studentIds: string[]): Promise<void>;
