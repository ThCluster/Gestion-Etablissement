import type { CreateTeacherDTO, UpdateTeacherDTO } from '@/types/teacher';
export declare function useTeachers(): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/teacher").Teacher[]>, Error>;
export declare function useTeacher(id: string): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/teacher").Teacher>, Error>;
export declare function useCreateTeacher(): import("@tanstack/react-query").UseMutationResult<import("@/types/teacher").Teacher, Error, CreateTeacherDTO, unknown>;
export declare function useUpdateTeacher(): import("@tanstack/react-query").UseMutationResult<import("@/types/teacher").Teacher, Error, {
    id: string;
    data: UpdateTeacherDTO;
}, unknown>;
export declare function useDeleteTeacher(): import("@tanstack/react-query").UseMutationResult<void, Error, string, unknown>;
