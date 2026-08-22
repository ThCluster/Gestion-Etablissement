export interface DashboardStats {
    totalStudents: number;
    totalTeachers: number;
    totalClasses: number;
    totalSubjects: number;
    averageGrade: number;
    activeStudents: number;
}
export interface RecentActivityItem {
    id: string;
    type: 'student' | 'grade' | 'class' | 'teacher';
    message: string;
    timestamp: string;
}
export declare function getStats(): Promise<DashboardStats>;
export declare function getRecentActivity(): Promise<RecentActivityItem[]>;
