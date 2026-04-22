import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { useTheme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import { memo, useCallback } from 'react'
import { useViewport } from '../../hooks/use-viewport'
import { UserNotificationsIcon } from '../icon/icons/user-notifications'
import { Typography } from '../typography/typography'

interface T_SidenavNotificationsButtonProps {
    readonly onNotificationsClick: () => void
}

export const SidenavNotificationsButton = memo(function SidenavNotificationsButton({ onNotificationsClick }: T_SidenavNotificationsButtonProps) {
    const theme = useTheme()
    const { isMobile } = useViewport()

    const handleClick = useCallback(() => {
        onNotificationsClick()
    }, [onNotificationsClick])

    return (
        <ListItem
            onClick={handleClick}
            sx={{
                color: theme.palette.grey[800],
                my: isMobile ? 0 : 1,
                px: isMobile ? 0 : 2,
                py: isMobile ? 0 : 1,
            }}
        >
            <Tooltip arrow enterDelay={300} placement={'right'} title={isMobile ? '' : 'Session Notifications'}>
                <ListItemButton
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
                    <UserNotificationsIcon sx={{ color: theme.palette.grey[800] }} />

                    {!!isMobile && (
                        <ListItemText color={'inherit'}>
                            <Typography variant={'h6'}>Session Notifications</Typography>
                        </ListItemText>
                    )}
                </ListItemButton>
            </Tooltip>
        </ListItem>
    )
})
