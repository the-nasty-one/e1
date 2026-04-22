import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import MuiPopover, { type PopoverProps } from '@mui/material/Popover'
import MuiHoverPopover from 'material-ui-popup-state/HoverPopover'
import { memo, useEffect, useMemo, useState } from 'react'
import { type T_TriggerEvent, useCreateTrigger } from '../../hooks/use-trigger'

type T_PopoverTriggerProps = Partial<PopoverProps> & {
    readonly disabled?: boolean
    readonly popoverContents: (args: { closeMenu: () => void }) => React.ReactNode
    readonly onClose?: () => void
    readonly on?: T_TriggerEvent
}

export const PopoverTrigger = memo(function PopoverTrigger({
    children,
    disabled,
    popoverContents,
    onClose,
    on = 'click',
    anchorOrigin = { horizontal: 'center', vertical: 'bottom' },
    transformOrigin = { horizontal: 'center', vertical: 'top' },
    ...props
}: T_PopoverTriggerProps) {
    const PopoverComponent = useMemo(() => (on === 'hover' ? MuiHoverPopover : MuiPopover), [on])
    const triggerState = useCreateTrigger({ variant: 'popover' })

    const [_, setIsOpen] = useState(false)

    useEffect(() => {
        setIsOpen((prev) => {
            if (prev === true && !triggerState.isOpen) {
                onClose?.()
            }

            return triggerState.isOpen
        })
    }, [triggerState.isOpen, onClose])

    return (
        <TriggerGroup
            onClick={(e) => {
                e.stopPropagation()
            }}
        >
            <Box {...triggerState.bindTrigger(on)}>{children}</Box>

            {/* popover */}
            {!disabled && (
                <PopoverComponent anchorOrigin={anchorOrigin} transformOrigin={transformOrigin} {...props} {...triggerState.bindPopper()}>
                    {popoverContents({ closeMenu: triggerState.close })}
                </PopoverComponent>
            )}
        </TriggerGroup>
    )
})

const TriggerGroup = styled(Box)`
    display: inline;
    position: relative;
    width: auto;
    height: auto;
`
