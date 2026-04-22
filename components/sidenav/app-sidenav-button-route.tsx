import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { SxProps, Theme, useTheme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import { type FileRoutesByPath, Link, useRouterState } from '@tanstack/react-router'
import { memo } from 'react'
import { useViewport } from '../../hooks/use-viewport'
import { Typography } from '../typography/typography'

// Define T_Route type locally until proper types are available
interface T_Route<T extends keyof FileRoutesByPath> {
    path: T
    label: string
    icon: (props: { sx: SxProps<Theme> }) => React.ReactNode
    to: keyof FileRoutesByPath
}

export const SidenavRouteButton = memo(function SidenavRouteButton<T extends keyof FileRoutesByPath>(route: T_Route<T>) {
    const theme = useTheme()
    const { isMobile } = useViewport()
    const {
        location: { pathname },
    } = useRouterState()

    const isActive = String(route.path).split('/')[1] === pathname.split('/')[1]

    return (
        <Link to={route.to} search={true}>
            <ListItem
                sx={{
                    color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
                }}
            >
                <Tooltip arrow enterDelay={300} placement={'right'} title={isMobile ? '' : route.label}>
                    <ListItemButton
                        sx={{
                            '&:before': {
                                backgroundColor: isActive ? `${theme.palette.primary.main} !important` : 'inherit',
                                borderRadius: isMobile ? 0 : '3px',
                                bottom: 0,
                                content: '""',
                                left: 0,
                                opacity: theme.palette.action.selectedOpacity,
                                position: 'absolute',
                                right: 0,
                                top: 0,
                            },
                            // columnGap: isMobile ? 3 : 0,
                            display: 'grid',
                            gridTemplateColumns: 'auto 1fr',
                            px: isMobile ? 2 : 1,
                            py: isMobile ? 1.5 : 1,
                        }}
                    >
                        <route.icon
                            sx={{
                                color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
                                fontSize: '20px',
                            }}
                        />

                        {!!isMobile && (
                            <ListItemText color={'inherit'}>
                                <Typography color={isActive ? theme.palette.primary.main : theme.palette.text.primary} fontWeight={400} variant={'h6'}>
                                    {route.label}
                                </Typography>
                            </ListItemText>
                        )}
                    </ListItemButton>
                </Tooltip>
            </ListItem>
        </Link>
    )
})
