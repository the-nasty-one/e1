import type { QueryClientConfig } from '@tanstack/react-query'

export const QUERY_CLIENT_DEFAULTS: QueryClientConfig['defaultOptions'] = {
    mutations: {
        retry: false,
    },
    queries: {
        refetchInterval: false,
        refetchOnMount: false,
        refetchOnReconnect: true,
        refetchOnWindowFocus: false,
        retry: false,
        staleTime: Number.POSITIVE_INFINITY,
    },
}
