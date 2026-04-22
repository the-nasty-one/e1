import { Options } from '@emotion/cache'
import { ThemeOptions } from '@mui/material/styles'
import { QueryClient } from '@tanstack/react-query'
import { FileRoutesByPath } from '@tanstack/react-router'
import type { Day, Locale } from 'date-fns'
import { enUS } from 'date-fns/locale/en-US'
import moment from 'dayjs'
import { createContext } from 'react'
import { ToastContainerProps } from 'react-toastify'
import { prefixer } from 'stylis'
import { DEFAULT_THEME_OPTIONS } from '../constants/configs/theme'
import { DEFAULT_TOAST_CONFIG } from '../constants/configs/toast'

export type T_AppContext = {
    appInfo: { name: string; version: string }
    routes: { path: keyof FileRoutesByPath; name: string }[]
    themeConfig: ThemeOptions
    toastConfig: ToastContainerProps
    locale: Locale
    emotionCacheOptions: Options
    queryClient: QueryClient
    renderNavbar: () => React.ReactNode
    renderSidenav: (args?: { closeDrawer: () => void }) => React.ReactNode
    moment: typeof moment
}

export const AppContext = createContext<T_AppContext>({
    appInfo: { name: 'Unnamed Project', version: '1.0.0' },
    emotionCacheOptions: { key: 'app', stylisPlugins: [prefixer] } as Options,
    locale: { ...enUS, options: { ...enUS.options, weekStartsOn: 1 as Day } },
    moment,
    queryClient: {} as QueryClient,
    renderNavbar: () => null as unknown as React.ReactNode,
    renderSidenav: () => null as unknown as React.ReactNode,
    routes: [] as { path: keyof FileRoutesByPath; name: string }[],
    themeConfig: DEFAULT_THEME_OPTIONS as ThemeOptions,
    toastConfig: DEFAULT_TOAST_CONFIG as ToastContainerProps,
})
