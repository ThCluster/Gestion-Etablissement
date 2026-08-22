export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
}
export interface ApiError {
    message: string;
    code: string;
    status: number;
}
export interface ApiResponse<T> {
    data: T;
    message?: string;
}
export type SortDirection = 'asc' | 'desc';
export interface SortConfig {
    key: string;
    direction: SortDirection;
}
export interface SelectOption {
    value: string;
    label: string;
}
