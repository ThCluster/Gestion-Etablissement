import type { ReactNode } from 'react';
import type { UserRole } from '../types';
interface RoleGuardProps {
    children: ReactNode;
    allowedRoles: UserRole[];
    fallback?: string;
}
export declare function RoleGuard({ children, allowedRoles, fallback }: RoleGuardProps): import("react").JSX.Element;
export default RoleGuard;
