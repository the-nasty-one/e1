import { Box, Popover, PopoverProps } from '@mui/material'
import React from 'react'
import { useCreateTrigger } from '../../hooks/use-trigger'

type T_MenuTriggerProps = Partial<PopoverProps> & { readonly disabled?: boolean; readonly menuContents: (closeMenu: () => void) => React.ReactNode }
export const MenuTrigger = ({ children, disabled, menuContents, ...popoverProps }: T_MenuTriggerProps) => {
    const triggerState = useCreateTrigger({ disabled, variant: 'popover' })

    return (
        <Box>
            <Box {...triggerState.bindTrigger('click')}>{children}</Box>
            <Popover
                {...popoverProps}
                {...triggerState.bindPopper()}
                open={triggerState.isOpen}
                anchorOrigin={{
                    horizontal: 'left',
                    vertical: 'bottom',
                }}
                elevation={1}
                transformOrigin={{
                    horizontal: 'left',
                    vertical: 'top',
                }}
                onClose={() => {
                    triggerState.close()
                }}
            >
                {menuContents(triggerState.close)}
            </Popover>
        </Box>
    )
}
