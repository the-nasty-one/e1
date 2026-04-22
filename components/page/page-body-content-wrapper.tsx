import { useViewport } from '@auxidus/hooks/use-viewport'
import Box, { type BoxProps } from '@mui/material/Box'
import { memo } from 'react'

export default memo(function PageBodyContentWrapper({ children, ...props }: React.PropsWithChildren<BoxProps>) {
    const { isMobile } = useViewport()

    return (
        <Box
            {...props}
            sx={{
                mb: isMobile ? 0 : 1,
                mt: 1,
                overflowX: 'auto',
                overflowY: 'auto',
                position: 'relative',
                px: isMobile ? 2 : 0,
                width: isMobile ? '100%' : 'auto',
                ...props.sx,
            }}
        >
            {children}
        </Box>
    )
})
