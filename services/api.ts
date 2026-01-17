import axios from 'axios'
import { setupInterceptors } from './interceptor'

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
})

setupInterceptors(api)
