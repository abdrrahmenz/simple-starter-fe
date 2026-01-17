export interface User {
    id: number
    name: string
    email: string
    avatar?: string
}

export interface AuthState {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
}
