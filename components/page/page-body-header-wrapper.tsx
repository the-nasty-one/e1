import { useViewport } from '@auxidus/hooks/use-viewport'
import Box, { type BoxProps } from '@mui/material/Box'
import { memo } from 'react'

export default memo(function PageBodyHeaderWrapper({ children, ...props }: React.PropsWithChildren<BoxProps>) {
    const { isMobile } = useViewport()

    return (
        <Box
            {...props}
            sx={{
                mt: isMobile ? 2 : 4,
                px: isMobile ? 2 : 0,
                width: '100%',
                ...props.sx,
            }}
        >
            {children}
        </Box>
    )
})
