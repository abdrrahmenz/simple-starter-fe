import * as authService from '@/services/auth'

export const authApi = {
    me: authService.fetchMe,
    login: authService.login,
    logout: authService.logout,
}
