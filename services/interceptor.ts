import type { AxiosInstance } from 'axios'

export function setupInterceptors(api: AxiosInstance) {
    api.interceptors.request.use((config) => {
        const token =
            typeof window !== 'undefined'
                ? localStorage.getItem('access_token')
                : null

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    })

    api.interceptors.response.use(
        (res) => res,
        async (error) => {
            if (error.response?.status === 401) {
                localStorage.removeItem('access_token')
                window.location.href = '/login'
            }

            return Promise.reject(error)
        }
    )
}
