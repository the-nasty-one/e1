import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'

export function Navbar({ children }: { readonly children: React.ReactNode }) {
    return (
        <AppBar elevation={0} position={'static'} sx={{ backgroundColor: 'background.paper', borderBottom: `1px solid divider` }}>
            <Toolbar disableGutters sx={{ ml: 3, mr: 3 }}>
                {children}
            </Toolbar>
        </AppBar>
    )
}
