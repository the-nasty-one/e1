import { useViewport } from '@auxidus/hooks/use-viewport'
import Box, { type BoxProps } from '@mui/material/Box'
import { memo } from 'react'

type T_PageBodyWrapperProps = React.PropsWithChildren<BoxProps>
export default memo(function PageBodyWrapper({ children, ...props }: T_PageBodyWrapperProps) {
    const { isMobile } = useViewport()
    return (
        <Box
            {...props}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                overflow: 'hidden',
                px: isMobile ? 0 : 4,
                width: '100%',
                ...props.sx,
            }}
        >
            {children}
        </Box>
    )
})
