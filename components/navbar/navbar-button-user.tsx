import { IconButton } from '@auxidus/components/icon/icon-button/icon-button'
import { UserAccountIcon } from '@auxidus/components/icon/icons/user-account'
import ListItemText from '@mui/material/ListItemText'
import MenuItem from '@mui/material/MenuItem'
import MenuList from '@mui/material/MenuList'
import Paper from '@mui/material/Paper'
import { useTheme } from '@mui/material/styles'
import { useCallback } from 'react'
import { PopoverTrigger } from '../popover/popover-trigger'
import { Typography } from '../typography/typography'

export function NavbarUserButton() {
    const theme = useTheme()
    const logOut = useCallback(() => {
        window.location.pathname = '/Account/Logout'
    }, [])

    return (
        <PopoverTrigger
            on='click'
            popoverContents={({ closeMenu }) => (
                <Paper>
                    <MenuList dense>
                        <MenuItem>
                            <ListItemText
                                onClick={() => {
                                    logOut()
                                    closeMenu()
                                }}
                            >
                                <Typography>Log Out</Typography>
                            </ListItemText>
                        </MenuItem>
                    </MenuList>
                </Paper>
            )}
        >
            <IconButton color={theme.palette.grey[800]} edge='end' icon={UserAccountIcon} size='medium' />
        </PopoverTrigger>
    )
}
