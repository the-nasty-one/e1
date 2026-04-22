import AssignmentIcon from '@mui/icons-material/AssignmentRounded'
import Badge from '@mui/material/Badge'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { useTheme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import { memo, useCallback } from 'react'
import { useViewport } from '../../hooks/use-viewport'
import { Typography } from '../typography/typography'

interface T_SidenavMyItemsButtonProps {
    readonly onMyItemsClick: () => void
    readonly badgeCount?: number
}

export const SidenavMyItemsButton = memo(function SidenavMyItemsButton({ onMyItemsClick, badgeCount }: T_SidenavMyItemsButtonProps) {
    const theme = useTheme()
    const { isMobile } = useViewport()

    const handleClick = useCallback(() => {
        onMyItemsClick()
    }, [onMyItemsClick])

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
            <Tooltip arrow enterDelay={300} placement={'right'} title={isMobile ? '' : 'My Items'}>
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
                    <Badge badgeContent={badgeCount} color={'primary'} sx={{ '& .MuiBadge-badge': { fontSize: '0.65rem', height: 16, minWidth: 16 } }}>
                        <AssignmentIcon sx={{ color: theme.palette.grey[800], fontSize: '20px' }} />
                    </Badge>

                    {!!isMobile && (
                        <ListItemText color={'inherit'}>
                            <Typography variant={'h6'}>My Items</Typography>
                        </ListItemText>
                    )}
                </ListItemButton>
            </Tooltip>
        </ListItem>
    )
})
