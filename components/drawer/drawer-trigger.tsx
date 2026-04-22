import styled from '@emotion/styled'
import { Box, Drawer, type DrawerProps } from '@mui/material'
import type React from 'react'
import { memo } from 'react'
import { useCreateTrigger } from '../../hooks/use-trigger'

type T_DrawerTriggerProps = React.PropsWithChildren<DrawerProps & { readonly disabled?: boolean; readonly drawerContents: (closeDrawer: () => void) => React.ReactNode }>

export const DrawerTrigger = memo(function DrawerTrigger({ children, disabled, drawerContents, ...drawerProps }: T_DrawerTriggerProps) {
    const triggerState = useCreateTrigger({ disabled, variant: 'dialog' })

    return (
        <TriggerGroup>
            <Box {...triggerState.bindTrigger('click')}>{children}</Box>
            <Drawer {...drawerProps} onClose={() => triggerState.close()} open={triggerState.isOpen}>
                {drawerContents(triggerState.close)}
            </Drawer>
        </TriggerGroup>
    )
})

const TriggerGroup = styled(Box)`
    display: inline-flex;
    position: relative;
    width: auto;
    height: auto;
`
