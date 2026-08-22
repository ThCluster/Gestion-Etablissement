import type { ReactNode } from 'react';
type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
interface StatusBadgeProps {
    variant: BadgeVariant;
    children: ReactNode;
    dot?: boolean;
}
export declare function StatusBadge({ variant, children, dot }: StatusBadgeProps): import("react").JSX.Element;
export default StatusBadge;
