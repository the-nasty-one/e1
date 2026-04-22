import type { AxiosRequestConfig } from 'axios'

export const AXIOS_DEFAULTS: AxiosRequestConfig = {
    adapter: 'fetch',
    headers: {
        'Cache-Control': 'no-cache',
        'Content-Type': 'application/json',
    },
}
