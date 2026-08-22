import type { ReactNode } from 'react';
interface StatsCardProps {
    label: string;
    value: string | number;
    icon: ReactNode;
    gradient: string;
    to?: string;
    trend?: {
        value: string;
        positive: boolean;
    };
}
export declare function StatsCard({ label, value, icon, gradient, to, trend }: StatsCardProps): import("react").JSX.Element;
export default StatsCard;
