import LogoutIcon from '@mui/icons-material/LogoutRounded'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { useTheme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import { memo, useCallback } from 'react'
import { useViewport } from '../../hooks/use-viewport'
import { Typography } from '../typography/typography'

interface T_SidenavLogoutButtonProps {
    readonly onLogout?: () => void
}

export const SidenavLogoutButton = memo(function SidenavLogoutButton({ onLogout }: T_SidenavLogoutButtonProps) {
    const theme = useTheme()
    const { isMobile } = useViewport()

    const handleLogout = useCallback(() => {
        if (onLogout) {
            onLogout()
        } else {
            window.location.href = '/Account/Logout'
        }
    }, [onLogout])

    return (
        <ListItem
            sx={{
                color: theme.palette.grey[800],
                my: isMobile ? 0 : 1,
                px: isMobile ? 0 : 2,
                py: isMobile ? 0 : 1,
            }}
        >
            <Tooltip arrow enterDelay={300} placement={'right'} title={isMobile ? '' : 'Log Out'}>
                <ListItemButton
                    onClick={handleLogout}
                    sx={{
                        '&:before': {
                            borderRadius: isMobile ? 0 : '3px',
                            bottom: 0,
                            content: '""',
                            left: 0,
                            opacity: 0.2,
                            position: 'absolute',
                            right: 0,
                            top: 0,
                        },
                        columnGap: isMobile ? 3 : 0,
                        display: 'grid',
                        gridTemplateColumns: 'auto 1fr',
                        px: isMobile ? 2 : 1,
                        py: isMobile ? 2 : 1,
                    }}
                >
                    <LogoutIcon sx={{ color: theme.palette.error.main }} />

                    {!!isMobile && (
                        <ListItemText color={'inherit'}>
                            <Typography variant={'h6'}>Log Out</Typography>
                        </ListItemText>
                    )}
                </ListItemButton>
            </Tooltip>
        </ListItem>
    )
})
