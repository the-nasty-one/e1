import createCache from '@emotion/cache'
import { CacheProvider as EmotionCacheProvider, ThemeProvider as EmotionThemeProvider, Global } from '@emotion/react'
import styled from '@emotion/styled'
import { Button, Container, CssBaseline, createTheme, responsiveFontSizes } from '@mui/material'
import Box from '@mui/material/Box'
import { ThemeProvider as MuiThemeProvider, StyledEngineProvider } from '@mui/material/styles'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { QueryClientProvider } from '@tanstack/react-query'
import { useRouterState } from '@tanstack/react-router'
import { memo, use, useCallback, useEffect, useMemo, useRef } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { ToastContainer } from 'react-toastify'
import { EXTENDED_CSS_BASELINE } from '../constants/configs/theme'
import { useViewport } from '../hooks/use-viewport'
import { toastStoreActions } from '../stores/toast-store'
import { AppContext } from './app-context'

import 'react-toastify/dist/ReactToastify.css'

function App({ children }: React.PropsWithChildren) {
    const { location } = useRouterState()
    const { isMobile } = useViewport()
    const { appInfo, routes, toastConfig, themeConfig, queryClient, locale, emotionCacheOptions, renderNavbar, renderSidenav } = use(AppContext)

    // core configurations
    const emotionCache = createCache(emotionCacheOptions)
    const theme = useMemo(() => responsiveFontSizes(createTheme(themeConfig)), [themeConfig])

    // responsively renders either sidenav or navbar depending on viewport size
    const ViewportNav = useCallback(() => (isMobile ? renderNavbar : renderSidenav)(), [isMobile, renderNavbar, renderSidenav])

    // subscriptions
    // -----------------------------------------------
    // track console errors for generated reports
    useEffect(() => {
        window.onerror = (_message, _file, _line, _colno, error) => {
            if (error?.stack)
                toastStoreActions.addToast({
                    message: error.stack,
                    type: 'error',
                })
        }
        window.addEventListener('unhandledrejection', (error?: { reason?: { stack?: string } }) => {
            if (error?.reason?.stack)
                toastStoreActions.addToast({
                    message: error.reason.stack,
                    type: 'error',
                })
        })

        return () => {
            window.onerror = null
            window.removeEventListener('unhandledrejection', (error?: { reason?: { stack?: string } }) => {
                if (error?.reason?.stack)
                    toastStoreActions.addToast({
                        message: error.reason.stack,
                        type: 'error',
                    })
            })
        }
    }, [])

    // update the page title when the route changes
    const prevPageTitle = useRef(appInfo.name)
    useEffect(() => {
        const currentRoute = routes.find((route) => route.path === location.pathname)
        const currentRouteTitle = currentRoute?.name ? `${currentRoute.name} - ${appInfo.name}` : appInfo.name

        if (prevPageTitle.current !== currentRouteTitle) {
            document.title = currentRouteTitle
            prevPageTitle.current = currentRouteTitle
        }
    }, [routes, location.pathname, appInfo.name])

    return (
        <QueryClientProvider client={queryClient}>
            <LocalizationProvider adapterLocale={locale} dateAdapter={AdapterDateFns}>
                <StyledEngineProvider injectFirst>
                    <CssBaseline />
                    <Global styles={EXTENDED_CSS_BASELINE} />
                    <EmotionCacheProvider value={emotionCache}>
                        <EmotionThemeProvider theme={theme}>
                            <MuiThemeProvider theme={theme}>
                                <ErrorBoundary FallbackComponent={ErrorFallback}>
                                    <RootWrapper mobile={isMobile}>
                                        <StyledNavigation>
                                            <ViewportNav />
                                        </StyledNavigation>
                                        <StyledMain>{children}</StyledMain>
                                        <ToastContainer {...toastConfig} />
                                    </RootWrapper>
                                </ErrorBoundary>
                            </MuiThemeProvider>
                        </EmotionThemeProvider>
                    </EmotionCacheProvider>
                </StyledEngineProvider>
            </LocalizationProvider>
        </QueryClientProvider>
    )
}

export const AppBoilerplate = memo(App)

const ErrorFallback = memo(function ErrorFallback({ error }: { readonly error: Error }) {
    const resetBoundary = useCallback(() => {
        window.location.reload()
    }, [])

    return (
        <Container role={'alert'}>
            <p>An error occurred that caused the application to crash:</p>
            <code>{error.message}</code>
            <Button onClick={resetBoundary} type='button'>
                Try again
            </Button>
        </Container>
    )
})

const StyledNavigation = styled(Box)`
    position: relative;
    overflow: hidden;
    flex: 1;
`

const RootWrapper = styled(Box)<{ mobile?: boolean }>`
    display: grid;
    position: relative;
    grid-template-columns: ${({ mobile }) => (mobile ? '1fr' : 'auto 1fr')}; // sidenav
    grid-template-rows: ${({ mobile }) => (mobile ? 'auto 1fr' : '1fr')}; // navbar
    background-color: ${({ theme }) => theme.palette.background.default};
    inline-size: 100%; // dynamic viewport
    block-size: 100vh; // legacy fallback
    @supports (-webkit-touch-callout: none) { block-size: -webkit-fill-available; } // legacy Safari fallback
    @supports (height: 100dvh) { block-size: 100dvh; } // modern Safari
    overflow-y: auto; // allow vertical scroll at the root
    overflow-x: clip; // prevents horizontal conflicts
    padding-block-start: env(safe-area-inset-top, 0);  // safe areas for edge-to-edge / PWAs
    padding-block-end: env(safe-area-inset-bottom, 0); // safe areas for edge-to-edge / PWAs
`

const StyledMain = styled(Box)`
    scroll-behavior: smooth;
    position: relative;
    overflow: hidden;
    height: 100%;
    width: 100%;
    flex: 1;
`
