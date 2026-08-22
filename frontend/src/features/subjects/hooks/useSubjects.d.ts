import type { CreateSubjectDTO, UpdateSubjectDTO } from '@/types/subject';
export declare function useSubjects(): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/subject").Subject[]>, Error>;
export declare function useCreateSubject(): import("@tanstack/react-query").UseMutationResult<import("@/types/subject").Subject, Error, CreateSubjectDTO, unknown>;
export declare function useUpdateSubject(): import("@tanstack/react-query").UseMutationResult<import("@/types/subject").Subject, Error, {
    id: string;
    data: UpdateSubjectDTO;
}, unknown>;
export declare function useDeleteSubject(): import("@tanstack/react-query").UseMutationResult<void, Error, string, unknown>;
