'use client'

import { useEffect, useState } from 'react'
import { authApi } from './services'
import type { User } from '@/types/auth'

export function useAuth() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        authApi
            .me()
            .then(setUser)
            .catch(() => setUser(null))
            .finally(() => setLoading(false))
    }, [])

    const login = async (email: string, password: string) => {
        const user = await authApi.login({ email, password })
        setUser(user)
        return user
    }

    const logout = async () => {
        await authApi.logout()
        setUser(null)
    }

    return {
        user,
        isAuthenticated: !!user,
        isLoading: loading,
        login,
        logout,
    }
}
