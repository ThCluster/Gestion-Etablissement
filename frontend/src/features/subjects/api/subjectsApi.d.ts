import type { Subject, CreateSubjectDTO, UpdateSubjectDTO } from '@/types/subject';
export declare function getSubjects(): Promise<Subject[]>;
export declare function createSubject(data: CreateSubjectDTO): Promise<Subject>;
export declare function updateSubject(id: string, data: UpdateSubjectDTO): Promise<Subject>;
export declare function deleteSubject(id: string): Promise<void>;
