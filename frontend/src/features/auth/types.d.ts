export type UserRole = 'admin' | 'enseignant' | 'eleve' | 'parent';
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    avatar?: string;
    phone?: string;
    matricule?: string | null;
    className?: string | null;
    average?: number | null;
    absencesCount?: number | null;
    paymentStatus?: string | null;
    subjectsTeaching?: string[] | null;
    classesTeaching?: string[] | null;
}
export interface LoginCredentials {
    email: string;
    password: string;
}
export interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: UserRole;
}
export interface AuthResponse {
    user: User;
    accessToken: string;
    refreshToken: string;
}
