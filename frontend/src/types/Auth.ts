export interface User {
    id: string,
    first_name: string,
    last_name: string,
    email: string,
}

export interface AuthResponse {
    message: string,
    data: User,
    token: string
}

export interface AuthState {
    isAuthenticated: boolean,
    token: string | null,
    user: User | null,
    setAuth: (user: User, token: string) => void,
    logOut: () => void
}