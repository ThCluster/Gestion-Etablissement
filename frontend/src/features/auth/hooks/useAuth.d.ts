import { logout } from '../api/authApi';
import type { User, LoginCredentials, RegisterData } from '../types';
export declare function useCurrentUser(): User | null;
export declare function useLogin(): import("@tanstack/react-query").UseMutationResult<import("..").AuthResponse, Error, LoginCredentials, unknown>;
export declare function useRegister(): import("@tanstack/react-query").UseMutationResult<import("..").AuthResponse, Error, RegisterData, unknown>;
export declare function useLogout(): {
    logout: typeof logout;
};
