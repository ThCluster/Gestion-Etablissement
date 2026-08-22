import type { CreateStudentDTO, UpdateStudentDTO } from '@/types/student';
export declare function useStudents(): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/student").Student[]>, Error>;
export declare function useStudent(id: string): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/student").Student>, Error>;
export declare function useCreateStudent(): import("@tanstack/react-query").UseMutationResult<import("@/types/student").Student, Error, CreateStudentDTO, unknown>;
export declare function useUpdateStudent(): import("@tanstack/react-query").UseMutationResult<import("@/types/student").Student, Error, {
    id: string;
    data: UpdateStudentDTO;
}, unknown>;
export declare function useDeleteStudent(): import("@tanstack/react-query").UseMutationResult<void, Error, string, unknown>;
