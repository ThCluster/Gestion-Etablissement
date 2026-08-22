import type { CreateGradeDTO, UpdateGradeDTO } from '@/types/grade';
export declare function useGrades(): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/grade").Grade[]>, Error>;
export declare function useStudentGrades(studentId: string): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/grade").Grade[]>, Error>;
export declare function useBulletin(studentId: string, semester?: 1 | 2): import("@tanstack/react-query").UseQueryResult<NoInfer<import("../api/gradesApi").BulletinData>, Error>;
export declare function useCreateGrade(): import("@tanstack/react-query").UseMutationResult<import("@/types/grade").Grade, Error, CreateGradeDTO, unknown>;
export declare function useUpdateGrade(): import("@tanstack/react-query").UseMutationResult<import("@/types/grade").Grade, Error, {
    id: string;
    data: UpdateGradeDTO;
}, unknown>;
export declare function useDeleteGrade(): import("@tanstack/react-query").UseMutationResult<void, Error, string, unknown>;
