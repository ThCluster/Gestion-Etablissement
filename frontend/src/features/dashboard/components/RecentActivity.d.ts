import type { RecentActivityItem } from '../api/dashboardApi';
interface RecentActivityProps {
    items: RecentActivityItem[];
}
export declare function RecentActivity({ items }: RecentActivityProps): import("react").JSX.Element;
export default RecentActivity;
