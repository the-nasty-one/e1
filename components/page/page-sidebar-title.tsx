import ListItem from '@mui/material/ListItem'
import { memo } from 'react'
import { Typography } from '../typography/typography'

export default memo(function PageSidebarHeader({ children }: React.PropsWithChildren) {
    return (
        <ListItem sx={{ width: '100%' }}>
            <Typography fontFamily={'Inter'} variant={'h6'}>
                {children}
            </Typography>
        </ListItem>
    )
})
