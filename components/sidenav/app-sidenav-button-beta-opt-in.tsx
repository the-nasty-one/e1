import CakeRoundedIcon from '@mui/icons-material/CakeRounded'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { useTheme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import { memo, useCallback } from 'react'
import { useViewport } from '../../hooks/use-viewport'
import { Icon } from '../icon/icon'
import { Typography } from '../typography/typography'

interface T_SidenavBetaOptInButtonProps {
    readonly isBetaOptedIn?: boolean
    readonly onToggle: () => void
}

export const SidenavBetaOptInButton = memo(function SidenavBetaOptInButton({ isBetaOptedIn, onToggle }: T_SidenavBetaOptInButtonProps) {
    const theme = useTheme()
    const { isMobile } = useViewport()

    const handleClick = useCallback(() => {
        onToggle()
    }, [onToggle])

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
            <Tooltip arrow enterDelay={300} placement={'right'} title={isMobile ? '' : isBetaOptedIn ? 'Opt-Out of Beta' : 'Opt-In to Beta'}>
                <ListItemButton
                    sx={{
                        '&:before': {
                            backgroundColor: isMobile ? 'transparent' : isBetaOptedIn ? theme.palette.secondary.main : theme.palette.primary.main,
                            borderRadius: isMobile ? 0 : '3px',
                            bottom: 0,
                            content: '""',
                            left: 0,
                            opacity: 0.1,
                            position: 'absolute',
                            right: 0,
                            top: 0,
                        },
                        alignItems: 'center',
                        columnGap: isMobile ? 3 : 0,
                        display: 'grid',
                        gridTemplateColumns: isMobile ? 'auto 1fr' : '1fr',
                        px: isMobile ? 2 : 1,
                        py: isMobile ? 2 : 1,
                    }}
                >
                    <Icon
                        icon={CakeRoundedIcon}
                        sx={{
                            color: isBetaOptedIn ? theme.palette.secondary.dark : theme.palette.primary.dark,
                            fontSize: '16px',
                        }}
                    />

                    {!!isMobile && (
                        <ListItemText color={'inherit'}>
                            <Typography variant={'h6'}>{isBetaOptedIn ? 'Opt-Out of Beta' : 'Opt-In to Beta'}</Typography>
                        </ListItemText>
                    )}
                </ListItemButton>
            </Tooltip>
        </ListItem>
    )
})
