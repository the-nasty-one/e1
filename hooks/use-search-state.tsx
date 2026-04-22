import { type AnyRoute, type FileRoutesByPath, type FileRouteTypes, useNavigate, useSearch } from '@tanstack/react-router'
import { useCallback, useMemo } from 'react'

export type InferSearchSchema<TRoute extends keyof FileRoutesByPath> = Extract<
    FileRouteTypes['fileRoutesById'][FileRoutesByPath[TRoute]['id']],
    AnyRoute
>['types']['fullSearchSchema']

export type InferSearchSchemaInput<TRoute extends keyof FileRoutesByPath> = Extract<
    FileRouteTypes['fileRoutesById'][FileRoutesByPath[TRoute]['id']],
    AnyRoute
>['types']['fullSearchSchemaInput']

type TSearch<TRoute extends keyof FileRoutesByPath> = InferSearchSchema<TRoute>
type TSearchInput<TRoute extends keyof FileRoutesByPath> = InferSearchSchemaInput<TRoute>

export function useSearchState<TRoute extends keyof FileRoutesByPath, TKey extends keyof TSearch<TRoute> & keyof TSearchInput<TRoute>>(
    params: {
        from: TRoute
        key: TKey
    },
    initialValue: TSearchInput<TRoute>[TKey]
) {
    const search = useSearch({ from: params.from }) as TSearch<TRoute>
    const navigate = useNavigate({ from: params.from })
    const value = (search[params.key] ?? initialValue) as TSearchInput<TRoute>[TKey]

    const setValue = useCallback(
        (newValue: TSearchInput<TRoute>[TKey]) => {
            navigate({
                search: (prev) =>
                    ({
                        ...(prev as TSearch<TRoute>),
                        [params.key]: newValue,
                    }) as unknown as TSearchInput<TRoute>,
            })
        },
        [navigate, params.key]
    )

    return useMemo(() => [value, setValue] as const, [value, setValue])
}
