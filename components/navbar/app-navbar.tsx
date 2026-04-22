import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { use } from 'react'
import { AppContext } from '../../app/app-context'
import { NavbarMenuButton } from './navbar-button-menu'
import { NavbarUserButton } from './navbar-button-user'

export function AppNavbar() {
    const { appInfo } = use(AppContext)
    return (
        <AppBar elevation={0} position={'static'} sx={{ backgroundColor: 'background.paper', borderBottom: `1px solid divider` }}>
            <Toolbar disableGutters sx={{ alignItems: 'center', display: 'grid', gridTemplateColumns: 'auto 1fr auto', ml: 3, mr: 3 }}>
                <NavbarMenuButton />
                <Typography color={'text.primary'} component={'div'} fontFamily={'Inter'} sx={{ flexGrow: 1, ml: 2 }} variant={'h6'}>
                    {appInfo.name} - v{appInfo.version}
                </Typography>
                <NavbarUserButton />
            </Toolbar>
        </AppBar>
    )
}
