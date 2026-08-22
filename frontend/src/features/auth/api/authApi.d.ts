import type { LoginCredentials, RegisterData, AuthResponse, User } from '../types';
export declare function login(credentials: LoginCredentials): Promise<AuthResponse>;
export declare function register(data: RegisterData): Promise<AuthResponse>;
export declare function getCurrentUser(): Promise<User>;
export declare function logout(): void;
