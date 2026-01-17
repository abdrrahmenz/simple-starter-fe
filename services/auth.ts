import { api } from './api'
import type { User } from '@/types/auth'

export async function fetchMe(): Promise<User> {
    const res = await api.get('/me')
    return res.data
}

export async function login(payload: {
    email: string
    password: string
}) {
    const res = await api.post('/login', payload)
    localStorage.setItem('access_token', res.data.token)
    return res.data.user
}

export async function logout() {
    await api.post('/logout')
    localStorage.removeItem('access_token')
}
