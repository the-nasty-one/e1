import Box, { type BoxProps } from '@mui/material/Box'

type T_MenuWrapperProps = React.PropsWithChildren<BoxProps>
export function MenuWrapper({ children, ...boxProps }: T_MenuWrapperProps) {
    return (
        <Box {...boxProps} sx={{ p: 1, width: 'max-content', ...boxProps.sx }}>
            {children}
        </Box>
    )
}
