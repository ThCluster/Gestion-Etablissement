import { type ReactNode } from 'react';
export interface Column<T> {
    key: string;
    header: string;
    sortable?: boolean;
    render?: (item: T) => ReactNode;
    className?: string;
}
interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    keyExtractor: (item: T) => string;
    pageSize?: number;
    emptyMessage?: string;
    onRowClick?: (item: T) => void;
}
export declare function DataTable<T>({ columns, data, keyExtractor, pageSize, emptyMessage, onRowClick, }: DataTableProps<T>): import("react").JSX.Element;
export default DataTable;
