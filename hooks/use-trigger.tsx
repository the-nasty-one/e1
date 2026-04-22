import { bindTrigger as bindClick, bindContextMenu, bindHover, bindPopover, usePopupState } from 'material-ui-popup-state/hooks'
import { useCallback, useMemo } from 'react'
import type { T_ExtractFunctionProps } from '../types/utilities'

export const useCreateTrigger = ({ variant = 'popover', disabled, ...props }: Partial<T_ExtractFunctionProps<typeof usePopupState>> & { readonly disabled?: boolean }) => {
    const localState = usePopupState({ variant, ...props })

    const { open, close, isOpen } = localState
    const bindPopper = useCallback(() => bindPopover(localState), [localState])
    const bindTrigger = useCallback(
        (event: T_TriggerEvent) => {
            if (disabled) return {}

            switch (event) {
                case 'hover':
                    return bindHover(localState)
                case 'click':
                    return bindClick(localState)
                case 'right-click':
                    return bindContextMenu(localState)
            }
        },
        [disabled, localState]
    )

    return useMemo(
        () => ({
            bindPopper,
            bindTrigger,
            close,
            isOpen,
            open,
            variant,
        }),
        [isOpen, variant, bindPopper, bindTrigger, close, open]
    )
}
export type T_TriggerState = ReturnType<typeof useCreateTrigger>
export type T_TriggerEvent = 'hover' | 'click' | 'right-click'
