import type { CreateClassDTO, UpdateClassDTO } from '@/types/class';
export declare function useClasses(): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/class").SchoolClass[]>, Error>;
export declare function useClass(id: string): import("@tanstack/react-query").UseQueryResult<NoInfer<import("@/types/class").SchoolClass>, Error>;
export declare function useCreateClass(): import("@tanstack/react-query").UseMutationResult<import("@/types/class").SchoolClass, Error, CreateClassDTO, unknown>;
export declare function useUpdateClass(): import("@tanstack/react-query").UseMutationResult<import("@/types/class").SchoolClass, Error, {
    id: string;
    data: UpdateClassDTO;
}, unknown>;
export declare function useDeleteClass(): import("@tanstack/react-query").UseMutationResult<void, Error, string, unknown>;
