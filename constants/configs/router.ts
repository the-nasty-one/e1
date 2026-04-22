import type { AnyRoute, RouterHistory, RouterOptions, TrailingSlashOption } from '@tanstack/react-router'

type T_RouterOptions = Partial<RouterOptions<AnyRoute, TrailingSlashOption, boolean, RouterHistory, Record<string, unknown>>>

export const ROUTER_OPTIONS: T_RouterOptions = {
    defaultPendingMs: 0, // causes indefinite loading state on page reload
    defaultPreload: false,
    defaultPreloadStaleTime: 0, // don't allow stale preloaders since we're using react-query. ensures it's always called when the route is preloaded or visited
    scrollRestoration: true,
}
