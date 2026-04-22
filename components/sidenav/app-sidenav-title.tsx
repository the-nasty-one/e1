import Box from '@mui/material/Box'
import ListItemButton from '@mui/material/ListItemButton'
import { memo } from 'react'
import { useViewport } from '../../hooks/use-viewport'
import { ModalTitle } from '../modal/modal-title'
import { Typography } from '../typography/typography'

interface T_SidenavTitleProps {
    readonly appName: string
    readonly appVersion: string
    readonly logo: (props: { h?: number; w?: number }) => React.ReactNode
    readonly onClose?: () => void
}

export const SidenavTitle = memo(function SidenavTitle({ appName, appVersion, logo: Logo, onClose }: T_SidenavTitleProps) {
    const { isMobile } = useViewport()

    if (isMobile) {
        return (
            <ModalTitle closeModal={onClose} sx={{ mb: 0 }}>
                <Box
                    sx={{
                        alignItems: 'center',
                        display: 'flex',
                        flexDirection: 'row',
                    }}
                >
                    <ListItemButton
                        sx={{
                            alignItems: 'center',
                            display: 'flex',
                            justifyContent: 'center',
                        }}
                    >
                        <Logo h={16} w={16} />
                    </ListItemButton>
                    <Typography variant={'h5'}>
                        {appName} v{appVersion}
                    </Typography>
                </Box>
            </ModalTitle>
        )
    }

    return (
        <Box>
            <ListItemButton
                sx={{
                    alignItems: 'center',
                    display: 'flex',
                    justifyContent: 'center',
                    mb: 4,
                    mt: 1,
                }}
            >
                <Logo />
            </ListItemButton>
        </Box>
    )
})
